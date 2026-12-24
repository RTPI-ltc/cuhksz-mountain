// The game may approach the same building on several different streets.
// Compare the area of the actual rider against a second pass containing only
// the rider. This accounts for the delivery shader, shelter roofs, bus stops,
// shop signs, and any foreground prop that slips in front of the lens.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const filter=process.argv.slice(3)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  const report=[],errors=[]
  try{
    const page=await browser.newPage({viewport:{width:384,height:216}})
    page.on('pageerror',e=>errors.push(e.message))
    await page.route('**/tools/cameras.html',route=>route.fulfill({contentType:'text/html',body:
      '<!doctype html><base href="../"><link rel=icon href="data:,"><canvas id="world"></canvas>'+
      '<script type="importmap">{"imports":{"three":"./vendor/three.module.min.js"}}</script>'}))
    await page.goto(root+'tools/cameras.html')
    const count=await page.evaluate(async filter=>{
      const T=await import('three')
      const {createView}=await import('./src/dispatch-view.js')
      const {shift}=await import('./src/ride.js')
      const {orders}=await import('./src/dining.js')
      const view=await createView({capture:true})
      const {renderer,camera,rider,trip}=view.inspection
      const gl=renderer.getContext()
      const ink=new T.MeshBasicMaterial({color:0xff00ff,toneMapped:false})
      rider.traverse(m=>{if(m.isMesh&&!m.material.transparent)m.material=ink.clone()})
      function coverage(data){
        gl.readPixels(0,0,innerWidth,innerHeight,gl.RGBA,gl.UNSIGNED_BYTE,data)
        let count=0,edge=0
        for(let j=0;j<data.length;j+=4){
          if(data[j]>241&&data[j+1]<13&&data[j+2]>241){
            count++
            const x=(j/4)%innerWidth
            if(!x||x===innerWidth-1||j<innerWidth*4||j>=data.length-innerWidth*4)edge++
          }
        }
        return {count,edge}
      }
      const samples=[],sites=new Set(),used=new Set()
      for(const o of orders){
        if(sites.has(o.site))continue
        sites.add(o.site)
        for(const dest of view.options(o.index)){
          const course=trip(o.index,dest.id)
          for(const end of [false,true]){
            const station=end?course.stop:course.pick
            const id=end?dest.id:o.site
            if(filter.length&&!filter.includes(id))continue
            const key=[end,id,end?course.meta.finish:course.meta.side]
            // Match both the final line and the curve leading into it.
            for(const back of [0,5,15]){
              const q=course.sample(station-back)
              key.push(Math.round(q.x),Math.round(q.z),Math.round(q.y*2),Math.round(q.yaw*14))
            }
            if(used.has(key.join()))continue
            used.add(key.join())
            samples.push({end,id,n:o.index,dest:dest.id,shop:o.shop})
          }
        }
      }
      window.check=({start,end})=>{
        const data=new Uint8Array(innerWidth*innerHeight*4),result=[]
        view.fit()
        for(const item of samples.slice(start,end)){
          const r=view.select(item.n,item.dest)
          const p=shift(r)
          p.carry=item.end
          const station=item.end?r.stop:r.pick
          const stations=item.end&&item.id==='gate'?Array.from({length:41},(_,i)=>10-.25*i):[8,6.5,5,2,0]
          for(const d of stations){
            p.s=station-d;p.speed=Math.sqrt(d*13.4);p.locked=d===0
            view.render(p,18,1/60,false)
            const {count:visible}=coverage(data)
            renderer.render(rider,camera)
            const {count:total,edge}=coverage(data)
            result.push({...item,d,width:innerWidth,total,visible,edge})
          }
        }
        return result
      }
      return samples.length
    },filter)
    console.log(count,'unique street approaches')
    for(const [width,height] of [[384,216],[216,468]]){
      await page.setViewportSize({width,height})
      for(let i=0;i<count;i+=5)report.push(...await page.evaluate(range=>window.check(range),{start:i,end:i+5}))
      console.log(width,report.length,'finished')
    }
    const failures=report.filter(a=>a.total<42||a.edge>2||a.visible<a.total*.9)
    console.log(report.length,'samples,',failures.length,'obstructions')
    if(failures.length)console.log(failures.slice(0,8))
    if(process.env.ARRIVAL_LOG)fs.writeFileSync(process.env.ARRIVAL_LOG,JSON.stringify(report))
    assert.deepEqual(errors,[])
    assert.ok(count>0)
    assert.equal(failures.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
