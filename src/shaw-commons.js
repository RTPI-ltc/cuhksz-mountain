// Common rooms on the west terrace. Numbers and functions follow the
// college directory. The arrangement within each storey is inferred from
// the outside decks, the room panoramas and the existing building outlines.
import {edge,frame,milk,metal} from './envelope.js'
import {signs,pi,arc} from './site.js'
import {chair,table} from './hall-furniture.js'
import {shelf,lounge} from './library-fixtures.js'
import {beam,column} from './spatial.js'
import {lights,entry,wall,pot,analogClock,ball,ballRack} from './sports-fixtures.js'
import {treadmill} from './fitness.js'
import {mirror} from './training.js'
import {entranceGlass,bulletin} from './teaching-halls.js'
import {partition,ceiling,picture,room,white,ink,black,red} from './community-rooms.js'

const floor=8.494,top=3.925,elm=0xe6bd85,gold=0xebc151
const blue=0x476b9c,blacktop=0x333235

// Deep, full-height reveals turn to the stair. Smaller paired sashes
// look uphill. The mullions frame transparent openings from both sides.
function row(s,p,a,b,yellow=false){
  const e=edge(s,a,b),l=e.l,n=Math.ceil(e.w/(yellow?3.48:3.68)),step=e.w/n
  for(let i=0;i<n;i++){
    const x=i*step,X=x+step,u=x+(i%2?.59:.438),v=X-(i%2?.501:.667)
    const lo=yellow?.362:.788
    const c=yellow?gold:0xe7e5df
    e.bar(x,u,0,top,white,.218,-.2)
    e.bar(v,X,0,top,white,.218,-.2)
    e.bar(u,v,0,lo,white,.233,-.209)
    e.bar(u,v,3.118,top,white,.24,-.211,white,true)
    lights(l,p,[u,-.051],[v,-.051],2,lo,3.12,.061,frame,false)
    e.bar(u,v,2.638,2.707,frame,.131,-.113)
    e.bar(x,X,3.148,3.819,frame,.105,.017)
    e.panel(u,v,3.233,3.788,'louver',.141,0x959289)
    e.bar(u-.216,u,.02,3.865,c,.364,-.013)
    e.bar(v,v+.174,.02,3.865,c,.36,-.016)
    if(yellow)e.bar(x+.013,u-.182,.02,3.852,c,.254,-.047)
    e.bar(x,X,0,lo-.012,yellow?0x787778:0xc9c8c2,.183,.01,milk)
  }
  e.bar(0,e.w,3.74,4.069,white,.432,-.011,white,true)
}
function endWall(s,p,a,b){
  const e=edge(s,a,b),m=e.w/2
  e.bar(0,m-1.326,0,top,milk,.225,-.205)
  e.bar(m+1.326,e.w,0,top,milk,.225,-.205)
  e.bar(m-1.326,m+1.326,0,.972,milk,.225,-.205)
  e.bar(m-1.326,m+1.326,2.738,top,milk,.225,-.205)
  lights(e.l,p,[m-1.34,-.042],[m+1.34,-.042],3,.971,2.739,.071,frame,false)
  e.panel(.013,m-1.328,.012,top,'zinc',.055,0xb5b5bd)
  e.panel(m+1.328,e.w-.017,.012,top,'zinc',.055,0xb5b5bd)
}
export function snookerTable(s,blueCloth=false,baize=0x258759){
  const {post}=s
  for(const v of signs)for(const t of signs){
    post(.633*v,1.312*t,.214,.209,.074,.739,blueCloth?white:0x473026)
    post(.633*v,1.312*t,.24,.239,.013,.113,blacktop)
  }
  post(0,0,1.87,3.479,.558,.834,blueCloth?white:0x572f1b)
  post(0,0,1.735,3.353,.81,.857,blueCloth?0x24407e:0x197041,blueCloth?0x154588:baize)
  for(const j of signs){
    post(.889*j,0,.132,3.535,.79,.928,blueCloth?milk:black,blueCloth?white:0x73432d)
    post(0,1.69*j,1.845,.146,.791,.929,blueCloth?milk:black,blueCloth?white:0x784831)
    for(const i of [-1,0,1])s.base(arc(.836*j,i*1.639,.078,.078,0,pi*2,10),.917,.941,black)
    for(let i=-3;i<4;i++)if(i)column(s,j*.904,i*.41,.013,.925,.932,white,5)
  }
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++){
    const col=[0xd34125,0xe2bb35,0xef633c,0x2b4878,0xe0e3ef,black,0x974958][(i*3+j)%7]
    ball(s,(j-i*.5)*.062,.392-i*.055,.891,.031,col)
  }
  ball(s,0,1.13,.889,.031,white)
}

