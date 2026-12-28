// Muse 229–231. The two keyboards are on opposite sides of the
// shared landing, each with its own clock, high table and window bays.
import {signs,pi} from './site.js'
import {room,piano} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {pot,analogClock} from './sports-fixtures.js'
import {pianoCover} from './harmonia-music.js'
import {shellChair} from './muse-workshops.js'
import {portal,ivory,snow,ink,floor,ac,sensor} from './muse-common.js'
import {blue,plain,railWindow,rowLights,mapleDesk,stonePot,bulletin,highSeat,waste} from './muse-study-furniture.js'

const graphite=0x252429,velvet=0x851733
export function egress(e,m,alarm=false,h=2.442){
  e.bar(m-.201,m+.201,h-.083,h+.083,0x2b4939,.041,.1)
  e.sign(m-.162,m+.162,h-.057,h+.065,'安全出口','EXIT',{fg:'#d9fff1',bg:'#154d36'},.152)
  if(!alarm)return
  e.bar(m+.27,m+.553,h-.081,h+.057,ivory,.066,.096)
  for(const side of signs){
    const x=m+.411+side*.104
    e.bar(x-.019,x+.019,h+.052,h+.123,metal,.026,.131)
    e.bar(x-.045,x+.045,h+.094,h+.164,snow,.059,.154)
  }
}

