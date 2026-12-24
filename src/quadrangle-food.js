// The 2023 Orientation Handbook records 80 square metres, 29 seats.
// The 2024 Sunset Concert programme specifies the deck in front of
// Subway. This is a period stop. Current occupancy is not asserted.
// The ordering line, menu and distribution of seats are inferred.
import {handoff} from './handoff.js'
import {site,pi,rectCorners} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {pivot} from './teaching-halls.js'
import {beam,column} from './spatial.js'
import {register} from './retail-counter.js'
import {mealTable,dinerSeat,chair,suspendedLamp} from './hall-furniture.js'

const iron=0x424342
const gold=0xf5b632,green=0x258448,bottle=0x15603c,steel=0xb3b3ab
const street=-40.428,start=343.582,width=14.28,depth=5.602,clear=3.412
const frontDoor=2.015

export function doorBay(f,panes,x,a,b,shade=metal){
  const {k,post,q}=f
  pivot(site(k,[...f.p(x,0),f.angle+pi],f.y(x,0)),panes)
  for(const [u,v] of [[a,x-.923],[x+.923,b]]){
    const n=Math.ceil((v-u)/1.613),dx=(v-u)/n
    for(let j=0;j<=n;j++){
      const t=u+dx*j
      post(t,0,.067,.092,-.02,3.331,shade)
      if(j<n)panes.push([q(t,0,.091),q(t+dx,0,.091),q(t+dx,0,3.306),q(t,0,3.306)])
    }
    for(const h of [.043,1.067,2.488,3.21])post((u+v)*.5,0,v-u,.111,h,h+.069,shade)
  }
}

function bread(f,x,z,h){
  const {k}=f
  for(const [a,b,r,c] of [[.014,.348,.051,0xd78c3c],[.007,.354,.036,0x769432],[.016,.348,.027,0xe8c54a],[.013,.349,.055,0xefbd70]]){
    beam(k,f.q(x+a,z,h),f.q(x+b,z,h),.141,r,c)
    h+=r*.608
  }
  for(let j=0;j<6;j++){
    const u=x+.043+.051*j
    f.post(u,z+.058,.042,.061,h-.057,h-.029,j%2?0xc64c2c:0x519333,milk,j*.71)
    f.post(u,z,.012,.099,h-.013,h+.002,0xf2ddbd,milk,.239)
  }
}

