// The broad treads at the north corner of Muse turn with the paving.
// A lower brick path follows the kerb and bypasses the raised wedge.
import {site,between,smooth,rectCorners} from './site.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
import {museFrame} from './streetscape.js'
import {groundcover} from './border.js'

// The down face of 182 shows the pale planting strip crossing the
// granite bands at an angle. Its trees are parallel to the service road
// only at the western end. Keep a way through to the centre doors.
function treeWalk(g){
  const large=[[-8.596,-80.168,2.48],[-.321,-75.299,2.21],[8.923,-70.542,2.821],
    [17.63,-64.962,2.638],[28.111,-58.951,2.364]]
  const avenue=[[-24.13,-88.977],...large.map(([x,z])=>[x,z]),[42.987,-50.562]]
  g.path(avenue,.32,'granite',.18,false,0xe7dace)
  const socket=(x,z,r,i)=>{
    g.patch(x,z,2.149,2.149,'granite',.182,0xf2ede7)
    g.patch(x,z,1.739,1.739,'grill',.193,0x77736a)
    g.patch(x,z,.827,.827,0x694f36,.199)
    g.tree(x,z,r,.25+.097*(i%6),2,.166)
  }
  // The north-square photograph shows low planting, a braced trunk
  // and a slatted seat on the plaza side of each tree pit.
  large.forEach(([x,z,r],i)=>{
    socket(x,z,r,i)
    const t=room(g,x,z,.5205,.186)
    t.post(0,0,3.174,2.433,-.018,.182,0x57544c)
    t.patch(0,0,3.121,2.373,'hedge',.243,0x788a58)
    for(const j of [-1,1]){
      beam(t.k,t.q(j*1.423,-.912,.151),t.q(j*.075,.007,1.938),.059,.073,0x70736e)
      beam(t.k,t.q(j*.898,1.106,.151),t.q(j*.066,.014,1.938),.064,.067,0x70765b)
      t.post(j*.738,-1.349,.089,.494,.006,.477,0x3a4140)
      t.post(j*.738,-1.128,.081,.093,.096,.978,0x404441)
    }
    for(let j=0;j<4;j++){
      t.post(0,-1.569+j*.112,1.942,.092,.461,.522,0x874731,0xad6744)
      t.post(0,-1.193,1.947,.068,.574+.111*j,.673+.111*j,0xaa6648)
    }
  })
  for(const [x,z] of [[-12.552,-82.948],[4.479,-73.474],[22.694,-62.682]])
    g.light(x,z,4.114)
  // Paved extension, pale rectangles at the edge and the row of
  // shade trees flanking the glass entrance of the service centre.
  g.fill([[-34.862,-103.894],[-9.099,-104.38],[-3.733,-101.099],
    [-6.139,-78.43],[-30.718,-72.374],[-34.936,-73.881]],'honey',.172,0xeae0ce)
  for(const x of [-30.135,-23.222,-16.306,-9.402]){
    g.stripe([x,-102.519],[x,-75.228],.276,'granite',.177,0xe5e1d9)
  }
  g.stripe([-34.211,-88.271],[-9.137,-88.271],.32,'granite',.178,0xd4cdc4)
  for(const [i,[x,z,r]] of [[-27.444,-79.306,2.847],[-23.79,-86.205,2.347],
    [-23.479,-95.518,2.44],[-19.989,-95.21,2.121],[-16.782,-95.061,2.293],
    [-12.816,-94.736,2.276],[-9.588,-94.615,2.211]].entries())socket(x,z,r,i+1)
  // Seen through both shopfronts. Paired braces, low square beds and
  // planting around the trunk, distinct from the larger tree seats.
  for(const [x,z] of [[-23.479,-95.518],[-27.444,-79.306]]){
    const t=room(g,x,z,0,.18)
    t.post(0,0,2.032,2.076,-.079,.225,0x696e6b)
    t.patch(0,0,1.834,1.859,'hedge',.247,0x779557)
    for(const j of [-1,1]){
      beam(t.k,t.q(j*.797,.776,.19),t.q(j*.119,.078,2.155),.061,.061,0x535b56)
      beam(t.k,t.q(j*.797,-.776,.19),t.q(j*.119,-.078,2.155),.061,.061,0x535b56)
      groundcover(t,j*.631,0,.501,1.442,.418,7,.221)
    }
  }
  const bay=(x,z,w,d)=>{
    g.path(rectCorners(x,z,w,d),.106,0xf5efe2,.194,true)
    for(let i=-1;i<=1;i++)g.patch(x+i*.623,z,.413,.168,0xf0ebd7,.198)
  }
  for(let i=0;i<3;i++)bay(-29.697+i*7.376,-101.414,7.053,1.974)
  bay(-5.344,-98.245,5.433,1.854)
  bay(-17.014,-85.337,3.64,2.695)
  bay(-26.213,-74.225,3.86,2.12)
  // Two planting strips flank the narrow path and the pedestrian gap
  // beside the service crossing. Leave space for its dropped kerbs.
  g.path([[-33.81,-104.586],[-12.12,-104.391],[-8.906,-104.658],[-5.562,-105.27],[-.782,-106.52]],
    2.94,'sand',.196,false,0xe6dbc6)
  g.path([[-8.671,-108.364],[-8.431,-104.63],[-7.331,-101.878]],2.637,'granite',.214)
  for(const [a,b] of [[[-32.771,-106.163],[-10.683,-106.069]],[[-6.414,-106.324],[-.864,-107.747]]]){
    g.stripe(a,b,1.338,'hedge',.224,0xa7ad7d)
    g.stripe([a[0],a[1]+3.029],[b[0],b[1]+3.029],.754,'hedge',.222,0x8c9a66)
  }
  for(let j=0;j<5;j++)g.tree(-29.62+j*4.376,-105.678+j*.02,1.948+.159*(j%2),.26+.081*j,5,.19)
  g.tree(-3.742,-106.491,1.975,.491,5,.184)
}
export function northPlaza(k){
  const g=site(k,museFrame),s=site(k,museFrame,0)
  // A level cap at the east end leaves a half-metre kerb at the
  // western parking bay. Follow the fall of the north road instead.
  const grade=x=>82.503+.02091*(x+4.989)
  const A=[[-7.085,-103.018],[24.947,-86.186],[35.65,-86.21]]
  const B=[[-4.989,-110.813],[25.396,-95.149],[32.739,-95.116]]
  const patch=[[-9.836,-104.644],A[1],A[2],[40.473,-78.193],[44.263,-66.024],[48.993,-51.774],
    [44.113,-44.127],[8.972,-60.329],[-16.241,-74.871]]
  g.fill(patch,'honey',.139,0xe9e1d5)
  for(let i=0;i<8;i++){
    const x=-9.401+i*6.943
    g.stripe([x,-101.54+i*3.751],[x,-71.743+i*3.966],.286,'granite',.153)
  }
  g.stripe([-23.79,-80.35],[43.121,-45.271],.32,'granite',.152)
  treeWalk(g)
  for(let j=0;j<8;j++)g.patch(45.219,-45.327+6.68*j,11.045,.283,'granite',.162)
  const tiles=[...B,[28.125,-106.647],[16.687,-112.008],[4.333,-108.738]]
  const raise=site(k,museFrame,grade)
  for(let j=0;j<tiles.length;j++)raise.panel(tiles[j],tiles[(j+1)%tiles.length],-1.431,-.007,0x857e76)
  raise.fill(tiles,'ash',0)
  const floor=(segment,t)=>between(A[segment],A[segment+1],t)
  const path=(segment,t,i)=>between(floor(segment,t),between(B[segment],B[segment+1],t),i/5)
  const level=(a,b,i)=>grade(b[0])-(1-i/5)*(grade(b[0])-g.y(...a)-.166)
  for(let m=0;m<2;m++){
    const n=m?7:18
    for(let j=0;j<n;j++){
      const x=j/n,y=(j+1)/n,a=floor(m,x),b=floor(m,y)
      for(let i=1;i<=5;i++){
        const p=path(m,x,i-1),q=path(m,y,i-1),r=path(m,x,i),t=path(m,y,i)
        const h=level(a,path(m,x,5),i),H=level(b,path(m,y,5),i),L=s.q(...p,h),R=s.q(...q,H)
        k.quad(L,R,s.q(...q,level(b,path(m,y,5),i-1)-.02),s.q(...p,level(a,path(m,x,5),i-1)-.02),0x8a8177)
        const run=[L,s.q(...r,h),s.q(...t,H),R]
        k.art.floor('ash',run,[p,r,t,q],0xede8e0,true)
        const nose=(u,v,y)=>s.q(...between(u,v,.061),y+.006)
        k.quad(s.q(...p,h+.006),s.q(...q,H+.006),nose(q,t,H),nose(p,r,h),0xbcb6ab)
        if(m===1&&j===n-1||m===0&&j===0){
          const [p0,p1,Y]=m?[q,t,H]:[p,r,h]
          k.quad(s.q(...p0,Y),s.q(...p1,Y),s.q(...p1,Y-1.2),s.q(...p0,Y-1.2),0x938c85)
        }
      }
    }
    for(const t of [.23,.703]){
      const lower=floor(m,t),upper=path(m,t,5)
      const points=[g.q(lower[0],lower[1]+1.421,.141)]
      for(let j=1;j<=5;j++)points.push(s.q(...path(m,t,j-.5),level(lower,upper,j)))
      k.passage('Muse · north plaza steps '+m+'-'+t,...points,s.q(upper[0],upper[1]-.828,grade(upper[0])))
    }
  }
  const lane=smooth([[43.145,-69.67],[39.521,-79.83],[36.851,-88.522],[33.983,-97.351],
    [31.038,-105.74],[28.38,-109.782],[24.749,-111.874],[20.388,-112.356],[14.385,-111.564]],5,false)
  g.path(lane,2.743,'granite',.181)
  g.path(lane,2.448,'redPavers',.197,false,0xf0ddda)
  for(const [x,z] of [[31.638,-92.328],[29.098,-99.175],[27.563,-106.234],[23.471,-109.015],[18.121,-110.578],[13.124,-110.587],[8.893,-108.937],[4.633,-107.39],[.648,-106.365]]){
    const planted=z< -100&&x>8?raise:g
    const r=x===27.563?1.642:x===29.098||x===31.638?1.159:z< -100?2.436:1.765
    planted.tree(x,z,r,.41,2,.018)
    if(x>=18&&x<=28&&z< -100)groundcover(raise,x,z,1.365,1.555,.58,11,.046)
  }
  k.flush('Muse · broad stone steps and red path towards the parcel junction')
}
