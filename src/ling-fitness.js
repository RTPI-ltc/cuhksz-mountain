// Campus VR 82486947. This is the blue and salmon-coloured lower floor,
// distinct from the yellow piers and dark rubber at the P service centre.
// Coordinates here are relative to the panorama, facing the mirror.
import {room,white,ink} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {slab,glassWall,liner} from './north-rooms.js'
import {glassPair,swingDoor} from './passage-doors.js'
import {entranceGlass} from './teaching-halls.js'
import {analogClock,lights} from './sports-fixtures.js'
import {mirror} from './training.js'
import {column,downlight} from './spatial.js'
import {cassette} from './minerva-fit.js'
import {lingMachines} from './ling-machines.js'
import {lingReception} from './ling-desk.js'

const x0=-16.633,z0=-3.638,H=3.496
const L=-12.983,R=14.697,F=-10.128,B=4.027
const ivory=0xf1edda,black=0x28272b,pale=0xc2c7c0
const lobbyZ=2.685-z0,lobbyRight=17.614
const door=-.213
function plain(s,a,b,base=black,h=H){
  const e=edge(s,a,b)
  e.bar(0,e.w,-.064,h+.02,ivory,.129,-.129)
  e.bar(.004,e.w-.004,.011,.112,base,.031,-.013)
  return e
}
function wallLight(e,a,b,h){
  const p=(x,y)=>e.l.q(x,.014,y)
  e.l.k.art.skin('poolWallLight',[p(a,.108),p(b,.108),p(b,h),p(a,h)],2.05,3.496)
}
function emergency(e,x,w=1.634,top=2.461){
  e.bar(x-w/2-.046,x+w/2+.046,.021,top+.052,metal,.104,.003)
  for(const j of [-1,1]){
    const m=x+j*w/4
    e.bar(m-w/4+.011,m+w/4-.011,.028,top,pale,.029,.11)
    e.bar(x+j*.099-.02,x+j*.099+.02,.961,1.154,metal,.084,.123)
  }
  e.bar(x-.243,x+.243,top+.161,top+.349,white,.147,.005)
  e.panel(x-.227,x+.227,top+.175,top+.334,0x166850,.157)
  e.sign(x-.193,x+.193,top+.19,top+.319,'出口','',{fg:'#effdc4'},.164)
}
// 184b has two fixed panes either side of a pair of light framed doors.
// Their connection to the solid door beside the desk is inferred.
function entrance(s,panes,a,b){
  const {k,post,q}=s,m=(a+b)/2,z=lobbyZ+.217
  const pair=glassPair('Ling fitness · gallery',90,{frame:milk,handle:[.715,1.467],bars:metal})
  glassWall(s,panes,[a,z],[b,z],3.046,[[m-a,1.798,'',pair]],{frame:milk,height:2.358,outdoor:true})
  for(const u of [a,b])post(u,lobbyZ+.076,.085,.326,.016,3.085,milk)
  post(m,lobbyZ+.113,b-a+.116,.347,3.019,3.114,milk,milk,0,true)
  const left=10.28
  plain(s,[left,lobbyZ],[left,B])
  plain(s,[lobbyRight,F],[lobbyRight,lobbyZ])
  plain(s,[R,-1.773],[lobbyRight,-1.773])
  for(const [u,U] of [[left,a],[b,lobbyRight]])post((u+U)/2,lobbyZ-.102,U-u,.05,0,H,ivory)
  const west=edge(s,[left,B],[R,B])
  west.bar(1.533,2.949,1.248,1.937,frame,.053,.147)
  west.sign(1.566,2.918,1.281,1.909,'健身房  →','FITNESS CENTRE',{bg:'#513065',fg:'#fff4ce'},.207)
  for(const [u,v] of [[13.028,5.231],[16.122,4.284],[16.356,.334]]){
    downlight(s,u,v,H,.081,3.431,H-.164,.836)
  }
  const jamb=edge(s,[R,F],[R,B])
  const t=door-F,w=1.216
  for(const [u,U] of [[0,t-w/2],[t+w/2,B-F]]){
    jamb.bar(u,U,-.093,H,ivory,.164,-.082)
    jamb.bar(u,U,.01,.109,black,.186,-.093)
  }
  jamb.bar(t-w/2,t+w/2,2.284,H,ivory,.164,-.082)
  for(const x of [t-w/2,t+w/2])jamb.bar(x-.059,x+.059,.015,2.341,0x936e4a,.216,-.107)
  jamb.bar(t-w/2,t+w/2,2.256,2.341,0x936e4a,.216,-.107)
  jamb.sign(t-.233,t+.233,2.496,2.683,'出口','',{fg:'#e6ffbb',bg:'#275c3d'},.109)
  jamb.sign(t+.681,t+.902,1.104,1.301,'健身房','',{bg:'#5d335a',fg:'#fff2da'},.115)
  analogClock(jamb,t-3.061,2.59,.216)
  k.threshold(jamb.l.q(t,0,.015),jamb.l.angle,w-.116)
  swingDoor(jamb.l,'Ling fitness · inner door',t-w/2+.064,0,w-.128,-93,0x9e704a,false,
    {text:'健身房',rect:[.331,.756,1.662,1.812,.043],style:{fg:'#f7f2d6',bg:'#694067'}},null,false)
  k.passage('Ling fitness · courtyard doors',q(m,9.775,.025),q(m,z,.007),q(m,5.299,.007),
    q(16.224,5.199,.007),q(16.265,2.558,.007),q(16.211,door,.007),q(R,door,.007),q(13.419,door,.007))
}

