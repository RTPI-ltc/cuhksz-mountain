// The A109 band room is opposite A113. The carpet tiles make it
// recognisable through two doorways. A114 has a different group of
// instruments along a long two-level timber seat.
import {room,percussion} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {pi,signs,arc} from './site.js'
import {column,beam} from './spatial.js'
import {partition,windows,vent,sensor,ceiling as H,floor,ivory,ink,snow,timber} from './muse-common.js'
import {keyboard} from './harmonia-music.js'
import {amp} from './dili-band.js'
import {stringed} from './minerva-cb.js'
import {chair} from './hall-furniture.js'
import {bolster} from './harmonia-rooms.js'
const black=0x23232a
// Two separate cabinets under a narrow control panel stand off the wall
// far enough to keep the instrument at the right visible from the drum kit.
function practiceStack(s){
  const {post}=s
  for(const [y,h] of [[.061,.582],[.704,.307]]){
    post(0,0,.788,.456,y,y+h,0x191920,0x2b2d31,0,true)
    const e=edge(s,[-.394,.236],[.394,.236])
    e.panel(.033,.756,y+.032,y+h-.03,0x29282a,.012)
    for(const u of [.022,.755])e.bar(u,u+.011,y+.026,y+h-.026,0xbab1a4,.014)
    for(const t of [y+.017,y+h-.026])e.bar(.021,.766,t,t+.009,0xc7baa9,.013)
    for(const u of [.036,.684])post(u-.353,0,.066,.23,y-.044,y,0x38353b)
    e.sign(.302,.488,y+h-.124,y+h-.065,'MUSE','',{fg:'#dddcd1',serif:true},.016)
  }
  post(0,.245,.732,.042,.741,.795,0xbe903e)
  for(let i=0;i<13;i++)post(-.291+.048*i,.274,.019,.029,.758,.781,0xdfd5ae)
  post(0,0,.28,.055,1.039,1.066,ink)
  for(const j of signs)post(j*.121,0,.032,.037,1.01,1.043,ink)
}
function checkers(s,L,R,F,B){
  floor(s,L,R,F,B,0xffffff,'practiceCarpet')
  const d=.567
  for(let j=-5;j<5;j++)for(let i=-5;i<5;i++){
    const x=.151+i*d,z=-.18+j*d
    const a=Math.max(L,x),b=Math.max(F,z),w=Math.min(R,x+d)-a,v=Math.min(B,z+d)-b
    if(w>.014&&v>.014)s.patch(a+w/2,b+v/2,w-.002,v-.002,'mediaCarpet',.021,
      (i+j)%2?0xf7faf9:0x3a6297)
  }
  // A fresh geometric pattern for the small blue rehearsal mat.
  const t=room(s,.08,.516,.348)
  t.post(0,0,1.438,1.039,.022,.028,0x153d7f)
  for(let m=-6;m<=6;m++)for(let n=-4;n<=4;n++){
    if((m*m+n*7)%4===0)t.patch(m*.102,n*.102,.082,.086,0x2366b2,.029)
  }
  for(let j=0;j<3;j++){
    const a=.433-j*.062
    const p=i=>t.q(a*(i%2?.485:1)*Math.sin(pi*i/5),-a*(i%2?.485:1)*Math.cos(pi*i/5),.031+.001*j)
    for(let i=0;i<10;i++)t.k.triangle(p(i),p(i+1),t.q(0,0,.031+.001*j),[0x7ccdea,snow,0x2d6bbe][j])
  }
  t.patch(0,.037,.967,.115,0xbd3f32,.037)
  for(let j=0;j<9;j++)t.patch(-.378+j*.092,.04,.047,.027,0xffdfca,.039)
}
export function bandRoom(s,{id,L,R,F,B,m}){
  const {k,post,q}=s
  checkers(s,L,R,F,B)
  const left=partition(s,L,B,L,F),right=partition(s,R,F,R,B)
  for(const e of [left,right])e.panel(0,e.w,.034,H,'acousticOak',.083,0xe5c8a6)
  const t=edge(s,[R,B],[L,B]),d=R-m
  for(const [a,b,h] of [[.023,d-.582,.018],[d+.593,t.w-.057,.018],[d-.582,d+.593,2.323]])
    t.panel(a,b,h,H,'acousticOak',.097,0xe6caa4)
  t.bar(d-.192,d+.221,2.543,2.724,0x244d3c,.034,.115)
  t.sign(d-.153,d+.173,2.561,2.7,'安全出口','',{fg:'#dbf4e3'},.159)
  windows(s,id,L,F,R,F,[.183,.819,2.322,3.048,4.135],[],{sill:.17,head:3.484,rail:1.031,top:2.854})
  sensor(s,1.386,-.405)
  vent(s,.21,.183)
  // A nested case below the window and a dark wedge monitor.
  post(-.321,-1.622,1.326,.405,.022,.464,0x1c222d)
  for(const x of [-.928,-.386,.294])post(x,-1.39,.046,.061,.355,.466,metal)
  post(-.319,-1.617,1.343,.438,.464,.492,metal)
  post(-.319,-1.619,1.333,.428,.49,.527,black)
  post(.937,-1.451,.852,.924,.037,.461,ink)
  keyboard(room(s,L+.371,-.873,-pi/2),false)
  amp(room(s,L+.432,.284,-pi/2),0,0,false)
  post(L+.129,.372,.105,.094,.271,.434,ivory)
  const drum=room(s,1.727,-.692,pi*.459)
  percussion(drum,0,0,0,0x762224)
  // Raised chrome hoops, cymbal nuts and tension rods.
  for(const u of signs){
    for(const a of [0,1,2,3,4,5]){
      const X=.169*u+.161*Math.cos(a*pi/3),Z=.281+.161*Math.sin(a*pi/3)
      drum.post(X,Z,.019,.022,.682,.859,0xb9bcb4)
    }
    column(drum,.683*u,.283,.016,1.145,1.221,ink,8)
    column(drum,.683*u,.283,.082,1.153,1.195,0xbb8640,10,.033)
  }
  const pedal=edge(drum,[-.18,.532],[.18,.532])
  pedal.sign(.016,.344,.413,.513,'MUSE','',{fg:'#e5e7e3'},.009)
  const rig=room(s,2.085,.632,pi*.528)
  practiceStack(rig)
  stringed(room(s,2.174,1.496,pi*.529),0,0,0xc98534)
  // Floor stand, wall brackets, two folded mic stands and coiled leads.
  const strut=(a,b,r=.021,c=metal)=>beam(k,q(...a),q(...b),r,r,c)
  strut([2.206,1.51,.052],[2.25,1.504,.831])
  for(const j of signs){
    strut([2.209,1.51,.077],[2.034,1.512+j*.166,.024])
    strut([2.257,1.506,.214],[2.049,1.506+j*.153,.198],.026,ink)
  }
  for(let j=0;j<3;j++){
    const x=.908+.106*j,z=1.423+.113*j
    strut([x,z,.038],[x+.561,z+.118,.151],.024)
    strut([x+.54,z+.103,.13],[x+.731,z-.102,.037])
    strut([x+.531,z+.103,.13],[x+.712,z+.236,.047])
  }
  post(L+.115,.489,.062,.197,2.296,2.424,snow)
  post(L+.151,.487,.043,.19,2.331,2.371,ink)
  for(const j of signs)post(L+.127,.49+j*.061,.04,.041,2.412,2.483,ivory)
  for(let k=0;k<3;k++){
    const radius=.123+.032*k
    for(let i=0;i<14;i++){
      const p=n=>q(1.173+radius*Math.sin(n*pi/7),1.313+radius*Math.cos(n*pi/7),.048+.013*k)
      beam(s.k,p(i),p(i+1),.012,.012,black)
    }
  }
  for(const i of signs)chair(s,.069+.288*i,1.711,0,black)
  post(.916,1.731,.439,.236,.024,.132,black)
  k.passage('Muse · A109 keyboard to drums',q(m,B+1.203,.017),q(m,B,.019),q(m,B-1.016,.025),
    q(-.815,.504,.027),q(.015,.007,.041))
}
function zither(s,x,z){
  // Bridges, tuning pins and individual strings follow the camber of
  // the soundboard. The body and the two trestles are separate parts.
  const f=room(s,x,z,-.016),{q,k,post}=f
  for(const i of signs)for(const j of signs)
    beam(k,q(i*.671,j*.198,.027),q(i*.561,j*.104,.591),.041,.046,0x42302b)
  post(0,0,1.646,.359,.577,.65,0x62382a,0x9a5436,0,true)
  for(const i of signs)post(i*.738,0,.206,.399,.578,.701,0x6b3125)
  for(let j=0;j<21;j++){
    const v=(j-10)*.016,h=.665+.026*Math.cos(j*.162-1.62),x=.372-.041*j
    post(x,v,.022,.019,.642,h+.059,0x9f643e)
    beam(k,q(-.719,v,h),q(x,v,h+.061),.004,.004,0xf8d997)
    beam(k,q(x,v,h+.061),q(.717,v,h),.004,.004,0xe7dbb9)
    for(const t of signs)column(f,t*.715,v,.006,h-.039,h+.017,metal,5)
  }
}
function tv(s,x,z,a=0){
  const f=room(s,x,z,a),{post}=f
  for(const j of signs){
    post(.431*j,0,.054,.658,.091,.138,0x37373b)
    for(const v of [-.281,.281])column(f,.431*j,v,.054,.014,.092,black,8)
    post(.143*j,0,.043,.071,.129,1.511,ink)
  }
  post(0,.087,.96,.386,.571,.597,0x222328)
  post(0,0,1.553,.082,1.024,1.964,0x17171a)
  post(0,.045,1.478,.014,1.071,1.916,0x181c23)
  post(.483,.054,.018,.006,1.041,1.048,0x963930)
}
function perch(s,x,z){
  const {k,q}=s
  for(const i of signs)for(const j of signs){
    beam(k,q(x+.217*i,z+.201*j,.019),q(x+.124*i,z+.128*j,.749),.042,.039,timber)
    if(i===1)beam(k,q(x+.186*j,z-.175,.269),q(x+.186*j,z+.175,.269),.031,.03,timber)
  }
  s.base(arc(x,z,.24,.233,0,pi*2,15),.716,.798,ink,black,true)
}
export function tiered(s,{id,L,R,F,B,m}){
  const {post,k,q}=s
  floor(s,L,R,F,B,0x647186,'practiceCarpet')
  windows(s,id,L,F,R,F,[1.322,2.408,3.783,5.079,5.812,6.604,7.533,8.317,9.161],
    [2.386,2.535,2.489,2.419,3.031,3.053,2.778,2.764,2.882,2.826],{sill:.914,head:3.441,rail:1.009,top:2.634})
  windows(s,'A114 locker return',L,B,L,F,[.639,1.211,2.109,2.833,3.549],
    [2.501,2.574,2.321,2.301,2.466,2.572],{sill:.919,head:3.432,rail:.981,top:2.547})
  const mirror=partition(s,R,F,R,B)
  mirror.panel(.038,mirror.w-.133,.108,H-.04,0x282d32,.082)
  mirror.pane(.051,mirror.w-.133,.121,H-.091,0x292c30,.091,1,1,'studioMirror')
  for(const z of [F+1.281,F+2.611,F+3.833])post(R-.099,z,.016,.019,.019,H,0x37393b)
  for(const x of [R-.724,R-.45])post(x,B-.316,.065,.51,.016,H,ivory)
  const common=0xe0b878
  for(let j=0;j<2;j++){
    const y=.052+.486*j,d=j?.595:1.47,w=R-L
    post((L+R)/2,F+d/2,w,d,.008,y+.363,common,0xf5d8a0,0,true)
    s.patch((L+R)/2,F+d/2,w,d,'blondeOak',y+.366,0xffebc8)
    post(L+d/2,(B+F+d)/2,d,B-F-d,.018,y+.363,common,0xf2d39e,0,true)
    s.patch(L+d/2,(B+F+d)/2,d,B-F-d,'blondeOak',y+.368,0xffebc8)
  }
  post(-1.137,F+.513,.503,1.151,.017,H,ivory)
  post(-1.135,F+.518,.542,1.168,3.323,H,0xe4e1d6)
  post(-1.134,-1.315,.546,2.141,3.311,H,ivory,snow,0,true)
  vent(s,-1.877,.384)
  vent(s,4.591,.384)
  sensor(s,.475,-.204)
  tv(s,-2.028,1.698,pi)
  tv(s,1.971,1.69,pi)
  zither(s,-.539,1.642)
  for(const [x,z] of [[-1.413,-.266],[-1.248,1.398]]){
    column(s,x,z,.284,.015,.055,snow,16)
    column(s,x,z,.036,.048,.607,ivory,9)
    column(s,x,z,.319,.594,.641,snow,18)
  }
  // Corded handset, a notice holder and the small tray on the side table.
  const phone=room(s,-1.245,1.413,.055,.646)
  phone.post(0,0,.186,.244,0,.046,0xe6e2cc)
  phone.post(0,.06,.118,.065,.05,.067,0x384346)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)
    phone.post(.019+.031*i,-.079+.022*j,.02,.014,.044,.053,ink)
  phone.post(-.059,0,.045,.219,.062,.091,ink)
  for(const j of signs)phone.post(-.059,j*.09,.063,.048,.052,.105,ink)
  phone.post(.137,.208,.18,.026,.011,.207,0xc6a481)
  phone.post(.137,.19,.092,.017,.044,.155,snow)
  const X=3.542,Z=1.183
  column(s,X,Z,.337,.022,.073,ink,14)
  column(s,X,Z,.053,.061,1.093,0x363537,9)
  column(s,X,Z,.388,1.092,1.149,snow,16)
  for(const [x,z] of [[3.243,.676],[3.742,.726]])perch(s,x,z)
  for(const [x,z] of [[3.515,1.045],[3.621,1.15]])column(s,x,z,.047,1.152,1.32,metal,9,.045)
  keyboard(room(s,5.372,.181,pi/2),true)
  post(-3.124,.411,.644,.238,.456,.647,0x181b20)
  post(-3.124,.411,.626,.246,.485,.517,0xd59945)
  amp(room(s,L+1.911,.429,-pi/2),0,0,false)
  post(-3.142,.044,.298,.696,.443,.728,ink)
  k.passage('Muse · A114 tiered common room',q(m,B+.998,.018),q(m,B,.017),q(m,.876,.018),
    q(4.32,.608,.018),q(4.295,-.287,.017),q(1.067,-.268,.018),q(.007,.012,.016))
}
