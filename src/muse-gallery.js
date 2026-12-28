// The classroom cluster faces two different parts of the college.
// Exterior landings, facing rooms and corridors connect the photographed views.
// Their lengths and exact order are inferred rather than surveyed.
import {room} from './community-rooms.js'
import {pi,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {flowerTrough,clippedTree} from './horticulture.js'
import {turnstiles} from './duan-desk.js'
import {bistro} from './harmonia-reading.js'
import {shellChair} from './muse-workshops.js'
import {door} from './muse-events.js'
import {railWindow,casework} from './muse-study-furniture.js'
import {windows,partition,ivory,panelLight} from './muse-common.js'
import {pot} from './sports-fixtures.js'

const H=3.694,putty=0xc6c5b4,green=0x808549,gray=0x6b7479
function planter(s,x,z,w){
  flowerTrough(s,x,z,w,.646,.022,{density:9,colors:[0x799450,0xaabc62,0x859940,0x778543]})
}
function backGarden(t){
  const {post}=t
  // Behind the fixed windows is a shallow ledge of planters, separate
  // from the wider terrace used for outdoor events on the opposite side.
  post(-6.198,1.001,14.845,3.216,-.281,.001,putty,putty,0,true)
  t.patch(-6.177,1.062,14.788,3.313,'ash',.019)
  post(-6.169,-.482,14.928,.235,-.011,.657,0x73706c)
  t.rail([-13.438,-.521],[1.197,-.521],.058,1.041,gray)
  for(let i=0;i<7;i++)planter(t,-12.113+i*1.937,.121,1.841)
  for(const x of [-12.662,.485])clippedTree(t,x,1.367,.936,.011)
}
function terrace(t){
  const {k,q,post}=t
  backGarden(t)
  t.patch(-6.237,13.924,15.036,7.128,'ash',.019,0xf0eeeb)
  const fence=edge(t,[-13.268,17.285],[1.243,17.285])
  fence.bar(0,fence.w,.023,.184,putty,.144,-.068)
  fence.bar(0,fence.w,1.006,1.062,0x4f4847,.091,-.039)
  for(let i=0;i<91;i++){
    const x=i*fence.w/90
    fence.bar(x-.014,x+.014,.153,1.041,0x575050,.029,-.014)
  }
  for(const x of [-10.654,-5.944,-2.089])planter(t,x,16.809,2.311)
  for(const x of [-10.661,-4.295]){
    bistro(t,x,15.019,.56,.744,0xc8c3ae)
    for(let j=0;j<4;j++){
      const a=j*pi/2+.253
      shellChair(t,x-.776*Math.sin(a),15.019+.776*Math.cos(a),a,0xc1beb1)
    }
  }
  for(const x of [-11.913,-.25])clippedTree(t,x,x< -6?14.323:15.84,x< -6?.81:1.246,.04)
  for(const z of [10.591,16.978])post(1.274,z,.324,.434,-.038,H,green)
  const gate=room(t,1.278,0,pi/2)
  door(gate,'Muse B terrace',11.669,0,1.961,H,2.642)
  const e=railWindow(t,'B lobby west',1.279,12.686,1.279,16.854,[.934,2.104,3.529],H,.083,.961,false,2.665)
  e.bar(0,e.w,2.661,H,putty,.172,-.086)
  const plaque=edge(t,[1.173,10.492],[1.173,13.482])
  plaque.sign(.136,2.287,2.727,3.135,'B219　多功能活动室','',{bg:'#26445a',fg:'#fcf4d9'},.083)
  k.passage('Muse B · to the terrace',q(2.415,11.669,.017),q(1.276,11.669,.021),q(-1.225,11.654,.026))
  k.passage('Muse B · between the two stage doors',q(-1.225,11.654,.026),q(-2.462,12.593,.022),
    q(-8.738,12.595,.022),q(-9.027,11.651,.021))
  k.flush('Muse B · planters, railing and leisure terrace')
}
function glazed(f,x,z,X,Z,label,H=3.694,sill=.052){
  const N=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/1.203))
  const e=railWindow(f,label,x,z,X,Z,Array.from({length:N-1},(_,i)=>Math.hypot(X-x,Z-z)*(i+1)/N),
    H,sill,1.104,false,2.669)
  e.bar(0,e.w,2.978,H,putty,.187,-.093)
  return e
}
function landing(t){
  const {k,q,post}=t
  // The door to B218 looks through a short turnstile lane to a window.
  turnstiles(t,7.803,13.675,pi,2)
  glazed(t,1.202,17.14,11.734,17.14,'B landing')
  for(const x of [3.44,10.22])post(x,15.473,.31,3.157,.019,H,putty)
  pot(t,9.388,16.324,1.237)
  post(7.025,16.603,5.955,.031,.944,1.017,metal)
  for(let i=0;i<4;i++)post(4.122+i*1.926,16.601,.04,.044,.008,.961,metal)
  // A light well between the two window walls can also be seen in 225l.
  glazed(t,8.591,9.985,12.66,9.985,'B216 side light')
  post(8.79,6.228,.295,6.844,.031,H,0x737574)
  const grille=edge(t,[8.943,2.701],[8.943,9.921])
  for(let i=0;i<6;i++){
    const x=.035+i*1.189
    grille.panel(x,x+1.104,.163,2.77,'louver',.045,0x7a898d)
    grille.bar(x,x+.055,.061,3.001,metal,.086,.057)
  }
  glazed(t,8.647,2.63,12.678,2.63,'B216 roof')
  for(let i=0;i<2;i++)post(9.554+i*1.196,8.911,1.064,1.849,.051,2.54,0x676c68)
  t.rail([9.081,6.389],[12.524,6.389],.032,1.041,gray,.768)
  k.passage('Muse B · turnstile and overlook',q(7.806,10.928,.018),q(7.805,12.472,.018),
    q(7.805,14.733,.018),q(7.763,15.887,.017))
  k.flush('Muse B · mechanical light well and turnstiles')
}

