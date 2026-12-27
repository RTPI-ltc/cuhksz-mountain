// The two floors form an L around the square. The elevated gallery
// crosses the opening beside the restaurant lift without closing the
// shared lobby underneath it. Door order, heights and stair are inferred.
import {diliRoof} from './college-roofs.js'
import {signs,pi,rectCorners} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,milk,metal} from './envelope.js'
import {lights} from './sports-fixtures.js'
import {stair} from './teaching.js'
import {entranceGlass,bulletin} from './teaching-halls.js'
import {piercedPlan} from './slab.js'
import {publicRoom,lightWall,hallway} from './dili-public.js'
import {displayRoom,boardroom} from './dili-display.js'
import {musicStudio,danceStudio,teaWithDean} from './dili-studios.js'
import {drawing,painting} from './dili-workshops.js'
import {reading,sunshine,seminar} from './dili-studies.js'
import {miniTheatre,television,recreation} from './dili-common.js'
import {bLobby} from './dili-lobbies.js'

const ground=.396,level=3.764,top=7.104,clay=0xe5a834,olive=0x568355
const left=-19.6,L=-14.017,R=-11.613,right=-6,center=-12.814
const high=-73.206,low=-70.804,axis=-72
const z0=-60.569,z1=-66.382,sx=-16.911,sw=1.892
const omit=rectCorners(sx,(z0+z1)/2,sw+.093,z0-z1)
function stairFoot(s,panes){
  const {k,q,post}=s
  const y=level-ground
  stair(s,sx,z0,0,y,z0-z1,sw,-pi/2,milk)
  k.passage('Diligentia B · west staircase',q(sx,-59.087),q(sx,z0),q(sx,z1,y),q(sx,-67.384,y))
  for(const side of signs){
    const x=sx+side*(sw/2+.052)
    s.rail([x,z0],[x,z1],y,1.078,0x696c68,.889)
  }
  s.rail([sx-sw/2-.052,z0],[sx+sw/2+.052,z0],y,1.078,0x696c68,.889)
  // Landing, the short wall behind the run and a window beside it.
  post(sx,-66.459,sw+.333,.151,-.118,2.895,white)
  post(L-.124,-63.481,.21,5.829,-.018,3.191,white)
  post(sx,-67.298,5.415,1.48,2.917,3.163,white,white,0,true)
  const west=edge(s,[left,-57.42],[left,-68.083])
  lightWall(west,panes,3.143,3,{upper:false})
  const f=edge(s,[L,-60.553],[L,-68.083])
  for(let j=0;j<2;j++)bulletin(f,3.759+j*.908,.813,.886,.018,j+3)
  f.sign(.371,3.617,1.348,1.855,'B 102    会议室   →','',{bg:'#516a49',fg:'#fffded'},.027)
  k.passage('Diligentia B · registration to stair',q(-17.196,-56.329),q(-17.196,-59.088),q(sx,-59.088))
  k.passage('Diligentia B · west entry to classrooms',q(-17.196,-59.088),q(center,-59.088))
  s.diffuser(-16.201,-58.938,3.031,.178,1.146,4.728,2.936,.768)
  const head=edge(s,[R,-57.475],[L,-57.475])
  head.sign(.181,2.211,1.361,2.032,'← 楼梯　2F','B 102　105 – 108',{bg:'#4e7054',fg:'#fcf9ec'},.107)
}

