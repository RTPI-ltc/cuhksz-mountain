// Run the real pedestrian controller on the delivery model. Hold forward
// between actions, without setting any level, position or interaction flag.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',e=>console.error(e))
    await page.route('**/test-controller',r=>r.fulfill({contentType:'text/html',
      body:'<script type="importmap">{"imports":{"three":"./vendor/three.module.min.js"}}</script>'}))
    await page.goto(root+'test-controller')
    const result=await page.evaluate(async()=>{
      const {makeModel}=await import('./src/world.js')
      const {footing}=await import('./src/footing.js')
      const {plan}=await import('./src/courses.js')
      const {orders}=await import('./src/dining.js')
      const {onCampus,baySurface}=await import('./src/campus-walk.js')
      const {landscape}=await import('./src/track.js')
      let routes,street,ground
      const {model,at}=await makeModel(true,data=>{
        ground=data.ground
        return routes=plan(data)
      })
      const setup=landscape(model,ground),foot=footing(model,at,(...p)=>street(...p))
      const issues=[],checks=[],correct=[]
      for(const order of orders){
        const venue=model.pickups.get(order.shop)
        if(!venue)throw new Error('No campus route to '+order.shop)
        correct.push(order.shop)
        const used=new Set()
        for(const dest of [order.dest,...routes.options(order.index).map(d=>d.id)]){
          const r=routes.trip(order.index,dest),p=r.sample(r.pick,3.12*r.meta.side)
          const key=[p.x,p.z,p.y].map(v=>v.toFixed(2)).join(',')
          if(used.has(key))continue
          used.add(key)
          street=baySurface(r)
          setup(r)
          for(const hz of [60,23])for(const via of (venue.alternatives?['steps','lift','mixed']:['default'])){
            const room=onCampus(r,venue,foot),v=room.person
            const sequence=[]
            const change=()=>{
              const {x,y,z}=v
              if(!room.changeRoute()||x!==v.x||y!==v.y||z!==v.z)throw Error('route selection moved the walker')
            }
            if(via==='lift')change()
            let stale=0,run=0,previous=-1
            while(++run<hz*r.meta.limit){
              const status=room.walk({gas:true},1/hz)
              const cmd=status.command
              if(cmd==='lift'||cmd==='mount'||cmd==='collect'){
                sequence.push(status.floor+' '+cmd)
                if(cmd==='mount'){
                  if(status.stairs)throw Error(order.shop+' bay is on the street')
                  break
                }
                if(cmd==='collect'&&status.floor!==(order.floor==='下首层'&&venue.lift?'LG':order.floor))
                  throw Error(order.shop+' incorrect pickup floor '+status.floor)
                if(cmd==='lift'&&!room.operate())throw Error('unavailable lift')
                if(cmd==='collect'){
                  v.packed=true
                  if(via==='mixed')change()
                  room.faceGoal()
                }
              }
              if(cmd==='riding'||v.steps-previous>.08){previous=v.steps;stale=0}
              if(++stale>=hz*1.88||run===hz*r.meta.limit-1){
                const {x,z,y,yaw}=v
                const h=foot.test(x-.055*Math.sin(yaw),z-.055*Math.cos(yaw),y)
                issues.push({id:order.index+1,dest,via,hz,sequence,reason:foot.reason,h,x,y,z,yaw,status})
                break
              }
            }
            if(sequence.at(-1)?.endsWith('mount')){
              if(via!=='default'&&sequence.filter(t=>t.includes('lift')).length!==({steps:0,lift:2,mixed:1})[via])
                throw Error('Incorrect '+via+' sequence: '+sequence.join(', '))
              checks.push({id:order.index+1,dest,via,hz,sequence,seconds:Math.round(run/hz)})
            }
            room.reset()
          }
        }
      }
      return {correct,checks,issues,count:orders.length}
    })
    console.log(result.correct.length,'venues,',result.checks.length,'round trips')
    for(const c of result.checks)if(c.hz===60)console.log(c.id,c.dest,c.via,c.seconds,c.sequence.join(' → '))
    for(const problem of result.issues)console.log(JSON.stringify(problem))
    assert.ok(result.count>=26)
    assert.equal(result.correct.length,result.count)
    assert.ok(result.checks.length>=result.count*2)
    assert.equal(result.issues.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
