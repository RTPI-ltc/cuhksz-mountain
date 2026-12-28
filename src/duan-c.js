// East reception and its two sides. VR 280 looks towards the printer,
// from the counter and towards a TV between the two tall rear windows.
import {pi} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,frame,metal} from './envelope.js'
import {analogClock} from './sports-fixtures.js'
import {glassPair} from './passage-doors.js'
import {entranceGlass} from './teaching-halls.js'
import {groundcover} from './border.js'
import {parkedBikes} from './bike-park.js'
import {datum,ochre,graphite,slab,finishWall,liner,glassWall,sill,tv} from './north-rooms.js'
import {lamp,airReturn,loungeGroup,palm,floorReader,endPanel} from './duan-welcome.js'
import {roster,desk,vending} from './duan-desk.js'
import {cRooms} from './duan-c-rooms.js'

const end=19.67,west=12.361,H=3.433,Z=5.844,rear=-5.852
function reception(s,panes){
  const {k,post,q}=s,z=2.427,axis=15.226
  liner(s,west,end,rear,Z,H)
  const E=edge(s,[west,rear],[end,rear])
  for(const [a,b] of [[0,1.218],[2.636,4.316],[5.816,7.309]]){
    E.bar(a,b,-.03,H+.117,ochre,.169,-.147)
    E.l.panel([b,-.159],[a,-.159],.024,H,'basalt')
    for(let j=1;j<=3;j++)E.bar(a,b,.838*j,.838*j+.009,0xb78638,.013,.016)
  }
  for(const [a,b] of [[1.218,2.636],[4.316,5.816]]){
    sill(E,panes,a,b,.032,H,2)
    E.bar(a,b,2.171,2.238,frame,.141,-.073)
  }
  tv(s,15.856,-5.728,2.529,1.316)
  post(15.856,-5.778,.027,.034,2.884,H,frame)
  const Y=finishWall(s,[end,rear],[end,Z],H,ochre)
  Y.l.panel([Y.w,-.136],[0,-.136],0,H+.073,'basalt')
  const first=finishWall(s,[west+.085,-1.182],[west+.085,rear],H,ochre,{t:.113})
  analogClock(first,2.379,3.165,.184)
  first.bar(.903,1.092,.02,1.1,white,.421,.027)
  post(12.688,-1.089,.483,1.986,.009,H,ochre)
  post(12.624,-5.627,.363,.446,.02,H,ochre)
  for(let j=0;j<3;j++){
    post(12.624,-3.449-j*.403,.248,.342,.023,1.326,0xd0c7ae)
    post(12.77,-3.449-j*.403,.054,.252,1.17,1.222,metal)
  }
  // The outer line is a covered walk. The glazed entry and the
  // adjacent portrait board sit inboard of it, facing the rear TV.
  finishWall(s,[west+.085,Z],[west+.085,1.236],H,ochre)
  const enter=glassPair('Duan east lobby',94,{frame:graphite,handle:[.719,1.797]})
  const entrance=glassWall(s,panes,[axis,z],[end,z],H,[[17.063-axis,1.681,'永平书院  C 栋',enter]],{outdoor:true,height:2.277})
  entrance.bar(.022,4.416,3.231,H+.009,0xf6ead5,.169,-.128)
  post(19.289,2.236,.736,.545,.015,H,ochre)
  const yellow=finishWall(s,[axis,z],[west,z],H,ochre)
  yellow.l.panel([yellow.w,-.134],[0,-.134],.017,H,'basalt')
  roster(yellow,.062,1.568,'B C',2.701,1.669)
  post(19.453,-5.499,.42,.677,.014,H,ochre)
  for(const x of [12.76,19.237]){
    post(x,5.476,.666,.616,-.074,H,0xb1a28a)
    post(x,5.472,.706,.666,-.056,.172,0x696561)
  }
  for(const x of [14.223,17.352])lamp(s,x,4.293,H)
  s.patch(17.176,2.926,2.037,.872,'carpet',.013,0x9c9284)
  desk(s,14.167,-3.862,3.378,-pi/2,'东翼')
  loungeGroup(s,17.38,-4.309,pi)
  vending(s,19.025,-2.084,pi/2,true)
  floorReader(s,15.269,-.052,pi/2)
  endPanel(s,panes,14.13,-.049,pi/2,.599)
  palm(s,15.53,-.808,.921)
  palm(s,18.842,.43,1.008)
  for(const x of [14.086,16.037,17.978])for(const v of [-4.836,-2.887,-.89,1.01])
    lamp(s,x,v,H,x!==14.086||v!==-.89)
  for(const v of [-3.773,-1.789])airReturn(s,16.046,v,H,pi/2)
  post(end-.366,-1.727,.781,8.179,H-.215,H,ochre)
  s.diffuser(end-.755,-1.727,H-.193,.087,8.159,3.08,H-.236,.723)
  post(13.807,2.249,2.812,.382,H-.161,H,ochre)
  s.diffuser(13.807,2.03,H-.148,2.795,.047,3.08,H-.227,.49)
  k.passage('Duan C · forecourt to east desk',q(17.176,7.143,-.037),q(17.176,z),q(17.176,.627),q(16.81,-1.409),q(15.772,-2.072),q(15.746,-2.995))
  k.passage('Duan C · through card gate',q(17.176,.627),q(13.107,.627),q(11.128,.041))
}
function edgePlanting(s){
  // Hedges at the three classroom windows. Keep the planters behind
  // the walk and the route to the open seating at the foot of the tower.
  for(const [x,X,z] of [[-6.112,12.574,-9.08],[12.936,19.489,-9.08],[-5.716,1.681,8.617]]){
    const u=(x+X)*.5,w=X-x
    s.post(u,z,w,.917,-.133,.172,0x999b91)
    s.post(u,z,w-.126,.794,.169,.191,0x53523e)
    s.post(u,z,w-.222,.671,.188,.62,0x507237)
    groundcover(s,u,z,w-.418,.572,.484,Math.ceil(w*7),.559)
  }
  for(const x of [1.627,7.387,10.384,14.584,19.572])s.tree(x,-10.271,1.735+(x%2)*.16,.26,3)
  s.tree(-4.332,8.736,1.518,.31,3)
  parkedBikes(s,[-8.892,-2.717],[-8.892,5.046],9,-.035,87,[1,4])
}
export function duanC(C){
  const s=room(C.s,0,-1.62,0,datum),{q,k}=s,glass=[]
  k.art.area('Duan · east reception',.736)
  slab(s,-6.388,west,-7.838,Z+.047,'polished',0,0xfff3cb)
  slab(s,west,end,-7.838,Z+.047,'honedTile',0,0xffedc5)
  edgePlanting(s)
  reception(s,glass)
  k.flush('Duan C · two coolers, cards and east desk')
  k.art.area('Duan · north-facing rooms',.749)
  cRooms(s,glass)
  entranceGlass(k,glass,'Duan C · exterior and acoustic glazing')
  k.passage('Duan C · from head of plaza stair',q(30.987,7.143,-.038),q(25.467,7.143,-.037),q(17.176,7.143,-.037))
  k.art.area('Northern residences')
}
