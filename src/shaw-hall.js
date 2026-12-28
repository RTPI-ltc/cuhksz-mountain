// The long sightline through the paired glass doors joins VR 158r and
// 157l. The end arches are visible from both rooms. Counter names and
// the distances between the two panorama centres are approximate.
import {pi,signs} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {lights,wall} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {room,partition,white,ink} from './community-rooms.js'
import {aircon,hotLine,queue,returnTrolley} from './food-hall.js'
import {mealTable,chair} from './hall-furniture.js'
import {column} from './spatial.js'
import {glassPair} from './passage-doors.js'
import {shawStair} from './shaw-stair.js'
import {sideHall} from './shaw-side.js'

const wood=0xd1ab78,peach=0xe1c596,ice=0xe1dfdb,brass=0xb49755
const tint=[0xabaeaf,0x888b91,0xf4f2ea,0xd96a37,0xd75424,0x8a949d,0xb2b7ba]
const high=3.871,L=-21.77,R=21.77,d=7.905,G=-4.37
function walls(s,p){
  const {post}=s
  wall(s,[R,-d],[R,d],.171,0,high,white)
  wall(s,[L,d],[R,d],.164,0,high,ice)
  wall(s,[L,-d],[L,-3.77],.204,0,high,ice)
  wall(s,[L,-.483],[L,d],.182,0,high,ice)
  lights(s,p,[L,-3.77],[L,-.483],4,.134,3.294,.071,frame,false)
  post(L,-2.125,.201,3.38,.007,.134,milk)
  post(L,-2.125,.209,3.38,3.273,high,ice)
  post((-6.916+L)/2,-d,-6.916-L,.197,.001,high,ice)
  lights(s,p,[-6.916,-d],[G,-d],3,.113,3.268,.084,ink,false)
  post(-5.643,-d,2.553,.194,.003,.124,white)
  post(-5.643,-d,2.553,.209,3.264,high,white)
  // Eight pairs of tall black sashes. The counter and its two rows
  // of dining tables follow these bays into the distance.
  const first=-3.632,right=18.832,w=(right-first)/8
  post((G+first)*.5,-d,first-G,.281,-.024,high,ice)
  for(let i=0;i<8;i++){
    const a=first+i*w,b=a+w,v=a+.796,V=b-.796,m=(v+V)/2
    for(const [x,X] of [[a,v],[V,b]]){
      post((x+X)/2,-d,X-x,.299,-.023,high,white)
      if(i%2)post((x+X)/2,-d+.151,X-x,.064,.053,3.375,0xe2ba84)
    }
    post(m,-d,V-v,.195,-.013,.496,peach)
    post(m,-d,V-v,.216,2.979,high,milk)
    lights(s,p,[v,-d],[V,-d],2,.487,2.997,.082,ink,false)
    for(const y of [1.137,2.605])post(m,-d+.05,V-v,.124,y,y+.069,frame)
    for(const j of signs){
      post(m+j*(V-v)*.469,-d+.069,.084,.066,.501,3.011,frame)
      post(m+j*(V-v)*.449,-d+.141,.123,.08,1.274,1.392,metal)
    }
    post(m,-d+.128,V-v,.057,2.596,2.637,metal)
    if(i%2===0){
      post(b,-d+.194,.235,.099,1.902,2.355,brass)
      post(b,-d+.259,.206,.055,2.013,2.288,0xfff8dd)
    }
  }
  post((right+R)*.5,-d,R-right,.173,.001,high,peach)
  s.panel([R,-d-.164],[G,-d-.164],-.109,.423,'zinc')
  s.panel([R,-d-.171],[G,-d-.171],3.174,high,'zinc')
}
function link(s,p){
  const {post,q,k}=s
  const A=-3.856,B=.011,w=(B-A-.136)/2,M=(A+B)/2,top=3.358
  const pair=i=>glassPair('Shaw dining · gallery '+i,87,{frame:metal,handle:[.562,1.743]})
  const m=A+w/2,n=B-w/2
  const f=partition(s,p,[G,-7.055],[G,3.197],top,
    [[m+7.055,w,'',pair('north')],[n+7.055,w,'',pair('south')]],false,2.357,frame)
  for(const z of [m,n])k.threshold(q(G,z,.013),s.angle+pi/2,w-.133)
  for(const [z,Z] of [[-7.055,A],[B,3.197]]){
    post(G,(z+Z)*.5,.097,Z-z,.979,1.045,0x847e6e)
    post(G,(z+Z)*.5,.099,Z-z,1.046,1.102,0xc3a595)
  }
  post(G,(-7.055-d)/2,.215,d-7.055,.007,top,white)
  post(G,(-7.055+3.197)/2,.237,10.264,top,high,white)
  post(G,5.542,.205,4.744,-.016,high,white)
  post((G-6.641)/2,3.197,G+6.641,.164,.008,3.664,white)
  post(G,M,.243,B-A+.177,2.378,top,0x4d3424)
  f.sign(A+7.042,B+7.073,2.413,3.319,'逸 帆 风 顺','',{bg:'#4e3525',fg:'#f5d485',serif:true},.137)
  for(const z of [A-.166,B+.166]){
    post(G-.108,z,.094,.104,2.39,top,brass)
    post(G-.178,z,.054,.052,2.538,3.187,0xcdac63)
  }
  // Black-legged timber tables visible beyond the glass. The gap
  // between them continues to the white stone tables of the main room.
  for(const x of [-3.067,-.853]){
    mealTable(s,x,-5.417,0x312c23,0xc4945b,pi/2,5)
    for(const z of [-6.273,-4.568])tissue(s,x,z)
  }
  post(-3.167,.355,2.315,.444,.011,.791,0xbf8746,wood)
  for(let i=0;i<3;i++)chair(s,-3.886+.678*i,-.164,pi,ink)
  post(-3.2,1.81,2.452,2.483,.003,3.346,white)
  for(let i=0;i<3;i++){
    const u=-3.731+.574*i
    post(u,-7.434,.086,.093,.01,.979,ink)
    post(u,-7.434,.477,.431,.909,.975,wood)
  }
  // Handrail and short counter against the glazed end of the bridge.
  post(-3.124,-7.605,2.394,.369,.982,1.041,ink)
}
function tissue(s,x,z){
  s.post(x,z,.147,.198,.776,.884,0xf6ce7d,white)
  s.post(x,z,.022,.116,.884,.933,white)
}
function tables(s){
  const {post}=s
  for(let i=0;i<7;i++){
    const x=1.034+i*2.207
    const seats=Array.from({length:7},(_,n)=>tint[(n+i*3)%7])
    // Chairs in the two rows bordering the central aisle begin a
    // little further back than the first two table tops.
    const shift=i===2?.164:i===1?.024:0
    mealTable(s,x,-.716+shift,seats,0xfffbf0,pi/2,6)
    mealTable(s,x,-5.538,seats,0xfffbf0,pi/2,5)
    for(const z of [.885,-1.455,-3.997,-6.276])tissue(s,x,z)
    for(let j=0;j<6;j++){
      const u=x+(j%2?.37:-.37),v=-2.348+j*.662
      post(u,v,.083,.133,.777,.787,0x55416c)
      post(u,v,.039,.083,.788,.791,0xd9ddcf)
    }
  }
  for(const [x,z] of [[1.983,-7.534],[7.613,-7.534],[16.754,-5.328],[16.754,.874]]){
    post(x,z,.642,.65,-.074,3.594,peach)
    post(x,z,.962,.992,.009,2.367,0xc28f54)
    post(x,z,1.031,1.078,2.364,3.442,0xe8c794)
    for(let j=0;j<2;j++)post(x,z,1.044,1.091,2.377+j*.965,2.418+j*.965,0xffecc2)
    for(let i=0;i<9;i++)post(x,z,.981,1.006,.2+i*.227,.213+i*.227,0xb98557)
  }
  // Window bar, wall lamps and dark television.
  const width=19.964/5
  for(let i=0;i<5;i++){
    const x=-1.791+(i+.5)*width
    post(x,-7.519,width-.063,.479,.978,1.031,0xe2dacb)
    for(const m of signs)post(x+m*width*.391,-7.522,.062,.257,.016,.994,ink)
  }
  post(10.419,-7.594,1.129,.293,1.951,2.723,frame)
  post(10.419,-7.433,1.084,.077,1.997,2.675,0x222127)
  for(let i=0;i<7;i++)s.patch(-.851+i*2.431,2.821,.834,.216,0xd9d6cc,.012)
}

