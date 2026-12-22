// x is across the plaza. q is distance inward from the gate, in metres.
// The foot, cab and camera use the same physical elevations as the geometry.
export const RISE=5.15,BASE=3.55,RUN=4.8,LAND=1.1,TOP=BASE+2*RUN+LAND
export const stairX=-5.25,halfStair=2.32
export const levels=['B1','1F','2F']
export function layout(meta){
  const student=meta.site==='student'
  const target=meta.floor==='2F'?1:meta.floor==='1F'?0:-1
  const step=student?1:meta.site==='td'?-1:target
  const width=student?44:step?24:meta.site==='conference'?42:24
  const door=step?18.6:6.3
  const lifts=step?(student?[-18.65,-15.64]:[-9.55]):[]
  return {target,step,door,width,student,lifts,cafe:meta.site==='txd'}
}
export function stairHeight(q){
  const linear=Math.max(0,Math.min(1,(q-BASE)/RUN))
  const upper=Math.max(0,Math.min(1,(q-BASE-RUN-LAND)/RUN))
  return (linear+upper)*.5
}
// Slots include the pair of glass entrances on the upper terrace.
export const studentDoors=[[-5.45,0,5.45],[-11.2,-8.15,0]]
export function doorway(plan,level,x,margin=.23){
  if(plan.cafe)return Math.abs(x)<4.9-margin
  if(!plan.student)return Math.abs(x)<1.8-margin
  return studentDoors[level].some(c=>Math.abs(x-c)<(level&&c===0?1.18:1.32)-margin)
}
export function furniture(level){
  return level?[[4.85,14.9,2.6,2.62],[8.98,14.9,2.6,2.62],[13.13,14.9,2.6,2.62],
    [-5.08,18.05,3.64,.76],[-1.86,17.97,.73,.79]]:
    [[9.26,15,2.17,2.48],[12.74,15,2.17,2.48],[16.22,15,2.17,2.48],
    [4.5,6.67,4,.53]]
}
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const smooth=n=>n*n*(3-2*n)
export function pedestrian(plan,floors,preview=false){
  const {target,step,door,width,student,lifts}=plan
  const furnitureBlocks=student?[furniture(0),furniture(1)]:null
  const front=student?4.41:1.14
  const targetHall=floors.get(target)
  const pickup=[targetHall.pickX,door+targetHall.depth-4.65]
  const person={x:0,y:0,q:-3.05,yaw:0,pitch:0,steps:0,heading:0,moving:false,level:0,packed:false}
  const v=person
  const cabs=lifts.map(x=>({x,y:0,at:0,open:1,motion:null}))
  const stairZone=(x,q)=>step&&q>BASE&&q<TOP&&Math.abs(x-stairX)<halfStair
  const core=(x,q)=>cabs.find(l=>Math.abs(l.x-x)<1.43&&q>9.14&&q<12.42)
  const inCab=()=>cabs.find(l=>Math.abs(l.x-v.x)<1.04&&v.q>9.98&&v.q<12.3)
  const call=()=>cabs.find(l=>Math.abs(l.x-v.x)<1.35&&v.q>7.35&&v.q<=9.98&&v.level!==l.at)
  const approach=()=>inCab()||call()
  function operate(){
    const cab=approach()
    if(!cab||cab.motion)return false
    const boarding=!!inCab(),to=boarding?(v.level===0?step:0):v.level
    cab.motion={time:0,to,from:cab.at,boarding}
    return true
  }
  function advance(dt){
    for(const cab of cabs){
      const ride=cab.motion
      if(!ride)continue
      const t=ride.time+=dt
      cab.open=clamp(Math.max(1-t/.64,(t-3.5)/.64),0,1)
      const phase=smooth(clamp((t-.65)/2.8,0,1))
      cab.y=(ride.from+(ride.to-ride.from)*phase)*RISE
      if(ride.boarding)v.y=cab.y
      if(t>=3.5){
        cab.at=ride.to
        if(ride.boarding)v.level=ride.to
      }
      if(t>=4.14){cab.open=1;cab.motion=null}
    }
  }
  function clear(x,q){
    // A connected walkable volume from the parked scooter into the dining hall.
    if(q< -4.25||Math.abs(x)>width/2-.45)return false
    if(q< -3.16&&Math.abs(x)<1.19)return false // Scooter stays in its bay.
    if(q<1.95)return v.level===0&&Math.abs(x)<(q<-.62?3.7:front)
    if(student&&q>5.9&&q<door){
      if(furnitureBlocks[v.level].some(([a,b,w,d])=>Math.abs(x-a)<w/2+.2&&Math.abs(q-b)<d/2+.2))return false
      if(q>door-1.26&&studentDoors[v.level].some(c=>Math.abs(Math.abs(x-c)-(v.level&&!c?1.18:1.32))<.17))return false
    }
    if(q>=door-.33){
      if(Math.abs(q-door)<.34&&!doorway(plan,v.level,x))return false
      if(q<=door+.34)return floors.has(v.level)
      const f=floors.get(v.level)
      if(!f)return false
      const z=door+f.depth-2-q
      return Math.abs(x)<f.width*.5-.74&&z>=1.69&&!f.blocks.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d)
    }
    if(!step)return true
    // A landing at each end. The banisters prohibit entering mid-flight.
    if(stairZone(v.x,v.q)&&q>BASE&&q<TOP&&Math.abs(x-stairX)>halfStair-.23)return false
    if(q>BASE-.13&&q<TOP+.13&&Math.abs(Math.abs(x-stairX)-halfStair)<.225)return false
    if(stairZone(x,q)){
      if(!stairZone(v.x,v.q)&&((v.q<=BASE&&v.level!==0)||(v.q>=TOP&&v.level!==step)))return false
      return Math.abs(x-stairX)<halfStair-.22
    }
    if(stairZone(v.x,v.q))return q<=BASE||q>=TOP
    // Keep both sides of the stairwell protected from falls.
    if(v.level===step&&q<BASE+.25)return false
    if(v.level===0&&q>TOP-.24&&q<TOP+.38&&Math.abs(x-stairX)<halfStair+.14)return false
    const lift=core(x,q)||core(v.x,v.q)
    if(lift){
      if(lift.at!==v.level||lift.motion||lift.open<.95)return false
      if(q>11.82||Math.abs(x-lift.x)>(q<9.92?.71:1.003))return false
      if(v.q>=12.42||Math.abs(v.x-lift.x)>1.43)return false
    }
    return true
  }
  function action(){
    if(cabs.some(l=>l.motion?.boarding))return 'riding'
    if(inCab())return 'lift'
    if(call())return call().motion?'waiting':'call'
    if(preview)return ''
    if(!v.packed&&target===v.level&&v.q>door&&Math.hypot(v.x-pickup[0],v.q-pickup[1])<1.68)return 'collect'
    if(v.packed&&v.q<0&&Math.hypot(v.x,v.q+3.05)<1.3)return 'mount'
    return ''
  }
  function hint(){
    const busy=cabs.find(l=>l.motion?.boarding)
    if(busy)return [busy.x,10.92,'电梯前往 '+levels[busy.motion.to+1]]
    if(inCab())return [inCab().x,9,'电梯内 · 后退可出梯']
    if(call())return [call().x,9.4,'呼叫电梯']
    const goal=v.packed?0:target
    if(v.q>door+.2&&(v.packed||v.level!==goal)){
      if(v.q>pickup[1]-1.75&&Math.abs(v.x)>.68)return [0,pickup[1],'沿餐线回到中间走道']
      if(Math.abs(v.x)>1.25&&v.q<door+2.84)return [0,door+1.42,'走向出口']
      return [0,door-1.62,plan.cafe?'离开吧台':'从玻璃门离开']
    }
    if(step&&v.x<stairX-halfStair-.16&&v.q<door){
      const out=v.level===0&&goal===0
      const x=student?-11.14:-7.93
      if(v.q>7.18&&v.q<12.41&&v.x<x-.35)return [v.x,6.78,'走出电梯厅']
      if(v.x<x-.35&&v.q<12.41)return [x,6.78,'沿电梯厅到转角']
      if(!out&&v.level===step&&v.q<TOP+.7)return [x,TOP+1.62,'走向餐厅平台']
      if(v.level===0&&v.q>BASE-.26)return [x,2.56,'走向一层前厅']
    }
    if(v.q<1.92&&!v.packed)return [0,2.35,'穿过入口']
    if(v.level!==goal||stairZone(v.x,v.q)){
      if(!stairZone(v.x,v.q)&&v.q>door-1.38)return [v.x,door-2.1,'走到门外平台']
      if(goal===step){
        if(!stairZone(v.x,v.q)&&Math.abs(v.x-stairX)>halfStair-.26)return [stairX,2.54,'到左侧大台阶']
        return [stairX,TOP+1.62,step>0?'沿台阶上二楼':'沿台阶下楼']
      }
      if(!stairZone(v.x,v.q)&&Math.abs(v.x-stairX)>halfStair-.26)return [stairX,TOP+1.62,'前往楼梯平台']
      return [stairX,2.54,step>0?'下楼回一层':'上楼回一层']
    }
    if(v.packed){
      if(step&&v.q<=BASE+.12&&Math.abs(v.x)>.74)return [0,2.56,'走向出口']
      if(step&&v.q>TOP&&Math.abs(v.x)>2.4)return [0,TOP+1,'回到主通道']
      if(Math.abs(v.x)>front-.15)return [0,2.5,'走向出口']
      return [0,-3.05,'回电动车旁']
    }
    if(v.q<door+.3){
      if(student&&v.q>TOP+.53&&doorway(plan,v.level,v.x,.42))return [studentDoors[v.level].find(c=>Math.abs(v.x-c)<1.05),door+1.22,'进入餐厅']
      if(Math.abs(v.x)>.72)return [0,door-2.27,plan.cafe?'前往咖啡吧':'走到餐厅门前']
      return [0,door+1.2,plan.cafe?'进入架空层':'进入餐厅']
    }
    if(Math.abs(v.x)>1.25&&v.q<door+2.84)return [0,door+1.42,'走向中间通道']
    if(v.q<pickup[1]-.34&&Math.abs(pickup[0])>1.5&&Math.abs(v.x)<1.97)
      return [0,pickup[1],'穿过中间走道']
    return [...pickup,'到取餐口']
  }
  let turn=null
  function faceGoal(){
    const [x,q]=hint()
    const a=Math.atan2(v.x-x,q-v.q)
    turn={from:v.yaw,angle:Math.atan2(Math.sin(a-v.yaw),Math.cos(a-v.yaw)),k:0}
  }
  function look(dx,dy){
    turn=null
    v.yaw-=dx*.0055
    v.pitch=clamp(v.pitch-dy*.0045,-.49,.51)
  }
  function walk(keys,dt){
    const wasRiding=cabs.some(l=>l.motion?.boarding)
    advance(dt)
    if(turn){
      turn.k=Math.min(1,turn.k+dt*2.7)
      v.yaw=turn.from+turn.angle*smooth(turn.k);v.pitch*=1-turn.k
      if(turn.k===1)turn=null
    }
    const a=+!!keys.right-+!!keys.left,b=+!!keys.gas-+!!keys.brake
    const free=!cabs.some(l=>l.motion?.boarding)
    const d=free&&!turn&&!wasRiding?dt*(stairZone(v.x,v.q)?2.75:3.64)/Math.max(1,Math.hypot(a,b)):0
    const dx=(a*Math.cos(v.yaw)-b*Math.sin(v.yaw))*d,dq=(b*Math.cos(v.yaw)+a*Math.sin(v.yaw))*d
    const count=Math.max(1,Math.ceil(d/.063)),xx=v.x,qq=v.q
    for(let i=0;i<count;i++){
      const x=v.x+dx/count,q=v.q+dq/count
      if(clear(x,v.q))v.x=x
      const stairs=stairZone(v.x,v.q)
      if(clear(v.x,q))v.q=q
      if(stairs&&!stairZone(v.x,v.q))v.level=v.q<=BASE?0:step
    }
    const dist=Math.hypot(v.x-xx,v.q-qq)
    v.moving=dist>.00001
    if(v.moving){
      const h=Math.atan2(xx-v.x,v.q-qq)
      v.heading+=Math.atan2(Math.sin(h-v.heading),Math.cos(h-v.heading))*Math.min(dt*17,1)
      v.steps+=dist
    }
    const stairs=stairZone(v.x,v.q)
    if(free)v.y=stairs?step*RISE*stairHeight(v.q):v.level*RISE
    if(v.q<-.76)v.y=-.094*clamp((-v.q-2.15)/.6,0,1)
    const command=action(),[x,q,label]=hint()
    const distance=Math.hypot(x-v.x,q-v.q)
    const floor=stairs?levels[v.level+1]+' → '+levels[(v.level?0:step)+1]:levels[v.level+1]
    return {command,label,floor,stairs,remaining:distance,x,q,
      progress:clamp((v.q+3)/(pickup[1]+3),0,1)}
  }
  return {person,cabs,walk,operate,look,faceGoal,action,clear,pickup,plan}
}
