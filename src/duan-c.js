// East reception and its two sides. VR 280 looks towards the printer,
// from the counter and towards a TV between the two tall rear windows.
import {pi} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,frame} from './envelope.js'
import {pot} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {groundcover} from './border.js'
import {parkedBikes} from './bike-park.js'
import {datum,ochre,slab,finishWall,liner,glassWall,sill,lightGrid,tv} from './north-rooms.js'
import {turnstiles,roster,desk,vending,waiting} from './duan-desk.js'
import {cRooms} from './duan-c-rooms.js'

const end=19.67,west=12.361,H=3.433,Z=5.844,rear=-5.852
function reception(s,panes){
  const {k,post,q}=s
  liner(s,west,end,rear,Z,H)
  const E=edge(s,[west,rear],[end,rear])
  for(const [a,b] of [[0,2.232],[3.692,5.473],[7.062,7.307]]){
    E.bar(a,b,-.03,H+.117,ochre,.169,-.147)
    E.l.panel([b,-.159],[a,-.159],.024,H,'basalt')
  }
  for(const [a,b] of [[2.232,3.692],[5.473,7.062]]){
    sill(E,panes,a,b,.032,H,2)
    E.bar(a,b,2.171,2.238,frame,.141,-.073)
  }
  tv(s,16.974,-5.728,2.213,1.449)
  const Y=finishWall(s,[end,rear],[end,Z],H,ochre)
  Y.l.panel([Y.w,-.136],[0,-.136],0,H+.073,'basalt')
  const first=finishWall(s,[west+.085,-1.182],[west+.085,rear],H,ochre,{t:.113})
  first.bar(.047,.392,.02,.922,white,.421,.027)
  finishWall(s,[west+.085,Z],[west+.085,1.236],H,ochre)
  const axis=15.578
  const entrance=glassWall(s,panes,[axis,Z],[end,Z],H,[[1.598,1.954,'永平书院  C 栋']],{outdoor:true})
  entrance.bar(.116,3.941,2.975,3.395,0xebe5d6,.117,-.083)
  const yellow=finishWall(s,[axis,Z],[west,Z],H,ochre)
  yellow.l.panel([yellow.w,-.134],[0,-.134],.017,H,'basalt')
  roster(yellow,.701,1.493,'B  C')
  pot(s,15.067,5.153,1.312)
  turnstiles(s,13.107,.049,-pi/2,1)
  desk(s,14.121,-3.523,3.224,-pi/2,'东翼')
  waiting(s,17.054,-4.225,pi)
  vending(s,19.076,.391,pi/2,true)
  pot(s,19.056,2.316,1.239)
  pot(s,18.861,4.369,1.098)
  s.patch(17.16,4.816,2.045,1.91,'carpet',.013,0xada694)
  lightGrid(s,west+.052,end-.144,rear+.081,Z-.185,H,3,5)
  for(const [v,V] of [[rear+.196,Z-.152]]){
    post(end-.497,(v+V)/2,.809,V-v,H-.193,H,ochre)
    s.diffuser(end-.902,(v+V)/2,H-.158,.026,V-v,3.47,H-.174,.45)
  }
  k.passage('Duan C · forecourt to east desk',q(17.176,10.152,-.037),q(17.176,Z),q(17.176,.041),q(15.571,-1.536))
  k.passage('Duan C · through card gate',q(17.176,.041),q(13.107,.041),q(11.128,.041))
}
function edgePlanting(s){
  // Hedges at the three classroom windows. Keep the planters behind
  // the walk and the route to the open seating at the foot of the tower.
  for(const [x,X,z] of [[-6.112,12.574,-9.08],[12.936,19.489,-9.08],[-5.716,1.681,7.182]]){
    const u=(x+X)*.5,w=X-x
    s.post(u,z,w,.917,-.133,.172,0x999b91)
    s.post(u,z,w-.126,.794,.169,.191,0x53523e)
    s.post(u,z,w-.222,.671,.188,.62,0x507237)
    groundcover(s,u,z,w-.418,.572,.484,Math.ceil(w*7),.559)
  }
  for(const x of [1.627,7.387,10.384,14.584,19.572])s.tree(x,-10.271,1.735+(x%2)*.16,.26,3)
  s.tree(-4.332,7.862,1.518,.31,3)
  parkedBikes(s,[-8.892,-2.717],[-8.892,5.046],9,-.035,87,[1,4])
}
export function duanC(C){
  const s=room(C.s,0,0,0,datum),{q,k}=s,glass=[]
  k.art.area('Duan · east reception',.736)
  slab(s,-6.388,end,-7.838,Z+.047,'polished',0,0xfff3cb)
  edgePlanting(s)
  reception(s,glass)
  k.flush('Duan C · two coolers, cards and east desk')
  k.art.area('Duan · north-facing rooms',.749)
  cRooms(s,glass)
  entranceGlass(k,glass,'Duan C · exterior and acoustic glazing')
  k.passage('Duan C · from head of plaza stair',q(30.987,10.586,-.038),q(25.467,10.521,-.037),q(17.176,10.152,-.037))
  k.art.area('Northern residences')
}
