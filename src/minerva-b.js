// The college describes a through connection between the three blocks.
// Set the two mitres from the built axes. The concourse, office outline,
// private returns and social bays are estimates, not surveyed corridors.
import {pi,signs} from './site.js'
import {frame,milk,metal,edge,volume} from './envelope.js'
import {room,white} from './community-rooms.js'
import {piercedPlan} from './slab.js'
import {turnstiles} from './duan-desk.js'
import {lounge,screen,pad} from './library-fixtures.js'
import {column,downlight} from './spatial.js'
import {chair} from './hall-furniture.js'
import {pot} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {minervaDesk} from './minerva-lobby.js'
import {datum,slab,liner,lightGrid,finishWall,glassWall,roundTable,graphite,ochre,counterTable} from './north-rooms.js'
import {height as H,displayCase} from './minerva-fit.js'

const x=-17.372,X=-7.529,d=-7.846,entry=-11.418,n=-.861,z=1.696,m=.416
// Between the two closely spaced piers in VR 190. Keep the covered
// passage open all the way through to the lawn.
const a=-19.208,b=-17.453,cedar=0xd49357
const amber=0xef9730,plum=0x6c3968
function main(s,glass,couplets){
  const {k,q,post}=s
  slab(s,x,X,d-.233,n,'polished')
  liner(s,x,X,d,n,H)
  lightGrid(s,x,X,d,n,H,4,3)
  const street=[]
  const e=glassWall(s,street,[X,d],[x,d],H,[[X-entry,1.882,'']],{height:2.417,outdoor:true})
  const panes=entranceGlass(k,street,'Minerva · south frontage')
  panes.material.userData.exteriorTint=.967
  // The purple scrolls flank the left-hand opening. The red lettering
  // continues across the fixed leaves on the right.
  couplets(e,2.718,5.052,.309,.148,2.271,.132)
  e.sign(5.596,8.021,1.49,1.913,'KINDNESS','',{fg:'#d24b40'},.084)
  e.sign(6.661,9.093,.933,1.327,'INCLUSION','',{fg:'#cf5545'},.084)
  e.bar(.017,e.w-.012,2.917,3.021,0x272930,.124,-.065)
  for(const [u,v] of [[.026,2.843],[4.939,e.w-.012]]){
    e.bar(u,v,.014,.281,0x817f95,.034,-.018)
    e.bar(u,v,.269,.477,0x9696a9,.028,-.012)
  }
  finishWall(s,[x,n],[x,d],H,white)
  finishWall(s,[X,d],[X,n],H,white)
  finishWall(s,[x,n],[-12.527,n],H,ochre)
  finishWall(s,[-9.142,n],[X,n],H,ochre)
  minervaDesk(s,x+.128,-1.194,-pi*.5,H)
  lounge(s,-8.238,-4.826,2.931,-pi/2,0xab9eb2)
  roundTable(s,-8.766,-2.821,.432,.617)
  pot(s,-8.289,-7.163,1.051)
  turnstiles(s,entry,-1.512,0,2)
  s.patch(entry,-6.998,2.235,1.757,'carpet',.017)
  k.passage('Minerva · South Wing entrance and card gate',q(entry,-13.928,-.037),
    q(entry,-8.719,.014),q(entry,d),q(entry,-4.558),q(entry,-1.464),q(entry,m))
  k.passage('Minerva · South Wing front desk',q(entry,-4.558),q(-14.438,-5.477))
  k.flush('Minerva · southern welcome desk and yellow wall')
}
function arch(s,glass){
  const {k,q}=s
  for(const [t,v,u] of [[a,-6.846,n],[a,z,6.784],[b,n,-6.814],[b,6.776,z]]){
    const e=finishWall(s,[t,v],[t,u],H,0x5a5658)
    e.panel(.006,e.w-.007,-.062,H+.222,'basalt',.018)
  }
  for(const dir of signs){
    const Z=dir===1?z:n,T=dir===1?7.916:-8.941
    const lo=Math.min(Z,T),hi=Math.max(Z,T)
    slab(s,a,b,lo,hi,'northPavers')
    liner(s,a,b,lo,hi,H)
    lightGrid(s,a,b,lo,hi,H,2,3,'panel')
  }
  // Both pairs fold against the outer corridors, clear of the narrow
  // through path between them.
  for(const t of [a,b])glassWall(s,glass,[t,t===a?z:n],[t,t===a?n:z],H,[[(z-n)*.5,1.851,'']])
  for(const u of [a-.606,b+.606])for(const i of signs)volume(s,u,i*8.379,1.157,1.171,-.291,H+.527,'basalt')
  volume(s,(b+x)/2,(d+n)/2,x-b,n-d,0,H+.11,'basalt')
  volume(s,(b+x)/2,(6.781+z)/2,x-b,6.781-z,0,H+.11,'basalt')
  const m=(a+b)/2
  k.passage('Minerva · arcade through to the lawn',q(m,-12.541,-.037),q(m,-7.862),q(m,.417),q(m,7.732),q(m,10.11,-.032))
  k.flush('Minerva · passage between the plaza and the lawn')
}

