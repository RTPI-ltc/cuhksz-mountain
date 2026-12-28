// Lower arcade, 135r and 155. The local origin is the camera with
// parallel walls rectified. +z points to the roof light. The coffee
// return shares the corner of the glazing with the main book display.
import {site,pi,signs,rectCorners} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {glassPair} from './passage-doors.js'
import {pot} from './quadrangle-shops.js'
import {beam,column} from './spatial.js'
import {collection} from './uchiyama-books.js'
import {coffeeRoom} from './uchiyama-coffee.js'

export const bookCorner=356.973
const L=-12.848,R=6.811,F=3.732,B=-11.259,A=-3.732,T=13.624
const door=-8.293,side=-7.681,coffee=6.228
const steel=0x524f4b,wood=0x9c6238,oak=0xc7915d,cream=0xf9efd8,light=0xfff9e7
const roof=4.202,slate=0x474137

function fascia(e,center,side){
  const {w}=e
  e.bar(0,w,3.137,4.496,0x684831,.246,-.087)
  const n=Math.round(w/.098)
  for(let j=0;j<n;j++){
    const u=j*w/n
    e.bar(u,u+.051,3.146,4.481,j%5===1?0xcfa472:oak,.102,.127)
  }
  if(side)e.sign(center-4.93,center+4.93,3.411,4.245,'内山书店  ·  百年文学会客厅','',
    {fg:'#fffdf2',serif:true,font:'800'},.242)
  else e.sign(center-1.93,center+1.93,3.386,4.267,'内山书店','',{fg:'#fffcf4',serif:true,font:'800'},.242)
}

// Upper lights and transoms are continuous across both windows. The
// door opens away from the shelves to preserve the narrow display aisle.
function windowWall(g,panes,m,name){
  const f=g.l,{k,q,post}=f,w=1.721,H=2.464
  const pane=(a,b,h,t)=>panes.push([q(a,0,h),q(b,0,h),q(b,0,t),q(a,0,t)])
  for(const [a,b] of [[0,m-w/2],[m+w/2,g.w]]){
    const n=Math.max(1,Math.round((b-a)/1.249))
    for(let j=0;j<=n;j++){
      const x=a+(b-a)*j/n
      post(x,0,.081,.135,-.031,3.154,steel)
      if(j<n)pane(x,x+(b-a)/n,.041,3.141)
    }
    for(const h of [.015,1.013])post((a+b)/2,0,b-a,.131,h,h+.089,steel)
  }
  for(const h of [H,3.089])post(g.w*.5,0,g.w,.138,h-.019,h+.064,steel)
  pane(m-w/2,m+w/2,H,3.128)
  const turn=edge(f,[m+1,0],[m-1,0]).l
  glassPair(name,90,{frame:steel,handle:[.841,1.693],radius:3.311})(turn,1,w,H)
  k.threshold(q(m,0,.031),f.angle,w-.157)
  post(m,.018,w-.084,.218,-.008,.026,metal)
  const exit=edge(f,[m+.236,-.094],[m-.236,-.094])
  exit.sign(0,.472,2.646,2.854,'安全出口','EXIT',{fg:'#f6ffe1',bg:'#30634d',font:'800'},.01)
}

