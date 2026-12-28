// The wing turns 29.82 degrees past B. The outline and the five numbered
// rooms use the same podium coordinates as B219. The circulation is inferred.
import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {room} from './community-rooms.js'
import {piercedPlan} from './slab.js'
import {stair} from './teaching.js'
import {glassPair} from './passage-doors.js'
import {pot} from './sports-fixtures.js'
import {panelLight,ivory,ink} from './muse-common.js'
import {tilePiano,studyD} from './muse-practice.js'
import {lounge} from './muse-play.js'
import {studios} from './muse-dance.js'
import {galleriesC} from './muse-link.js'

const level=4.632,low=.19,mid=(level+low)/2,jade=0x506449,putty=0xb3b3aa
const pod=s=>room(s,8.414,-60.711,.5205)
const rooms=[
  [0,'研讨室 D','t',-17.053,25.965,pi/2,-3.106,2.989,-2.338,1.126,-2.541,1.065,2.846], // 229
  [207,'钢琴房','t',-15.581,19.502,pi/2,-1.734,1.539,-1.587,1.866,-0.842,1.088,2.847], // 230
  [208,'钢琴房','t',-15.322,16.161,pi/2,-1.543,1.459,-1.438,2.125,0.883,1.08,2.895], // 231
  [211,'游戏室','t',-23.596,18.686,pi,-3.568,3.235,-4.811,2.089,-0.329,1.094,2.866], // 232
  [209,'舞蹈室 A','t',-23.642,8.857,0,-3.055,3.627,-3.863,6.444,4.567,1.059,2.854], // 233
  [210,'舞蹈室 B','t',-16.629,7.882,pi/2,-2.617,4.392,-2.583,2.939,2.126,1.079,2.999], // 234
]
function classes(t){
  const {k}=t
  for(const [n,name,,x,z,yaw,L,R,F,B,m,w,H] of rooms){
    const id=n?'C'+n:'研讨室D'
    const site=room(t,x,z,yaw)
    const build=({207:tilePiano,208:tilePiano,209:studios,210:studios,211:lounge,0:studyD})[n]
    k.art.area('Muse '+id,n===0?.036:n===211?.881:n===210?.362:n===209?.39:.735)
    build(site,{L,R,F,B,m,w,H,id,name})
    k.flush('Muse '+id+' · ceiling and details')
  }
}
const x=-28.697,start=15.194,end=18.998,back=20.479,top=24.283
function flights(f){
  const {k,post,q}=f
  const w=1.62
  // The break between flights is a full step-free intermediate landing.
  stair(f,x,start,low,mid-low,end-start,w,pi/2)
  stair(f,x,back,mid,level-mid,top-back,w,pi/2)
  post(x,(end+back)/2,1.748,back-end+.016,mid-.22,mid,ivory,ivory,0,true)
  for(const j of signs){
    const u=x+j*w/2
    post(u,(end+back)/2,.116,back-end+.013,mid-.218,mid+1.019,putty)
    post(u,(end+back)/2,.157,back-end+.017,mid+1.017,mid+1.117,metal)
    post(x+j*.989,19.731,.135,9.198,low-.014,level+.206,ivory)
    post(x+j*.989,19.731,.087,9.198,level+1.056,level+1.116,metal)
    for(let i=0;i<56;i++)post(x+j*.989,15.245+i*.162,.023,.023,level+.201,level+1.07,ink)
  }
  post(x,15.127,2.088,.123,level-.136,8.386,ivory)
  const head=edge(f,[x-.928,15.214],[x+.928,15.214])
  head.sign(.142,1.719,5.089,5.583,'思廷書院 C 棟','MUSE COLLEGE',{bg:'#375147',fg:'#f8f0de',serif:true},.032)
  const landing=edge(f,[x-.918,24.201],[x-.918,15.194])
  landing.sign(4.124,5.064,mid+1.346,mid+2.212,'2F','',{bg:'#4c624c',fg:'#f5f0df'},.028)
  for(const z of [16.217,20.947,23.768])panelLight(f,x,z,8.298,.53,.755)
  const p=(v,h)=>q(x,v,h)
  k.passage('Muse C · side stair',p(14.482,low+.014),p(start+.027,low+(mid-low)/13),p(end-.027,mid),
    p(back-.027,mid),p(back+.029,mid+(level-mid)/13),p(top-.024,level),p(25.379,level+.013))
  k.flush('Muse C · railings, two flights and intermediate landing')
}
function lobby(f){
  const {post,k,q}=f
  const e=edge(f,[-22.748,2.767],[-25.204,2.767])
  e.bar(0,e.w,2.829,4.352,0x50594a,.174,-.09)
  e.sign(.154,2.317,3.152,3.844,'思廷書院 C 棟','MUSE COLLEGE  ·  BLOCK C',{fg:'#f6ecca',serif:true},.116)
  glassPair('Muse C foyer',89,{warning:true,frame:ink})(e.l,1.228,2.401,2.856)
  k.threshold(q(-23.976,2.767,.016),e.l.angle,2.309)
  for(const u of [-22.748,-25.204])post(u,2.712,.109,.208,.014,4.232,0x414a42)
  f.post(-25.178,11.353,9.932,17.129,-.217,low,putty)
  f.patch(-25.144,11.379,9.931,17.155,'lunaTile',low+.012)
  for(const [u,v,w,d] of [[-20.848,11.394,1.822,17.398],[-28.903,7.773,.244,10.053],
    [-29.733,13.931,.161,2.786],[-29.315,12.755,.928,.188],[-23.248,16.386,8.966,.163],
    [-23.017,18.591,8.398,4.32]]){
    post(u,v,w,d,low-.032,4.258,0xbabdac)
  }
  post(-29.089,9.04,1.439,12.41,4.269,4.572,putty,ivory,0,true)
  post(-26.797,8.399,.845,3.67,.213,1.262,0xb8865d)
  post(-26.792,8.392,.99,3.818,1.252,1.341,ivory)
  post(-26.784,8.567,.076,.607,1.423,1.821,ink)
  post(-26.802,8.571,.053,.089,1.328,1.524,metal)
  const rear=edge(f,[-27.691,16.288],[-19.018,16.288])
  // Lettering faces the doors. A separate direction panel leads round the corner.
  const sign=edge(f,[-18.967,16.266],[-27.694,16.266])
  sign.bar(.219,8.644,.19,4.175,jade,.073,-.059)
  sign.sign(3.731,6.217,1.764,2.546,'思廷書院','MUSE COLLEGE',{fg:'#edce8f',serif:true},.074)
  sign.sign(6.891,8.362,1.377,1.831,'←　2F','C207 – C211',{bg:'#253f37'},.059)
  rear.bar(.064,8.516,4.123,4.291,putty,.071,-.13)
  for(const u of [-27.659,-24.173,-22.547])for(const v of [4.348,7.244,10.431,13.822])
    panelLight(f,u,v,4.231,.627,.629)
  pot(room(f,-22.437,4.212,0,low),0,0,1.296)
  const p=(u,v)=>q(u,v,low+.015)
  k.passage('Muse C · north doors',p(-23.976,-3.458),p(-23.976,1.449),p(-23.976,2.767),p(-23.976,5.488),
    p(-23.976,14.166),p(x,14.166),p(x,14.482))
  k.flush('Muse C · north foyer and directory')
}
export function museC(s,outline){
  const {k}=s,f=pod(s),b=room(s,0,0,0,level),t=pod(b)
  k.art.area('Muse C',.68)
  const hole=[[x-.931,start-.018],[x+.957,start-.018],[x+.957,top+.008],[x-.931,top+.008]]
  // Coordinate conversion via the two room frames avoids a second
  // independent stair outline on the orthogonal west wing.
  const points=outline.map(pt=>f.uv(s.p(...pt)))
  piercedPlan(f,points,[hole],level+.007,'terrazzo',.321,0xc7c8c3,0xe9e5dc,'zinc')
  // Below the first residential storey the far wing still backs onto
  // the deep double-height loggias. Leave the northern arm hollow.
  t.base([points[0],points[1],points[2],[-14.036,30.183],[-19.241,28.581],[-30.586,27.48],points[5]],-.03,3.824,0xcdc9bf)
  k.flush('Muse C · second floor plate and stair opening')
  lobby(f)
  flights(f)
  classes(t)
  passages(t)
  k.art.area('Muse C2',.669)
  galleriesC(t)
  k.art.area('Muse')
}