function staff(s,glass){
  const {k,post,q}=s,front=6.771,R=-7.711
  slab(s,x,R,z,front,'porcelain')
  liner(s,x,R,z,front,H)
  lightGrid(s,x,R,z,front,H,4,2,'panel')
  const a=glassWall(s,glass,[x,front],[R,front],H)
  a.bar(.015,a.w-.012,0,.567,0x53555a,.17,-.092)
  a.bar(.014,a.w-.011,1.983,2.087,frame,.08,-.037)
  finishWall(s,[x,front],[x,z],H)
  finishWall(s,[R,z],[R,front],H)
  const e=glassWall(s,glass,[R,z],[x,z],H)
  e.bar(0,e.w,0,.842,0xe0d5c3,.106,-.052)
  e.bar(0,e.w,1.037,1.779,0xede6dd,.117,-.062)
  // Show the threshold and counter only. The administrative office
  // is closed. No personal contacts or desk paperwork are reproduced.
  e.bar(2.821,4.414,.031,2.454,0xe6c692,.129,-.027)
  e.bar(2.936,3.466,.952,2.139,0x95a7b1,.031,.094)
  e.bar(4.219,4.266,.794,1.157,metal,.071,.103)
  e.sign(4.817,6.818,1.118,1.699,'B101   书院办公室','MINERVA COLLEGE',{fg:'#ffedc6',bg:'#564151'},.138)
  for(let i=0;i<3;i++){
    const u=-15.737+i*3.047
    counterTable(s,u,4.533,2.339,.917,.764,0xe0c29e)
    screen(s,u-.438,4.531,.769)
    pad(s,u+.517,4.481,.777)
    chair(s,u+.264,5.337,0,frame)
  }
  displayCase(s,R-.437,4.661,2.541,5,4,pi/2,{full:true})
  pot(s,x+.567,2.521,.877)
  k.flush('Minerva · B101 entrance and private office frontage')
}

