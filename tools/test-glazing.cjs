// Detect panes placed behind flat construction. Group only parallel surfaces
// with the same signed depth. A mullion or an intentional partial roller
// blind can fall on all three test rows, so resample candidate panes on a
// finer staggered grid. Keep partial screens in the output for inspection.
// node tools/test-glazing.cjs http://127.0.0.1:8764/ /tmp/panes.json
const {chromium}=require('playwright'),fs=require('node:fs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',console.error)
    await page.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await page.waitForFunction(()=>window.ready,null,{timeout:45000})
    const report=await page.evaluate(async()=>{
      const T=await import('three')
      const {model}=window
      const chunks=new Map(),all=[],corners=[]
      const cell=x=>Math.floor(x/3.85),bucket=(x,y,z)=>(x*256+y)*2048+z
      const panel=o=>/ · (glass|lightBay|roomBay|portal|shawBay|openBay|foyer)$/.test(o.name)
      const ax=new T.Vector3(),ay=ax.clone(),az=ax.clone(),P=ax.clone(),Q=ax.clone()
      const test=model.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&o.geometry.index&&!o.material.transparent)
      for(const o of test){
        if(!panel(o))continue
        const p=o.geometry.attributes.position
        for(let j=0;j+3<p.count;j+=4){
          const [a,b,c,d]=[0,1,2,3].map(i=>new T.Vector3().fromBufferAttribute(p,j+i))
          const W=a.distanceTo(b),H=a.distanceTo(d)
          ax.subVectors(b,a);ay.subVectors(d,a);az.crossVectors(ax,ay).normalize()
          if(Math.abs(az.y)>.076||Math.abs(ay.y)<H*.978||W<.232||H<.527)continue
          const N=az.clone(),center=a.clone().lerp(c,.5)
          const item={id:all.length,key:o.name,center:center.toArray(),N:N.toArray(),W,H,samples:[]}
          all.push(item)
          corners.push([a,b,c,d])
          for(const x of [.177,.443,.793])for(const y of [.167,.475,.846]){
            const r=Q.copy(a).lerp(b,x).lerp(P.copy(d).lerp(c,x),y)
            sample(item,r,N)
          }
        }
      }
      function sample(item,r,N){
        const t={ray:new T.Ray(r.clone(),N),distance:Infinity}
        const code=bucket(cell(r.x),cell(r.y),cell(r.z))
        if(!chunks.has(code))chunks.set(code,[])
        chunks.get(code).push(t)
        item.samples.push(t)
      }
      const reach=.941,A=new T.Vector3(),B=A.clone(),C=A.clone(),point=A.clone()
      function intersect(){
        for(const o of test){
          if(/terrain|Wayfinding|foliage| · ground| · (sprig|chain|pickets|truss|acPlant)$/.test(o.name))continue
          const p=o.geometry.attributes.position,idx=o.geometry.index.array
          for(let j=0;j<idx.length;j+=3){
            A.fromBufferAttribute(p,idx[j]);B.fromBufferAttribute(p,idx[j+1]);C.fromBufferAttribute(p,idx[j+2])
            const top=Math.max(A.y,B.y,C.y),bottom=Math.min(A.y,B.y,C.y)
            if(top-bottom<.23)continue
            ax.subVectors(B,A);ay.subVectors(C,A);az.crossVectors(ax,ay)
            if(az.lengthSq()<.021)continue
            az.normalize()
            if(Math.abs(az.y)>.107)continue
            const left=cell(Math.min(A.x,B.x,C.x)-reach),right=cell(Math.max(A.x,B.x,C.x)+reach)
            const front=cell(Math.min(A.z,B.z,C.z)-reach),back=cell(Math.max(A.z,B.z,C.z)+reach)
            const high=cell(top+.07),low=cell(bottom-.07)
            for(let i=left;i<=right;i++)for(let k=front;k<=back;k++)for(let l=low;l<=high;l++){
              const group=chunks.get(bucket(i,l,k))
              if(!group)continue
              for(const t of group){
                const {origin,direction}=t.ray
                if(origin.y>top+.07||origin.y<bottom-.07||Math.abs(az.dot(direction))<.995)continue
                if(!t.ray.intersectTriangle(A,B,C,false,point))continue
                const d=point.sub(origin).dot(direction)
                if(d<.0011||d>reach||d>t.distance)continue
                t.distance=d
                t.name=o.name
              }
            }
          }
        }
      }
      intersect()
      const buried=[]
      for(const {samples,...item} of all){
        const hits=samples.filter(p=>isFinite(p.distance))
        if(hits.length<8)continue
        const middle=hits.sort((a,b)=>a.distance-b.distance)[4]
        const same=hits.filter(x=>x.name===middle.name&&Math.abs(x.distance-middle.distance)<.019)
        if(same.length<7)continue
        buried.push({...item,cover:middle.name,d:middle.distance,n:same.length})
      }
      // Resolve the coarse candidates only, with a different offset per
      // row and column. Parallel louvers can look solid to a regular grid.
      const partial=[]
      if(buried.length){
        chunks.clear()
        const n=13
        for(const item of buried){
          const [a,b,c,d]=corners[item.id],N=new T.Vector3(...item.N)
          item.samples=[]
          for(let u=0;u<n;u++)for(let v=0;v<n;v++){
            const x=(u+.12+.76*((7*v+2*u)%13)/12)/n
            const y=(v+.12+.76*((3*v+8*u)%13)/12)/n
            const r=Q.copy(a).lerp(b,x).lerp(P.copy(d).lerp(c,x),y)
            sample(item,r,N)
          }
        }
        intersect()
        for(const item of buried){
          const {samples,cover,d}=item
          const match=samples.filter(h=>h.name===cover&&Math.abs(h.distance-d)<.019)
          item.same=match.length/samples.length
          item.coverage=samples.filter(h=>isFinite(h.distance)).length/samples.length
          delete item.samples
          if(item.coverage<.86||item.same<.73)partial.push(item)
        }
      }
      return {total:all.length,candidates:buried.length,partial,buried:buried.filter(p=>!partial.includes(p))}
    })
    if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(report))
    console.log(report.total,'glazed surfaces,',report.buried.length,'likely overlays,',report.partial.length,'partial screens or trim')
    const groups={}
    for(const {key,cover,d} of report.buried){
      const name=key+' / '+cover+' / '+Math.round(d*1000)
      groups[name]=(groups[name]||0)+1
    }
    for(const [k,n] of Object.entries(groups).sort((a,b)=>b[1]-a[1]).slice(0,28))console.log(n,k)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
