// Rooms A202 and B202 share the 2F terrace. Panorama 172 shows the
// service centre and garden. 173 and 174 show the rooms, not the stair.
import {pi,signs,rectCorners} from './site.js'
import {room,partition,ceiling} from './community-rooms.js'
import {edge,volume,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {stair} from './teaching.js'
import {pot} from './sports-fixtures.js'
import {study,musicRoom} from './eighth-rooms.js'
import {courtyard} from './eighth-garden.js'
import {entranceGlass} from './teaching-halls.js'
const floor=5.211,ground=.237,white=0xeee9df,light=0xf8f5ee,iron=0x474546,
  warm=0x954c33,ink=0x26272b,oak=0xbb895b,metal=0x999891
const blush=0xe5b8ac
const stairX=7.842,first=4.633,last=-4.406
function soffit(s,x,z,w,d,y){
  s.post(x,z,w,d,y+.179,y+.342,iron,iron,0,true)
  const n=Math.floor(w/.217)
  for(let j=0;j<n;j++){
    const u=x+w*((j+.5)/n-.5)
    s.post(u,z,.142,d,y+.018,y+.19,j%4?0xa45337:0x924632,0xbb6541,0,true)
    if(j%7===2)for(let i=0;i<Math.floor(d/2.3);i++){
      const v=z-d*.5+1.551+i*2.358
      s.post(u,v,.092,.916,y,y+.021,0xfffdf0,light,0,true)
      if(j%14===2)s.diffuser(u,v,y-.006,.092,.915,4.412,y-.232,.634)
    }
  }
}
function service(f,panes){
  const {k}=f
  const z=7.081
  // In the panorama, the entrance, the A on pale stone and the open SF
  // counter turn a single corner. The shelves carry anonymous packages.
  const wall=edge(f,[12.429,z],[14.819,z])
  wall.bar(0,wall.w,-.173,4.174,white,.286,-.176)
  wall.panel(.01,wall.w-.005,.018,4.153,'porcelain',.154)
  wall.sign(.733,2.122,2.012,3.794,'A','',{fg:'#201d20',font:'800'},.181)
  wall.panel(.069,.523,.214,1.592,metal,.185)
  wall.sign(.083,.51,.917,1.464,'消火栓','HYDRANT',{fg:'#ad5240'},.203)
  const door=edge(f,[14.819,z],[17.518,z])
  door.bar(.001,door.w-.001,3.1,4.247,ink,.456,-.27,ink,true)
  door.panel(.007,2.702,3.239,3.291,0xd13239,.198)
  door.sign(.161,1.063,3.281,4.109,'SF','',{fg:'#ffffff',font:'800'},.206)
  door.sign(1.139,2.593,3.329,4.043,'EXPRESS','SERVICE CENTER',{fg:'#f6f6ff'},.211)
  partition(f,panes,[14.816,z],[17.516,z],3.083,[[1.356,1.756,'']],false,2.69)
  f.post(18.72,2.927,.181,8.22,-.123,4.535,white)
  f.post(14.043,3.267,.164,7.764,-.104,4.584,white)
  f.post(16.386,-.482,4.789,.188,-.13,4.585,light)
  f.post(14.428,z,.807,.247,-.131,4.377,white)
  f.post(18.123,z,1.216,.247,-.129,4.377,warm)
  f.patch(16.424,3.272,4.522,7.501,'terrazzo',.018)
  f.patch(16.17,6.962,1.762,.264,metal,.033)
  ceiling(f,16.371,3.217,4.51,7.491,3.456,light,2.426)
  f.post(15.668,3.363,2.981,.834,.024,1.048,0xeee8da)
  f.post(15.668,3.363,3.075,.927,1.028,1.126,0x766c5e,white)
  f.post(15.252,3.452,.344,.249,1.127,1.202,iron)
  f.post(15.252,3.478,.474,.079,1.17,1.519,ink)
  f.post(16.586,3.341,.484,.341,1.13,1.437,0xbd9260)
  f.post(16.586,3.362,.104,.344,1.171,1.446,0xd2ba92)
  const rack=(s,n)=>{
    for(let i=0;i<=n;i++)s.post(i*.941,0,.036,.548,.019,2.243,metal)
    for(let j=0;j<5;j++){
      const y=.135+.516*j
      s.post(.471*n,0,n*.94,.596,y-.04,y,0x969292)
      for(let i=0;i<n;i++){
        const x=i*.941+.475
        if((j+i)%7===3)continue
        const w=.838-(i+j)%4*.087,h=.257+((j*3+i)%5)*.045
        s.post(x,0,w,.488,y,y+h,[0xb88347,0xdcba8b,0xb49770,0xcfa165][(i+j)%4])
        s.post(x,.248,.164,.017,y+.05,y+.162,white)
        s.post(x-.103,0,.072,.497,y+h-.082,y+h+.011,0xd3bd99)
      }
    }
  }
  rack(room(f,14.423,.135),4)
  rack(room(f,18.253,.995,pi/2),5)
  k.passage('Eighth College · express counter',f.q(16.143,12.421,.01),f.q(16.175,7.196,.025),
    f.q(16.175,4.512,.018))
  k.flush('Eighth College A · parcel service counter and racks')
}
function stairwell(s,x,w,d){
  const hole=rectCorners(x,(first+last)/2,2.675,first-last-.039)
  piercedPlan(s,rectCorners(0,0,w,d),[hole],floor,'terrazzo',.324,milk)
  stair(s,x,first,ground+.01,floor-ground-.01,first-last,2.378,-pi/2,white)
  for(const j of signs){
    const u=x+j*1.319
    s.rail([u,last],[u,first],floor+.012,1.106,iron,1.416)
  }
  s.rail([x-1.338,first+.036],[x+1.338,first+.036],floor+.012,1.105,iron,1.332)
}
export function admission(a,panes){
  const f=room(a,0,0,0,ground),{k}=a
  const part=volume(a,-11.946,-.067,21.672,14.377,-.669,4.933,blush,white)
  for(const i of [0,1,3]){
    const e=part[i],n=Math.floor(e.w/5.045)
    for(let j=0;j<n;j++){
      const x=e.w*(j+.5)/n
      e.reveal(x-1.439,x+1.439,.814,3.141,.236,0x97a29f,iron,2,.126)
      e.bar(x-1.62,x+1.625,3.287,3.562,clayTint,1.416,.023,clayTint,true)
      e.bar(x+1.671,x+2.132,.554,4.796,clayTint,.321,.144)
    }
  }
  a.post(20.707,-.26,3.933,14.583,-.569,4.932,blush,white)
  a.post(15.751,-4.007,6.487,6.887,-.53,4.926,blush,white)
  a.post(5.673,-7.252,13.587,.331,-.423,4.901,ivory)
  a.post(12.562,-.156,.306,14.373,-.319,4.91,white)
  // The dark floor at the mouth of the stair turns onto the pale arcade.
  f.patch(5.641,1.919,13.472,18.174,'terrazzo',.004)
  f.patch(7.641,12.656,10.149,8.086,'terrazzo',.008)
  f.fill([[12.237,7.108],[16.549,7.108],[17.962,10.491],[17.33,14.211],
    [15.677,16.428],[11.947,16.621]],'ash',.019,0x958f95)
  f.post(3.104,11.64,.248,9.243,-.329,4.163,white)
  f.post(7.851,16.306,9.626,.245,-.349,4.13,white)
  f.post(.612,7.329,3.634,.255,-.24,4.642,blush)
  f.post(10.097,8.148,6.126,.214,3.721,4.719,white,white,0,true)
  f.post(12.553,8.164,.225,1.787,-.266,4.089,light)
  f.post(12.567,15.379,.244,2.839,-.206,4.123,light)
  partition(f,panes,[12.562,13.997],[12.562,9.024],3.914,[[2.192,2.581,'']],false,2.91)
  f.post(12.804,3.203,2.439,7.629,4.149,4.694,white,white,0,true)
  service(f,panes)
  stairwell(a,stairX,46.749,16.715)
  for(const z of [-4.14,-1.5,1.14,3.78,6.42,9.06,11.7,14.34])for(const x of [4.777,11.547]){
    const y=z>6.49?3.821:4.457
    f.post(x,z,.81,.216,y,y+.098,light,white,0,true)
    f.diffuser(x,z,y-.005,.816,.216,4.628,y-.098,.87)
  }
  f.post(4.359,14.393,1.886,.954,.01,1.09,0x925d3a,oak)
  f.post(4.359,14.393,2.089,1.096,1.102,1.174,0x7b634a,milk)
  const label=edge(f,[4.169,12.723],[4.169,10.431])
  label.bar(-.026,2.331,.973,3.089,white,1.056,-.996)
  label.sign(0,2.284,1.42,2.833,'第八书院','EIGHTH COLLEGE',{fg:'#7d4438'},.113)
  f.k.passage('Eighth College A · lobby to stair',f.q(18.132,11.746,.007),f.q(12.617,11.78,.01),
    f.q(7.845,11.773,.013),f.q(stairX,4.994,.006))
  f.k.flush('Eighth College A · foyer, stair and upper landing')
}
const clayTint=0xad6c57,ivory=0xece6da
const bStair=15.531
export function lawnEntry(b,panes,e,t,u){
  const {k}=b
  const entry=room(e.l,(t+u)*.5,0,0,ground)
  const s=room(b,0,0,0,ground)
  k.threshold(entry.q(0,.071,0),entry.angle,2.741)
  partition(entry,panes,[-4.191,0],[4.191,0],3.336,[[4.191,2.789,'']],false,2.812)
  entry.patch(0,-1.073,5.109,1.946,'ash',.022,0x947e78)
  s.patch(0,0,38.49,14.053,'porcelain',.009)
  s.post(-8.943,-.221,19.947,13.438,.017,4.734,ivory)
  s.post(6.056,-4.861,10.338,3.997,.007,4.703,ivory)
  s.post(3.136,-2.178,4.011,.737,.028,.927,0x805b3d)
  s.post(3.207,-2.197,4.23,.831,.904,1.033,0x836e4e,0xf0e2c7)
  s.post(3.591,-2.34,.547,.134,1.042,1.396,ink)
  s.sign([1.936,-2.852],[5.772,-2.852],1.498,2.916,'第 八 书 院','EIGHTH COLLEGE',{fg:'#865347'})
  s.sign([6.568,-2.852],[8.763,-2.852],1.073,3.389,'B','',{fg:'#383436',font:'800'})
  s.sign([9.209,-2.852],[10.965,-2.852],1.515,2.028,'2F   →','',{fg:'#663e2b'})
  for(const x of [3.26,6.511,9.761,12.783,18.104])for(const z of [1.114,4.09]){
    s.post(x,z,1.642,.169,4.517,4.679,white,white,0,true)
    s.diffuser(x,z,4.504,1.641,.164,5.238,4.347,1.164)
  }
  for(const x of [4.128,7.986,12.128,18.312])s.post(x,2.112,.093,9.568,4.537,4.695,oak,oak,0,true)
  pot(s,10.622,-1.822,1.242)
  pot(s,17.941,5.832,1.181)
  stairwell(b,bStair,40.111,16.858)
  k.passage('Eighth College B · from lawn to stair',entry.q(0,1.996,.011),entry.q(0,-2.652,.018),
    s.q(11.388,4.549,.009),s.q(13.671,5.636,.009),s.q(bStair,5.733,.009),s.q(bStair,4.793,.009))
  k.flush('Eighth College B · lawn entrance and staircase')
}
function woodDoors(s,x,z,sign,title){
  const f=room(s,x,z),w=1.829,h=2.347
  for(const j of signs){
    f.post(.91*j,0,.112,.265,-.033,h+.066,0x995d32)
    f.post(.844*j,-.422,.066,.811,.037,h-.051,0xba803b)
    f.post(.778*j,-.707,.064,.041,.973,1.274,metal)
    f.post(.808*j,-.391,.038,.303,1.071,1.946,0x646158)
    f.post(.791*j,-.391,.041,.203,1.14,1.877,0x96a196)
  }
  f.post(0,0,w+.135,.274,h-.053,h+.058,0xb98043)
  f.post(0,0,w+.172,.207,h+.058,3.387,white,white,0,true)
  const e=edge(f,[-.961,0],[.961,0])
  e.sign(0,1.922,2.538,3.022,sign+'  '+title,'',{fg:'#fef8ed',bg:'#6d4935'},.145)
  f.k.passage('Eighth College · '+sign+' opening',f.q(0,.691,.012),f.q(0,-.975,.019))
}
export function upstairs(a,b,panes){
  const {k}=a,A=room(a,0,0,0,floor),B=room(b,0,0,0,floor)
  // The shared deck penetrates both outlines. The two landings remain open
  // while the guard continues past the end of each solid facade.
  A.post(-20.61,.127,5.172,16.374,.008,3.28,white)
  A.post(-9.169,-.178,17.625,.187,.006,3.267,white)
  A.post(.258,-7.212,.193,2.399,.012,3.231,white)
  A.post(.258,-2.153,.193,4.008,.012,3.231,white)
  A.post(17.761,.04,11.274,16.432,.01,3.276,white)
  A.post(-9.18,4.173,17.691,8.249,.013,3.265,ivory)
  woodDoors(room(A,.258,-5.084,-pi/2),0,0,'A202','自习阅览室')
  partition(A,panes,[-.273,8.343],[6.28,8.343],3.218,[[4.166,2.717,'']],false,2.43)
  A.post(4.562,8.346,3.165,.199,2.677,3.317,0x85503d)
  A.sign([3.092,8.471],[6.023,8.471],2.707,3.19,'A 栋    2F','',{fg:'#ffedcb'},.043)
  k.passage('Eighth College A · upper landing',A.q(stairX,last-.223,.017),A.q(stairX,-5.607,.017),
    A.q(4.097,-5.084,.016),A.q(-.842,-5.084,.017))
  const first=A.q(3.851,9.393),second=B.q(25.342,-9.561,.001)
  k.passage('Eighth College · A202 to B202 terrace',A.q(.27,-5.084),A.q(3.91,-5.084),A.q(3.925,8.337),
    first,second,B.q(25.342,-5.394),B.q(bStair,-5.644),B.q(11.418,-5.61),B.q(8.116,-3.119),B.q(-4.075,-3.113),B.q(-4.075,1.841))
  k.passage('Eighth College B · landing to study corridor',B.q(bStair,last-.164),B.q(bStair,-5.644),B.q(11.418,-5.61))
  B.post(24.979,-3.251,10.297,10.251,-.351,.005,ivory,light,0,true)
  B.patch(24.979,-3.24,10.195,10.208,'terrazzo',.014)
  B.post(25.116,-3.258,10.105,10.204,3.179,3.258,white,white,0,true)
  B.post(-15.199,0,9.284,16.641,0,3.376,ivory)
  B.post(10.803,4.362,.202,8.129,.002,3.369,white)
  B.post(19.688,5.121,.643,6.469,.002,3.369,white)
  B.post(-7.827,.346,5.597,.166,0,3.249,white)
  B.post(3.793,.346,13.991,.166,0,3.249,white)
  B.post(-4.075,.346,1.842,.168,2.612,3.281,white)
  woodDoors(room(B,-4.075,.346,pi),0,0,'B202','多功能室')
  partition(B,panes,[30.036,-8.382],[20.036,-8.382],3.218,[[4.703,2.482,'']],false,2.412)
  B.post(25.342,-8.382,3.31,.177,2.61,3.22,0x8d5840)
  B.sign([26.875,-8.487],[23.816,-8.487],2.699,3.145,'B 栋    2F','',{fg:'#fff4d7'})
  for(const [s,x,z,w,d] of [[A,3.48,1.161,5.286,13.8],[A,3.148,-6.653,5.851,1.951],[B,4.61,-4.171,29.86,7.881],[B,24.653,-3.281,9.868,9.768]]){
    ceiling(s,x,z,w,d,3.119,white,4.341,false)
  }
  k.flush('Eighth College · study floor and two terrace doors')
  study(A)
  musicRoom(B)
}
export function eastCourt(a,panes){
  courtyard(room(a,0,0,0,ground),soffit)
  entranceGlass(a.k,panes,'Eighth College · operable doors and study windows')
}