function clubBooth(g,glass,x,z,w,d,tag,angle=0){
  const s=room(g,x,z,angle),{post,k,q}=s,h=2.376
  const paint=tag==='A'?0xffb234:0xff932d
  const radius=w*.5
  post(0,0,w,d,-.01,.073,graphite)
  post(0,0,w,d,h-.097,h,white,white,0,true)
  post(0,0,w-.117,d-.044,h-.131,h-.079,paint,paint,0,true)
  for(const i of signs){
    post(i*(radius-.053),0,.106,d,.054,h,i>0?0xdc6529:amber)
    post(i*(radius-.121),0,.033,d-.01,.097,h-.056,paint)
    post(i*(radius-.068),d/2,.114,.083,.032,h,white)
    post(i*(radius-.371),-.012,.423,d-.261,.078,.481,0x9f9a93,milk)
    post(i*(radius-.302),-.016,.291,d-.342,.482,.498,0xe0dbca)
  }
  const e=glassWall(s,glass,[-radius+.074,d/2],[radius-.074,d/2],h-.044,
    [[radius-.074,.866,'']],{height:2.147})
  const back=glassWall(s,glass,[radius-.096,-d/2],[-radius+.096,-d/2],h-.062,[],{height:2.068})
  back.bar(.007,back.w-.003,.153,.669,0xccc7b6,.081,-.041)
  e.sign(e.w-.389,e.w-.114,1.419,1.741,tag,'',{fg:'#643c77',bg:'#fff8eb'},.059)
  downlight(s,0,0,h-.117,.17,2.152,h-.272,.918)
  k.passage('Minerva · discussion booth '+tag,q(0,d*.5+.615),q(0,.069,.072))
}
function social(s,glass){
  const {post,q,k}=s,A=6.384,B=16.983,D=6.821
  slab(s,A,B,z,D,'northPavers')
  liner(s,A,B,z,D,H)
  lightGrid(s,A,B,z,D,H,5,2,'panel')
  finishWall(s,[A,D],[A,z],H)
  finishWall(s,[B,z],[B,D],H)
  post((A+B)*.5,D,B-A,.166,0,1.196,0xece8df)
  post((A+B)*.5,D,B-A,.22,1.189,1.256,frame)
  const g=edge(s,[A,D],[B,D])
  for(const v of [.113,3.636,7.071,10.441])g.bar(v-.112,v+.113,1.179,H,white,.297,-.222)
  const strip=edge(s,[B-.098,z+.12],[B-.098,D-.18])
  for(const [j,color] of [amber,0xf6c388,0xdd8866,0x956da3].entries()){
    const x=.227+j*1.023
    strip.bar(x,x+1.025,.127,2.632,color,.113,.012)
    for(let i=0;i<7;i++){
      const v=x+.109+.42*(i%2),h=.297+.482*Math.floor(i/2)
      strip.bar(v,v+.386,h,h+.237,i%3?0xbfa195:0x6e6183,.022,.128)
      strip.bar(v,v+.386,h+.245,h+.311,white,.017,.138)
    }
  }
  strip.sign(.284,4.173,2.185,2.539,'M I N E R V A','',{fg:'#fff6ed',serif:true},.167)
  clubBooth(s,glass,8.567,5.381,2.127,1.748,'B',pi)
  clubBooth(s,glass,13.883,5.104,2.478,2.631,'A',pi)
  // Fire cabinet, bucket and exposed red pipe next to the small booth.
  post(10.433,6.47,.877,.298,.61,1.809,milk)
  post(10.434,6.315,.741,.025,.704,1.721,0xe4ded7)
  s.sign([10.705,6.287],[10.163,6.287],.898,1.457,'消火栓','FIRE',{fg:'#a74338'})
  post(10.127,6.347,.441,.29,.059,.477,0xd2322b)
  column(s,10.993,6.439,.061,0,1.081,0xce3126,9)
  post(10.878,6.436,.294,.111,1.048,1.159,0xd8372c)
  k.passage('Minerva · B open level to conversation pods',q(8.567,m),q(8.567,3.151),q(8.567,5.219,.072))
  k.passage('Minerva · B large pod',q(13.883,m),q(13.883,3.144),q(13.883,5.141,.072))
  k.flush('Minerva · B sheltered discussion booths')
}

function privateBay(s,x,X,z,Z,side=1,tall=false){
  const E=volume(s,(x+X)/2,(z+Z)/2,X-x,Z-z,-.11,H+.133,'basalt')
  const e=E[side]
  if(!tall)e.curtain(.119,H+.087,1,1.797,{trim:frame,d:.116,light:0,band:.156})
  const inside=E[4-side]
  inside.panel(.01,inside.w-.012,0,H,white,.032)
  inside.bar(.013,inside.w-.019,.02,.119,0x9e978c,.094,.024)
  const doors=Math.floor((X-x)/4.296)
  for(let j=0;j<doors;j++){
    const u=(X-x)*(j+.5)/doors
    inside.bar(u-.642,u+.642,.011,2.442,0xb6946e,.077,.032)
    inside.bar(u-.591,u+.592,.026,2.363,0xe4c391,.063,.083)
    inside.bar(u+.377,u+.467,.914,1.121,metal,.111,.139)
  }
}

