import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {pot,analogClock} from './sports-fixtures.js'
import {room} from './community-rooms.js'
import {shellChair} from './muse-workshops.js'
import {portal,ivory,ink,snow,floor,panelLight,sensor,vent} from './muse-common.js'
import {blue,birch,plain,railWindow,rowLights,mapleDesk,stonePot,bulletin,casework,highSeat,waste} from './muse-study-furniture.js'

const green=0x88ae37,night=0x272830
function mat(s,x,z,angle,rose){
  const t=room(s,x,z,angle),{post,q,k}=t
  post(0,0,.711,1.861,.016,.028,0xccbd97,rose?0xbb5b74:0xe3e3cb)
  if(rose){
    const colours=[0xae2548,0xcb4761,0x932142,0xe1607f,0xba3657,0xdd5876]
    for(let i=0;i<6;i++){
      const Z=-.927+i*.309
      const A=q(-.352,Z,.032),B=q(.352,Z,.032),C=q(.352,Z+.311,.032),D=q(-.352,Z+.311,.032)
      const O=q(.163*Math.sin(i*4),Z+.129,.032)
      for(let j=0;j<4;j++)k.triangle([A,B,C,D][j],[B,C,D,A][j],O,colours[(i+j*3)%6])
    }
  }else{
    const sprig=(u,z,a,scale,hue)=>{
      const P=(l,w)=>q(u+scale*(l*Math.cos(a)-w*Math.sin(a)),z+scale*(l*Math.sin(a)+w*Math.cos(a)),.032)
      k.quad(P(0,0),P(.481,.181),P(1,.023),P(.51,-.147),hue)
    }
    for(let i=0;i<16;i++){
      const z=-.812+i*.107
      sprig(-.059,z,Math.sin(i*.817)*.58,.287,[0x6b9c63,0x587856,0x8b9e7a,0xf6c854][i%4])
      sprig(.015,z,pi+Math.cos(i*1.122)*.484,.329,i%2?0x42674b:0x9aa66a)
    }
  }
  const seat=room(t,0,-.719,0,.022)
  column(seat,0,0,.244,.012,.128,0x40252a,24,.251)
  column(seat,0,0,.254,.128,.142,0x3d302e,24,.244)
  column(seat,0,0,.233,.142,.148,0xe0bd78,24)
  for(let j=1;j<8;j++){
    const r=.031*j
    for(let i=0;i<16;i++){
      const p=n=>seat.q(Math.cos(n*pi/8)*r,Math.sin(n*pi/8)*r,.151)
      beam(k,p(i),p(i+1),.006,.004,0xb58d51)
    }
  }
}

