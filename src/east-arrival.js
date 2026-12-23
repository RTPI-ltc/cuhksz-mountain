// The vehicle checkpoint is level with the street, four metres below the
// central walk. Details follow the public panoramas at the two entrances.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {volume,milk,concrete,metal,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {floweringTree,flowers} from './horticulture.js'
const amber=0xe7b654,white=0xe8e8d9,ink=0x303337

function fence(g,x,z,length,angle,h=1.58){
  const n=Math.ceil(length/2.24),l=length/n
  const pair=t=>[x+Math.cos(angle)*t,z+Math.sin(angle)*t]
  for(let j=0;j<=n;j++){
    g.post(...pair(j*l),.14,.138,.028,h+.271,ink,metal,angle)
    if(j===n)continue
    const a=pair(j*l),b=pair(j*l+l)
    for(const t of [.44,h+.147])g.kerb(a,b,.062,t,t+.067,frame)
    for(let m=1;m<12;m++)g.post(...pair((j+m/12)*l),.034,.046,.44,h+.14,0x484944,frame,angle)
  }
}

function readerBase(k,a,x,z){
  a.post(x,z,3.38,.755,-.2,.34,ink,0x83817d)
  for(let i=0;i<8;i++){
    const u=x-1.673+i*.418
    for(const j of signs){
      const v=z+.381*j
      k.quad(a.q(u,v,.142),a.q(u+.19,v,.142),a.q(u+.325,v,.34),a.q(u+.135,v,.34),amber)
    }
  }
  for(let i=0;i<2;i++){
    const v=z-.373+.34*i
    k.quad(a.q(x+1.705,v,.143),a.q(x+1.705,v+.155,.143),
      a.q(x+1.705,v+.32,.34),a.q(x+1.705,v+.166,.34),amber)
  }
  a.post(x,z,.49,.415,.341,1.43,0x30303a)
  a.post(x,z,.547,.462,1.337,1.45,0x55545a)
  a.post(x+.251,z,.051,.336,.891,.992,0x405975)
  for(const d of signs){
    const u=x+d*1.112
    a.post(u,z,.094,.11,.35,1.885,frame)
    a.post(u,z,.183,.297,1.113,1.923,ink)
    a.post(u+.082*d,z,.066,.232,1.521,1.766,0x8d2725)
    a.post(u+.18*d,z,.231,.192,1.883,2.027,0x252c33)
    a.post(u+.296*d,z,.023,.116,1.898,2.007,0x202026)
  }
}

// The barrier lifts clear on the delivery route. Leave the edge readers
// and both marked identification zones visible from a rider's height.
function reader(g,x,z,span,armOnly=false){
  const {k}=g,a=site(k,lowerGrid,g.y(x,z))
  if(!armOnly)readerBase(k,a,x,z)
  const s=Math.sign(span)
  if(k.ride){
    a.post(x,z+s*.238,.086,.126,1.24,1.24+Math.abs(span),white)
    for(let i=1;i<Math.abs(span);i++)a.post(x,z+s*.238,.095,.139,1+i,1.32+i,0x426296)
    return
  }
  const n=Math.ceil(Math.abs(span)/.364)
  a.post(x,z+span/2,.128,Math.abs(span),1.228,1.361,0x626970)
  a.post(x,z+span/2,.057,Math.abs(span),.362,.411,frame)
  for(let i=0;i<=n;i++){
    const v=z+span*i/n
    a.post(x,v,.054,.041,.38,1.266,0x433938)
    if(i%3===0)a.post(x+.067,v,.022,.483,1.23,1.36,0x325781)
  }
}