function boundary(s,panes){
  const {post}=s
  const west=edge(s,[L,B],[L,F])
  west.bar(0,B+.51,-.072,H,white,.123,-.125)
  west.bar(B+4.704,B-F,-.072,H,white,.123,-.125)
  emergency(west,B-2.112,1.823,2.413)
  const window=(z,Z)=>{
    lights(s,panes,[L,Z],[L,z],2,.061,3.38,.066,frame,false)
    for(let i=0;i<=12;i++)post(L-.258,z+(Z-z)*i/12,.028,.031,.035,1.122,metal)
    post(L-.258,(z+Z)/2,.063,Z-z+.047,1.106,1.163,metal)
    post(L-.267,(z+Z)/2,.592,Z-z+.08,.016,.113,metal)
  }
  window(-2.461,-.51)
  window(-4.704,-3.592)
  post(L-.069,-3.027,.192,1.131,.007,H,white)
  // A shallow lightwell beyond the high panes, screened from the road.
  const p=(z,y)=>s.q(L-.471,z,y)
  for(const [u,U] of [[-4.704,-3.592],[-2.461,-.51]]){
    s.k.fixture(null,[p(u,.178),p(U,.178),p(U,3.37),p(u,3.37)],0,0,0)
  }
  const shadow=edge(s,[L-.512,1.114],[L-.512,-5.722])
  shadow.bar(0,shadow.w,-.12,H,0xe6eaed,.103,-.137)
  for(const z of [-3.933,-1.574])s.diffuser(L-.396,z,H-.042,.215,.775,2.826,3.21,1.283)
  // Looking straight ahead, a fire door steps out to the left of the mirror.
  const face=plain(s,[L,-7.961],[-4.244,-7.961])
  emergency(face,-5.483-L,1.631,2.51)
  plain(s,[-4.244,-7.961],[-4.244,F])
  const e=plain(s,[-4.244,F],[R,F])
  // The recessed lights run along the edges of the lowered ceiling.
  for(const [u,v,w,d] of [[1.23,-9.327,10.318,.082],[-4.033,-8.794,.081,1.682],
    [-8.571,-7.849,8.453,.085],[8.342,-9.426,4.193,.074]]){
    s.diffuser(u,v,H-.131,w,d,3.736,H-.244,.834)
  }
  mirror(e,.137,12.02,2.381)
  e.bar(.14,12.03,.022,.159,0x373332,.056,.17)
  // The soffit steps inward at the mirror and carries concealed lighting.
  for(const [a,b] of [[-3.99,2.287],[2.529,3.92]]){
    post((a+b)/2,F+.49,b-a,.959,H-.121,H,ivory,ivory,0,true)
    s.diffuser((a+b)/2,F+.982,H-.101,b-a,.076,3.32,3.04,.438)
  }
  const back=plain(s,[R,B],[L,B])
  for(const x of [-2.456,-.81,.842]){
    wallLight(back,R-x-.824,R-x+.824,H)
    downlight(s,x,3.622,H,.051,2.14,H-.278,.493)
  }
  back.bar(15.374,15.53,.379,.498,milk,.039,.012)
  for(const x of [15.417,15.487])back.bar(x-.011,x+.011,.444,.473,ink,.031,.048)
}

