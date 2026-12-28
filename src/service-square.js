// East arcade. The earlier C209 panorama looks straight at the stripe
// over the old store, beneath the glazed corner. The ATM looks towards
// the planted strip and the banners along the student residences.
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {pi,site} from './site.js'
import {museFrame} from './muse-grid.js'
import {lawson,bay,step} from './lawson.js'
import {cashRoom,cashZ} from './cash-room.js'
const trim=0x383b40,orange=0xc76943
export function shopRow(k){
  const s=site(k,museFrame,82.10),g=site(k,museFrame)
  // A single plate under the two upper wings and the arcade edge.
  s.post(-56.928,-85.984,43.888,30.998,4.538,4.841,0x807b70,concrete,0,true)
  s.post(-66.066,-85.863,25.626,31.164,-1.855,4.546,0x676459)
  s.post(-44.83,-72.978,17.029,7.273,-.476,4.549,0x868181)
  s.post(-44.831,-101.109,17.03,2.867,-.485,4.541,0x6a6761)
  const e=edge(s,[bay[0],-71.454],[bay[0],-102.313])
  s.post(-44.796,-88.024,17.053,6.147,-.354,4.544,0x68645e)
  const lobby=edge(s,[bay[0],-85.014],[bay[0],-91.157])
  lobby.curtain(.191,4.527,1,1.218,{trim,band:.12,light:0,openings:[lobby.doorCut(3.061,2.356,2.851,.201)]})
  lobby.door(3.061,2.356,2.851,.211,2,.218)
  lobby.sign(.471,5.678,3.342,4.089,'上 园 服 务 中 心','AMENITY CENTRE',{bg:'#383c40',fg:'#f3efe7',serif:true},.337)
  for(const [a,b] of [[.01,5.67],[13.321,13.784],[19.518,20.679],[28.462,30.772]]){
    e.panel(a,b,.106,4.542,'basalt',.053)
    e.bar(a,b,.113,.442,metal,.19)
    if(b-a>1.7)e.panel(a+.206,b-.211,.923,3.838,'louver',.131)
  }
  for(const z of [-73.163,-76.431,-85.017,-91.64,-99.597]){
    s.post(-35.074,z,.621,.526,-.371,4.534,orange)
    s.post(-35.074,z,.684,.572,.1,.761,0x4b5253)
    s.post(-34.756,z,.051,.382,.734,4.389,0xd37547)
  }
  s.post(-34.859,-86.768,1.629,30.831,4.521,4.774,0x4c4e4d,milk,0,true)
  for(let j=0;j<14;j++)s.diffuser(-34.796,-72.655-j*2.153,4.513,.219,.194,2.95,4.508,.93)
  s.post(-34.317,-85.856,4.38,30.98,-.241,.194,concrete)
  s.patch(-34.337,-85.856,4.344,30.88,'porcelain',.207,0xd7d1c6)
  g.path([[-32.158,-104.398],[-32.199,-101.295],[-32.19,-75.298]],1.183,'ash',.199)
  g.path([[-79.196,-102.568],[-60.437,-103.252],[-33.188,-103.458]],2.488,'granite',.209)
  // Ground-level access continues west behind the return. Pick up at the
  // east doors. The two rows are independent rooms on the same pavement.
  const n=edge(s,[-36.412,-101.684],[-78.911,-101.684])
  n.panel(0,n.w,-.684,4.527,'basalt',.022)
  for(let j=0;j<17;j++){
    const u=j*2.469
    n.bar(u,u+.217,-.441,4.566,0x545755,.142)
    n.panel(u+.317,u+2.208,2.195,4.122,'louver',.114,0x757679)
  }
  for(const u of [-78.32,-70.631,-63.737,-56.792,-49.925,-42.896])g.light(u,-104.662,4.298)
  k.flush('P · east arcade under the glazed roof')
  lawson(g)
  cashRoom(g)
  const p=(u,v)=>s.q(u,v,.204)
  k.passage('P · plaza to ATM',p(-19.55,-89.77),p(-27.518,-90.615),p(-31.109,cashZ),
    s.q(bay[0]+2.911,cashZ,.22))
  k.passage('P · plaza to convenience store',p(-19.55,-89.77),p(-26.641,-89.512),
    p(-30.034,-88.337),p(-32.379,-88.21))
  k.passage('P · walk from the ATM to Lawson',p(-33.386,cashZ),p(-32.467,cashZ),
    p(-32.456,bay[1]),p(-34.871,bay[1]))
}
