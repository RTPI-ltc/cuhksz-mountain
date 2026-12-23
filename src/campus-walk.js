// The pedestrian and the scooter share world coordinates. A stage follows a
// walkable strip on one floor. The lift carries the same person to the next
// strip, with no change of scene, ground mesh or camera coordinate system.
import {clamp,kerb} from './courses.js'
import {liftOperator} from './lift.js'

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
  const {lift}=definition
  const car=liftOperator(lift?[lift]:[])
  const spot=route.sample(route.pick,route.meta.side*3.12)
  const bay=pointOf(spot)
  const stages=[]
  for(const stage of definition.stages)
    stages.push(strip(stage,stages.length?null:bay,stages.at(-1)?.end||0))
  const target=stages.length-1,counter=stages.at(-1).points.at(-1),total=stages.at(-1).end
  const stops=stages.map(s=>lift?.stops.findIndex(t=>t.code===s.code))
  const first=stages[0].points
  const start=preview?Math.max(0,definition.preview??(first.length-(lift?4:8))):0
  const [x,y,z]=first[start]
  const facing=yaw(first[start],first[start+1])
  const v={x,y:foot.test(x,z,y,.51,.66)??y,z,yaw:facing,pitch:0,heading:facing,level:0,steps:0,moving:false,
    packed:false,get q(){return -this.z}}
  let turn=null,guided=true,exiting=false
  function goal(){return v.packed?0:target}
  const other=()=>v.level===0?target:0
  function action(){
    if(car.flight)return 'riding'
    if(car.ready&&!exiting&&(v.level!==goal()||preview||!guided))return 'lift'
    if(v.level!==goal())return ''
    if(v.packed){
      if(dist3(v,bay)<1.16)return 'mount'
    }else if(dist3(v,counter)<1.21)return 'collect'
    return ''
  }
  function operate(){
    if(action()!=='lift'||!car.start(v,stops[other()]))return false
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
    if(command==='riding')label='乘电梯到 '+next
    else if(command==='lift')label='乘电梯去 '+next
    else if(off)label='回到步行路线'
    else if(v.packed&&i===0&&!lifting)label='回到电动车旁'
    else if(lifting&&(v.packed?i<=1:i===stage.points.length-1))label='走进电梯，前往 '+next
    else if(!label)label=lifting?'走进电梯，前往 '+next:v.packed?'沿原路返回':'到'+route.meta.shop+'取餐口'
    const distance=Math.hypot(point[0]-v.x,point[2]-v.z)
    return {label,command,next,point,index,x:point[0],q:-point[2],stairs:false,
      floor:car.flight?stage.code+' → '+next:stage.code,remaining:distance,
      metres:(v.packed?at:total-at)+(off?distance:0),progress:clamp(at/total,0,1)}
  }
  function faceGoal(){
    if(car.flight)return
    guided=true
    const a=yaw(pointOf(v),hint().point)
    turn={from:v.yaw,angle:angle(a-v.yaw),k:0}
  }
  function look(dx,dy){
    if(car.flight||!dx&&!dy)return
    guided=false;turn=null
    v.yaw-=dx*.0055
    v.pitch=clamp(v.pitch-dy*.0045,-.49,.53)
  }
  function walk(keys,dt){
    const ride=car.flight
    car.update(v,dt)
    if(ride){
      if(!car.flight){
        v.level=stops.indexOf(car.active.index)
        v.heading=v.yaw;guided=true;exiting=true
      }
      return hint()
    }
    if(!car.active?.inside)exiting=false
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
    if(guided&&definition.face&&action()==='collect'){
      const diff=angle(yaw(pointOf(v),definition.face)-v.yaw)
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
  return {native:true,person:v,plan:{target},pickup:[counter[0],-counter[2]],car,foot,board,stages,
    walk,operate,action,faceGoal,look,reset:car.reset,get guided(){return guided}}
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
  const line=stages[v.level].points
  const extent=s.remaining>10?11:17.5
  ctx.save()
  ctx.fillStyle='#e4ecdc';ctx.fillRect(0,0,400,400)
  ctx.translate(200,224)
  ctx.rotate(v.yaw)
  ctx.scale(extent,extent)
  ctx.translate(-v.x,-v.z)
  ctx.strokeStyle='#cbdac9';ctx.lineWidth=.055
  const L=2*Math.floor(v.x/2),B=2*Math.floor(v.z/2)
  ctx.beginPath()
  for(let n=-26;n<=26;n+=2){
    ctx.moveTo(L+n,B-26);ctx.lineTo(L+n,B+26)
    ctx.moveTo(L-26,B+n);ctx.lineTo(L+26,B+n)
  }
  ctx.stroke()
  ctx.lineCap=ctx.lineJoin='round'
  ctx.beginPath()
  for(const [x,,z] of line)ctx.lineTo(x,z)
  ctx.strokeStyle='#fff';ctx.lineWidth=2.08;ctx.stroke()
  ctx.strokeStyle='#1a7464';ctx.lineWidth=.72;ctx.stroke()
  for(const [x,,z] of line){
    ctx.fillStyle='#125a4c';ctx.beginPath();ctx.arc(x,z,.35,0,Math.PI*2);ctx.fill()
  }
  ctx.beginPath();ctx.arc(s.x,-s.q,.604,0,Math.PI*2)
  ctx.fillStyle='#e87429';ctx.lineWidth=.144;ctx.fill();ctx.strokeStyle='#fff';ctx.stroke()
  ctx.restore()
  ctx.beginPath()
  ctx.moveTo(200,199);ctx.lineTo(222,243);ctx.lineTo(200,235);ctx.lineTo(178,243);ctx.closePath()
  ctx.lineWidth=5;ctx.fillStyle='#844cd8';ctx.strokeStyle='white';ctx.fill();ctx.stroke()
}
