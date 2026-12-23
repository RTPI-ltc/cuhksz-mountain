// Rasterise the final pavement mesh, including curved streets not present
// in the base map, on the two triangles of each terrain cell. Area channels
// R/G/B are drive, greenway and paved walk. No height data are baked here.
const fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright')
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    p.on('pageerror',console.error)
    await p.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await p.waitForFunction(()=>window.ready,null,{timeout:45000})
    const result=await p.evaluate(async()=>{
      const {size,knots,x,z}=await (await fetch('./data/grid.json')).json()
      const n=Math.round(size*(knots[2]-knots[1]))
      const dx=(x[2]-x[1])/n,dz=(z[2]-z[1])/n,area=.5*dx*dz
      // Upper and lower bounds on displacement near absolute floors,
      // entrances and lake edges. The draped mesh carries no such bounds.
      const bounds=document.createElement('canvas');bounds.width=bounds.height=size+1
      const ctx2=bounds.getContext('2d'),pins=ctx2.createImageData(size+1,size+1)
      pins.data.fill(255)
      const o0=size*knots[1]
      function hold(e,s,y,kind=''){
        const u=(e-x[1])/dx,v=(s-z[1])/dz
        const i=Math.floor(u),j=Math.floor(v),h=y-at(e,s)
        if(i<0||i>=n||j<0||j>=n||h<-.138||h>2.28)return
        const gate=kind==='approach'
        const lake=kind==='lagoon'||kind==='reflection'
        const raise=gate?.09:Math.max(0,h-.039)
        const lower=gate?.106:lake?.07:h<.49?.174:h<1.2?.374:1.854
        const off=(o0+j)*(size+1)+o0+i
        const a=u-i,b=v-j,l=1-a-b
        const lock=(id,w)=>{
          if(w<.001)return
          pins.data[id*4]=Math.min(pins.data[id*4],Math.floor(raise*100))
          pins.data[id*4+1]=Math.min(pins.data[id*4+1],Math.floor(lower*100))
        }
        if(l>=0){lock(off,l);lock(off+1,a);lock(off+size+1,b)}
        else{lock(off+size+2,-l);lock(off+size+1,1-a);lock(off+1,1-b)}
      }
      const civil=new Float32Array(n*n*6),samples=[0,0,0],steep=[0,0,0]
      for(const o of model.children){
        if(!o.draped&&!/Sport · running track|basketball|tennis|playfield|sports deck/i.test(o.name))continue
        const key=o.material.name
        const road=/^(asphalt|twoway|highway|serviceLane|avenue)$/.test(key)
        const green=o.name.startsWith('Ridge ')||o.name.startsWith('Valley · wetland')
        const paved=/^(granite|terrazzo|clay|buff|teal|deck|paving|piazza|redPavers|piano|ash|slate|sand|oakDeck|ironwood)$/.test(key)
        const structural=road||paved||/^(Hillside · mural|honey|lagoon|reflection|rubber|track|earth|lawn)$/.test(key)||!o.draped
        if(!structural)continue
        // Foot treads, the reflecting pool and the sunken walls use their
        // own explicit profiles, as do the roofs of buildings and bridges.
        const track=road||paved&&!(green||/quadrangle|embankment|longxiang|canopy|roof/i.test(o.name))
        const typ=road?(green?1:0):2
        const a=o.geometry.attributes.position.array,t=o.geometry.index.array
        if(!t)continue
        for(let i=0;i<t.length;i+=3){
          const j=t[i]*3,k=t[i+1]*3,l=t[i+2]*3
          const px=a[j],pz=a[j+2],y=a[j+1],u=a[k]-px,v=a[k+2]-pz,Y=a[k+1]-y
          const w=a[l]-px,r=a[l+2]-pz,B=a[l+1]-y,det=u*r-w*v
          const A=Math.abs(det)*.5
          if(A<.002)continue
          if(!o.draped?.[i/3]){
            if(A<.18||key==='lawn'||key==='earth'||green)continue
            const parts=Math.min(114,Math.ceil(Math.max(Math.hypot(u,v),Math.hypot(w,r))/1.83))
            for(let s=0;s<=parts;s++)for(let q=0;q<=parts-s;q++)
              hold(px+(s*u+q*w)/parts,pz+(s*v+q*r)/parts,y+(s*Y+q*B)/parts,key)
            continue
          }
          if(!track||A>area+.01)continue
          const U=(px+(u+w)/3-x[1])/dx,V=(pz+(v+r)/3-z[1])/dz
          const m=Math.floor(U),q=Math.floor(V)
          if(m<0||m>=n||q<0||q>=n)continue
          const half=U-m+V-q>1?1:0
          // Only triangles cut to the actual cell can be draped. Exclude
          // artwork and roofs crossing multiple faces without a cut.
          function outside(x0,z0){
            const ex=(x0-x[1])/dx-m,ez=(z0-z[1])/dz-q
            return ex<-.0001||ex>1.0001||ez<-.0001||ez>1.0001||
              (half?ex+ez<.9999:ex+ez>1.0001)
          }
          if(outside(px,pz)||outside(px+u,pz+v)||outside(px+w,pz+r))continue
          const h=y-at(px,pz)
          if(h<-.007||h>.595||Math.abs(y+Y-at(px+u,pz+v)-h)>.004||Math.abs(y+B-at(px+w,pz+r)-h)>.004)continue
          const id=((q*n+m)*2+half)*3+typ
          civil[id]+=A
          samples[typ]+=A
          const slope=Math.hypot(Y*r-B*v,u*B-w*Y)/Math.abs(det)
          if(slope>[.206,.25,.41][typ])steep[typ]+=A
        }
      }
      // These walks recompute their vertical profiles from the solved grid.
      for(const line of model.walks)if(!/^(Ridge |Valley pond |Dayun Greenway )/.test(line.name)){
        for(const [x,y,z] of line.points)hold(x,z,y,'approach')
      }
      const {views}=await import('./src/views.js')
      const {footing}=await import('./src/footing.js')
      const {landing}=await import('./src/landings.js')
      const foot=footing(model,at)
      for(const id of Object.keys(views)){
        const p=landing(id,at,foot)
        if(p&&Math.abs(p.y-at(p.x,p.z))<.74)hold(p.x,p.z,p.y,'approach')
      }
      ctx2.putImageData(pins,0,0)
      const c=document.createElement('canvas');c.width=n*2;c.height=n
      const ctx=c.getContext('2d'),raw=ctx.createImageData(n*2,n)
      for(let j=0;j<n*n*2;j++){
        raw.data[4*j+3]=255
        for(let i=0;i<3;i++)raw.data[4*j+i]=Math.min(255,Math.ceil(civil[3*j+i]*255/area))
      }
      ctx.putImageData(raw,0,0)
      return {bounds:bounds.toDataURL().split(',')[1],image:c.toDataURL().split(',')[1],samples:samples.map(Math.round),steep:steep.map(Math.round)}
    })
    console.log('Square metres [street, greenway, paved walk]',result.samples,'steep',result.steep)
    const output=process.argv[3]||path.join(__dirname,'grade-plan.png')
    if(output!=='--check'){
      fs.writeFileSync(output,Buffer.from(result.image,'base64'))
      fs.writeFileSync(path.join(path.dirname(output),'grade-anchors.png'),Buffer.from(result.bounds,'base64'))
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
