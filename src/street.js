// Street furniture follows the terrain. Vehicles and furniture illustrate scale,
// not surveyed locations or schedules. All details use exportable mesh primitives.
import {site,lowerGrid} from './site.js'
import {parkingPoint} from './start-garden.js'
import {stopLine} from './start-street.js'
import {parkFleet} from './axles.js'
import {parcelParking,mailDrive,museFrame} from './streetscape.js'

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
    [732726614,0,.55],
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
  const old=site(kit,[...site(kit).p(14.07,138.12),lowerGrid[2]+.061])
  function lamp(p,yaw,high) {
    const [x,z]=old.uv(p)
    if(Math.abs(x)<26&&z>13&&z<29)return
    if(!clear(p,.52)||!kit.clear(...p,.62))return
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
        const p=point(...a,left,Math.max(3.91,road.width/2+.75),yaw)
        // Beside the sports hall the two rain shelters and curved lights
        // are registered together on the wider street. Avoid poles in them.
        if(road.osmId===732726614&&i===3){left+=step;continue}
        if(!occupied.some(([q])=>dist(p,q)<4))lamp(p,yaw,high)
        left+=step
      }
      left-=l
    }
  }
  for(const r of roads){
    if(!r.bridge&&(['大学道','明德道','国际大学园路','龙翔大道'].includes(r.name)||
      r.osmId===732726614))avenue(r)
  }
  flush('Avenue and promenade lights')
  const paint=[0xd6d6cf,0xecece3,0x365274,0xb44539,0xaebabc,0x38424b,0xe8e8e2,0x499697]
  // The local x axis points forward. Only the axle plane inclines with the street.
  const fleet=[]
  function vehicle(p,yaw,bus,color,parked=false,livery,level){
    const length=bus?10.65:4.46,w=bus?2.48:1.81,axle=length*.307
    const map=drift(p,yaw)
    if(!parked&&occupied.some(([q,r])=>dist(p,q)<r+length/2+.6))return
    if([-axle,0,axle].some(u=>!kit.clear(...map(u,0),w*.71)))return
    if(!parked&&[-axle,0,axle].some(u=>!clear(map(u,0),w*.64)))return
    const a=level??at(...map(-axle,0)),b=level??at(...map(axle,0)),rise=(b-a)/(2*axle)
    if(Math.abs(rise)>.13)return
    const base=(a+b)/2
    if(Math.abs(base-(level??at(...p)))>.16)return
    occupied.push([p,length/2])
    const variant=livery??(Math.abs(Math.round(.473*p[0]+2.57*p[1]))%4)
    fleet.push({map,bus,axle,w,length,color,variant,level})
  }
  // The white and red shuttle on the downhill lane also marks the
  // fork between the two car park entrances below Residence 1.
  vehicle([-732.671,-223.28],1.904,true,white,true,4)
  let service=0
  for(const [id,k,t,shift] of [[732726622,8,.72,1.4],[732726614,2,.31,1.26],[330000556,2,.42,1.26],[1202271531,9,.56,1.39],[1125695391,6,.32,3.9]]){
    const row=byId.get(id)
    if(!row?.pts[k+1])continue
    const a=row.pts[k],b=row.pts[k+1],yaw=angle(a,b)
    vehicle(point(...a,dist(a,b)*t,shift,yaw),yaw,true,white,false,service++%4)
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
  // Parking along the south face of Muse and behind the parcel counter.
  for(let j=0;j<15;j++){
    if([1,6,12].includes(j))continue
    const p=point(-546,-141,-8.29+j*3.1,51.86,-.451)
    vehicle(p,.04+(j%2?0:pi)+1.12,false,paint[(j*7+1)%paint.length],true)
  }
  const west=site(kit,lowerGrid)
  for(const [i,c] of [0xac2925,0x272735,0xececee,0x283543,0xe0e1e2,0x929699,0xf2f2ec,0x383f49,0x2e3952,0x989aa1,0x272836].entries()){
    if(i===2||i===8)continue
    const v=-52.101+2.686*i,x=546.328+.031*(v+53.38)
    vehicle(west.p(x,v),west.angle-.031+(i%4?pi:0),false,c,true)
  }
  // Lower service courtyard and the parking apron behind the clinic.
  // Leave the diagonal delivery lane and the red entrance canopies clear.
  for(const [j,c] of [0x2c2d32,0xeeeae4,0x373b40].entries())
    vehicle(west.p(363.557+j*2.218,71.84+j*.351),west.angle-pi*.5,false,c,true,2,54.343)
  for(const [j,col] of [[0,0x252b37],[1,0xeaeae4],[3,0x373841]]){
    vehicle(west.p(359.313+2.654*j,86.12),west.angle-pi/2+(j===1?pi:0),false,col,true)
  }
  for(const [i,col] of [[0,0xe0ded8],[1,0x232733],[2,0x46484e],[5,0xeeeef4],[7,0x38648c]]){
    vehicle(west.p(391.408+i*2.907,120.735),west.angle+pi/2+(i%2===0?0:pi),false,col,true)
  }
  // The shuttle line faces along the western lawn. Keep the crossing
  // between the two sets of bays open.
  for(const u of [22.71,39.529,69.713,83.348,109.721]){
    vehicle(west.p(u,stopLine(u)),west.angle+.034,true,white,true,4)
  }
  for(let j=0;j<34;j++){
    if([1,5,9,10,14,16,23,24,31].includes(j))continue
    const z=21.706+j*2.872
    vehicle(west.p(-44.32-.006*z,z),west.angle+.006+(j%4?0:pi),false,paint[(j*3+2)%8],true)
  }
  // Red-brick apron at Dao Yuan, on the raised slab above the approach.
  for(const [x,z,yaw,color] of [[34.267,129.547,0,0x222e4b],[34.267,132.21,0,0x535c69],
     [34.267,134.973,0,0xe2e7eb],[42.313,136.481,pi/2,0xe9e7df],[44.85,136.481,-pi/2,0x33404d],
     [47.416,136.481,-pi/2,0xe0dbd4]]){
    vehicle(west.p(x,z),west.angle+yaw,false,color,true,0,55.731)
  }
  // Offset the two rows to leave the transverse walk open at the decking.
  for(const [i,z] of [-24.851,-19.744,-14.177,-8.894,-3.723,2.256,5.513,12.242,15.472,18.232].entries()){
    const crosswise=i<2||i===3
    const a=crosswise?pi*.519+(i===3?0:pi):.033+(i%4?pi:0)
    vehicle(west.p(...parkingPoint(crosswise?8.562:7.744,z)),west.angle+a,false,
      [0x313b45,0xe6e6e2,0x73302f,0xe8e9e7][i%4],true,crosswise?i===3?0:2:undefined)
  }
  for(const [i,z] of [-24.613,-14.261,-8.115,-3.18,7.369,16.249].entries()){
    vehicle(west.p(...parkingPoint(i===1?13.878:13.498,z)),west.angle+pi*.519+(i===1||i%3===0?pi:0),
      false,[0x25343d,0x232226,0xe3e5e2,0xeeebea][i%4],true,i===1?0:undefined)
  }
  // A short return of the parking aisle behind the palms at Le Tian.
  for(let i=0;i<9;i++){
    const x=38.181+i*2.641
    vehicle(west.p(x,-86.259+(x-44)*.069),west.angle-pi*.479+(i%4===3?pi:0),false,
      [0xe4e4e3,0xf4ece3,0x2c363f,0x325376,0xca8539,0xeae6e1,0x37343b,0x9a2434,0xcacfd3][i],true)
  }
  for(const [x,z,c] of [[66.462,-85.128,0xededee],[71.199,-88.375,0x484a51],[73.908,-88.597,0x383e43],
      [76.704,-88.783,0xdbdce2],[79.318,-88.976,0x54585d],[82.006,-89.042,0x272a32]]){
    vehicle(west.p(x,z),west.angle+pi*.519,false,c,true)
  }
  for(let j=0;j<8;j++){
    if(j===5)continue
    const z=-39.728-j*5.912
    vehicle(west.p(88.975-.038*z,z),west.angle+pi*.517+(j%4?0:pi),false,paint[(j*5+1)%7],true)
  }
  // Four parking spaces under the painted columns at Shaw E (VR 94).
  const shawE=site(kit,[...west.p(133.41,-159.77),west.angle+.087])
  for(let i=0;i<4;i++)vehicle(shawE.p((i-3.5)*4.153,4.61),shawE.angle+pi*.5,false,[0xbac1be,0xfffbf5,0xdde0da,0x494955][i],true)
  const bays=parcelParking(kit)
  for(const j of [-3,-1,0,1,2,3]){
    vehicle(bays.p(.26,2.97*j),bays.angle+(j===2?pi:0),false,paint[(j+7)%8],true)
  }
  const college=site(kit,museFrame)
  vehicle(college.p(-26.294,-13.362),college.angle+.5*pi,false,0xf1eee8,true,0)
  // Keep the yellow-brick apron and the portico pedestrian area clear.
  vehicle(college.p(-31.44,-13.262),college.angle+.481*pi,false,0xe3e4e1,true,1)
  const drive=mailDrive(kit)
  for(const j of [0,1,2,4,5,6])
    vehicle(drive.p(35.027+j*2.934,5.374),drive.angle+(j%3?pi/2:-pi/2),false,paint[(j*3+1)%8],true)
  for(const j of [0,1])
    vehicle(drive.p(46.124+j*5.068,-6.056),drive.angle-pi/2,false,j?0xeee9e3:0x637688,true)
  // A small cycle rack beside the mapped upper campus parking strip.
  function bicycle(p,yaw,c) {
    if(!clear(p,1)||!kit.clear(...p,1))return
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
  // Leave the marked car bays free. Three groups fit the vacant spaces
  // along the Muse pavement, including the width of the handlebars.
  for(const j of [1,6,12])for(let i=-1;i<=1;i++){
    const x=-8.29+j*3.1+i*.82
    bicycle(point(-546,-141,x,50.79,-.451),pi*.5-.451,i===0?0xe6a63a:0x41a2af)
  }
  for(const [x,z,yaw] of [[463,257,.73]]){
    for(let i=-4;i<=4;i++)bicycle(point(x,z,0,i*.81,yaw),yaw,i%3?0xe6a63a:0x41a2af)
  }
  for(let j=0;j<25;j++){
    if(j===7||j===11||j===12||j===19)continue
    bicycle(west.p(-127+j*.818,20.21+.164*Math.cos(j)),west.angle+pi/2-.11,paint[(j*3+6)%8])
  }
  for(const [x,z,a,c] of [[380.43,-103.56,.25,0x434e56],[385.55,-103.84,-.31,0x2689b5]]){
    bicycle(west.p(x,z),west.angle+a,c)
  }
  for(let i=0;i<23;i++){
    if(i===3||i===9||i===15)continue
    bicycle(west.p(26.261+.879*i,142.417+.213*Math.sin(i)),west.angle+pi*.52+.21*Math.cos(i),[0x2ea5b6,0xecba31,0x586563,0x728485][i%4])
  }
  for(const x of [61.97,65.26,82.6,84.98]){
    for(const i of [-1,0,1])bicycle(west.p(x+i*.666,37.483+.072*(x-65)),west.angle+pi/2-.136*i,paint[(i+4)%8])
  }
  flush('Cycles')
  for(const [x,z,yaw] of [[96.7,396.1,2.98]]){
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
  for(const id of [1551981945]){
    const r=byId.get(id)
    if(!r)continue
    for(let i=1;i<r.pts.length;i++){
      const a=r.pts[i-1],b=r.pts[i],yaw=angle(a,b)
      for(let u=11;u<dist(a,b)-7;u+=23){
        const p=point(...a,u,id===732726577?2.35:-2.35,yaw)
        if(!clear(p,1.68))continue
        // This part of the lawn is a raised slab. Its benches belong
        // to quad-lawn, not to the lower commercial street underneath.
        const [ox,oz,t]=lowerGrid,x=p[0]-ox,z=p[1]-oz
        const U=x*Math.cos(t)+z*Math.sin(t),V=z*Math.cos(t)-x*Math.sin(t)
        if(U>319&&U<398&&V>-49&&V<52)continue
        const h=at(...p)
        for(const s of [-1,1])box(...point(...p,s*.98,0,yaw),.26,.63,yaw,h-.39,h+.43,stone)
        for(let j=-1;j<=1;j++)box(...point(...p,0,j*.21,yaw),2.73,.185,yaw,h+.43,h+.53,0xa47851)
      }
    }
  }
  flush('Promenade benches')
  for(const [x,z,angle,color] of [[172.573,-144.995,pi,white],[175.663,-140.929,pi,0x565e67],
    [188.315,-104.734,-1.683,0x6e838b]])vehicle(west.p(x,z),west.angle+angle,false,color,true)
  return model=>parkFleet(kit,model,fleet)
}
