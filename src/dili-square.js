// Looking out from the arch, B is behind the lift and the C garden is
// on the left. The grade break is estimated from the B gable, the 182
// aerial, the view through VR 277 and the college's welcome photographs.
import {pi,rectCorners,signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
import {groundcover} from './border.js'
import {sapling} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
import {coachwork} from './vehicles.js'

const stone=0xb1ada2,cement=0x9f9f97,cap=0xd2cdbf
export const LG=-4.68
const deck=.136
export const cafeWell=[-5.908,3.342,-63.671,-46.166]

export function cafeStair(s){
  const {post,k,q,patch}=s,[a,b,c,d]=cafeWell
  const x=(a+b)/2,z=-55.716,w=b-a,span=d-z
  // The downward rail, glass return of B and tree on the east side
  // appear together in 235 b/l. The depth of the flat part below the
  // treads and the exact location of the two leaves are inferred.
  post(x,(z+c)/2,w,z-c+.013,LG-1.273,LG-.023,cement)
  patch(x,(z+c)/2,w,z-c,'ashBrick',LG+.012,0xe8e9ef)
  post(x,d+.089,w,.183,LG-.4,deck-.024,cement)
  patch(x,d+.423,w,.872,'granite',deck)
  const n=26,dz=span/n,step=(deck-LG)/n
  for(let j=0;j<n;j++){
    const v=z+dz*(j+.5),h=LG+(j+1)*step
    post(x,v,w,dz+.003,LG-.275,h,cement,0xc9c7bf)
    for(const off of [.064,.085])patch(x,v-off,w-.03,.012,0x8c887f,h+.008)
    if(j%4===2)for(const u of [a+.243,b-.232])post(u,v-dz*.502,.211,.015,h-.126,h-.05,0xe0d3ad)
  }
  // Downstand below the B lobby glazing and the raised planter.
  post(a-.114,(d+c)/2,.265,d-c,LG-.411,.391,0xe6e4da)
  for(const h of [LG+.443,-.138,.175])post(a+.018,(d+c)/2,.092,d-c,h-.058,h+.036,milk)
  post(b+.046,(d+c)/2,.284,d-c+.067,LG-.183,.21,0x9f9b91)
  post(b+.049,-56.669,.267,13.982,.184,1.281,cement)
  post(b+.049,-56.669,.294,14.023,1.266,1.341,metal)
  const cheek=edge(s,[b-.105,-48.982],[b-.105,-63.609])
  cheek.panel(.015,14.611,LG+.028,.133,'quartz',.014,0xe1ddd9)
  // Two low landings beside the tree keep the lip of the ramp visible.
  post(5.864,-47.773,5.042,3.263,-.286,.39,milk,cap)
  patch(5.854,-47.854,4.725,2.921,'hedge',.412)
  groundcover(s,5.875,-47.92,4.538,2.496,.482,41,.389)
  // The tree stands at the corner, just to the left of the bicycles
  // in 235L. A sparse, branching crown leaves the B galleries in view.
  sapling(s,7.696,-46.723,1.351,.366,.318)
  parkedBikes(s,[8.766,-48.174],[8.816,-46.267],2,.158,12)
  for(const u of [a+.272,-2.346,b-.264]){
    const start=z-.466,end=d+.552
    for(let i=0;i<=8;i++){
      const v=z+i*span/8,y=LG+(deck-LG)*i/8
      post(u,v,.057,.058,y-.142,y+.925,metal)
    }
    for(const h of [.38,.933]){
      beam(k,q(u,z,LG+h),q(u,d,deck+h),.059,.057,metal)
      beam(k,q(u,start,LG+h),q(u,z,LG+h),.059,.057,metal)
      beam(k,q(u,d,deck+h),q(u,end,deck+h),.059,.057,metal)
    }
    post(u,start,.054,.059,LG,LG+.935,metal)
    post(u,end,.054,.059,.014,deck+.935,metal)
  }
  const plate=edge(s,[-2.856,d+.594],[-1.831,d+.594])
  plate.bar(.028,.971,.666,1.034,metal,.031)
  plate.sign(.053,.948,.695,1.001,'小心台阶','',{fg:'#f1f0dd',bg:'#505352'},.045)
  for(const v of [z-.529,d+.767])patch(x,v,w-.371,.152,'grill',v<z?LG+.029:deck+.022,0x766e65)
  for(const u of [-4.097,.427]){
    k.passage('Stair',q(u,z+.018,LG+step),q(u,d-.017,deck))
    k.passage('Diligentia · path outside B',q(u,d-.02,deck),q(u,-43.237,.129),q(.023,-38.069,.133))
    k.passage('Diligentia LG · beneath the B windows',q(u,z-.016,LG+.019),q(u,-57.684,LG+.012),
      q(.243,-61.345,LG+.012),q(.243,c-.103,LG+.012))
  }
  // The tree, scooters and rail are photographed together in 235b/l.
  parkedBikes(s,[3.249,-44.717],[3.514,-44.717],1,.113,5)
  parkedBikes(s,[6.467,-50.679],[6.467,-53.571],2,.116,3)
  // Leave the line between the stair and the glass entry clear.
  const patio=room(s,0,0,0,LG+.016)
  patio.bench(-4.139,-62.752,0,true)
  const front=edge(patio,[3.317,-63.516],[-5.882,-63.516])
  front.bar(.001,9.18,3.131,3.735,milk,.177,-.019,cap,true)
  for(const u of [.216,2.597,4.184,6.244,8.742]){
    front.bar(u,u+.132,2.991,3.189,milk,.45,-.471,metal,true)
  }
  for(const u of [-5.39,2.843]){
    patio.post(u,-59.783,.749,5.236,-.164,.396,0xada89f,cap)
    patio.patch(u,-59.783,.604,5.039,'hedge',.407)
    groundcover(patio,u,-59.762,.456,4.934,.525,33,.383)
  }
  // The white fins above the shop and the dark green enclosure under
  // the link bridge are visible behind the courtyard tree in 235l.
  const wall=edge(s,[-5.992,-65.586],[2.999,-65.586])
  for(const u of [.09,3.144,6.093]){
    wall.bar(u,u+.862,.026,3.438,milk,.569,-.092)
    wall.panel(u+.026,u+.81,.051,3.404,'louver',.494)
    wall.reveal(u+.982,u+2.69,.964,2.387,.087,0xb7c7d0,milk,3,.237)
  }
  wall.bar(.08,8.912,-.023,.15,milk,.71,-.12)
  post(5.319,-78.937,3.735,1.037,.012,2.324,0x728448,0x65765c)
  for(let j=0;j<4;j++)post(3.952+j*.914,-78.365,.88,.102,.168,2.237,0x7f9354)
  for(let j=0;j<5;j++)post(3.495+j*.914,-78.301,.042,.063,.129,2.283,0x495438)
  for(const x of [3.819,5.928,6.609])post(x,-78.286,.463,.046,1.083,1.474,0xe3dcca)
  k.flush('Diligentia B · lobby steps, granite coping and stainless rail')
}

const L=-47.5,R=-19.6,X=(L+R)/2,W=R-L
const lip=-48.94,toe=-58.36,run=lip-toe,rise=deck-LG,side=2.157
const stairs=[L+side/2,R-side/2],garden=-47.857

function ribbon(s,j,z,h){
  // One band per riser. These are the colours in the 2023 photo,
  // not a permanent sign or a copy of the temporary stage banners.
  const {k,q}=s
  const x=R-side-.017,u=L+side+.017
  k.art.illustration('Diligentia · welcome '+j,1536,32,(c,w,H)=>{
    const g=c.createLinearGradient(0,0,w,0)
    g.addColorStop(0,'#8ccfeb');g.addColorStop(.41,'#bce6bf');g.addColorStop(1,'#55bdf2')
    c.fillStyle=g;c.fillRect(0,0,w,H)
    c.textAlign='center';c.font='bold 25px Helvetica,sans-serif';c.fillStyle='#fff'
    c.fillText(['A3','B1','B2','B3','C1'][j],29,25)
    c.font='bold 39px Helvetica,sans-serif'
    if(j===1||j===3)c.fillText(j===3?'Diligentia College':'学 勤 书 院',w*.527,30)
  })([q(x,z,h),q(u,z,h),q(u,z,h+.332),q(x,z,h+.332)])
}

function bleachers(s){
  const {post,patch,q,k}=s,n=9,w=W-2*side
  for(let j=0;j<n;j++){
    const z=toe+run*j/n,h=LG+rise*(j+1)/n
    post(X,z+run/n*.5,w,run/n+.004,LG-.415,h-.049,cement,stone)
    post(X,z+run/n*.5-.034,w+.037,run/n+.068,h-.082,h,0xb3afa4,cap)
    patch(X,z+run/n*.5-.044,w-.018,run/n+.023,'granite',h+.009,0xe5e3d9)
    if(j>=2&&j<=6)ribbon(s,j-2,z-.014,h-.423)
    if(j<n-1){
      patch(X,z+run/n-.062,w-.077,.115,'hedge',h+.02,0xbfc884)
      for(let i=1;i<12;i++)patch(L+side+i*w/12,z+run/n*.48,.015,run/n-.062,0x928f89,h+.021)
    }
  }
  const count=3*n,depth=run/count
  for(const x of stairs){
    for(let j=0;j<count;j++){
      const z=toe+depth*(j+.5),h=LG+rise*(j+1)/count
      post(x,z,side,depth+.004,LG-.192,h,cement,j%2?0xc2bfb7:0xbdb9b0)
      patch(x,z-depth*.334,side-.09,.038,0x999688,h+.015)
    }
    k.passage('Stair',q(x,toe+.036,LG+rise/count),q(x,lip-.021,deck))
  }
  // Sheltered garden walk between the trees and the bridge piers.
  post(X,-46.212,W,5.458,-.729,.033,cement)
  patch(X,-46.212,W,5.451,'ashBrick',deck,0xe0e1df)
  patch(X,-46.329,W,.285,'granite',deck+.019)
  post(X,-48.442,w,.987,-.38,.377,stone,cap)
  patch(X,-48.442,w-.258,.738,'hedge',.392)
  for(let i=0;i<8;i++){
    const x=X+(i-3.5)*(w-3.318)/7
    s.tree(x,-48.615,i===0?1.82:2.727+.576*Math.cos(i*.922),.472+.027*i,5,.298)
    groundcover(s,x,-48.551,2.457,.482,.587,27,.389)
  }
  for(let j=0;j<39;j++){
    const x=X+(j-19)*(w-.683)/38
    post(x,-48.338,.617,.636,.376,.731+.032*Math.sin(j),0x62833d,j%2?0x71964a:0x84a547)
  }
  const y=deck+.015
  k.passage('Diligentia · top landing by C',q(stairs[0],lip,y),q(stairs[0],garden+.43,y),
    q(stairs[1],garden+.43,y),q(stairs[1],lip,y))
  k.passage('Diligentia · water garden to bleachers',q(-35.823,-29.08,.135),
    q(-35.823,-39.734,.136),q(-21.683,-39.734,.136),q(-21.683,garden+.43,y))
  k.flush('Diligentia · nine tiers and paired side stairs')
}

function square(s,f){
  const {post,patch,q,k}=f
  // The blank end abuts the lane. Keep the plaza free for the annual
  // event rather than leaving any stage, tent or scaffolding here.
  post(X,-69.202,W,22.337,-1.428,-.024,cement)
  patch(X,-69.202,W-.006,22.337,'ashBrick',.001,0xf0efe9)
  for(const x of [L+.906,R-.778])patch(x,-69.459,.116,21.907,'grill',.019,0x878178)
  for(const z of [-58.726,-78.824])patch(X,z,W-.321,.171,'grill',.021,0x7a786e)
  for(const x of [L+4.103,R-4.113])for(const z of [-61.622,-76.013]){
    patch(x,z,.711,.674,0x88847f,.02)
    patch(x,z,.646,.601,'ashBrick',.03,0xbbb6b3)
    for(const a of signs)patch(x+a*.21,z,.04,.061,metal,.04)
  }
  // The B wall also supports the edge of the lobby above.
  post(R+.544,-64.5,1.089,31.05,-.493,5.142,0xe8e5dd)
  post(R-.009,-64.5,.035,31.004,-.011,.183,0x8f918e)
  post(-12.747,-79.585,13.676,.854,3.799,5.136,milk)
  post(-12.778,-79.488,13.651,.939,-1.27,-.045,0x7e817f)
  post(-12.766,-80.037,13.737,.078,4.503,5.12,cap)
  // Buttress at the end of the windows seen across the seating room.
  post(-19.424,-79.522,.313,.691,-.178,4.96,milk)
  // West edge of the tea terrace and its parapet.
  post(L-.221,-69.831,.442,41.831,-.72,5.12,0xc7bbb0)
  post(L-.238,-68.612,.465,39.353,5.061,5.283,stone,cap)
  s.rail([L-.232,-49.051],[L-.232,-84.48],.418,.894,metal)
  for(let j=0;j<11;j++){
    const z=-50.413-j*3.579
    post(L+.014,z,.039,.037,.093,5.122,0x999289)
  }
  k.region?.(f,rectCorners(X,-69.202,W-.112,21.533),[],.001)
  k.passage('Diligentia · from lane to B side stairs',q(-22.5,-81.572),
    q(stairs[1],-78.242),q(stairs[1],toe-.026))
  k.passage('Diligentia · crossing the event square',q(stairs[1],toe-.026),
    q(stairs[1],-63.96),q(stairs[0],-63.96),q(stairs[0],toe-.026))
  k.flush('Diligentia · lower square and gable wall')
}

function lane(f){
  const {k,q,patch,post}=f,a=34.551,m=(L+a)/2,w=a-L
  // The short edge caps close the gap between the plane of the dorm
  // wall and the recessed lower windows. Keep the glass fully open.
  post(m,-84.978,w,11.021,-1.603,-.163,cement)
  post(m,-81.18,w,3.385,-.22,-.029,stone)
  patch(m,-81.304,w,3.137,'granite',0,0xdedbd5)
  patch(m,-82.725,w,.116,'grill',.017,0x78797a)
  patch(m,-86.634,w,7.523,'asphalt',-.127,0xededec)
  post(m,-82.817,w,.153,-.178,.012,stone,cap)
  for(const z of [-83.216,-89.739])patch(m,z,w-.134,.084,0xf1e9d7,-.108)
  for(let j=0;j<13;j++)patch(L+2.75+j*6.319,-86.377,2.927,.101,0xeee5cf,-.106)
  // Service bays in the aerial and the white car behind the glass
  // in 277. Car positions and paint change from day to day.
  for(let i=0;i<4;i++){
    const u=-6.49+i*6.151
    patch(u,-85.511,5.81,.091,0xe1dcca,-.094)
    for(const m of signs)patch(u+m*2.854,-84.323,.088,2.42,0xe1dcca,-.093)
  }
  for(const [x,z,yaw,c,i] of [[-.316,-84.334,-.028,0x526372,1],[6.06,-84.355,pi+.043,0xf1f2ed,3],[18.451,-88.327,-.061,0xafb4b6,0]]){
    const car=room(f,x,z,yaw,-.114)
    coachwork(k,car.q,4.46*.307,1.81,4.46,c,false,i,0)
  }
  k.art.area('Diligentia · B lane',.79)
  post(-5.973,-79.525,.372,1.16,3.791,4.649,milk)
  post(29.782,-79.512,.497,.967,-.684,4.702,milk)
  post(30.883,-79.382,1.831,1.075,-1.174,4.857,milk)
  post(12.903,-79.567,37.97,1.014,3.783,4.652,milk,cap,0,true)
  post(12.889,-80.053,37.92,.122,4.20,4.309,metal)
  // The old grade remains above the lane at the A end. Back it with
  // solid retaining walls ending behind the windows of the dorm.
  post(32.607,-70.543,1.665,18.901,-.52,4.697,stone)
  post(35.884,-79.397,5.037,1.124,-.127,4.65,0xb8b5a8)
  f.rail([31.884,-79.84],[38.293,-79.84],4.638,1.112,metal)
  const row=a-2,M=(L+row)/2,W=row-L
  post(M,-90.726,W,1.494,-1.717,.264,stone,cap)
  patch(M,-90.805,W-.186,1.219,'hedge',.283)
  f.rail([L+.072,-90.171],[row,-90.171],.216,1.114,metal)
  for(let j=0;j<19;j++){
    const x=L+2.013+j*(W-4)/18
    f.tree(x,-90.94,2.644+.305*Math.sin(j*4),.477+.161*Math.sin(j*5),j%4?5:3,.29)
    groundcover(f,x,-90.706,3.797,.861,.639,13,.283)
  }
  k.passage('Diligentia · along the back of B',q(-22.5,-81.572),q(-36.916,-81.572),q(-36.916,-70.423))
  k.flush('Diligentia B · service lane, pavement and planting')
}

export function sunken(s){
  const f=room(s,0,0,0,LG)
  s.k.art.area('Diligentia · B and C',.94)
  bleachers(s)
  square(s,f)
  lane(f)
}
