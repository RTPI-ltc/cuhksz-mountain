// Public courts as seen from VR 69984547 and 69984548. Both look
// towards the same service block. The north end of court 2 meets the
// east gate of court 1. The hedge and the upper road are above court 1.
import {site,pi,signs,rectCorners} from './site.js'
import {beam,column} from './spatial.js'
import {groundcover} from './border.js'
import {museFrame} from './muse-grid.js'

const green=0x44926b,red=0xc55951,steel=0xbfc4c8,paint=0x285142,black=0x353a3e
const a=-108.648,b=-84.582,c=-91.016,d=-69.135
const widths=[8.186,8.113]

export function courtLight(s,x,z,dir,h=8,yaw=0){
  const y=s.y(x,z),a=(dir<0?pi:0)+yaw
  const pole=site(s.k,[...s.p(x,z),s.angle+a],y+h-8)
  column(pole,0,0,.096,8.07-h,7.987,steel,9,.063)
  pole.post(0,0,.329,.291,8.182-h,8.349-h,0x717578)
  pole.post(0,0,1.996,.113,7.913,8.029,black)
  for(const j of [-1,0,1]){
    const t=site(pole.k,[...pole.p(.747*j,0),pole.angle-.247*j],y+h-8)
    t.post(0,0,.069,.068,7.943,8.423,steel)
    const p=(u,z,y)=>t.q(u,z,8.244-.147*Math.abs(j)+y)
    for(const side of signs){
      beam(t.k,p(side*.281,.207,-.231),p(side*.281,.499,.234),.051,.167,black)
      beam(t.k,p(.297*side,0,.05),p(.297*side,.364,.05),.046,.041,black)
    }
    const cover=(z,h)=>t.k.quad(p(-.29,.191+z,-.236+h),p(.29,.191+z,-.236+h),
      p(.29,.502+z,.247+h),p(-.29,.502+z,.247+h),z?0xb4b7a6:0x333739)
    cover(0,0);cover(.022,0)
    for(const y of [-.214,.23])t.post(0,y>0?.479:.19,.623,.132,
      8.197-.147*Math.abs(j)+y,8.26-.147*Math.abs(j)+y,black)
  }
}

function bench(s,x,v,white=false){
  const color=white?0xdeddda:0x336657
  for(const i of signs)s.post(x+i*.818,v,.076,.341,.241,.653,color)
  for(const i of signs)s.post(x,v+i*.098,2.297,.166,.627,.703,color)
}
function gate(s,left,right,v,dir,side){
  const x=side<0?left:right
  const end=[x+side*.398,v-dir*1.085]
  const f=site(s.k,[...s.p(x,v),s.angle+Math.atan2(end[1]-v,end[0]-x)],87.011)
  for(const u of [0,1.147])f.post(u,0,.059,.06,.303,2.636,paint)
  for(const y of [.356,1.463,2.616])f.post(.574,0,1.15,.058,y-.035,y+.022,paint)
  f.panel([0,0],[1.148,0],.375,2.609,'chain')
  f.post(1.053,0,.27,.166,1.272,1.343,0x818783)
  for(const u of [left,right])s.post(u,v,.097,.112,.237,2.746,paint)
}
function volleyball(s){
  const y=.352,gold=0xd9b567,blue=0x225087
  s.path(rectCorners(0,0,18,9),.041,gold,y,true)
  for(const i of signs){
    s.patch(3*i,0,.047,8.98,gold,y)
    const z=i*4.734
    column(s,0,z,.059,.268,2.883,blue,9)
    s.post(0,z+i*.804,.091,1.688,.279,.373,blue)
    s.post(0,z+i*1.276,.413,.809,.338,.649,0x3174ac,0x4c9cdb)
    s.post(0,z+i*1.71,.399,.03,.311,.636,blue)
    for(const x of signs){
      s.post(.251*x,z+i*1.385,.088,.134,.25,.366,black)
      beam(s.k,s.q(0,z,.78),s.q(.119*x,z+i*.54,.31),.041,.05,blue)
    }
    for(const h of [1.67,2.718])s.post(0,z,.162,.097,h,h+.07,0x777771)
  }
  const A=4.607
  s.panel([0,-A],[0,A],1.674,2.691,'racquetNet')
  s.post(0,0,.023,9.417,2.659,2.711,0xdad8cf)
  s.post(0,0,.019,9.47,1.663,1.694,0x515952)
}
function courtAt(k,court,meshFence,i,x,z,h){
  const half=widths[i],q=site(k,museFrame,87.011)
  const r=[...q.p(x,z),q.angle+pi/2],s=site(k,r,87.011)
  const ball=court(r[0],r[1],r[2],87.271)
  s.post(0,0,2*h+.19,2*half+.182,-1.35,.244,0x838583)
  s.patch(0,0,h*2,half*2,'acrylicCourt',.257,red)
  s.patch(0,0,28.03,15.04,'acrylicCourt',.267,green)
  ball.basketball(h*2,half*2,true,0xc75346,true)
  for(const dir of signs){
    const v=dir*half
    const left=i===0?1.312:-2.868,right=left+2.178
    meshFence(s,[-h,v],[left,v],3.904,.244,2.691,paint)
    meshFence(s,[right,v],[h,v],3.904,.244,2.691,paint)
    s.panel([left,v],[right,v],2.705,4.131,'chain')
    gate(s,left,right,v,dir,i===1?-1:1)
    for(const y of [2.697,4.126])s.post((left+right)*.5,v,right-left,.066,y,y+.057,paint)
    meshFence(s,[dir*h,-half],[dir*h,half],3.941,.254,2.736,paint)
    for(const u of i?[ -6.222,.637,7.46 ]:[-8.018,-.418,8.061])courtLight(s,u,v+.128*dir,-dir)
    // Drain grilles behind the long lines and backless benches beside the gates.
    for(let n=0;n<33;n++)s.patch(-h+(n+.5)*(2*h/33),v+dir*.262,2*h/33-.022,.195,'louver',.265,0x82807a)
    bench(s,i?-4.259:-5.119,v-dir*.346,i===1&&dir<0)
    if(!i)bench(s,5.355,v-dir*.303)
  }
  if(!i)volleyball(s)
  return s
}

