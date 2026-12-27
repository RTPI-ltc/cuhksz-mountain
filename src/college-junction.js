// Four-way junction at College Bus Station. The circle is road paint on
// a flat crossing. The raised planted roundabout is farther up the hill.
// The three zebras and tangent points share a grid with 183D and 181D.
import {breakPaint} from './road-paint.js'
import {site,arc,pi,smooth,signs} from './site.js'
import {beam,column} from './spatial.js'
import {groundcover} from './border.js'
import {edge,frame,metal,milk} from './envelope.js'

export const circle=[72.648,12.895],radius=2.711
const paint=0xf7f4eb,yellow=0xf5d382
const corners=[
  // Clockwise, starting at the Diligentia bus shelter.
  [[53.32,13.094],[57.86,13.061],[60.026,12.806],[63.294,11.495],[65.322,10.102],
    [67.221,8.015],[68.581,5.924],[69.136,3.933],[69.299,2.357],[69.306,-1.781],[68.238,-7.13]],
  [[75.767,-7.02],[75.226,-2.41],[75.085,.319],[75.365,1.389],[76.526,2.149],
    [77.749,3.406],[79.412,4.342],[81.648,5.591],[83.462,6.86],[84.723,7.369],[86.569,6.91],[91.91,4.136]],
  [[91.882,12.39],[86.794,13.445],[83.664,14.104],[81.757,14.681],[79.68,15.693],
    [78.102,17.089],[77.091,18.795],[75.834,21.495],[75.499,23.717],[75.525,26.621],[77.186,32.967]],
  [[68.318,32.958],[68.329,28.183],[67.854,26.578],[67.126,24.962],[65.84,23.445],[64.47,22.368],
    [62.606,21.216],[60.053,20.056],[57.525,19.668],[55.105,19.784],[53.333,20.095]]
]

function kerbs(s){
  const edges=corners.map(c=>smooth(c,4,false))
  breakPaint(s,72.59,12.799,37.916,25.466)
  breakPaint(s,72.671,13.22,12.421,40.16)
  s.fill(edges.flat(),'asphalt',.234,0xf4f2ed)
  const aprons=[
    [[56.331,-7.167],[56.319,9.301],[53.302,9.301]],
    [[91.892,-4.421],[82.141,-3.691],[79.684,-7.089]],
    [[91.839,32.967],[91.879,14.214]],
    [[53.329,27.873],[57.546,27.895],[57.708,32.917]]
  ]
  for(const [i,p] of edges.entries()){
    s.fill([...p,...aprons[i]],i===0?'buff':i===1?'sand':i===2?'paving':'honey',.284,0xf2eeea)
    s.path(p,.188,'granite',.308,false,0xc5bab4)
    const offset=p.map(([u,v],j)=>{
      const a=p[Math.max(j-1,0)],b=p[Math.min(j+1,p.length-1)]
      const d=.227/Math.hypot(b[0]-a[0],b[1]-a[1])
      return [u+(a[1]-b[1])*d,v+(b[0]-a[0])*d]
    })
    s.path(offset,.098,yellow,.261)
    for(let j=1;j<p.length;j++)s.panel(p[j-1],p[j],.174,.308,0x827b76)
  }
  // Continuation of the path and the band visible behind the lamp.
  for(const delta of [0,3.362])s.stripe([54.176,8.695-delta],[65.864-delta,9.161-delta],.381,'granite',.305)
  s.stripe([77.157,2.179],[85.812,.423],.414,'granite',.305)
  s.stripe([54.358,24.909],[66.841,25.306],.286,'granite',.303)
  s.fill([[80.413,23.279],[83.289,18.227],[88.39,16.286],[88.109,25.13]],'lawn',.315)
  s.fill([[76.934,-6.939],[77.08,1.079],[79.88,2.505],[91.039,.26],[91.358,-3.287]],'lawn',.312)
}

