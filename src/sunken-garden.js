// Student quadrangle between the library and the Student Centre. The
// project photographs show two public levels and a third, short bridge
// between them. The longitudinal slope under the west side is in
// student-slope.js. All of these floors share the lower-grid frame.
import {site,lowerGrid,signs,pi} from './site.js'
import {beam} from './spatial.js'
import {edge,milk,metal} from './envelope.js'
import {studentShops} from './quadrangle-shops.js'
import {sandwichRoom} from './quadrangle-food.js'
import {entranceGlass} from './teaching-halls.js'
import {coffeeTable} from './campus-shops.js'

const mid=59.45,lg=54.432,H=mid+.112-lg
const steel=0x444448,cream=0xe7e3dd,light=0xeee9e4,iron=0x52555a
const west=341.556,east=382.312,north=-40.428,south=-10.448
const foot=371.076,back=-39.919,front=-16.39
const stepCount=28,run=(east-foot)/stepCount,rise=H/stepCount

function guard(f,A,B,y){
  const {k}=f,n=Math.ceil(k.dist(A,B)/.132)
  f.kerb(A,B,.168,y-.047,y+.103,metal)
  f.kerb(A,B,.069,y+1.061,y+1.129,iron)
  const at=(i,y)=>f.q(A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n,y)
  for(let i=0;i<n;i++){
    if(i%9===0)beam(k,at(i,y+.048),at(i,y+1.087),.044,.044,steel)
    else k.quad(at(i-.104,y+.073),at(i+.104,y+.073),at(i+.104,y+1.09),at(i-.104,y+1.09),iron)
  }
}
function bed(s,x,z,w,d,h=.46){
  s.post(x,z,w+.142,d+.163,.004,.176,0x948d82)
  s.post(x,z,w,d,.169,h,0x779039,0x829238)
  s.patch(x,z,w-.003,d-.003,'hedge',h+.006,0xe1f1a6)
  for(const m of signs){
    s.panel([x-w/2,z+m*(d*.5+.01)],[x+w/2,z+m*(d*.5+.01)],.14,h,'hedge',0xb7d579)
    s.panel([x+m*(w*.5+.01),z-d/2],[x+m*(w*.5+.01),z+d/2],.136,h,'hedge',0xacc066)
  }
}

