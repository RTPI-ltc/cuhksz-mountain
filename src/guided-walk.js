import {along,project,atCabinStop} from './pedestrian-path.js'
import {itinerary} from './walk-routes.js'

const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
const yaw=(p,[x,,z])=>Math.atan2(p.x-x,p.z-z)
const limit=(x,r)=>Math.min(r,Math.max(-r,x))
const distance=(p,[x,y,z])=>Math.hypot(p.x-x,Math.max(0,Math.abs(p.y-y)-.29),p.z-z)
const endCue=(name,back)=>back?'回到'+name:'走到'+name

// The player may walk normally, follow along the paving, or use the other
// lift in a pair. Only the lift operator can change floors inside a car.
// Steering here always passes through the normal wall and stair collisions.
export function guidedWalk(model,foot,lifts,spec){
  const {branches,face,counter,sight}=itinerary(model,spec)
  let branch=branches[0],level=0,back=false,following=false,wrong='',blocked=0,settle=false
  let paused=false,framed=false
  // Stay far enough below the route bar to read the high counter fascia.
  const arrivalPitch={cleaners:-.078,qsalon:-.112,c203:-.126,c206:-.161,c215:-.109,b105:-.111,b203:-.171,b226:-.104,a101:-.087,a106:-.048,a109:-.157,wind:.273,duanwind:.273,lift:.194,second:.194,cup:.104,symposium:.152,
    mmdesk:.024,mmgreen:-.088,mmartcase:-.123,minervac105:-.119,minervac104:-.104,minervaretreat:-.148,
    first:.096,tea:.104,pizza:.015,burger:.015,muse:.113,pavilion:-.092,portrait:.061,pond:.374}[spec.counterView||spec.key]??.062
  const first=branch.stages[0],[x,y,z]=first.points[0]
  const ground=foot.test(x,z,y,.42,.64)
  if(ground==null)throw new Error('Walk starts off the ground at '+spec.key)
  const start={x,y:ground,z,pitch:-.065,yaw:yaw({x,z},sight||along(first,3.6))}
  const goal=()=>back?0:branch.stages.length-1
  function locate(pos){
    const {active,flight}=lifts
    if(!flight&&active?.inside){
      const choice=branches.find(p=>p.lift===active.lift)
      if(choice){
        branch=choice
        const code=active.lift.stops[active.index].code
        const i=branch.stages.findIndex(s=>s.code===code)
        wrong=i<0?code:''
        if(i>=0)level=i
      }
    }
    const {stages,total}=branch
    const stage=stages[level],dir=back?-1:1,destination=stages[goal()]
    const needsLift=wrong!==''||level!==goal()
    const target=back?destination.points[0]:destination.points.at(-1)
    const arrived=!needsLift&&!flight&&distance(pos,target)<(following?.055:.53)
    const {point,i,at,distance:cross}=project(stage,pos,back,.012,.24)
    const car=active?.lift===branch.lift&&!!branch.lift
    const inside=car&&lifts.ready
    const choice=needsLift?destination.code:''
    const waiting=needsLift&&inside&&(!following||wrong!==''||atCabinStop(stage,pos,back))
    const name=back?spec.from:spec.title
    const metres=Math.max(0,back?at:total-at)+cross
    const off=cross>1.5
    const dirPoint=along(stage,at+dir*(off?.44:2.8))
    let aim=off?dirPoint:point
    if(wrong){
      const [x,,z]=level?stage.points[0]:stage.points.at(-1)
      aim=[x,pos.y,z]
    }
    let label=(back?stage.back:stage.signs)?.find(([n])=>i<=n)?.[1]
    if(label&&/车边|停车处/.test(label))label=endCue(spec.from,true)
    if(label)label=label.replace('，按 E 上 B1','，上 B1')
    if(!label)label=needsLift?'进入电梯，选 '+choice:endCue(name.split(' · ')[0],back)
    if(needsLift&&(back?i<=1:i===stage.points.length-1))label='走进电梯，前往 '+choice
    if(off)label='回到步行路线'
    if(paused)label='前方有遮挡，请手动绕行'
    if(wrong)label='当前在 '+wrong+'，请回电梯选 '+choice
    if(waiting)label='请在电梯面板选 '+choice
    if(flight)label=flight.src.code+' → '+flight.dst.code+'　乘梯中'
    if(arrived)label=back?'已返回'+name:'已到达'+name
    const hold=waiting||!!flight
    const desired=arrived&&face&&!back?face:off||wrong?aim:dirPoint
    const bearing=angle(yaw(pos,desired)-pos.yaw)
    return {name,back,level,stage,at,dir,choice,wrong,point:aim,i,metres:arrived?0:metres,off,arrived,
      label,hold,following,flight:!!flight,waiting,bearing,desired,total}
  }
  function pause(){
    following=false;blocked=0;paused=false;settle=false;framed=false
  }
  function toggle(pos){
    const hint=locate(pos)
    if(hint.hold)return
    if(hint.arrived){
      back=!back;following=true
    }else following=!following
    blocked=0;paused=false;settle=false;framed=false
  }
  // Ease into corners before turning, and look down into descending steps.
  // Never smooth the collision height, which must stay on each tread.
  function advance(pos,dt,fast){
    if(!following&&!settle)return false
    const h=locate(pos)
    if(h.hold)return false
    if(h.arrived){
      following=false
      if(back||!face){settle=false;return false}
      settle=true;framed=true
    }
    const pitch=settle?arrivalPitch:limit(-.065+Math.atan2(h.desired[1]-pos.y,3.1)*.78,.59)
    const turn=limit(h.bearing*Math.min(1,dt*8.2),dt*(fast?4.6:3.1))
    pos.yaw+=turn
    pos.pitch+=(pitch-pos.pitch)*Math.min(1,dt*5.2)
    if(settle){
      if(Math.abs(h.bearing)<.009&&Math.abs(pitch-pos.pitch)<.009)settle=false
      return true
    }
    if(Math.abs(h.bearing)>1.04)return true
    const dx=h.point[0]-pos.x,dz=h.point[2]-pos.z,d=Math.hypot(dx,dz)
    const speed=(fast?6.58:3.61)*(1-.55*Math.abs(h.bearing))
    const k=Math.min(1,dt*speed/(d||1)),x=pos.x,z=pos.z
    if(d>1e-6)foot.move(pos,dx*k,dz*k)
    const progressed=(pos.x-x)*dx+(pos.z-z)*dz
    blocked=progressed<d*dt*.08?blocked+dt:0
    if(blocked>.54){pause();paused=true}
    return true
  }
  return {start,spec,get plan(){return {spec,branch,counter,thresholds:model.thresholds}},locate,toggle,pause,advance,get following(){return following},get framed(){return framed}}
}