function service(f,panes){
  const {post,k,q}=f,w=6.742
  post(3.439,-3.676,w,.874,.041,1.013,bottle,steel)
  post(3.439,-3.672,w+.031,.928,1.013,1.089,steel,0xf4f0e8)
  post(3.445,-3.222,w,.087,.007,.107,frame)
  const face=edge(f,[.068,-3.208],[6.81,-3.208])
  face.panel(.011,4.348,.132,1.002,'teal',.012,0x7faf91)
  for(let j=0;j<4;j++)face.panel(.052+j*1.14,.099+j*1.14,.162,.975,0x335644,.028)
  face.bar(4.419,w,.191,.933,green,.034,.018)
  face.sign(4.658,6.503,.298,.86,'取 餐','PICK UP',{fg:'#fffbea'},.068)
  // Two rows of ingredient wells under a raised sneeze guard.
  post(2.295,-3.629,3.929,.736,1.085,1.133,0x787774)
  for(let j=0;j<10;j++)for(let i=0;i<2;i++){
    const x=.561+.385*j,z=-3.802+i*.352
    post(x,z,.362,.322,1.13,1.201,0xb9bab8,0x4d5252)
    const c=[0x7e9638,0xddd878,0x5a7330,0xd7552e,0xdfc9af,0x5d8f5d,0xa5432d,0xd59964,0xf1bd39,0xa4a45d][(j+i*3)%10]
    post(x,z,.312,.269,1.192,1.235,c)
    for(let t=0;t<5;t++)post(x+.112*Math.cos(t*3.95),z+.082*Math.sin(t*2.11),.072,.068,1.219,1.246+t*.01,c,c,t*.614)
  }
  for(const x of [.264,2.28,4.32]){
    post(x,-3.232,.041,.048,1.077,1.596,frame)
    post(x,-3.458,.046,.503,1.557,1.597,frame)
  }
  post(2.293,-3.226,4.114,.062,1.552,1.612,frame)
  post(2.293,-3.657,4.114,.058,1.545,1.58,0xfff2c4,milk,0,true)
  panes.push([q(.26,-3.228,1.082),q(4.329,-3.228,1.082),q(4.329,-3.228,1.587),q(.26,-3.228,1.587)],
    [q(.263,-3.211,1.596),q(4.33,-3.211,1.596),q(4.33,-3.703,1.596),q(.263,-3.703,1.596)])
  handoff(f,27,5.449,-3.386,1.089,{turn:true})
  register(f,4.862,-3.514,1.096)
  for(const z of [-3.858,-3.531]){
    post(5.911,z,.536,.24,1.089,1.107,0xf5e7cc)
    bread(f,5.732,z,1.139)
  }
  // Lit bread shelves, toaster and a short cup stack at the register.
  post(3.413,-5.257,6.627,.512,.03,1.124,0x79776b,steel)
  post(1.088,-5.263,1.864,.541,1.103,2.314,0x50504c)
  for(let j=0;j<4;j++){
    const y=1.132+j*.283
    post(1.088,-4.984,1.729,.095,y,y+.237,0x34291c)
    for(let t=0;t<6;t++)post(.376+.281*t,-4.942,.249,.131,y+.018,y+.141,t%2?0xc2894b:0xd59d54)
  }
  post(2.929,-5.251,1.161,.57,1.116,1.82,steel)
  post(2.858,-4.944,.911,.077,1.247,1.698,frame)
  post(2.858,-4.893,.798,.047,1.389,1.477,0x914c2b)
  for(let j=0;j<4;j++)for(let t=0;t<5;t++){
    const x=4.012+j*.213,y=1.128+.059*t
    column(f,x,-5.142,.078,y,y+.181,j%2?green:gold,7,.094)
  }
  const wall=edge(f,[.02,-5.546],[6.97,-5.546])
  wall.panel(0,wall.w,1.098,clear,'porcelain',.02)
  for(const [j,food] of ['香烤鸡胸','金枪鱼','意式香肠','缤纷鲜蔬'].entries()){
    const x=.169+j*1.65
    wall.bar(x,x+1.588,2.412,3.187,frame,.142,.041)
    wall.sign(x+.069,x+1.528,2.468,3.143,food,['CHICKEN','TUNA','ITALIAN','VEGGIE'][j],
      {fg:j===1?'#164831':'#fff8e7',bg:['#1c623e','#f2c449','#a24b2a','#408951'][j]},.192)
  }
  post(3.49,-3.69,6.819,1.237,2.924,clear,green,bottle,0,true)
  const sign=edge(f,[.118,-3.051],[6.862,-3.051])
  sign.sign(.224,2.349,2.963,3.372,'挑选面包','',{fg:'#ffdb66'},.036)
  sign.sign(2.457,4.349,2.963,3.372,'搭配蔬菜','',{fg:'#fff4d9'},.036)
  sign.sign(4.45,6.534,2.963,3.372,'结账取餐','',{fg:'#fff4d9'},.036)
  for(let i=0;i<5;i++){
    const x=.813+i*1.329
    post(x,-3.497,.799,.183,2.879,2.936,0xfff6de,milk,0,true)
    f.diffuser(x,-3.497,2.864,.796,.18,3.841,2.72,1.011)
  }
}