// The carpet of the upper promenade continues to the top of both stairs.
// Nothing solid fills the retail space or the passage beneath the bridges.
function overpass(f){
  const {post,patch,q,k}=f
  function deck(a,b,c,d,material='granite',depth=.469){
    const x=(a+b)*.5,z=(c+d)*.5,w=b-a,l=d-c
    post(x,z,w,l,H-depth,H-.036,cream,0xbcbab4,0,true)
    patch(x,z,w,l,material,H)
  }
  deck(322.151,397.73,-56.818,north)
  deck(326.411,west,north,south)
  deck(326.411,398.368,south,6.51)
  deck(east,398.36,north,south)
  // The short walk over the row of tree pits has a return to the main
  // pavement. Leave the turn open in the guard at each end.
  const x=346.571,u=349.133,a=-16.362,b=-13.848
  deck(x,east,a,b,'paving',.576)
  deck(x,u,b,south,'paving',.576)
  guard(f,[x,a+.034],[east,a+.034],H)
  guard(f,[u-.044,b-.031],[east,b-.031],H)
  guard(f,[x+.027,a+.039],[x+.027,south-.027],H)
  guard(f,[u-.041,b-.035],[u-.041,south-.027],H)
  for(const i of [347.148,355.384,363.443,371.41,381.739]){
    post(i,-15.089,.523,.517,-.458,H-.539,0xcdc7bd)
    for(const z of [-15.846,-14.279])post(i,z,.181,1.047,H-.721,H-.538,0xadaaaa,cream,0,true)
  }
  for(const i of [351.619,359.428,367.64,375.55]){
    const a=i-.496
    f.patch(i,-12.202,3.736,2.948,'lawn',.077,0xd9e0a6)
    f.post(i,-12.228,1.473,1.497,.075,.133,0x75614a)
    f.tree(i,-12.216,3.197,.517,4,.107)
    for(const m of signs)k.quad(q(a,-12.088+m*.37,.142),q(a-.043,-12.108+m*.37,.142),
      q(i-.048,-12.19,1.467),q(i,-12.189,1.467),0x846332)
  }
  // A field of square beams enclosing the public walk in VR 132.
  for(const x of [328.341,333.439,340.862]){
    for(let j=0;j<5;j++){
      const z=-38.918+j*6.908
      if(x===328.341&&j===4)continue
      post(x,z,.592,.613,-.187,H-.407,cream)
      post(x,z,.621,.644,.011,.268,0x878380)
    }
    post(x,-25.31,.33,30.063,H-.821,H-.429,cream,light,0,true)
  }
  for(let j=0;j<10;j++){
    const z=-38.93+j*3.452
    post(334.107,z,14.854,.283,H-.783,H-.452,cream,milk,0,true)
    for(const x of [330.86,337.08]){
      post(x,z+.991,.141,.164,H-.515,H-.441,0xf0ede6,milk,0,true)
      f.diffuser(x,z+.991,H-.54,.133,.149,4.073,3.914,.338)
    }
  }
  for(let j=0;j<8;j++){
    const x=j===1?335.021:330.722+j*6.532
    post(x,-7.482,.235,5.923,H-.767,H-.448,cream,light,0,true)
    if(j&&j<7)post(x,-10.069,.541,.52,-.22,H-.613,cream)
  }
  // Stairs beside the tables on the Student Centre side. Stagger the
  // two flights at the middle landing and keep their walking centres clear.
  const w=4.779,len=10.848,d=.357,rest=len-26*d
  const bottom=south-len,top=H/26
  for(let j=0;j<26;j++){
    const z=bottom+d*(j+.5)+(j<13?0:rest),h=(j+1)*top
    post(344.02,z,w,d+.012,-.187,h,0x9b978f,light)
    patch(344.02,z,w-.014,d-.004,'granite',h+.011)
    patch(344.02,z-d/2+.035,w-.097,.038,0x676664,h+.025)
  }
  post(344.021,bottom+len/2,w,rest+.014,-.212,H*.5,0xa9a6a1,light)
  for(const x of [341.721,346.304]){
    for(const [a,b,y,Y] of [[bottom,bottom+d*13,.075,H*.5],[bottom+d*13,bottom+d*13+rest,H*.5,H*.5],
       [south-d*13,south,H*.5,H]]){
      beam(k,q(x,a,y+1.07),q(x,b,Y+1.07),.071,.064,iron)
      for(let i=0;i<12;i++){
        const z=a+(b-a)*i/12,h=y+(Y-y)*i/12
        post(x,z,.043,.051,h-.141,h+1.087,iron)
      }
    }
  }
  // Return from the short bridge to the upper gallery.
  k.passage('Student quadrangle · narrow crossing',q(383.969,-15.07,H),q(347.881,-15.07,H),
    q(347.881,-8.302,H),q(344.026,-8.302,H))
  const way=[q(344.021,-7.348,H),q(344.021,south+.038,H),q(344.021,south-d*13+.021,H*.5+top),
    q(344.021,bottom+d*13-.024,H*.5),q(344.021,bottom+.019,top),q(344.021,bottom-1.274,0)]
  k.passage('Student quadrangle · west stair',...way)
  return way
}

function lamp(f,x,z,h=4.35){
  for(const j of signs)f.post(x+j*.084,z,.04,.072,-.091,h,0x868889)
  f.post(x,z,.253,.231,h-.652,h,0xeee9de)
  f.post(x,z,.257,.242,h-.061,h+.037,0xaaaba7)
  f.post(x,z,.247,.237,h-.702,h-.635,0xa2a09e)
  f.post(x,z,.272,.292,-.137,.256,metal)
}

