// C206. VR 257 shows orange panels, a kit on interlocking mats, two
// guitar cabinets and a return wall at the door. All art is redrawn.
import {room,black,white,ink} from './community-rooms.js'
import {frame,metal,edge,milk} from './envelope.js'
import {arc,pi,signs} from './site.js'
import {column,beam} from './spatial.js'

const charcoal=0x37394a,clementine=0xd96e28,bright=0xf0ac3a,wire=0x1e1922
function foam(c,w,h){
  const n=16,m=22
  const dx=w/n,dy=h/m
  c.fillStyle='#4e4a55';c.fillRect(0,0,w,h)
  c.fillStyle='#e3d0bd'
  for(let i=0;i<n;i++)for(let j=i%2;j<m;j+=2){
    const x=i*dx,y=j*dy
    c.fillRect(x,y,dx,dy)
    for(let t=0;t<6;t++){
      const s=(t+.342)/6
      c.fillRect(x+s*dx,y-.036*dy,.076*dx,dy*1.076)
      c.fillRect(x-.036*dx,y+s*dy,1.076*dx,.076*dy)
    }
  }
}
function wall(e,a,b,reverse=false){
  const {l:{q,k}}=e
  e.bar(a,b,.035,2.994,charcoal,.081,.065)
  const w=b-a,x=a+w*(reverse?.30:.454),y=1.187,W=w*(reverse?.091:.143)
  e.panel(x,x+W,.036,2.994,clementine,.154)
  e.panel(x-2*W,x-W,.602,1.191,bright,.156)
  if(reverse){
    e.panel(x+W,x+W*2.014,.038,.623,bright,.156)
    e.panel(b-.849,b-.269,1.32,1.895,bright,.156)
    e.panel(b-2.301,b-1.781,.035,2.972,clementine,.156)
  }
  const r=(x,y)=>q(x,.157,y)
  k.quad(r(x,y+.321),r(x,y+.939),r(x-W*.764,2.477),r(x-W*1.806,2.477),clementine)
  k.quad(r(x+W,y-.455),r(x+W*2.692,1.893),r(x+W*1.892,1.893),r(x+W,y+.179),clementine)
  for(let i=0;i<12&&a+W*i<b;i++)e.bar(a+W*i-.006,a+W*i+.006,.045,2.992,0x333136,.012,.154)
  for(const y of [1.022,1.975])e.bar(a,b,y-.004,y+.004,0x413944,.011,.155)
  for(const x of [a+.217,b-.463])e.bar(x,x+.156,.183,.289,milk,.028,.158)
}


export function drumKit(s,rug=null){
  const {post,q,k}=s
  const disk=(x,z,r,y,h,c,N=18)=>s.base(arc(x,z,r,r,0,2*pi,N),y,y+h,c,c,true)
  if(rug)rug(s)
  else{
    post(0,-.154,2.286,2.163,.038,.056,0x27232c)
    for(const [j,c] of [0x924548,0xf9ebdf,0x943448,0x273155].entries())disk(0,-.107,.971-j*.163,.056+.004*j,.004,c,32)
    for(let j=-3;j<=3;j++){
      const h=j===0?.361:.155+.149*Math.cos(j*.52)
      post(j*.084,-.117,.039,h,.071,.078,white)
    }
  }
  disk(0,-.67,.258,.539,.122,black)
  column(s,0,-.67,.048,.123,.566,metal,7)
  for(let i=0;i<3;i++){
    const a=i*pi*2/3
    beam(k,q(0,-.664,.23),q(.264*Math.sin(a),-.67+.272*Math.cos(a),.09),.024,.027,metal)
  }
  post(0,.286,1.465,.064,.684,.731,wire)
  for(const t of signs){
    column(s,t*.681,.221,.041,.084,.927,black,8)
    post(t*.681,.216,.125,.581,.078,.14,black)
    post(t*.681,-.127,.068,.729,.67,.735,black)
    post(t*.294,.386,.157,.416,.078,.143,wire)
    post(t*.294,.386,.109,.312,.143,.159,metal)
    column(s,t*.291,.532,.127,.184,.408,ink,11)
  }
  for(const [x,z,r,y,tilt,cymbal] of [
    [-.272,.352,.197,1.036,.346,false],[.217,.377,.203,1.121,.388,false],
    [.691,-.126,.215,.871,.181,false],[-.432,-.216,.219,.874,.162,false],
    [.667,.366,.276,1.344,.216,true],[-.684,.256,.239,1.285,.309,true],[-.041,.607,.248,1.614,.347,true],
    [.797,-.527,.189,1.182,.185,true]
  ]){
    beam(k,q(Math.min(.681,Math.max(-.681,x)),Math.min(.32,z),.713),q(x,z,y),.022,.022,metal)
    // Tilt each pad towards the drummer, including the chrome rim.
    const p=(a,R,t)=>q(x+R*Math.cos(a),z+R*Math.sin(a),y+t+Math.sin(a)*tilt*R)
    const band=(r,R,t,T,c)=>{
      for(let j=0;j<16;j++){
        const a=j*pi/8,A=a+pi/8
        k.quad(p(a,r,t),p(A,r,t),p(A,R,T),p(a,R,T),c)
      }
    }
    band(r,r,-.081,0,black)
    band(r,.907*r,0,.012,cymbal?ink:0x888888)
    band(.907*r,.231*r,.012,.022,cymbal?0x292a35:0xe5e5e5)
    band(.231*r,.002,.022,cymbal?.069:.023,cymbal?0x20202b:0xe5e5e5)
    if(cymbal)column(s,x,z,.017,y+.029,y+.09,metal,6)
  }
  post(-.821,-.377,.31,.239,1.02,1.113,black)
  for(let i=0;i<4;i++)post(-.898+.041*i,-.342,.027,.049,1.113,1.125,i%2?metal:0xc67f37)
}

