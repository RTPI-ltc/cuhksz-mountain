// Reconstruct three interiors from the campus survey. The address on each
// door is real. The lift position and the order along the corridor are inferred.
import {pi,signs} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {partition,room} from './community-rooms.js'
import {passengerLift} from './lift.js'
import {glassPair} from './passage-doors.js'
import {entranceGlass} from './teaching-halls.js'
import {paint,threshold,windowWall,roomFloor,services,greenCorner} from './harmonia-rooms.js'
import {cReception,boxing,meeting,club,study,photography} from './harmonia-activity.js'
import {dormitory,laundry} from './harmonia-student.js'

const lo=3.866,h=29.51,dy=(h-lo)/7,level7=lo+dy*5,level8=lo+dy*6
const cream=0xeeeae8,grey=0xa3a6a8,liftX=-26.54,liftZ=40.625
// Leave a single uninterrupted well, including the four intermediate
// residential floors. The ride passes them without opening the doors.
function deck(s,y,top,tone,interior=false){
  for(const [x,X,z,Z] of [
    [-35.1,-21.758,25.91,liftZ-2.678],
    [-35.1,-21.758,liftZ+.217,68.141],
    [-35.1,liftX-1.504,liftZ-2.678,liftZ+.217],
    [liftX+1.504,-21.758,liftZ-2.678,liftZ+.217]
  ]){
    s.post((x+X)/2,(z+Z)/2,X-x,Z-z,y,top,tone,0xbbbcb9,0,true)
    if(interior)s.patch((x+X)/2,(z+Z)/2,X-x,Z-z,'ash',top+.005,0xd9d9d4)
  }
}
export function cWing(s,P){
  deck(s,lo-.302,lo,cream,true)
  deck(s,lo+dy-.28,level7,cream,true)
  deck(s,level8-.277,level8,cream,true)
  s.post(-28.429,47.0255,13.342,42.231,h-.284,h,cream,grey,0,true)
  for(const [a,b] of [[25.91,32.836],[61.934,68.141]])
    s.post(-14.864,(a+b)*.5,13.788,b-a,lo-.302,h,cream,grey,0,true)
  s.fill(P,'roof',h+.014)
  for(const z of [25.998,68.054])s.post(-28.397,z,13.419,.171,lo,h,cream)
  // Windows facing the inner court replace only the centre bays.
  s.post(-21.854,46.972,.181,29.127,lo,lo+dy-.252,cream)
  for(const [a,b] of [[32.826,44.014],[47.662,61.958]])
    s.post(-21.851,(a+b)/2,.18,b-a,level7,h,cream)
  s.post(-34.973,47.023,.215,42.228,level7,h,cream)
  return P.map((a,i)=>edge(s,a,P[(i+1)%P.length]))
}

export function cFront(s){
  const {post,k}=s,panes=[]
  const offset=.184,f=room(s,0,0,0,offset)
  // The glazed pair is under the two white posters visible at the
  // centre of the red end wall in panorama 198.
  post(-28.492,46.562,13.058,36.463,-.989,.15,grey)
  post(-28.487,33.116,13.033,9.636,.12,lo-.25,0xb9b9b7)
  post(-28.487,56.235,13.033,17.106,.12,lo-.25,0xb9b9b7)
  post(-32.805,42.773,4.368,9.811,.132,lo-.267,grey)
  post(-30.503,44.02,.224,7.35,.144,lo-.268,paint)
  post(-29.22,39.314,2.411,2.763,.152,lo-.27,paint)
  post(-23.461,39.314,3.151,2.748,.16,lo-.267,paint)
  f.patch(-26.152,44.241,8.719,6.943,'porcelain',.008,0xe6e2db)
  f.post(-26.157,44.216,8.749,6.999,2.856,3.323,paint,paint,0,true)
  for(const [a,b] of [[40.586,41.216],[47.56,47.821]])
    post(-22.01,(a+b)/2,.234,b-a,.151,lo-.269,grey)
  partition(f,panes,[-21.863,47.568],[-21.863,41.077],3.103,
    [[3.238,2.426,'',glassPair('Harmonia C foyer',87,{frame:0x5a5d5d,warning:true})]],false,2.474,frame)
  entranceGlass(k,panes,'Harmonia C · glass foyer')
  k.threshold(f.q(-21.863,44.33,.012),s.angle-pi/2,2.332)
  cReception(f)
  k.flush('Harmonia C · the lodge and common foyer')
  passengerLift(s,liftX,liftZ,0,'Harmonia C',[
    ['1F',offset,'祥波 C 座大堂'],['2F',lo,'书院功能房'],
    ['7F',level7,'研究生样板房'],['8F',level8,'洗衣房']
  ],'祥波书院 C 座')
  k.passage('Harmonia · C entrance to lift',
    f.q(-15.821,44.33,.004),f.q(-21.863,44.33,.008),
    f.q(liftX,44.33,.009),f.q(liftX,liftZ+1.344,.008))
}

