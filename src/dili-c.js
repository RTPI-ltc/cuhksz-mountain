// Diligentia C. VR 258 and 259 show opposite sides of one doorway
// axis. VR 260 sees a massage chair. The two pairings have been kept,
// while their positions in the wing remain inferred.
import {diliRoof} from './college-roofs.js'
import {pi,rectCorners,signs} from './site.js'
import {edge,milk,frame} from './envelope.js'
import {room,white} from './community-rooms.js'
import {stair} from './teaching.js'
import {piercedPlan} from './slab.js'
import {entranceGlass,bulletin} from './teaching-halls.js'
import {publicRoom,hallway,lightWall} from './dili-public.js'
import {band} from './dili-band.js'
import {tutorial,study} from './dili-seminars.js'
import {comfort,quiet,massage} from './dili-quiet.js'
import {cLobby} from './dili-lobbies.js'
import {cPassage} from './dili-court.js'

const cream=0xf7f1de,ground=.134,level=3.15,top=6.3,gold=0xe3ae36
const box=(a,b,c,d)=>[[a,b],[a,d],[c,d],[c,b]]
const x=-44.776,z=-8.983,Z=-13.946,run=z-Z,width=1.903,rise=level-ground
const hole=rectCorners(x,(z+Z)/2,width+.157,run)
const center=-50.511,L=-51.712,R=-49.31,axis=-7.67,front=-6.469,back=-8.871
function flight(s){
  const g=room(s,0,0,0,ground),{k,post,q}=g
  piercedPlan(g,box(-49.509,-14.5,-40.712,-7.394),[],0,'polished',.319)
  for(const [u,w] of [[-47.816,3.409],[-42.064,2.691]])post(u,-10.945,w,7.14,-.061,2.961,white)
  post(-44.807,-14.46,2.804,.133,-.038,2.978,milk)
  stair(g,x,z,0,rise,run,width,-pi/2,cream)
  for(const side of signs){
    const X=x+side*(width*.5+.079)
    g.rail([X,z],[X,Z],rise,1.07,frame,.876)
  }
  g.rail([x-width*.5-.079,z],[x+width*.5+.079,z],rise,1.07,frame,.876)
  g.diffuser(x,-8.187,2.697,.906,.109,3.56,2.576,.77)
  k.passage('Diligentia C · stair',q(x,-8.164),q(x,z),q(x,Z,rise),q(x,-15.191,rise))
  k.flush('Diligentia C · lobby stair')
}
function westBridges(s){
  const {post,k}=s
  // Lower bridge crosses the lane to Lai En. The upper two retain
  // their former profile. Only the lower landing is walkable.
  for(const h of [3.15,6.3,9.45]){
    post(-49,-28.9,3.3,5.8,h-.28,h,cream,cream,0,true)
    for(const u of [-50.65,-47.35]){
      post(u,-28.9,.2,5.8,h,h+.75,cream)
      post(u,-28.9,.12,5.8,h+.75,h+1.1,0x4f5454)
    }
    for(const v of [-26,-31.8]){
      for(const [u,w] of (h===level?[[-54.181,7.723],[-45.317,4.685]]:[[-50.54,15.04]]))
        post(u,v,w,.511,h-.212,h+.022,0xe0a328)
    }
  }
  for(const v of [-26,-31.8]){
    post(-50.5,v,15.1,.23,0,level,gold)
    post(-50.5,v,15.1,.23,5.631,12.62,gold)
    post(-54.153,v,7.78,.23,level,5.64,gold)
    post(-45.355,v,4.793,.23,level,5.64,gold)
    for(const t of signs)post(-49+t*1.24,v,.083,.369,level,5.699,milk)
    post(-49,v,2.585,.369,5.609,5.701,milk)
  }
  post(-50.45,-28.9,15.1,5.8,-.55,.02,0xa85b43)
  k.flush('Diligentia C · bridges above the tea lane')
}
function plain(f,a,b,shades=false){
  const e=edge(f,a,b)
  e.bar(0,e.w,-.054,3.172,white,.169,-.165)
  e.windows(.111,2.994,1,{margin:.456,width:.711,height:.498,bay:3.129,div:3,dep:.127})
  if(shades){
    const n=Math.max(1,Math.round(e.w/3.129))
    for(let i=0;i<n;i++){
      const u=(i+.04)*e.w/n
      e.panel(u,u+.658,.15,3.131,'airScreen',.308)
    }
  }
}
function stacked(f,a,b,c,d){
  f.post((a+c)/2,(b+d)/2,c-a,d-b,-.03,3.163,white)
}
function rearWing(f,panes){
  const {k,q,post}=f
  // The angled Lai En annex touches the far west corner of the wing.
  // Keep this end of the gallery to the east of that junction.
  piercedPlan(f,box(-58,-46.9,-43,-31.8),[],0,'quartz',.289)
  stacked(f,-58,-46.9,-50.218,-31.84)
  stacked(f,-47.788,-46.9,-43,-31.84)
  // Only the first 5.6 metres look out onto the lane. Beyond the
  // corner this wall abuts the upper floor of the lounge.
  plain(f,[-58,-31.807],[-58,-37.496])
  plain(f,[-43,-46.898],[-43,-31.807])
  const e=edge(f,[-50.221,-46.9],[-47.788,-46.9])
  lightWall(e,panes,3.159,1,{upper:false,shade:false})
  plain(f,[-47.779,-46.9],[-43,-46.9])
  const wall=edge(f,[-50.218,-31.849],[-50.218,-46.791])
  for(let i=0;i<3;i++)bulletin(wall,3.762+i*1.143,.86,.893,.051,i+1)
  const far=edge(f,[-47.788,-46.791],[-47.788,-31.859])
  for(let i=0;i<4;i++){
    const x=1.986+3.226*i
    far.bar(x,x+.939,.016,2.328,0xe3bd61,.138,-.039)
    far.bar(x+.721,x+.815,1.087,1.167,0x848781,.091,.096)
    far.bar(x+.289,x+.661,1.483,1.707,0xb99359,.011,.109)
  }
  post(-49,-31.87,2.587,.119,2.48,3.164,cream)
  hallway(f,[-49,-32.064],[-49,-46.335])
  k.passage('Diligentia C · long window',q(-49,-25.309),q(-49,-32.622),q(-49,-45.744))
}


