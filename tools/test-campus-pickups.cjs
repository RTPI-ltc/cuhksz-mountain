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
      // Sample the drawn terrain as well as the pedestrian colliders.
      // A road mesh on a higher terrace must never fill a stairwell.
      const pos=ground.geometry.attributes.position,N=ground.geometry.parameters.widthSegments
      const span=(value,start,pitch)=>{
        let l=0,h=N
        while(h-l>1){
          const mid=(l+h)>>1
          if(start(mid*pitch)>value)h=mid
          else l=mid
        }
        return l+(value-start(l*pitch))/(start(h*pitch)-start(l*pitch))
      }
      const X=i=>pos.getX(i),Z=i=>pos.getZ(i),Y=i=>pos.getY(i)
      const turf=(x,z)=>{
        const u=span(x,X,1),v=span(z,Z,N+1)
        const a=Math.floor(u),b=Math.floor(v),s=u-a,t=v-b,k=a+b*(N+1)
        return s+t<=1?Y(k)*(1-s-t)+Y(k+1)*s+Y(k+N+1)*t:
          Y(k+N+2)*(s+t-1)+Y(k+N+1)*(1-s)+Y(k+1)*(1-t)
      }
      const issues=[],checks=[],correct=[]
      let refusals=0
      for(const order of orders){
        const venue=model.pickups.get(order.shop)
        if(!venue)throw new Error('No campus route to '+order.shop)
        correct.push(order.shop)
        const used=new Set(),digits=new Set()
        for(const dest of [order.dest,...routes.options(order.index).map(d=>d.id)]){
          const r=routes.trip(order.index,dest),p=r.sample(r.pick,3.12*r.meta.side)
          const key=[p.x,p.z,p.y].map(v=>v.toFixed(2)).join(',')
          const digit=r.meta.code.at(-1)
          const approach=venue.desks?key+'/'+digit:key
          if(used.has(approach))continue
          used.add(approach)
          street=baySurface(r)
          setup(r)
          // Negative checks use a separate, disposable state. The real
          // journeys below must still walk both ways from their own bays.
          if(used.size===1){
            const probe=onCampus(r,venue,foot)
            for(const other of orders.filter(t=>t.site===order.site)){
              const neighbour=model.pickups.get(other.shop)
              for(const pt of neighbour.desks||[neighbour.handoff]){
                if(pt===probe.handoff)continue
                const [x,y,z]=pt.stand
                Object.assign(probe.person,{x,y,z})
                if(probe.action()==='collect'||probe.take())
                  throw Error('Wrong pickup for '+order.shop+' at '+other.shop)
                refusals++
              }
            }
            probe.reset()
          }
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
              if(cmd!=='riding'&&turf(v.x,v.z)>v.y+.123){
                const {x,y,z}=v
                issues.push({id:order.index+1,dest,via,hz,reason:'terrain',x,y,z,actual:turf(x,z)})
                break
              }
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
                  if(venue.desks){
                    const {desk}=room
                    if(String(desk.digit)!==digit)throw Error('Table mismatch for '+r.meta.code)
                    const closest=venue.desks.slice().sort((a,b)=>{
                      const d=p=>Math.hypot(p.stand[0]-v.x,p.stand[2]-v.z)
                      return d(a)-d(b)
                    })[0]
                    if(closest!==desk)throw Error('Pickup from neighbouring table '+closest.digit)
                    digits.add(digit)
                  }
                  const [x,y,z]=room.handoff.face
                  if(Math.hypot(x-v.x,z-v.z)>.79||y-v.y<.71||y-v.y>1.25)throw Error('Bag out of reach '+order.shop)
                  if(!room.take()||room.take())throw Error('Pickup must run once')
                  const origin=[v.x,v.y,v.z]
                  for(let j=0;j<=hz&&v.taking;j++){
                    room.walk({gas:true},1/hz)
                    if(origin[0]!==v.x||origin[1]!==v.y||origin[2]!==v.z)throw Error('Moving through counter '+order.shop)
                  }
                  if(!v.packed||v.taking)throw Error('Bag never transferred '+order.shop)
                  if(via==='mixed'){change();room.faceGoal()}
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
        if(venue.desks&&digits.size!==10)issues.push({id:order.index+1,digits:[...digits]})
      }
      return {correct,checks,issues,refusals,count:orders.length}
    })
    console.log(result.correct.length,'venues,',result.checks.length,'round trips,',result.refusals,'wrong pickups refused')
    assert.ok(result.refusals>0)
    for(const c of result.checks)if(c.hz===60)console.log(c.id,c.dest,c.via,c.seconds,c.sequence.join(' → '))
    for(const problem of result.issues)console.log(JSON.stringify(problem))
    assert.ok(result.count>=26)
    assert.equal(result.correct.length,result.count)
    assert.ok(result.checks.length>=result.count*2)
    assert.equal(result.issues.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
