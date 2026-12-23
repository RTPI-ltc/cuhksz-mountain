// Duan west wing. VR 193 f/r locates the visitor and study glazing on
// opposite sides of the passage. The office and seminar room footprints
// beyond them and the connection to the west desk are reconstructed.
import {pi,signs} from './site.js'
import {room,white,black} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'
import {pot,lights} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {lounge,pad} from './library-fixtures.js'
import {flowers} from './dili-quiet.js'
import {column} from './spatial.js'
import {datum,ochre,graphite,pine,slab,liner,finishWall,sill,glassWall,lightGrid,counterTable,roundTable,tv} from './north-rooms.js'
import {desk,kiosk,vending,roster,turnstiles,waiting} from './duan-desk.js'
import {westWindows} from './duan-visitor.js'

const L=-18.162,R=-15.093,H=3.416,blue=0x52879c
function study(s,panes,left){
  const {post,q,k}=s
  // A104. Yellow window film along the street, cubicles on the
  // short walls and a common table under the centre row of lights.
  const inside=left+.157
  finishWall(s,[inside,-.615],[inside,-8.183],H,white)
  finishWall(s,[L,-.61],[inside,-.61],H,white)
  const wall=glassWall(s,panes,[L,-.61],[L,-8.181],H,[[1.914,1.651,'A104  自习室']],{outdoor:true})
  wall.bar(.001,1.033,.014,1.084,white,.072,-.155)
  wall.bar(3.074,7.522,.014,1.084,white,.072,-.155)
  for(let i=0;i<6;i++){
    const z=-1.337-i*1.109
    counterTable(s,inside+.464,z,.814,1.091,.753,pine)
    chair(s,inside+1.194,z,-pi/2,black)
    post(inside+.487,z-.544,.85,.044,.031,1.313,0xd7ad68)
    post(inside+.076,z,.072,1.066,.723,1.293,0xf0c57a)
    post(inside+.131,z,.061,.21,.797,.881,white)
    if(i%2)pad(s,inside+.642,z-.114,.756,0xbd7555,pi/2)
  }
  for(let i=0;i<4;i++){
    const x=-23.845+i*1.171
    counterTable(s,x,-5.359,1.158,1.51)
    for(const j of signs)chair(s,x,-5.359+j*1.081,j>0?0:pi,0xc5c6ba)
  }
  post(-22.077,-5.358,4.696,.021,.718,.821,0xac8c56)
  lightGrid(s,inside+.201,L-.31,-8.07,-.675,H,3,2,'panel')
  for(const u of [-20.092,-23.816])post(u,-4.433,.018,7.451,H-.016,H+.016,0x958e7e)
  k.passage('Duan A104 · study table',q(L+1.362,-2.524),q(L,-2.524),q(-21.434,-2.524),q(-23.789,-2.524))
}

function seminar(s,panes,left){
  const {k,post,q}=s,z=5.961
  s.patch((L+left)/2,2.715,L-left-.192,6.279,'blondeOak',.014)
  // A103 in the west corner. Black-framed window towards the road,
  // wood lower wall, full-height shelving and the sliding whiteboard.
  const front=glassWall(s,panes,[L,z],[L,-.61],H,[[5.074,1.548,'A103  研讨室']],{outdoor:true})
  front.bar(.026,1.18,.02,H,graphite,.184,-.064)
  tv(s,L-.416,3.916,1.632,1.956,-pi/2,true)
  const side=edge(s,[left+.028,z],[left+.028,-.618])
  sill(side,panes,.905,4.075,.284,3.238,2,graphite,true)
  for(const [a,b,y,Y] of [[0,.907,0,H],[4.071,side.w,0,H],[.904,4.076,0,.281],[.904,4.076,3.232,H]]){
    side.bar(a,b,y,Y,white,.174,-.04)
  }
  const back=finishWall(s,[L,z],[left,z],H,white,{wood:true})
  const e=edge(s,[left+.121,-.477],[L,-.477])
  e.bar(0,e.w,.064,2.21,pine,.021,-.016)
  e.panel(0,e.w-.038,.083,2.2,'maple',.011)
  // Shallow bookcase on the meeting side of the divider.
  const x=-21.041
  for(const u of [x-1.39,x,x+1.39])post(u,5.638,.049,.51,.009,2.359,milk)
  for(let i=0;i<6;i++)post(x,5.636,2.81,.521,.011+i*.463,.046+i*.463,milk)
  for(let i=0;i<11;i++){
    const u=x-.926+.162*i
    post(u,5.641,.106,.201,1.435,1.662+(i%3)*.035,[0xc08342,0xe1e2d2,0x547774][i%3])
  }
  for(let j=0;j<3;j++)back.bar(6.011+.45*j,6.032+.45*j,.538,2.971,0xb0926d,.016,.038)
  e.bar(1.68,5.08,.733,2.195,frame,.162,.037)
  e.panel(1.726,5.035,.774,2.14,0xf8f7e8,.212)
  e.bar(1.946,4.823,.783,.825,metal,.133,.189)
  for(let i=0;i<4;i++)e.bar(3+i*.183,3.137+i*.183,.821,.84,i%2?black:blue,.027,.251)
  counterTable(s,-21.03,3.577,2.815,1.141,.771,0x985c39)
  for(let i=0;i<3;i++)for(const j of signs)chair(s,-21.985+.943*i,3.577+j*.877,j>0?0:pi,0xaa7549,true)
  post(-20.93,3.58,.363,.177,.769,.784,graphite)
  roundTable(s,-24.309,1.883,.636,.747)
  for(const i of signs)chair(s,-24.301,1.861+i*.921,i>0?0:pi,0xb98253,true)
  flowers(s,-24.212,1.971,.75,0x70a44e)
  pot(s,left+.71,.377,1.341)
  pot(s,left+.708,5.001,1.126)
  for(const x of [-23.513,-21.416])post(x,2.631,.047,6.411,H-.037,H+.01,0xc8c6bb)
  lightGrid(s,left+.26,L-.12,-.394,z-.141,H,3,2,'strip')
  k.passage('Duan A103 · seminar',q(L+1.38,.887),q(L,.887),q(-21.834,.887),q(-22.983,1.628))
}