const suites={C206:band,C203:comfort,C202:quiet,C224:massage,C222:tutorial,C214:tutorial,C215:study}
function second(s,panes){
  const f=room(s,0,0,0,level),{k,post,q}=f
  const fill=(x,z,a,w,d,id,name,door,opts={})=>{
    const r=publicRoom(f,panes,x,z,a,w,d,id,name,door,{soffit:3.157,sill:1.02,head:2.205,shade:false,college:true,half:.551,floor:'collegeTile',...opts})
    suites[id]?.(r)
  }
  const shape=[[-58,-26],[-58,.8],[-40.86,.8],[-40.86,-14.5],[-43,-14.5],[-43,-26]]
  piercedPlan(f,shape,[hole],0,'quartz',.277)
  piercedPlan(f,box(-30.58,-14.5,-20.3,.8),[],0,'quartz',.289)
  fill(-52.604,front,pi,5.396,.8-front,'C206','乐队排练室',3.284,
    {n:2,wide:true,head:1.997,ac:false,lamps:'gallery',hinge:-1,openAngle:100})
  stacked(f,-52.604,front,-40.86,.8)
  plain(f,[-52.604,.8],[-40.867,.8],true)
  const end=edge(f,[-58,front],[-58,back])
  lightWall(end,panes,3.171,1,{upper:false})
  const table=edge(f,[-40.858,front],[-51.041,front])
  for(let i=0;i<3;i++)bulletin(table,3.512+i*1.162,.653,.984,.065,i+1)
  // Rooms paired across a roughly 2.4 m wide hall. Looking backwards
  // from C222 the pods in C203 should be visible through both openings.
  // Matching floor and window corners in all four rooms give a
  // 3.2–3.4 m clear bay. The wall returns occupy the gap at each end.
  const rest={n:1,floor:'retreatOak',hinge:1,sill:1.011,head:1.942,ac:[2.234],blinds:[0]}
  fill(L,-16.708,-pi/2,3.464,L+58,'C203','舒心室',1.732,{...rest,openAngle:121})
  fill(R,-20.172,pi/2,3.464,-43-R,'C222','研讨室',1.732,
    {n:1,upper:false,wide:true,head:2.274,ac:[1.732],hinge:-1,openAngle:147})
  fill(L,-20.674,-pi/2,3.464,L+58,'C202','静思斋',1.732,{...rest,movable:true,openAngle:143})
  fill(R,-24.138,pi/2,3.464,-43-R,'C224','休闲室',1.732,
    {n:1,upper:false,floor:'retreatOak',hinge:-1,head:2.405,ac:[1.696],openAngle:102})
  for(const [a,b] of [[-58,L],[R,-43]]){
    stacked(f,a,-16.708,b,-16.423)
    stacked(f,a,-20.674,b,-20.172)
    stacked(f,a,-24.324,b,-24.138)
  }
  stacked(f,-58,-16.43,L,back)
  plain(f,[-58,back],[-58,-16.427])
  for(const [a,b] of [[-58,L],[-46.03,-43]])stacked(f,a,-26,b,-24.318)
  plain(f,[-58,-24.324],[-58,-25.975])
  plain(f,[-43,-25.975],[-43,-24.322])
  const rail=edge(f,[-46.038,-25.992],[-46.038,-24.283])
  rail.sign(.163,1.44,1.33,1.981,'C    2F','',{fg:'#8c5a28'},.137)
  stacked(f,R,-13.921,-45.861,back)
  stacked(f,-43.69,-14.5,-40.86,back)
  post(-42.023,-14.431,2.174,.151,-.093,3.167,white)
  const corner=edge(f,[-43,-16.425],[-43,-14.499])
  lightWall(corner,panes,3.157,1,{upper:false})
  const endBoard=edge(f,[L,back],[L,-16.428])
  endBoard.bar(.831,4.713,.517,2.347,0xb28c62,.077,.012)
  for(let j=0;j<3;j++)bulletin(endBoard,1.089+j*1.108,.771,.96,.107,j+1)
  for(const x of [center,-44.782])
    f.diffuser(x,-15.177,2.975,1.074,.14,4.326,2.87,.826)
  hallway(f,[center,axis],[center,-25.101],3.079,2.397)
  hallway(f,[-58+.624,axis],[-41.108,axis])
  hallway(f,[center,-15.14],[-44.119,-15.14],3.06,2.213)
  k.passage('Diligentia C · first landing',q(x,-15.191),q(center,-15.191),q(center,axis))
  k.passage('Diligentia C · turn by lounge',q(center,-25.146),q(-49,-25.146),q(-49,-27.119))


  // A second pair of teaching rooms across the bridge above the street.
  const opposite={n:1,upper:false,head:2.312,hinge:-1,movable:true,ac:[1.74]}
  fill(-23.494,front,pi,3.36,.8-front,'C214','研讨室',1.68,{...opposite,openAngle:112})
  fill(-26.854,back,0,3.36,back+14.5,'C215','学习室',1.68,{...opposite,openAngle:123})
  for(const [a,b] of [[-30.58,-26.854],[-23.494,-20.3]]){
    for(const [p,r] of [[-14.5,back],[front,.8]])stacked(f,a,p,b,r)
    plain(f,[a,.8],[b,.8],true)
    plain(f,[b,-14.5],[a,-14.5])
  }
  const closed=edge(f,[-20.349,back],[-20.349,front])
  closed.bar(0,closed.w,-.039,3.17,milk,.15,-.131)
  closed.bar(.416,1.99,.698,2.366,0xb99669,.068,.045)
  bulletin(closed,.617,.931,1.066,.131,3)
  hallway(f,[-30.462,axis],[-20.933,axis])
  k.passage('Diligentia C · street bridge',q(-42.436,axis),q(-29.396,axis))
  rearWing(f,panes)
  k.flush('Diligentia C · opened second floor and common rooms')
}