function patios(s,glass){
  // Keep both A-wing windows looking out through the recessed open
  // level at the foot of B. Do not intersect them with a solid end bay.
  for(const dir of signs){
    const u=-29.127,v=dir<0?n:z,w=dir<0?-7.128:6.812
    const g=glassWall(s,glass,[u,v],[a,v],H)
    g.bar(0,g.w,.027,.575,0xd1bf99,.138,-.071)
    g.bar(0,g.w,1.94,2.029,graphite,.096,-.042)
    liner(s,u,a,Math.min(v,w),Math.max(v,w),H)
    lightGrid(s,u,a,Math.min(v,w),Math.max(v,w),H,3,2)
    lounge(s,-25.242,v+dir*.751,3.512,dir===1?pi:0,0x847768)
    for(const t of [u+.871,a-.841])pot(s,t,v+dir*1.127,1.158)
    s.k.passage('Minerva · covered end of B',s.q(-26.618,dir*10.193,-.026),s.q(-26.618,dir*5.338,-.036))
  }
}
function envelopes(s){
  const {k,q,post}=s
  // The gallery in front of the lawn has windows with transoms and
  // a low solid sill. The small shop window stops short of the arcade.
  privateBay(s,-7.711,6.384,z,6.755)
  privateBay(s,16.983,19.484,z,6.735)
  privateBay(s,X,17.343,-6.701,n,3,true)
  // VR 190f shows a white return here with a single small recess.
  // Its outer finish is the wall beside the south lobby in north-front.
  const wall=edge(s,[16.831,-6.913],[1.618,-6.913])
  for(let j=0;j<8;j++){
    const u=.146+j*1.869
    wall.bar(u,u+1.688,.343,2.73,frame,.046)
    wall.bar(u+.072,u+1.61,.413,2.665,j%2?0x574340:0x332b28,.038,.017)
    wall.bar(u+.196,u+1.49,.576,2.504,j%2?0xb3815e:0xc79a66,.028,.046)
    for(let i=0;i<5;i++){
      const a=u+.269+i*.087
      wall.bar(a,a+.466,.797,.819+i*.247,[0x793c30,0x562a28,0x623131,0x783c30,0x663f33][i],.014,.069+.007*i)
      wall.bar(u+1.239-i*.086,u+1.343-i*.086,.717,1.763+i*.086,0xffd698,.019,.125)
    }
  }
  wall.sign(6.734,9.217,2.127,2.481,'MINERVA CINEMA','',{fg:'#fff3d6',bg:'#633c31',serif:true},.121)
  finishWall(s,[17.343,n],[24.847,n],H,white)
  finishWall(s,[19.483,z],[16.983,z],H,white)
  finishWall(s,[24.962,z],[19.483,z],H,white)
  k.flush('Minerva · street level private returns and cinema windows')
}

export function minervaB(spine,cWing,couplets){
  const s=room(spine.s,0,0,0,datum),{k,q}=s,glass=[]
  const c=room(cWing.s,0,0,0,datum)
  const left=s.uv(c.p(-23.22,1.812)),right=s.uv(c.p(-20.66,1.812))
  k.art.area('Minerva · central bar',.695)
  const lane=[[-29.586,n],[-29.586,z],right,left]
  piercedPlan(s,lane,[],0,'polished',.229)
  s.base(lane,H,H+.11,white,white,true)
  lightGrid(s,-29.554,24.827,n,z,H,20,1,'panel')
  // The C wing and its corridor have their own local datum and angle.
  k.passage('Minerva · B through to north junction',q(-28.916,m),q(-20.514,m),
    q(entry,m),q(1.554,m),q(8.567,m),q(13.883,m),q(24.821,m),c.q(-21.937,.551))
  main(s,glass,couplets)
  arch(s,glass)
  staff(s,glass)
  social(s,glass)
  patios(s,glass)
  envelopes(s)
  entranceGlass(k,glass,'Minerva · central passage and reception glazing')
  k.art.area('Northern residences')
}