export function galleries(b,t){
  const {k}=b
  k.art.area('Muse B2',.666)
  terrace(t)
  landing(t)
  guestWing(b)
  wing(t)
  upper(b,t)
}

function band(e,n,h=.005){
  const {w}=e,dx=w/n
  e.bar(0,w,h,.224,putty,.253,-.019)
  e.bar(0,w,3.472,3.914,ivory,.486,-.099,ivory,true)
  for(let j=0;j<=n;j++){
    const x=j*dx
    e.bar(x-.127,x+.127,h,3.655,putty,.351,-.048)
    if(j>0&&j<n&&j%3===0)e.bar(x-.431,x-.131,h+.044,3.474,green,.252,-.193)
  }
}
function solid(s,x,z,X,Z,n){
  const e=edge(s,[x,z],[X,Z])
  e.bar(0,e.w,-.033,H,0x898d87,.231,-.211)
  e.curtain(.231,H-.187,1,1.152,{trim:frame,d:.031,fins:.06,light:1})
  band(e,n)
}
function guestWing(b){
  const {k,q,post}=b
  // Walls behind the large rooms. The third opening visible down the
  // guest-room axis gives a view through to the inner court.
  const wall=(x,z,X,Z,c)=>partition(b,x,z,X,Z,c||ivory,H)
  wall(24.296,-10.779,30.886,-10.779)
  wall(30.887,-10.779,30.887,-5.975)
  wall(30.887,-4.851,30.887,-1.831)
  wall(24.296,-1.831,30.887,-1.831)
  for(const z of [-5.973,-4.851])post(30.881,z,.207,.078,.005,2.301,0x594c42)
  post(30.887,-5.41,.181,1.186,2.256,H,ivory)
  post(30.958,-5.41,.077,1.263,2.233,2.34,0x655a4c)
  casework(b,28.691,-3.786,2.894,2.159,pi,.146)
  post(28.697,-3.824,2.916,.142,.025,2.164,0x7b4f38)
  pot(b,25.147,-2.782,1.371)
  for(const z of [-8.818,-5.683])panelLight(b,27.862,z,H-.117)
  wall(33.239,-17.969,33.239,-10.252)
  wall(33.241,-18.516,33.241,-17.946)
  wall(33.239,-10.237,39.61,-10.237)
  wall(32.423,-18.516,33.239,-18.516)
  wall(33.239,-2.224,39.642,-2.224)
  wall(33.239,-3.878,33.239,-2.224)
  wall(24.239,-.257,39.715,-.257)
  for(const z of [-16.133,-13.588])panelLight(b,32.259,z,H-.136,.382,.837)
  for(const z of [-9.516,-6.681,-3.779,-1.417])panelLight(b,32.166,z,H-.079,.398,.851)
  const end=edge(b,[33.129,-1.767],[33.129,-2.37])
  end.bar(.034,.501,1.008,1.597,frame,.055,-.028)
  post(35.923,-14.238,5.221,7.931,-.019,H,0xddd8c8)
  post(32.32,2.111,14.494,4.441,-.021,H,0x909176)
  // Street and courtyard second floor, with two dark bays at the turn.
  for(const [x,z,Z,n] of [[39.629,-2.199,4.021,2],
    [39.629,-14.329,-10.311,1],[39.629,-18.515,-14.329,1]])solid(b,x,Z,x,z,n)
  // The two guest room windows are in that same street-facing band.
  // Surround the real opening and leave the bedroom glass unobstructed.
  band(edge(b,[39.732,-6.19],[39.732,-10.282]),1)
  glazed(b,39.649,-34.439,39.649,-25.414,'B bend')
  solid(b,24.249,-.274,24.249,4.099,2)
  glazed(b,24.32,-.26,24.32,-10.778,'B inner')
  solid(b,24.248,-17.593,24.248,-10.77,2)
  glazed(b,24.32,-17.591,24.32,-28.822,'B stair light')
  const long=edge(b,[39.732,4.146],[39.732,-34.277])
  long.bar(.018,long.w,-.27,.025,putty,.656,-.478)
  long.bar(0,long.w,3.417,4.141,ivory,.637,-.423,ivory,true)
  for(const z of [-34.281,-25.427,-18.541,-14.316,-10.227,-6.192,-2.339])post(39.77,z,.546,.254,-.157,3.749,putty)
  band(edge(b,[24.291,-10.678],[24.291,-.216]),3)
  band(edge(b,[24.291,-28.867],[24.291,-17.621]),3)
  k.passage('Muse B · across the guest corridor',q(32.033,-5.43,.017),q(30.865,-5.437,.017),q(25.166,-5.441,.017))
  k.flush('Muse B · inner gallery and opposite doorway')
}