function vinyl(s){
  // In 276d the strip is about two metres across. A second oblique run turns at
  // the base of the nearest pier, then repeats along the treadmill row.
  const main=[[L,F],[R,F],[R,B],[L,B]]
  s.fill(main,'lingVinyl',.008,0x32b6b8)
  const strip=(a,b,z,Z,i=0)=>s.fill([[a+.48*z,z],[b+.48*z,z],[b+.48*Z,Z],[a+.48*Z,Z]],
    'lingVinyl',.014+i*.0003,0xffbe88)
  strip(-.393,1.684,F,B)
  for(const [i,a] of [3.647,7.701,11.726].entries())strip(a,a+2.066,i===0?-7.744:-9.973,i===2?1.769:B,i)
}
function ceiling(s){
  for(const [u,v,a] of [[.187,1.265,0],[-5.459,1.287,0],[-8.814,1.112,0],[.138,-7.48,0],[7.567,1.14,-.414]]){
    const unit=room(s,u,v,a)
    cassette(unit,0,0,H)
    for(const n of [-1,1]){
      unit.post(.31*n,0,.052,.586,H-.085,H-.052,frame,ink,0,true)
      unit.post(0,.308*n,.594,.046,H-.085,H-.052,frame,ink,0,true)
    }
    unit.post(0,0,.47,.466,H-.082,H-.07,0x47483e,ink,0,true)
    for(let i=-2;i<3;i++)unit.post(0,i*.091,.473,.011,H-.095,H-.079,0xcdbd94,white,0,true)
  }
  const strip=(x,z,a=0)=>{
    const t=room(s,x,z,a,x<=-4.06&&z>2?-.307:0)
    t.post(0,0,.171,1.149,H-.091,H-.008,0xcecdc6,white,0,true)
    t.post(0,0,.131,1.088,H-.106,H-.091,0xfff8e9,white,0,true)
    t.diffuser(0,0,H-.109,.128,1.064,3.714,H-.137,.875)
  }
  for(const u of [-11.34,-9.021,-6.442,-4.122,-1.626,.601,2.982,5.421])strip(u,-.951)
  for(const u of [-11.462,-8.646,-5.776,-1.724])strip(u,2.307)
  for(const u of [-6.414,-3.565,-.559,2.487,6.652,9.078,11.647])strip(u,-6.444)
  for(const [x,z] of [[-.623,-8.016],[1.45,-8.046],[-2.424,-8.05]])downlight(s,x,z,H,.057,2.541,H-.13,.648)
  for(const [u,v] of [[4.801,2.42],[9.138,-1.334],[10.448,.184],[11.826,-4.388],[13.754,-2.941]])strip(u,v,-.416)
  for(const [x,z] of [[-.772,-1.603],[-1.721,.351],[6.733,-3.11],[4.149,3.158],[12.42,-6.272]]){
    column(s,x,z,.064,H-.069,H,0xe5e1d6,11,.088,true)
    column(s,x,z,.039,H-.091,H-.065,frame,10,.043,true)
  }
}
export function lingFitness(g,bed,a,b){
  const s=room(g,x0,z0,0,bed),{k}=s,panes=[]
  k.art.area('Ling fitness',.49)
  slab(s,L-.849,lobbyRight,F-.18,lobbyZ+.325,'porcelain',.001,0xd4cfc0)
  liner(s,L-.889,lobbyRight,F-.18,2.041,H)
  liner(s,L-.889,-4.06,1.953,lobbyZ+.144,3.192)
  liner(s,-4.06,lobbyRight,2.04,lobbyZ+.144,H)
  s.post(-8.91,1.967,9.704,.044,3.192,H,ivory)
  s.post(-4.05,4.042,.048,4.062,3.192,H,ivory)
  vinyl(s)
  boundary(s,panes)
  entrance(s,panes,a-x0,b-x0)
  ceiling(s)
  entranceGlass(k,panes,'Ling fitness · lobby doors and west glazing')
  lingReception(s,H)
  lingMachines(s,H,wallLight)
  const {q}=s,m=(a+b)/2-x0
  k.passage('Ling fitness · cross from lawn',g.q(-14.814,13.089,bed+.042),
    g.q(-8.617,10.206,bed+.034),q(m,11.787,.022),q(m,9.775,.025))
  k.passage('Ling fitness · beside the treadmills',q(13.419,door,.007),q(12.349,-.873,.016),
    q(11.283,-1.945,.016),q(9.685,-1.868,.016),q(6.512,-.779,.016),
    q(3.334,-.559,.016),q(1.427,-.327,.016),q(0,0,.013))
  k.passage('Ling fitness · to the windows',q(0,0,.013),q(-2.976,.443,.016),
    q(-4.869,.444,.016),q(-7.467,-.289,.013),q(-8.625,-1.679,.013),q(-10.286,-1.98,.016),
    q(-11.83,-1.862,.016))
  k.passage('Ling fitness · free weights',q(0,0,.013),q(-2.418,-.249,.016),
    q(-2.874,-1.232,.016),q(-2.799,-2.641,.016),q(-2.443,-4.937,.016),q(-1.699,-5.498,.016),q(.122,-6.307,.016))
  k.flush('Ling fitness · equipment and joinery')
  k.art.area('Ling')
}