function lettering(g,u,v){
  for(const j of signs){
    g.patch(u,v+j*1.548,1.83,.053,amber,.244)
    g.patch(u+j*.912,v,.052,3.146,amber,.244)
  }
  g.k.art.sign([g.q(u+.751,v+1.452,.246),g.q(u+.751,v-1.452,.246),
    g.q(u-.751,v-1.452,.246),g.q(u-.751,v+1.452,.246)],'识 别 区','',{fg:'#f4c961',font:'700'})
}
function streetLights(g){
  for(const [x,z,d] of [[816.73,-13.09,-1],[799.53,-27.83,1],[777.72,-12.31,-1],[742.01,-27.91,1]]){
    const s=site(g.k,lowerGrid,g.y(x,z))
    column(s,x,z,.106,-.217,7.18,0x656566,9,.078)
    const p=[[0,7.166],[.04,7.509],[.281,7.841],[.697,7.998],[1.411,8.083]]
    for(let i=1;i<p.length;i++){
      const q=([v,h])=>s.q(x,z+d*v,h)
      beam(g.k,q(p[i-1]),q(p[i]),.097,.088,0x656566)
    }
    s.post(x,z+d*1.571,.307,1.006,8.02,8.179,frame)
    s.post(x,z+d*1.713,.267,.627,7.996,8.028,0xf8f3dc)
  }
}

