// The pedestrian and the scooter share world coordinates. A stage follows a
// walkable strip on one floor. The lift carries the same person to the next
// strip, with no change of scene, ground mesh or camera coordinate system.
import {clamp,kerb} from './courses.js'
import {liftOperator} from './lift-operator.js'

const flat=(a,b)=>Math.hypot(b[0]-a[0],b[2]-a[2])
const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
const ease=t=>t*t*(3-2*t)
const pointOf=p=>[p.x,p.y,p.z]
const yaw=(a,b)=>Math.atan2(a[0]-b[0],a[2]-b[2])
const dist3=(v,t)=>Math.hypot(t[0]-v.x,t[2]-v.z,t[1]-v.y)
function strip(stage,bay,offset){
  const points=bay?[bay,...stage.points]:stage.points
  const lengths=[offset]
  for(let j=1;j<points.length;j++)lengths.push(lengths[j-1]+flat(points[j-1],points[j]))
  return {...stage,points,lengths,end:lengths.at(-1),shift:bay?1:0}
}

// Find the closest point along the route, allowing a player to leave the
// indicated line, look around freely and rejoin it at a different point.
function project(stage,v){
  const {points:P,lengths:L}=stage
  let best=Infinity,at=0,j=0
  for(let i=1;i<P.length;i++){
    const [x,y,z]=P[i-1],dx=P[i][0]-x,dz=P[i][2]-z
    const k=clamp(((v.x-x)*dx+(v.z-z)*dz)/(dx*dx+dz*dz||1),0,1)
    const dy=v.y-y-(P[i][1]-y)*k
    const err=(v.x-x-dx*k)**2+(v.z-z-dz*k)**2+dy**2
    if(err>=best)continue
    best=err;at=L[i-1]+k*(L[i]-L[i-1]);j=i
  }
  let i=v.packed?j-1:j
  const dir=v.packed?-1:1
  const off=best>1.96
  if(off&&dir*(L[i]-at)>2.4){
    const k=(at+dir*1.1-L[j-1])/(L[j]-L[j-1]||1)
    const point=P[j-1].map((a,n)=>a+(P[j][n]-a)*k)
    return {i,at,point,off}
  }
  if(P[i+dir]&&dir*(L[i]-at)<.24&&!off)i+=dir
  return {i,at,point:P[i],off:false}
}

