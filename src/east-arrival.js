// The vehicle checkpoint is level with the street, four metres below the
// central walk. Details follow the public panoramas at the two entrances.
import {site,lowerGrid,pi,signs} from './site.js'
import {volume,milk,concrete,metal,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {gateMarks,gateFrontage} from './east-road.js'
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
  a.post(x,z,.49,.415,.341,1.53,0x30303a)
  a.post(x,z,.547,.462,1.46,1.57,0x55545a)
  a.post(x+.251,z,.051,.336,.891,.992,0x405975)
  for(const d of signs){
    const u=x+d*.844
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
  const n=Math.ceil(Math.abs(span)/.416)
  a.post(x,z+span/2,.128,Math.abs(span),1.398,1.539,0x626970)
  a.post(x,z+span/2,.057,Math.abs(span),.362,.411,frame)
  for(let i=0;i<=n;i++){
    const v=z+span*i/n
    a.post(x,v,.054,.041,.38,1.431,0x433938)
    if(i%3===0)a.post(x+.067,v,.022,.483,1.402,1.534,0x325781)
  }
}

function lettering(g,u,v){
  for(const j of signs){
    g.patch(u,v+j*1.437,1.514,.053,amber,.244)
    g.patch(u+j*.753,v,.052,2.921,amber,.244)
  }
  g.k.art.sign([g.q(u+.638,v+1.378,.246),g.q(u+.638,v-1.378,.246),
    g.q(u-.638,v-1.378,.246),g.q(u-.638,v+1.378,.246)],'识 别 区','',{fg:'#f4c961',font:'700'})
}
function streetLights(g){
  for(const [x,z,d] of [[816.193,-10.227,-1],[799.53,-27.83,1],[777.72,-12.31,-1],[742.01,-27.91,1]]){
    const drop=x>810?2.227:0,s=site(g.k,lowerGrid,g.y(x,z))
    column(s,x,z,.106,-.217,7.18-drop,0x656566,9,.078)
    const p=[[0,7.166],[.04,7.509],[.281,7.841],[.697,7.998],[1.411,8.083]]
    for(let i=1;i<p.length;i++){
      const q=([v,h])=>s.q(x,z+d*v,h-drop)
      beam(g.k,q(p[i-1]),q(p[i]),.097,.088,0x656566)
    }
    s.post(x,z+d*1.571,.307,1.006,8.02-drop,8.179-drop,frame)
    s.post(x,z+d*1.713,.267,.627,7.996-drop,8.028-drop,0xf8f3dc)
  }
}

export function checkpoint(g){
  const {k}=g
  g.stripe([747,-20.67],[838.17,-20.07],13.36,'asphalt',.159)
  // Closed joints along the service drive, extending past the return lane.
  for(const j of signs){
    const z=-20.06+j*6.555
    const a=[747.11,z-.611],b=[803.64,z-.202],c=[815.008,z-.11],d=[831.874,z]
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
  gateMarks(g)
  lettering(g,819.242,-20.156)
  lettering(g,819.218,-24.029)
  reader(g,816.16,-17.619,4.727)
  reader(g,816.16,-17.619,-4.201,true)
  reader(g,816.16,-25.938,4.104)
  fence(g,816.27,-26.25,2.21,-pi/2,1.11)
  fence(g,816.27,-12.901,6.08,pi/2)
  fence(g,816.27,-6.821,1.59,pi/2)
  streetLights(g)
  // Corner guard room with a deep cantilevered eave and an open window.
  const guard=site(k,lowerGrid,g.y(815,-29.93))
  const G=volume(guard,817.364,-30.761,3.729,5.789,-1.31,3.961,'porcelain','roof')
  guard.post(817.463,-30.689,5.094,7.236,3.619,3.982,milk,concrete,0,true)
  guard.post(817.463,-30.689,5.102,7.245,3.978,4.018,0xaba699)
  for(const e of G){
    e.pane(.501,e.w-.472,1.379,3.45,0x555863,.059,3)
    for(let i=0;i<=3;i++){
      const x=.501+(e.w-.973)*i/3
      e.bar(x-.037,x+.037,1.368,3.472,frame,.134)
    }
    e.bar(.41,e.w-.392,1.318,1.389,concrete,.211)
    e.panel(.025,e.w-.027,.193,.405,'terrazza',.047)
    e.panel(.437,e.w-.418,2.791,2.854,frame,.172)
  }
  G[0].door(2.65,1.027,2.54,.258,1,.229,false)
  G[2].sign(.033,.449,2.063,2.324,'东　门','EAST GATE',{bg:'#34396a'},.089)
  for(let i=0;i<2;i++){
    const u=819.544+i*.631,v=-27.092
    g.post(u,v,.41,.41,.17,.264,0x242628)
    column(g,u,v,.18,.264,.841,0xd44133,8,.049)
    for(const z of [.359,.599])column(g,u,v,.213-.223*(z-.264),z,z+.088,milk,8,.186-.223*(z-.264))
  }
  gateFrontage(g)
  g.tree(798.618,-8.641,2.664,.281,3)
  // Narrow grove at the foot of the teaching wing. Avoid the channel next
  // to the guard room, where the steps of Li Wen Hall open onto the footway.
  for(let i=0;i<4;i++){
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
