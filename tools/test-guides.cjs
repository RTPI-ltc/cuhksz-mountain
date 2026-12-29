// Exercise the real guide, lift cars and campus collisions. No positions
// or floor indices are injected after a route begins. The third run even
// takes the wrong floor and then requests the original destination.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    await require('./open-studio.cjs')(page,root)
    const results=await page.evaluate(async()=>{
      const source=file=>import(new URL('src/'+file+'.js',document.baseURI))
      const {routes}=await source('walk-routes')
      const {guidedWalk}=await source('guided-walk')
      const {liftOperator}=await source('lift-operator')
      const {footing}=await source('footing')
      const {model,at}=window,foot=footing(model,at)
      const results=[]
      for(const spec of routes)for(const mode of ['normal','fast','jitter']){
        const lifts=liftOperator(model.lifts)
        const tour=guidedWalk(model,foot,lifts,spec),pos={...tour.start}
        let wrong=mode==='jitter'&&['wind','lift','workshop','hc803'].includes(spec.key)
        let frames=0,metres=0,rest=0,fault=null
        const floors=[]
        tour.toggle(pos)
        for(;frames<18000;frames++){
          const dt=mode==='normal'?1/60:mode==='fast'?1/31:[.052,1/120,1/54,.021][frames%4]
          const {x,z,y}=pos
          lifts.update(pos,dt)
          tour.advance(pos,dt,mode==='fast')
          const moved=Math.hypot(x-pos.x,z-pos.z)
          metres+=moved
          const h=tour.locate(pos)
          if(moved>dt*7+.00001||!lifts.flight&&Math.abs(pos.y-y)>.6){fault='jump';break}
          if(h.arrived){
            if(rest++<75)continue
            if(h.back)break
            tour.toggle(pos)
            rest=0
            continue
          }
          if(h.waiting){
            if(lifts.active.v>-.95){fault='stopped too close to closing doors';break}
            const {stops}=lifts.active.lift
            const i=wrong?(spec.key==='wind'?stops.findIndex(t=>t.code==='1F'):spec.key==='workshop'?1:2):stops.findIndex(p=>p.code===h.choice)
            wrong=false
            floors.push(stops[i].code)
            if(!lifts.start(pos,i)){fault='could not board';break}
          }
          if(!tour.following){fault='stuck';break}
        }
        if(frames>=18000)fault='timeout'
        const h=tour.locate(pos)
        results.push({key:spec.key,mode,metres:metres.toFixed(2),floors,frames,
          returned:h.back&&h.arrived,fault:fault&&{fault,i:h.i,at:h.at,pos,point:h.point}})
        lifts.reset()
      }
      return results
    })
    for(const r of results){
      assert.equal(r.fault,null,JSON.stringify(r))
      assert.ok(r.returned,JSON.stringify(r))
      const stops={simupper:['2F','1F'],mmdesk:['B2','B3'],mmgreen:['B2','B3'],wind:['B1','B3'],burger:['LG','1F'],pizza:['LG','1F'],lift:['2F','1F'],workshop:['3F','1F']}[r.key]||(/^hc\d/.test(r.key)?[r.key[2]+'F','1F']:[])
      if(r.mode==='jitter'&&r.key==='hc803')stops.unshift('7F')
      if(r.mode==='jitter'&&r.key==='wind')stops.unshift('1F')
      if(r.mode==='jitter'&&r.key==='workshop')stops.unshift('2F')
      if(r.mode==='jitter'&&r.key==='lift')stops.unshift('3F')
      assert.deepEqual(r.floors,stops,JSON.stringify(r))
      if(r.mode==='normal')console.log(r.key,r.metres+' m',r.floors.join(' → '))
    }
    console.log(results.length,'round trips')
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