export function quiet(s,{L,R,F,B,H,m,w,id,name}){
  const {k,post,q}=s
  floor(s,L,R,F,B,0xffedc9,'blondeOak',H)
  plain(s,L,B,L,F,H,0xf8f4ed)
  plain(s,R,F,R,B,H,0xf7f3e9)
  portal(s,id,name,L,R,B,m,88,w,B-F,false,H,0x78644a)
  const back=edge(s,[R,B],[L,B])
  bulletin(back,R-.671,1.493,.441)
  back.bar(R+.640,R+1.005,2.537,2.666,0x275540,.036,.095)
  back.sign(R+.659,R+.986,2.555,2.645,'安全出口','',{fg:'#f5ffde'},.137)
  const wall=edge(s,[L+.07,B],[L+.07,F])
  analogClock(wall,B+.561,2.476,.167)
  // An oak step leads to the window. Both cushions rest on the mats.
  plain(s,L,F,-1.329,F,H)
  railWindow(s,id,-1.329,F,R,F,[.641,1.318,2.624],H,.238,1.033)
  post((L+R)/2,(F-3.161)/2,R-L,-3.161-F,.017,.224,0xaa7347,birch,0,true)
  s.patch((L+R)/2,(F-3.165)/2,R-L-.014,-3.165-F,'blondeOak',.226)
  post((L+R)/2,-3.159,R-L,.037,.18,.229,0x865636)
  for(const x of [L+.093,R-.092])post(x,(F+B)/2,.026,B-F,.021,.124,0x9d693a)
  mat(s,-.432,-1.982,.026,true)
  mat(s,.561,-2.012,-.039,false)
  pot(s,R-.482,B-.492,1.218)
  for(const z of [-2.611,-4.854]){
    for(const u of [-1.024,.047,1.127])downlight(s,u,z,H-.03,.043,2.371,2.331,.831)
  }
  for(const z of [-1.97,-.676,.691])downlight(s,.11,z,H-.031,.057,2.821,2.606,1.173)
  vent(s,.052,-2.033,H,.612)
  sensor(s,.312,-1.581,H)
  post(.086,-2.852,3.413,.226,H-.218,H,milkTone,ivory,0,true)
  for(const u of [L+.246,R-.245])s.diffuser(u,-.808,H-.049,.083,3.723,2.933,2.511,.709)
  k.passage('Muse · B212 reed seats',q(m,B+.921,.014),q(m,B,.012),q(m,.692,.017),q(-.622,.311,.017),
    q(-.121,-.248,.018),q(.073,-1.939,.026),q(.084,-3.039,.03),q(.084,-3.313,.226),q(.082,-4.283,.229))
}
const milkTone=0xe7e0d0
export function seminar(s,{L,R,F,B,H,m,w,id,name}){
  const {post,k,q}=s
  floor(s,L,R,F,B,blue,'harmoniaVinyl',H)
  plain(s,L,B,L,F,H).panel(.002,B-F-.002,.096,H,'studyWall',.072,0xe5f8ff)
  const r=plain(s,R,F,R,B,H)
  plain(s,L,F,L+.324,F,H)
  railWindow(s,id,L+.324,F,R,F,[.682,1.661,2.387],H,.419,1.079)
  portal(s,id,name,L,R,B,m,-88,w,B-F,false,H,null)
  const rear=edge(s,[R,B],[L,B])
  bulletin(rear,R-.782,1.723,.364)
  analogClock(edge(s,[L+.075,B],[L+.075,F]),B+1.856,2.531,.151)
  // Dry-erase glass, pen tray and the narrow vision panel at the return.
  const centre=-2.047-F
  r.bar(centre-.804,centre+.804,1.123,2.124,0xbcd5d1,.035,.079)
  r.panel(centre-.793,centre+.789,1.137,2.109,0xd0e6e4,.12)
  r.bar(centre-.637,centre+.706,1.118,1.152,metal,.114,.116)
  for(let j=0;j<3;j++)r.bar(centre+.525+j*.046,centre+.551+j*.046,1.16,1.291,0x292a36,.025,.174)
  r.bar(B-F-.88,B-F-.042,.014,2.289,0x60564c,.067,.075)
  r.panel(B-F-.806,B-F-.113,.055,2.214,0x857660,.15)
  r.panel(B-F-.626,B-F-.386,1.199,2.033,0x8ca4ad,.161)
  r.bar(B-F-.781,B-F-.654,.903,.944,metal,.076,.164)
  waste(s,.688,1.367)
  pot(s,-.365,1.333,1.043)
  for(let i=0;i<3;i++){
    const z=-3.871+1.569*i
    mapleDesk(s,1.106,z,1.257,1.564)
    for(const u of signs)for(const j of signs)
      shellChair(s,1.114+u*.833,z+j*.347,u<0?-pi/2:pi/2,night)
  }
  for(const z of [-1.261,-2.668,-4.051])stonePot(s,1.086,z,.276)
  rowLights(s,L,R,F,B,H,[.953],[-4.091,-2.327,-.563,1.201],[[.953,-3.503,.466]])
  sensor(s,.366,-.568,H)
  k.passage('Muse · B213 aisle',q(m,B+.867,.012),q(m,B,.014),q(m,.621,.016),
    q(-.231,.501,.016),q(-.283,-.067,.016),q(-.283,-2.577,.017))
}

function tallDesk(s,x,z,w,a,col=snow){
  const t=room(s,x,z,a),{post}=t
  post(0,0,w,.775,1.056,1.108,col,col,0,true)
  for(const j of signs){
    post(j*(w/2-.034),0,.062,.766,.025,1.071,col)
    post(0,.312*j,w-.115,.037,.76,1.07,col)
    post(0,.221*j,w-.128,.031,.195,.227,metal)
  }
  post(0,0,w-.113,.071,.416,.588,col)
  return t
}
function deskGroup(s,x,z,a,n=2){
  const t=room(s,x,z,a)
  for(let i=0;i<n;i++){
    const x=1.53*(i-(n-1)/2)
    mapleDesk(t,x,0,1.526,.911)
    for(const d of signs)for(const j of signs)
      shellChair(t,x+.339*d,.612*j,j>0?0:pi,green)
  }
}