function shell(f,panes){
  const {q,post,k}=f
  // 19.659 × 14.991 + 10.543 × 9.892 = 399 m² (publisher).
  for(const [a,b,c,d,cafe] of [[L,R,B,F,false],[A,R,F,T,true]]){
    const x=(a+b)/2,z=(c+d)/2,w=b-a,depth=d-c,corners=rectCorners(x,z,w,depth)
    k.region?.(f,corners,[],0)
    post(x,z,w,depth,-.162,-.019,metal)
    k.art.floor('bookStone',corners.map(p=>q(...p)),corners.map(([u,v])=>[u+.334,v]),cafe?0xfff7dc:0xf7d8b1,true)
    post(x,z,w,depth,roof,4.421,0x7b7162,metal,0,true)
  }
  post((L+R)/2,B+.075,R-L,.15,-.04,roof,wood)
  post(R-.084,(T+B)/2,.168,T-B,-.04,roof,0xe4dacb)
  post((A+R)/2,T-.066,R-A,.132,-.04,roof,milk)
  const front=edge(f,[L,F],[A,F]),sideWall=edge(f,[L,B],[L,F])
  const terrace=edge(f,[A,F],[A,T])
  for(const [e,a,b] of [[front,0,.876],[front,front.w-.561,front.w],[sideWall,0,.373],
    [sideWall,sideWall.w-.848,sideWall.w],[terrace,0,.795],[terrace,terrace.w-.2,terrace.w]]){
    e.bar(a,b,-.023,3.184,0xf0e6d3,.376,-.304)
  }
  // Narrow pier between the cashier windows and the historical band.
  sideWall.bar(8.752,9.535,.012,3.189,oak,.317,-.239)
  windowWall(edge(f,[L+.875,F],[A-.559,F]),panes,door-L-.875,'Uchiyama front')
  windowWall(edge(f,[L,B+.376],[L,F-.841]),panes,side-B-.376,'Uchiyama side')
  windowWall(edge(f,[A,F+.783],[A,T-.205]),panes,8.016-F-.783,'Uchiyama terrace')
  fascia(front,4.851)
  fascia(sideWall,8.167,true)
  fascia(terrace,5.182)
  const paper=edge(f,[door-2.035,F],[door-.929,F])
  paper.panel(.03,1.052,1.133,2.135,cream,.086)
  paper.sign(.084,.989,1.844,2.084,'内山书店','',{fg:'#5d3e25',serif:true},.097)
  for(let j=0;j<12;j++)paper.panel(.141,.671+(j%3)*.121,1.271+j*.044,1.282+j*.044,0x6e5e58,.103)
  post(door,-.983+F,1.831,1.89,.004,.016,0x887961)
  for(const m of signs)pot(f,door+m*1.413,F-.456)
  for(const [x,z] of [[L-.561,2.813],[L-.56,-10.701],[A-.712,5.075]])pot(f,x,z)
  // Backlit signs and houseplants are visible from the historic book aisle.
  const corner=edge(f,[L+.066,F-.464],[L+.066,F-.468-2.904])
  corner.bar(.302,2.713,.009,3.997,wood,.204)
  corner.sign(.417,2.556,2.031,2.873,'内 山 书 店','UCHIYAMA BOOKSTORE',
    {fg:'#392a20',bg:'#ffeac9',serif:true},.218)
  for(let i=0;i<16;i++)corner.panel(.362+i*.145,.438+i*.145,.048,1.98,i%2?oak:cream,.226)
  const feature=edge(f,[L+.974,F-.448],[L+2.918,F-.448])
  const banner=edge(feature.l,[feature.w,0],[0,0])
  banner.bar(.012,1.927,.019,3.128,oak,.128)
  banner.sign(.106,1.839,1.352,2.642,'新知青年','内山书店',{fg:'#503636',bg:'#f8edcd',serif:true},.147)
  // A timber display wraps the corner where the entrance glazing
  // returns to the cafe windows. Keep the short end leaf clear of it.
  post(-3.921,4.017,1.092,1.191,.012,2.916,0xdba874,wood)
  const wrap=edge(f,[-3.349,3.394],[-4.699,3.394])
  wrap.bar(.012,1.341,.015,2.891,0xd3a36a,.155)
  wrap.panel(.179,.669,1.001,1.464,0x963d29,.164)
  for(let j=0;j<11;j++){
    const x=.073+j*.105
    wrap.bar(x,x+.087,.483,1.068+.122*Math.cos(j*1.439),j%3===0?cream:wood,.347,.186)
  }
  const note=edge(f,[-4.803,F-.291],[-6.517,F-.291])
  note.sign(0,note.w,1.552,2.603,'博约书斋','文创礼品',{fg:'#3a261c',bg:'#fff3d5',serif:true},.036)
  const bar=edge(f,[-11.933,1.314],[-11.933,-.199])
  bar.bar(.032,1.453,.003,4.155,0x8d6032,.617)
  for(const j of [0,1,2,3])bar.panel(.071,1.409,.165+j*.933,1.011+j*.939,j%2?0xe4b779:0x453125,.636)
  for(let i=0;i<4;i++)post(-10.741+i*1.961,.745,1.931,1.067,3.209,3.322,0xfff5dc,light,0,true)
  for(const x of [-10.392,-9.279,-8.166,-7.053,-5.94,-4.827]){
    column(f,x,1.013,.218,3.168,3.226,slate,6,.218,true)
    column(f,x,1.013,.165,3.156,3.175,light,6,.165,true)
    f.diffuser(x,1.013,3.143,.277,.277,3.582,3.128,1.019)
    for(const z of [.609,1.409])post(x,z,.026,.026,3.297,roof,steel)
  }
}

