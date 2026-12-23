// Field markings use the same calibrated dimensions as the lower campus.
// Each playing surface sits on its terrace, separate from the sloping paths.
import {site,pi,signs,arc,rectCorners} from './site.js'
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {column,beam} from './spatial.js'
import {spray} from './horticulture.js'
import {randomStream} from './random.js'
import {museFrame,asphalt,crossing} from './streetscape.js'

export const driveFrame=[-475,64,.657]
const ochre=0xb94a46, green=0x43967a,blue=0x477fbd,post=0x285446
export function meshFence(s,a,b,h,lo=.06,d=3,c=post,wire=true){
  const {k}=s,L=k.dist(a,b),m=Math.max(1,Math.round(L/d))
  for(let i=0;i<=m;i++){
    const x=a[0]+(b[0]-a[0])*i/m,z=a[1]+(b[1]-a[1])*i/m
    s.post(x,z,.087,.104,lo,lo+h+.045,c)
  }
  if(wire)s.panel(a,b,lo+.103,h+lo,'chain')
  for(const y of [lo+.121,lo+h*.472,lo+h-.011])s.kerb(a,b,.049,y-.046,y+.017,c)
}
function floodlight(s,x,z,a,q,h=8){
  const base=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  base.post(0,0,.15,.16,0,h,metal)
  base.post(0,0,.32,.33,.16,.819,frame)
  base.kerb([0,0],[0,.45],.141,h-.18,h,metal)
  base.post(0,.462,q*.754,.095,h-.19,h,metal)
  for(let i=0;i<q;i++){
    const x=(i-(q-1)*.5)*.707
    const panel=(a,b,c,d)=>base.q(x+a,b,h+d+c)
    base.post(x,.52,.568,.358,h-.11,h+.18,frame)
    s.k.quad(panel(-.27,.593,-.123,-.03),panel(.27,.593,-.123,-.03),panel(.27,.776,.168,0),panel(-.27,.776,.168,0),0xf5edd0)
  }
}
// Length is along u, net along v. Keep a genuine opening beside each net.
function fence(s,w,d,h=4.52,double=false,twoLamps=false,autoLight=true){
  for(const v of signs){
    const z=v*d*.5
    if(!double)meshFence(s,[-w*.5,z],[w*.5,z],h,.224)
    else for(const j of signs)meshFence(s,[(j<0?-w*.5:.83),z],[j<0?-.81:w*.5,z],h,.224)
    meshFence(s,[v*w*.5,-d*.5],[v*w*.5,d*.5],h,.224)
    if(autoLight)for(const u of [-.321,0,.321])floodlight(s,u*w,z+v*.22,v>0?pi:0,twoLamps?2:1,7.92)
    if(double)s.bench(3.45,z-v*.719,v<0?0:pi,false)
  }
}
export function upperSports(k,court){
  k.art.area('Upper playing fields')
  function courtSite(ref,x,z,L,W,h,type,outer,inner,rotation=pi/2,letters=false){
    const [X,Z]=k.point(...ref.slice(0,2),x,z,ref[2])
    const s=site(k,[X,Z,ref[2]+rotation],h)
    const q=court(X,Z,s.angle,h+.26)
    s.post(0,0,L+.59,W+.57,-3.7,.233,0x858887,0xc3b9aa)
    s.post(0,0,L,W,.222,.257,outer)
    if(type==='basketball'){
      s.patch(0,0,Math.min(28.3,L-1.15),Math.min(W-.13,15.16),inner,.267)
      q.basketball(L,W,true)
    }else if(type==='tennis'){
      q.tennis(L,W,false,inner)
      if(letters)for(const j of signs){
        const p=j*15.63
        k.art.sign([[p+j*.54,2.33*j],[p+j*.54,-2.33*j],[p-j*.54,-2.33*j],[p-j*.54,2.33*j]].map(v=>s.q(...v,.293)),'CUHKSZ')
      }
    }else q.football(.928*L,.93*W)
    if(type==='basketball')for(const j of signs){
      q.athlete(j*3.94,j*5.37,j>0?0xb32034:0xe4ebea)
    }
    fence(s,L,W,type==='soccer'?5.13:4.48,true,type==='basketball',!letters)
    return s
  }
  // Public courts next to the service centre, including a net court
  // on the south edge of the footpath behind Muse.
  const dual=courtSite(museFrame,-108.148,-79.767,32.879,16.681,82.1,'basketball',ochre,green)
  dual.path(rectCorners(0,0,18,9),.057,0xe4cb79,.356,true)
  for(const i of signs){
    dual.patch(3*i,0,.057,8.98,0xe4cb79,.352)
    dual.post(0,i*5.29,.123,.134,.24,2.93,0x2777b8)
    dual.post(0,i*5.91,.548,1.354,.243,.674,0x2670a6)
  }
  courtSite(museFrame,-90.936,-65.84,30.834,16.297,82.1,'basketball',ochre,green)
  courtSite(museFrame,-80.456,-15.998,38.78,19.824,82.1,'tennis',0x527353,0x456594,pi/2,true)
  const t=site(k,museFrame)
  // The second pitch stops short of the path across the service
  // centre west entrance. Keep the two rows of floodlights separate.
  t.patch(-99.264,-72.904,41.821,48.889,'granite',.153)
  t.patch(-87.59,-89.511,16.267,17.435,'paving',.194)
  t.patch(-93.88,-41.88,43.46,3.46,'paving',.203)
  const courtLevel=site(k,museFrame,82.1)
  for(const j of [-1,1]){
    for(const X of [-96.525,-90.32]){
      const Z=-89.165+j*5.191
      courtLevel.planter(X,Z,3.573,1.237,.323,false)
      courtLevel.patch(X,Z,3.09,.93,'lawn',.376,0xa5b275)
      courtLevel.tree(X,Z,2.782,.294+.192*j,4)
    }
    const X=j===1?-118.826:-99.711
    for(let i=0;i<47;i++){
      const v=-96.388+i*.715
      t.patch(X,v,.231,.687,'louver',.215,0x989084)
    }
  }
  t.path([[-101.267,-28.432],[-102.53,-34.591],[-101.402,-41.338],[-99.478,-46.776],
    [-99.584,-68.991],[-99.596,-88.204],[-99.691,-106.941]],1.617,'ash',.215)
  t.path([[-82.48,-89.562],[-95.701,-89.583],[-99.447,-89.633]],3.112,'ash',.225)
  t.path([[-99.451,-45.283],[-106.331,-45.28],[-115.13,-55.992],[-118.045,-64.493],
    [-118.575,-90.732],[-118.608,-100.213]],2.348,'paving',.203)
  // A pair of pale curved rain covers along the outside of the net court.
  for(const Z of [-25.484,-7.196]){
    const g=site(k,[...t.p(-89.287,Z),t.angle-pi/2],82.1)
    for(const q of signs){
      g.post(q*1.362,-.444,.095,.081,.111,2.35,0x344b47)
      g.post(q*1.362,.674,.073,.084,.164,2.121,0x344b47)
    }
    g.bench(0,0,0,false)
    for(let j=0;j<7;j++){
      const pair=(d,side,off=0)=>g.q(side*1.734,Math.sin(d)*.997,1.926+.574*Math.cos(d)+off)
      const a=-1.54+.426*j,b=a+.426
      k.quad(pair(a,-1),pair(b,-1),pair(b,1),pair(a,1),0xe2d29d)
      for(const i of signs)beam(k,pair(a,i),pair(b,i),.076,.079,0x48564f)
    }
  }
  for(let j=0;j<4;j++)t.tree(-64.7,3.112-j*6.83,2.461,.54,4)
  t.patch(-69.173,-15.46,2.247,39.71,'paving',.192)
  for(const side of signs)t.path([[-102.718,-16.25],[-93.57,-16.105],[-90.32,-16.026]].map(([u,v])=>[u,v+side*.834]),1.66,'paving',.202)
  t.patch(-93.7,-16.81,3.65,31.86,'ash',.143)
  t.patch(-80.851,-38.299,30.577,3.154,'ash',.151)
  t.path([[-93.64,-31.88],[-94.409,-37.447],[-98.867,-42.933],[-101.37,-45.277]],1.955,'granite',.177)
  for(const j of [-1,1])for(const i of [-2,-1,0,1,2]){
    const u=-80.456+j*10.686,v=-15.998+i*7.192
    if(i===0)continue
    floodlight(t,u,v,j<0?-pi/2:pi/2,1,7.38)
  }
  t.path([[-118.027,-95.311],[-118.211,-71.814],[-117.229,-64.042]],1.437,'ash',.213)
  for(let i=0;i<14;i++){
    const x=-119.681,v=-94.91+i*2.217
    t.planter(x,v,1.074,2.21,.432)
    for(let j=0;j<5;j++)spray(t,x+.279,v+.372*j-.752,.828,.671,.74,0x618334,j*1.597,.39)
  }
  k.flush('Public basketball courts and Muse tennis')
  // A tennis court and a basketball court above the Diligentia service lane.
  courtSite(museFrame,117.15,-109.84,36.19,18.24,83.15,'tennis',0xc35a53,0x63a188)
  courtSite(museFrame,136.28,-109.84,36.19,18.84,83.15,'basketball',0xc75651,0x51a07f)
  t.patch(127.17,-110.03,43.8,44.83,'ash',.122)
  for(const i of [-1,0,1,2,3,4]){
    t.tree(104.51,-119.12+i*6.51,3.12,.31+i*.081)
    t.tree(150.51,-119.12+i*6.51,2.76,.66-i*.067)
  }
  const w=site(k,[-668.32,-265.43,-.012])
  w.patch(0,0,44.72,41.79,'ash',.158)
  for(const j of signs){
    courtSite([-668.32,-265.43,-.012],j*9.14,0,34.91,17.86,92.1,'tennis',0xc04847,0x218276)
    for(let i=-2;i<=2;i++)w.tree(j*21.1,i*7.46,2.77+(i+2)*.21,.5+i*.09)
  }
  w.path([[0,-16.9],[0,-25.33],[26.9,-25.33],[33,-32]],3.46,'granite',.147)
  w.path([[-19,-5],[-27.22,-9],[-36.2,-14.65]],2.24,'ash',.16)
  k.flush('North slopes · two terraces of fenced courts')
  // At University Drive the three blue courts form a T against the hill.
  for(const x of [-16.49,2.56])courtSite(driveFrame,x,9.55,37.15,18.74,77.15,'tennis',0x5d91bf,blue)
  courtSite(driveFrame,-6.82,-20.11,38.61,18.53,77.15,'tennis',0x5d91bf,blue,0)
  courtSite(driveFrame,22.31,9.53,37.47,18.93,77.15,'soccer',0x639251,0x73a653)
  const g=site(k,driveFrame)
  g.patch(1,.5,66.75,65.33,'ash',.117)
  g.path([[-41.24,-10.3],[-30.64,-10.3],[-28.46,-10.05],[24.7,-10.05],[30.83,-11.22]],2.04,'paving',.202)
  for(let i=-2;i<=2;i++)g.tree(-29.84,i*12.49,2.33+.11*i,.59)
  for(const x of [-22,-14,-6,3,11,19,30])g.tree(x,32.34,2.91,.57,3)
  k.flush('University Drive · tennis and five-a-side')
  rotary(k,g)
  tallPine(k)
}

