// The North Wing inscription is on the return, to the left of the
// entrance in the gallery photograph. The two residence bars meet at
// different angles. Meet the floors on a shared, mitred seam.
import {closedLeaf} from './minerva-thresholds.js'
import {pi} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {white,room} from './community-rooms.js'
import {pot} from './sports-fixtures.js'
import {lounge} from './library-fixtures.js'
import {turnstiles,vending} from './duan-desk.js'
import {entranceGlass} from './teaching-halls.js'
import {piercedPlan} from './slab.js'
import {cbFloor} from './minerva-cb.js'
import {quietRooms} from './minerva-quiet.js'
import {minervaGames} from './minerva-games.js'
import {minervaArts} from './minerva-arts.js'
import {northReturn} from './minerva-west.js'
import {minervaDesk} from './minerva-lobby.js'
import {datum,ochre,slab,liner,finishWall,glassWall,lightGrid,roundTable} from './north-rooms.js'

const H=3.421,L=-7.421,X=4.396,d=7.527,m=1.224
const west=-14.418,z=1.071,Z=3.597,A=10.561088,B=11.093029
const hinge=[-26.684,-27.239],north=-.709,south=1.812
function lobby(s,glass){
  const {k,q,post}=s
  slab(s,L,X,Z,d+.211,'polished',0,0xfff7e1)
  liner(s,L,X,Z,d,H)
  lightGrid(s,L,X,Z,d,H,5,2)
  const street=[]
  glassWall(s,street,[L,d],[-2.783,d],H)
  const g=glassWall(s,street,[-.796,d],[X,d],H,[[m+.796,2.072,'']],{height:2.467,outdoor:true})
  const panes=entranceGlass(k,street,'Minerva · north frontage')
  panes.material.userData.exteriorTint=.913
  g.bar(.001,g.w-.015,2.931,3.012,frame,.078,-.022)
  g.bar(1.331,2.751,2.619,2.894,0xd54a32,.065,.041)
  g.sign(1.354,2.722,2.633,2.877,'厚含书院','',{fg:'#ffe8bd'},.126)
  for(const u of [.182,3.623])g.bar(u,u+.017,.12,2.453,frame,.043,.018)
  const tag=edge(s,[-2.784,7.831],[-.796,7.831])
  tag.bar(-.027,2.008,-.119,H+.195,0x3c3839,.768,-.746)
  tag.panel(.005,1.985,.021,H,'basalt',.034)
  tag.sign(.187,1.741,1.583,2.796,'北区','NORTH',{fg:'#fffff8',font:'700'},.084)
  post(-.609,8.703,.567,1.74,-.158,H+.215,0x3d393a)
  post(X-.294,8.699,.625,2.461,-.166,H+.203,0x323036)
  finishWall(s,[L,d],[L,Z],H,white)
  finishWall(s,[X,Z],[X,d],H,ochre)
  finishWall(s,[2.261,Z],[X,Z],H,ochre)
  minervaDesk(s,-7.302,3.721,0,H)
  pot(s,-1.377,7.031,.804)
  turnstiles(s,m,4.451,pi,1)
  lounge(s,3.754,5.892,1.998,-pi/2,0x998eaf)
  roundTable(s,3.273,4.202,.359,.593)
  s.patch(m,6.671,2.144,1.479,'carpet',.014,0xb7babd)
  k.passage('Minerva · north front to desk',q(m,12.861,-.037),q(m,d),q(m,6.177),q(-2.544,6.177),q(-4.213,6.229))
  k.passage('Minerva · north card gate',q(m,6.349),q(m,4.42),q(m,2.334))
}
function landing(c,glass){
  const {post,k,q}=c
  // Complete the inside corner of the two residence bars. At the other
  // end of the corridor a glass return wraps a small yellow waiting bay.
  const L=-23.118,r=-15.632,z=-8.604
  const turn=[[-26.684,north],[L,z],[r,z],[r,north]]
  piercedPlan(c,turn,[],0,'polished',.229)
  c.base(turn,H,H+.115,white,white,true)
  const g=glassWall(c,glass,[L,z],[r,z],H)
  g.bar(-.043,g.w+.019,.034,.554,ochre,.175,-.056)
  finishWall(c,[r,z],[r,north],H,ochre)
  lightGrid(c,L,r,z,north,H,3,3)
  lightGrid(c,-24.666,L,-4.768,north,H,1,2)
  pot(c,L+.208,z+.591,1.134)
  pot(c,r-.708,z+.697,1.311)
  lounge(c,-19.772,z+1.136,3.689,pi,0xa39bbd)
  vending(c,-24.218,-2.169,.425-pi/2)
  const x=10.234,X=15.682,Z=-6.568
  slab(c,x,X,Z,north,'polished')
  liner(c,x,X,Z,north,H)
  lightGrid(c,x,X,Z,north,H,3,2)
  const a=glassWall(c,glass,[x,Z],[X,Z],H)
  const b=glassWall(c,glass,[X,Z],[X,north],H)
  a.bar(0,a.w,.03,.371,ochre,.152,-.041)
  finishWall(c,[x+.13,north],[x+.13,Z],H,ochre)
  pot(c,X-.886,Z+.977,1.281)
  pot(c,x+.62,Z+.759,1.176)
  // The closed return is visible on the axis of the quiet room.
  // Keep the noticeboard accessible along both sides of this bay.
  const returnWall=finishWall(c,[12.229,north],[13.861,north],H)
  closedLeaf(returnWall,.863,true)
  for(const x of [12.229,13.861])c.post(x,north-.357,.092,.727,.017,H,white)
  c.post(13.045,north-.727,1.728,.092,.017,H,white)
  // Portable bulletin board and silver legs on casters.
  const board=edge(c,[X-.424,Z+1.847],[X-.424,north-1.059])
  const w=board.w
  for(const u of [.188,w-.186]){
    board.bar(u-.037,u+.042,.102,2.293,frame,.048)
    board.bar(u-.041,u+.036,.066,.121,metal,.721,-.32)
    for(const j of [-.249,.302])board.bar(u-.039,u+.052,0,.1,frame,.057,j)
  }
  board.bar(0,w,.646,2.263,0xb8a3ae,.064,.041)
  board.bar(0,w,2.073,2.238,0xf5ab4f,.053,.067)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const u=.124+i*.664,h=.813+j*.423
    board.bar(u,u+.563,h,h+.396,[0xf2c896,milk,0x82bec5,0xec96a5][(i+j*3)%4],.019,.108)
    for(let t=0;t<5;t++)board.bar(u+.068,u+.401+j*.029,h+.114+t*.037,h+.127+t*.037,0x746472,.013,.127)
  }
  const w1=finishWall(c,[-23.22,south],[hinge[1],south],H,ochre)
  const w2=finishWall(c,[-15.701,south],[-20.66,south],H)
  w1.sign(.791,3.228,1.334,1.824,'北区大堂   →','NORTH WING',{fg:'#4c3a36'},.035)
  w2.sign(1.311,3.858,1.37,1.824,'B 栋      南区   →','SOUTH WING',{bg:'#453440',fg:'#ffefcf'},.038)
  k.passage('Minerva · corner window lounge',q(-21.937,.551),q(-21.937,-3.641),q(-18.356,-5.839))
  k.passage('Minerva · C1 window and noticeboard',q(13.144,.551),q(11.421,.551),q(11.421,-2.043),q(13.122,-4.956))
  k.flush('Minerva · glazed hall returns')
}
function link(s,c){
  const {k,q}=s
  const ramp=(s,outline)=>{
    piercedPlan(s,outline,[],0,'polished',.227)
    s.base(outline,H,H+.113,white,white,true)
  }
  ramp(s,[[west,z],[west,Z],[B,Z],[A,z]])
  ramp(c,[[hinge[0],north],[hinge[1],south],[15.682,south],[15.682,north]])
  lightGrid(s,west,A,z+.043,Z-.112,H,9,1,'panel')
  lightGrid(c,-26.817,15.65,north+.071,south-.071,H,15,1,'panel')
  finishWall(s,[west,Z],[west,z],H)
  finishWall(c,[15.682,north],[15.682,south],H)
  finishWall(s,[B,Z],[X-.014,Z],H)
  // A single route through the gates and the mitred link for all three
  // rooms. The last point is still in the open corridor.
  k.passage('Minerva · approach to C rooms',
    q(.624,16.776,-.037),q(m,12.861,-.037),q(m,d),q(m,6.349),q(m,4.42),q(m,2.334),
    q(10.822,2.334),c.q(-24.228,.551),c.q(-6.338,.551))
  k.passage('Minerva · approach to C gallery',
    c.q(-6.338,.551),c.q(3.02,.551),c.q(5.34,.551),c.q(5.34,-1.914),c.q(5.407,-2.469),c.q(6.575,-2.561))
  k.passage('Minerva · approach to C games',
    c.q(-6.338,.551),c.q(3.02,.551),c.q(3.02,3.088),c.q(1.465,3.528),c.q(1.493,4.538))
  k.passage('Minerva · approach to C heart',
    c.q(-6.338,.551),c.q(3.02,.551),c.q(5.34,.551),c.q(13.084,.551),c.q(13.084,3.039),
    c.q(13.583,3.691),c.q(13.43,4.336))
  k.passage('Minerva · between the offset doors',
    c.q(2.181,3.535),c.q(3.02,3.088),c.q(3.02,.551),c.q(5.34,.551),c.q(5.34,-1.914),c.q(5.407,-2.469),c.q(6.575,-2.561))
  k.passage('Minerva · north lobby to C corridor',
    q(-12.733,2.334),q(m,2.334),q(10.822,2.334),c.q(-24.228,.551),c.q(-6.338,.551),c.q(14.728,.551))
}
export function minervaNorth(angleWing,eastWing){
  const s=room(angleWing.s,0,0,0,datum),c=room(eastWing.s,0,0,0,datum)
  const {k}=s,glass=[]
  k.art.area('Minerva · north hall',.753)
  lobby(s,glass)
  link(s,c)
  k.flush('Minerva · north front desk, turnstiles and linking corridor')
  landing(c,glass)
  northReturn(s,glass)
  minervaArts(room(c,0,north),glass)
  minervaGames(room(c,0,south),glass)
  quietRooms(room(c,0,south),glass)
  const wells=cbFloor(c,glass,north,south)
  entranceGlass(k,glass,'Minerva · north doors')
  k.art.area('Northern residences')
  return wells
}
