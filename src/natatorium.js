// The far hall is recognisable by its tall corner glazing, narrow upper
// lights, bands of blue and green tile, exposed air ducts and lane barrier.
// Pool length and bay spacing are approximate. See university tour 83.
import {pi,signs,site} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {chair} from './hall-furniture.js'
import {lights,cream} from './sports-fixtures.js'
import {beam,column} from './spatial.js'

const steel=0xabb5ba,blue=0x2685b2,navy=0x263557
const X=-86.781,Z=100.209,L=50,W=20.734
const a=X-L/2,b=X+L/2,z=Z-W/2,t=Z+W/2
const west=-118.166,east=-54.604,south=85.291,north=116.836

function tank(s){
  const {k,q,post,patch}=s
  // The raised apron leaves a recess for the visible tile and the
  // optically shallower blue floor. The water sheet is impassable.
  const deck=(x,u,v,w)=>{
    post((x+u)/2,(v+w)/2,u-x,w-v,-1.519,-.01,0xb3beac)
    patch((x+u)/2,(v+w)/2,u-x,w-v,'polished',.009,0xf0f0ee)
  }
  deck(west,a,south,north)
  deck(b,east,south,north)
  deck(a,b,south,z)
  deck(a,b,t,north)
  patch(X,Z,L+.033,W+.026,'vitreous',-.588,0x88cdc9)
  patch(X,Z,L,W,'lapPool',-.065,0xbce8fb)
  for(const m of signs){
    const x=m<0?a:b,v=m<0?z:t
    patch(X,v+m*.269,50.731,.532,'vitreous',.021,0xfffdc4)
    patch(x+m*.252,Z,.511,W+.462,'vitreous',.022,0xfdf5bc)
    patch(X,v+m*.937,50.06,.829,navy,.031)
    patch(x+m*.951,Z,.833,W+2.758,navy,.026)
    patch(X,v+m*.338,50.184,.273,'louver',.046,0xe5e7cb,pi)
    patch(x+m*.33,Z,.231,W+.46,'louver',.049,0xe5e7cb)
    s.panel([x-m*.017,z],[x-m*.017,t],-.604,-.056,'vitreous',0x8cb6c2)
    s.panel([a,v-m*.016],[b,v-m*.016],-.611,-.04,'vitreous',0x88cfc7)
  }
  for(let j=0;j<8;j++){
    const v=Z+(j-3.5)*2.51
    patch(X,v,46.579,.214,0x1d3d6d,-.574)
    for(const m of signs){
      const x=X+25*m
      patch(x-m*1.714,v,.22,1.11,0x244674,-.568)
      post(x+m*.163,v,.144,.173,.026,.421,metal)
      post(x+m*.195,v,.58,.533,.401,.498,blue,0x499db4,0,true)
      for(const n of signs)beam(k,q(x+m*.22,v+n*.154,.209),q(x+m*.439,v+n*.149,.427),.039,.038,frame)
      s.panel([x-m*.036,v-.123],[x-m*.036,v+.123],-.569,-.163,0x234775)
    }
  }
  for(let j=-3;j<=3;j++){
    const v=Z+j*2.51
    if(j===0){
      post(X,v,49.915,.167,-.111,.074,steel,0xd29c33)
      for(let i=0;i<125;i++){
        const x=a+.197+i*.398
        post(x,v,.086,.115,-.557,.027,0xafc6d3)
        post(x,v,.247,.137,-.071,.012,i%2?0xf2b630:0xd7d5c7)
      }
      continue
    }
    for(let i=0;i<40;i++){
      const u=a+.625+i*1.25
      const colour=i<4||i>35?0xa83d2c:Math.abs(j)===1?0xe3b736:j>0?0x29825e:0x304c97
      post(u,v,1.253,.108,-.097,-.009,colour)
      if(i%2===0)post(u-.614,v,.046,.111,-.084,.005,cream)
    }
  }
  for(const [u,v,d] of [[a+1.272,z,-1],[b-1.896,z,-1],[a+1.468,t,1],[b-1.565,t,1]]){
    for(const m of signs){
      const points=[[-.18,-.433],[-.18,.458],[.012,.762],[.286,.898],[.539,.783],[.59,.431],[.589,.024]]
      let old=null
      for(const [r,h] of points){
        const p=q(u+.288*m,v+r*d,h)
        if(old)beam(k,old,p,.046,.048,steel)
        old=p
      }
    }
    for(const y of [-.131,-.368])post(u,v-d*.141,.584,.156,y,y+.036,metal)
  }
  k.flush('Sports Hall · starting blocks, ropes and tiled swimming pool')
}
function tower(s,x,z,a=0){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const {q,post,k}=g
  for(const m of signs){
    for(const d of signs){
      beam(k,q(m*.512,d*.581,.026),q(m*.323,d*.252,1.84),.044,.039,steel)
      beam(k,q(m*.323,d*.252,1.84),q(m*.323,d*.244,2.136),.043,.041,steel)
    }
    post(m*.325,0,.047,.593,2.109,2.164,steel)
    post(m*.501,0,.067,1.286,.027,.088,steel)
  }
  for(let j=0;j<5;j++)post(0,.552-j*.068,.918-j*.058,.139,.222+j*.328,.271+j*.328,metal)
  post(0,0,.73,.51,1.686,1.741,blue)
  post(0,-.227,.668,.083,1.72,2.171,blue)
  const p=i=>q(.348*Math.cos(i*pi/12),.741,.974+.348*Math.sin(i*pi/12))
  for(let j=0;j<24;j++)beam(k,p(j),p(j+1),.144,.148,j%6===1?cream:0xeb571b)
  for(const j of signs)beam(k,q(0,.556,1.64),q(j*.166,.741,1.273),.013,.013,cream)
  post(.213,.224,.418,.317,.022,.093,0xabbd46)
}


