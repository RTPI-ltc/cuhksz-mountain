// Street furniture follows the terrain. Vehicles and furniture illustrate scale,
// not surveyed locations or schedules. All details use exportable mesh primitives.
export function street(kit,items,roads) {
  const {at,point,rect,mid,dist,lift,box,quad,flush,trees,cream,stone,brass,dark}=kit
  const pi=Math.PI, angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
  const ink=0x253039,white=0xf3efe1,asphalt=0x404651,steel=0x858d8f
  const byId=new Map(roads.map(r=>[r.osmId,r]))
  const occupied=[],cells=new Map()
  const cell=(x,z)=>Math.floor(x/20)*10000+Math.floor(z/20)
  function mark(x,z,r) {
    const key=cell(x,z)
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push([x,z,r])
  }
  for(let i=0;trees&&i<trees.length;i+=5)mark(trees[i],trees[i+1],trees[i+2]*1.24)
  function clear([x,z],r) {
    for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
      const near=cells.get(cell(x+20*i,z+20*j))
      if(near&&near.some(([u,v,s])=>(u-x)**2+(v-z)**2<(s+r)**2))return false
    }
    return true
  }
  const drift=(pos,yaw)=>(u,v)=>point(...pos,u,v,yaw)
  // Crossings at the two southern entrances, the west roundabout and the college.
  const crossings=[
    [330000556,1,.49],[1280431223,0,.52],[732726614,0,.55],
    [240371059,1,.23],[732726622,8,.28],[732726614,6,.6],
    [1125597092,2,.82],[1125695391,6,.87],[1125597092,11,.58],
    [1125695391,3,.38],[1202271531,7,.5]]
  for(const [id,k,t] of crossings){
    const road=byId.get(id)
    if(!road?.pts[k+1])continue
    const a=road.pts[k],b=road.pts[k+1],yaw=angle(a,b)
    const p=point(...a,dist(a,b)*t,0,yaw)
    occupied.push([p,3])
    const map=drift(p,yaw),count=Math.floor(road.width/1.04)
    for(let i=0;i<count;i++){
      const v=(i-(count-1)/2)*1.04
      const corners=rect(...map(0,v),road.width>9?4.4:3,.53,yaw)
      quad(...corners.map(q=>lift(q,at(...q)+.16)),white)
    }
  }
  flush('Crosswalks',false)
  // Thin light standards with cantilevers facing the carriageway.
  function lamp(p,yaw,high) {
    if(!clear(p,.52))return
    const y=at(...p),h=y+(high?8.9:4.1),arm=high?2.1:.85
    const loc=drift(p,yaw)
    if(!clear(loc(0,-arm),.51))return
    box(...p,.23,.23,yaw,y-.35,h,asphalt)
    box(...p,.45,.45,yaw,y-.32,y+.48,steel)
    box(...loc(0,-arm*.5),.15,arm+.1,yaw,h-.21,h-.06,steel)
    box(...loc(0,-arm),.39,.88,yaw,h-.37,h-.16,0xdfc590,asphalt,true)
    mark(...p,.27)
  }
  function avenue(road){
    const high=road.width>=8,step=high?34:28
    let left=step*.48
    for(let i=1;i<road.pts.length;i++){
      const a=road.pts[i-1],b=road.pts[i],l=dist(a,b),yaw=angle(a,b)
      while(left<l){
        const p=point(...a,left,road.width/2+.34,yaw)
        if(!occupied.some(([q])=>dist(p,q)<4))lamp(p,yaw,high)
        left+=step
      }
      left-=l
    }
  }
  for(const r of roads){
    if(!r.bridge&&(['大学道','明德道','国际大学园路','龙翔大道'].includes(r.name)||
      [330000556,732726614,544022523,732726577,732726594].includes(r.osmId)))avenue(r)
  }
  flush('Avenue and promenade lights')
  const paint=[0xd6d6cf,0xecece3,0x365274,0xb44539,0xaebabc,0x38424b,0xe8e8e2,0x499697]
  // The local x axis points forward. Only the axle plane inclines with the street.
  function vehicle(p,yaw,bus,color){
    const length=bus?10.65:4.46,w=bus?2.48:1.81,axle=length*.307
    const map=drift(p,yaw)
    if(occupied.some(([q,r])=>dist(p,q)<r+length/2+.6))return
    if([-axle,0,axle].some(u=>!clear(map(u,0),w*.64)))return
    const a=at(...map(-axle,0)),b=at(...map(axle,0)),rise=(b-a)/(2*axle)
    if(Math.abs(rise)>.13)return
    const base=(a+b)/2
    if(Math.abs(base-at(...p))>.16)return
    occupied.push([p,length/2])
    const xyz=(u,v,h)=>lift(map(u,v),base+h+u*rise)
    const deck=(u,l,d,h)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>xyz(u+l*i/2,j*d/2,h))
    function tier(lower,upper,c,roof){
      for(let i=0;i<4;i++){
        const j=(i+1)%4
        quad(lower[i],lower[j],upper[j],upper[i],c)
      }
      if(roof)quad(...upper,roof)
    }
    const body=bus?1.22:.91,top=bus?2.84:1.48
    tier(deck(0,length-.2,w-.13,.23),deck(0,length,w,body),color,color)
    const low=deck(bus?0:-.22,bus?length:3.18,w-.04,body)
    const upper=deck(bus?0:-.29,bus?length-.12:2.11,w-(bus?.08:.35),top)
    tier(low,upper,0x2b4758,white)
    tier(upper,deck(bus?0:-.29,bus?length-.29:2,w-(bus?.16:.42),top+.11),color,bus?white:color)
    for(const sign of [-1,1]){
      const panel=(u,v,h,H,c)=>quad(xyz(u,sign*w*.501,h),xyz(v,sign*w*.501,h),
        xyz(v,sign*w*.501,H),xyz(u,sign*w*.501,H),c)
      if(bus){
        panel(-5.25,5.25,.81,1.07,0xc2974e)
        panel(-5.25,5.25,.41,.78,0x60447c)
        for(let u=-4;u<=4.1;u+=1.35)panel(u,u+.10,body,top,ink)
        if(sign>0)for(const u of [-1,4.13])panel(u,u+.93,.38,top,ink)
      }else{
        const frame=(u,t)=>xyz(u,sign*(w-.02-.31*t)/2,body+(top-body)*t)
        quad(frame(-.51,0),frame(-.40,0),frame(-.40,1),frame(-.51,1),ink)
      }
      for(const end of [-1,1]){
        const light=(v,h)=>xyz(end*(length/2+.01),v*sign,h)
        quad(light(w*.25,body-.24),light(w*.46,body-.24),light(w*.46,body-.07),
             light(w*.25,body-.07),end===1?0xffedbe:0xd94439)
        const center=end*axle,r=bus?.47:.315,outer=sign*(w/2+.021)
        const hub=(i,v)=>xyz(center+r*Math.cos(i*pi/4),v,r-.04+r*Math.sin(i*pi/4))
        for(let i=0;i<8;i++)quad(hub(i,outer),hub(i+1,outer),hub(i+1,outer-sign*.18),hub(i,outer-sign*.18),ink)
        for(let i=1;i<7;i+=2)quad(hub(0,outer),hub(i,outer),hub(i+1,outer),hub(i+2,outer),ink)
        const rim=(u,h)=>xyz(center+u*r,outer+sign*.01,r*(1+h)-.04)
        quad(rim(-.5,0),rim(0,.5),rim(.5,0),rim(0,-.5),steel)
      }
    }
    if(bus)box(...map(-1.4,0),3,1.46,yaw,base+2.68,base+3.21,0xdadbd6)
  }
  for(const [id,k,t,shift] of [[732726622,8,.72,1.4],[732726614,2,.31,1.26],[330000556,2,.42,1.26],[1202271531,9,.56,1.39],[1125695391,6,.32,3.9]]){
    const row=byId.get(id)
    if(!row?.pts[k+1])continue
    const a=row.pts[k],b=row.pts[k+1],yaw=angle(a,b)
    vehicle(point(...a,dist(a,b)*t,shift,yaw),yaw,true,white)
  }
  for(const road of roads.filter(r=>!r.bridge&&['大学道','龙翔大道','国际大学园路'].includes(r.name))){
    let n=road.osmId%71
    for(let i=1;i<road.pts.length;i++){
      const a=road.pts[i-1],b=road.pts[i],yaw=angle(a,b),l=dist(a,b)
      const step=road.width>10?27:64
      for(let u=5+n%step;u<l-4;u+=step+n%18){
        n=(n*31+17)%97
        const v=road.width>10?[-4.42,-.14,4.51][n%3]:road.width>7?n%2?1.86:-1.86:1.43
        vehicle(point(...a,u,v,yaw),yaw,false,paint[n%paint.length])
      }
    }
  }
  flush('Campus shuttles and cars')
  // A small cycle rack beside the mapped upper campus parking strip.
  function bicycle(p,yaw,c) {
    if(!clear(p,1))return
    const y=at(...p),map=drift(p,yaw),loc=(u,h)=>lift(map(u,0),y+h)
    const bar=(a,b,d,e,shade)=>quad(loc(a,b-.034),loc(d,e-.034),loc(d,e+.034),loc(a,b+.034),shade)
    for(const x of [-.55,.55]){
      const rim=(i,r)=>loc(x+r*Math.cos(i*pi/6),.31+r*Math.sin(i*pi/6))
      for(let i=0;i<12;i++)quad(rim(i,.34),rim(i+1,.34),rim(i+1,.28),rim(i,.28),ink)
    }
    bar(-.55,.31,-.17,.85,c);bar(-.55,.31,0,.28,c);bar(0,.28,-.22,.96,c)
    bar(-.17,.85,.38,.84,c);bar(0,.28,.38,.84,c);bar(.55,.31,.33,1.05,ink)
    box(...map(-.22,0),.27,.14,yaw,y+.92,y+.99,ink)
    box(...map(.33,0),.06,.58,yaw,y+1,y+1.07,steel)
  }
  for(const [x,z,yaw] of [[-513,-101,1.125],[463,257,.73]]){
    for(let i=-4;i<=4;i++)bicycle(point(x,z,0,i*.81,yaw),yaw,i%3?0xe6a63a:0x41a2af)
  }
  flush('Cycles')
  for(const [x,z,yaw] of [[797.2,-57.2,.74],[854.6,-318,-.82],[96.7,396.1,2.98],[-467.4,-343.7,-.56]]){
    const loc=drift([x,z],yaw)
    for(const s of [-1,1]){
      const p=loc(0,6.3*s)
      if(!clear(p,2.25))continue
      const h=at(...p)
      box(...p,1.47,4.6,yaw,h-.76,h+.46,stone)
      box(...p,.89,4.1,yaw,h+.46,h+2.78,cream)
      box(...p,1.07,4.23,yaw,h+2.78,h+2.94,brass)
      box(...loc(0,4.31*s),1.13,.38,yaw,h-.48,h+3.14,dark)
      for(let j=0;j<4;j++)box(...loc(.46,s*(5.25+j*.27)),.08,.13,yaw,h+.57,h+2.65,brass)
    }
  }
  flush('Stone entrance markers')
  // Seating follows the two long lawn edges, away from the overhead galleries.
  for(const id of [732726577,1551981945]){
    const r=byId.get(id)
    if(!r)continue
    for(let i=1;i<r.pts.length;i++){
      const a=r.pts[i-1],b=r.pts[i],yaw=angle(a,b)
      for(let u=11;u<dist(a,b)-7;u+=23){
        const p=point(...a,u,id===732726577?2.35:-2.35,yaw)
        if(!clear(p,1.68))continue
        const h=at(...p)
        for(const s of [-1,1])box(...point(...p,s*.98,0,yaw),.26,.63,yaw,h-.39,h+.43,stone)
        for(let j=-1;j<=1;j++)box(...point(...p,0,j*.21,yaw),2.73,.185,yaw,h+.43,h+.53,0xa47851)
      }
    }
  }
  flush('Promenade benches')
}
