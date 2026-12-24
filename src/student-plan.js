// The published 1F, 3F and 5F drawings have the colonnade at left.
// Moving right on those plans is -v in the campus axis frame. The deep
// window reveals and the bar along the pond follow the surveyed perimeter.
// Intermediate levels and clearances are estimates from the section.
import {site,lowerGrid,rectCorners,pi,signs} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {piercedPlan} from './slab.js'
import {passengerLift} from './lift.js'
import {beam} from './spatial.js'

export const levels=[.212,5.642,10.873,15.571,19.423,23.136,26.952]
// Ground-floor drawing, read from the arcade towards the mountain. The two
// recesses are in different bays and span different pairs of levels. Reuse
// these edges for the floor plates, dining soffits and the street elevation.
export const pondBank=z=>[343.306+(-z-44.391)*.05246,z]
export const pondPortal={front:-69.659,back:-74.051,wall:339.992}
export const pondLoggia={front:-94.172,back:-104.284,wall:341.176}
const notch=({front,back,wall})=>[pondBank(front),[wall,front],[wall,back],pondBank(back)]
export const pondRoof=[pondBank(-59.275),[340.988,-59.275],[340.988,-105.219]]
export const hallZ=-51.816
// Compared with the ground-floor arcade the upper dining room recedes
// behind the landing. VR 104 shows both the stair and the opposite wall.
export const upperHall=-61.162
export const gold=0xe9b440,ruby=0x913643,bronze=0x594740,slate=0x484649
export const storey=(s,i)=>site(s.k,lowerGrid,59.45+levels[i])
export const box=(a,b,c,d)=>rectCorners((a+b)/2,(c+d)/2,b-a,d-c)
export const elevatorX=[303.197,306.568],elevatorZ=-44.622
const cuts=elevatorX.map(x=>box(x-1.518,x+1.518,elevatorZ-2.73,elevatorZ+.037))
export const flight=[
  [316.243,-43.591,-52.501,3.743],
  [329.348,-58.822,-66.664,2.337],
  [329.329,-69.652,-77.003,3.342],
  [314.613,-77.027,-83.731,2.565],
  [329.329,-87.109,-93.852,3.332]
]
const [U,V,Z,W]=flight[0]
const side=U-W/2-.062,right=U+W/2+.062

// Do not put unbroken floor plates through the flights, car or courtyards.
function deck(s,i,shape,holes=[],material='granite',deep=.332){
  piercedPlan(s,shape,holes,levels[i],material,deep,0xf2ede2)
}
export function floors(s){
  const back=[297.612,-106.45],left=[298.677,-36.981],end=[346.459,-105.09]
  const ring=[back,left,[304.24,-38.46],[314.041,-40.861]]
  const east=[[330.251,-44.91],[343.277,-44.426],end]
  deck(s,0,[...ring,[314.048,-36.541],[324.631,-36.541],[330.262,-41.122],...east],
    [],'granite',.389)
  deck(s,1,[...ring,[side,-40.919],[side,Z],[right,Z],[right,-51.673],
    [328.291,-51.673],[328.291,-44.492],east[0],east[1],...notch(pondPortal),end],
    cuts,'terrazzo')
  // A stepped open-air route between the staircase, dining terrace and
  // the performance hall. Leave a full clear width round the last step.
  // In the reverse 104 view the tables look up into open sky.
  // Return the west edge along the back of the lift pair. Do not leave
  // a hidden plate at roof level over that recess.
  const west=[back,[298.299,-61.194],[309.162,-61.194],
    [309.162,-54.158],[298.396,-54.158],left]
  const landing=[...west,...ring.slice(2)]
  deck(s,2,[...landing,[314.041,-61.034],[327.999,-61.034],[327.999,-66.664],[330.698,-66.664],
    [330.698,-44.846],east[1],...notch(pondLoggia),end],cuts,'sand')
  // Each court is also the roof of the preceding level. From v=-52
  // the first one opens all the way up into the light well. The bridge
  // over the next stair is only at level six (long section).
  deck(s,3,[...landing,[314.041,-52.361],[311.167,-52.361],[311.167,-69.613],
    [327.507,-69.613],[327.507,-77.003],[331.225,-77.003],[331.225,-44.845],east[1],end],cuts,'sand')
  const upper=[...west,[312.562,-40.313],...east]
  // The 104 zenith face shows a continuous light well over the
  // landing. Keep the two side galleries and the upper bridge intact.
  const lightWell=end=>[[311.097,end],[311.097,-59.159],[314.026,-59.159],
    [314.026,-52.354],[328.144,-52.354],[328.144,-59.159],[331.489,-59.159],[331.489,end]]
  deck(s,4,upper,[...cuts,lightWell(-83.731)],'piano')
  for(const i of [5,6]){
    const openings=[box(313.636,328.184,-68.416,-52.354),
      box(311.097,331.489,-93.852,-77.018)]
    if(i===5)openings.push(...cuts)
    if(i===6){
      // The last run opens to the hill, with a notch in the rear facade.
      openings.pop()
      deck(s,i,[...upper.slice(0,-1),...pondRoof,[331.489,-105.482],[331.489,-77.018],[311.097,-77.018],
        [311.097,-106.073]],openings,'roof')
    }else deck(s,i,upper,openings,'piano')
  }
  // The first tread runs out from the square.
  s.patch(U,-37.429,4.205,3.64,'granite',.19)
}

