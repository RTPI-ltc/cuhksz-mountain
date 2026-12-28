// SW-facing side of the Muse C podium. The door is at (0,0) and the
// drain runs across the walking line (campus panorama 33712848).
import {beam,column} from './spatial.js'
import {edge,frame,milk} from './envelope.js'
import {signs,pi} from './site.js'
import {groundcover} from './border.js'

const ash=0xbab2a4,ivory=0xece7db,bronze=0x83532c
function bench(s,x,z,a=0){
  const {post,k}=s,p=(u,v)=>k.point(x,z,u,v,a)
  post(x,z,3.076,.711,-.069,.414,ash,ivory,a)
  for(const j of signs){
    post(...p(1.397*j,0),.298,.715,.414,.463,ivory,ivory,a)
    post(...p(1.509*j,0),.028,.719,.05,.466,0xd1cbbf,ivory,a)
  }
  for(let j=-3;j<=3;j++)post(...p(0,j*.098),2.463,.088,.409,.461,bronze,j%2?0x885c43:0x855339,a)
  for(const u of [-.859,.859])post(...p(u,0),.234,.556,-.133,.077,frame,frame,a)
}

function sapling(s,x,z,r){
  s.post(x,z,1.461,1.479,-.181,.056,ash,0x82735e)
  s.patch(x,z,1.289,1.307,'lawn',.071,0x948f72)
  const [X,Y,Z]=s.q(x,z,.072)
  s.k.plant(X,Z,r,.46,2,Y)
  for(let j=0;j<3;j++){
    const a=2*pi*j/3+.84,at=(d,h)=>s.q(x+d*Math.cos(a),z+d*Math.sin(a),h)
    beam(s.k,at(1.374,.021),at(.084,2.27),.058,.069,0x365d45)
    beam(s.k,at(.565,1.414),at(.408,1.697),.065,.074,0x94ad88)
  }
  column(s,x,z,.202,2.196,2.282,0x5c4835,9)
  groundcover(s,x,z,1.173,1.147,.159,10,.065)
}

export function restaurantApron(s){
  const {patch,post,k,q}=s
  patch(-.485,5.82,11.839,60.183,'museApron',-.009,0xfffaf4,pi/2)
  patch(-1.514,3.016,.704,6.169,'granite',.018,0xbabbb8)
  patch(-.32,5.9535,60.57,.491,'granite',.024,0xc0bdb9)
  // The slots are perpendicular to the trench. Break the metal surround
  // at slab joints and put the continuation in the same material.
  for(let i=-15;i<=14;i++){
    const x=i*2.01+.078
    patch(x,5.9535,1.996,.461,'museDrain',.034,0xd3d5d6)
    patch(x+1.002,5.9535,.012,.464,0x6d6967,.036)
  }
  for(const x of [-14.621,6.277,15.388])patch(x,5.82,.224,11.813,'granite',.022)
  bench(s,.302,8.158)
  bench(s,9.122,7.783)
  bench(s,-12.335,8.072)
  for(const [x,r] of [[-4.783,3.48],[4.821,3.626],[14.318,3.092]])sapling(s,x,10.495,r)
  // The outer edge of the paving meets the single service drive.
  patch(-.365,11.779,59.613,.186,'granite',.036)
  const fascia=edge(s,[-28.857,2.182],[28.955,2.182])
  fascia.bar(.02,fascia.w,3.836,4.537,ivory,.228,-.082,ivory,true)
  fascia.panel(.023,fascia.w,3.849,4.505,'terrazza',.152,0xe4ded6)
  post(0,1.048,57.749,2.321,4.094,4.238,0xd7ceba,ivory,0,true)
  for(const x of [-26.785,-12.682,-4.751,1.158,12.682,22.084]){
    post(x,1.037,.203,2.244,3.852,4.118,0xd5cab2,ivory,0,true)
  }
  k.passage('Muse · terrace drain to the two doors',q(-21.57,6.717,.012),q(.012,6.717,.012),q(16.009,6.717,.012))
  k.flush('Muse · porch, lamps, linear drain and stone seats')
}
