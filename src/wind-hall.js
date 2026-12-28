// B1 commercial wing. Wall and grille dimensions are estimated from
// the sunken court panorama and the restaurant interior (192 and 285).
import {storey} from './north-levels.js'
import {windowsAndRails,snacks,sink} from './wind-kitchen.js'
import {seating} from './wind-seats.js'
import {rectCorners} from './site.js'
import {windCeiling,windPaving} from './wind-ceiling.js'
import {glassPair} from './passage-doors.js'
import {frame,milk} from './envelope.js'
import {partition,room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'

export function windHall(l){
  const f=room(l,0,0,0,.09),{post,patch,k,q}=f
  const panes=[],top=3.615
  post(-51.56,21.293,31.746,23.532,-1.755,-.041,0x807c73)
  const s=room(f,-49.694,17.281)
  windPaving(s)
  post(-51.605,21.29,31.64,23.561,top,storey-.09,milk,0xbfb9b6,0,true)
  patch(-51.605,21.29,31.64,23.56,'northPavers',storey+.034)
  for(const z of [9.659,32.956])post(-51.605,z,31.601,.194,-.091,top,milk)
  post(-67.218,21.294,.18,23.446,-.221,top,milk)
  const door=partition(f,panes,[-35.773,33.041],[-35.773,9.523],3.091,[
    [10.595,2.181,'',glassPair('Wind dining',90,{handle:[.711,1.709]})],
    [13.006,2.181,'',glassPair('Wind queue',90,{handle:[.711,1.709]})]
  ],false,2.24,0x292c2e)
  airCurtains(door.l)
  door.bar(.003,door.w,3.015,3.634,milk,2.254,-.087,milk,true)
  door.bar(.003,door.w,3.634,storey-.037,0x49474a,2.211,-.06,milk,true)
  door.bar(.003,door.w,storey-.036,storey+1.264,0x38363c,.354,1.807)
  door.panel(.016,door.w,3.621,storey+1.257,'basalt',2.167)
  door.l.patch(door.w/2,1.118,door.w,2.267,'northPavers',storey+.032)
  door.sign(8.162,16.355,2.99,3.616,'东 南 西 北 风','',{fg:'#fff9eb',bg:'#264639'},2.22)
  for(const p of [1.451,7.258,17.244,22.468]){
    door.l.post(p,1.531,.46,.495,.021,3.023,0x47464a)
    door.l.diffuser(p+.612,1.054,2.985,.231,.218,4.511,2.934,.632)
  }
  for(const z of [20.035,22.446]){
    k.threshold(q(-35.773,z),door.l.angle,2.181)
    k.passage('Wind · B1 plaza through glass doors '+z,q(-32.913,z),q(-38.22,z))
  }
  k.region?.(f,rectCorners(-51.573,21.29,31.464,23.246),[],0)
  const stalls=windowsAndRails(s,panes)
  sink(s)
  stalls.push(snacks(s,panes))
  k.flush('Wind · serving line')
  windCeiling(s)
  kioskGlass(s)
  seating(s,panes)
  k.flush('Wind · dining floor and circular booths')
  entranceGlass(k,panes,'Wind · glazing')
  const cross=s.q(11.474,-.568)
  const doorPath=[q(-38.22,20.035),cross]
  k.passage('Wind · entrance and cross aisle',...doorPath,s.q(-1.991,-.568))
  for(const stall of stalls){
    const {x,label}=stall
    const queue=stall.points||[s.q(x,-.568),s.q(x,-2.309),s.q(x,-3.997)]
    stall.points=[...doorPath,...queue]
    k.passage('Wind · glass entrance to '+(stall.n===4?'Nanyang counter':label),...stall.points)
  }
  return stalls
}

// Two distinct pairs of glass doors share a central post. On the
// inside each pair has a white air curtain just below the transom.
function airCurtains(l){
  const {post,sign}=l
  for(const x of [10.595,13.006]){
    post(x,-.086,2.207,.046,2.226,3.106,0x282729)
    post(x,-.227,2.106,.269,2.251,2.493,0xf0ece2)
    for(let i=0;i<6;i++)post(x,-.369,1.94,.016,2.304+.025*i,2.321+.025*i,0x6d6a64)
    post(x,-.375,.047,.02,2.297,2.472,0xedeae2)
    post(x,-.236,1.842,.146,2.243,2.252,0x736d63)
    post(x,-.382,.022,.026,2.317,2.328,0xa2da6e)
  }
  const u=11.8
  post(u,-.032,.203,.195,.003,3.121,0x272628)
  sign([u+.202,-.151],[u-.202,-.151],2.526,2.708,'安全出口','EXIT',{bg:'#28754b',fg:'#f1f9b0'})
  post(u,-.129,.429,.035,2.516,2.719,0xf5fae6)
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
  stamp([q(X,-3.477,.019),q(X,.538,.019),q(X,.538,2.193),q(X,-3.477,2.193)])
  post(13.408,-.165,.429,.383,.006,.739,frame)
  post(13.405,-.16,.446,.391,.733,.771,0xad9233)
  post(13.194,-.161,.026,.232,.477,.596,0x201f23)
}