export function amp(s,x,z,large){
  const g=room(s,x,z),{post,q,k}=g
  const w=large?.911:.656,H=large?.932:.714
  post(0,0,w,.512,.075,H,wire)
  post(0,.261,w-.087,.044,.141,H-.057,0x292831)
  const e=edge(g,[-w/2,.292],[w/2,.292])
  e.panel(.045,w-.045,.146,H-.063,'grill',.007,0x494b55)
  for(const i of signs){
    post(i*(w/2-.088),.061,.076,.277,.032,.104,wire)
    post(i*.135,0,.031,.044,H,H+.068,frame)
  }
  post(0,0,.311,.041,H+.041,H+.069,black)
  if(large){
    post(0,.019,.847,.422,H+.011,H+.322,black)
    post(0,.237,.809,.047,H+.048,H+.119,0xb68833)
    for(let j=0;j<9;j++)post(-.281+.071*j,.273,.028,.029,H+.076,H+.1,0xe0c983)
    post(0,.029,.184,.057,H+.324,H+.361,wire)
  }
  for(const t of signs)for(let i=0;i<24;i++){
    const p=u=>q(.234*Math.sin(u*.328)+t*(.51+.014*u),.303+.397*Math.cos(.421*u),.057)
    beam(k,p(i),p(i+1),.017,.017,black)
  }
}
export function band({s,k,w,d,left,right,doors}){
  const {q,post}=s
  wall(left,2.561,d-.149)
  wall(right,.236,d-.162,true)
  k.art.illustration('Diligentia · interlocking mats',1024,1024,foam)(
    [q(.096,-.148,.037),q(w-.115,-.148,.037),q(w-.115,-d+.108,.037),q(.096,-d+.108,.037)])
  // The checkered floor continues around a recess beside the entrance.
  // One door opens out to the gallery. The short return has a second
  // closed leaf above its own black sill, clearly visible on 257l.
  const r=2.338,t=2.554
  post(r*.5,-t*.5,r,t,.019,3.042,white)
  post(r*.5,-t+.018,r,.086,.026,.151,0xb19e8f)
  const side=edge(s,[r,0],[r,-t])
  side.bar(.354,1.449,.019,2.313,0xe2b53c,.061,.011)
  side.bar(.414,1.381,.038,2.247,0xf3d266,.044,.083)
  side.bar(.523,.676,.972,1.027,metal,.113,.112)
  side.bar(.353,1.447,.021,.046,0x40383a,.162,.042)
  post((r+w)/2,-t*.5,w-r-.024,t,2.296,3.06,white,white,0,true)
  post((r+w)/2,-t*.5,.29,.29,2.251,2.308,milk)
  s.diffuser((r+w)/2,-t*.5,2.243,.218,.219,2.958,2.151,.575)
  post(w/2,-d+.516,w-.207,1.002,2.189,2.339,white,white,0,true)
  post(1.273,-d+.576,1.083,.281,2.374,2.689,white)
  post(1.273,-d+.717,.94,.048,2.395,2.479,metal)
  post(w/2,-4.818,.144,1.249,2.907,3.014,metal)
  s.diffuser(w/2,-4.818,2.903,.135,1.224,3.256,2.739,.813)
  left.bar(2.566,5.625,2.704,2.748,milk,.044,.294)
  for(let i=0;i<3;i++)left.bar(2.883+1.313*i,2.924+1.313*i,2.706,3.015,milk,.051,.294)
  drumKit(room(s,2.64,-3.508,pi*.474))
  amp(s,3.077,-d+.516,true)
  amp(s,4.311,-d+.514,false)
  for(const j of [1.913,4.262])post(j,-d+.182,.014,.044,1.334,2.406,0x928a7f)
  k.passage('Diligentia C206 · drums',q(doors[0],-1.283),q(3.284,-2.152),q(4.207,-2.621),
    q(4.207,-5.12),q(1.047,-5.12))
}