function bleachers(f){
  const {post,patch,q,k}=f
  // Two ordinary flights beside grass seating. The timber bench faces
  // are twice the height of a stair riser. A wide intermediate terrace
  // breaks the centre bank into two parts.
  const northLane=-35.121,southLane=-20.468
  for(const [a,b] of [[back,northLane],[southLane,front]]){
    const w=b-a,z=(a+b)/2
    for(let j=0;j<stepCount;j++){
      const x=foot+run*(j+.5),y=(j+1)*rise
      post(x,z,run+.006,w,-.169,y,0xaba8a2,0xe7e5dd)
      patch(x,z,run-.011,w-.021,'granite',y+.013,0xfffbf1)
      patch(x-run*.5+.033,z,.038,w-.102,0x92908d,y+.026)
      if(j%7===0)patch(x-.087,z,.056,w-.136,0xe1af58,y+.033)
    }
    const v=a===back?a+.245:b-.229
    beam(k,q(foot,v,1.183),q(east,v,H+1.027),.067,.055,iron)
    for(let i=0;i<=8;i++){
      const x=foot+(east-foot)*i/8,t=H*i/8
      post(x,v,.066,.061,t-.113,t+1.153,iron)
    }
    k.passage('Student quadrangle · '+(a===back?'mural steps':'south steps'),
      q(369.561,z,.012),q(foot+.028,z,rise),q(east-.039,z,H),q(384.496,z,H))
  }
  // Dark stained boards and low curbs follow each seating platform.
  const boards=(j,n,a,b,h,stone=false)=>{
    const w=b-a,z=(a+b)/2,x=foot+run*(j+n*.5),d=run*n
    post(x,z,d+.008,w,-.131,h,stone?0xb6aca1:0x77432a,0xad9575)
    patch(x,z,d-.026,w-.037,stone?'granite':'lawn',h+.009,stone?0xefeeec:0xd5e88e)
    const a1=x-d/2
    if(stone)return
    for(let k=0;k<4;k++){
      const y=h-.369+k*.092
      f.panel([a1-.009,a],[a1-.009,b],y,y+.087,'oakDeck',0xc88b5e)
    }
    patch(a1+.122,z,.219,w-.027,'oakDeck',h+.031,0xb0805a)
  }
  for(let j=0;j<14;j++){
    const z0=j<3?-31.522:northLane
    const z1=j<3?-21.965:southLane
    const y=2*(j+1)*rise
    if(j<3){
      boards(j*2,2,northLane,z0,y,true)
      boards(j*2,2,z1,southLane,y,true)
    }
    boards(j*2,2,z0,z1,y,j===3)
  }
  // A lower stand extends from the small stage beside the main lawn.
  for(let i=0;i<3;i++){
    const x=foot-1.512+.486*i,h=(i+1)*.337
    post(x,-31.044,.491,5.962,-.062,h,0x874525)
    patch(x,-31.044,.469,5.951,'oakDeck',h+.011,0xcd9164)
  }
  for(const z of [northLane+.151,southLane-.142]){
    for(let j=0;j<4;j++){
      const x=foot+run*(2+j*8),h=(2+j*8)*rise+.142
      post(x,z,.112,.112,h-.45,h+1.286,milk)
      if(j===0||j===2)post(x,z,.222,.222,h+1.266,h+1.536,0xf4f3df)
    }
  }
  // The wall opposite the bridge holds a branching winter blossom mural.
  const e=edge(f,[foot-.61,north],[east,north])
  e.bar(.014,e.w,-.048,H-.316,0xdedbd2,.349,-.316)
  for(let j=0;j<5;j++){
    const x=.231+2.33*j,y=.543+j*.79
    for(let b=0;b<4;b++){
      const r=x+b*.409,h=y+.46+b*.28
      beam(k,e.l.q(r,.106,h-.52),e.l.q(r+.604,.106,h-.141),.052,.052,0x653a33)
      for(let m=0;m<5;m++){
        const a=r+.451+.152*Math.sin(m*2.51),t=h-.181+.157*Math.cos(m*2.51)
        e.panel(a-.042,a+.046,t,t+.077,m%2?0xc02d4e:0x933148,.144)
      }
    }
  }
}

