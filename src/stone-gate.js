// Measured in the two upper-campus aerials. See tools/measure-upper-gate.py.
// z points outwards, toward the planted island and the signal heads.
import {site,pi,signs,arc,between,smooth} from './site.js'
import {beam,column} from './spatial.js'
import {shell,metal} from './envelope.js'
import {breakPaint} from './road-paint.js'
import {groundcover} from './border.js'

export const gateFrame=[-476.37,-337.58,-2.157]
export const gateLevel=72.84
const grey=0xb9b6b3,stone=0xc3bfbb,rim=0xcecac4,shadow=0x8c8885,steel=0x545763

// Outline sketches in the order in which they appear when approaching
// from the signal island. The side light reveals a shallow incised edge.
function inscription(c){
  const shapes=[
    'M14 16Q36 12 54 19 M18 24L51 22 M19 34Q17 60 9 81 M36 33Q39 54 32 88 M51 34Q58 59 57 89 M31 59L40 59 M72 12Q86 14 87 31L87 91 M63 15Q80 25 78 47L78 82',
    'M22 15Q32 7 40 18L43 34L39 43L30 38L23 33L20 25L22 15M26 27L33 23L39 28 M39 35Q44 56 59 59Q78 61 79 50L78 21Q77 9 70 12L69 38 M62 38L79 38 M36 45L26 50L33 60L44 55L37 45 M32 65L27 72L31 76 M31 66L48 72 M37 69L36 88 M42 69L50 82 M27 76L23 86M32 87L41 88',
    'M22 49Q25 20 47 21L50 12L54 21Q77 22 79 50 M31 41L49 52Q64 44 73 39 M39 32Q50 46 61 32 M50 53Q37 67 36 86 M51 53Q65 66 66 90 M43 25L50 30L58 25',
    'M26 14L36 22L47 12 M18 13L28 24 M42 26L49 21 M34 15L34 55 M25 24L40 29L47 36 M27 30L16 37 M19 37L40 37L45 48L40 53L18 51L17 40 M19 44L41 44 M26 36L26 50 M15 59L39 58L44 64 M19 65L32 63 M42 58L45 86L38 80 M20 74L30 71 M47 44Q57 53 68 45L85 49 M71 25L70 89'
  ]
  c.lineCap='round';c.lineJoin='round'
  for(let i=0;i<4;i++){
    c.save()
    c.translate(11+i*314,0);c.scale(2,2)
    const path=new Path2D(shapes[i])
    for(const [x,y,color,size] of [[1.36,1.18,'#e4ded6',5.4],[-.6,-.68,'#645e5d',5.1],[0,0,'#817978',3.1]]){
      c.save();c.translate(x,y);c.lineWidth=size;c.strokeStyle=color;c.stroke(path);c.restore()
    }
    c.restore()
  }
}
function ashlar(s,x,h,inner){
  const {post,panel,q,k}=s
  const half=inner?.409:.391
  post(x,0,2*half,.971,-.774,h,grey,rim)
  post(x,0,2*half+.084,1.029,-.206,.429,grey,stone)
  post(x,0,2*half-.018,.944,h,h+.043,stone,rim)
  for(let i=0;i<Math.floor((h-.33)/1.247);i++){
    const y=.437+i*1.247
    for(const v of signs){
      panel([x-half,.488*v],[x+half,.488*v],y,y+.016,shadow)
      panel([x+(half+.002)*v,-.485],[x+(half+.002)*v,.485],y,y+.016,shadow)
    }
  }
  // The short beams pass through each shaft, ending in a tall head and
  // tapered granite knee. There is a gap above each beam.
  const base=inner?8.247:5.887
  for(const v of signs){
    const z=v*1.362
    post(x,.922*v,half*1.89,.897,base,base+.583,grey,stone,0,true)
    const V=(dir,a,b)=>q(x+dir*half*.868,v*a,base+b)
    for(const d of signs)k.triangle(V(d,.483,-.369),V(d,.483,0),V(d,1.152,0),grey)
    k.quad(V(-1,.483,-.369),V(1,.483,-.369),V(1,1.152,0),V(-1,1.152,0),0xa29e99)
    post(x,z,half*1.855,.347,base-.046,base+.892,stone,rim,0,true)
    panel([x-half+.034,z+.176*v],[x+half-.034,z+.176*v],base+.052,base+.071,shadow)
    for(const j of signs){
      panel([x+j*(half-.085),v*.488],[x+j*(half-.064),v*.488],.412,h-.039,0xa29e99)
    }
  }
}
export function stonePortal(k){
  const s=site(k,gateFrame,gateLevel)
  k.art.area('Upper Gate · stone lintels and four shafts')
  const stamp=k.art.illustration('Upper Gate · 博文約禮',1160,200,inscription)
  for(const j of signs){
    ashlar(s,4.584*j,10.618,true)
    ashlar(s,9.033*j,8.087,false)
  }
  for(const j of [-1,0,1]){
    const x=j*6.823,w=j?3.803:8.512,lo=5.581,hi=j?6.867:9.365
    s.post(x,0,w,.652,lo,hi,stone,rim,0,true)
    for(const a of j?[lo,hi-.096]:[lo,6.817,8.174,hi-.096]){
      s.post(x,0,w,.756,a,a+.107,0xb2adaa,rim,0,true)
    }
    for(const v of signs){
      const panel=(a,b,l,h,color,d=.336)=>s.panel([x+a,d*v],[x+b,d*v],l,h,color)
      for(const y of j?[5.989,6.514]:[6.018,6.57,8.577,9.086])panel(-w/2,w/2,y,y+.019,0x938e89)
      for(let t=-w/2+1.051;t<w*.5-.178;t+=1.071)panel(t,t+.012,lo,hi,0x9e9a96)
      if(!j){
        const u=v*3.394
        stamp([s.q(-u,v*.368,6.924),s.q(u,v*.368,6.924),s.q(u,v*.368,8.094),s.q(-u,v*.368,8.094)])
      }
    }
  }
  k.flush('Upper Gate · stone shafts and lintels')
}