function first(s,panes){
  const f=room(s,0,0,0,ground),{k,q}=f
  const P=[[left,-80],[left,-57.412],[right,-57.412],[right,-68.037],[3,-68.037],[3,-80]]
  piercedPlan(f,P,[],0,'polished',.404)
  // Airy light-coloured doors towards the garden, darker double doors
  // for the administration meeting room at the end of the west side.
  const fill=(...args)=>build(publicRoom(f,panes,...args))
  fill(R,-60.952,pi/2,3.527,right-R,'B108','音乐室',1.688,
    {side:0xf1cf8a,n:1,curtain:false,lamps:'music',floor:'carpet',ac:false,shade:false,sill:.901,head:1.975})
  fill(R,-67.943,pi/2,6.991,right-R,'B107','形体室',2.078,
    {floor:'danceOak',n:2,upper:false,curtain:false,ac:false,lamps:'dance',shade:false,sill:.957,head:2.228})
  // Both 245 and 246 look onto trees through high transoms. Orient these
  // two bays towards the green strip instead of the narrow service court.
  fill(L,high,0,6.868,high+80,'B106','交流室',5.034,
    {n:2,floor:'studyTile',tint:0xe6eef4,lamps:'gallery',shade:false,ac:false})
  fill(-7.149,high,0,6.892,high+80,'B105','陈列室',1.462,
    {n:2,ac:false,floor:'studyTile',tint:0xe3eaf5,lamps:'gallery',shade:false})
  fill(L,-68.083,-pi/2,11.917,L-left,'B102','行政会议室',[],
    {n:4,upper:false,shade:false,ac:false,endDoor:true,floor:'carpet',tint:0x90969e,lamps:'office',sill:.812,head:2.202})
  // Behind the west stair, a short spur reaches the end of the meeting
  // room. The hall turns through ninety degrees at the green doors.
  f.post(-16.805,-79.966,5.587,.14,-.06,3.118,white)
  f.post(-8.737,-67.992,5.747,.101,-.053,3.115,white)
  f.post(-4.318,-68.187,3.357,.367,-.054,3.101,0xd9cdb9)
  f.post(-1.473,-69.786,2.351,2.891,-.061,3.167,white)
  f.post(1.366,-75.542,3.241,8.909,-.065,3.113,white)
  f.post(1.369,-69.567,3.247,3.147,-.071,3.113,white)
  f.post(-7.099,-69.678,8.927,3.173,2.977,3.071,white,white,0,true)
  for(let j=0;j<3;j++)f.diffuser(-10.303+2.882*j,-69.565,2.962,1.221,.135,3.788,2.784,.729)
  hallway(f,[center,-57.706],[center,-71.943])
  hallway(f,[-13.632,axis],[-.782,axis])
  stairFoot(f,panes)
  k.passage('Diligentia B · to meeting room behind stair',q(center,-67.197),q(-17.835,-67.197))
  k.passage('Diligentia B · across the end lobby',q(center,-71.867),q(-8.983,-71.867),q(-5.687,-71.867))
  k.passage('Diligentia B · around the hall',q(-10.676,-68.897),q(-4.027,-69.229),q(-4.027,-72.126))
  k.passage('Diligentia B · behind reception',q(-17.172,-54.077),q(-17.196,-56.352))
  k.flush('Diligentia B · green doors, west staircase and ground-floor corridor')
}

function recycle(e){
  const {l:{post,q,k}}=e
  e.panel(.023,5.151,.018,2.749,0xf2c5b8,.033)
  e.panel(.021,3.667,.03,1.611,0xc3432c,.048)
  k.triangle(q(.48,.051,1.61),q(1.771,.051,2.424),q(2.998,.051,1.61),0xc3432c)
  for(const x of [1.26,1.521])for(const y of [1.424,1.688])e.panel(x,x+.21,y,y+.206,milk,.059)
  e.panel(.178,.717,.231,2.078,'studioMirror',.079)
  e.bar(3.719,4.913,.034,2.337,0x3c2b29,.099,.049)
  e.panel(3.788,4.868,.058,2.267,0x53332d,.161)
  e.panel(4.436,4.657,1.089,1.912,0xbbd7d4,.181)
  e.bar(4.421,4.699,.885,.931,0xb8a685,.123,.156)
  e.sign(3.921,4.288,1.621,1.884,'B  2F','',{bg:'#315b4c',fg:'#faf9e4'},.187)
  for(const [i,c] of [0x297866,0x2d65b0,0x646376].entries()){
    const x=1.161+i*.68
    post(x,.45,.547,.47,.018,.871,c)
    post(x,.451,.602,.549,.864,.981,c)
    post(x,.451,.546,.436,.972,1.097,0x393a3e)
    e.sign(x-.226,x+.226,.417,.664,['厨余垃圾','可回收物','其他垃圾'][i],'',{fg:'#f7f7ea'},.707)
  }
}
function crossing(s,x,side){
  const e=edge(s,[x,side>0?-80:-65.6],[x,side>0?-65.6:-80])
  const m=side>0?8:6.4
  for(const [a,b] of [[0,m-1.369],[m+1.369,14.4]])e.bar(a,b,-.123,3.403,clay,.196,-.169)
  e.bar(m-1.37,m+1.37,2.631,3.386,clay,.196,-.169)
  for(const j of signs)e.bar(m+j*1.344-.054,m+j*1.344+.054,-.035,2.693,milk,.248,-.118)
  e.bar(m-1.427,m+1.427,2.606,2.716,milk,.248,-.118)
  e.sign(m-1.053,m+1.053,2.764,3.071,side>0?'B 203 – B 223':'B 225 – B 226','',{fg:'#5a4021'},.119)
}

