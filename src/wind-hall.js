// B1 commercial wing. Wall and grille dimensions are estimated from
// the sunken court panorama and the restaurant interior (192 and 285).
import {windowsAndRails,snacks,sink} from './wind-kitchen.js'
import {seating} from './wind-seats.js'
import {rectCorners} from './site.js'
import {column} from './spatial.js'
import {aircon} from './food-hall.js'
import {slatCeiling} from './dining-fittings.js'
import {frame,milk} from './envelope.js'
import {partition,room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'

export function windHall(l){
  const f=room(l,0,0,0,.09),{post,patch,k,q}=f
  const panes=[],top=3.615
  post(-51.56,21.293,31.746,23.532,-1.755,-.041,0x807c73)
  patch(-51.56,21.293,31.739,23.532,'windStone',0,0xfff9f0)
  post(-51.605,21.29,31.64,23.561,top,4.52,milk,0xbfb9b6,0,true)
  patch(-51.605,21.29,31.64,23.56,'mosaic',4.644)
  for(const z of [9.659,32.956])post(-51.605,z,31.601,.194,-.091,top,milk)
  post(-67.218,21.294,.18,23.446,-.221,top,milk)
  const door=partition(f,panes,[-35.773,33.041],[-35.773,9.523],3.091,[[12.297,2.73,'']],false,2.545)
  door.bar(.003,door.w,3.015,3.634,milk,2.254,-.087,milk,true)
  door.bar(.003,door.w,3.634,4.573,0x49474a,2.211,-.06,milk,true)
  door.bar(.003,door.w,4.574,5.874,0x38363c,.354,1.807)
  door.panel(.016,door.w,3.621,5.867,'basalt',2.167)
  door.l.patch(door.w/2,1.118,door.w,2.267,'mosaic',4.642)
  door.sign(8.162,16.355,2.99,3.616,'东 南 西 北 风','',{fg:'#fff9eb',bg:'#264639'},2.22)
  for(const p of [1.451,7.258,17.244,22.468]){
    door.l.post(p,1.531,.46,.495,.021,3.023,0x47464a)
    door.l.diffuser(p+.612,1.054,2.985,.231,.218,4.511,2.934,.632)
  }
  k.threshold(q(-35.773,20.744),door.l.angle,2.73)
  k.passage('Wind · B1 plaza through glass doors',q(-32.913,20.744),q(-38.22,20.744))
  k.region?.(f,rectCorners(-51.573,21.29,31.464,23.246),[],0)
  const s=room(f,-49.694,17.281)
  const stalls=windowsAndRails(s,panes)
  sink(s)
  stalls.push(snacks(s,panes))
  k.flush('Wind · serving line')
  slatCeiling(s,-1.917,4.696,31.409,21.604,3.206,0xb89779,0,.154)
  // Two cassettes above the queues, with strip lighting between them.
  for(const [u,v] of [[1.665,-2.456],[-2.524,-2.559],[1.829,2.637],[-1.834,2.826]])
    aircon(s,u,v,3.176)
  for(const z of [-2.926,2.729])for(const x of [-1.463,.302,3.471,6.436,9.894,12.124]){
    if(z>0&&x<-.76)continue
    s.post(x,z,1.112,.103,3.124,3.179,0xd3b77a,milk,0,true)
    s.diffuser(x,z,3.121,1.089,.082,4.122,3.094,1.065)
  }
  s.post(4.371,-4.491,18.832,2.398,3.133,3.252,0xd49768,0xf2c490,0,true)
  s.post(4.371,-3.266,18.832,.069,3.125,3.216,0x9c674b)
  for(const [x,z] of [[-1.37,-2.635],[-.019,-2.623],[4.442,2.318],[8.184,-3.46]]){
    column(s,x,z,.101,3.077,3.206,0xefeeea,10,.126,true)
    column(s,x,z,.039,3.039,3.077,frame,9,.071,true)
  }
  kioskGlass(s)
  seating(s,panes)
  k.flush('Wind · dining floor and circular booths')
  entranceGlass(k,panes,'Wind · glazing')
  const cross=s.q(11.474,-.568)
  const doorPath=[q(-38.22,20.744),cross]
  k.passage('Wind · entrance and cross aisle',...doorPath,s.q(-1.991,-.568))
  for(const stall of stalls){
    const {x,label}=stall
    const queue=stall.points||[s.q(x,-.568),s.q(x,-2.309),s.q(x,-4.317)]
    stall.points=[...doorPath,...queue]
    k.passage('Wind · glass entrance to '+(stall.n===4?'Nanyang counter':label),...stall.points)
  }
  return stalls
}

// Cream vinyl seen from behind at the end of the right-hand queue.
// A bowl and an arch are broken up by the existing window mullions.
function kioskGlass(s){
  const {q,k,post}=s,X=13.837
  const stamp=k.art.illustration('Wind · frosted vinyl',512,304,g=>{
    g.fillStyle='#f1d99f'
    g.beginPath()
    g.moveTo(22,301);g.lineTo(22,16);g.lineTo(218,16);g.lineTo(218,301)
    g.fill()
    g.beginPath()
    g.moveTo(239,301);g.lineTo(239,156);g.bezierCurveTo(234,12,427,12,432,156)
    g.lineTo(432,198);g.lineTo(399,198);g.lineTo(399,155);g.bezierCurveTo(399,96,310,96,310,155)
    g.lineTo(310,301);g.fill()
    g.fillRect(395,152,88,19)
    g.beginPath();g.arc(433,201,49,0,Math.PI);g.fill()
    g.fillRect(413,250,42,11)
    for(let j=0;j<3;j++)g.fillRect(410+j*19,93,8,48)
  })
  stamp([q(X,-3.877,.019),q(X,.224,.019),q(X,.224,2.365),q(X,-3.877,2.365)])
  post(13.408,-.165,.429,.383,.006,.739,frame)
  post(13.405,-.16,.446,.391,.733,.771,0xad9233)
  post(13.194,-.161,.026,.232,.477,.596,0x201f23)
}