function island(g){
  const {k}=g
  // The kerb widens locally around a raised, round-ended island. The
  // crossbars are at different distances from the portal in the two lanes.
  const center=-16.188
  const s=site(k,[...g.p(0,center),g.angle],g.y(0,center))
  const P=[...arc(0,-2.837,1.174,1.174,pi,2*pi,14),...arc(0,2.837,1.174,1.174,0,pi,14)]
  s.base(P,-.462,.516,0x8a8681,0xb3b0ab)
  s.fill(P,'granite',.526)
  for(let i=0;i<P.length;i++){
    const a=P[i],b=P[(i+1)%P.length]
    s.kerb(a,b,.113,.339,.544,0xa9a294,0xebe3cb)
    g.stripe([a[0]*1.097,a[1]*1.062+center],[b[0]*1.097,b[1]*1.062+center],.132,0xe6b956,.283)
  }
  // Rounded cap, shallow red roof, dark fascia, louvres and steel mullions.
  const plan=[[-.873,-1.086],[-.873,.526],...arc(0,.526,.873,.747,pi,0,6).slice(1),[.873,-1.086]]
  const body=shell(s,plan,.531,3.123,'zinc',0x999795)
  for(const e of body){
    e.pane(.009,e.w-.009,1.439,3.047,0x828588,.025)
    e.bar(-.021,.021,.577,3.127,metal,.053)
    e.bar(.004,e.w-.007,1.386,1.459,0x6b6868,.052)
    e.panel(0,e.w,.636,1.288,0x89898a,.039)
    e.panel(.006,e.w-.006,1.043,1.215,0x4e4366,.056)
    for(let j=.071;j<e.w;j+=.078)e.panel(j-.009,j+.006,.638,1.049,0x6e6f70,.045)
  }
  const roof=plan.map(([x,z])=>[x*1.097,z*1.09])
  s.base(roof,3.103,3.411,0x484055,0x924735,true)
  for(let i=0;i<roof.length;i++){
    const a=roof[i],b=roof[(i+1)%roof.length]
    s.kerb(a,b,.081,3.413,3.467,0xc7c4bb)
    k.triangle(s.q(...a,3.455),s.q(...b,3.455),s.q(0,0,3.606),i%2?0x954633:0x893e31)
  }
  s.sign([-.68,1.429],[.68,1.429],3.145,3.359,'香港中文大学（深圳）','',{fg:'#f2eff9',bg:'#494058'})
  for(const j of signs){
    const x=j*.806,z=-j*1.937
    s.post(x,z,.51,.49,.486,1.621,0x383941,metal)
    s.post(x,z,.409,.442,1.62,2.128,0x282937)
    s.post(x,z+.226,.334,.064,1.773,1.991,0x454462)
    const post=[x+j*.242,z+center],end=[j*5.011,z+center]
    for(const y of [.682,1.453])beam(k,g.q(...post,y),g.q(...end,y),.054,.068,0x45434c)
    for(let i=0;i<=15;i++){
      const p=between(post,end,i/15)
      g.post(...p,.036,.052,.697,1.434,0x393848)
    }
    const a=-j*.777,b=-j*2.8
    column(s,a,b,.082,.503,2.24,steel,8)
    s.post(a,b,.276,.367,2.089,2.316,0x2f3036)
    s.post(a,b+.184*j,.207,.046,2.124,2.281,0x85818a)
    g.patch(j*3.39,center+z-1.121*j,3.983,.184,0xf6f4e8,.291)
    g.patch(j*3.39,center+z-1.71*j,3.983,.164,0xf6f4e8,.291)
  }
  for(let j=0;j<22;j++){
    const x=(j-10.5)*.476
    g.post(x,-11.51,.457,.326,.231,.322,j%3?0x27252a:0xd69240)
    for(const v of signs)g.patch(x+v*.146,-11.49,.037,.072,0xeac579,.332)
  }
  // The small fence ends at the opening to the pedestrian walk.
  for(const x of [5.102,6.289,8.121])g.post(x,-14.035,.116,.167,.142,1.733,steel)
  for(const y of [.372,1.612])g.post(7.192,-14.035,1.826,.088,y,y+.07,steel)
  g.post(7.183,-14.035,.681,.112,.864,1.456,0x79506b)
  g.sign([6.847,-13.966],[7.524,-13.966],.99,1.39,'上園','UPPER CAMPUS',{fg:'#fff9e6',bg:'#794965'})
}
function approach(g){
  const right=smooth([[4.408,-56],[4.393,-43],[4.455,-31],[4.838,-24.3],[5.271,-20.11],
    [5.242,-12.841],[4.959,-10.315],[4.098,-6.021],[3.819,-3.234],[3.946,-.231],
    [4.667,2.434],[6.483,4.44],[9.712,6.537]],3,false)
  breakPaint(g,0,-19.79,72,14.871,pi*.5)
  // The parcel footway has a short offset at the bend in the drive.
  const walk=[[-7.529,-63.467],[-6.681,-58.617],[-6.524,-53.163],[-6.612,-45.442]]
  g.path(walk,2.546,'sand',.283,false,0xe2d8bf)
  g.path(walk,.253,'guideBrick',.309)
  g.fill([...right,...right.slice().reverse().map(([x,z])=>[-x,z])],'asphalt',.249)
  for(const j of signs){
    const side=right.map(([x,z])=>[x*j,z])
    const outer=side.map(([x,z])=>[j*Math.max(8.198,j*x+.482),z])
    g.fill([...side,...outer.reverse()],'granite',.303,0xece5d8)
    g.path(side.map(([x,z])=>[x-j*.174,z]),.112,0xf1c353,.278)
    for(let i=1;i<side.length;i++)g.kerb(side[i-1],side[i],.143,.109,.327,0x9b9489,0xd9d5c9)
    for(const [a,b] of [[-7.538,-1.19],[-49.143,-22.881]]){
      const d=b-a
      const line=[4.877*j,b-.214],back=[5.718*j,a+1.444]
      g.fill([line,[6.039*j,b-1.035],back,[4.876*j,a+d*.138]],'lawn',.347,0xd8e5b1)
      for(let n=0;n<Math.ceil(d/.763);n++){
        const t=(n+.513)/Math.ceil(d/.763),x=5.351+.105*Math.sin(t*pi)
        groundcover(g,x*j,a+1.197+t*(d-1.941),.798,1.036,.512,11,.279)
      }
    }
  }
  for(const z of [-24.126,-30.193,-36.237,-42.241,-48.264,-54.259])g.patch(.081,z,.105,2.944,0xf4f1dd,.281)
  g.path([[.081,-20.534],[.081,-26.044]],.132,0xf6f3e9,.283)
  // Two inspection covers in the run-out beyond the lintel.
  for(const [u,v,r] of [[2.113,5.662,.543],[-2.264,5.269,.349]]){
    g.fill(arc(u,v,r,r,0,2*pi,19),0x706c6b,.274)
    for(let i=-2;i<=2;i++)g.patch(u+i*r*.285,v,.019,r*1.293,0x484642,.285)
  }
}
export function checkpoint(g){
  g.k.art.area('Upper Gate · central island')
  approach(g)
  island(g)
  g.k.flush('Upper Gate · booth, folding gates and drop kerbs')
}