export function onCampus(route,definition,foot,preview=false){
  const desk=definition.desks?.[Number(route.meta.code.at(-1))]
  const handoff=desk??definition.handoff
  if(desk){
    const hall=definition.stages.at(-1)
    const pickup={...hall,points:[...hall.points,desk.aisle,desk.stand],
      signs:[...hall.signs,[hall.points.length+1,'找尾号 '+desk.digit+' 的取餐桌']]}
    definition={...definition,stages:[...definition.stages.slice(0,-1),pickup]}
  }
  const branches=[definition,...(definition.alternatives||[])]
  const car=liftOperator(branches.map(t=>t.lift).filter(Boolean))
  const spot=route.sample(route.pick,route.meta.side*3.12)
  const bay=pointOf(spot)
  // Some halls have both an outdoor staircase and a bank of lifts.
  // Selecting another approach only changes the guide. In particular,
  // even when switching on the way back, the feet stay at the same xyz.
  const paths=branches.map(branch=>{
    const stages=[]
    for(const stage of branch.stages)
      stages.push(strip(stage,stages.length?null:bay,stages.at(-1)?.end||0))
    return stages
  })
  let stages=paths[0],target=stages.length-1,total=stages.at(-1).end
  const counter=stages.at(-1).points.at(-1)
  const indexOf=(stage,lift)=>lift.stops.findIndex(t=>t.code===stage.code)
  const first=stages[0].points
  const start=preview?Math.max(0,definition.preview??(first.length-(definition.lift?4:8))):0
  const [x,y,z]=first[start]
  const facing=yaw(first[start],first[start+1])
  const v={x,y:foot.test(x,z,y,.51,.66)??y,z,yaw:facing,pitch:0,heading:facing,level:0,steps:0,moving:false,
    packed:false,taking:null,get q(){return -this.z}}
  let turn=null,guided=true,exiting=false
  const height=definition.stairs
  function physical(){
    if(!height||car.flight)return null
    if(Math.abs(v.y-height[1])<.44)return 0
    if(Math.abs(v.y-height[3])<.44)return 1
    return -1
  }
  function follow(index){
    const level=physical()
    if(level==null||level<0||!paths[index])return false
    stages=paths[index]
    target=stages.length-1
    total=stages.at(-1).end
    v.level=level?target:0
    return true
  }
  function canSwitch(){
    return paths.length>1&&physical()>=0&&!car.flight&&!car.active?.inside&&action()===''
  }
  function changeRoute(){
    if(!canSwitch()||!follow(target?0:1))return false
    faceGoal()
    return true
  }
  function goal(){return v.packed?0:target}
  const other=()=>v.level===0?target:0
  function action(){
    if(v.taking)return 'taking'
    if(car.flight)return 'riding'
    if(car.ready&&!exiting&&(v.level!==goal()||preview||!guided)&&target>0)return 'lift'
    if(v.level!==goal())return ''
    if(v.packed){
      if(dist3(v,bay)<1.16)return 'mount'
    }else if(handoff){
      const {face}=handoff
      const dx=v.x-face[0],dz=v.z-face[2]
      if(Math.hypot(dx,dz)>.789||dist3(v,counter)>(guided?.206:.435))return ''
      if(desk&&Math.abs(dx*desk.axis[0]+dz*desk.axis[1])>=desk.half)return ''
      return 'collect'
    }else if(dist3(v,counter)<.252)return 'collect'
    return ''
  }
  function take(){
    if(!handoff||action()!=='collect')return false
    guided=true;turn=null;v.moving=false
    const heading=yaw(pointOf(v),handoff.face)
    v.taking={t:0,yaw:v.yaw,heading:v.heading,aim:heading,pitch:v.pitch,
      d:flat(pointOf(v),handoff.face),height:handoff.face[1]-v.y+.429,
      swivel:angle(-handoff.angle-heading)}
    return true
  }
  function operate(){
    if(action()!=='lift'||!car.start(v,indexOf(stages[other()],car.active.lift)))return false
    turn=null;v.moving=false
    return true
  }
  function hint(){
    const stage=stages[v.level]
    const {point,i,at,off}=project(stage,v)
    const index=i-stage.shift,command=action()
    const next=stages[command==='lift'||car.flight?other():goal()].code
    const lifting=v.level!==goal()
    const signs=v.packed?stage.back:stage.signs
    let label=signs?.find(([limit])=>index<=limit)?.[1]
    if(command==='taking')label='拿起 '+route.meta.code+' 号餐袋'
    else if(command==='riding')label='乘电梯到 '+next
    else if(command==='lift')label='乘电梯去 '+next
    else if(off)label='回到步行路线'
    else if(v.packed&&i===0&&!lifting)label='回到电动车旁'
    else if(lifting&&(v.packed?i<=1:i===stage.points.length-1))label='走进电梯，前往 '+next
    else if(!label)label=lifting?'走进电梯，前往 '+next:v.packed?'沿原路返回':'到'+route.meta.shop+'取餐口'
    const distance=Math.hypot(point[0]-v.x,point[2]-v.z)
    const level=physical(),stairs=level===-1
    const floor=height&&!target?(stairs?(v.packed?height[2]+' → '+height[0]:height[0]+' → '+height[2]):height[level*2]):stage.code
    return {label,command,next,point,index,along:at,x:point[0],q:-point[2],stairs,
      via:canSwitch()?(target?'改走楼梯':'改乘电梯'):'',
      floor:car.flight?stage.code+' → '+next:floor,remaining:distance,
      metres:(v.packed?at:total-at)+(off?distance:0),progress:clamp(at/total,0,1)}
  }
  function faceGoal(){
    if(car.flight||v.taking)return
    guided=true
    const a=yaw(pointOf(v),hint().point)
    turn={from:v.yaw,angle:angle(a-v.yaw),k:0}
  }
  function look(dx,dy){
    if(car.flight||v.taking||!dx&&!dy)return
    guided=false;turn=null
    v.yaw-=dx*.0055
    v.pitch=clamp(v.pitch-dy*.0045,-.49,.53)
  }
  function walk(keys,dt){
    if(v.taking){
      const a=v.taking
      a.t=Math.min(1,a.t+dt/.973)
      const k=ease(Math.min(1,a.t/.284))
      v.yaw=a.yaw+angle(a.aim-a.yaw)*k
      v.heading=a.heading+angle(a.aim-a.heading)*k
      v.pitch=a.pitch*(1-k)
      if(a.t===1){
        v.taking=null;v.packed=true
        faceGoal()
      }
      return hint()
    }
    const ride=car.flight
    car.update(v,dt)
    if(ride){
      if(!car.flight){
        v.level=stages.findIndex(s=>indexOf(s,car.active.lift)===car.active.index)
        v.heading=v.yaw;guided=true;exiting=true
      }
      return hint()
    }
    if(!car.active?.inside)exiting=false
    if(paths.length>1){
      if(car.active?.inside)follow(branches.findIndex(a=>a.lift===car.active.lift))
      else if(target&&physical()!==v.level)follow(0)
    }
    if(turn){
      turn.k=Math.min(1,turn.k+dt*2.83)
      v.yaw=turn.from+turn.angle*ease(turn.k);v.pitch*=1-turn.k
      if(turn.k===1)turn=null
    }
    const a=+!!keys.right-+!!keys.left,b=+!!keys.gas-+!!keys.brake
    if(a||b<0)guided=false
    const before=pointOf(v)
    // With the route centred, holding W steers gently around turns.
    // Strafing or mouse/touch look immediately returns to free walking.
    const auto=guided&&b>0&&!a
    let d=turn?0:dt*3.64/Math.max(1,Math.hypot(a,b))
    if(auto&&!turn){
      const goal=hint()
      if(goal.command)d=0
      else{
        const diff=angle(yaw(before,goal.point)-v.yaw)
        v.yaw+=clamp(diff,-dt*6.67,dt*6.67)
        if(Math.abs(diff)>dt*6.67+.083)d=0
        d=Math.min(d,goal.remaining)
      }
    }
    if(d&&(a||b)){
      const sn=Math.sin(v.yaw),cs=Math.cos(v.yaw)
      foot.move(v,(a*cs-b*sn)*d,(-b*cs-a*sn)*d)
    }
    if(guided&&handoff&&action()==='collect'){
      const diff=angle(yaw(pointOf(v),handoff.face)-v.yaw)
      v.yaw+=clamp(diff,-dt*4.2,dt*4.2)
      v.heading=v.yaw
    }
    const distance=flat(before,pointOf(v))
    v.moving=distance>.00001
    if(v.moving){
      const heading=yaw(before,pointOf(v))
      v.heading+=angle(heading-v.heading)*Math.min(dt*17,1)
      v.steps+=distance
    }
    return hint()
  }
  function board(from,k){
    v.x=from.x+(bay[0]-from.x)*k
    v.y=from.y+(bay[1]-from.y)*k
    v.z=from.z+(bay[2]-from.z)*k
    v.heading=from.heading+angle(spot.yaw+route.meta.side*Math.PI/2-from.heading)*k
    v.moving=k<1;v.steps=from.steps+k*dist3(from,bay)
  }
  return {native:true,desk,handoff,person:v,plan:{get target(){return target}},pickup:[counter[0],-counter[2]],car,foot,board,
    get stages(){return stages},changeRoute,
    walk,operate,take,action,faceGoal,look,reset:car.reset,get guided(){return guided}}
}