function visitor(s,panes){
  const {post,k,q}=s
  const back=-.687,right=-9.11
  s.patch((R+right)/2,-4.413,right-R-.056,7.428,'officeCarpet',.014)
  glassWall(s,panes,[R,-8.182],[R,back],H,[[1.631,1.71,'A105  访客中心']],{outdoor:true})
  finishWall(s,[R,back],[right,back],H,ochre)
  const tvWall=edge(s,[right-.014,back-.112],[R,back-.112])
  tvWall.panel(.012,tvWall.w-.003,.091,H-.01,'maple',.028)
  const side=finishWall(s,[right,-8.149],[right,back],H,pine,{wood:true})
  for(let i=0;i<73;i++)side.bar(.041+i*.1,.049+i*.1,.091,H-.03,0xb8894f,.014,.019)
  tv(s,-12.19,-1.227,1.588,1.949,pi,true,'永平書院')
  lounge(s,-11.633,-7.592,2.188,pi,blue)
  lounge(s,-9.785,-6.27,1.93,-pi/2,blue)
  lounge(s,-14.402,-4.104,2.188,pi/2,blue)
  lounge(s,-14.411,-2.308,1.195,pi/2,blue)
  roundTable(s,-13.314,-3.211,.489,.677)
  roundTable(s,-13.411,-4.641,.532,.676)
  roundTable(s,-10.349,-7.24,.412,.548)
  flowers(s,-13.317,-4.64,.686,0x7b9732)
  column(s,-10.329,-7.225,.093,.559,.608,frame)
  column(s,-10.329,-7.225,.023,.58,.992,metal)
  column(s,-10.329,-7.225,.193,.896,1.112,0xf4dfaf,10,.131)
  roundTable(s,-10.321,-2.525,.527,.769)
  for(const i of signs)chair(s,-10.312,-2.522+.832*i,i>0?0:pi,0x524437)
  pot(s,-9.824,-4.716,.94)
  lightGrid(s,R+.051,right-.09,-8.178,back-.181,H,2,3,'panel')
  k.passage('Duan A105 · across yellow window',q(R-1.558,-6.551),q(R,-6.551),q(-12.411,-6.551),q(-12.292,-3.78))
}