function ceiling(f){
  const {q,k,post}=f
  for(const u of [-9.942,-7.648,-5.81,-1.55,.866,3.193,5.194]){
    const v=u<A?F:T
    post(u,(v+B)/2,.041,v-B,3.723,3.771,0x222023)
    for(let i=0;i<8;i++){
      const z=B+1.097+i*2.854
      if(z>v-.231||Math.hypot(u+3.66,z+6.553)<4.521)continue
      column(f,u,z,.062,3.533,3.734,0x2a2324,8)
      column(f,u,z,.049,3.512,3.541,light,8,.049,true)
      f.diffuser(u,z,3.49,.112,.121,3.411,3.379,1.321)
    }
  }
  for(const [x,a,b,wide,hue] of [[-8.211,B,F,.831,steel],[1.904,B,T,.898,0x8c7f6c],
    [4.253,B,T,1.036,0x687047],[-2.081,3.792,T,.947,0x666847]]){
    post(x,(a+b)/2,wide,b-a,3.514,3.919,hue,slate,0,true)
    for(let v=a+.421;v<b;v+=1.703)post(x,v,wide+.043,.029,3.479,3.963,frame,frame,0,true)
    for(const m of signs)post(x+(wide*.5+.094)*m,(a+b)/2,.058,b-a,3.758,3.825,m===1?steel:wood)
  }
  for(const x of [-1.713,1.993,4.182])for(const z of [-9.664,1.319,5.642,10.006]){
    if(x<0&&z<=F)continue
    post(x,z,.754,.752,3.41,3.74,cream,metal,0,true)
    for(let j=0;j<10;j++)post(x,z-.319+j*.071,.662,.043,3.396,3.429,slate,slate,0,true)
  }
  // Pale conduits over the ring fixtures cast fine lines across the concrete.
  for(const z of [-.949,-.717,.946,1.145])post(-2.213,z,10.714,.054,3.794,3.859,0x928e80)
  for(const x of [-1.481,-1.299,1.338]){
    post(x,-.679,.095,6.114,3.732,3.813,0xaa9580)
    for(const v of [-2.071,1.35])post(x,v,.135,.088,3.706,3.912,steel)
  }
  for(const [x,z,r,h] of [[-.118,.189,.652,3.447],[-1.485,1.322,.487,3.003],[-2.379,.178,.398,3.474],[.711,1.649,.372,3.238]]){
    for(let j=0;j<24;j++){
      const p=i=>q(x+Math.cos(i*pi/12)*r,z+Math.sin(i*pi/12)*r,h)
      beam(k,p(j),p(j+1),.032,.051,j%2===0&&r===.487?milk:light)
      if(j%8===0)beam(k,p(j),q(x,z,4.017),.009,.009,metal)
    }
    f.diffuser(x,z,h-.04,0,0,2.846,h-.146,.965)
  }
}

// The pickup uses the corner door in the side arcade. Both other
// approaches meet the same unobstructed aisle and the same low bar.
export function bookstore(s,panes){
  const f=site(s.k,[...s.p(344.125,29.45),s.angle+pi],s.y()+.032)
  const {q,k}=f
  k.art.sheen('bookStone',3.384,0xffd892,.374)
  shell(f,panes)
  ceiling(f)
  collection(f)
  coffeeRoom(f)
  const till=q(1.862,coffee)
  const path=[q(-8.394,-1.183),q(-2.837,-1.183),q(-.601,-1.183),q(-.601,1.761),q(1.862,3.621),till]
  k.passage('Uchiyama Books',s.q(362.124,29.45-side),q(L-1.345,side,-.032),
    q(L+1.539,side),q(-8.394,side),...path)
  k.passage('Uchiyama Books · roof light entrance',q(door,F+4.512,-.032),q(door,F+1.246,-.032),q(door,F-1.163),
    q(door,-1.183),...path.slice(1))
  k.passage('Uchiyama Books · to the centre of the hall',path[2],q(0,0))
  k.passage('Uchiyama Books · bypass the pickup',path[4],q(1.862,5.376))
  k.passage('Uchiyama Books · window tables',till,q(1.862,5.376),q(-1.752,5.376),
    q(-1.752,8.016),q(-1.752,10.741),q(-.113,10.741))
  k.passage('Uchiyama Books · terrace',q(A-2.793,8.016,-.032),q(A-1.119,8.016,-.032),q(A+1.158,8.016),q(-1.752,8.016))
  k.passage('Uchiyama Books · round shelves',q(-8.394,-1.183),q(-8.394,side),q(-7.136,-9.664),
    q(-7.208,side),q(-7.716,-3.651),q(-5.961,-2.33),q(.386,-2.33),q(.386,-6.203))
  k.flush('Uchiyama Books · exhibition, collecting counter and coffee tables')
}