export function checkpoint(g){
  const {k}=g
  g.stripe([747,-20.67],[838.17,-20.07],13.36,'asphalt',.159)
  // Closed joints along the service drive, extending past the return lane.
  for(const j of signs){
    const z=-20.06+j*6.555
    const a=[747.11,z-.611],b=[803.64,z-.202],c=[815.008,z-.11],d=[833.17,z]
    for(const [start,end] of [[a,b],[c,d],...(j<0?[[b,c]]:[])]){
      g.stripe(start,end,.164,white,.209)
      const x=start.map((r,i)=>r+(i?.238*j:0)),y=end.map((r,i)=>r+(i?.238*j:0))
      // Split the face at all terrain cuts on the sloping approach.
      g.kerb(x,y,.298,.154,.268,0x989898,0xc2c0b8)
    }
  }
  g.path([[747,-29.52],[789,-29.32],[807,-29.17],[830.37,-29.14]],4.96,'granite',.224)
  g.fill([[803.86,-27.209],[804.29,-60.11],[827.06,-51.46],[835.27,-35.62],
    [836.82,-29.07],[833.66,-26.67]],'granite',.187)
  // The plaza is a full storey below this walk. Build out horizontally
  // from the kerb instead of following the steep bank toward the stair.
  const z0=x=>-14.095+(x-746.12)*.0092
  const edge=x=>Math.max(...[0,1.51,3,4.55,5.87].map(v=>g.y(x,z0(x)+v)))
  const foot=site(k,lowerGrid,(x,z)=>edge(x)+.007*(z-z0(x)))
  const P=[]
  for(let i=0;i<=56;i++){
    const a=746.12+(803.41-746.12)*i/56
    if(i%4===0)P.push(foot.q(a,z0(a)+3.52,.198))
    if(!i)continue
    const b=746.12+(803.41-746.12)*(i-1)/56
    const near=[b,z0(b)],far=[a,z0(a)],left=[b,z0(b)+5.893],right=[a,z0(a)+5.893]
    foot.fill([near,left,right,far],'granite',.198)
    foot.panel(left,right,-3.05,.198,'limestone')
    foot.panel(near,far,-.63,.198,0x999897)
    foot.kerb(left,right,.119,.191,.278,0xafaea8)
  }
  k.passage('East Gate · side ramp',...P)
  for(let i=0;i<7;i++)g.stripe([750+8*i,-21.8+i*.048],[753.27+8*i,-21.774+i*.048],.137,amber,.224)
  g.stripe([813.29,-21.94],[830.81,-21.863],.158,amber,.239)
  g.patch(824.31,-19.753,6.51,.241,white,.239)
  g.fill([[819.82,-19.816],[821.21,-20.218],[821.21,-19.327]],white,.247)
  g.path([[824.94,-19.767],[823.67,-19.61],[822.29,-18.536],[821.59,-18.536]],.209,white,.234)
  g.fill([[821.671,-18.941],[820.68,-18.151],[822.125,-18.184]],white,.248)
  g.path([[829,-17.67],[819.52,-17.72],[817.77,-17.156],[814.48,-17.147]],.139,white,.24)
  g.path([[819.52,-17.72],[817.76,-18.22],[814.45,-18.241]],.136,white,.237)
  lettering(g,818.377,-19.864)
  lettering(g,818.377,-24.002)
  reader(g,816.16,-17.619,3.797)
  reader(g,816.16,-17.619,-4.201,true)
  reader(g,816.16,-26.09,4.133)
  fence(g,816.27,-26.25,2.21,-pi/2,1.11)
  fence(g,816.27,-13.593,6.77,pi/2)
  fence(g,816.27,-6.821,1.59,pi/2)
  streetLights(g)
  // Corner guard room with a deep cantilevered eave and an open window.
  const guard=site(k,lowerGrid,g.y(815,-29.93))
  const G=volume(guard,815.816,-30.788,6.12,5.848,-1.31,3.207,'sand','roof')
  guard.post(815.78,-30.67,7.14,7.536,3.196,3.382,milk,concrete,0,true)
  guard.post(815.78,-30.67,7.19,7.57,3.384,3.436,0xaba699)
  for(const e of G){
    e.curtain(1.175,2.941,1,.992,{left:.453,right:e.w-.43,fins:.059,trim:frame,light:0,band:.057})
    e.bar(.41,e.w-.392,1.143,1.231,concrete,.211)
    e.panel(.025,e.w-.027,.193,.405,'terrazza',.047)
    e.panel(.437,e.w-.418,2.434,2.497,frame,.172)
  }
  G[0].door(2.65,1.027,2.54,.258,1,.229,false)
  G[2].sign(.043,.754,2.036,2.364,'东　门','EAST GATE',{bg:'#34396a'},.229)
  for(let i=0;i<3;i++){
    const u=817.72+i*.856,v=-27.338
    g.post(u,v,.41,.41,.17,.264,0x242628)
    column(g,u,v,.18,.264,.841,0xd44133,8,.049)
    for(const z of [.359,.599])column(g,u,v,.213-.223*(z-.264),z,z+.088,milk,8,.186-.223*(z-.264))
  }
  for(const [u,v,r] of [[823.42,-30.32,1.36],[822.47,-39.48,1.53],[822.75,-48.22,1.19],
    [823.14,-11.1,1.24],[831.58,-9.26,1.32],[820.39,-1.32,1.46]]){
    g.patch(u,v,4.165,3.809,'hedge',.274)
    g.post(u,v,3.783,3.641,-.19,.542,0x415832)
    g.patch(u,v,3.761,3.636,'hedge',.589)
    floweringTree(g,u,v,r,v+u)
    flowers(g,u,v,3.12,1.42,.569,9,[0xd78a94,0xe886a9])
  }
  g.path([[825.911,-28.221],[831.612,-28.068],[834.416,-30.441],[834.281,-46.576]],.393,'sand',.256)
  for(let i=0;i<9;i++){
    const a=Math.min(pi*.492,i*.369)
    const u=828.09+5.351*Math.sin(a),v=-31.167+3.42*Math.cos(a)-Math.max(0,i-4)*1.819
    g.base(arc(u,v,.153,.153,0,pi*2,9),.099,.921,0xb8b7b3,0xd9d8d1)
    for(const t of [.71,.813])column(g,u,v,.159,t,t+.027,metal,9)
  }
  // Narrow grove at the foot of the teaching wing. Avoid the channel next
  // to the guard room, where the steps of Li Wen Hall open onto the footway.
  for(let i=0;i<7;i++){
    const u=754.54+7.66*i,v=-6.424+.055*i
    g.patch(u,v,7.314,2.673,'hedge',.231)
    g.tree(u,v,2.43+.13*(i%3),.27+.1*(i%4),3)
    if(i%2===1)g.light(u-2.871,v,3.58)
  }
  for(let i=0;i<10;i++){
    const u=811.41+2.74*Math.cos(.24*i),v=-122.79+7.62*i
    g.tree(u,v,3.97+.31*Math.sin(i),.239+(i%4)*.087)
    if(i%2)g.tree(u+9.46,v+2,3.37,.087*i)
  }
  k.flush('East checkpoint · pedestrian fence, yellow lanes and readers')
}