function lobby(s,panes){
  const {post,k,q}=s,z=5.961
  s.patch(-9.739,4.829,1.895,2.11,'carpet',.014,0xbfb09b)
  const wall=finishWall(s,[-9.11,-.687],[6.662,-.687],H,ochre)
  const face=glassWall(s,panes,[R,z],[-6.311,z],H,[[5.344,2.023,'永平书院  A 栋']],{outdoor:true})
  glassWall(s,panes,[R,-.687],[R,z],H)
  for(let i=0;i<6;i++){
    const x=R+.13+i*1.4
    post(x+.619,z-.123,1.362,.041,2.72+.104*(i%3),H-.012,0xece3ce)
  }
  face.bar(2.11,3.492,.933,.979,0xebe6c9,.05,-.031)
  post(-7.238,z,2.178,.302,-.047,H+.12,ochre)
  const yellow=edge(s,[-6.166,z-.161],[-8.284,z-.161])
  roster(yellow,.117,1.304,'A')
  kiosk(s,-7.388,5.341,pi)
  pot(s,-8.219,5.471,.926)
  // The stone pier abutting the desk line, in place of a full-height
  // doorway through the staff portrait board.
  finishWall(s,[-6.188,z],[6.669,z],H,ochre)
  const side=edge(s,[-6.172,z],[6.61,z])
  side.panel(.01,side.w,.014,H+.15,'basalt',.018)
  for(let i=0;i<3;i++)side.reveal(.642+i*3.987,3.373+i*3.987,.316,3.094,.144,0x7a939a,frame,2,.092)
  desk(s,-9.838,.991,3.412)
  wall.panel(1.111,5.932,.093,3.392,ochre,.017)
  post(-10.116,-.698,1.978,.157,.04,H,ochre)
  post(-12.599,-.66,3.14,.147,.034,H,ochre)
  // The low opening on the right of the entry goes to the office corridor.
  turnstiles(s,-6.077,2.934,pi/2)
  post(-6.077,.447,.251,2.192,.006,1.306,ochre)
  post(-6.073,1.868,.244,.676,.008,.966,metal)
  post(-6.068,5.457,.259,.831,.009,.963,metal)
  waiting(s,-13.304,2.016,pi/2)
  tv(s,-14.463,4.881,1.57,1.861,-pi/2,true)
  vending(s,1.74,-.151)
  const office=edge(s,[-4.132,-.684],[.065,-.684])
  office.bar(.817,3.282,.039,2.671,graphite,.218,.042)
  office.panel(.916,3.187,.136,2.593,0x9caaa3,.269)
  office.panel(2.025,2.079,.134,2.598,graphite,.283)
  office.sign(1.032,3.021,2.752,3.109,'A101  书院办公室','',{fg:'#4a3127',bg:'#fed676'},.083)
  for(const x of [1.944,2.156])office.bar(x-.014,x+.014,.683,1.541,metal,.079,.301)
  post(6.61,2.62,.124,6.811,-.069,H+.062,white)
  finishWall(s,[6.573,4.974],[2.252,4.974],H,ochre)
  // Indicative closed lift doors at the far end of the ground-floor lobby.
  const lift=edge(s,[6.508,-.602],[6.508,4.996])
  for(const a of [.381,3.071]){
    lift.bar(a,a+2.069,.013,2.499,frame,.087,-.011)
    lift.panel(a+.124,a+1.953,.023,2.381,0xb1b4b6,.088)
    lift.panel(a+1.009,a+1.071,.023,2.376,frame,.097)
    lift.panel(a+.863,a+1.236,2.611,2.817,graphite,.092)
    lift.sign(a+.973,a+1.142,2.629,2.801,'1','',{fg:'#f8db7b'},.098)
  }
  pot(s,.206,5.074,1.081)
  lightGrid(s,R+.167,1.266,-.653,5.814,H,7,3)
  lightGrid(s,1.298,6.527,-.649,4.901,H,2,2)
  k.passage('Duan A · west front desk',q(-9.749,9.012,-.038),q(-9.749,z),q(-9.749,2.61))
  k.passage('Duan A · turnstiles and campus office',q(-9.749,2.934),q(-6.077,2.934),q(-2.148,2.934),q(-2.148,1.019))
}

export function duanA(Y,items,roads){
  const s=room(Y.s,0,0,0,datum),{k,q,post}=s
  const panes=[],left=-Y.w/2
  k.art.area('Duan · west wing',.711)
  slab(s,left+.017,L,-8.15,5.969)
  slab(s,R,6.656,-8.15,5.969,'polished',0,0xfff2c9)
  slab(s,L,R,-8.174,5.972,'mosaic')
  liner(s,left,L,-8.191,5.968,H)
  liner(s,L,R,-8.191,5.968,H-.152)
  liner(s,R,6.677,-8.191,5.968,H)
  westWindows(s,panes,left,items,roads)
  // Dark return of the gable. Keep the window at the short end of A103 open.
  const gable=edge(s,[left,-8.184],[left,8.195])
  for(const [u,v,h,t] of [[0,9.982,0,4.678],[13.222,16.375,0,4.678],[9.976,13.228,0,.265],[9.974,13.222,3.271,4.677]]){
    gable.bar(u,v,h-.051,t,graphite,.177,-.119)
    gable.panel(u,v,h-.051,t,'basalt',.068,0x99999d)
  }
  const shoulder=edge(s,[left,.02],[left,-8.183])
  shoulder.bar(0,shoulder.w,.01,H,white,.147,-.041)
  const outside=edge(s,[left,5.988],[L,5.988])
  outside.panel(0,outside.w,-.121,3.607,'basalt',.148)
  outside.curtain(.31,3.226,1,1.138,{left:1.494,right:outside.w-.898,trim:graphite,d:.163})
  // Enclosed back-of-house bay. Retain the actual wall between the desk and
  // the visitor centre, independent of the cut in the stone street face.
  post(-1.229,-4.433,15.651,7.249,-.351,3.635,graphite)
  study(s,panes,left)
  seminar(s,panes,left)
  visitor(s,panes)
  lobby(s,panes)
  for(const z of [-6.912,-4.624,-2.335,.031,2.218,4.628])s.diffuser(-16.628,z,H-.17,.367,.223,3.31,3.188,.614)
  const u=(L+R)/2
  k.passage('Duan A · visitor walk',q(u,-12.242,-.037),q(u,-8.174),q(u,-2.524),q(u,.889),q(u,5.968),q(u,9.012,-.041))
  k.passage('Duan A · turn to the west desk',q(u,9.012,-.031),q(-9.749,9.012,-.037))
  k.flush('Duan A · visitor, study, seminar and west desk')
  entranceGlass(k,panes,'Duan A · foyer and street glazing')
  k.art.area('Northern residences')
}