export function study(s,{L,R,F,B,H,m,w,id,name}){
  const {k,q,post}=s
  // The two curtain walls meet at an obtuse angle. The photographs
  // show two smaller tables down a recess behind the return partition.
  const A=2.416,J=.238,T=2.566,V=4.757,l=-2.836,z=-1.258
  const angle=.113446401,entry=room(s,0,0,angle),P=(x,z)=>k.point(0,0,x,z,angle)
  const outline=[[L,F],[A,F],[R,J],[T,V],[.361,4.962],P(-1.056,B),P(l,B),P(l,z),[L,z]]
  s.fill(outline,'harmoniaVinyl',.016,blue)
  s.base(outline,H,H+.083,ivory,ivory,true)
  railWindow(s,id,L,F,A,F,[1.133,2.693,4.151,5.666,6.408,7.667,8.946,9.532],H,.087,1.047)
  railWindow(s,id+' angle',A,F,R,J,[2.217,3.507,4.492],H,.076,1.045)
  for(const [a,b] of [[2,3],[3,4],[4,5],[6,7],[7,8],[8,0]])plain(s,...outline[a],...outline[b],H)
  portal(entry,id,name,l,-1.056,B,m,89,w,3.692,false,H,null)
  const gate=k.swingDoors.at(-1),apply=gate.update
  gate.update=pos=>{
    const [x,z]=s.uv([pos.x,pos.z])
    if(x>l&&x<R&&z>F&&z<B){
      const [x,,z]=gate.centre
      apply({x,y:pos.y,z})
    }else apply(pos)
  }
  post(1.759,-1.602,.454,.431,.017,H,0xe3ebec,0xe3ebec,-.321)
  const tall=tallDesk(s,.826,-2.262,2.345,-.343)
  for(const x of [-.613,.613])highSeat(tall,x,.517)
  for(const [x,z] of [[2.722,1.268],[.474,2.619]]){
    const t=room(s,x,z,1.051)
    mapleDesk(t,0,0,2.884,.866)
    for(const j of signs)for(const x of [-.863,0,.863])shellChair(t,x,.597*j,j>0?0:pi,green)
  }
  deskGroup(s,-5.231,-2.881,0)
  for(const [x,z,a] of [[-1.043,-3.931,0],[3.694,-1.211,1.046]]){
    const t=room(s,x,z,a)
    mapleDesk(t,0,0,1.696,.633)
    for(const j of signs)shellChair(t,j*.394,.52,0,green)
  }
  pot(entry,-2.312,.578,1.282)
  waste(entry,-2.548,1.147)
  entry.post(-2.517,-.693,.391,.568,.023,.251,0xa4bd77)
  entry.post(-2.512,-.694,.404,.578,.251,.283,snow)
  // Clip every tile seam to the polygon, including the short return.
  for(const axis of [0,1]){
    for(let u=axis?-4.295:-7.71;u<=(axis?4.952:R);u+=.588){
      const other=1-axis,split=[]
      for(let j=0;j<outline.length;j++){
        const a=outline[j],b=outline[(j+1)%outline.length]
        if((a[axis]<=u)===(b[axis]<=u))continue
        split.push(a[other]+(b[other]-a[other])*(u-a[axis])/(b[axis]-a[axis]))
      }
      split.sort((a,b)=>a-b)
      for(let j=0;j<split.length;j+=2){
        const v=(split[j]+split[j+1])*.5,d=split[j+1]-split[j]
        post(axis?v:u,axis?u:v,axis?d:.005,axis?.005:d,H-.005,H+.001,0xd1d7d7,ivory,0,true)
      }
    }
  }
  for(const [x,v] of [[-4.443,-2.257],[-2.112,-2.257],[.24,-2.257],[2.59,-2.257],
    [-2.112,.694],[.24,.694],[2.59,.694],[1.582,3.053]])panelLight(s,x,v,H)
  for(const x of [-5.031,-.348,2.002])vent(s,x,-1.669,H,.521)
  sensor(s,.243,-.481,H)
  k.passage('Muse · B214 near the high table',entry.q(m,B+.927,.018),entry.q(m,B,.017),entry.q(m,1.788,.017),
    q(-1.415,1.401,.018),q(-.229,.437,.018),q(0,0,.018))
}

export function reading(s,{L,R,F,B,H,m,w,id,name}){
  const {k,q,post}=s
  floor(s,L,R,F,B,blue,'harmoniaVinyl',H)
  // In 225 the door is set in the right wall, not behind the shelves.
  const t=room(s,0,0,-pi/2)
  portal(t,id,name,-B,-F,R,-m,-87,w,R-L,false,H,null)
  plain(s,L,B,R,B,H)
  railWindow(s,id+' return',L,B,L,F,[.981,1.789,2.654,3.604,4.527,5.813,6.886],H,.082,1.063)
  railWindow(s,id,L,F,-4.088,F,[.934,1.493],H,.081,1.072)
  plain(s,-4.088,F,-2.286,F,H)
  railWindow(s,id,-2.286,F,R,F,[.645,1.911,2.608,4.012,4.669,5.163],H,.081,1.085)
  casework(s,-1.231,B-.316,9.313,2.502,pi,.408)
  casework(s,R-.322,-2.556,5.417,2.192,pi/2,.64)
  waste(s,R-.317,.258,.419)
  for(const x of [-4.346,-1.584,1.526]){
    const t=tallDesk(s,x,-2.263,4.438,pi/2,0xc58b37)
    for(const j of signs)for(let i=0;i<4;i++)highSeat(t,-1.561+i*1.018,.633*j,j>0?0:pi,0xe3d5b6)
  }
  for(const z of [-4.6,-2.292])stonePot(s,R-.728,z,.427)
  rowLights(s,L,R,F,B,H,[-4.562,-1.034,.142,2.496],[-4.383,-1.443,.909],
    [[-2.789,-3.207,.631],[1.903,-3.207,.63]])
  sensor(s,.144,-2.619,H)
  k.passage('Muse · B216 bookshelves',q(R+.982,m,.018),q(R,m,.017),q(R-.829,.898,.017),
    q(.137,.673,.017),q(.026,.055,.018),q(.027,-2.471,.016))
}