export function balustrade(f,a,b,y=0,Y=y,h=1.089,colour=slate){
  const {q,k}=f,L=k.dist(a,b),n=Math.ceil(L/.122)
  if(!n)return
  const P=(t,height)=>q(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,y+(Y-y)*t+height)
  beam(k,P(0,h),P(1,h),.064,.052,colour)
  beam(k,P(0,.091),P(1,.091),.047,.047,colour)
  for(let j=0;j<=n;j++){
    const t=j/n
    if(j%9===0||j===n){beam(k,P(t,-.014),P(t,h),.039,.039,colour);continue}
    const w=.011/L
    k.quad(P(t-w,.089),P(t+w,.089),P(t+w,h),P(t-w,h),colour)
    const [x,H,z]=P(t,.089),[X,R,Z]=P(t,h)
    const dx=((b[1]-a[1])*Math.cos(f.angle)+(b[0]-a[0])*Math.sin(f.angle))*w
    const dz=((b[1]-a[1])*Math.sin(f.angle)-(b[0]-a[0])*Math.cos(f.angle))*w
    k.quad([x-dx,H,z-dz],[x+dx,H,z+dz],[X+dx,R,Z+dz],[X-dx,R,Z-dz],colour)
  }
}

export function stairs(s){
  const {k}=s
  return flight.map(([x,z,to,width],i)=>{
    const f=storey(s,i),H=levels[i+1]-levels[i]
    const n=Math.ceil(H/.176),pitch=(z-to)/n,w=width/2
    const p=(a,b,h)=>f.q(x+a,z-b,h)
    for(let j=0;j<n;j++){
      const y=H*(j+1)/n,v=z-(j+.5)*pitch
      f.post(x,v,width,pitch+.012,y-H/n-.166,y,0xaba4a0,0xc8c3bc,0,true)
      for(const d of [.085,.13])f.post(x,v+d*pitch/.32,width-.116,.023,y+.001,y+.007,0x686462)
    }
    for(const m of signs){
      const u=m*(w-.058)
      k.quad(p(u,0,-.3),p(u,z-to,H-.3),p(u,z-to,H+.055),p(u,0,.055),0xa9a3a0)
      balustrade(f,[x+u,z],[x+u,to],.077,H+.061,1.016)
    }
    for(const b of [z+.182,to-.216])
      for(let j=0;j<3;j++)f.post(x,b+.054*j,width-.108,.018,b>z?.003:H+.002,b>z?.013:H+.012,slate)
    balustrade(f,[x,z],[x,to],.076,H+.06,.987,i?metal:slate)
    if(!i){
      const landing=storey(s,1)
      const d=to-.338
      landing.post(x,d,5.082,.299,.002,.011,frame)
      for(let j=-44;j<=44;j++)landing.post(x+j*.056,d,.023,.296,.011,.019,metal)
      for(const v of signs)landing.post(x,d+.155*v,5.193,.037,.008,.019,metal)
    }
    // Descend and climb on the side towards the hall, leaving both
    // channels open to visitors who approach the staircase on foot.
    const u=x+width*.238
    const start=f.q(u,z+.526),bottom=f.q(u,z-.041,.128)
    const end=f.q(u,to-.643,H)
    const points=[start,bottom,f.q(u,to+.035,H-.016),end]
    k.passage('Student Centre · '+(i+1)+'F to '+(i+2)+'F',...points)
    return points
  })
}

export function liftLobby(s){
  const {k}=s
  const timetable=['悠然居','尚荷轩','多功能厅','中庭连廊','学生活动','活动室'].map((title,i)=>[(i+1)+'F',levels[i],title])
  const bank=elevatorX.map((x,j)=>passengerLift(s,x,elevatorZ,0,'Student Centre '+(j+1),timetable,'学生中心'))
  for(let i=0;i<6;i++){
    const f=storey(s,i),H=levels[i+1]-levels[i]-.342
    const e=edge(f,[301.31,-44.808],[308.421,-44.808])
    for(const x of [.161,3.559,6.923])e.bar(x-.176,x+.177,0,H,0xd7d3c9,.237)
    e.bar(.011,7.117,2.693,H,0xe2dbcf,.386)
    e.sign(1.61,5.578,2.748,3.159,(i+1)+'F　 '+timetable[i][2],'',{bg:'#77523d',fg:'#fffdeb'},.407)
    f.post(304.893,-47.523,7.283,.301,0,H,0xeae3d9)
    for(const u of elevatorX)f.diffuser(u,-43.482,H-.042,1.337,.181,3.191,H-.102,.781)
    // The west recess continues to the roof from the terrace up.
    if(i===0){
      f.post(304.142,-49.891,11.473,3.926,.006,H,milk)
      const rail=edge(f,[309.891,-47.837],[309.891,-51.742])
      rail.door(2.102,1.861,2.39,0,2,.079,false)
      rail.sign(1.559,2.65,2.489,2.832,'楼梯　↑','',{bg:'#394c44'},.116)
    }
    for(const [j,lift] of bank.entries()){
      const points=[lift.point(i),f.q(elevatorX[j],-42.89),f.q(309.574,-42.89)]
      k.passage('Student Centre · passenger lift '+(j+1)+' on '+(i+1)+'F',...points)
    }
  }
  k.flush('Student Centre · paired lift lobbies')
  return bank
}
