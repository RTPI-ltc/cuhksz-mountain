// Register the rendered geometry to the source footprints independently of
// building names. Look under the collectors for actual roofs, not another
// layer of paint. test-paths.cjs checks the accessible side of the doors.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:640,height:400}})
    await require('./open-studio.cjs')(page)
    const result=await page.evaluate(async(reverse)=>{
      const {model,at}=window
      const {toLocal}=await import('./src/world.js')
      const source=await fetch('./data/campus.geojson').then(r=>r.json())
      const bins=new Map(),cell=x=>Math.floor(x/8),index=(i,j)=>i*4096+j
      const roofs=[],stats={}
      // The OSM footprint outlines the hillside garden. The small roof
      // sits across its southwest edge (181d and 195b). Sample the roof
      // and its outer clearance independently of the garden polygon.
      const controls=new Map([[1280431250,[-634.154,23.157,3.71,3.24]]])
      for(const obj of model.children){
        if(!obj.isMesh||obj.isInstancedMesh||/terrain|foliage|mountain/i.test(obj.name))continue
        const {position}=obj.geometry.attributes,p=position.array,indices=obj.geometry.index?.array
        if(!indices)continue
        const mat=obj.material.name
        const check=['solar','roof'].includes(mat)
        if(obj.material.map&&!check)continue
        for(let j=0;j<indices.length;j+=3){
          const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3
          const x=p[a],z=p[a+2],y=p[a+1],X=p[b],Z=p[b+2],Y=p[b+1],u=p[c],v=p[c+2],w=p[c+1]
          const dx=X-x,dz=Z-z,du=u-x,dv=v-z,det=dx*dv-du*dz
          if(Math.abs(det)<.22&&!(obj.name.startsWith('Ling hill')&&Math.abs(det)>.022))continue
          const x1=Math.min(x,X,u),z1=Math.min(z,Z,v),x2=Math.max(x,X,u),z2=Math.max(z,Z,v)
          if(x1<-1290||x2>1170||z1<-910||z2>950)continue
          const tri={x,y,z,dx,dz,du,dv,dy:Y-y,dw:w-y,det,x1,z1,x2,z2,name:obj.name}
          if(check){
            roofs.push({...tri,mat})
            continue
          }
          for(let i=cell(x1);i<=cell(x2);i++)for(let j=cell(z1);j<=cell(z2);j++){
            const key=index(i,j)
            if(!bins.has(key))bins.set(key,[])
            bins.get(key).push(tri)
          }
        }
      }
      function under(x,z,ceiling=Infinity,collector=false){
        let top=-Infinity
        for(const t of bins.get(index(cell(x),cell(z)))||[]){
          if(x<t.x1||x>t.x2||z<t.z1||z>t.z2)continue
          if(collector&&Math.abs(t.det)<2.8)continue
          const a=x-t.x,b=z-t.z
          const r=(a*t.dv-b*t.du)/t.det,s=(b*t.dx-a*t.dz)/t.det
          if(r>-.000001&&s>-.000001&&r+s<=1.000001){
            const y=t.y+r*t.dy+s*t.dw
            if(y<ceiling&&y>top)top=y
          }
        }
        return top
      }
      for(const t of roofs){
        const key=t.name
        const stat=stats[key]??={n:0,bad:0,total:0,missing:0,points:[]}
        const n=Math.ceil(Math.sqrt(Math.abs(t.det))/.74),weight=Math.abs(t.det)/(n*(n+1))
        for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
          const r=(i+.33)/n,s=(j+.33)/n
          const x=t.x+r*t.dx+s*t.du,z=t.z+r*t.dz+s*t.dv,y=t.y+r*t.dy+s*t.dw
          if(y-at(x,z)<4.8)continue
          stat.n++;stat.total+=weight
          const deck=under(x,z,y+.004,t.mat==='solar')
          if(deck>y-(t.mat==='roof'?1.24:3.72))continue
          stat.bad++;stat.missing+=weight
          if(stat.points.length<10)stat.points.push([x,y,z,deck].map(v=>+v.toFixed(2)))
        }
      }
      // VR 70040622 l looks down a continuous open lane. A conjectural
      // bridge used to seal it half way, directly over this set of samples.
      const {lowerGrid:[x0,z0,t]}=await import('./src/site.js')
      const openLane=[]
      for(let u=705;u<=715;u++)for(let v=-119;v<=-113;v++){
        const x=x0+u*Math.cos(t)-v*Math.sin(t),z=z0+u*Math.sin(t)+v*Math.cos(t)
        const height=under(x,z)-at(x,z)
        if(height>3.11)openLane.push([u,v,height])
      }
      const blocks=[]
      for(const {geometry:g,properties:p} of source.features){
        if(p.kind!=='building'||p.zone==='context')continue
        const poly=g.coordinates[0].map(toLocal)
        const xx=poly.map(a=>a[0]),zz=poly.map(a=>a[1])
        let samples=0,covered=0
        for(let x=Math.min(...xx)+.313;x<Math.max(...xx);x+=1)
          for(let z=Math.min(...zz)+.217;z<Math.max(...zz);z+=1){
            let inside=false
            for(let i=1;i<poly.length;i++){
              const [a,b]=poly[i-1],[c,d]=poly[i]
              if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))inside=!inside
            }
            if(!inside)continue
            samples++
            if(under(x,z)>at(x,z)+2.2)covered++
          }
        const block={id:p.osmId,name:p.name,coverage:+(covered/Math.max(1,samples)).toFixed(3),samples}
        const control=controls.get(p.osmId)
        if(control){
          const [x,z,r,h]=control
          let n=0,m=0
          for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){
            if(i*i+j*j>81)continue
            n++
            const a=x+i*r/9,b=z+j*r/9
            if(under(a,b)>at(a,b)+h)m++
          }
          let spill=0
          for(let j=0;j<48;j++){
            const t=j*Math.PI/24,a=x+Math.cos(t)*4.93,b=z+Math.sin(t)*4.93
            if(under(a,b)>at(a,b)+h)spill++
          }
          block.control={covered:m,samples:n,spill,peak:under(x,z)}
        }
        blocks.push(block)
      }
      // A building can pass the forward check while still occupying the
      // neighbouring garden. Optionally record the reverse raster, including
      // unlabelled shelters, bridges and canopies for manual comparison.
      const outline=[]
      if(reverse){
        for(const [key,list] of bins){
          const i=Math.round(key/4096),j=key-i*4096
          const lower=Math.min(at(i*8,j*8),at(i*8+8,j*8),at(i*8,j*8+8),at(i*8+8,j*8+8))
          if(!list.some(t=>Math.abs(t.det)>1.51&&t.y>lower+4.5))continue
          for(let x=i*8;x<i*8+8;x++)for(let z=j*8;z<j*8+8;z++){
            const height=under(x,z,Infinity,true)-at(x,z)
            if(height>4.5)outline.push(x,z,Math.round(height*10))
          }
        }
      }
      return {stats,blocks,openLane,outline}
    },!!process.argv[4])
    const {outline}=result
    if(process.argv[4])require('node:fs').writeFileSync(process.argv[4],JSON.stringify(outline))
    delete result.outline
    if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],JSON.stringify(result))
    console.log(result.blocks.length,'footprints',Object.values(result.stats).reduce((a,b)=>a+b.n,0),'roof samples')
    // Map polygons include the spaces between wings, porticos, tower
    // bases and open-sided walks. Check registration, not identical area.
    const displaced=result.blocks.filter(b=>!b.samples||(b.control?
      b.coverage<=0||b.coverage>.14||b.control.spill>0||b.control.covered<b.control.samples*.97||Math.abs(b.control.peak-92.29)>.42:b.coverage<.12))
    assert.equal(result.blocks.filter(b=>b.control).length,1)
    assert.deepEqual(result.openLane,[],'Conference II · rear lane must be open to the sky')
    assert.ok(!result.blocks.some(b=>b.name==='会议楼连廊'))
    // 98 campus footprints remain after deleting the estimated link.
    assert.ok(result.blocks.length>=98)
    assert.deepEqual(displaced,[],'Building drift: '+JSON.stringify(displaced))
    const missing=Object.entries(result.stats).filter(([,v])=>v.bad)
    assert.ok(Object.keys(result.stats).length>=20)
    assert.deepEqual(missing,[],'Detached roofing: '+JSON.stringify(missing))
    console.log('Checked mapped footprints, pavilion position, clear perimeter, roof support and solar collectors.')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