export function billiards(s,ceiling=3.645){
  // Dark timber rails, leather pockets, three shaded lights, a triangle
  // of balls and grey waiting chairs opposite the glass (VR 98).
  const {post,q,k}=s
  snookerTable(s)
  post(0,0,.057,2.401,2.318,2.367,0xb48045)
  for(let i=-1;i<=1;i++){
    const v=i*1.008
    column(s,0,v,.255,2.129,2.331,0x406247,11,.093)
    column(s,0,v,.238,2.113,2.13,0xfff8c4,11)
    if(i)column(s,0,v,.013,2.334,ceiling,0xa27741,6)
  }
  for(let j=0;j<4;j++)chair(s,2.839,-.529+.609*j,-pi/2,0x8b908d)
  for(let j=0;j<6;j++){
    const v=-1.092+j*.11
    beam(k,q(-2.772,v,.122),q(-2.988,v,1.602),.027,.027,0xb28a58,.013,.013)
  }
  for(const y of [.109,1.406])post(-2.897,-.838,.318,.894,y,y+.056,0x8e6037)
}

function tvArt(c,w,h){
  c.fillStyle='#e3eee4';c.fillRect(0,0,w,h)
  for(let i=0;i<23;i++){
    c.fillStyle=['#83ab47','#466d5d','#e86c57','#9075b9','#f2bd34','#296988'][i%6]
    const x=i%2?31+26*Math.sin(i):w-39-33*Math.sin(i)
    c.beginPath();c.ellipse(x,h*.53+h*.38*Math.cos(i*2.47),32,129,i*1.34,0,pi*2);c.fill()
  }
  c.fillStyle='#344154';c.textAlign='center'
  c.font='600 31px sans-serif';c.fillText('TV ROOM, SHAW COLLEGE',w*.5,h*.29)
  c.font='800 78px sans-serif';c.fillText('逸夫书院电视房',w*.5,h*.64)
}
function dRooms(s,p){
  // Both runs of the outside stair arrive on this connecting gallery.
  const {post,k,q}=s
  row(s,p,[17.09,-7.605],[-17.09,-7.605])
  row(s,p,[-17.09,7.605],[-1.664,7.605],true)
  row(s,p,[1.084,7.605],[17.09,7.605],true)
  endWall(s,p,[-17.09,-7.605],[-17.09,7.605])
  endWall(s,p,[17.09,7.605],[17.09,-7.605])
  partition(s,p,[-1.691,7.59],[1.095,7.59],top,[[1.393,2.07,'逸夫书院  D  ·  3F']])
  k.threshold(q(-.298,7.649,.012),s.angle,1.817)
  s.patch(0,-3.702,33.91,7.304,'honey',.016,0xffefdd)
  s.patch(-.351,3.769,32.817,7.337,'polished',.017,0xf1e2bf)
  for(const x of [-9.689,-4.209,1.136,8.377])post(x,-4.275,.15,6.547,-.06,top,white)
  for(const [x,X,c,label] of [[-17.02,-9.69,-11.148,'D304   台球室'],
    [-9.69,-4.21,-5.474,'D305   小组学习室'],[-4.21,1.136,-.271,'D306   小组学习室'],
    [1.136,8.377,2.554,'D307   电视房']]){
    partition(s,p,[x,-1.036],[X,-1.036],3.597,[[c-x,1.479,label]])
  }
  for(const x of [-9.689,-4.209,1.136])post(x,-.895,.21,.492,-.037,3.612,white)
  partition(s,p,[8.377,-.988],[8.377,5.573],3.61,[[2.185,1.834,'D308   健身房']])
  post(8.377,6.557,.162,2.019,0,top,white)
  for(const [x,X] of [[-16.91,-9.725],[-9.615,-4.282],[-4.135,1.053],[1.219,8.298],[8.48,16.973]])
    ceiling(s,(x+X)/2,-4.258,X-x,6.521,3.603)
  ceiling(s,0,3.237,33.79,8.543,3.611)
  // Exercise studio, VR 97. Raised training floor, racks, mirrors and
  // treadmills perpendicular to the curtain wall.
  const f=room(s,12.743,0,0,.043)
  f.patch(.161,-3.964,8.344,6.063,'charcoal',.036,0xfff6f5)
  for(let i=0;i<5;i++)treadmill(f,-2.871+i*1.019,-5.602)
  const m=edge(f,[3.96,-5.443],[3.96,5.343])
  mirror(m,0,10.786,2.883)
  f.post(4.042,0,.178,11.16,-.045,3.614,white)
  ballRack(f,-3.936,-3.776,pi/2)
  for(const j of signs){
    const x=1.647*j
    f.post(x,4.513,.511,1.421,.371,.539,black)
    for(const v of signs)f.post(x,4.55+v*.546,.062,.061,.011,.391,metal)
    for(const t of signs){
      const a=x+t*.571
      f.post(a,3.719,.051,.074,0,1.313,metal)
      f.post(a,3.8,.078,.109,1.127,1.213,black)
      for(let i=0;i<3;i++)beam(k,f.q(a+t*(.11+i*.063),3.758,1.218),
        f.q(a+t*(.155+i*.063),3.758,1.218),.326,.326,i===1?0x565755:ink)
    }
    f.post(x,3.758,1.852,.044,1.196,1.238,metal)
  }
  for(let i=0;i<3;i++)ball(f,-3.76+.814*i,6.426,.338,.343,[0xdda943,0xacc643,0x738ca9][i])
  analogClock(edge(s,[-9.811,-1.139],[-16.91,-1.139]),2.186,2.621)
  analogClock(edge(f,[-4.233,5.533],[-4.233,7.531]),1.021,2.37)
  // The partition in the television room has a bookcase on the back.
  const tv=room(s,4.772,-4.258,0,.025)
  shelf(tv,[-.934,2.858],[3.364,2.858],6,.45)
  const board=edge(tv,[3.46,2.993],[-1.109,2.993])
  picture(board,2.275,2.573,4.415,1.123,'Shaw · reading wall',tvArt,.083)
  lounge(tv,.861,.797,3.651,0,0x323a44)
  lounge(tv,2.714,-.958,1.993,-pi/2,0x303740)
  tv.post(.57,-.421,2.13,.759,.355,.422,0xa87d4b,0xd6b179)
  for(const i of signs)tv.post(.57+i*.934,-.421,.079,.722,0,.36,0x926841)
  tv.post(0,-2.869,2.861,.433,.044,.452,0xb8915f,elm)
  tv.post(0,-2.891,1.804,.12,.53,1.61,black)
  tv.panel([-.839,-2.821],[.839,-2.821],.591,1.547,0x252935)
  pot(tv,-2.387,-2.67,.963)
  for(const [x,X] of [[-9.691,-4.201],[-4.201,1.136]]){
    const a=(x+X)/2
    for(const z of [-5.903,-3.087])table(room(s,0,0,0,.021),a-.459,z,[blue,0x65778a,ink],white,0,3)
    const e=edge(s,[x+.097,-7.154],[x+.097,-1.521])
    e.bar(.77,3.24,1.069,2.383,metal,.043,.023)
    e.panel(.824,3.19,1.119,2.329,white,.079)
  }
  billiards(room(s,-13.421,-4.429,0,.02))
  // Secondary lounge and maintenance doors grouped off the gallery.
  partition(s,p,[-1.896,1.73],[-16.938,1.73],3.59,[[6.293,1.695,'']])
  post(-1.895,4.628,.155,5.826,0,3.65,milk)
  post(1.369,4.72,.157,5.654,0,3.65,milk)
  wall(s,[1.369,1.896],[8.372,1.896],.174,0,3.65,milk)
  const e=edge(s,[8.29,1.793],[1.463,1.793])
  for(let i=0;i<6;i++)bulletin(e,.334+i*1.051,.961,.894,.032,i+1)
  for(const x of [-14.457,-10.454,-6.634,-3.361]){
    table(room(s,0,0,0,.029),x,4.436,0x87643c,elm,pi*.5,4)
  }
  for(const x of [-15.371,-9.72,-5.683])pot(s,x,6.619,.902)
  k.passage('Shaw D · upper gallery',q(-.292,8.892,.016),q(-.292,.066,.025),
    q(-11.139,.066,.018),q(-11.139,-2.469,.023))
  k.passage('Shaw D · TV and fitness',q(2.554,-3.659,.022),q(2.554,.348,.022),q(6.029,.348,.022),
    q(7.143,1.148,.022),q(11.98,1.148,.022))
  for(const x of [-5.474,-.271])k.passage('Shaw D · discussion room',q(x,1.137,.023),q(x,-4.634,.023))
}