export const nearBars=[63.415,19.821,.948],farBars=[69.604,6.877,.889]
const accessCover=[70.638,18.113]
function markings(g){
  const k=g.k
  const s=site(k,[...g.p(...circle),g.angle+1.082],g.y(...circle))
  s.path(arc(0,0,radius,radius,0,2*pi,58),.106,paint,.267,true)
  for(let j=-2;j<=2;j++){
    const d=.964*j,w=Math.sqrt(radius*radius-d*d)
    s.patch(0,d,2*w,.091,paint,.264)
  }
  // End the short bars at the radius instead of overprinting the kerb.
  for(let i=0;i<14;i++){
    const u=nearBars[0]+nearBars[2]*i,b=nearBars[1]-.008*i
    const t=[20.98,21.611,22.432,23.359,23.761,23.824,23.782,23.778,23.763,23.731,
      23.71,23.681,23.109,21.06][i]
    g.stripe([u,b],[u+.134,t],.381,paint,.265)
  }
  for(let i=0;i<15;i++){
    const u=farBars[0]+i*farBars[2],v=farBars[1]+(i-7)**2*.005
    const t=[3.755,3.637,3.581,3.558,3.509,3.454,3.48,3.519,3.617,3.628,3.678,
      3.946,4.478,5.268,5.814][i]
    g.stripe([u,t],[u-.041,v],.374,paint,.267)
  }
  for(let j=0;j<8;j++){
    const u=78.334+.167*j,v=7.255+j*.864
    g.stripe([u,v],[u+3.427,v+.041],.394,paint,.266)
  }
  g.patch(73.862,26.267,3.115,.222,paint,.263)
  g.patch(72.307,24.973,.104,2.03,paint,.263)
  g.patch(72.424,1.472,.097,3.207,paint,.263)
  g.patch(72.389,-3.96,.098,3.691,paint,.263)
  g.patch(58.14,16.311,2.046,.121,paint,.263)
  g.stripe([85.921,10.159],[88.571,9.459],.11,paint,.261)
  // Low striped humps along the two approaches, matched on 181D.
  for(let j=0;j<19;j++){
    const h=j%2?0xeb9951:0x444145
    g.patch(57.911,13.323+j*.336,.251,.331,h,.281)
    g.patch(68.619+j*.339,34.398,.337,.244,h,.282)
  }
  const covers=[[...accessCover,.391,0xe1decf],[68.214,19.281,.309,0xe4b048],[70.394,23.896,.317,0xe4b048]]
  for(const [u,v,r,color] of covers){
    g.fill(arc(u,v,r,r),color,.275)
    const d=r-.047
    g.fill(arc(u,v,d,d),0x474548,.282)
    g.path(arc(u,v,d*.74,d*.74),.014,metal,.294,true)
    for(let j=-3;j<=3;j++){
      const x=d*j*.237
      g.patch(u,v+x,1.775*Math.sqrt(d*d-x*x),.021,0x282831,.298)
    }
  }
}

function crossingSign(f,u,v,a){
  const s=site(f.k,[...f.p(u,v),f.angle+a],f.y(u,v))
  column(s,0,0,.047,.183,3.079,0x9da0a1,8)
  s.post(0,0,.622,.107,2.572,3.204,milk)
  const {k,q}=s
  for(const t of signs){
    s.panel([-.3,t*.067],[.3,t*.067],2.581,3.192,0x192e63)
    k.triangle(q(-.282,t*.071,2.642),q(.282,t*.071,2.642),q(0,t*.071,3.124),milk)
    for(const j of [-2,-1,0,1,2])s.post(j*.078,t*.074,.051,.007,2.661,2.706,frame)
    s.post(.018,t*.079,.058,.013,2.95,3.009,frame)
    for(const [x,y,X,Y] of [[-.056,2.816,.008,2.933],[-.056,2.816,-.126,2.716],
      [-.056,2.816,.063,2.719],[-.079,2.852,-.017,2.908],[-.012,2.916,.096,2.842]])
      beam(k,q(x,t*.081,y),q(X,t*.081,Y),.029,.019,frame)
  }
}
function guide(g){
  // The three yellow arrows are legible as directions. Render short
  // destination lines where the panorama cannot resolve the type.
  const x=77.687,z=28.728
  const d=site(g.k,[...g.p(x,z),g.angle+pi],g.y(x,z))
  d.post(0,0,.124,.087,.228,3.775,metal)
  d.post(0,0,.176,.142,3.531,3.806,0x501941)
  const f=edge(d,[-1.722,.085],[1.722,.085])
  for(const [i,t] of [[0,-1],[0,1],[1,1]]){
    const b=2.918-i*.406
    d.post(t*.766,.035,1.433,.069,b,b+.348,0xe0c44c)
    for(const a of signs)beam(g.k,d.q(1.394*t,.079,b+.178),d.q(1.284*t,.079,b+.183+a*.087),.023,.017,frame)
    for(let j=0;j<2;j++)f.panel(1.274+t*.654,2.086+t*.654-j*.246,b+.117+j*.103,b+.141+j*.103,frame,.006)
  }
  const map=site(g.k,[...g.p(85.678,16.991),g.angle+pi/2],g.y(85.678,16.991))
  for(const t of signs)map.post(t*1.212,0,.081,.078,.113,3.203,0x5e4b4b)
  map.post(0,0,2.354,.132,1.137,3.114,0x6d5359)
  map.post(0,.059,2.117,.059,1.299,2.757,0xb9ccc5)
  map.sign([-1.088,.083],[1.079,.083],2.819,3.023,'校园导览','CAMPUS MAP',{fg:'#f3ede5'})
  for(let i=0;i<8;i++){
    const x=-.803+i*.229
    map.post(x,.09,.133,.023,1.55+.203*(i%2),1.93+.23*(i%3),i%2?0xe1d2b3:0x759f83)
  }
  map.post(0,.114,1.931,.017,2.087,2.165,milk)
  groundcover(g,85.923,18.386,1.42,1.732,.451,9,.299)
  crossingSign(g,64.852,23.916,-1.1)
}
export function collegeJunction(g,arrow,lamp){
  kerbs(g)
  markings(g)
  for(const [x,z,a,side] of [[55.729,17.851,0,-1],[55.73,14.862,pi,0],
    [70.964,.546,-pi/2,1],[73.831,29.064,-pi/2,-1]])arrow(g,x,z,a,side)
  lamp(g,68.098,3.045,.046)
  lamp(g,76.399,28.761,pi)
  lamp(g,84.659,14.226,-pi/2)
  guide(g)
  g.k.flush('College Bus Station · three zebras, painted circle and direction signs')
}