function keyCase(s,covered,earlier=false){
  const {k,q,post}=s
  piano(s,0,0,0,0x18171d)
  if(covered){
    pianoCover(s)
    // The cloth also covers the bench in the C208 view.
    post(0,.815,.813,.409,.288,.502,0x731127,0x951837)
    for(let i=0;i<18;i++){
      const P=(n,h,d)=>q((n-9)*.0453,1.014+d*Math.cos(n*1.51),h+.008*Math.cos(n*1.971))
      k.quad(P(i,.487,.013),P(i+1,.487,.013),P(i+1,.051,.055),P(i,.051,.055),i%4?0x761226:0x8b0e24)
    }
    return
  }
  // The red cover is folded over the lid of C207. A polished fallboard
  // is visible all the way down to the white keys and the brass pedals.
  post(0,-.078,1.616,.553,1.248,1.306,velvet,0x9e2445)
  post(0,.109,1.432,.091,.804,1.176,0x151318)
  post(0,.122,1.462,.123,1.116,1.219,0x221f23,graphite)
  post(0,.138,1.411,.047,.816,.834,0xc6a466)
  post(0,.221,.432,.061,.889,.941,graphite)
  for(const j of signs){
    const x=.806*j
    for(let i=0;i<10;i++){
      const p=(n,h,r)=>q(x+j*(1.09+.85*Math.sin(n*2.71))*r,-.339+n*.058,h+.01*Math.sin(n*2.41))
      k.quad(p(i,1.298,.008),p(i+1,1.298,.008),p(i+1,.468,.043),p(i,.468,.043),i%3?velvet:0x961c35)
    }
  }
  for(const j of [-1,0,1])post(j*.081,.151,.045,.21,.066,.103,0xd7ad56)
  const logo=edge(s,[-.56,.156],[.56,.156])
  if(!earlier)logo.sign(.42,.7,.953,1.002,'YAMAHA','',{fg:'#d5b373',serif:true},.027)
}
function plantStand(s,x,z,empty=false){
  const t=room(s,x,z),{q,k}=t
  column(t,0,0,.31,1.061,1.092,0xdbc3a1,24,.311)
  column(t,0,0,.308,1.088,1.098,0xfff9f0,24)
  for(let j=0;j<3;j++){
    const a=pi*2*j/3+.29,X=Math.cos(a),Z=Math.sin(a)
    beam(k,q(.276*X,.276*Z,.029),q(.133*X,.133*Z,1.066),.042,.042,0xd9ad72)
  }
  for(let i=0;i<20;i++){
    const P=n=>q(.224*Math.cos(n*pi/10),.224*Math.sin(n*pi/10),.383)
    beam(k,P(i),P(i+1),.017,.018,ivory)
  }
  if(!empty)pot(room(t,0,0,0,1.09),0,0,.215)
}
export function tilePiano(s,{id,L,R,F,B,m,w,H,name}){
  const {post,k}=s,open=id==='C207'
  floor(s,L,R,F,B,0xf9f9f6,'practiceCarpet',H)
  const pitch=open?.554:.549
  for(let j=-4;j<5;j++)for(let i=-4;i<4;i++){
    const x=(open?.067:.006)+i*pitch,z=(open?.23:-.072)+j*pitch
    const a=Math.max(L,x),b=Math.max(F,z),u=Math.min(R,x+pitch)-a,v=Math.min(B,z+pitch)-b
    if(u>.009&&v>.009)s.patch(a+u/2,b+v/2,u-.001,v-.001,'mediaCarpet',.022,
      ((i+j+(open?0:1))%2)?0xfff6ed:0x355e91)
  }
  const left=plain(s,L,B,L,F,H),right=plain(s,R,F,R,B,H),rear=edge(s,[R,B],[L,B])
  const a=open?-1.353:-1.314,b=open?1.13:.665
  const parts=[left,right,plain(s,L,F,a,F,H),plain(s,b,F,R,F,H)]
  for(const e of parts)e.panel(.002,e.w-.002,.01,H,'acousticOak',.079,0xf5ce9e)
  const win=railWindow(s,id,a,F,b,F,open?[.627,1.269]:[1.213],H,.329,1.051,false,open?2.694:2.711)
  win.bar(.022,b-a-.022,.287,.337,0xd9a66e,.363,-.089)
  post((a+b)/2,F+.155,b-a,.161,.019,.302,0xd4a268)
  // The lower ledge has the same perforated face as the reveals.
  edge(s,[a,F],[b,F]).panel(.01,b-a-.01,.03,.303,'acousticOak',.238,0xf5ce9e)
  portal(s,id,name,L,R,B,m,open?89:-89,w,B-F,open,H,0x89725a)
  const mid=R-m
  for(const [l,r,y] of [[.002,mid-w/2-.048,.008],[mid+w/2+.048,rear.w-.002,.008],
    [mid-w/2-.05,mid+w/2+.05,2.321]])rear.panel(l,r,y,H,'acousticOak',.09,0xf5ce9e)
  egress(rear,mid,true,2.504)
  const side=open?1:-1
  rear.bar(mid+.679*side-.053,mid+.679*side+.053,2.094,2.227,0x365947,.047,.094)
  for(const i of [0,1])rear.bar(mid+.71*side-.048+i*.139*side,mid+.71*side+.048+i*.139*side,1.49,1.597,ivory,.034,.11)
  if(open){
    analogClock(edge(s,[L+.056,B],[L+.056,F]),B+.167,2.415,.145)
    bulletin(left,B-.017,1.584,.372)
  }else{
    analogClock(edge(s,[R,B-.058],[L,B-.058]),R+.451,2.429,.144)
    bulletin(rear,R+.431,1.604,.36)
  }
  const head=open?2.343:2.627
  post(R-.181,(F+B)/2,.482,B-F,head,H,0xf1eeea,ivory,0,true)
  if(!open)post(L+.095,(F+B)/2,.299,B-F,head-.01,H,ivory,ivory,0,true)
  ac(s,R-.078,open?-.662:-.485,pi/2,head+.037)
  for(const u of [-1.096,.598])for(const v of [-.97,1.026])downlight(s,u,v,H,.067,2.657,H-.102,.655)
  const u=open?-.602:.619
  post(u,.635,.312,.187,H-.033,H-.002,ink)
  for(const i of signs)downlight(s,u+.074*i,.635,H-.033,.056,2.731,H-.142,.481)
  sensor(s,.273,-.506,H)
  k.flush('Muse '+id+' · alternating carpet and timber panels')
  const alternate=open?null:collegePiano(s,F)
  const U=open?R-.825:L+.921
  keyCase(room(s,U,B-.445,pi),!open)
  plantStand(s,R-.574,open?-.89:-.843)
  highSeat(s,R-.603,open?-.099:-.021,pi/2,graphite)
  highSeat(s,open?.908:.765,F+.353,pi,graphite)
  pot(s,L+.414,F+.409,open?1.32:1.25)
  const current=k.flush('Muse '+id+' · piano, bench and two stools')
  if(alternate)current.periodGeometry=alternate
}