function mainCeiling(s){
  const {post}=s
  // Broad panels over the tables. Adjacent to these the lit slot is a
  // continuous run across the room, between the tables and the queue.
  post(7.16,0,23.02,15.766,3.544,3.893,white,0xf0f4f6,0,true)
  post(19.49,0,4.533,15.754,3.461,3.707,white,white,0,true)
  for(const [x,X,z,Z] of [[G,18.864,-6.022,.486],[G,18.864,1.035,7.895],[G,18.864,-7.895,-6.564]]){
    post((x+X)/2,(z+Z)/2,X-x,Z-z,3.302,3.554,0xeaf0f4,0xeaf0f4,0,true)
  }
  for(const z of [.746,-6.288]){
    post(7.221,z,23.2,.424,3.465,3.574,0xffedaa,white,0,true)
    for(let i=0;i<6;i++)s.diffuser(-2.453+i*3.862,z,3.451,3.831,.351,3.73,2.078,.91)
  }
  // Low-power concealed lighting along the yellow-door return.
  post(-.369,4.396,3.297,6.746,3.172,3.324,0xedeae4,0xf0ece4,0,true)
  for(const z of [1.018,7.739])post(-.331,z,3.383,.13,3.154,3.208,0xffebb2,0xffebbd,0,true)
  for(const z of [2.32,4.14,6.709])s.diffuser(-1.845,z,3.118,.131,1.685,2.717,1.779,.63)
  for(let i=0;i<6;i++){
    const x=-2.627+3.224*i
    for(const z of [-1.089,-4.743]){
      post(x,z,1.498,2.069,3.261,3.318,0xfffef6,white,0,true)
      s.diffuser(x,z,3.246,1.489,2.056,4.679,3.159,1.186)
    }
    for(const z of [1.95,4.492])if(i%2===0||z>4)aircon(s,x+.211,z,3.287)
    if(i%2===0)aircon(s,x+.213,-3.038,3.281)
    for(const z of [-6.994,-2.822,1.601,2.697,4.259]){
      const u=x+1.371
      column(s,u,z,.081,3.274,3.327,0xffffec,8)
      s.diffuser(u,z,3.258,.142,.145,3.007,2.417,.77)
    }
  }
}
function hanging(s,x,z,text){
  const {post}=s
  for(const j of signs)post(x+j*.292,z,.024,.029,2.39,3.343,ink)
  post(x,z,.845,.164,2.281,2.728,0x765942)
  for(const j of [-1])s.sign([x-.39*j,z+.111*j],[x+.39*j,z+.111*j],2.309,2.707,
    text,'',{bg:'#fffaf2',fg:'#914728'})
  s.diffuser(x,z,2.273,.769,.142,2.179,1.795,.681)
}
function backOfQueue(s){
  const {post,q,k}=s
  // Yellow swing doors, the return cart, two dark rubber mats, trays,
  // grille, posters and the projecting disinfection station.
  const f=edge(s,[-2.043,d],[-2.043,.518])
  const m=4.678
  f.bar(0,f.w,.002,3.329,0xf6f3e9,.186,-.16)
  f.bar(.003,f.w,.01,.213,0x615649,.055,.023)
  f.bar(.236,6.969,3.044,3.318,ink,.044,.023)
  f.panel(.265,6.92,3.059,3.313,'louver',.074,0x555353)
  for(const j of signs){
    const u=m+j*.327
    f.bar(u-.314,u+.314,.015,2.227,0xdcc281,.135,.039)
    f.bar(u-.079,u+.076,1.684,1.861,0x155687,.023,.18)
    f.bar(m+j*.103-.019,m+j*.103+.019,.78,1.381,ink,.086,.213)
  }
  f.sign(m-.18,m+.18,2.286,2.397,'员工通道','',{bg:'#3c5686'},.087)
  for(const [u,label] of [[6.089,'文明用餐'],[3.15,'禁止吸烟'],[.472,'光盘行动']]){
    f.bar(u-.233,u+.233,1.154,1.962,white,.065,.037)
    f.sign(u-.217,u+.217,1.197,1.876,label,'',{fg:'#942c29',bg:'#fff2cf',vertical:true},.114)
  }
  for(let j=0;j<3;j++)f.bar(1.877+j*1.733,1.913+j*1.733,3.039,3.337,metal,.032,.074)
  s.patch(-1.231,3.206,1.261,1.586,0x3c3631,.014)
  s.patch(-1.094,6.091,1.681,1.538,0x373231,.016)
  s.patch(-.977,1.609,1.11,.351,0xe8e2dc,.018)
  const x=-1.13,z=6.218
  post(x,z,.723,2.36,.827,.899,metal,0xb7b2a3)
  for(const i of signs)for(const j of signs)post(x+i*.296,z+j*1.126,.052,.053,.018,.827,frame)
  for(let i=0;i<3;i++){
    post(x-.222,z-.791+i*.579,.082,.534,.933,1.411,0x46352d)
    for(let j=0;j<3;j++)post(x,z+i*.579-.791,.348,.524,.895+j*.032,.939+j*.032,0x786151)
  }
  returnTrolley(s,.168,5.625,pi/2)
  hanging(s,1.45,4.581,'收银台')
  post(3.249,6.929,1.512,1.869,.008,3.481,peach)
  post(1.664,7.419,1.68,.87,.009,3.377,0xd3bb89)
  post(1.69,6.929,1.289,.153,.021,2.398,0x8c795c)
  post(1.667,6.849,.039,.067,.043,2.39,ink)
  post(2.48,6.391,.387,1.819,.009,3.483,peach)
  const c=edge(s,[4.11,5.844],[2.767,5.844])
  c.bar(.014,1.351,.017,2.588,ink,.136,-.128)
  c.panel(.09,1.193,.166,2.39,'glass',.034,0xb2ad97)
  c.bar(.597,.671,.111,2.461,metal,.067,.056)
  c.bar(.232,1.042,.046,1.017,white,.865,.096)
  for(const y of [.041,.612,.973])c.bar(.216,1.057,y,y+.044,brass,.894,.087)
  c.bar(.236,.946,1.008,1.374,metal,.566,.153)
  c.bar(.312,.849,1.092,1.368,ink,.243,.639)
  c.sign(.322,.838,1.111,1.347,'消毒中','',{bg:'#213447',fg:'#d8773d'},.891)
  c.bar(.702,.717,.063,.959,brass,.021,.963)
  c.bar(.656,.743,.704,.796,0xa12b19,.024,.991)
  c.bar(.108,.216,1.143,1.843,metal,.232,.263)
  for(let j=0;j<5;j++)column(c.l,.911,.656,.087,1.024+j*.021,1.047+j*.021,white,8,.105)
  c.bar(.126,.916,1.642,1.716,metal,.027,.065)
  // The payment point is perpendicular to the long queue. The table
  // and the kitchen trolley leave a walkable space between the two mats.
  returnTrolley(s,1.864,5.369,pi/2)
  for(const v of [5.031,5.726])post(1.621,v,.069,.037,.163,1.006,0x728eba)
  hanging(s,3.363,4.648,'消毒餐具')
  k.passage('Shaw B · kitchen queue',q(-7.752,.283,.013),q(-7.749,-.955,.01),q(G,-.955,.01),
    q(-.369,-.955,.012),q(-.345,2.18,.012),q(4.387,2.469,.017),q(14.911,2.437,.018))
  k.passage('Shaw B · end counters',q(14.911,2.437,.018),q(15.745,2.338,.018),
    q(15.746,-.239,.014),q(18.144,-.238,.01))
}
function canteen(s,p){
  const {post}=s
  const u=4.047,w=3.743
  for(let i=0;i<4;i++){
    const x=u+(i+.5)*w
    hotLine(s,x,5.151,pi,i===1?'原味食坊':'',w+.003,3.328,'wood',p)
    const monitor=x-(i===1?1.49:i===0?1.218:1.169)
    post(monitor,4.839,i===1?.604:.979,.124,2.027,2.589,ink)
    post(monitor,4.766,i===1?.558:.914,.036,2.034,2.542,0x17161a)
  }
  // The straight service counter is on the right as one looks along
  // the queue. Each arched opening is on the distant perpendicular wall.
  for(const j of [-1,0,1])hotLine(s,19.343,-.213+j*3.027,pi/2,
    ['八珍烧卤','炙味','三秦面坊'][j+1],3.029,3.337,'round',p)
  post(19.183,-6.303,.282,3.12,.002,3.376,peach)
  post(19.181,6.156,.319,3.735,.002,3.485,white)
  post(19.022,5.052,.131,1.26,.001,2.18,0xa27d5c)
  post(18.926,5.051,.089,.033,.002,2.185,ink)
  for(const z of [-4.757,-1.728,1.297,4.324])queue(s,[[18.732,z],[17.621,z]])
  queue(s,[[4.645,3.797],[5.553,3.819],...Array.from({length:9},(_,i)=>[6.393+i*1.341,3.768])],0xa28655)
  backOfQueue(s)
}
export function shawHall(s,flight){
  const p=[],g=room(s,0,0,0,4.528),{k}=g
  k.art.area('Shaw B · Dining',.62)
  shawStair(s,g,p,flight)
  walls(g,p)
  link(g,p)
  mainCeiling(g)
  tables(g)
  canteen(g,p)
  sideHall(g,p)
  k.flush('Shaw B · 2F dining and counter area')
  entranceGlass(k,p,'Shaw B · dining room glass')
  k.art.area('Shaw College')
}
