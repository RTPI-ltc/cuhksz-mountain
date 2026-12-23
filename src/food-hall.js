// Dining-hall fittings. Local z is the queue side of the counter.
// Counters keep their service openings and stainless worktops under
// the gantry. Menus use short, indicative names where labels vary.
import {room,white,ink} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {signs,between} from './site.js'
import {edge,metal,frame} from './envelope.js'
const brass=0xb88d42,oak=0xc2985c,glow=0xffedb7
export function queue(s,P){
  const {k,q}=s
  for(const [i,[x,z]] of P.entries()){
    column(s,x,z,.192,.017,.045,0x7f7664)
    column(s,x,z,.185,.044,.093,0xcab796,9,.079)
    column(s,x,z,.032,.057,.909,0xb8b5a9,7)
    column(s,x,z,.05,.886,.981,0x323238,7)
    if(!i)continue
    const a=P[i-1],b=P[i],m=between(a,b,.5)
    for(const v of [b,a])beam(k,q(...v,.928),q(...m,.896),.014,.081,0xbd2b29)
  }
}
export function aircon(s,x,z,h){
  const {post}=s
  post(x,z,1.04,.989,h-.049,h+.092,0xe6e2d8,white,0,true)
  for(const j of signs){
    post(x+j*.434,z,.065,.681,h-.067,h-.041,0x554e47)
    post(x,z+j*.403,.707,.064,h-.067,h-.042,0x4e4a46)
  }
  post(x,z,.644,.619,h-.064,h-.031,0xa29b8d)
  for(let i=-4;i<=4;i++)post(x,z+i*.069,.641,.02,h-.072,h-.061,0xebe8de)
}
// Pierced fret on the straight bays and round lattice above the end
// counter. Reuse the same hand-drawn cutouts for every bay.
function lattice(c,w,h){
  c.save()
  c.beginPath();c.arc(w/2,h,h,Math.PI,2*Math.PI);c.clip()
  c.fillStyle='#f8efd7';c.fillRect(0,0,w,h)
  c.lineWidth=4;c.strokeStyle='#b58945';c.beginPath()
  for(let j=-h;j<w+h;j+=23){
    c.moveTo(j,0);c.lineTo(j+h,h)
    c.moveTo(j,h);c.lineTo(j+h,0)
  }
  c.stroke()
  c.fillRect(w/2-48,0,96,138)
  for(let j=0;j<6;j++){
    c.strokeRect(w/2-48+j*7,j*7,96-j*14,138-14*j)
  }
  c.restore()
}
function fret(c,w,h){
  c.strokeStyle='#bd984f';c.lineWidth=5
  c.strokeRect(3,3,w-6,h-6)
  for(let v=0;v<3;v++){
    const u=v*w/3
    c.strokeRect(u+6,4,w/3-12,h-8)
    for(let j=0;j<4;j++){
      const y=h*(.2+j*.2)
      c.fillStyle='#c6a360'
      c.fillRect(u+13,y,w/6-37,5)
      c.fillRect(u+w/6+24,y,w/6-37,5)
    }
    c.save();c.translate(u+w/6,h/2)
    c.strokeRect(-22,-h*.45,44,h*.9)
    c.rotate(Math.PI*.25);c.strokeRect(-16,-16,32,32)
    c.restore()
  }
}
export function hotLine(s,x,z,yaw,label,w,H,style='wood',panes){
  const f=room(s,x,z,yaw),{post,k,q}=f,e=edge(f,[-w/2,0],[w/2,0])
  const warm=style==='wood',arched=style==='round'
  const top=arched?0xbb8144:warm?0xf3edcf:style==='wind'?0xd39766:0xdbbb85
  const side=warm?0xe0d7c3:0xc5885d
  // A recessed service aisle behind the till, with a glazed kitchen
  // door, extraction hood, warmers, taps and inset upper lights.
  const v=-2.13
  post(0,v,w-.004,.061,0,H,0xe0d2b9)
  f.panel([-w/2,v+.037],[w/2,v+.037],.798,2.62,'vitreous',0xe9e3d3)
  const a=-w*.248,b=w*.193
  post(a,v+.055,.974,.041,.012,2.58,frame)
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const u=a+(i-.5)*.455,h=.977*j+.64
    f.panel([u-.208,v+.082],[u+.208,v+.082],h,h+.908,'glass',0xc9c8ad)
  }
  post(b,v+.339,w*.433,.526,0,.901,0xa9a6a0,0xc1bfb5)
  post(b,v+.384,w*.454,.612,1.896,2.411,metal,metal,0,true)
  for(let j=0;j<4;j++)post(b,v+.7,w*.398,.018,1.98+j*.085,2+j*.085,ink)
  for(const j of signs){
    const u=b+j*.39
    column(f,u,v+.382,.213,.909,1.211,0x737777,10)
    column(f,u,v+.382,.227,1.21,1.276,0xbfbfbb,9,.11)
    post(u,v+.382,.057,.068,1.273,1.301,frame)
    post(j*(w*.5-.035),v*.5,.066,-v,.01,2.672,0xe5d6bc)
  }
  post(0,-1.048,w,.983,2.528,2.749,white,white,0,true)
  post(0,-1.081,w*.599,.199,2.501,2.531,0xfff7d6,white,0,true)
  f.diffuser(0,-1.081,2.49,w*.6,.21,3.043,2.35,1.19)
  post(0,-.276,w-.024,.874,.006,.966,side)
  e.panel(.006,w-.005,.111,.879,warm?'quartz':'ribbonStone',.166,warm?0xf9fcff:0xad9b87)
  post(0,.172,w-.028,.033,.093,.169,brass)
  post(0,-.235,w-.003,.969,.934,1.003,0xa99677,white,0,true)
  post(0,-.072,w-.018,.172,1.92,2.016,brass)
  post(0,-.122,w-.013,.714,2.041,H,top)
  post(0,.239,w,.033,2.03,2.109,brass)
  post(0,.211,w-.072,.151,2.007,2.03,glow,glow,0,true)
  for(const j of signs){
    const u=j*(w/2-.033)
    post(u,-.037,.059,.461,.006,H,oak)
    post(u,-.108,.066,.074,.951,2.121,brass)
  }
  const w2=Math.min(w*.77,2.427)
  if(style==='wind'){
    post(0,-.028,w-.16,.695,2.029,2.393,0x4f8044)
    post(0,.318,w-.16,.053,2.038,2.108,0xbce299)
    for(let j=0;j<63;j++)post((j-31)*(w-.211)/63,.326,.018,.024,2.087,2.385,0x88a76c)
    post(0,.215,w-.043,.101,.105,.961,0xd7a577)
    post(0,.281,w-.05,.046,.552,.921,0x5ba862)
    post(0,.289,w-.05,.062,.839,.88,0xabdb86)
    post(0,.284,w-.05,.081,.065,.149,0x4f3722)
    post(0,.274,w,.058,2.746,2.789,0xffeec2)
    f.diffuser(0,.322,2.386,w-.211,.034,3.06,2.159,.486)
  }
  if(label){
    const y=arched?2.128:2.178
    e.bar(w*.5-w2/2,w*.5+w2/2,y-.023,y+.437,0x79512d,.114,.249)
    e.sign((w-w2)/2+.036,(w+w2)/2-.036,y,y+.413,label,label==='原味食坊'?"NATURE'S BOUNTY TREAT":'',
      {bg:'#633117',serif:true,fg:'#ffe6a5',border:true},.377)
  }
  for(const j of signs){
    post(j*w*.219,.212,.044,.041,.181,.941,brass)
    post(j*w*.246,.086,.042,.059,1.001,2.036,oak)
  }
  post(0,.085,w-.033,.051,1.427,1.483,oak)
  if(panes)panes.push([q(-w/2,.082,1.453),q(w/2,.082,1.453),q(w/2,.082,2.039),q(-w/2,.082,2.039)])
  if(warm||arched){
    const key=arched?'Pass · round screen':'Pass · honey lattice'
    const W=arched?Math.min(2.746,w*.948):w-.083
    const y=arched?2.105:2.68,Y=arched?H-.064:H-.314
    k.art.illustration(key,512,arched?256:80,arched?lattice:fret)(
      [q(-W/2,.248,y),q(W/2,.248,y),q(W/2,.248,Y),q(-W/2,.248,Y)])
    if(warm)for(const y of [2.665,H-.307])post(0,.25,w,.036,y,y+.04,brass)
  }
  const n=Math.max(2,Math.round((w-1.1)/.486))
  const dishes=[0xa95a24,0x779642,0xdeb57a,0xb3482d,0x9d6434,0xf3d390,0xc58b42]
  for(let i=0;i<n;i++){
    const u=(i-(n-1)*.5)*.477-.215
    post(u,-.221,.471,.493,1.008,1.09,0x989690,0xd0cfc8)
    post(u,-.22,.418,.441,1.097,1.126,dishes[(i+label.length)%7])
    for(let j=0;j<4;j++){
      const tone=dishes[(i+label.length+Math.floor(j/3))%7]
      post(u+.11*Math.sin(j*3.8),-.371+j*.098,.191,.083,1.123,1.157+j*.003,tone,tone,j*2.473)
    }
  }
  const t=w*.5-.391
  post(t,.069,.066,.05,1.003,1.315,metal)
  post(t,.074,.348,.092,1.142,1.426,ink)
  f.panel([t-.147,.137],[t+.147,.137],1.194,1.394,0x56929c)
  for(let j=0;j<3;j++)post(t-.059,.145,.137,.014,1.216+.068*j,1.23+.068*j,white)
  // A shelf, stainless pots, ladles, and the service-side supports.
  post(-w*.301,-.557,w*.311,.251,1.471,1.529,metal)
  for(const j of signs){
    const u=j*.163-w*.287
    column(f,u,-.511,.141,1.528,1.712,0x969392,9)
    column(f,u,-.511,.153,1.71,1.748,0xbfbfbb,9,.142)
    post(u,-.511,.057,.068,1.742,1.786,frame)
  }
  beam(k,q(w*.262,-.42,1.084),q(w*.221,-.41,1.468),.025,.025,metal)
}
export function returnTrolley(s,x,z,a=0){
  const t=room(s,x,z,a),{post}=t
  for(const i of signs)for(const j of signs){
    post(i*.534,j*.241,.058,.035,.096,.971,metal)
    post(i*.534,j*.241,.106,.082,.006,.137,frame)
  }
  for(let i=0;i<3;i++){
    const y=.157+i*.337
    post(0,0,1.109,.521,y,y+.038,metal,0xc7c9c9)
    for(const j of signs)post(0,.253*j,1.139,.043,y+.036,y+.118,metal)
    if(i===2)continue
    for(let j=0;j<4;j++)post(.111,.014,.49,.372,y+.039+.026*j,y+.064+.026*j,0xcfdfda)
  }
}
