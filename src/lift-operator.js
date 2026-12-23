// Shared by free walking and the rider. Only the cabin transforms and
// stop table are needed here, so the movement can be tested without WebGL.
const smooth=t=>t*t*(3-2*t)

// These three quantities are animated together. The inner leaves move
// vertically with the car. Each pair of outer doors stays on its landing.
function position(lift,y,open){
  const {base,cab,cabDoors,c,sn,stops}=lift
  cab.position.y=y-base
  const slide=(panels,dy,w)=>panels.forEach((m,i)=>{
    const dx=(i-.5)*1.641*w
    m.position.set(dx*c,dy,dx*sn)
  })
  slide(cabDoors,y-base,open)
  for(const t of stops)slide(t.doors,0,Math.abs(y-t.y)<.001?open:0)
}

export function nearby(lifts,X,Z,Y){
  for(const lift of lifts){
    if(Math.abs(X-lift.x)>7||Math.abs(Z-lift.z)>7)continue
    const [u,v]=lift.local(X,Z)
    if(Math.abs(u)>2.56||v< -2.488||v>5.12||v<0&&Math.abs(u)>1.2)continue
    const index=lift.stops.findIndex(t=>Math.abs(t.y-Y)<.424)
    if(index!==-1)return {lift,index,u,v,inside:v<-.49&&Math.abs(u)<.924}
  }
  return null
}

export function liftOperator(lifts){
  let active=null,flight=null,opened=0
  function reset(){
    if(active)position(active.lift,active.lift.stops[active.index].y,0)
    active=null;flight=null;opened=0
  }
  function start(pos,to){
    if(flight||!active?.inside||opened<1||active.index===to)return false
    const {lift,index}=active,src=lift.stops[index],dst=lift.stops[to]
    if(!dst)return false
    const yaw=Math.PI-lift.angle-pos.yaw
    flight={src,dst,to,elapsed:0,duration:1.49+Math.abs(dst.y-src.y)*.248,
      yaw:pos.yaw,turn:Math.atan2(Math.sin(yaw),Math.cos(yaw)),pitch:pos.pitch}
    return true
  }
  function update(pos,dt){
    if(flight){
      const {src,dst,duration,to,turn,pitch,yaw}=flight
      const t=(flight.elapsed+=dt),k=Math.max(0,Math.min(1,(t-.53)/duration))
      const phase=smooth(k)
      opened=smooth(Math.min(1,Math.max(0,1-t/.49,(t-.61-duration)/.49)))
      pos.y=src.y+(dst.y-src.y)*phase
      pos.yaw=yaw+turn*phase
      pos.pitch=pitch*(1-phase)
      position(active.lift,pos.y,opened)
      if(k>=1&&opened>=1){
        active.index=to
        flight=null
      }
      return true
    }
    const next=nearby(lifts,pos.x,pos.z,pos.y)
    if(active&&(active.lift!==next?.lift||active.index!==next.index))reset()
    active=next
    if(!next||opened>=1)return false
    opened=next.v<.22?1:Math.min(1,opened+dt*2.15)
    position(next.lift,next.lift.stops[next.index].y,smooth(opened))
    return true
  }
  return {update,start,reset,get active(){return active},get flight(){return flight},
    get ready(){return !!active?.inside&&opened>=1&&!flight}}
}