export function publicCourts(k,court,meshFence){
  const g=site(k,museFrame),s=site(k,museFrame,87.011)
  const one=courtAt(k,court,meshFence,0,a,b,15.298)
  const two=courtAt(k,court,meshFence,1,c,d,15.306)
  // The two pavements form a step in plan. The hillside lawn comes
  // round the south end of the upper pitch (181l, 266f).
  s.patch(-99.292,-84.162,39.657,32.612,'granite',.171)
  s.patch(-89.557,-61.043,19.991,15.026,'granite',.171)
  g.fill([[-116.718,-68.251],[-100.499,-68.273],[-100.346,-52.044],
    [-103.342,-46.781],[-113.733,-51.628],[-116.811,-64.282]],'lawn',.185,0xb6c593)
  g.path([[-118.105,-68.358],[-100.15,-68.337],[-99.749,-64.584]],1.462,'ash',.228)
  for(let j=0;j<8;j++){
    const z=-95.618+j*4.298
    groundcover(g,-120.812,z,1.423,4.266,.689,7,.073)
    groundcover(g,-125.686,z,6.224,4.278,.478,4,.109)
  }
  for(const [x,z,r] of [[-113.631,-62.917,2.377],[-104.336,-59.907,2.714],[-107.448,-52.607,2.051]]){
    g.tree(x,z,r,.436,4,.085)
    groundcover(g,x,z,3.241,2.819,.493,9,.119)
  }
  s.patch(-90.064,-92.87,18.309,14.79,'paving',.193)
  s.path([[-79.661,-89.302],[-97.772,-89.302],[-99.711,-87.319],[-99.708,-82.642]],2.447,'ash',.207)
  for(const u of [-97.251,-92.357,-87.231]){
    for(const z of [-97.594,-92.277]){
      s.planter(u,z,3.23,1.528,.279,false)
      s.patch(u,z,2.927,1.202,'lawn',.299,0xbac08b)
      s.tree(u,z,z<-95?1.968:1.682,.134+(u+99)*.029,4)
      for(const j of signs)bench(s,u,z+j*.881)
    }
  }
  // Open strip between fences and the approach from the south.
  s.patch(-99.795,-70.568,1.355,34.969,'ash',.224)
  g.path([[-101.267,-28.432],[-102.53,-34.591],[-101.402,-41.338],
    [-99.481,-46.776],[-99.785,-54.192]],1.617,'ash',.215)
  g.path([[-99.451,-45.283],[-106.331,-45.28],[-115.13,-55.992],[-118.045,-64.493],
    [-118.575,-90.732],[-118.608,-100.213]],2.348,'paving',.203)
  g.path([[-83.01,-54.964],[-82.316,-66.966],[-82.095,-81.883],[-82.106,-90.681]],1.416,'ash',.218)
  g.patch(-93.88,-41.88,43.46,3.46,'paving',.203)
  const point=(u,v)=>s.q(u,v,.267)
  const lawn=(u,v)=>g.q(u,v,.194)
  k.passage('Public courts · crest approach',lawn(-36.808,-15.469),lawn(-49.944,-15.996))
  k.passage('Public courts · around the covered seats',s.q(-93.247,-24.89,.242),point(-93.247,-41.144),
    point(-100.912,-41.214),point(-100.926,-50.258),point(-100.813,-54.682),
    point(-99.836,-60.688),point(-99.788,d-1.461))
  k.passage('Public courts · benches to court 1',point(-81.987,-89.28),point(-97.873,-89.28),point(-99.788,-87.219),
    point(-99.788,b+2.298),one.q(2.298,-7.499,.267),one.q(2.298,0,.267))
  k.passage('Public courts · service centre to court 2',point(-82.051,-89.272),point(-82.063,d-1.535),
    two.q(-1.535,-7.53,.267),two.q(-1.535,0,.267),two.q(0,0,.267))
  k.passage('Public courts · between pitches',point(-99.788,b+2.298),point(-99.788,d-1.461),
    two.q(-1.461,7.258,.267),two.q(-1.461,0,.267))
}
