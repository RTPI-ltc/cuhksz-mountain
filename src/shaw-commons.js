// Common rooms on the west terrace. Numbers and functions follow the
// college directory. The arrangement within each storey is inferred from
// the outside decks, the room panoramas and the existing building outlines.
import {dRooms} from './shaw-study.js'
import {stillness,respite} from './shaw-quiet.js'
import {edge,frame,milk} from './envelope.js'
import {signs,pi,arc} from './site.js'
import {chair,table} from './hall-furniture.js'
import {shelf,lounge} from './library-fixtures.js'
import {beam,column} from './spatial.js'
import {lights,entry,wall,pot,ball} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {partition,ceiling,room,white,black} from './community-rooms.js'

const floor=8.494,top=3.925,gold=0xebc151
const blacktop=0x333235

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

function eRooms(s,p){
  const {k,q,post}=s
  // The covered link from D enters the south gallery on the short end.
  row(s,p,[-16.955,8.39],[16.955,8.39],true)
  row(s,p,[16.955,-8.39],[-8.189,-8.39])
  row(s,p,[-10.613,-8.39],[-16.955,-8.39])
  endWall(s,p,[-16.955,-8.39],[-16.955,8.39])
  wall(s,[16.955,-8.39],[16.955,5.861],.225,0,top,white)
  partition(s,p,[16.937,8.347],[16.937,5.871],top,[[1.28,1.781,'E   ·   3F']])
  // One door opens onto the external gallery at the rear of E.
  partition(s,p,[-10.628,-8.37],[-8.167,-8.37],top,[[1.216,1.901,'F 座连廊']],false)
  s.patch(.006,6.75,33.88,3.224,'polished',.014,0xe0d8ce)
  s.patch(-9.381,-1.639,3.191,13.601,'polished',.016,0xe0d8ce)
  s.patch(-13.807,-1.633,5.913,13.308,'oakDeck',.029,0xffedd5)
  partition(s,p,[-10.91,5.324],[-10.91,-8.28],3.649,[[4.001,1.719,'E301   冥想室']],false)
  wall(s,[-16.94,5.343],[-10.883,5.343],.143,0,3.666,white)
  wall(s,[-7.846,5.343],[-7.846,-8.258],.163,0,3.665,white)
  partition(s,p,[-7.79,5.343],[16.885,5.343],3.653,[[6.717,1.854,'E302   逸空间'],[21.33,1.84,'']])
  ceiling(s,0,0,33.621,16.611,3.679)
  stillness(s)
  respite(s)
  const m=room(s,0,0,0,.019)
  s.patch(10.036,-1.47,13.568,13.455,'honey',.015)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const x=6.12+i*4.377,z=-5.992+j*3.618
    if(i===1&&j===2)continue
    table(m,x,z,[0x7e9a57,0xc4bfaa,0x9a694e],white,0,4)
  }
  for(const z of [-5.374,1.607])lounge(m,15.225,z,4.291,pi/2,0x849564)
  shelf(m,[13.46,-2.95],[13.46,-.266],6,.455)
  for(const x of [5.659,14.175])pot(m,x,-7.388,1.182)
  // The F end of the link is a little oblique to E. A small bridge
  // and an overhead return close the gap at the two angled ends.
  for(const y of [0,3.895])post(-9.361,-8.758,3.588,1.011,y-.291,y,white,white,0,true)
  for(const x of [-10.933,-7.766])post(x,-8.769,.164,.914,-.029,3.876,white)
  post(17.12,7.051,.643,2.413,-.267,.006,white,0xd8cec1,0,true)
  k.passage('Shaw E · connecting gallery',q(18.127,7.098,.019),q(15.047,7.098,.017),
    q(-9.363,7.098,.017),q(-9.363,-8.774,.014),q(-9.363,-10.322,.016))
  k.passage('Shaw E · shared room',q(15.047,7.098,.017),q(-1.087,7.098,.017),q(-1.087,1.409,.019))
  k.passage('Shaw E · approach to E301',q(-9.363,7.098,.017),q(-9.363,1.323,.02))
}

// F301 is in the raised court wing. This tower level holds its approach
// from E and the turn into the photographed classroom.
function fGallery(s,p){
  const {k,q,post}=s
  const w=12.86,d=7.62
  row(s,p,[-w,d],[w,d],true)
  row(s,p,[w,-d],[-6.124,-d])
  row(s,p,[-8.514,-d],[-w,-d])
  wall(s,[-w,-d],[-w,d],.221,-.05,top,milk)
  entry(s,[w,d],[w,-d],7.713,2.368,top,'',1,milk,2.667)
  for(const z of [-1.797,1.771]){
    const a=z<0?-5.649:-12.736
    post((a+12.757)*.5,z,12.757-a,.126,-.012,3.839,white)
    for(let i=0;i<4;i++){
      const u=-3.741+i*4.28
      const e=edge(s,[u-1,z-.069*Math.sign(z)],[u+1,z-.069*Math.sign(z)])
      e.panel(.013,1.954,.127,2.461,0xb6885d,z<0?.024:-.024)
      e.panel(.141,.621,1.117,2.242,0x70777e,z<0?.041:-.041)
    }
  }
  s.patch(.13,0,25.144,3.573,'polished',.017,0xe5e0dd)
  post(-7.327,-7.978,2.626,1.424,-.198,.019,0xc4b8ae,white,0,true)
  ceiling(s,0,0,25.568,15.159,3.683)
  k.passage('Shaw F · tower passage',q(13.588,-.093,0),q(-7.314,-.093,.017),q(-7.314,-8.611,.018))
}

export function westCommons(s,name,w,d){
  const g=room(s,0,0,0,floor),{k,post}=g,p=[]
  post(0,0,w,d,-.299,-.014,0x90918e,0xd5cdc5,0,true)
  g.patch(0,0,w-.016,d-.016,'terrazzo',0)
  if(name==='D')dRooms(g,p,endWall)
  else if(name==='E')eRooms(g,p)
  else fGallery(g,p)
  k.flush('Shaw '+name+' · third-floor common rooms')
  entranceGlass(k,p,'Shaw '+name+' · clear partitions')
}