function enclosure(s,panes){
  const {k,q,post}=s
  const cladding=[0x9eaab1,0xa6b5b9,0xa6bfc1,0x8c999e,0x879ca3,0x9db1b2,0x94a4ad]
  // The four planes are oriented from inside the pool. Tall lights
  // continue around the outside corner behind the starting line.
  const rear=edge(s,[west,north],[west,south])
  const near=edge(s,[east,south],[east,north])
  const side=edge(s,[east,north],[west,north])
  for(const e of [rear,near,side]){
    const h=e===rear?8.516:3.066
    // The pool lining and exterior window wall share the thinner rear return.
    const depth=e===rear?.222:.412
    e.bar(0,e.w,h,11.891,0x888e8f,depth,-depth-.057)
    const n=Math.round(e.w/1.065)
    for(let i=0;i<n;i++){
      const colour=cladding[(i*11+Math.floor(i/16))%cladding.length]
      const lo=e===near&&i<17?.007:e===rear&&i>9?.009:h
      if(lo<h)e.bar(i*e.w/n,(i+1)*e.w/n,-1.167,h,metal,.335,-.332)
      e.panel(i*e.w/n,(i+1)*e.w/n,lo,10.966,'vitreous',.034,colour)
    }
    const u=e===rear?e.w*10/n:e.w*17/n
    if(e===side){
      lights(s,panes,[east,north],[west,north],34,.14,h,.069,metal,false)
      post(X,north,63.826,.38,-1.618,.161,milk)
    }else{
      const start=e===rear?0:u,stop=e===rear?u:e.w
      lights(e.l,panes,[start,0],[stop,0],Math.round((stop-start)/1.719),.171,h,.077,metal,false)
      e.bar(start,stop,-1.41,.181,milk,.361,-.299)
    }
  }
  rear.bar(10.052,18.834,3.132,7.958,0x2e3538,.321,.068)
  rear.panel(10.177,18.701,3.262,7.833,0x1d2328,.418)
  const long=edge(s,[west,south],[east,south])
  for(const [u,v] of [[0,18.221],[20.691,63.563]]){
    long.bar(u,v,-.641,11.93,0x91a6a0,.279,-.231)
    long.panel(u,v,.006,10.61,'vitreous',.076,0xb8d1cb)
  }
  long.bar(18.221,20.691,2.764,11.948,0x87948d,.274,-.224)
  long.panel(18.226,20.693,2.784,10.601,'vitreous',.07,0xb8d1cb)
  long.pane(1.621,59.118,8.149,9.621,0xd4eafa,.143,48,1.454)
  for(let i=0;i<67;i++)long.bar(1.575+i*.873,1.677+i*.873,8.072,9.684,0xa9b8af,.193,.114)
  for(const u of [1.69,18.087,20.812,57.461])long.bar(u-.135,u+.128,-.03,8.119,0x89a09d,.363,.084)
  for(let j=0;j<=6;j++){
    const u=west+.541+j*10.422
    post(u,north-.076,.732,.767,-.437,11.64,0x939d9b)
    post(u,south+.133,.62,.431,-.521,10.31,0x93aaa1)
    if(j>0&&j<6){
      post(u,north-.462,.346,.323,3.781,4.304,frame)
      for(const side of signs)s.diffuser(u+.17*side,north-.666,9.311,.263,.31,6.132,7.97,1.461)
    }
  }
  for(const x of [16.117,36.818,57.692])side.sign(x-1.648,x+1.666,3.247,3.94,'不准跳水','NO DIVING',{fg:'#f3efe8',bg:'#63395c'},.111)
  post(-86.361,101.123,63.911,31.852,11.368,11.68,0x7e898e,metal,0,true)
  for(let i=0;i<13;i++){
    const u=west+.668+5.17*i
    for(const d of signs){
      beam(k,q(u,101.026,10.989),q(u,101.026+d*15.863,10.191),.384,.908,0x879499,.417,1.808)
    }
    if(i%2===0)for(const d of [-1,0,1]){
      const v=101.088+d*10.661
      post(u,v,.122,.105,9.346,11.116,frame)
      post(u,v,.556,.562,9.178,9.477,cream,milk,0,true)
      s.diffuser(u,v,9.162,.511,.506,8.647,9.603,1.923)
    }
  }
  for(const v of [89.893,107.873,114.137]){
    post(-86.269,v,62.229,1.101,9.732,10.614,steel,milk,0,true)
    for(let i=0;i<24;i++){
      const u=west+2.239+i*2.519
      post(u,v,.072,1.156,9.661,10.627,metal,metal,0,true)
      if(i%4===0){
        column(s,u,v,.337,9.539,9.722,milk,10,.397)
        s.patch(u,v,.418,.437,'louver',9.531)
      }
    }
  }
  post(X-6.266,102.401,1.414,25.145,9.347,10.204,0xb7c1c3,metal,0,true)
  k.flush('Sports Hall · glazed pool hall and overhead plant')
}
function deckFurniture(s){
  const {post,q,k}=s
  tower(s,b+2.631,Z-.657,pi/2)
  tower(s,X+9.28,t+2.933,pi)
  tower(s,X-11.743,t+2.933,pi)
  tower(s,a+12.173,z-2.799,0)
  for(let i=0;i<4;i++){
    const u=a+3.481+12.645*i
    post(u,115.427,3.243,.461,.42,.496,blue)
    for(const d of signs)post(u+1.257*d,115.427,.159,.327,.018,.469,steel)
  }
  for(const v of [Z-6.211,Z+6.761]){
    post(b+1.741,v,.521,1.289,.73,.793,metal,milk)
    for(const m of signs)post(b+1.741,v+m*.493,.077,.072,.01,.744,steel)
    chair(s,b+2.37,v,-pi/2,metal)
  }
  k.passage('Sports Hall · from gallery to the pool',q(-98.513,69.375),q(-98.581,80.671),
    q(-98.645,85.371),q(-98.665,87.381),q(-70.541,87.222),q(-56.819,87.33))
  k.passage('Sports Hall · around the starting blocks',q(-56.911,87.421),q(-56.829,102.613),
    q(-56.903,114.615),q(-63.992,114.464),q(-75.491,114.605))
  k.flush('Sports Hall · lifeguard stations and benches')
}
export function natatorium(s,panes){
  s.k.art.area('Sports Hall · aquatics',0.045)
  tank(s)
  enclosure(s,panes)
  deckFurniture(s)
}
