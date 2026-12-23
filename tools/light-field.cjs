// Bake the fraction of the sky visible around the actual buildings. The
// browser rasterises the entire campus from points on a hemisphere. Each
// texel of an accumulation buffer integrates four heights at once. A sparse
// grid then keeps only volumes near buildings, with shared border samples.
// Usage: node tools/light-field.cjs [output] [site URL]
const {chromium}=require('playwright')
const fs=require('node:fs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',e=>console.error(e))
    page.on('console',m=>{if(['error','log'].includes(m.type()))console.log(m.text())})
    await page.goto((process.argv[3]||'http://127.0.0.1:8764/')+'tools/render.html?panels&bake&grade')
    await page.waitForFunction(()=>window.ready,undefined,{timeout:45000})
    const encoded=await page.evaluate(async()=>{
      const T=await import('three')
      const {renderer,scene}=studio
      const [nx,ny,nz]=[120,10,80],base=[-896,40,-544],pitch=16
      const layers=new Float32Array(nx*nz),ceiling=layers.slice()
      const x=i=>base[0]+i*pitch,z=i=>base[2]+i*pitch
      for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){
        layers[k*nx+i]=Math.min(at(x(i),z(k)),at(x(i+1),z(k)),at(x(i),z(k+1)),at(x(i+1),z(k+1)))-5
      }
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||!o.castShadow||o.material?.transparent||o.name.includes('terrain')){
          o.visible=false
          continue
        }
        const p=o.geometry.attributes.position.array,t=o.geometry.index?.array
        if(!t)continue
        for(let j=0;j<t.length;j+=3){
          const a=t[j]*3,b=t[j+1]*3,c=t[j+2]*3
          const h=Math.max(p[a+1],p[b+1],p[c+1])
          const l=Math.max(0,Math.floor((Math.min(p[a],p[b],p[c])-base[0])/pitch))
          const r=Math.min(nx-1,Math.floor((Math.max(p[a],p[b],p[c])-base[0])/pitch))
          const m=Math.max(0,Math.floor((Math.min(p[a+2],p[b+2],p[c+2])-base[2])/pitch))
          const n=Math.min(nz-1,Math.floor((Math.max(p[a+2],p[b+2],p[c+2])-base[2])/pitch))
          for(let k=m;k<=n;k++)for(let i=l;i<=r;i++){
            const h0=k*nx+i
            if(h>=layers[h0]+7.21)ceiling[h0]=Math.max(ceiling[h0],h)
          }
        }
      }
      const coordinates=new Uint8Array(nx*ny*nz*4)
      const points=[]
      for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){
        let top=-1
        for(let v=Math.max(0,k-2);v<=Math.min(nz-1,k+2);v++)
          for(let u=Math.max(0,i-2);u<=Math.min(nx-1,i+2);u++)
            top=Math.max(top,ceiling[v*nx+u]+3-12*Math.max(0,Math.hypot(i-u,k-v)-.711))
        if(top<layers[k*nx+i]+3)continue
        for(let j=Math.max(0,Math.floor((layers[k*nx+i]-base[1])/pitch));j<ny&&j*pitch+base[1]<=top;j++){
          const b=points.length/4
          coordinates.set([b%32,Math.floor(b/32)%16,Math.floor(b/512),255],((k*ny+j)*nx+i)*4)
          points.push(i,j,k,0)
        }
      }
      const cells=points.length/4
      const width=3072,height=Math.ceil(cells*432/width)
      if(!cells||height>renderer.capabilities.maxTextureSize)throw Error('Light field bounds')
      console.log(cells,'active bricks,',cells*1728,'probes,',width,height)
      const data=new Uint8Array(Math.ceil(cells/256)*256*4)
      data.set(points)
      const windowGrid=new T.DataTexture(data,256,data.length/1024)
      windowGrid.needsUpdate=true
      const accum=new T.WebGLRenderTarget(width,height,{depthBuffer:false})
      const map=new T.WebGLRenderTarget(4096,4096,{depthTexture:new T.DepthTexture(4096,4096)})
      const matrix=new T.Matrix4()
      const material=new T.ShaderMaterial({
        depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,
        blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation,
        uniforms:{grid:{value:windowGrid},depth:{value:map.depthTexture},project:{value:matrix}},
        vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader:`
          uniform sampler2D grid;
          uniform sampler2D depth;
          uniform mat4 project;
          float openSky(vec3 uv){
            if(any(greaterThan(abs(uv.xy-.5),vec2(.4999))))return 1.;
            float dz=(texture2D(depth,uv.xy).x-uv.z)*5600.;
            return smoothstep(-1.04,-.07,dz);
          }
          void main(){
            int key=int(gl_FragCoord.x)+3072*int(gl_FragCoord.y);
            int index=key/432;
            int j=key%432;
            vec3 brick=floor(texelFetch(grid,ivec2(index%256,index/256),0).xyz*255.+.5);
            vec3 point=vec3(j%12,(j/12)%3*4,j/36);
            vec3 p=vec3(${base.join(',')})+(11.*brick+point)*(16./11.);
            vec3 uv=(project*vec4(p,1.)).xyz*.5+.5;
            vec3 stepY=project[1].xyz*(8./11.);
            gl_FragColor=vec4(openSky(uv),openSky(uv+stepY),openSky(uv+stepY*2.),openSky(uv+stepY*3.))*(5./255.);
          }`
      })
      const quad=new T.Mesh(new T.PlaneGeometry(2,2),material)
      quad.frustumCulled=false
      const sky=new T.OrthographicCamera(-1190,1190,1190,-1190,10,5610)
      const eye=new T.OrthographicCamera(-1,1,1,-1,0,1)
      const centre=new T.Vector3(64,110,96)
      for(const c of scene.children)if(c!==model)c.visible=false
      scene.background=null
      scene.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false})
      renderer.autoClear=false
      renderer.shadowMap.enabled=false
      renderer.setRenderTarget(accum)
      renderer.setClearColor(0,0)
      renderer.clear()
      // 51 equal weights, distributed over the sky with some extra weight
      // near zenith. Transparent vegetation uses the live sunlight map.
      for(let j=0;j<51;j++){
        const a=(j+.52)*2.399963,up=Math.pow((j+.65)/51,.743),c=Math.sqrt(1-up*up)
        sky.position.set(Math.cos(a)*c,up,Math.sin(a)*c).multiplyScalar(2750).add(centre)
        sky.lookAt(centre)
        const extent=(Math.abs(Math.sin(a))*960+Math.abs(Math.cos(a))*640)+17
        const vertical=(Math.abs(Math.cos(a))*960+Math.abs(Math.sin(a))*640)*up+c*90+17
        Object.assign(sky,{left:-extent,right:extent,bottom:-vertical,top:vertical})
        sky.updateProjectionMatrix()
        renderer.setRenderTarget(map)
        renderer.clearDepth()
        renderer.render(scene,sky)
        matrix.multiplyMatrices(sky.projectionMatrix,sky.matrixWorldInverse)
        renderer.setRenderTarget(accum)
        renderer.render(quad,eye)
      }
      const raw=new Uint8Array(width*height*4)
      renderer.readRenderTargetPixels(accum,0,0,width,height,raw)
      if(renderer.getContext().getError()!==0)throw Error('WebGL bake failed')
      const S=384,H=192,D=12*Math.ceil(cells/512)
      // Bake local pools of light below ceiling diffusers. Height
      // falloff is asymmetric to keep light off the floor above a room.
      const sources=new Map()
      for(const lamp of model.sources){
        const {center,radius,drop}=lamp
        const lo=center.map((v,i)=>Math.max(0,Math.floor((v-base[i]-(i===1?drop*1.4:radius))/pitch)))
        const hi=center.map((v,i)=>Math.floor((v-base[i]+(i===1?1.98:radius))/pitch))
        for(let z=lo[2];z<=hi[2];z++)for(let y=lo[1];y<=hi[1];y++)for(let x=lo[0];x<=hi[0];x++){
          const c=4*(x+nx*(y+ny*z))
          if(!coordinates[c+3])continue
          const id=coordinates[c]+32*coordinates[c+1]+512*coordinates[c+2]
          if(!sources.has(id))sources.set(id,[])
          sources.get(id).push(lamp)
        }
      }
      console.log(model.sources.length,'lights in',sources.size,'bricks')
      const field=new Uint8Array(cells*1728)
      const buf=new Float32Array(1728)
      let skyCount=0,shadeCount=0
      for(let j=0;j<cells;j++){
        const X=points[j*4],Y=points[j*4+1],Z=points[j*4+2]
        const adjacent=(i,y,z)=>coordinates[4*((Z+z)*nx*ny+(Y+y)*nx+X+i)+3]>0
        const fade=(low,high)=>Array.from({length:12},(_,i)=>Math.min(1,low?1:i*.247,high?1:(11-i)*.247))
        const fx=fade(adjacent(-1,0,0),adjacent(1,0,0))
        const fy=fade(adjacent(0,-1,0),adjacent(0,1,0))
        const fz=fade(adjacent(0,0,-1),adjacent(0,0,1))
        const lights=sources.get(j)
        const addr=j*1728
        for(let z=0;z<12;z++)for(let y=0;y<12;y++){
          const b=12*(y+12*z)
          let src=j*1728+z*144+Math.floor(y/4)*48+y%4
          for(let i=0;i<12;i++){
            const value=raw[src+4*i]
            if(value>250)skyCount++
            if(value<4)shadeCount++
            let blocked=1-value/255
            if(lights){
              const a=base[0]+(X+i/11)*pitch,q=base[1]+(Y+y/11)*pitch,v=base[2]+(Z+z/11)*pitch
              let power=0
              for(const {center:[x,h,w],radius,drop,strength} of lights){
                const r=((a-x)**2+(v-w)**2)/(radius*radius)
                if(r>=1)continue
                const down=(h-q)/drop
                const gain=Math.min(1,Math.max(0,1+(h-q)*.76),Math.max(0,(1.38-down)*2.15))
                power+=gain*strength*(1-r)**2
              }
              blocked*=Math.exp(-power*.877)
            }
            buf[b+i]=blocked*fx[i]*fy[y]*fz[z]
          }
        }
        // A small symmetric filter removes 51-sample speckle. Do not
        // smooth across a cell face where that neighbour may not exist.
        for(let p=0;p<1728;p++){
          const v=buf[p]
          let a=v
          if(p%12>0&&p%12<11)a+=.115*(buf[p-1]+buf[p+1]-2*v)
          if((p/12|0)%12>0&&(p/12|0)%12<11)a+=.115*(buf[p-12]+buf[p+12]-2*v)
          if(p>143&&p<1584)a+=.094*(buf[p-144]+buf[p+144]-2*v)
          field[addr+p]=Math.round(255*Math.round(9*(1-a))/9)
        }
      }
      console.log(S,H,D,'sky',skyCount,'enclosed',shadeCount)
      if(skyCount<5000||shadeCount<5000)throw Error('No sky or cover detected')
      const header=new Int16Array([nx,ny,nz,S,H,D,pitch,12,...base,2])
      const stream=new Blob([header,coordinates,field]).stream().pipeThrough(new CompressionStream('gzip'))
      const reader=new FileReader()
      reader.readAsDataURL(await new Response(stream).blob())
      return new Promise(resolve=>{reader.onloadend=()=>resolve(reader.result.split(',')[1])})
    })
    fs.writeFileSync(process.argv[2]||'data/skylight.volume',Buffer.from(encoded,'base64'))
    console.log(Math.round(encoded.length*.75),'bytes compressed')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
