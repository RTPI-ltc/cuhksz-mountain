// CB is a room prefix on the college site. Its precise elevation and the
// return flight here are inferred. No direct connection to the B1 food
// court is assumed. A second cut lets daylight reach the CB105 window.
import {pi,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {room,white,ink,piano,percussion} from './community-rooms.js'
import {stair} from './teaching.js'
import {beam,column} from './spatial.js'
import {amp} from './dili-band.js'
import {pot} from './sports-fixtures.js'
import {groundcover} from './border.js'
import {lounge} from './library-fixtures.js'
import {squish} from './dili-common.js'
import {piercedPlan} from './slab.js'
import {slab,liner,lightGrid,finishWall,counterTable} from './north-rooms.js'
import {bay,cassette,height as H} from './minerva-fit.js'

const x=-14.264,u=-12.249,z=-1.377,Z=-5.389,far=-7.531
const lo=x-1.013,hi=u+1.011,mid=2.305,h=3.376
const A=-15.632,B=-8.372,C=2.681,door=-6.816
const back=-6.568,rail=-10.761,left=-6.318,right=-1.779
const amber=0xd49a51,walnut=0xb98251,navy=0x354e6c
const block=(x,X,z,Z)=>[[x,z],[x,Z],[X,Z],[X,z]]
const well=block(lo,hi,far,z)
const court=block(left,right,rail,back-.059)
const lettering={fg:'#fff8dc',bg:'#46364b'}
function flights(c,s,north,south){
  const {q,post,k}=s
  // Both walking planes are cut, including the patterned terrace which
  // also runs under this upper storey.
  piercedPlan(c,block(A,-6.122,far-.037,north),[well],0,'polished',.324,white)
  liner(c,A,-6.122,far-.037,north,H)
  lightGrid(c,A,-6.122,far-.037,north,H,4,2,'panel')
  const upper=edge(c,[A,north],[-6.121,north])
  upper.bar(.026,.637,.001,H,white,.194,-.111)
  upper.bar(2.432,4.431,0,1.074,milk,.211,-.149)
  upper.bar(2.431,4.452,1.045,1.117,metal,.221,-.16)
  upper.bar(4.425,upper.w,0,H,white,.127,-.083)
  upper.bar(.632,4.433,2.644,H,white,.171,-.105)
  upper.sign(.815,3.92,2.759,3.164,'↙   CB   小剧场   乐队排练房','',lettering,.103)
  upper.sign(4.768,6.425,1.472,1.861,'1F  北区   C','',lettering,.116)
  for(const v of [lo,hi])post(v,(far+z)*.5,.112,z-far+.064,-.072,2*mid+H,white)
  post((hi+lo)/2,(far+Z)/2,hi-lo,Z-far,mid-.289,mid,0xd5d0c6,milk,0,true)
  const end=edge(s,[A,far],[-6.121,far])
  end.bar(0,end.w,-.112,2*mid+H+.052,white,.139,-.135)
  end.l.panel([end.w,-.157],[0,-.157],2*mid-.032,2*mid+H+.071,'basalt')
  end.bar(.437,hi-A,mid,mid+.542,0xe8bd95,.066)
  end.sign(1.371,3.612,mid+1.418,mid+1.917,'CB   ←   1F','',lettering,.041)
  post((x+u)/2,far+.421,hi-lo,.091,mid+2.753,mid+2.862,white)
  s.diffuser((x+u)/2,far+.421,mid+2.711,hi-lo,.127,3.613,mid+2.657,.84)
  stair(s,u,z,0,mid,z-Z,1.851,-pi/2)
  stair(s,x,Z,mid,mid,z-Z,1.852,pi/2)
  finishWall(c,[A,north],[A,far],H)
  finishWall(c,[-6.121,far],[-6.121,north],H)
  finishWall(s,[A,south],[A,far],h+.77)
  finishWall(s,[B,far],[B,north],h+.818)
  slab(s,A,B,far,north,'polished')
  liner(s,hi+.043,B,far,north,h)
  lightGrid(s,hi+.061,B,far,north,h,1,3,'panel')
  lightGrid(s,lo,hi,z,north,h,2,1,'panel')
  lounge(s,B-.762,-4.427,2.673,-pi/2,0xa192ae)
  pot(s,B-.643,-6.509,.923)
  post(x,z,1.978,.121,-.012,h,white)
  k.passage('Minerva · C1 to CB, two flights',
    c.q(x,.551),c.q(x,-.921),q(x,z-.041,2*mid),q(x,Z+.043,mid+mid/13),
    q(x,far+1.183,mid),q(u,far+1.183,mid),q(u,Z+.032,mid),q(u,z-.038,mid/13),q(u,.542))
}

function areaWay(c,s){
  // The glass in the theatre photo reaches the planting strip. A top
  // guard follows the exact four sides of the retained opening.
  const {post}=s
  for(let i=0;i<4;i++){
    const p=court[i],P=court[(i+1)%4],e=edge(s,p,P),g=edge(c,p,P)
    if(i!==1){
      e.bar(-.043,e.w+.043,-.207,2*mid-.043,0x726863,.155,-.073)
      e.panel(0,e.w,0,2*mid-.051,'basalt',.091)
      e.l.panel([e.w,-.089],[0,-.089],.104,2*mid-.044,'basalt')
    }
    g.bar(0,g.w,-.084,.188,0x665d56,.169,-.076)
    g.bar(0,g.w,1.098,1.166,frame,.079,-.041)
    const n=Math.ceil(g.w/.133)
    for(let j=0;j<=n;j++){
      const a=g.w*j/n
      g.bar(a-.012,a+.012,.089,1.124,frame,.026,-.013)
    }
  }
  s.base(court,-.32,.051,0x573f36,0x684936)
  for(let i=0;i<3;i++){
    const a=rail+.713+i*1.242
    groundcover(s,(left+right)/2,a,right-left-.163,1.212,.539,45,.055)
  }
  for(const t of [-5.491,-3.347]){
    post(t,rail+.981,.126,.133,.013,4.673,0x756045)
    for(const j of signs)beam(s.k,s.q(t,rail+.981,2.112),s.q(t+j*.536,rail+1.121,4.927),.082,.088,0x785947,.042,.033)
    c.tree(t,rail+.981,1.71,.154,3,-.916)
  }
}
function landing(s,north,south,glass){
  const {k,q}=s
  slab(s,A,C,north,south,'polished')
  liner(s,A,C,north,south,h)
  lightGrid(s,A,C,north,south,h,7,1,'panel')
  const e=finishWall(s,[B,south],[A,south],h)
  e.sign(3.091,5.832,1.476,1.973,'←   CB105  密涅瓦小剧场','',lettering,.072)
  const end=finishWall(s,[C,north],[C,south],h)
  end.sign(.527,1.981,1.469,2.045,'CB','厚含书院',lettering,.081)
  pot(s,C-.511,south-.496,.874)
  k.passage('Minerva · CB corridor',q(u,.542),q(door,.542),q(-1.04,.541),q(C-.931,.541))
  k.flush('Minerva · CB return stair and planted well')
}

export function cbFloor(c,glass,north,south){
  const s=room(c,0,0,0,-2*mid)
  flights(c,s,north,south)
  areaWay(c,s)
  landing(s,north,south,glass)
  theatre(s,glass,north)
  band(s,glass,south)
  return [well,court].map(ring=>ring.map(a=>c.p(...a)))
}

function theatre(s,glass,north){
  const f=room(s,B,north),{post,q,k}=f,W=C-B,D=north-back
  const {right:e}=bay(f,glass,W,D,door-B,'CB105','密涅瓦小剧场',null,
    [[left-B,right-B,.094,2.969,3]],{h,guard:false,floor:'terrazzo',ceiling:0xdda457,skirting:0x363031})
  const oak=0xe2a957,pad=0x3c6579
  for(const x of [.743,3.864,7.617,10.308]){
    post(x,-D/2,.299,D-.027,h-.192,h,ink,ink,0,true)
    post(x,-D/2,.115,D-.044,h-.201,h-.185,white,white,0,true)
    for(let j=0;j<2;j++)f.diffuser(x,-D*(j+.5)/2,h-.21,.155,D/2,3.836,h-.276,.996)
  }
  for(const z of [-1.728,-4.184]){
    post(W/2,z,W-.163,.142,h-.091,h,frame,ink,0,true)
    post(W/2,z,W-.187,.084,h-.102,h-.087,white,white,0,true)
  }
  // Three tiers of four pads, alternating square bolsters and low
  // round ones. The six narrower treads are a real, separate route.
  const rise=.173,start=W-3.838,run=.497,z=-.636
  const line=(a,b,h)=>q(a,b,h)
  for(let j=0;j<6;j++){
    const y=(j+1)*rise,x=start+(j+.5)*run
    post(x,z,run+.002,.995,-.011,y-.009,oak)
    f.patch(x,z,run,.995,'acousticOak',y,0xffedc3)
    f.patch(x-run*.433,z,.024,.901,0xbb8441,y+.007)
  }
  for(let j=0;j<3;j++){
    const x=start+j*2*run,y=(j+1)*rise*2
    post(x+run,-3.309,run*2+.001,4.368,-.028,y-.014,oak)
    f.patch(x+run,-3.309,run*2,4.365,'acousticOak',y,0xffedb5)
    for(let i=0;i<4;i++){
      const v=-1.717-i*1.073
      if(!i||i===3){
        post(x+.171,v,.397,.526,y,y+.077,pad)
        post(x-.022,v,.051,.517,y-.095,y+.082,pad)
      }else{
        column(f,x+.322,v,.212,y,y+.027,0xc9ab84,14)
        column(f,x+.322,v,.222,y+.027,y+.078,pad,14)
      }
    }
  }
  post(W-.436,-2.827,.872,5.398,-.019,6*rise,oak)
  e.bar(.114,D-.124,.043,h-.239,0xd79646,.112,.047)
  e.bar(1.379,4.246,.923,2.915,oak,.523,.065)
  for(let i=0;i<=5;i++)e.bar(1.369+.577*i,1.382+.577*i,1.058,2.899,walnut,.023,.578)
  for(const v of [.216,4.238]){
    for(let j=0;j<6;j++){
      const y=1.065+.316*j
      e.bar(v,v+1.137,y,y+.03,oak,.471,.082)
      e.bar(v+.013,v+1.117,y-.022,y,0xffcd66,.058,.303)
    }
    for(let j=0;j<3;j++){
      const x=v+j*.567
      e.bar(x,x+.027,1.043,2.738,oak,.438,.113)
    }
    e.l.diffuser(v+.57,.789,2.886,1.11,.151,2.319,2.514,.96)
  }
  k.passage('Minerva · CB105 entrance and floor',q(door-B,-.467),q(door-B,-2.763),q(5.831,-2.781),q(6.332,-.647))
  k.passage('Minerva · CB105 upper seats',line(6.332,z,0),line(start-.032,z,0),
    line(start+.032,z,rise),line(start+run*6-.17,z,rise*6),line(start+run*6-.174,-1.733,rise*6))
  k.flush('Minerva · CB105 stepped theatre and illuminated shelves')
}

export function stringed(g,x,z,body,bass=false,scale=1){
  const s=room(g,x,z),{post,k,q}=s
  const L=scale*(bass?1.247:1.083),base=.024
  squish(s,0,0,.217*scale,.36*scale,.119*scale,.375*scale,body)
  squish(s,0,0,.386*scale,.268*scale,.108*scale,.213*scale,body)
  for(const t of signs){
    squish(s,t*.115*scale,0,.406*scale,.096*scale,.084,.236*scale,body)
    beam(k,q(0,-.066,.331),q(t*.172,.067,base),.018,.022,ink)
  }
  post(0,-.011,.064*scale,.062,.393*scale,L,0x634334)
  post(0,.008,.081*scale,.042,L-.071,L+.078*scale,0x936445)
  post(0,.053,.14*scale,.027,.17*scale,.205*scale,metal)
  for(let i=-2;i<=2;i++)post(.01*i,.069,.004,.004,.185*scale,L-.039,metal)
  for(let j=0;j<8;j++)post(0,.044,.066,.019,.496*scale+.055*j*scale,.501*scale+.055*j*scale,metal)
  for(let j=0;j<4;j++)post((j%2-.5)*.108,.011,.04,.027,L-.06+j*.033,L-.037+j*.033,metal)
}

function band(s,glass,south){
  const f=room(s,C,south,pi),{post,k,q}=f,W=C-B,D=5.648
  const {left,entry}=bay(f,glass,W,D,3.721,'CB','乐队排练房',[5,2,'panel'],[],
    {h,floor:'terrazzo',skirting:0x474449})
  const charcoal=0x23242a
  percussion(f,3.018,-D+1.107)
  for(let j=0;j<2;j++){
    const x=1.582+j*.679,z=-D+1.884
    column(f,x,z,.019,.018,1.093,ink,7)
    post(x,z,.547,.049,.896,1.209,frame)
    for(let a=0;a<5;a++)for(let b=0;b<3;b++)post(x+(a-2)*.086,z+.027,.026,.013,.957+b*.077,.982+b*.077,metal)
    for(let i=0;i<3;i++)beam(k,q(x,z,.246),q(x+.254*Math.cos(i*2.09),z+.252*Math.sin(i*2.09),.013),.017,.017,ink)
  }
  amp(f,.884,-D+.487,false)
  amp(f,4.846,-D+.473,true)
  lounge(f,7.318,-D+.598,3.649,pi,charcoal)
  stringed(f,6.738,-D+1.294,0x37424c,true)
  stringed(f,7.386,-D+1.283,0x2c6991)
  stringed(f,8.008,-D+1.311,0xb26929,false,.622)
  piano(f,W-.511,-2.991,pi/2)
  cassette(f,4.378,-2.765,h)
  cassette(f,8.864,-2.765,h)
  for(let j=0;j<7;j++){
    const u=1.391+j*1.367
    post(u,-D+.081,.016,.026,.14,h,0xd7d1c5)
  }
  counterTable(f,6.553,-.581,2.372,.647,.806,0xe6d6b9)
  post(6.533,-.561,.919,.501,.811,.959,ink)
  for(let j=0;j<15;j++){
    const x=6.152+.056*j
    post(x,-.553,.019,.32,.959,.973,metal)
    post(x,-.637+.073*Math.sin(j*3),.036,.039,.973,.996,j%4?white:0xe08744)
  }
  k.passage('Minerva · CB rehearsal floor to piano',q(3.721,-.348),q(3.739,-2.47),q(6.718,-2.73),q(9.147,-2.74))
  k.flush('Minerva · CB percussion, strings and upright piano')
}