function eRooms(s,p){
  const {k,q,post}=s
  // The covered link from D enters the south gallery on the short end.
  row(s,p,[-16.955,8.39],[16.955,8.39],true)
  row(s,p,[16.955,-8.39],[-8.189,-8.39])
  row(s,p,[-10.613,-8.39],[-16.955,-8.39])
  endWall(s,p,[-16.955,-8.39],[-16.955,8.39])
  wall(s,[16.955,-8.39],[16.955,5.861],.225,0,top,white)
  partition(s,p,[16.937,8.347],[16.937,5.871],top,[[1.28,1.781,'E   ·   3F']])
  // Just one set of folded leaves for the two buildings, labelled
  // on the approach from E. The opposite lintel is less than 0.6 m away.
  partition(s,p,[-10.628,-8.37],[-8.167,-8.37],top,[[1.216,1.901,'F301   多功能房']],false)
  s.patch(.006,6.75,33.88,3.224,'polished',.014,0xe0d8ce)
  s.patch(-9.381,-1.639,3.191,13.601,'polished',.016,0xe0d8ce)
  s.patch(-13.807,-1.633,5.913,13.308,'oakDeck',.029,0xffedd5)
  partition(s,p,[-10.91,5.324],[-10.91,-8.28],3.649,[[4.001,1.719,'E301   冥想室']],false)
  wall(s,[-16.94,5.343],[-10.883,5.343],.143,0,3.666,white)
  wall(s,[-7.846,5.343],[-7.846,-8.258],.163,0,3.665,white)
  partition(s,p,[-7.79,5.343],[16.885,5.343],3.653,[[6.717,1.854,'E302   逸空间'],[21.33,1.84,'']])
  ceiling(s,0,0,33.621,16.611,3.679)
  for(const v of [-5.992,-2.576,.627,3.661]){
    for(const x of [-15.22,-12.7]){
      s.patch(x,v,.971,1.98,'honey',.053,0x909390)
      column(s,x,v+.225,.348,.057,.204,v<0?0x8e7a65:0xb3a67c,10,.393)
    }
  }
  const m=room(s,0,0,0,.019)
  s.patch(4.56,-1.47,24.616,13.455,'honey',.015)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const x=-5.936+i*5.167,z=-5.992+j*3.618
    if(i===1&&j===2)continue
    table(m,x,z,[0x7e9a57,0xc4bfaa,0x9a694e],white,0,4)
  }
  for(const z of [-5.374,1.607])lounge(m,15.225,z,4.291,pi/2,0x849564)
  shelf(m,[13.46,-2.95],[13.46,-.266],6,.455)
  for(const x of [-5.049,5.659,14.175])pot(m,x,-7.388,1.182)
  // The F end of the link is a little oblique to E. A small bridge
  // and an overhead return close the gap at the two angled ends.
  for(const y of [0,3.895])post(-9.361,-8.758,3.588,1.011,y-.291,y,white,white,0,true)
  for(const x of [-10.933,-7.766])post(x,-8.769,.164,.914,-.029,3.876,white)
  post(17.12,7.051,.643,2.413,-.267,.006,white,0xd8cec1,0,true)
  k.passage('Shaw E · connecting gallery',q(18.127,7.098,.019),q(15.047,7.098,.017),
    q(-9.363,7.098,.017),q(-9.363,-8.774,.014),q(-9.363,-10.322,.016))
  k.passage('Shaw E · shared room',q(-1.087,6.959,.015),q(-1.087,1.409,.019))
}