// 235b shows one upright sash per floor on the ochre wall. The
// lowest one opens to the actual second-floor corridor.
function bGable(s,panes){
  const face=edge(s,[left,-45.371],[right,-45.371])
  const x=6.311,X=7.31,lo=level+.718,hi=level+2.218
  const solid=(a,b,h,H)=>face.bar(a,b,h,H,0xd0af80,.19,-.086)
  solid(0,x,3.261,diliRoof+.022)
  solid(X,13.605,3.261,diliRoof+.022)
  solid(x,X,3.261,lo)
  solid(x,X,hi,diliRoof+.022)
  lights(face.l,panes,[x,.016],[X,.016],2,lo,hi,.058,milk,false)
  face.bar(x,X,hi-.386,hi-.332,milk,.128,-.019)
  for(let j=0;j<6;j++){
    const y=top+(j+.241)*(diliRoof-top)/6
    face.reveal(x,X,y,y+1.498,.061,0xb3bcc7,milk,2,.141)
    face.bar(x,X,y+1.069,y+1.119,milk,.048,.177)
    face.panel(x+.031,X-.031,y+1.13,y+1.467,j===0?0xeceae4:0x77736d,.233)
  }
  face.bar(6.637,6.986,16.743,16.924,metal,.158,.093)
  face.bar(6.695,6.944,16.764,16.91,milk,.169,.109)
  const ret=edge(s,[right,-45.37],[right,-65.579])
  ret.bar(.006,20.208,3.279,3.592,milk,1.197,-.181,0xdfded5,true)
  for(const z of [.119,4.129,8.131,11.973])ret.bar(z,z+.214,.223,3.456,0xe4ddce,.452,-.196)
}

function second(s,panes,bridge){
  const f=room(s,0,0,0,level),{k,q,post}=f
  const P=[[left,-80],[left,-45.371],[right,-45.371],[right,-65.6],[3,-65.6],[3,-80]]
  piercedPlan(f,P,[omit],0,'quartz',.304)
  piercedPlan(f,rectCorners(22.9,-72.8,17.8,14.4),[],0,'quartz',.317)
  const fill=(x,z,a,w,d,id,title,door,opts)=>build(publicRoom(f,panes,x,z,a,w,d,id,title,door,
    {floor:'collegeTile',college:true,shade:false,sill:1.016,head:1.991,...opts}))
  const west=(a,b,...args)=>fill(L,a,-pi/2,a-b,L-left,...args)
  const east=(a,b,...args)=>fill(R,a,pi/2,b-a,right-R,...args)
  west(-45.371,-53.112,'B203','素描室',6.446,{n:3,openAngle:117,ac:[1.614,3.421,6.307]})
  west(-53.112,-60.432,'B207','迷你阶梯教室',1.659,{n:2,openAngle:98,floor:'carpet',tint:0xc8d0df,upper:false,wide:true,head:2.356,sill:.887})
  east(-53.026,-45.371,'B211','电视房',1.331,{n:2,openAngle:123,ac:[1.728,5.887],blinds:[0,1]})
  east(-60.432,-53.026,'B213','游戏房',1.71,{n:2,openAngle:166,hinge:1,ac:[2.675,6.171],blinds:[1]})
  fill(-19.6,high,0,11.626,high+80,'B216','舞蹈室',2.322,{n:4,floor:'danceOak',lamps:'dance',ac:[2.144,5.75,9.64]})
  fill(-7.974,high,0,4.522,high+80,'B221','绘画室',2.051,{n:1,hinge:1,ac:[.76],blinds:[0]})
  fill(-3.452,high,0,6.452,high+80,'B223','阅读室',5.49,{n:2,ac:[2.693,5.966]})
  // Two panoramas bear B225. Keep the seminar room opposite the club
  // room unnumbered until the contemporary assignment can be confirmed.
  fill(14,high,0,3.58,high+80,'B225','社团室',1.747,{n:1,ac:[2.559]})
  fill(17.58,high,0,8.78,high+80,'B226','学习室',7.41,{n:2,openAngle:111,ac:[3.136,7.227],blinds:[0]})
  fill(17.58,low,pi,3.58,5.204,'','研讨室',1.833,{n:1,openAngle:169,hinge:-1,curtain:false,upper:false,head:2.376,sill:.919,ac:[.714]})
  for(const [x,a,b] of [[.704,low,-65.6],[24.695,low,-65.6],[29.077,-80,low]]){
    const w=x<4?4.592:x<27?14.23:5.446
    post(x,(a+b)/2,w,b-a,-.118,3.348,white)
  }
  for(const [a,b] of [[-6,3],[17.58,31.8]]){
    const e=edge(f,[a,-65.6],[b,-65.6])
    e.windows(.183,3.067,1,{margin:.753,width:.714,height:.471,bay:3.078,div:3,dep:.176})
  }
  post(-3.175,-68.202,5.644,5.203,-.119,3.348,white)
  const westLight=edge(f,[left,-60.426],[left,high])
  lightWall(westLight,panes,3.349,4,{upper:false})
  const eastLight=edge(f,[-6,-65.615],[-6,-60.413])
  lightWall(eastLight,panes,3.349,2,{upper:false})
  bGable(s,panes)
  const back=edge(f,[26.339,-80],[31.8,-80])
  back.windows(.075,3.049,1,{margin:.444,width:.677,height:.544,bay:3.029,div:3,dep:.194})
  // Coloured houses and sorted bins from the college's common area
  // photographs. The only playable lift remains the one beside dining.
  recycle(edge(f,[-5.998,low],[-5.998,-65.62]))
  const display=edge(f,[26.355,high],[26.355,low])
  display.bar(0,display.w,.456,2.384,0xb3a27c,.143,-.081)
  for(let j=0;j<2;j++)bulletin(display,.181+j*1.054,.619,.949,.096,4-j)
  // Outside the stair enclosure, a long window faces the second court.
  // The route under the ceiling lights remains clear right out to the bridge.
  hallway(f,[center,-46.22],[center,axis])
  hallway(f,[left+.84,axis],[2.926,axis])
  hallway(f,[14.07,axis],[25.921,axis])
  post(-16.946,-60.499,5.411,.126,.026,3.241,white)
  post(-12.744,-45.468,13.724,.183,3.054,3.411,milk)
  for(const [z,Z] of [[-65.516,-60.424],[-70.778,-65.612]]){
    const x=-9.614
    f.diffuser(x,(z+Z)/2,3.112,1.351,.074,5.94,2.981,.791)
  }
  post(-16.641,-68.547,5.878,4.627,3.161,3.346,milk,milk,0,true)
  for(const x of [-18.442,-15.811])f.diffuser(x,-68.411,3.142,.239,.233,4.34,3.054,.727)
  for(const [x,j] of [[3,1],[14,-1]])crossing(f,x,j)
  bridge(3,14,axis,3.3,level)
  k.passage('Diligentia B · classroom landing',q(sx,-67.384),q(center,-67.384),q(center,axis))
  k.passage('Diligentia B · upper school gallery',q(-1.316,axis),q(16.06,axis))
  k.flush('Diligentia B · second-floor classrooms, yellow doors and crossing')
}

