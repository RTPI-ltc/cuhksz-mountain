// Student quadrangle between the library and the Student Centre. The
// project photographs show two public levels and a third, short bridge
// between them. The longitudinal slope under the west side is in
// student-slope.js. All of these floors share the lower-grid frame.
import {site,lowerGrid,signs,pi} from './site.js'
import {beam,column} from './spatial.js'
import {edge,milk,metal} from './envelope.js'
import {studentShops} from './quadrangle-shops.js'
import {sandwichRoom} from './quadrangle-food.js'
import {entranceGlass} from './teaching-halls.js'
import {coffeeTable} from './campus-shops.js'

const mid=59.45,lg=54.432,H=mid+.112-lg
const steel=0x444448,cream=0xe7e3dd,light=0xeee9e4,iron=0x52555a
const west=341.556,east=382.312,north=-40.428,south=-10.448
const stairX=346.684,stairHead=-16.362,stairFoot=stairHead-10.848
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
  deck(321.391,397.73,-56.818,north)
  deck(321.396,west,north,south)
  deck(321.396,398.368,south,6.51)
  // VR 132: a clear, uninterrupted bay runs from the covered ramp
  // past the gift shop and card office. The stairs start beyond the
  // front line of piers, where the raised walk makes its turn.
  const head=stairHead
  deck(east,398.36,north,south)
  // The stair descends beside, not through, the line of tree pits.
  // Leave the reveal open between the side of the stair and the arcade.
  const x=344.247,u=349.133,a=head,b=-13.848
  deck(west,x,-14.866,south)
  deck(x,east,a,b,'paving',.576)
  deck(x,u,b,south,'paving',.576)
  guard(f,[u,a+.034],[east,a+.034],H)
  guard(f,[u-.044,b-.031],[east,b-.031],H)
  guard(f,[x+.027,a+.048],[x+.027,-14.82],H)
  guard(f,[west+.007,-14.83],[x+.023,-14.83],H)
  guard(f,[u-.041,b-.035],[u-.041,south-.027],H)
  for(const i of [347.397,355.844,364.296,372.745,381.11]){
    post(i,-15.089,.523,.517,-.458,H-.539,0xcdc7bd)
    for(const z of [-15.846,-14.279])post(i,z,.181,1.047,H-.721,H-.538,0xadaaaa,cream,0,true)
  }
  // Keep the line of sight down the card-office side entirely open.
  for(const i of [345.163,353.296,366.579]){
    f.patch(i,-12.202,2.863,2.948,'lawn',.069,0xd9e0a6)
    bed(f,i,-12.228,2.751,2.734,.308)
  }
  // Locate the posts from the side and rear faces of the same panorama.
  // The shadow grid continues in both directions over the intersection.
  for(const x of [323.017,328.557,336.978]){
    for(const z of [-39.131,-30.932,-22.721,-14.534]){
      if(x===323.017&&z===-14.534){
        post(323.906,-14.676,.648,.624,.004,H-.391,0xe1e1dc)
        continue
      }
      const corner=x===336.978&&z===-14.534
      const u=corner?337.596:x,v=corner?-15.047:z
      post(u,v,.681,.642,-.149,H-.411,0xe1e1dc)
      post(u,v,.702,.656,.009,.164,0xbebcb7)
    }
  }
  for(const x of [324.258,327.063,329.861,332.943,335.866]){
    post(x,-23.792,.261,32.941,H-.876,H-.43,0xd6d7d4,milk,0,true)
  }
  for(const [j,z] of [-39.18,-36.47,-33.72,-30.93,-28.16,-25.43,-22.7,-19.94,-17.25,-14.531,-11.552,-9.202].entries()){
    const right=z<south?341.546:380.843
    post((321.427+right)/2,z,right-321.427,.293,H-(j%3?.817:.951),H-.446,0xd0d1ce,milk,0,true)
    if(j>=10)continue
    for(const x of [326.433,330.206,334.613]){
      column(f,x,z-.971,.142,H-.556,H-.452,0xd9dad9,10,.137,true)
      column(f,x,z-.971,.119,H-.569,H-.553,0xf9faf5,10,.115,true)
      f.diffuser(x,z-.971,H-.574,.159,.163,4.244,4.31,.42)
    }
  }
  for(const [x,z] of [[330.574,-12.132],[335.113,-12.17],[333.456,-10.12],[330.509,-8.775],[335.1,-8.765]]){
    column(f,x,z,.146,H-.565,H-.452,0xc5c6c3,10,.161,true)
    column(f,x,z,.132,H-.58,H-.55,0xfffaf1,10,.127,true)
    f.diffuser(x,z,H-.581,.173,.174,4.017,4.076,.527)
  }
  for(const z of [-12.66,-14.428])post(337.884,z,2.698,.281,H-.847,H-.452,0xd4d4d1,milk,0,true)
  post(338.858,-10.49,.278,8.376,H-.914,H-.451,0xd4d4d1,milk,0,true)
  for(let j=0;j<12;j++){
    const x=338.394+j*3.588
    post(x,-8.327,.217,4.193,H-.816,H-.454,0xd4d4d1,milk,0,true)
    if(j>5&&j%2)post(x,-10.069,.541,.52,-.22,H-.613,cream)
  }
  // Stairs beside the tables on the Student Centre side. Stagger the
  // two flights at the middle landing and keep their walking centres clear.
  const w=4.779,len=head-stairFoot,d=.357,rest=len-26*d
  const bottom=stairFoot,top=H/26
  for(const [a,b,y,Y] of [[bottom,bottom+d*13,0,H*.5],[head-d*13,head,H*.5,H]])
    beam(k,q(stairX,a,y-.177),q(stairX,b,Y-.177),w-.019,.349,0xd5d2cb)
  for(let j=0;j<26;j++){
    const z=bottom+d*(j+.5)+(j<13?0:rest),h=(j+1)*top
    post(stairX,z,w,d+.012,h-top-.061,h,0x9b978f,light)
    patch(stairX,z,w-.014,d-.004,'granite',h+.011)
    patch(stairX,z-d/2+.035,w-.097,.038,0x676664,h+.025)
  }
  post(stairX,bottom+len/2,w,rest+.035,H*.5-.394,H*.5,0xa9a6a1,light)
  for(const x of [stairX-2.331,stairX+2.331]){
    for(const [a,b,y,Y] of [[bottom,bottom+d*13,.075,H*.5],[bottom+d*13,bottom+d*13+rest,H*.5,H*.5],
       [head-d*13,head,H*.5,H]]){
      beam(k,q(x,a,y+1.07),q(x,b,Y+1.07),.071,.064,iron)
      for(let i=0;i<12;i++){
        const z=a+(b-a)*i/12,h=y+(Y-y)*i/12
        post(x,z,.043,.051,h-.141,h+1.087,iron)
      }
    }
  }
  // Return from the short bridge to the upper gallery.
  k.passage('Student quadrangle · narrow crossing',q(383.969,-15.07,H),q(347.881,-15.07,H),
    q(347.881,-8.302,H),q(stairX,-8.302,H))
  const way=[q(stairX,-7.348,H),q(stairX,head+.038,H),q(stairX,head-d*13+.021,H*.5+top),
    q(stairX,bottom+d*13-.024,H*.5),q(stairX,bottom+.019,top),q(stairX,bottom-1.274,0)]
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
  // The timber apron stops at the foot of the western flight.
  const boards=(x,z,w,d,n)=>{
    post(x,z,w,d,-.084,.104,0x674130)
    patch(x,z,w-.027,d-.014,'oakDeck',.12,0xa26c4c)
    for(let i=0;i<n;i++)patch(x,z-d/2+(i+.5)*d/n,w-.021,.018,0x553c32,.133)
  }
  boards(348.143,-31.345,7.984,7.014,14)
  boards(350.734,-23.418,2.803,8.843,17)
  // Behind the deck, the student-side gallery overlooks a line of
  // umbrella trees planted in a series of square beds.
  for(const [j,z] of [-33.613,-28.321,-23.324,-18.295].entries()){
    const x=342.866
    post(x,z,2.374,5.028,.011,.273,0x736d69)
    patch(x,z,2.263,4.993,'lawn',.281,0xb6bb8c)
    f.tree(x,z,2.336+j*.13,.228,4,.278)
    for(let i=0;i<3;i++){
      const t=i*2*pi/3
      beam(k,q(x+.727*Math.cos(t),z+.727*Math.sin(t),.274),q(x,z,1.823),.041,.049,0x684c38)
    }
    bed(f,341.765,z,.514,4.974,.668)
    if(j>=2)bed(f,342.753,z+2.039,1.813,.622,1.356)
  }
  for(const z of [-20.722,-29.34]){
    bed(f,342.371,z,1.12,3.442,1.403)
    for(const m of signs)post(340.901,z+m*.944,.409,.083,.012,.432,steel)
    for(let i=0;i<6;i++)post(340.68+i*.086,z,.078,2.445,.411,.494,0x674a33)
  }
  for(const x of [352.321,368.141])for(const z of [-35.311,-18.652])lamp(f,x,z)
  for(const x of [335.293,337.167]){
    const z=-29.194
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
    coffeeTable(f,336.97,-31.81+j*3.227,.408,false,pi/2+.148*j,.021)
    coffeeTable(f,334.92,-32.556+j*4.108,.431,false,.118*j,.021)
    post(331.416,-32.718+j*4.459,.559,2.433,.414,.505,0x553d2e)
    for(const m of signs)post(331.416,-32.718+j*4.459+m*1.083,.556,.083,0,.416,steel)
  }
  // Keep the opening at the western end of the north pavement.
  k.passage('Student quadrangle · lawn circuit',q(345.031,-36.871),q(368.459,-36.871),
    q(368.459,-17.669),q(350.731,-17.669),q(350.731,-19.439,.118),
    q(350.731,-34.794,.118),q(350.731,-36.871))
}