// The earlier college photograph has no room number. Fit the narrower
// C208 window, with a separate set of furniture just for that comparison.
function collegePiano(s,F){
  const {k}=s
  keyCase(room(s,-1.204,.51,-pi/2),false,true)
  plantStand(s,1.136,.292,true)
  for(const [x,z,a] of [[.673,.096,1.107],[1.036,.814,.426],[1.167,-.091,pi]])
    highSeat(s,x,z,a,graphite)
  for(let i=0;i<8;i++)pot(room(s,-1.126+i*.217,F+.166,0,.339),0,0,.161)
  const stand=room(s,-.704,-.531,-.273),{post,q}=stand
  column(stand,0,0,.013,.103,1.134,graphite,9)
  for(let j=0;j<3;j++){
    const a=j*pi*2/3+.36
    beam(k,q(0,0,.121),q(.303*Math.cos(a),.303*Math.sin(a),.028),.018,.022,graphite)
  }
  for(let j=-4;j<=4;j++)post(j*.066,0,.04,.021,1.073,1.458,graphite)
  for(let j=0;j<5;j++)post(0,0,.576,.023,1.073+.09*j,1.095+.09*j,graphite)
  post(0,.062,.587,.148,1.063,1.085,graphite)
  const prior=k.flush('Muse C · college photograph')
  prior.removeFromParent()
  return prior.geometry
}

export function studyD(s,{L,R,F,B,m,w,H,id}){
  const {post,k}=s
  floor(s,L,R,F,B,blue,'harmoniaVinyl',H)
  // The leaf in the side view rests against the end of the long wall.
  // Projecting both jambs down to the floor puts them on the rear wall.
  plain(s,L,B,L,F,H)
  portal(s,id,'',L,R,B,m,89,w,B-F,false,H,0x625749)
  plain(s,R,F,R,B,H)
  const board=edge(s,[R,B],[L,B])
  plain(s,L,F,-1.738,F,H)
  const f=railWindow(s,id,-1.738,F,R,F,[.665,1.335,2.55,3.282,4.243],H,.263,1.089,false,2.517)
  for(const u of [.065,2.411,3.314])f.bar(u,u+.068,.262,H,ink,.234,-.017)
  // Dry-erase board and clips, two markers and the magnetic eraser.
  const cx=R-.084
  board.bar(cx-.888,cx+.888,.731,2.147,0x98a0a7,.023,.087)
  board.panel(cx-.871,cx+.871,.747,2.129,0xe0eff0,.12)
  board.bar(cx-.794,cx+.171,.737,.78,metal,.099,.113)
  for(let i=0;i<2;i++)board.bar(cx-.587+i*.186,cx-.454+i*.186,.772,.798,i?0xe34c42:ink,.074,.139)
  board.bar(cx+.523,cx+.591,1.459,1.641,graphite,.043,.128)
  rowLights(s,L,R,F,B,H,[-1.924,-.154,1.61],[-.59],[[.758,-1.801,.705]])
  sensor(s,-1.288,-.263,H)
  for(const j of signs){
    const X=j*1.479-.039
    for(let i=0;i<3;i++){
      const z=-1.873+i*.714
      mapleDesk(s,X,z,1.399,.71)
      for(const l of signs)shellChair(s,X+.864*l,z,l*pi/2,graphite)
    }
    stonePot(s,X,-1.807,.242)
  }
  waste(s,R-.279,B-.307,.368)
  pot(s,L+.361,F+.392,1.03)
  post(m+.937,B-.13,.149,.033,1.738,1.831,0x133a2c)
  k.flush('Muse seminar D · paired tables and dry erase board')
}