const rooms={B105:displayRoom,B102:boardroom,B108:musicStudio,B107:danceStudio,B106:teaWithDean,B216:danceStudio,B203:drawing,B221:painting,B207:miniTheatre,B211:television,B213:recreation,
  B223:reading,B225:seminar,B226:sunshine,'':seminar}
function build(r){rooms[r.id]?.(r)}
export function blockB(s,wing,bridge){
  const {k}=s
  const box=(a,b,c,d)=>[[a,b],[a,d],[c,d],[c,b]]
  wing(box(left,-80,right,-45.371),top,diliRoof,6)
  // The back of B has an ochre return between the two banks of ribs.
  // The roof opening is visible from 182b. Its depth is estimated.
  const well=[[right,-73.281],[.645,-73.281],[.645,-80]]
  wing([[right,-65.6],[3,-65.6],[3,-80],...well.slice().reverse()],top,diliRoof,6,undefined,well)
  s.patch(-2.678,-76.631,6.649,6.742,'roof',top+.031,0x918270)
  s.panel([right+.012,-80],[right+.012,-73.281],top,diliRoof-.03,0xe3a031)
  wing(box(-2.7,-68.031,3,-65.6),-.5,level-.307,1)
  wing(box(-.231,-80,3,-68.031),-.5,level-.307,1,undefined,[],e=>e.a[0]===-.231&&e.b[0]===-.231)
  s.post(22.9,-72.8,17.819,14.42,3.112,level-.292,milk)
  s.post(-4.35,-72.761,3.303,14.479,-.7,.01,0x914737)
  s.post(-.185,-74.093,11.242,11.958,-.513,.056,0xaa8c80)
  wing(box(14,-80,31.8,-65.6),top,diliRoof,6)
  wing(box(3,-80,14,-65.6),12.62,diliRoof,4)
  for(const u of [3,14]){
    s.post(u,-72.8,.25,14.6,-.15,level-.046,clay)
    s.post(u,-72.8,.25,14.6,top,12.65,clay)
  }
  for(const h of [top,9.951])bridge(3,14,-72,3.3,h)
  k.flush('Diligentia B · three crossing galleries and residence')
  bLobby(s)
  k.art.area('Diligentia B classrooms',.614)
  const panes=[]
  first(s,panes)
  second(s,panes,bridge)
  entranceGlass(k,panes,'Diligentia B · operable sashes and transoms')
  k.art.area('Diligentia')
}