export function studentGarden(k){
  const s=site(k,lowerGrid,lg)
  // The raised walk spans the slope rather than closing it with a wall.
  const {post,patch}=s
  post(351.767,-26.658,61.632,41.52,-.628,-.024,0xb3aea5)
  post(338.617,-2.016,35.239,7.842,-.628,-.024,0xb3aea5)
  // Nearly square 65 cm slabs at the VR 132 floor joint. Keep the
  // expansion line under the same doorway as seen in the down face.
  const paving=[[320.99,1.9015],[320.99,-47.4215],[382.583,-47.4215],[382.583,-5.932],[356.217,-5.932],[356.217,1.9015]]
  for(const cell of [[paving[0],paving[1],[356.217,-47.4215],paving[5]],[[356.217,-47.4215],...paving.slice(2,5)]]){
    k.art.floor('ash',cell.map(p=>s.q(...p)),cell.map(([x,z])=>[(x-332.596)*5/(9*.65),(z+10.632)*5/(16*.65)]),0xfafbf8,true)
  }
  post(321.287,-3.983,.486,5.128,-.631,H-.133,0x9c9890)
  post(321.354,-25.092,.251,7.4,-.396,H-.033,0xaca7a1)
  bed(s,322.128,-18.688,1.426,5.229,.719)
  post(321.304,-33.156,.343,23.358,-.447,H-.222,0xc2b7aa)
  const pier=edge(s,[321.495,-21.416],[321.495,-40.46])
  pier.panel(.021,pier.w,.093,H-.538,'greyBrick',.045,0xe4e7e5)
  post(382.424,-25.673,.46,29.642,-.524,H-.183,light)
  post(350.794,-46.336,58.493,.382,-.344,H-.277,cream)
  // The shop and joint office continue past the edge of the upper slab.
  for(const [a,b] of [[321.348,327.576]])
    post((a+b)/2,1.927,b-a,.421,-.531,H-.391,cream)
  post(360.4,7.69,74.38,3.88,H-.63,H-.07,cream)
  patch(360.4,7.69,74.392,3.901,'granite',H-.05)
  for(const x of [326.881,338.2,350.12,385.052,395.696])post(x,6.218,.647,.656,-.723,H-.455,cream)
  // Carry the corner over the pillar of the bookstore, clear of its glazing.
  post(365.618,8.833,.364,.347,4.281,H-.455,cream,milk,0,true)
  const way=overpass(s)
  bleachers(s)
  meadow(s)
  const {q}=s
  k.passage('Student quadrangle · across the stage',way.at(-1),
    q(347.618,-28.614,.12),q(347.618,-34.624,.12),q(347.618,-36.868))
  k.flush('University quadrangle · lawn, bridge, timber benches and stair treads')
  const panes=[]
  k.art.area('Student Centre lower arcade')
  studentShops(s,panes)
  const shop=sandwichRoom(s,panes)
  k.passage('Student quadrangle · west to Subway',q(319.237,-28.698,H),q(330.96,-25.234,H),
    q(329.721,-7.348,H),...way,
    q(347.618,-28.614,.12),q(347.618,-34.801,.12),q(347.618,-36.954),q(345.597,-36.954),...shop)
  entranceGlass(k,panes,'Student quadrangle · transparent shopfronts')
  k.art.area('University quadrangle')
}