function fHall(s,p){
  const {k,q,post}=s
  const w=12.86,d=7.62
  row(s,p,[-w,d],[w,d],true)
  row(s,p,[-w,-d],[-2.992,-d])
  wall(s,[-2.97,-d],[w,-d],.188,0,top,milk)
  wall(s,[-w,-d],[-w,d],.221,-.05,top,milk)
  entry(s,[w,d],[w,-d],7.54,2.368,top,'',1,milk,2.667)
  // The short enclosed link lands on this end opposite the stage side.
  // Align the passage to the centre of E's doorway, not the outer wall.
  partition(s,p,[-2.728,-7.551],[-2.728,7.529],3.716,[[11.822,1.85,'F302   活动室']])
  s.patch(-7.81,0,9.979,15.128,'honey',.016,0xf2eee6)
  ceiling(s,-7.848,0,9.991,15.067,3.578)
  for(const z of [-5.805,-3.213,-.621])for(const x of [-10.12,-5.436])
    table(s,x,z,0x777679,white,0,4)
  const screen=edge(s,[-12.724,-7.552],[-12.724,7.411])
  screen.panel(6.154,10.728,.871,3.204,ink,.153)
  screen.panel(6.201,10.679,.921,3.029,0xefece1,.178)
  // Panorama 100. Low stage with three red steps, two balloon arches,
  // dark rigging, slatted ceiling and garlands above open grey floor.
  s.patch(5.012,-.004,15.433,15.061,'polished',.024,0xdadadc)
  post(5.76,-6.096,9.748,2.751,.015,.353,0x8d2826,0xab3630)
  for(const t of signs)for(let i=0;i<2;i++)post(5.76+t*5.454,-5.717,1.19,1.976-i*.977,.016,.161+i*.141,0xa72824,0xc04236)
  const face=edge(s,[-2.552,-7.49],[12.653,-7.49])
  face.bar(3.81,12.617,.336,3.63,0x852e38,.131,.012)
  for(let i=0;i<38;i++){
    const x=3.84+.227*i
    face.bar(x,x+.088,.396,3.652,0x9c3539,.118,.11)
  }
  face.sign(5.727,10.58,1.497,2.677,'逸 夫 书 院','SHAW COLLEGE',{fg:'#f5e0b0',serif:true},.342)
  for(const j of signs){
    for(let i=0;i<16;i++){
      const a=i*.09,x=5.59+j*(3.65+.771*Math.cos(a)),z=-5.246+.159*Math.cos(i*2)
      ball(s,x,z,.543+2.741*Math.sin(a),.156+.039*Math.sin(i*9),[0xa22c34,0xefc269,0xe14536][i%3])
    }
    post(5.656+4.579*j,-5.346,.381,.437,.332,1.083,ink)
  }
  for(let j=0;j<3;j++){
    const z=5.34-j*6.014
    post(5.02,z,15.571,.138,3.414,3.584,ink)
    for(let i=0;i<12;i++){
      const x=-2.069+1.27*i
      post(x,z,.227,.337,3.037,3.436,black)
      post(x,z,.192,.304,3.029,3.039,i%2?0xf0e4cb:0xfff2bd)
    }
  }
  for(let i=0;i<72;i++){
    const x=-2.511+.213*i
    post(x,0,.109,15.181,3.692,3.887,i%5===3?0xc6c8c8:white,milk,0,true)
    if(i%11===0)for(let j=0;j<3;j++){
      const z=-4.614+4.697*j
      post(x,z,.113,3.815,3.628,3.692,0xfffef6,white,0,true)
      s.diffuser(x,z,3.615,.114,3.697,4.02,3.497,.907)
    }
  }
  for(const z of [-2.53,.325,3.839]){
    for(let i=0;i<36;i++){
      const x=-2.55+.417*i,y=3.277+.298*((i%12)/6-1)**2
      const colour=[0xbd4133,0xf0bf57,0xd76338,0x9f2734][i%4]
      k.triangle(q(x,z,y),q(x+.33,z,y),q(x+.17,z-.036,y-.308),colour)
      beam(k,q(x,z,y+.016),q(x+.426,z,y+.018),.016,.014,red)
    }
  }
  for(let i=0;i<13;i++){
    const x=-1.202+.834*i
    chair(s,x,6.805,0,i%3?0x55575a:0x383b42)
    if(i%2)s.post(x,6.291,1.572,.46,.703,.771,elm)
    if(i%2)for(const j of signs)post(x+j*.565,6.291,.057,.064,.041,.719,ink)
  }
  k.passage('Shaw F · halls',q(13.588,-.093,0),q(4.151,-.093,.024),
    q(4.153,4.265,.024),q(-7.226,4.265,.028))
}

export function westCommons(s,name,w,d){
  const g=room(s,0,0,0,floor),{k,post}=g,p=[]
  post(0,0,w,d,-.299,-.014,0x90918e,0xd5cdc5,0,true)
  g.patch(0,0,w-.016,d-.016,'terrazzo',0)
  if(name==='D')dRooms(g,p)
  else if(name==='E')eRooms(g,p)
  else fHall(g,p)
  k.flush('Shaw '+name+' · third-floor common rooms')
  entranceGlass(k,p,'Shaw '+name+' · clear partitions')
}