function meadow(f){
  const {post,patch,q,k}=f
  // Lawn and timber performance area marked in the university's Sunset
  // Concert programmes. The raised hedge leaves openings at both ends.
  const lawn=[360.151,-27.018,14.66,15.594]
  post(...lawn,.004,.089,0x726b43)
  patch(...lawn,'lawn',.098,0xc8e093)
  for(const x of [352.716,367.571])bed(f,x,-27.022,.481,15.718,.448)
  for(const z of [-19.201,-34.842])bed(f,360.143,z,14.729,.487,.442)
  f.post(349.053,-26.936,6.151,15.972,-.084,.104,0x674130)
  f.patch(349.053,-26.936,6.114,15.949,'oakDeck',.12,0xa26c4c)
  for(let i=0;i<31;i++)patch(349.051,-34.741+.519*i,6.132,.018,0x553c32,.133)
  // Behind the deck, the student-side gallery overlooks a line of
  // umbrella trees planted in a series of square beds.
  for(let j=0;j<3;j++){
    const z=-33.186+6.267*j,x=342.574
    // The stair widens at its foot. Let that landing finish on paving.
    const w=j===2?1.624:3.156
    post(x,z,w,4.793,.012,.188,0xa59e8b)
    patch(x,z,w-.335,4.509,'lawn',.196,0x91ae71)
    f.tree(x,z,2.61,.317,4,.213)
    for(let i=0;i<3;i++){
      const t=i*2*pi/3
      beam(k,q(x+.773*Math.cos(t),z+.773*Math.sin(t),.197),q(x,z,1.823),.041,.049,0x684c38)
    }
    if(j===2)continue
    lamp(f,345.308,z+2.872)
  }
  for(const x of [352.321,368.141])for(const z of [-35.311,-18.652])lamp(f,x,z)
  for(const x of [335.293,337.167]){
    const z=-30.997
    f.post(x,z,.063,.062,.015,2.942,steel)
    f.post(x,z,.378,.365,.013,.123,steel)
    for(let j=0;j<8;j++){
      const a=j*pi/4,c=j%2?0x253134:0x394243
      const p=(t,r,h)=>q(x+r*Math.sin(a+t),z+r*Math.cos(a+t),h)
      k.quad(p(0,.244,1.336),p(pi/4,.244,1.336),p(pi/4,.067,2.811),p(0,.067,2.811),c)
      k.triangle(p(0,.244,1.337),p(pi/4,.244,1.337),p(pi/8,.198,1.246),c)
    }
    f.post(x,z,.318,.321,1.912,1.991,0x262729)
  }
  for(let j=0;j<3;j++){
    coffeeTable(f,336.97,-32.578+j*3.227,.408,false,pi/2+.148*j,.021)
    coffeeTable(f,334.92,-33.8+j*4.459,.431,false,.118*j,.021)
    post(331.416,-32.718+j*4.459,.559,2.433,.414,.505,0x553d2e)
    for(const m of signs)post(331.416,-32.718+j*4.459+m*1.083,.556,.083,0,.416,steel)
  }
  // Keep the opening at the western end of the north pavement.
  k.passage('Student quadrangle · lawn circuit',q(345.031,-36.871),q(368.459,-36.871),
    q(368.459,-17.669),q(347.202,-17.669),q(347.202,-19.439,.118),
    q(347.202,-34.794,.118),q(347.202,-36.871))
}

export function studentGarden(k){
  const s=site(k,lowerGrid,lg)
  // The raised walk spans the slope rather than closing it with a wall.
  const {post,patch}=s
  post(354.278,-22.76,56.606,49.302,-.628,-.024,0xb3aea5)
  patch(354.294,-22.76,56.578,49.323,'ash',0,0xf9f9f4)
  post(326.302,-6.077,.486,9.218,-.631,H-.133,0x9c9890)
  post(326.369,-22.045,.251,6.131,-.396,H-.033,0xaca7a1)
  bed(s,327.143,-17.203,1.426,3.249,.714)
  post(326.36,-9.583,.361,2.172,-.544,H-.215,cream)
  post(326.319,-31.96,.343,25.75,-.447,H-.222,0xc2b7aa)
  const pier=edge(s,[326.51,-19.031],[326.51,-40.46])
  pier.panel(.021,pier.w,.093,H-.538,'greyBrick',.045,0xe4e7e5)
  post(382.424,-25.673,.46,29.642,-.524,H-.183,light)
  post(353.302,-46.336,53.47,.382,-.344,H-.277,cream)
  for(const [a,b] of [[326.363,356.422],[366.068,380.681]]){
    post((a+b)/2,1.927,b-a,.421,-.531,H-.391,cream)
  }
  post(360.4,8.92,74.38,6.34,H-.63,H-.07,cream)
  patch(360.4,8.92,74.392,6.363,'granite',H-.05)
  for(const x of [326.881,338.2,350.12,380.01,395.696])post(x,6.218,.647,.656,-.723,H-.455,cream)
  // The return beside the salon carries this bay. Leave the glass frontage clear.
  post(366.725,3.401,.652,.642,-.721,H-.455,cream)
  const way=overpass(s)
  bleachers(s)
  meadow(s)
  const {q}=s
  k.passage('Student quadrangle · across the stage',way.at(-1),q(344.017,-23.66),q(345.917,-23.66),
    q(348.861,-23.66,.12),q(348.861,-36.868))
  k.flush('University quadrangle · lawn, bridge, timber benches and stair treads')
  const panes=[]
  k.art.area('Student Centre lower arcade')
  studentShops(s,panes)
  const shop=sandwichRoom(s,panes)
  k.passage('Student quadrangle · west to Subway',q(319.237,-28.698,H),q(330.96,-25.234,H),
    q(329.721,-7.348,H),...way,q(345.123,-22.57),q(346.151,-22.57,.12),
    q(347.618,-22.57,.12),q(347.618,-34.801,.12),q(347.618,-36.954),q(345.597,-36.954),...shop)
  entranceGlass(k,panes,'Student quadrangle · transparent shopfronts')
  k.art.area('University quadrangle')
}
