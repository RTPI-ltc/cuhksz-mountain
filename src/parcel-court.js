// The area of way 1280431244 includes the forecourt, parking and a second
// low building. VR 182 separates the narrow pale roof from the grey one.
// The sorting racks and number of individual lockers are diagrammatic.
import {pi,rectCorners} from './site.js'
import {room} from './community-rooms.js'
import {edge,volume,parapet,metal,milk,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {groundcover} from './border.js'

const plum=0x892452,lilac=0xae4475
const pearl=0xeeeae0,grey=0x9c9d97,red=0xc12e2e,ink=0x2e3034,green=0x718c3a

function shell(e,a,b,h=2.841){
  e.bar(a,b,-.011,h,plum,.127,-.129)
  for(let x=a+.099;x<b-.054;x+=.131)e.panel(x,x+.034,.124,h-.108,lilac,.011)
  for(const x of [a,b-.092])e.bar(x,x+.092,.014,h,0xaf497b,.12,-.041)
  for(const y of [.017,h-.097])e.bar(a,b,y,y+.088,0x642246,.162,-.112,plum)
}

function parcel(s,x,z,y,i){
  const w=[.442,.308,.324,.395,.428][i%5],h=[.227,.253,.157,.336][i%4]
  const d=.259+.043*(i%3),c=[0xdab280,0xb48656,0xc3976c,0xe8e5de,0xb08562,0xcdab85][i%6]
  s.post(x,z,w,d,y,y+h,c)
  s.post(x,z,.046,d+.008,y+.004,y+h+.005,i%7?0xac7747:green)
  s.panel([x-.164*w,z+d/2+.011],[x+.361*w,z+d/2+.011],y+.054,y+.143,0xf7f6ef)
}

function bay(e,a,w,index){
  const s=e.l
  e.bar(a,a+w,.048,.106,metal,.554,.009)
  for(const x of [a+.023,a+w-.019])for(const z of [.025,.529])
    s.post(x,z,.043,.041,0,2.261,0x486176)
  for(let j=0;j<=4;j++){
    const y=.092+.534*j
    e.bar(a,a+w,y,y+.034,0x7b848c,.564,.014,metal,true)
    if(j===4)continue
    for(let i=0;i<3;i++){
      const q=index*7+j*3+i
      if(q%7===3)continue
      parcel(s,a+(i+.5)*w/3,.317+.031*Math.sin(q),y+.037,q)
    }
  }
}

function sortingRoom(f){
  const {k,q,post}=f
  const door=-104.332
  post(65.895,-105.599,5.393,15.387,-1.237,-.017,grey)
  f.patch(65.895,-105.599,5.393,15.387,'ash',0)
  k.region?.(f,rectCorners(65.895,-105.599,5.393,15.387),[],0)
  post(65.894,-105.587,5.451,15.389,2.843,2.98,pearl,pearl,0,true)
  const front=edge(f,[63.198,-113.293],[63.198,-97.905])
  const side=edge(f,[63.198,-97.905],[68.59,-97.905])
  const inside=edge(f,[68.435,-113.116],[68.435,-98.005])
  shell(front,0,2.114)
  shell(front,7.355,7.738)
  shell(front,10.184,10.613)
  shell(front,14.542,front.w)
  shell(side,0,side.w)
  shell(edge(f,[68.59,-97.905],[68.59,-113.293]),0,15.388)
  shell(edge(f,[68.59,-113.293],[63.198,-113.293]),0,5.392)
  for(const [a,b] of [[2.114,7.355],[10.613,14.542]]){
    shell(front,a,b,.914)
    front.bar(a,b,.893,.964,frame,.727,-.477,0xc2c1bd,true)
    for(let i=0;i<3;i++){
      const u=a+.334+i*.436
      parcel(front.l,u,-.074,.966,Math.round(u))
    }
    front.bar(b-1.08,b-.673,.966,1.013,metal,.251,-.281)
    front.bar(b-.917,b-.837,1.012,1.243,metal,.137,-.239)
    front.bar(b-1.224,b-.502,1.124,1.564,ink,.083,-.177)
    front.panel(b-1.052,b-.68,1.226,1.378,0x62686c,-.081)
    const x=(a+b)/2
    front.bar(x-.608,x+.608,1.914,2.246,pearl,.071,-.124,pearl,true)
    front.sign(x-.575,x+.575,1.939,2.224,a<5?'寄 件':'取 件','',{fg:'#333633',bg:'#f8f6ee'},-.042)
  }
  front.bar(0,front.w,2.311,2.842,ink,.159,-.074)
  front.bar(.143,front.w-.142,2.214,2.307,frame,1.391,.073,pearl,true)
  front.bar(.143,front.w-.142,2.304,2.859,ink,.106,1.364)
  front.panel(.182,front.w-.173,2.291,2.351,red,1.477)
  front.sign(4.022,11.097,2.37,2.837,'上 园 快 递 服 务 中 心','',{fg:'#fffdf4'},1.492)
  front.sign(1.061,3.078,2.368,2.821,'顺丰速运','',{fg:'#fffcf1'},1.484)
  front.sign(11.712,14.136,2.371,2.831,'收 发 室','',{fg:'#ffffff'},1.484)
  for(const x of [.386,7.553,14.932]){
    front.l.post(x,1.239,.074,.068,0,2.245,frame)
    beam(k,front.l.q(x,.041,1.776),front.l.q(x,1.337,2.223),.054,.061,metal)
  }
  side.bar(.267,side.w-.258,1.387,2.621,ink,.167,.011)
  side.sign(.332,side.w-.334,1.763,2.555,'上园收发室','UPPER CAMPUS  ·  MAIL ROOM',{fg:'#fffcf7'},.189)
  side.panel(.299,side.w-.287,1.362,1.478,red,.186)
  side.sign(.478,side.w-.45,1.463,1.779,'←  寄件　  取件　  快递柜','',{fg:'#fffcf7'},.189)
  for(let i=0;i<8;i++)bay(inside,.29+i*1.796,1.755,i)
  for(const [a,b] of [[-113.13,-106.14],[-102.481,-98.151]]){
    const e=edge(f,[64.372,b],[64.372,a])
    for(let j=0;j<(e.w>5?3:2);j++)bay(e,.29+j*1.92,1.764,j+6)
  }
  for(let j=0;j<5;j++){
    const z=-111.604+j*3.029
    post(65.911,z,5.366,.115,2.692,2.848,0xd6d4c7)
    f.diffuser(66.099,z,2.646,1.663,.154,3.927,2.546,.921)
  }
  // Low transverse container at the head of the lane.
  post(66.099,-115.578,9.497,4.657,-.73,2.843,plum)
  for(const e of [edge(f,[61.351,-117.903],[61.351,-113.246]),
    edge(f,[61.351,-113.246],[70.847,-113.246]),edge(f,[70.847,-117.902],[61.351,-117.902])])shell(e,0,e.w)
  // In VR 188 the walls are purple. The aerial view shows white
  // roof sheeting and a return beside the end of the locker bank.
  const end=edge(f,[70.848,-117.902],[61.352,-117.902])
  end.bar(.061,9.456,.033,2.843,plum,.083,.022)
  for(let i=0;i<47;i++){
    const x=.204+i*.199
    end.bar(x,x+.041,.129,2.751,lilac,.033,.108)
  }
  end.panel(2.832,4.642,.177,2.529,0x532e46,.166)
  end.panel(2.979,4.51,.216,2.443,0x903460,.177)
  end.panel(3.083,4.402,1.381,2.29,'louver',.203,0x92979a)
  for(const x of [1.531,6.295,8.261]){
    end.bar(x-.623,x+.626,1.071,2.147,0x9c9696,.148,.039)
    end.panel(x-.554,x+.553,1.139,2.063,0x393643,.207)
    for(let i=-2;i<=2;i++)end.panel(x+i*.192-.016,x+i*.192+.019,1.138,2.062,pearl,.221)
    end.panel(x-.553,x+.556,1.584,1.633,pearl,.224)
  }
  for(const x of [63.66,68.617]){
    post(x,-116.228,1.11,.563,3.003,3.709,grey,pearl)
    f.panel([x+.446,-116.524],[x-.434,-116.524],3.108,3.635,'grill',0xb3b4b4)
  }
  post(66.096,-115.576,9.552,4.733,2.845,3.016,grey,pearl)
  for(let j=0;j<6;j++){
    const z=-112.86+2.767*j
    post(65.896,z,5.43,.046,2.975,3.009,0xc3c1b8)
  }
  for(let j=0;j<3;j++){
    const z=-111.411+4.132*j
    post(66.614,z,.958,1.204,2.984,3.249,grey,pearl)
    column(f,66.627,z,.319,3.23,3.299,frame,12)
  }
  k.threshold(q(63.196,door),f.angle+pi/2,2.403)
  k.passage('Upper mail room · sorting aisle',q(59.42,door),q(63.193,door),q(66.174,door),
    q(66.174,-111.33))
  k.passage('Upper mail room · collection window',q(66.174,door),q(66.174,-99.221))
}


function lockers(f){
  const {k,q}=f
  const e=edge(f,[57.706,-94.69],[57.706,-117.484])
  const w=1.71
  for(let i=0;i<13;i++){
    const a=i*w+.252
    e.bar(a,a+w-.024,-.131,2.124,0x747876,.924,-.934,milk)
    for(let j=0;j<4;j++){
      const x=a+.017+j*.414
      if(i%4===2&&j===1){
        e.bar(x,x+.406,.059,2.061,green,.113,-.041)
        e.panel(x+.024,x+.373,.822,1.779,ink,.077)
        e.panel(x+.048,x+.351,1.223,1.656,0x91cdd0,.086)
        e.panel(x+.101,x+.295,.971,1.063,0xe9ddaf,.09)
        e.panel(x+.062,x+.324,.309,.372,frame,.092)
        continue
      }
      const ys=j%2?[.054,.596,.926,1.201,1.443,1.689,2.063]:[.054,.647,1.057,1.382,1.688,2.063]
      for(let n=1;n<ys.length;n++){
        const y=ys[n-1]
        e.panel(x,x+.395,y,ys[n]-.021,j===0&&i%4===2?0x93ac52:pearl,.024)
        e.panel(x+.298,x+.366,y+.066,y+.114,frame,.033)
      }
    }
    e.bar(a,a+w-.008,2.057,2.142,green,.144,-.082)
  }
  // The service side faces the path. Add the corrugated skin on the
  // road side separately so that it never obscures a door or terminal.
  const back=edge(f,[56.748,-117.432],[56.748,-94.805])
  back.bar(.041,back.w-.032,-.61,2.329,plum,.072,-.049)
  for(let i=0;i<116;i++){
    const x=.142+.194*i
    back.panel(x,x+.042,-.18,2.276,lilac,.032)
  }
  for(let i=0;i<4;i++){
    const x=.482+i*5.605
    back.bar(x,x+.121,-.307,2.351,0x732151,.12,-.037)
    back.bar(x+.284,x+1.703,.484,1.744,0x5e2147,.063,.022)
    back.panel(x+.366,x+1.614,.56,1.689,'louver',.105,0x716176)
    for(let j=0;j<5;j++)back.panel(x+.461+j*.257,x+.484+j*.257,.531,1.692,pearl,.124)
    back.panel(x+.331,x+1.627,1.086,1.121,pearl,.128)
  }
  const head=edge(f,[58.699,-117.557],[56.719,-117.557])
  head.bar(.003,1.974,-.619,2.394,plum,.166,-.011)
  for(let i=0;i<9;i++)head.panel(.134+.206*i,.183+.206*i,-.123,2.363,lilac,.164)
  for(const face of [head,back]){
    const x=face===head?.309:2.889
    const p=(u,v)=>face.l.q(x+u,.185,v)
    k.quad(p(.061,.931),p(1.189,1.171),p(1.327,1.811),p(.171,1.528),0xede4e4)
    k.triangle(p(.061,.931),p(.657,1.437),p(1.189,1.171),0xc7bdd5)
    k.triangle(p(.171,1.528),p(.701,1.171),p(1.327,1.811),0xf7f4e4)
  }
  e.bar(.009,e.w-.047,2.376,2.478,metal,2.016,-.931,pearl,true)
  e.bar(.009,e.w-.047,2.279,2.512,frame,.098,1.039,milk,true)
  for(let j=0;j<=6;j++){
    const x=.2+3.731*j
    e.l.post(x,-.853,.076,.083,-.451,2.436,frame)
    e.l.post(x,.928,.073,.078,-.023,2.423,metal)
    e.bar(x-.061,x+.061,2.201,2.394,metal,1.831,-.88)
    if(j<6)e.l.diffuser(x+1.828,.32,2.302,1.883,.116,2.317,1.766,.749)
  }
  for(let j=0;j<3;j++){
    const x=2.102+j*7.437
    e.bar(x-1.409,x+1.407,2.219,2.59,green,.103,1.139)
    e.sign(x-1.357,x+1.361,2.241,2.566,'智 能 快 递 柜　'+(j+1),'',{fg:'#ffffff'},1.264)
  }
  k.passage('Upper mail room · locker bank',q(59.42,-95.416),q(59.42,-104.332),q(59.42,-115.604))
}

function grounds(s,g){
  // Keep the adjacent square building separate and unlabelled. The service
  // courtyard only takes up the long western edge of the paved enclosure.
  const x=81.238,z=-105.891,w=16.449,d=17.617
  const b=volume(s,x,z,w,d,-1.642,4.022,'wall','roof',0xc6b99f)
  parapet(s,rectCorners(x,z,w,d),4.029,0xddd8c9,.214,.404)
  for(const e of b){
    e.panel(.02,e.w-.02,.01,.44,'basalt',.031)
    e.panel(.031,e.w-.03,3.601,3.77,pearl,.051)
    for(let i=0;i<3;i++){
      const u=2.476+i*5.601
      e.bar(u-1.226,u+1.227,1.693,3.028,0x918879,.085,-.01)
      e.panel(u-1.139,u+1.137,1.769,2.946,'louver',.094,0x858880)
    }
  }
  const door=b[1]
  door.bar(4.584,6.953,.151,2.681,frame,.129,.012)
  door.panel(4.728,6.808,.192,2.562,'screen',.161,0x9d9991)
  door.bar(4.273,7.261,2.621,2.864,0xb4b1a3,1.337,.014,milk,true)
  for(const [a,b] of [[[56.261,-118.913],[91.347,-118.913]],[[91.347,-118.913],[91.347,-96.291]]])
    g.kerb(a,b,.252,.033,.471,0x948d81,0xd4d1c9)
  for(let i=0;i<5;i++){
    const z=-115.145+i*5.721
    // The first tree is beside the corner of the parcel room.
    if(i>1)g.tree(53.048,z,3.164,.443+.063*i)
    if(i>1)g.tree(65.36+i*6.72,-124.42,3.14,.751-.05*i)
    if(i<4)g.bench(55.328,z+2.932,-pi/2,false)
  }
  for(let j=0;j<5;j++){
    const x=65.196+j*4.322,z=-93.552-.734*Math.sin(.91*j)
    g.post(x,z,4.239,3.406,-.42,.433,0x978f84,0xc7c0af)
    g.patch(x,z,4.008,3.117,'hedge',.452)
    g.tree(x,z,2.695+.278*(j%3),.25+j*.133,5,.479)
    groundcover(g,x,z,3.916,3.067,.683,24,.451)
  }
}

export function parcelCourt(k,s,g){
  k.art.area('Upper mail room',.849)
  g.patch(76.083,-107.064,47.302,34.746,'lawn',.075)
  g.patch(82.643,-90.91,39.386,10.906,'redPavers',.169,0xffffff,-.102)
  g.patch(73.846,-107.407,34.85,22.815,'paving',.133)
  g.patch(59.488,-92.176,6.916,18.428,'guideBrick',.191)
  const f=room(s,0,0,0,.224)
  // Continuous level apron beneath the canopy, blending to the sloping road.
  f.post(59.954,-106.446,6.573,23.377,-.944,-.038,0x99948a)
  f.patch(59.956,-106.446,6.579,23.375,'guideBrick',.003)
  k.region?.(f,rectCorners(59.922,-106.446,6.575,23.362),[],0)
  sortingRoom(f)
  lockers(f)
  grounds(s,g)
  k.passage('Upper mail room · cross the lane to Lai En',f.q(59.42,-95.416),g.q(59.443,-90.261,.191),
    g.q(59.673,-85.127,.192),g.q(59.991,-79.128,.199),g.q(60.102,-71.818,.169),g.q(56.673,-71.798,.108))
}
