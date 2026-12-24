// Junction in the 182 overhead view and two faces of 188. Use the first
// crossing as the origin with +x pointing in the direction of the gate.
import {site,pi,signs,between,arc} from './site.js'
import {turf} from './grade.js'
import {arrow} from './streetscape.js'
import {pedestrianSign,speedTable} from './upper-crossings.js'
import {breakPaint} from './road-paint.js'
import {guide} from './campus-board.js'
import {parkedBikes} from './bike-park.js'
import {column} from './spatial.js'
const ochre=0xebbb51,white=0xf5f4ed,iron=0x414046
function junction(g){
  const base=[-.326,11.751]
  const curve=r=>[[-.326-r,23.176],[-.326-r,13.668],...arc(...base,r,r,pi,pi*1.5,16),
    [4.987,11.751-r],[21.545,11.884-r],[35.967,12.326-r],[47.316,12.68-r]]
  const kerb=curve(7.312),inner=curve(4.822)
  breakPaint(g,-4.011,4.641,29.61,16.73)
  // Connect the two crossings with an accessible, rounded pavement.
  // Do not put a step or a vertical post across either lowered kerb.
  g.fill([...kerb.slice(2,19),[-.317,3.749],[-8.169,3.627],[-8.167,11.767]],'asphalt',.223,0xe6e6e9)
  g.fill([...kerb,...inner.slice().reverse()],'sand',.225,0xedd8bb)
  g.path(curve(7.606),.102,ochre,.261)
  g.path(curve(4.87),.134,'granite',.247)
  for(let i=1;i<kerb.length;i++){
    const a=kerb[i-1],b=kerb[i],drop=i<3||i===19
    g.kerb(a,b,.182,.13,drop?.248:.337,0x949391,0xc1beb9)
    if(i%4===0||i>=19)g.stripe(a,inner[i],.072,'granite',.256)
  }
  g.path(curve(6.112).slice(1),.316,'guideBrick',.249, false,0xf7dfaa)
  for(const [x,z,yaw] of [[.047,4.885,0],[-7.188,13.728,pi/2]]){
    g.patch(x,z,3.206,.461,'guideBrick',.245,0xffdf9f,yaw)
  }
  for(let i=0;i<4;i++)g.patch(-9.671,7.364+i*.82,.441,.441,ochre,.254)
  for(const x of [-7.788,-1.971,4.582])g.patch(x,0,2.017,.124,white,.258)
  arrow(g,-7.989,1.848,0)
  arrow(g,-7.989,-1.921,0,1)
  for(let i=0;i<3;i++)g.patch(6.552+.594*i,-2.261,.29,3.92,ochre,.265)
  speedTable(g,10.616,.163,8.672,pi*.5)
  pedestrianSign(g,-7.342,19.183,pi)
}
function mapPanel(g,items,roads){
  const x=-4.067,z=14.762
  const s=site(g.k,[...g.p(x,z),g.angle+pi*.585],g.y(x,z)+.324)
  const {post,q}=s
  for(const i of signs){
    post(i*1.383,0,.099,.129,-.371,2.384,iron)
    post(i*1.383,0,.166,.188,-.154,.086,iron)
  }
  post(0,0,2.776,.134,.829,2.321,0x44444b)
  post(0,0,2.787,.157,.776,.891,0xaaa7a3)
  post(0,0,2.786,.178,2.268,2.461,0x4d4667)
  for(let j=-6;j<=6;j++)post(j*.214,0,.217,.161,2.445,2.48+.107*(1-j*j/38),0x4d4667)
  guide(g.k,items,roads,3)([q(-1.283,.083,.912),q(1.283,.083,.912),q(1.283,.083,2.245),q(-1.283,.083,2.245)])
  const r=site(g.k,[...g.p(-4.028,11.959),g.angle+pi*.673],g.y(-4.028,11.959))
  for(const i of signs)r.post(i*.379,0,.053,.064,-.104,1.653,0x613b28)
  r.post(0,0,.784,.092,.446,1.667,0x693f29)
  r.sign([-.33,.064],[.33,.064],1.241,1.561,'上园','UPPER CAMPUS',{fg:'#fff5d6'})
  for(let i=0;i<6;i++)r.panel([-.29,.066],[.31-i%3*.082,.066],1.133-i*.059,1.15-i*.059,0xc8b493)
  column(g,-4.219,17.339,.091,-.291,4.286,0xc4c4c6,10,.063)
  g.post(-4.227,17.314,.21,.156,3.356,3.738,0xb5b4b3)
  g.post(-4.351,17.314,.42,.068,4.121,4.187,0xd3d3cf)
  g.post(-4.587,17.314,.269,.21,4.066,4.247,0xeaeaea)
}


export function parcelCorner(k,m,items,roads){
  const grid=[...m.p(44.516,-126.214),m.angle-.289],g=site(k,grid)
  junction(g)
  mapPanel(g,items,roads)
  green(g,grid)
  parkedBikes(m,[59.121,-119.927],[62.372,-119.962],4,.178,4,[1])
  k.flush('College Stop · mail room verge, two crossings and pedestrian map')
}
function green(g,grid){
  const lo=x=>6.942+Math.max(0,x-4.121)*.033+Math.max(0,Math.min(4.832,-x))**2*.113
  const hi=x=>x<6?22.633:x<9?22.633-(x-6)*3.999:10.636+Math.max(0,x-12.018)*.269
  const height=(x,z)=>{
    const t=Math.max(0,Math.min(1,(z-lo(x))/(hi(x)-lo(x))))
    const y=.146+.707*Math.sin(t*Math.PI)*Math.max(0,Math.min(1,(x+3.114)/5.217,(36.122-x)/7.65))
    return g.y(x,z)+y
  }
  const h=site(g.k,grid,height)
  const p=(x,t)=>[x,lo(x)*(1-t)+hi(x)*t]
  for(let j=-5;j<37;j++)for(let i=0;i<6;i++){
    const x=i/6,y=(i+1)/6
    const P=[p(j,x),p(j,y),p(j+1,y),p(j+1,x)]
    turf(g.k,P.map(a=>h.q(...a)),P,0xe6e3b7)
  }
  for(const [i,[x,z,r]] of [[.522,13.326,2.995],[3.994,10.435,2.71],[16.823,9.546,2.33],
    [23.847,8.844,2.413],[30.679,8.727,2.847]].entries()){
    h.tree(x,z,r,.447+i*.104,2,-.138)
    for(const j of signs)h.post(x+j*.542,z,.061,.067,-.067,1.312,0x665b42)
    h.post(x,z,1.158,.079,1.245,1.299,0x645542)
  }
}
