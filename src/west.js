// Initial campus, looking back towards the fourteen projecting bell-tower
// slabs. Reference: the university's outdoor views 0, 2 and 26–31.
import {site,lowerGrid,rectCorners,signs,arc,smooth,pi} from './site.js'
import {edge,volume,shell,roofPlant,parapet,metal,frame,concrete,milk} from './envelope.js'
import {zhiXinFacade,ribbonWindows,zhiRenWing,arcade,startGardens,services,chengDao} from './start-zone.js'
import {leTianBuilding} from './le-tian.js'
import {oldGate} from './old-gate.js'
import {daoEntrance,daoForecourt} from './dao-yuan.js'
import {stand} from './avenue.js'
import {parkedBikes} from './bike-park.js'
import {azalea} from './horticulture.js'
import {qiXian} from './qi-xian.js'
import {stair} from './teaching.js'

const golden=0xb39255, steel=0x7b8285, stone=0xa5a4a2, porcelain=0xeeede9
const names={255632897:'Zhi Xin Building',330000546:'Le Tian Building',330000547:'Zhi Ren Building',
  330000548:'Cheng Dao Building',330000555:'Dao Yuan Building',675768774:'Qi Xian Building'}
export function isOriginal(o){return Object.hasOwn(names,o.osmId)||o.type==='tower'&&o.zone==='lower'}

function bell(k){
  const s=site(k,lowerGrid,56.4)
  const {post,patch}=s
  s.post(0,0,18.62,18.62,-1.12,.752,0x9e9a8d,0xcacac3)
  patch(0,0,18.64,18.64,'granite',.776)
  for(const i of signs){
    for(const j of signs){
      const a=i*4.71,b=j*4.71
      post(a,b,.692,.694,.73,7.48,0x575854)
      post(a,b,.888,.884,.73,1.32,0x797a73)
    }
    for(let j=0;j<4;j++){
      post(0,i*(9.58+j*.46),14.7,.47,-.41,.714-j*.15,stone,0xbdbbb2)
      post(i*(9.58+j*.46),0,.47,14.7,-.41,.714-j*.15,stone,0xbdbbb2)
    }
  }
  for(let a=0;a<4;a++){
    const u=site(k,[...s.p(0,0),lowerGrid[2]+a*pi/2],56.4)
    u.post(0,4.51,9.46,.44,3.48,3.89,0x4c5154)
    for(let j=-1;j<=1;j++)u.post(j*2.36,4.71,.36,.52,.68,7.29,0x575e60)
    u.rail([-4.37,4.55],[4.37,4.55],3.89,.92,steel,1.17)
    u.rail([-5.87,5.82],[5.87,5.82],7.65,.91,steel,1.438)
  }
  post(0,0,12.46,12.46,7.03,7.62,0xbabbb7,concrete,0,true)
  // VR 1, 28, 33 and 290 see the same crown. The heights in the map
  // extract were estimates. Each successive eave has a shallower overhang.
  const height=52.37,peak=height-3.38,step=3.059
  post(0,0,3.931,3.943,.72,peak-.12,0x675737)
  for(const i of signs)for(const j of signs)post(i*2.757,j*2.757,.369,.363,7.61,peak,0x4a4951)
  for(let j=0;j<13;j++){
    const z=peak-(12-j)*step,w=12.23-Math.max(0,j-1)*.269
    post(0,0,w-.214,w-.214,z-.364,z-.051,0x929397,0x757373,0,true)
    post(0,0,w,w,z-.066,z+.16,0xd8d7d6,0xbebeba)
    if(j===12)continue
    const a=site(k,[...s.p(0,0),lowerGrid[2]+j*pi/2],56.4)
    for(let t=0;t<16;t++){
      const h=z+.16+t*step/16
      a.post(-2.09+t*.279,2.423,.284,.849,h,h+.161,0x756240,0xa59577)
    }
    k.quad(a.q(-2.218,2.886,z+.16),a.q(2.236,2.886,z+step+.164),
      a.q(2.236,2.886,z+step+.217),a.q(-2.218,2.886,z+.228),0x453d33)
    for(let i=0;i<4;i++){
      const Q=site(k,[...s.p(0,0),lowerGrid[2]+i*pi/2],56.4)
      Q.post(0,2.987,5.856,.097,z+.881,z+.951,0x544d45)
      for(const dir of signs)Q.post(dir*2.862,2.914,.124,.125,z+.16,z+step-.368,0x3a393c)
      if(j===11)Q.rail([-3.62,3.62],[3.62,3.62],z+.168,1.11,metal,.92)
    }
  }
  const crown=volume(s,0,0,4.215,4.215,peak+.16,height,golden,0xd6b977)
  for(const e of crown){
    e.panel(.072,4.143,peak+.205,height-.09,'grill',.044,0xd9b773)
    for(let i=0;i<10;i++)e.panel(.142,4.079,peak+.402+i*.268,peak+.457+i*.268,golden,.093)
  }
  k.flush('Bell tower · gold screen, stair core and 14 eaves')
}

