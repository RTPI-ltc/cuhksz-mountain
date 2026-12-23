// CUHK-Shenzhen Combined Sports Hall. The exterior galleries are visible
// in the tour of the plaza and the track. The route between the two
// entrances, desk and storage is inferred from the sports department guide.
import {site,pi,signs} from './site.js'
import {edge,frame,milk,metal,concrete} from './envelope.js'
import {pivot} from './teaching-halls.js'
import {chair} from './hall-furniture.js'
import {entry,wall,lights,pot,analogClock,cream,ink} from './sports-fixtures.js'
import {column,beam} from './spatial.js'
import {stair} from './teaching.js'

const violet=0x523766,orange=0xc6743a
function row(s,l,r,z,h){
  const {k,q}=s
  const n=Math.round((r-l)/.526)
  s.post((l+r)*.5,z-.073,r-l,.103,h+.208,h+.282,metal)
  for(let i=0;i<n;i++){
    const x=l+(i+.5)*(r-l)/n
    const tone=[0x646976,0x767980,0x85858b,0x6f757f][(i+Math.floor(i/12))%4]
    const p=(u,v,h1)=>q(x+u,z+v,h+h1)
    const panel=(r,a,b,R,c,d,t)=>{
      k.quad(p(-r,a,b),p(r,a,b),p(R,c,d),p(-R,c,d),t)
    }
    for(const m of signs)k.quad(p(m*.138,-.201,.023),p(m*.138,-.042,.014),
      p(m*.138,.014,.413),p(m*.138,-.137,.423),frame)
    panel(.215,.167,.396,.224,.189,.451,tone)
    panel(.224,.189,.451,.217,-.186,.424,tone)
    panel(.217,-.186,.424,.212,-.252,.737,tone)
    panel(.212,-.252,.737,.161,-.26,.783,tone)
    panel(.162,-.262,.785,.153,-.259,.799,metal)
    panel(.077,-.257,.663,.079,-.26,.696,cream)
  }
}

export function stands(s,panes){
  const {k,q}=s
  const lo=21.2,hi=56.966
  // Lowered viewing bay with a front barrier low enough to see the touchline.
  for(let j=0;j<4;j++){
    const h=5.502-.303*j,z=12.97+j*1.19
    s.post((lo+hi)/2,z+.051,hi-lo,1.202,h-.426,h,0x989187,concrete,0,true)
    for(const [l,r] of [[21.48,29.11],[30.76,41.21],[42.964,53.34],[55.07,56.783]])row(s,l,r,z,h)
    for(const x of [29.936,42.088,54.225]){
      s.post(x,z-.242,1.592,.606,h-.085,h+.151,metal,0xdedbd4)
      s.post(x,z+.069,1.591,.045,h-.014,h+.031,0xa4935e)
    }
  }
  s.post(39.083,17.142,35.784,.782,4.156,4.594,concrete,milk,0,true)
  for(const [x,X,z,Z,y,Y] of [[lo,hi,17.434,17.434,4.564,5.788],
    [lo,lo,12.436,17.446,5.774,6.976],[hi,hi,12.435,17.446,5.774,6.976]]){
    lights(s,panes,[x,z],[X,Z],Math.round(Math.hypot(X-x,Z-z)/1.335),y,Y,.052,metal,false)
  }
  for(const [x,X] of [[-17.294,11.113],[11.234,20.972],[57.081,90.271],[90.392,113.54]]){
    const end=x<0
    lights(s,panes,[x,17.32],[X,17.32],Math.round((X-x)/1.462),5.876,end?10.199:7.062,.09,metal,false)
  }
  // The two breaks in the projected glass fascia are sightlines through
  // to the circulation strip above the seats.
  for(const [x,X] of [[11.029,21.19],[21.246,29.18],[30.685,41.346],[42.823,53.49],[54.96,56.967],[66.993,113.59]]){
    lights(s,panes,[x,12.326],[X,12.326],Math.round((X-x)/1.446),5.854,9.991,.078,frame,false)
  }
  for(const x of [29.94,42.086,54.219]){
    k.passage('Combined Sports Hall · viewing tiers',q(x,11.482,5.821),q(x,16.983,4.601))
  }
  k.flush('Combined Sports Hall · raked seating, aisles and glazing')
}