function commonRoom(t){
  const {post,k}=t
  const x=22.376,X=27.286
  // Quiet corner between the two reading bays. Readers can walk round
  // the end of the stack to B216 without turning through a solid wall.
  glazed(t,x,2.672,X,2.672,'B writing nook')
  partition(t,x,2.678,x,8.223,ivory,H)
  partition(t,X,8.226,X,2.641,ivory,H)
  post((x+X)/2,4.083,3.826,.886,.723,.789,putty,bamboo)
  for(const u of [x+.74,X-.742])post(u,4.121,.177,.788,.023,.747,putty)
  for(let i=0;i<4;i++)shellChair(t,23.397+i*.938,4.707,0,0x97ae62)
  post(24.824,8.36,2.391,.291,.016,1.341,green)
  pot(t,26.751,5.891,.886)
  for(const z of [4.137,6.871])panelLight(t,24.63,z,H-.075)
  k.passage('Muse B · desk between classrooms',t.q(25.271,11.75,.011),t.q(26.643,9.087,.017),
    t.q(26.233,8.542,.017),t.q(26.163,6.549,.017),t.q(23.647,6.445,.017))
}
const bamboo=0xd5b98b
function wing(t){
  const {k,post}=t
  commonRoom(t)
  // Window band above the north arcade. Sills outside the floor edge
  // join the glazing to its own residential tower and the roof above.
  const e=edge(t,[37.567,2.504],[1.231,2.504])
  e.bar(.006,e.w,-.281,.042,putty,.349,-.226)
  e.bar(.019,e.w,3.209,3.913,milk,.578,-.288,milk,true)
  for(const u of [1.303,7.501,8.604,12.602,14.737,16.227,22.385,27.346,37.624]){
    post(u,2.501,.227,.411,-.278,3.551,putty)
  }
  for(const [x,X,h] of [[1.237,8.566,2.819],[8.559,12.719,3.135],[12.618,22.341,2.629],[27.367,37.689,2.676]])
    post((x+X)/2,2.693,X-x,.411,h,3.738,0x556062)
  for(const [x,X,z,h] of [[1.393,8.637,6.391,2.977],[12.609,22.301,6.358,2.715],[27.196,37.613,4.17,2.759]])
    post((x+X)/2,z,X-x,z<5?3.276:7.483,h,3.747,0xa3a291)
  // A planted setback behind the inner colonnade.
  const loggia=edge(t,[1.243,19.674],[11.719,19.674])
  band(loggia,3)
  t.rail([1.417,19.439],[11.611,19.439],.179,1.044,frame,1.136)
  t.patch(6.473,18.403,10.201,2.411,'ash',.016)
  for(const u of [3.374,6.355,9.469])planter(t,u,18.927,2.36)
  post(1.218,18.337,.16,2.813,-.056,H,green)
  post(11.802,18.068,.138,3.309,-.021,H,green)
  glazed(t,29.588,19.656,11.879,19.656,'B inner corner')
  band(edge(t,[11.917,19.833],[29.521,19.833]),5)
  for(const u of [13.097,21.709,28.641])pot(t,u,18.72,1.392)
  post(14.646,15.783,5.261,3.993,-.021,H,putty)
  post(23.461,15.785,7.612,3.989,-.021,H,putty)
  for(const [u,w] of [[14.658,4.943],[23.489,7.366]]){
    const face=edge(t,[u+w/2,13.677],[u-w/2,13.677])
    face.bar(0,w,.179,3.517,0xa7a878,.129,-.091)
    face.panel(.813,w-.813,.826,2.236,0x535d57,.048)
    for(let i=0;i<7;i++){
      const x=1.049+i*.382
      face.panel(x,x+.349,1.487,2.016,i%3?0xf8f7dd:0xbbc9cf,.062)
      if(i%2)face.panel(x,x+.349,.92,1.436,0xe6e4dd,.063)
    }
  }
  for(let i=0;i<11;i++)panelLight(t,2.689+i*3.001,11.877,H-.091,.463,.917)
  for(const u of [18.404,28.797])panelLight(t,u,16.639,H-.091,.516,.854)
  const mark=edge(t,[23.794,11.499],[23.794,9.855])
  mark.bar(.031,mark.w-.021,2.479,2.939,0x335349,.106)
  mark.sign(.092,mark.w-.092,2.523,2.882,'B216 – B219　↑','',{fg:'#faf4d6'},.119)
  k.flush('Muse B · crossing gallery and green recesses')
}