function zhixin(k,p){
  const s=site(k,lowerGrid,56.4),P=k.ring(p.pts.map(s.uv))
  const E=shell(s,P,-2.04,20.72,'porcelain','roof',0xfffefc)
  E.forEach(zhiXinFacade)
  parapet(s,P,20.71,0xdadcd8,.31,.58)
  roofPlant(s,99.1,77.71,12.2,4.23,20.78,4)
  roofPlant(s,53.14,62.8,8.05,4.12,20.78,3)
  s.post(71.65,85.69,32.7,6.31,20.7,21.65,metal,0x557681)
  for(let i=0;i<12;i++)s.post(56.21+2.79*i,85.69,.08,6.33,21.65,21.74,concrete)
  s.patch(75.21,41.97,27.35,30.68,'granite',.149,0xf3f3f4,.037)
  s.patch(75.3,30.71,51.53,5.55,'buff',.126,0xf9d4b2,.037)
  stand(s,75.227,32.4757,3,19.716,3.784)
  parkedBikes(s,[63.335,35.914],[63.172,39.428],5,.166,55,[1])
  parkedBikes(s,[86.256,36.747],[86.071,39.706],4,.165,86,[],true)
  for(const side of signs){
    azalea(s,75.227+side*4.068,31.516,.705)
    s.planter(75.27+side*8.39,47.32,2.89,2.93,.1)
    s.tree(75.27+side*8.39,47.32,1.76,.47)
    s.tree(75.341+side*4.063,43.781,2.374,.07)
    s.bench(75.27+side*8.46,45.47)
  }
  k.flush('Zhi Xin · full-height glazed court and three flagstaffs')
}

export function original(k,o){
  k.art.area('Original campus')
  if(o.type==='tower')return bell(k)
  if(o.osmId===255632897)return zhixin(k,o)
  const id=o.osmId,dao=id===330000555,zhi=id===330000547
  if(id===330000546)return leTianBuilding(k,ribbonWindows)
  if(id===675768774)return qiXian(k)
  const h=dao?55.61:56.4
  const s=site(k,lowerGrid,h)
  // The original map had much broader bay widths than the end walls
  // seen in both the aerial and the photograph across the lawn.
  const pairs=zhi?[[68.263,-22.848],[87.487,-22.186],[89.678,-84.818],[70.45,-85.48]]:
    [[101.819,-27.858],[126.402,-26.801],[128.839,-83.481],[104.256,-84.538]]
  const P=dao?[[52,99.684],[52,136.92],[71.3,139.8],[89,141.2],[114.2,138.6],[114.9,110.7],[107.8,110.5],[108.1,104.4]]:pairs
  const {post}=s
  const height=dao?21.56:zhi?28.72:29.513
  const n=dao?4:6
  const E=shell(s,P,4.31,height,'porcelain','roof',0xfefeff,true)
  const center=k.mid(P)
  const I=P.map(([x,z],i)=>{
    if(zhi&&(i===0||i===3))return [x+7.231,z]
    if(!dao&&!zhi)return [x+(i===0||i===3?.125:-.125),z+(i<2?-.133:.133)]
    return [.91*x+.09*center[0],.899*z+.101*center[1]]
  })
  const F=shell(s,I,-3.3,4.3,0x4b5556,concrete)
  for(let j=0;j<E.length;j++){
    const wall=E[j],glass=F[j]
    if(wall.w<2.49||dao&&j===0)continue
    const side=wall.w>33
    if(!dao&&!zhi){
      chengDao(wall,glass,j,height)
      continue
    }
    if(!dao)zhiRenWing(wall,height)
    else wall.windows(4.32,height-.4,n,{bay:side?3.36:3.07,width:side?.52:.405,margin:1.48,height:.566,sill:.214,trim:0xc0c6c7,blinds:true})
    const count=zhi&&j===3?0:Math.ceil(wall.w/6.7)
    for(let i=0;i<count;i++)wall.l.post((i+.38)*wall.w/count,-.52,.52,.53,-2.89,4.53,porcelain)
    if(zhi&&j===3){
      arcade(wall.l)
      glass.curtain(.116,3.794,1,1.484,{fins:.103,trim:frame,light:0})
      for(let m=0;m<9;m++){
        const u=(m+.5)*wall.w/10
        wall.l.post(u,-3.68,.188,6.873,3.917,4.293,0x9a9694,0xb1acac,0,true)
        wall.l.diffuser(u+2.114,-3.719,4.282,1.511,.316,3.74,4.128,.512)
      }
      wall.l.patch(wall.w/2,-3.245,wall.w,7.844,'granite',.168)
      k.passage('Zhi Ren · arcade',wall.l.q(1.336,-2.331,.182),wall.l.q(wall.w-1.637,-2.331,.181))
    }else glass.curtain(.125,4.12,1,1.63,{fins:.098,trim:0x607477,band:.1,light:2})
  }
  parapet(s,P,height,0xd5d5d0,.31,.57)
  const [x,z]=center
  roofPlant(s,x,z,7.75,3.36,height+.032,3)
  if(!dao)services(s,P,height)
  if(dao)daoEntrance(s)
  k.flush(o.name+' · '+names[id])
}