function passages(t){
  const {k}=t
  const p=(u,v)=>t.q(u,v,.018),P=p(-19.128,25.379),turn=p(-19.128,21.863)
  k.passage('Muse C · gallery',p(x,25.379),p(-23.457,25.379),P)
  const inRoom={
    0:[[-2.541,.552],[-2.223,.518],[-.174,.511],[.012,.486],[0,0]],
    207:[[-.841,1.208],[-.443,.853],[-.232,.641],[-.181,.341],[0,0]],
    208:[[.883,1.363],[.549,1.027],[.214,.733],[.067,.365],[0,0]],
    209:[[3.204,4.566],[2.187,4.576],[.385,4.569],[.053,3.073],[0,0]],
    210:[[3.941,2.126],[3.817,1.565],[3.044,1.313],[2.544,.865],[0,0]],
    211:[[-2.744,-.329],[-1.804,-.14],[0,0]]
  }
  for(const [n,,,u,v,yaw,L,R,F,B,m] of rooms){
    const s=room(t,u,v,yaw)
    const a=(x,z)=>s.q(x,z,.018)
    const via={
      0:[P,p(-19.123,24.158),p(-19.09,23.424),a(m,B)],
      207:[P,turn,p(-19.001,18.66),a(m,B)],
      208:[P,turn,p(-18.956,17.044),a(m,B)],
      209:[P,turn,p(-18.978,17.332),p(-18.891,13.424),a(R,m)],
      210:[P,turn,p(-18.978,17.332),p(-18.755,13.388),a(R,m)],
      211:[P,turn,p(-18.976,19.015),a(L,m)]
    }
    k.passage('Muse C · room '+n,...via[n],...inRoom[n].map(([x,z])=>a(x,z)))
    if(n===209)k.passage('Muse C · studio deck',a(0,0),a(-1.318,-1.73),a(-1.436,-3.176),
      a(-1.436,F),p(-25.078,3.697),p(-24.014,2.97),p(-18.613,2.965),p(-16.126,2.761),p(-14.786,3.494))
  }
  k.passage('Muse C · B219 connection',p(-9.027,11.651),p(-10.383,12.928),
    p(-13.393,12.996),p(-14.968,13.006),p(-18.755,13.388))
  k.passage('Muse C · planter gallery',turn,p(-16.819,22.151),p(-14.32,22.16),p(-12.22,22.16),
    p(-11.868,22.939),p(-11.923,26.581))
}
