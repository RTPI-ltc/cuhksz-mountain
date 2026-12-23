// Clearance test for the parked cars and shuttles. Transform nearby meshes
// to each sloping axle plane. Overhead bridges and decks remain unobstructed.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',console.error)
    await page.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await page.waitForFunction(()=>window.ready,null,{timeout:45000})
    const check=await page.evaluate(async()=>{
      const T=await import('three')
      const vector=(...p)=>new T.Vector3(...p)
      const grid=new Map(),cell=x=>Math.floor(x/8)
      const output=model.fleet.map((car,id)=>{
        const center=vector(...car.center),forward=vector(...car.forward).sub(center)
        const right=vector(...car.right).sub(center)
        const matrix=new T.Matrix4().makeBasis(forward,vector(0,1,0),right).setPosition(center).invert()
        const x=car.length/2-.126,z=car.w/2-.045,bus=car.bus
        const r=x+z
        const box=new T.Box3(vector(-x,.217,-z),vector(x,bus?3.131:1.085,z))
        const item={id,xyz:car.center,bus,hits:{}},veh={matrix,box,item}
        for(let i=cell(center.x-r);i<=cell(center.x+r);i++)for(let j=cell(center.z-r);j<=cell(center.z+r);j++){
          const key=i*4096+j
          if(!grid.has(key))grid.set(key,[])
          grid.get(key).push(veh)
        }
        return item
      })
      const tri=new T.Triangle(),local=new T.Triangle()
      const {a,b,c}=tri
      const hit=(item,name,g)=>{
        const key=name
        const record=item.hits[key]??={n:0,example:g.getMidpoint(vector()).toArray()}
        record.n++
      }
      for(const o of model.children){
        if(!o.isMesh||/^Campus shuttles and cars|Wayfinding|^Parked|^Shuttles/.test(o.name))continue
        if(o.isInstancedMesh){
          if(!o.instanceColor)continue
          const p=o.instanceMatrix.array
          for(let j=0;j<o.count;j++){
            const off=16*j+12
            a.fromArray(p,off)
            const vehicles=grid.get(cell(a.x)*4096+cell(a.z))
            if(!vehicles)continue
            b.copy(a);c.copy(a);c.y+=4.63;b.x+=.076
            for(const {matrix,box,item} of vehicles){
              local.a.copy(a).applyMatrix4(matrix)
              local.b.copy(b).applyMatrix4(matrix)
              local.c.copy(c).applyMatrix4(matrix)
              if(box.intersectsTriangle(local))hit(item,o.name,tri)
            }
          }
          continue
        }
        const p=o.geometry.attributes.position,ix=o.geometry.index?.array
        if(!ix)continue
        for(let t=0;t<ix.length;t+=3){
          a.fromBufferAttribute(p,ix[t])
          b.fromBufferAttribute(p,ix[t+1])
          c.fromBufferAttribute(p,ix[t+2])
          const left=cell(Math.min(a.x,b.x,c.x)),near=cell(Math.min(a.z,b.z,c.z))
          const east=cell(Math.max(a.x,b.x,c.x)),south=cell(Math.max(a.z,b.z,c.z))
          for(let i=left;i<=east;i++)for(let j=near;j<=south;j++){
            const vehicles=grid.get(i*4096+j)
            if(!vehicles)continue
            for(const {matrix,box,item} of vehicles){
              local.a.copy(a).applyMatrix4(matrix)
              local.b.copy(b).applyMatrix4(matrix)
              local.c.copy(c).applyMatrix4(matrix)
              if(!box.intersectsTriangle(local))continue
              hit(item,o.name,tri)
            }
          }
        }
      }
      return output
    })
    if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(check))
    const hits=check.filter(x=>Object.keys(x.hits).length)
    console.log(check.length,'vehicles,',check.filter(x=>x.bus).length,'buses,',hits.length,'obstructions')
    for(const v of hits.slice(0,14))console.log(v.id,v.xyz.map(x=>x.toFixed(2)).join(' '),Object.keys(v.hits).slice(0,4))
    assert.equal(hits.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