export function originalGardens(k){
  k.art.area('Original campus')
  const s=site(k)
  // Keep the road sightline from the gate to the bell clear.
  s.stripe([13.63,141.23],[20.81,19.64],8.41,'asphalt',.132)
  for(const side of signs){
    const d=4.07*side
    s.stripe([13.63+d,141.23],[20.81+d,19.64],.146,0xf9f8ed,.195)
    s.stripe([13.63+side*6.18,141.23],[20.81+side*6.18,19.64],3.73,'clay',.148)
    for(let i=0;i<9;i++){
      const x=19.74-.62*i,z=33.52+10.27*i
      if(side<0||i<8)s.tree(x+side*9.86-(side<0&&i>=5?3.41:0),z,(side<0&&i>=4?2.74:3.6)-.4*(i%2),.141+.077*i)
      if(i%2)s.light(x+side*5.59,z,4.64)
    }
  }
  oldGate(k)
  daoForecourt(k)
  s.patch(-8.97,74.36,33.88,97.69,'lawn',.112,0xc9d5a3)
  const wander=smooth([[1.32,26.44],[-15.48,38.71],[1.12,54.24],[-5.79,74.62],[-17.34,93.34],[-3.58,116.18]],5,false)
  s.path(wander,2.21,'paving',.216)
  for(let i=0;i<12;i++){
    for(const side of signs){
      const u=-9+side*(10.6+Math.cos(i*3)*4.31),v=30.6+i*7.54
      s.tree(u,v,3.66+.64*Math.sin(i),.14+.113*(i%6))
      if(i%3===1)s.bench(u+side*1.3,v+1.6,pi*.5)
    }
  }
  startGardens(k)
  s.patch(32.4,66.6,10.72,71.89,'buff',.102)
  s.stripe([130.86,34.26],[130.23,128.1],9.14,'paving',.112)
  for(let i=0;i<12;i++){
    s.tree(124.52,37.32+i*6.27,3.31,.32)
    s.tree(29.3,34.7+i*6.27,3.47,.46)
  }
  // Red-brick pedestrian network between Zhi Ren, Cheng Dao and Le Tian.
  s.patch(96.72,-58.68,89.61,71.78,'clay',.067)
  s.stripe([92.311,-22.807],[94.661,-91.29],.5,'buff',.142)
  s.stripe([53.81,-91.64],[151.81,-89.1],6.61,'clay',.118)
  s.patch(73.64,-106.45,74.51,42.48,'clay',.079)
  s.patch(47.4,-58,38.29,64.38,'lawn',.121,0xb6d591)
  for(let i=0;i<7;i++){
    const z=-30.42-i*9.16
    s.tree(i===6?31.87:37.1+4*Math.cos(i),z,4.62,.15+.125*i)
    s.tree(140.84,z,3.36,.368)
  }
  k.flush('Original campus · south gate, garden and red-brick walks')
}