function grill(s,x,z,step,high,c,d){
  for(let j=0;j<21;j++){
    const f=(j+.3)/21
    const h=(high-.921)*f
    s.post(x+d*j*step,z,.147,.181,.86+h,high,c)
  }
}
function colourPanels(s){
  // Triangular screens at the outward stairs. At the two exposed edges
  // the pattern reverses, forming the coloured bow tie visible from afar.
  const e=edge(s,[18.76,-9.47],[5.397,-9.47])
  for(const [u,U,b,B,col] of [[0,13.362,.687,.687,0x746755],[0,13.362,5.227,5.227,0x9a885e],
    [0,0,.687,5.227,0x6f9427],[13.362,13.362,.687,5.227,0xd86028]]){
    s.k.triangle(e.l.q(u,.001,b),e.l.q(U,.001,B),e.l.q(6.681,.001,2.877),col)
  }
  for(let i=0;i<39;i++)e.bar(i*.348,i*.348+.051,.72,5.214,0x7d6860,.106,.009)
  grill(s,4.639,-12.16,.472,5.341,0xbd562e,-1)
  grill(s,18.944,-9.621,.486,5.298,0xa5b643,1)
  for(const [u,d] of [[18.955,1],[67.453,-1]])grill(s,u,14.226,.496,5.375,d<0?0x782a53:0xe3c153,d)
  s.post(12.261,-9.673,1.281,.243,2.682,3.319,frame)
  for(let i=0;i<6;i++)s.post(12.261,-9.812,1.257,.062,2.704+i*.101,2.738+i*.101,metal)
}
export function lockers(s,x,z,n,yaw=0){
  const u=site(s.k,[...s.p(x,z),s.angle+yaw],s.y(x,z))
  u.post(0,0,n*.413+.096,.544,.018,1.952,0xc4c6cb,milk)
  for(let j=0;j<n;j++)for(let i=0;i<4;i++){
    const cx=(j-(n-1)*.5)*.413,b=i*.448+.102
    const c=i===3?0x72abce:0xe0ded4
    u.post(cx,.286,.397,.057,b,b+.428,c)
    u.post(cx-.137,.322,.042,.038,b+.172,b+.226,frame)
    u.post(cx+.122,.315,.083,.027,b+.349,b+.384,metal)
  }
  u.post(0,.329,.293,.063,.927,1.343,frame)
  u.post(0,.369,.222,.031,1.066,1.292,0x7eafc2)
}

