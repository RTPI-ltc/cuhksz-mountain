// Shaw B, 2F. Public views 157 and 158 show the grey and orange
// dining seats, cream and brass service line, tiled return and side café.
// The relative lengths of the two rooms and order of counters are estimates.
import {pi,signs,rectCorners,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {lights,wall,pot,analogClock} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {room,partition,ceiling,white,ink} from './community-rooms.js'
import {aircon,hotLine,queue,returnTrolley} from './food-hall.js'
import {mealTable,leafyDivider,chair} from './hall-furniture.js'
import {column} from './spatial.js'
import {piercedPlan} from './slab.js'

const wood=0xd1ab78,peach=0xe1c596,ice=0xe1dfdb,steel=0x828486
const tint=[0xabaeaf,0x888b91,0xf4f2ea,0xd96a37,0xd75424,0x8a949d,0xb2b7ba]
const high=3.871,L=-21.77,R=21.77,d=7.905
function walls(s,p){
  const {k,post,q}=s
  wall(s,[L,-d],[R,-d],.143,0,high,ice)
  wall(s,[R,-d],[R,d],.171,0,high,white)
  wall(s,[L,-d],[L,.091],.17,0,high,ice)
  lights(s,p,[L,.08],[L,d],6,.364,3.292,.071,frame,false)
  post(L,d/2,d*.024,d,.014,.364,milk)
  post(L,d/2,d*.024,d,3.272,high,ice)
  // Plane of the stair landing is 0.19 m outside the tower.
  const u=-11.565
  for(const [x,X] of [[L,u-2.414],[u+2.415,R]]){
    const n=Math.round((X-x)/4.164),w=(X-x)/n
    for(let i=0;i<n;i++){
      const a=x+i*w,b=a+w
      const v=a+.384,V=b-.369
      post((a+v)/2,d,v-a,.38,-.033,high,wood)
      post((b+V)/2,d,b-V,.38,-.033,high,wood)
      post((v+V)*.5,d,V-v,.22,-.013,.463,peach)
      post((v+V)*.5,d,V-v,.229,3.282,high,milk)
      lights(s,p,[v,d],[V,d],3,.457,3.275,.071,frame,false)
      for(const m of signs){
        post((v+V)*.5+m*(V-v)*.447,d-.089,.084,.062,.516,3.296,frame)
        post((v+V)*.5+m*(V-v)*.439,d-.241,.203,.161,1.17,1.328,metal)
      }
      post((v+V)*.5,d,V-v,.136,2.53,2.589,ink)
      if(i%2)post(b-.044,d-.203,.874,.537,2.16,2.754,0x74564a)
    }
    s.panel([x,d+.234],[X,d+.234],-.114,.436,'zinc')
    s.panel([x,d+.227],[X,d+.227],3.262,high,'zinc')
  }
  partition(s,p,[u-2.43,d],[u+2.43,d],3.346,[[2.43,2.111,'逸帆风顺   ·   2F']],false,2.577)
  post(u,d,4.987,.173,3.323,high,white)
  post(u,d+.108,4.97,.676,-.166,.008,peach)
  k.threshold(q(u,d+.141,.022),s.angle,1.852)
  s.patch(u,6.883,3.821,1.536,'carpet',.021,0x929aa0)
}
function tables(s){
  const {post}=s
  // Leave a continuous aisle between the seating lines and the queue.
  for(let i=0;i<8;i++){
    const x=-3.987+i*2.972
    if(i===0||i===4)continue
    for(let j=0;j<3;j++)mealTable(s,x,.142+j*2.648,
      Array.from({length:7},(_,n)=>tint[(n+i+j*5)%7]),white,pi/2,3)
  }
  for(const [x,z] of [[-4.358,1.726],[6.285,2.652],[12.216,2.652]]){
    post(x,z,.483,.469,-.083,3.552,peach)
    post(x,z,.677,.677,.107,2.76,0xb98557)
    post(x,z,.841,.843,2.761,3.388,0xe8c794)
    post(x,z,.855,.855,2.765,2.832,0xffecc2)
    for(let i=0;i<6;i++)post(x,z,.684,.684,.357+i*.376,.375+i*.376,0xbd976e)
  }
  // White pendant shades over the perimeter row, return vents and
  // dark televisions between the window bays.
  for(let i=1;i<8;i++){
    const x=-3.987+i*2.972
    if(i===4)continue
    column(s,x,5.563,.012,2.078,3.467,metal,5)
    column(s,x,5.563,.201,1.966,2.089,0xfff5d2,10,.116)
    column(s,x,5.563,.166,1.944,1.972,white,10)
    for(let j=0;j<2;j++)post(x+.016,5.561+j*.61,.284,.459,.779,.787,0x9a9d9e)
  }
  for(const x of [-4.697,8.541,17.361]){
    post(x,7.617,1.197,.272,1.946,2.728,frame)
    post(x,7.454,1.144,.067,1.98,2.689,0x202127)
  }
  for(const x of [-2.52,2.25,7.403,12.84,17.68])s.patch(x,-2.171,.394,1.382,0xe2ded3,.017)
}
function canteen(s,p){
  const {q,k,post}=s
  for(const i of signs)post(7.087,i*4.318+1.314,26.173,.367,3.264,3.687,0xfde9ac,white,0,true)
  post(7.087,1.314,26.182,8.441,3.262,3.622,0xe8e4df,white,0,true)
  for(let i=0;i<5;i++){
    const x=-3.524+5.317*i
    for(const z of [-.678,3.623]){
      post(x,z,3.317,2.061,3.217,3.304,0xfffef6,white,0,true)
      s.diffuser(x,z,3.207,3.211,1.985,5.334,3.032,1.061)
    }
    for(const z of [6.687,-3.829])aircon(s,x+1.223,z,3.469)
    for(const z of [6.103,-4.977]){
      post(x,z,.16,.167,3.396,3.459,white,white,0,true)
      s.diffuser(x,z,3.393,.141,.147,3.543,2.482,.72)
    }
  }
  // In 157f the windows are on the left looking down the queue.
  // Three arched counters face back towards the long dining room,
  // perpendicular to the glazed straight run on the right.
  for(let i=0;i<6;i++)hotLine(s,-4.12+i*4.123,-5.134,0,
    i===4?'原味食坊':'',4.124,3.396,'wood',p)
  post(6.192,-7.529,24.811,.376,.009,3.461,peach)
  for(const j of [-1,0,1])hotLine(s,-6.24,3.237-j*3.031,-pi/2,
    ['八珍烧卤','炙味','三秦面坊'][j+1],3.032,3.349,'round',p)
  post(-7.336,-1.31,2.491,.102,0,3.487,peach)
  for(const z of [-.669,1.726,4.793,7.207])queue(s,[[-5.314,z],[-3.08,z]])
  queue(s,Array.from({length:10},(_,i)=>[-5.816+i*2.621,-3.487]))
  for(const x of [-3.621,1.27,5.48,9.546,17.816]){
    post(x,-4.825,.974,.117,2.098,2.628,ink)
    post(x,-4.754,.917,.035,2.143,2.591,0x201d20)
  }
  // Staff doors, disinfected crockery counter and hanging light boxes.
  const ret=edge(s,[21.636,7.727],[21.636,-6.827])
  ret.bar(.081,5.495,.01,3.423,white,.199,-.023)
  ret.bar(5.495,6.857,.016,2.592,wood,.227)
  ret.bar(5.495,6.857,2.594,3.455,white,.227)
  ret.bar(6.857,12.686,.01,3.466,milk,.222)
  ret.bar(6.133,6.156,.021,2.528,ink,.035,.229)
  ret.panel(2.078,8.916,2.894,3.218,'louver',.232,0x535255)
  ret.sign(5.634,6.719,1.65,1.902,'员工通道','',{bg:'#775d39'},.268)
  for(const [u,label] of [[8.467,'餐盘回收处'],[11.834,'消毒餐具']]){
    for(const side of signs)ret.l.post(u+side*.504,1.391,.033,.041,2.765,3.472,ink)
    ret.bar(u-.674,u+.674,2.379,2.793,0x775a42,.364,1.242)
    ret.sign(u-.644,u+.644,2.414,2.748,label,'',{fg:'#884125',bg:'#fff4cd'},1.619)
    ret.bar(u-.706,u+.706,.016,.937,peach,.928,.249)
    ret.bar(u-.733,u+.733,.927,.993,metal,1.01,.22)
    for(let i=0;i<3;i++)for(let j=0;j<5;j++)
      column(ret.l,u+(i-1)*.379,.849,.159,.989+.032*j,1.03+.032*j,white,9,.177)
  }
  returnTrolley(s,19.871,1.039,pi/2)
  analogClock(ret,3.843,2.272)
  k.passage('Shaw B · kitchen queue',q(-11.575,9.174,0),q(-11.575,4.713,0),
    q(-9.153,2.384,.013),q(-9.153,-2.112,.023),q(7.933,-2.112,.01),q(7.936,6.921,.019))
  k.passage('Shaw B · end counters',q(17.591,-1.931,.014),q(-2.322,-1.931,.023),
    q(-2.322,3.243,.015),q(-5.499,3.243,.015))
}
function side(s,p){
  const {k,post,q}=s
  ceiling(s,-14.13,-.026,15.064,15.649,3.498,white,3.84)
  for(let i=0;i<3;i++)aircon(s,-18.067+i*4.236,-.622,3.436)
  // Blue soffit over the small round tables (VR 158).
  post(-16.94,7.434,5.876,.231,.006,3.347,0xd4a735)
  post(-16.97,5.694,6.24,3.793,2.993,3.362,0x474d6b,ice,0,true)
  post(-16.961,3.797,6.366,.185,2.746,3.393,0x273778)
  for(let j=0;j<2;j++){
    const x=-18.541+3.03*j,z=5.217
    column(s,x,z,.102,.01,.778,ink,8)
    s.base(arc(x,z,.741,.741,0,2*pi,18),.728,.809,wood,white,true)
    for(let i=0;i<4;i++){
      const a=i*pi*.5+.54
      chair(s,x-1.008*Math.sin(a),z+1.008*Math.cos(a),a,0x545633,true)
    }
  }
  for(let i=0;i<3;i++)hotLine(s,-18.831+4.524*i,-5.097,0,['早餐','现包水饺','轻食'][i],4.525,3.411,'tile',p,null,i===1?5:0)
  post(-14.232,-7.567,13.801,.344,.01,3.517,milk)
  for(const x of [-11.795,-15.686])leafyDivider(s,x,.971,2.684,.557)
  queue(s,[[-17.654,-3.279],[-18.821,-3.279],[-18.821,-1.857],[-16.776,-1.857]])
  pot(s,-8.036,-4.451,1.225)
  returnTrolley(s,-20.496,-.916)
  k.passage('Shaw B · side counter',q(-9.294,2.469,.026),q(-15.536,2.514,.018),
    q(-18.841,2.536,.021),q(-18.84,-.544,.014),q(-15.661,-.547,.017),q(-15.653,-4.214,.011))
}
export function shawHall(s){
  const p=[],g=room(s,0,0,0,4.528),{k}=g
  k.art.area('Shaw B · Dining',.62)
  piercedPlan(g,rectCorners(0,0,R*2,d*2),[],0,'ash',.258,metal,0xf5f7fa)
  g.post(7.63,0,28.28,d*2,3.459,3.904,white,white,0,true)
  walls(g,p)
  tables(g)
  canteen(g,p)
  side(g,p)
  k.flush('Shaw B · 2F dining and counter area')
  entranceGlass(k,p,'Shaw B · dining room glass')
  k.art.area('Shaw College')
}
