// Horizontal distances, direction and nearest point are shared by the
// delivery rider and the walking tours. Floors can overlap in plan.
export const flat=(a,b)=>Math.hypot(b[0]-a[0],b[2]-a[2])

export function strip(stage,bay=null,offset=0){
  const points=bay?[bay,...stage.points]:stage.points
  const lengths=[offset]
  for(let j=1;j<points.length;j++)lengths.push(lengths[j-1]+flat(points[j-1],points[j]))
  return {...stage,points,lengths,end:lengths.at(-1),shift:bay?1:0}
}

// Find the closest point along the route, allowing a player to leave the
// indicated line, look around freely and rejoin it at a different point.
export function project(stage,v,back=v.packed,margin=.24,rise=0){
  const {points:P,lengths:L}=stage
  let best=Infinity,at=0,j=0
  for(let i=1;i<P.length;i++){
    const [x,y,z]=P[i-1],dx=P[i][0]-x,dz=P[i][2]-z
    const k=Math.max(0,Math.min(1,((v.x-x)*dx+(v.z-z)*dz)/(dx*dx+dz*dz||1)))
    // Ignore isolated curbs when following a route with a tight turn.
    const dy=Math.max(0,Math.abs(v.y-y-(P[i][1]-y)*k)-rise)
    const err=(v.x-x-dx*k)**2+(v.z-z-dz*k)**2+dy**2
    if(err>=best)continue
    best=err;at=L[i-1]+k*(L[i]-L[i-1]);j=i
  }
  let i=back?j-1:j
  const dir=back?-1:1
  const off=best>1.96
  if(off&&dir*(L[i]-at)>2.4){
    const k=(at+dir*1.1-L[j-1])/(L[j]-L[j-1]||1)
    const point=P[j-1].map((a,n)=>a+(P[j][n]-a)*k)
    return {i,at,point,off,distance:Math.sqrt(best)}
  }
  if(P[i+dir]&&dir*(L[i]-at)<margin&&!off)i+=dir
  return {i,at,point:P[i],off:false,distance:Math.sqrt(best)}
}

export function along({points,lengths,end},d){
  if(d<=lengths[0])return points[0]
  if(d>=end)return points.at(-1)
  let i=1
  while(lengths[i]<d)i++
  const k=(d-lengths[i-1])/(lengths[i]-lengths[i-1]||1)
  return points[i-1].map((value,j)=>value+(points[i][j]-value)*k)
}

// The car becomes operable just behind its doors. A guided visitor
// continues to the marked stand inside it, leaving room to turn around.
export function atCabinStop(stage,pos,back){
  const [x,,z]=stage.points.at(back?0:-1)
  return Math.hypot(pos.x-x,pos.z-z)<.12
}
