// Duan west wing. VR 193 f/r locates the visitor and study glazing on
// opposite sides of the passage. The office and seminar room footprints
// beyond them and the connection to the west desk are reconstructed.
import {pi,signs} from './site.js'
import {room,white,black,ink} from './community-rooms.js'
import {edge,frame,metal} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {pot,analogClock} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {reception} from './duan-reception.js'
import {pad} from './library-fixtures.js'
import {seminar} from './duan-seminar.js'
import {datum,ochre,graphite,pine,slab,liner,finishWall,glassWall,lightGrid,counterTable,tv} from './north-rooms.js'
import {lamp,airReturn,loungeGroup,palm,floorReader,endPanel} from './duan-welcome.js'
import {desk,kiosk,vending,roster} from './duan-desk.js'
import {westWindows} from './duan-visitor.js'

const L=-18.162,R=-15.093,H=3.416
function study(s,panes,left){
  const {post,q,k}=s
  // A104. Yellow window film along the street, cubicles on the
  // short walls and a common table under the centre row of lights.
  const inside=left+.157,H=3.719
  finishWall(s,[inside,-.615],[inside,-8.183],H,white)
  finishWall(s,[L,-.61],[inside,-.61],H,white)
  const wall=glassWall(s,panes,[L,-.61],[L,-8.181],H,[[1.914,1.651,'A104  自习室',glassPair('Duan A104',91,{frame:graphite,handle:[.843,1.529]})]],{outdoor:true})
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

function lobby(s,panes){
  const {post,k,q}=s,z=6.826
  s.patch(-11.18,5.337,1.886,2.859,'officeCarpet',.014,0xbfb6a5)
  s.patch(-11.047,2.527,1.041,4.795,'officeCarpet',.016,0xbfb6a5)
  const wall=finishWall(s,[R,-.687],[6.662,-.687],H,ochre)
  const enter=glassPair('Duan west lobby',94,{frame:graphite,handle:[.723,1.871]})
  glassWall(s,panes,[R,z],[-8.927,z],H,[[3.979,1.687,'永平书院  A 栋',enter]],{outdoor:true,height:2.398})
  glassWall(s,panes,[R,-.687],[R,z],H,[],{height:2.43})
  for(let i=0;i<6;i++){
    post(R+.505+i*1.019,z-.131,1.003,.048,2.448,H,0xe5d8b5)
    post(R+.111,-.057+i*1.244,.041,1.217,2.419,H,0xeee0bd)
  }
  post(-7.583,z,2.683,.309,-.047,H+.12,ochre)
  const front=edge(s,[-8.962,5.241],[-8.962,z])
  front.bar(0,1.585,.004,H,ochre,.121,-.083)
  roster(front,.011,1.574,'A',1.446,1.602)
  kiosk(s,-9.424,5.624,pi/2)
  palm(s,-9.717,6.491,.924)
  post(-8.374,6.013,1.117,1.551,.01,H,ochre)
  post(-7.012,6.017,1.699,1.559,.006,H,ochre)
  finishWall(s,[-8.976,5.209],[-6.086,5.209],H,ochre)
  finishWall(s,[-6.17,5.216],[-6.17,5.961],H,ochre)
  finishWall(s,[-6.188,5.961],[6.669,5.961],H,ochre)
  const side=edge(s,[-6.172,5.961],[6.61,5.961])
  side.panel(.01,side.w,.014,H+.15,'basalt',.018)
  for(let i=0;i<3;i++)side.reveal(.642+i*3.987,3.373+i*3.987,.316,3.094,.144,0x7a939a,frame,2,.092)
  desk(s,-12.547,.293,3.384)
  analogClock(wall,3.369,2.896,.168)
  post(-9.641,-.193,1.386,1.028,.008,H,ochre)
  post(-9.682,.324,1.381,.037,.017,.088,0x94733f)
  wall.bar(.079,5.105,H-.17,H,0xffeab7,.149,.037,white,true)
  s.diffuser(-12.148,-.391,H-.16,4.63,.156,3.04,H-.231,.738)
  post(-14.651,-.21,.822,.816,.004,H,ochre)
  const g=-9.617
  for(const v of [1.412,2.558,3.43])floorReader(s,g,v,pi/2,v===3.43)
  endPanel(s,panes,g,.574,0,.983)
  endPanel(s,panes,g,4.157,0,1.05)
  palm(s,-9.827,.856,.986)
  loungeGroup(s,-13.34,3.983,pi/2,true)
  tv(s,-14.477,2.154,1.324,1.509,-pi/2,true)
  post(-14.452,2.154,.377,.938,.047,.081,frame)
  vending(s,-1.813,3.858,pi/2)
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
  for(const u of [-13.884,-11.921,-9.961])for(const v of [.22,2.105,4.006,5.898])lamp(s,u,v,H)
  for(const u of [-7.956,-6.063,-4.132,-2.153]){
    for(const v of [2.128,4.019])lamp(s,u,v,H)
    airReturn(s,u,2.993,H)
  }
  airReturn(s,-12.445,.998,H,pi/2)
  post(-11.616,3.031,.031,.031,3.053,H,ink)
  post(-11.583,3.029,.141,.057,3.039,3.116,metal)
  lightGrid(s,1.298,6.527,-.649,4.901,H,2,2)
  k.passage('Duan A · west front desk',q(-11.047,9.012,-.038),q(-11.047,z),q(-11.047,2.994),q(-11.832,2.312),q(-12.371,1.523))
  k.passage('Duan A · turnstiles and campus office',q(-11.047,2.994),q(g,2.994),q(-2.148,2.994),q(-2.148,1.019))
}

export function duanA(Y,items,roads){
  const s=room(Y.s,0,0,0,datum),{k,q,post}=s
  const panes=[],left=-Y.w/2
  k.art.area('Duan · west wing',.711)
  slab(s,left+.017,L,-8.15,5.969)
  slab(s,R,6.656,-8.15,5.969,'honedTile',0,0xffedc5)
  slab(s,R,-6.24,5.969,6.841,'honedTile',0,0xffedc5)
  slab(s,L,R,-8.174,5.972,'mosaic')
  liner(s,left,L,-8.191,-.61,3.719)
  liner(s,L,R,-8.191,5.968,H-.152)
  liner(s,-9.073,6.677,-8.191,5.968,H)
  liner(s,R,-9.073,-.723,6.848,H)
  liner(s,-9.073,-6.238,5.968,6.848,H)
  westWindows(s,panes,left,items,roads)
  // Dark return of the gable. Keep the window at the short end of A103 open.
  const gable=edge(s,[left,-8.184],[left,8.195])
  for(const [u,v,h,t] of [[0,8.461,0,4.678],[11.702,16.375,0,4.678],[8.461,11.702,0,.046],[8.461,11.702,3.927,4.677]]){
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
  seminar(s,panes,left,L)
  reception(s,panes,R)
  lobby(s,panes)
  for(const z of [-6.912,-4.624,-2.335,.031,2.218,4.628])s.diffuser(-16.628,z,H-.17,.367,.223,3.31,3.188,.614)
  const u=(L+R)/2
  k.passage('Duan A · visitor walk',q(u,-12.242,-.037),q(u,-8.174),q(u,-2.524),q(u,.889),q(u,5.968),q(u,9.012,-.041))
  k.passage('Duan A · turn to the west desk',q(u,9.012,-.031),q(-11.047,9.012,-.037))
  k.flush('Duan A · visitor, study, seminar and west desk')
  entranceGlass(k,panes,'Duan A · foyer and street glazing')
  k.art.area('Northern residences')
}
