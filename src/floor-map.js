import {studentDoors,furniture,stairX,halfStair,BASE,TOP,levels} from './walk.js'

// Same footprints and floor coordinates as the scene. Positive q is up.
export function floorMap(ctx,sim,hall){
  const {plan,person:v,cabs,status,pickup}=sim
  const {width,door,step,student}=plan
  const room=hall.floors.get(v.level)
  const depth=door+(room?.depth||0)
  const unit=Math.min(352/hall.width,321/(depth+5.2))
  const X=x=>200+unit*x,Y=q=>351-unit*q
  function rect(x0,x1,q0,q1,color){
    ctx.fillStyle=color;ctx.fillRect(X(x0),Y(q1),(x1-x0)*unit,(q1-q0)*unit)
  }
  function marker(x,q,r,c){
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(X(x),Y(q),r,0,Math.PI*2);ctx.fill()
  }
  function text(label,x,y,c,size=20){
    ctx.fillStyle=c;ctx.font='bold '+size+'px "PingFang SC",sans-serif'
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x,y)
  }
  ctx.clearRect(0,0,400,400)
  const dark='#143d39',floor='#eadfca',hi='#ff9f50'
  rect(-width/2,width/2,v.level?BASE:1.65,door,floor)
  if(room){
    rect(-room.width/2,room.width/2,door,depth,'#efeedd')
    const back=depth-2
    for(const [l,r,b,t] of room.blocks)rect(l,r,back-t,back-b,'#a0b7a4')
    rect(-room.width/2,room.width/2,back-.7,depth,'#639586')
    rect(-room.width/2,room.width/2,door-.26,door+.26,dark)
    for(const x of student?studentDoors[v.level]:plan.cafe?[-3.8,-1.9,0,1.9,3.8]:[0])
      rect(x-1.12,x+1.12,door-.32,door+.32,'#ffbf4e')
  }
  if(student)for(const [x,q,w,d] of furniture(v.level))
    rect(x-w/2,x+w/2,q-d/2,q+d/2,'#bca580')
  if(!v.level){
    rect(-1.6,1.6,-1.32,2,'#e9d2a3')
    rect(-2.7,2.7,-3.95,-2.27,'#af96dc')
  }
  if(step){
    for(let q=BASE;q<TOP;q+=.89)
      rect(stairX-halfStair,stairX+halfStair,q,q+.66,'#937e61')
    for(const l of cabs)rect(l.x-1.28,l.x+1.28,9.4,12.38,l.at===v.level?'#288475':'#889996')
    text('电梯',X((cabs[0].x+cabs.at(-1).x)/2),Y(7.87),dark,18)
    text('楼梯',X(stairX),Y(13.49),dark,18)
  }
  const goal=v.packed?[0,-3.05]:pickup
  if(v.level===(v.packed?0:plan.target)){
    marker(...goal,12,dark);marker(...goal,8,hi)
  }
  if(status.remaining>.3){
    ctx.save();ctx.beginPath();ctx.setLineDash([5,6])
    ctx.moveTo(X(v.x),Y(v.q));ctx.lineTo(X(status.x),Y(status.q))
    ctx.strokeStyle='#ad5625';ctx.lineWidth=4;ctx.stroke();ctx.restore()
  }
  ctx.save()
  ctx.translate(X(v.x),Y(v.q));ctx.rotate(-v.yaw)
  ctx.beginPath();ctx.moveTo(0,-17);ctx.lineTo(13,12);ctx.lineTo(0,8);ctx.lineTo(-13,12)
  ctx.closePath();ctx.fillStyle='#8b3fba';ctx.fill()
  ctx.lineWidth=3;ctx.strokeStyle='white';ctx.stroke();ctx.restore()
  text(levels[v.level+1],36,28,'#ffdc95',26)
  const name=student?(v.level?'学二 · 尚荷轩':'学一 · 悠然居'):room?'取餐厅':'门厅'
  text(name,200,25,'#fff9e0',22)
}