function desk(s,panes){
  const {k,post,q}=s
  const w=4.043
  post(-6.13,-2.339,w,.893,0,1.071,cream)
  post(-6.13,-2.339,w+.103,.93,1.074,1.119,0xe6dfd1)
  post(-6.13,-1.898,w-.03,.04,.079,.142,metal)
  post(-7.302,-2.41,.671,.196,1.143,1.548,frame)
  post(-7.302,-2.41,.101,.21,1.087,1.309,frame)
  post(-6.513,-2.451,.283,.179,1.128,1.422,0x94613b)
  chair(s,-7.299,-3.33,pi,0x514b52)
  const wsign=edge(s,[-8.47,-6.27],[3.93,-6.27])
  wsign.sign(.61,4.69,2.224,2.875,'综合运动馆','COMBINED SPORTS HALL',{fg:'#532f6f',bg:'#eeeae3'},.173)
  analogClock(wsign,8.393,2.568,.315)
  for(const [x,z] of [[-9.12,-2.168],[-3.788,-5.762],[3.27,-5.788],[3.236,6.123]])pot(s,x,z,1.114)
  for(const x of [-2.14,-.586]){
    post(x,-5.79,1.507,.908,.069,.376,0x4e4648)
    post(x,-6.093,1.507,.307,.393,.799,0x574849)
  }
  for(let i=0;i<4;i++){
    const x=-2.79+i*1.216
    post(x,.937,.197,1.262,.02,.981,metal)
    post(x,.937,.223,1.288,.954,1.016,ink)
    post(x,1.307,.111,.201,1.012,1.031,0x41ac78)
    if(i===0||i===3)post(x+(i===0?-.173:.173),.928,.46,.099,.281,.816,0x91b2be)
  }
  lockers(s,-14.624,4.687,9,-pi/2)
  const note=edge(s,[4.824,-.03],[4.824,6.92])
  note.sign(.894,4.367,2.327,2.692,'公 告 栏','BULLETIN BOARD',{bg:'#2c292e',fg:'#f7faf8'},.186)
  note.bar(.884,4.373,.989,2.326,0xc4c3bf,.082,.113)
  for(let j=0;j<6;j++){
    const x=1.046+.528*j
    note.bar(x,x+.453,1.456,2.169,milk,.018,.198)
    for(let l=0;l<8;l++)note.bar(x+.032,x+.379,1.601+l*.065,1.628+l*.065,l===7?violet:metal,.013,.218)
  }
  for(let i=0;i<33;i++)post(-14.923+i*.608,.679,.067,13.783,3.879,4.03,0xb59e80)
  for(const x of [-12.908,-7.276,-1.237,3.02])for(const z of [-4.24,.17,5.018]){
    s.diffuser(x,z,3.854,.37,.37,4.65,3.91,1.226)
  }
}
export function boxOffice(g,panes){
  const {k}=g
  const s=site(k,[...g.p(0,0),g.angle],55.11)
  const {q,post}=s
  colourPanels(g)
  post(-5.313,.837,20.688,14.917,-.607,-.024,concrete)
  s.patch(-5.35,.883,20.636,14.866,'granite',.002,0xe3ddcf)
  const a=-9.141
  entry(s,[-15.332,8.23],[4.824,8.23],a+15.332,4.042,4.45,'西门 1',1,cream,3.284)
  wall(s,[4.824,8.24],[4.824,-6.296],.27,-.051,4.45)
  entry(s,[-15.332,-6.313],[4.887,-6.313],16.282,2.064,4.29)
  const x=-15.332,z=-1.478
  lights(s,panes,[x,-6.309],[x,z-2.076],2,.079,3.34,.106,metal)
  lights(s,panes,[x,z+2.076],[x,8.25],5,.079,3.34,.106,metal)
  post(x,.898,.291,14.602,3.281,4.438,0x5b5557)
  pivot(site(k,[...s.p(x,z),s.angle-pi/2],55.11),panes,true)
  // A second glazed opening faces the running track.
  pivot(site(k,[...s.p(a,8.23),s.angle+pi],55.11),panes,true)
  desk(s,panes)
  stair(g,-12.066,6.593,5.82,4.537,10.267,3.212,-pi/2,0xafaaa4)
  for(const u of [-13.716,-10.42])g.rail([u,-3.71],[u,6.625],10.357,1.112,frame)
  g.rail([-13.721,6.625],[-10.411,6.625],10.357,1.1,frame)
  k.passage('Combined Sports Hall · north entrance',q(-22.871,z),q(-11.072,z),q(-11.069,3.54))
  k.passage('Combined Sports Hall · west entrance',q(-9.141,10.215),q(-9.141,4.087))
  k.passage('Combined Sports Hall · turnstiles',q(-9.09,4.836),q(-.962,4.836),q(-.962,-3.171),q(.949,-3.249),q(.949,-7.974))
  k.flush('Combined Sports Hall · reception and vermilion grille')
}