function upper(b,t){
  const {k,q,post}=b
  // Landing facing the two study rooms. The passage at the bend
  // follows the two different sets of axes of the tower.
  post(35.779,-28.617,4.212,2.355,-.014,H,putty)
  const e=edge(b,[33.602,-27.45],[33.602,-29.782])
  const inward=edge(b,[33.584,-29.807],[33.584,-27.389])
  e.bar(0,2.324,.078,H,green,.119,-.014)
  inward.bar(.272,2.139,1.017,2.127,0x707774,.029,.014)
  for(let i=0;i<4;i++)inward.panel(.441+i*.39,.803+i*.39,1.359,1.876,ivory,.058)
  for(const z of [-22.013,-25.104,-28.314,-30.633])panelLight(b,30.257,z,H-.11,.421,1.018)
  for(const z of [-19.535,-24.245,-27.641])panelLight(b,26.308,z,H-.083,.476,1.045)
  for(const x of [25.065,38.76])pot(b,x,-26.739,1.267)
  const guide=edge(b,[29.456,-23.666],[31.791,-23.666])
  guide.bar(.044,2.297,2.417,2.879,0x34504a,.088)
  guide.sign(.118,2.217,2.471,2.815,'↑　B214 – B219','',{fg:'#f7efcf'},.108)
  for(const u of [.187,2.146])guide.bar(u,u+.019,2.879,H,metal,.023,.021)
  const opp=edge(b,[27.272,-23.368],[27.272,-17.641])
  opp.bar(.193,4.961,.008,H,ivory,.191,-.094)
  opp.panel(.309,4.845,.961,2.361,0x6d7d5f,.124)
  for(let j=0;j<6;j++)opp.panel(.641+j*.669,1.17+j*.669,1.274,2.075,j%3?0xe9e8d5:0xd0dbe2,.134)
  // There is a short wall opposite the open door in 222b.
  post(29.253,-21.547,.108,3.794,.008,H,ivory)
  post(29.267,-21.549,.134,3.796,.006,.117,gray)
  post(29.334,-22.776,.128,1.116,.016,2.326,0x574f44)
  post(29.399,-22.776,.048,1.006,.029,2.271,0x695745)
  post(29.452,-22.397,.061,.133,.951,.986,metal)
  post(27.401,-21.378,.091,.914,.028,2.244,frame)
  post(27.463,-21.378,.051,.802,.074,2.167,0x775c46)
  post(27.516,-21.051,.042,.154,.936,.981,metal)
  k.flush('Muse B · L-shaped landing and noticeboards')
  const p=(x,z)=>q(x,z,.017),a=(x,z)=>t.q(x,z,.017)
  const start=p(30.241,-18.735)
  k.passage('Muse B · guest corridor',start,p(32.102,-18.734),p(32.113,-10.204),p(32.033,-5.429),p(32.275,-5.429))
  k.passage('Muse B · facing the stair',start,p(30.245,-21.245),p(31.59,-21.245))
  k.passage('Muse B · next door',start,p(30.251,-22.775),p(31.87,-22.775))
  k.passage('Muse B · to B214',start,p(30.247,-26.266),p(30.241,-29.257),a(34.059,13.418),a(32.948,11.711),a(32.574,10.222))
  k.passage('Muse B · far gallery',a(32.948,11.711),a(25.271,11.75),a(23.238,11.739),a(14.97,11.693),
    a(7.806,11.67),a(2.415,11.669))
  k.passage('Muse B · B216 turn',a(23.238,11.739),a(23.238,9.206))
  k.passage('Muse B · B218 turn',a(7.806,11.67),a(7.806,10.928))
}