const functions=[
  [203,'研讨室',30.136,26.078,34.108,-3.064,84,meeting],
  [206,'社团活动室',38.35,34.263,42.459,3.232,-84,club],
  [207,'拳击室 · 早期',45.33,42.63,49.39,1.844,-82,boxing],
  [208,'自习室',53.969,49.542,58.392,3.611,-85,study],
  [209,'自习室',63.212,58.554,67.872,-3.811,84,study]
]
function functionFloor(s){
  const {k,post}=s
  k.art.area('Harmonia C · second floor',.708)
  // The west rooms are slightly wider than the door wall. The corner
  // column of C207 is padded, leaving two independent exits.
  post(-32.046,47.028,6.183,42.156,3.207,3.354,paint,paint,0,true)
  for(const [a,b] of [[34.093,34.271],[42.452,42.639],[49.384,49.549],[58.387,58.556],[67.866,68.095]])
    post(-31.681,(a+b)/2,6.758,b-a,-.037,3.342,paint)
  for(const [a,b,x] of [[26.031,37.946,-25.341],[37.944,40.726,-25.039],[40.718,52.142,-25.281],[59.383,67.976,-25.281]])
    post((x-21.867)/2,(a+b)/2,-21.867-x,b-a,-.035,3.391,paint)
  for(const z of [30.087,35.619,42.177,46.377,51.692,56.331,61.421,66.236]){
    const x=z<39?-26.957:-26.776
    post(x,z,.308,1.182,2.91,3.084,grey,paint,0,true)
    s.diffuser(x,z,2.896,.289,1.167,4.8,2.854,1.014)
    for(const t of signs)post(x+.042,z+t*.426,.012,.017,3.041,3.399,metal)
  }
  for(const z of [29.449,33.216,36.671,45.691,49.663,61.912,65.846]){
    const a=z<38?-25.342:-25.288
    post(a-.066,z,.125,1.196,.036,2.338,frame)
    post(a-.136,z,.087,1.065,.037,2.243,0x47516a)
    post(a-.193,z-.36,.05,.216,.981,1.023,metal)
    post(a-.188,z,.035,.347,1.651,1.77,0x26416d)
  }
  for(const z of [27.051,67.19])greenCorner(s,-25.91,z)
  k.flush('Harmonia C · lift landing and cross corridor')
  for(const [n,name,z,a,b,m,turn,build] of functions){
    const x=n===207?-30.989:n===206?-32.704:-31.685,id='C'+n
    const g=room(s,x,z,-pi/2),L=z-b,R=z-a,F=-35.034-x,B=(n===206?-30.328:-28.343)-x,H=3.184
    const width=1.112
    k.art.area('Harmonia '+id,.781)
    threshold(g,id,name,n===207?-.812:L,R,B,m,H,turn,width,B-F+.151,false,L,R)
    if(n===207){
      threshold(g,'C207 侧门',name,L,-.812,B,-3.404,H,72,1.104,B-F,false,L,R)
      k.threshold(g.q(-3.404,B,.021),g.angle,1.004)
      k.passage('Harmonia · C207 second door',g.q(-3.404,B+.883,.018),g.q(-3.404,B,.019),g.q(-3.404,B-1.325,.023))
    }
    k.threshold(g.q(m,B,.021),g.angle,width-.096)
    const bays=n===207?[[-3.814,2.367,6,.025,2.509,.947]]:
      [[L+.244,-.271,3,.091,2.853,1.134],[.286,R-.211,3,.092,2.853,1.134]]
    windowWall(g,id,L,R,F,H,bays)
    g.post((L+R)/2,B,R-L,.153,H,3.391,paint)
    roomFloor(g,L,R,F,B,H,n===207?0xc3d8f2:n===209?0xe8ddb8:0xc0d2df)
    services(g,L,R,F,B,H)
    k.flush('Harmonia '+id+' · windows and ceiling')
    const aisle=build(g,L,R,F,B,n),p=g.q(m,B-1.311,.026)
    const via=a<42.6?[[liftX,42.158],[-29.144,42.158]]:[[-26.748,42.23]]
    if(n===203)via.push([-29.144,36.924],[-26.903,36.924])
    k.passage('Harmonia · '+id+' threshold',s.q(liftX,liftZ+1.344,.009),
      ...via.map(([u,v])=>s.q(u,v,.008)),s.q(via.at(-1)[0],z-m,.016),g.q(m,B,.017),p)
    k.passage('Harmonia · '+id+' inside',p,...aisle.map(([u,v])=>g.q(u,v,.02)))
    k.flush('Harmonia '+id+' · equipment')
  }
  photography(s)
}
export function cRooms(s){
  functionFloor(room(s,0,0,0,lo))
  dormitory(room(s,0,0,0,level7))
  laundry(room(s,0,0,0,level8))
}