function seating(f){
  // Six four-tops and five single seats at the glazed counter.
  const {post,k}=f
  for(const x of [8.19,10.495,12.798]){
    for(const z of [-1.237,-4.32]){
      mealTable(f,x,z,[0x1b6451,0x9bbb54,0xe29542,0x316f40],0xdfbc85,0,2,'fast')
      suspendedLamp(f,x,z,clear)
      f.diffuser(x,z,clear-.498,.129,.112,3.16,2.72,.912)
    }
  }
  post(5.158,-.357,3.588,.586,.711,.776,0xae854a,0xd8b776)
  for(const x of [3.514,6.806])post(x,-.298,.076,.403,.0,.72,iron)
  for(let j=0;j<5;j++){
    const x=3.81+j*.678
    chair(f,x,-.924,pi,j%2?bottle:gold)
    dinerSeat(f,x,-.924,pi,'fast',.477)
  }
  // Green and ochre wall graphic, authored here rather than sampled
  // from a photograph. The long line can be seen through the window.
  const e=edge(f,[7.648,-5.512],[14.23,-5.512])
  e.bar(.071,6.487,.557,3.251,bottle,.061,.038)
  const art=k.art.illustration('Sandwich room · kitchen garden',704,276,(c,w,h)=>{
    c.fillStyle='#0e6042';c.fillRect(0,0,w,h)
    for(let j=0;j<84;j++){
      const x=j*83%720,y=25+121*Math.sin(j*2.2)+107
      c.save();c.translate(x,y);c.rotate(.91*j)
      c.fillStyle=['#88a926','#519555','#f2ba39','#2b7741','#192','#fbf0c0'][j%6]
      c.beginPath();c.ellipse(0,0,42,17,0,0,Math.PI*2);c.fill()
      c.strokeStyle='#246943';c.lineWidth=3;c.beginPath();c.moveTo(-35,0);c.lineTo(29,0);c.stroke()
      c.restore()
    }
  })
  art([[.117,.611],[6.445,.611],[6.445,3.204],[.117,3.204]].map(([x,y])=>e.l.q(x,.12,y)))
  const side=edge(f,[14.197,-5.506],[14.197,-.063])
  side.panel(.01,5.427,.145,clear,'oakDeck',.036,0xd9c69e)
  for(let i=0;i<7;i++)side.panel(.224+i*.735,.264+i*.735,.218,clear,0x704f39,.052)
}

export function sandwichRoom(s,panes){
  const f=site(s.k,[...s.p(start,street),s.angle],s.y()+.024)
  const {k,q,post,patch}=f
  const V=rectCorners(width/2,-depth/2,width,depth)
  k.region?.(f,V,[],0)
  post(width/2,-depth/2,width,depth,-.087,-.009,steel)
  patch(width/2,-depth/2,width,depth,'terrazzoPale',0,0xf2ebda)
  for(const x of [.051,width-.051])post(x,-depth/2,.102,depth,-.076,4.71,milk)
  post(width/2,-depth+.05,width,.106,-.069,4.67,0xd5ceba)
  post(width/2,-depth/2,width,depth,clear,4.649,milk,milk,0,true)
  for(const x of [1.411,3.539,5.49,7.123,9.543,11.899,13.675]){
    for(const z of [-.957,-2.642,-4.234]){
      post(x,z,.227,.209,clear-.038,clear+.104,0xfff8e2,milk,0,true)
      f.diffuser(x,z,clear-.056,.219,.209,3.416,3.298,.663)
    }
  }
  doorBay(f,panes,frontDoor,.083,width-.061,0x666963)
  const e=edge(f,[0,0],[width,0])
  e.bar(.021,width-.021,3.248,4.619,0xb88253,.398,-.211,milk,true)
  e.panel(.036,width-.024,3.287,4.615,'oakDeck',.197,0xb68852)
  for(let i=0;i<71;i++)e.panel(.092+i*.199,.108+i*.199,3.285,4.585,0x885630,.207)
  for(const [a,b,t,fg] of [[2.799,4.85,'SUB','#ffd639'],[4.899,7.414,'WAY','#49996d'],[7.631,10.535,'赛百味','#fae06a']]){
    e.sign(a,b,3.413,4.513,t,'',{fg},.244)
  }
  service(f,panes)
  seating(f)
  const near=q(frontDoor,.147),inside=q(frontDoor,-2.232),counter=q(5.819,-2.232)
  k.passage('Student quadrangle · sandwich counter',q(frontDoor,2.047),near,inside,counter)
  k.passage('Student quadrangle · window seats',counter,q(7.251,-2.77),q(13.36,-2.77))
  k.flush('Student quadrangle · sandwich shop and 29 seats')
  return [q(frontDoor,2.047),near,inside,counter]
}