export function blockC(s,wing){
  const {k}=s
  // Above the public storeys retain the facing and exterior window bays.
  wing(box(-58,-14.5,-20.3,.8),12.62,diliRoof,4)
  wing(box(-58,-14.5,-40.86,.8),top,12.62,2)
  wing(box(-58,-14.5,-49.506,.8),-.6,level-.24,1)
  wing(box(-30.58,-14.5,-20.3,.8),-.6,level-.266,1)
  wing(box(-30.58,-14.5,-20.3,.8),top,12.62,2)
  wing(box(-58,-46.9,-43,-31.8),top,diliRoof,6)
  // The C elbow seen from directly above (182d) has a square opening.
  // The public floors below it remain continuous.
  const well=[[-58,-20.927],[-51.347,-20.927],[-51.347,-14.5]]
  wing([[-58,-26],...well,[-43,-14.5],[-43,-26]],top,diliRoof,6,undefined,well)
  s.patch(-54.673,-17.713,6.66,6.442,'roof',top+.038,0x998364)
  s.panel([-51.347,-14.516],[-58,-14.516],top,diliRoof-.022,0xeaac39)
  wing(box(-58,-26,-43,-14.5),-.5,level-.266,1)
  wing(box(-58,-31.8,-43,-26),12.62,diliRoof,4)
  cPassage(s)
  cLobby(s)
  westBridges(s)
  const panes=[]
  k.art.area('Diligentia C classrooms',.618)
  flight(s)
  second(s,panes)
  entranceGlass(k,panes,'Diligentia C · classroom windows')
  k.art.area('Diligentia')
}