// The pale, unusually tall pine silhouette behind the small football
// pitch is a useful sightline in VR 181. Reproduce the tapered grey stem
// and the tiered, silvery crown without inferring the equipment inside.
function tallPine(k){
  const rand=randomStream(181179)
  const x=-430.67,z=41.016
  const s=site(k,[x,z,.31],k.at(x,z))
  s.base(arc(0,0,1.111,1.111,0,pi*2,10),-.83,.543,0x706c69,concrete)
  column(s,0,0,.707,.27,35.26,0x55595c,10,.302)
  for(let i=0;i<10;i++){
    const r=.741-.041*i
    column(s,0,0,r,1.04+3.6*i,1.181+3.6*i,0x555954,10,r)
  }
  for(let j=0;j<96;j++){
    const phi=j*2.397,h=18.834+.167*j,u=Math.cos(phi),v=Math.sin(phi)
    const r=(.707+rand()*.32)*(5.628-3.977*j/96)
    const a=s.q(.316*u,.316*v,h),b=s.q(r*u,r*v,h+.65+rand()*.33)
    beam(k,a,b,.17,.135,0x6f7870,.062,.041)
    for(let i=0;i<7;i++){
      const dx=r*(.42+rand()*.524),d=(rand()-.5)*1.192
      const c=[0x799088,0x95aba5,0x657373,0xa7b3ad][(j+3*i)%4]
      const w=1.69-.057*i
      spray(s,dx*u+d*v,dx*v-d*u,h+dx*.215+.055*i,w,w*.794,c,phi+i*1.41,rand()*1.349)
    }
  }
  k.flush('University Drive · silver crown above the playing fields')
}
function rotary(k,g){
  const x=-12.53,z=57.44
  const s=site(k,[...g.p(x,z),g.angle],77.15)
  // The two-tone hedge is clipped in rings around the planted island.
  s.path(arc(0,0,15.37,15.35,0,pi*2,64),11.14,'asphalt',.224,true)
  s.path(arc(0,0,10.36,10.36,0,pi*2,64),.143,0xf5bd5b,.257,true)
  for(const [r,h,c,tint] of [[10.07,.412,0xb5afa6,null],[9.69,.451,0x809a46,0xe6e39d],
    [6.83,.945,0x65343e,0xc77487],[5.04,.96,0x749a33,0xe3fa99],[2.89,.967,0x503143,0xd16b84]]){
    const P=arc(0,0,r,r,0,2*pi,52)
    s.base(P,h<.6?-1.22:.41,h,c)
    if(tint)s.fill(P,'hedge',h+.016,tint)
  }
  for(let j=0;j<14;j++){
    const phi=j*pi/7
    const x=8.18*Math.sin(phi),z=8.18*Math.cos(phi)
    s.base(arc(x,z,.73,.773,0,2*pi,10),.348,1.14,j%2?0x536b2b:0x729248)
  }
  for(const [u,v,a] of [[-20,51.82,.694],[-20.22,62.8,2.58],[-11.21,66.65,1.52]]){
    const f=site(k,[...g.p(u,v),g.angle+a-pi/2],77.15)
    f.post(0,0,.08,.106,.39,2.43,metal)
    const P=(i,r,d)=>f.q(r*Math.cos(i),d,2.39+r*Math.sin(i))
    for(let j=0;j<20;j++){
      const i=j*pi/10,l=(j+1)*pi/10
      k.quad(P(i,.47,0),P(l,.47,0),P(l,.432,.025),P(i,.432,.025),milk)
      k.triangle(P(i,.438,.025),P(l,.438,.025),P(i,0,.024),0x236bae)
    }
    f.sign([-.369,.056],[.369,.056],2.03,2.71,'↻','',{fg:'#fffff8'})
  }
  for(const [u,v,a] of [[-36.71,34.38,1.17],[-31.26,67.29,2.569],[-3.11,86.45,.91]])crossing(g,u,v,10.22,3.03,a)
  g.path([[-32.08,28.74],[-33.47,13.6],[-33.97,-17.08],[-23.31,-65.25]],2.47,'redPavers',.185)
  g.path([[-46.42,13.98],[-43.86,29.36],[-39.8,41.58],[-34.63,56.98],[-36.73,61.451],[-64.47,80.24]],3.41,'redPavers',.183)
  g.path([[-32.1,32.4],[-26.43,35.46],[-20,36.21],[-10,36.29],[-2.7,38.2],[4,43.76],[8.96,51.53],[9.32,58.84],[7.06,68.34],[2.38,76.45],[4.14,82.76],[22,96.19]],2.56,'paving',.187)
  g.path([[-26.15,77.01],[-20.69,79.83],[-3.75,98.61],[11.28,112.19]],3.07,'redPavers',.179)
  for(const [u,v] of [[-40,38],[8.13,78.64],[12.72,64.32],[11.35,47.31],[-15.56,84.6],[-43.71,-12.7]])g.light(u,v,7.49)
  k.flush('University Drive · entry island and greenway')
}