// The same centreline, pavement widths and kerb as track.js. In the bay
// the delivery road replaces the original draped pavement. Respect all
// upper and lower storeys even when walking next to the active lane.
export function baySurface(route){
  const {pts,ys,pick}=route
  const first=Math.max(1,pick-24),last=Math.min(pts.length-1,pick+24)
  const [u,v]=pts[pick]
  return (x,z,y)=>{
    if(Math.abs(x-u)>30||Math.abs(z-v)>30)return null
    let best=Infinity,h,along
    for(let j=first;j<=last;j++){
      const [a,b]=pts[j-1],dx=pts[j][0]-a,dz=pts[j][1]-b
      if(Math.abs(x-a)>6||Math.abs(z-b)>6)continue
      const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1),0,1)
      const d=(x-a-dx*t)**2+(z-b-dz*t)**2
      if(d>=best)continue
      best=d;along=j-1+t-pick;h=ys[j-1]+(ys[j]-ys[j-1])*t
    }
    if(best>4.64**2||Math.abs(y-h)>1.35)return null
    return h+kerb(along,Math.sqrt(best))
  }
}

export function walkRadar(ctx,room){
  const {person:v,status:s,stages}=room
  const {points:line,lengths}=stages[v.level]
  const extent=13.83+4.17*clamp(1-s.remaining/18,0,1)
  ctx.save()
  ctx.fillStyle='#e4ecdc';ctx.fillRect(0,0,400,400)
  ctx.translate(200,224)
  ctx.rotate(v.yaw)
  ctx.scale(extent,extent)
  ctx.translate(-v.x,-v.z)
  room.foot.drawPlan(ctx,v,room.car.flight)
  ctx.lineCap=ctx.lineJoin='round'
  // Clip each segment by actual elevation. Two flights of a staircase
  // can share a footprint while pointing in opposite directions.
  const y=room.car.flight?room.car.flight.src.y:v.y
  const next=new Path2D(),trail=new Path2D()
  const mark=(path,x,z,dx,dz,a,b)=>{
    if(a>=b)return
    path.moveTo(x+dx*a,z+dz*a)
    path.lineTo(x+dx*b,z+dz*b)
  }
  for(let j=1;j<line.length;j++){
    const [x0,y0,z0]=line[j-1],[x1,y1,z1]=line[j]
    const dy=y1-y0,dx=x1-x0,dz=z1-z0
    if(Math.min(y0,y1)>y+2.47||Math.max(y0,y1)<y-2.47)continue
    const a=dy?clamp((y-y0-Math.sign(dy)*2.47)/dy,0,1):0
    const b=dy?clamp((y-y0+Math.sign(dy)*2.47)/dy,0,1):1
    const t=clamp((s.along-lengths[j-1])/(lengths[j]-lengths[j-1]||1),a,b)
    mark(v.packed?next:trail,x0,z0,dx,dz,a,t)
    mark(v.packed?trail:next,x0,z0,dx,dz,t,b)
  }
  ctx.strokeStyle='#fff9';ctx.lineWidth=.746;ctx.stroke(trail)
  ctx.strokeStyle='#8eaca3';ctx.lineWidth=.298;ctx.stroke(trail)
  ctx.strokeStyle='#fff';ctx.lineWidth=1.057;ctx.stroke(next)
  ctx.strokeStyle='#146453';ctx.lineWidth=.556;ctx.stroke(next)
  const goal=v.packed?line[0]:line.at(-1)
  const targetIsLift=v.level!==(v.packed?0:stages.length-1)
  if(!room.car.flight&&Math.hypot(s.x-goal[0],s.q+goal[2])>.421){
    ctx.beginPath();ctx.arc(s.x,-s.q,.449,0,Math.PI*2)
    ctx.fillStyle='#e87429';ctx.lineWidth=.144;ctx.fill();ctx.strokeStyle='#fff';ctx.stroke()
  }
  if(Math.abs(goal[1]-y)<1.41&&!room.car.flight){
    ctx.translate(goal[0],goal[2])
    ctx.rotate(-v.yaw);ctx.scale(1/extent,1/extent)
    ctx.translate(0,-34)
    ctx.fillStyle=targetIsLift?'#7653a7':v.packed?'#1b6654':'#df6c26'
    ctx.strokeStyle='white';ctx.lineWidth=3.6
    const pin=new Path2D()
    pin.moveTo(0,31);pin.lineTo(-17,13)
    pin.arc(0,0,21,Math.PI*.781,Math.PI*2.219)
    pin.closePath();ctx.fill(pin);ctx.stroke(pin)
    if(targetIsLift){
      ctx.scale(1,goal[1]<(stages[v.packed?0:stages.length-1].points[0][1])?1:-1)
      ctx.beginPath()
      ctx.moveTo(-9,-1);ctx.lineTo(0,-10);ctx.lineTo(9,-1)
      ctx.moveTo(0,-10);ctx.lineTo(0,10)
      ctx.stroke()
    }else if(v.packed){
      ctx.font='bold 29px sans-serif';ctx.fillStyle='#fff';ctx.textAlign='center'
      ctx.fillText('P',0,10)
    }else{
      ctx.fillStyle='#fff';ctx.fillRect(-10,-5,20,15)
      ctx.beginPath();ctx.arc(0,-5,5,Math.PI,2*Math.PI);ctx.stroke()
    }
  }
  ctx.restore()
  ctx.beginPath()
  ctx.moveTo(200,199);ctx.lineTo(222,243);ctx.lineTo(200,235);ctx.lineTo(178,243);ctx.closePath()
  ctx.lineWidth=5;ctx.fillStyle='#844cd8';ctx.strokeStyle='white';ctx.fill();ctx.stroke()
}
