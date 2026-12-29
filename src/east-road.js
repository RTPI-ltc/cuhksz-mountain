// VR 69983774. The short pedestrian crossing, cycleway, southbound
// lanes and planted median are separate bands in the view facing out.
import {breakPaint} from './road-paint.js'
import {site,lowerGrid,signs,pi} from './site.js'
import {column,beam} from './spatial.js'
import {floweringTree,sapling} from './horticulture.js'

const milk=0xe8e7df,yellow=0xe3b758,silver=0x98969a,ink=0x474449
const curb=0xc6c4c3
function arrow(s){
  // The through and left heads belong to a single arrow. Keep the
  // small notch at the side of the shaft visible at pedestrian height.
  const line=[[826.653,-20.531],[826.648,-20.364],[826.178,-20.39],
    [825.94,-19.992],[826.262,-19.952],[825.694,-19.769],
    [824.917,-19.972],[825.357,-19.981],[825.618,-20.368],
    [824.731,-20.36],[824.741,-20.202],[823.339,-20.412],
    [824.72,-20.713],[824.725,-20.561]]
  s.fill(line,milk,.262)
  s.patch(826.634,-16.138,5.699,.156,milk,.258)
  s.path([[827.209,-16.128],[827.838,-16.818],[828.395,-16.825]],.153,milk,.255)
  s.fill([[827.821,-16.574],[828.561,-16.862],[827.821,-17.047]],milk,.259)
  s.fill([[822.685,-16.116],[824.371,-15.843],[824.371,-16.389]],milk,.26)
  s.patch(824.37,-24.879,3.597,.151,milk,.261)
  s.fill([[826.57,-24.876],[825.208,-24.622],[825.208,-25.199]],milk,.262)
  s.path([[828.713,-18.478],[826.591,-18.256],[820.769,-17.969],[819.066,-17.255],[814.641,-17.228]],.13,milk,.253)
  s.path([[820.759,-17.979],[819.174,-18.363],[814.48,-18.175]],.127,milk,.249)
  for(const [x,X,z,Z] of [[815.217,818.489,-22.133,-22.108],[821.751,824.689,-22.093,-22.052],
    [826.31,827.641,-22.144,-22.203],[829.427,831.549,-22.156,-22.113]])s.stripe([x,z],[X,Z],.16,yellow,.257)
  // The stripes north of the short stop bar turn into the southern
  // pavement. Seen obliquely at left in 69983774.
  for(let i=0;i<4;i++){
    const x=829.684+.789*i
    s.stripe([x,-18.366],[x+.124*i,-15.432+.074*i],.227,milk,.267)
  }
  s.stripe([828.62,-15.403],[833.431,-15.046],.143,milk,.27)
  s.stripe([828.712,-18.478],[834.762,-18.876],.141,milk,.271)
}

function boxJunction(s){
  const x=838.734,X=844.456,z=-26.394,Z=-13.41,w=X-x
  for(const j of [x,X])s.stripe([j,z],[j,Z],.108,yellow,.264)
  for(const j of [z,Z])s.stripe([x,j],[X,j],.102,yellow,.266)
  let h=.259
  for(const j of signs){
    for(let i=z-w+1.924;i<Z-.19;i+=1.813){
      const a=Math.max(z,i),b=Math.min(Z,i+w),u=j>0?x:X
      s.stripe([u+j*(a-i),a],[u+j*(b-i),b],.079,yellow,h)
    }
    h+=.006
  }
}

function bollard(s,x,z){
  const a=site(s.k,lowerGrid,s.y(x,z))
  column(a,x,z,.16,.164,.846,0xbdbdbb,12,.149)
  column(a,x,z,.157,.841,.875,0xd2d2d1,12,.119,true)
  for(const h of [.667,.779])column(a,x,z,.157,h,h+.019,0x76797b,12)
  column(a,x,z,.188,.201,.252,0x8a8987,12)
}

function corner(s,side){
  const south=side>0,z=south?-13.491:-26.67,x=south?832.119:831.824,r=3.51
  const point=(t,offset=0)=>[x+(r+offset)*Math.sin(t),z+side*(r-(r+offset)*Math.cos(t))]
  const curve=Array.from({length:17},(_,i)=>point(i*pi/32))
  const inner=curve.map((_,i)=>point(i*pi/32,-.453))
  const kerb=[[817.4,z],...curve]
  for(let j=1;j<kerb.length;j++)s.kerb(kerb[j-1],kerb[j],.16,.092,.279,0xa3a1a0,curb)
  s.fill([[819.22,z],...curve,[x+r,z+side*7.181],[819.22,z+side*7.181]],'granite',.23,0xe3e1de)
  s.fill([...curve,...inner.reverse()],'ash',.248,0xd4d4d1)
  const t=[[822.1,z+.863*side],[x,z+.863*side],...curve.slice(1).map((_,j)=>point((j+1)*pi/32,-.863)),
    [x+r-.863,z+side*12.1]]
  s.path(t,.419,'sand',.252,false,0xebe4db)
  for(const u of [828.061,829.712])bollard(s,u,z+(south?.181:-.431))
  if(south){
    for(const t of [1.043,1.341])bollard(s,...point(t,-.27))
  }else{
    for(const u of [831.317,832.803])bollard(s,u,z+side*.575)
    for(const t of [.946,1.314])bollard(s,...point(t,-.541))
    for(const v of [-30.829,-31.85,-32.916])bollard(s,834.812,v)
  }
}

export function gateMarks(s){
  const {k}=s
  breakPaint(s,832.119,-20.011,36.94,15.311)
  s.patch(858.491,-15.614,31.028,100.291,'asphalt',.163,0xf5f4f4)
  s.patch(841.107,-20.048,12.871,15.749,'asphalt',.172,0xf5f4f4)
  // Lane paint on the two roadways either side of the planted median.
  for(const x of [847.49,851.23,854.912,862.571,866.289,870.026]){
    for(let j=0;j<11;j++)s.patch(x,-61.33+9.215*j,.126,3.716,milk,.216)
  }
  for(const x of [857.314,860.661,873.696])s.patch(x,-14.765,.155,98.01,milk,.212)
  s.patch(837.271,-20.092,5.141,101.274,'asphalt',.147,0xe2e1e4)
  for(const [v,V] of [[-65.315,-29.579],[-10.312,34.339]]){
    s.patch(831.937,(v+V)/2,6.692,V-v,'granite',.201)
    s.patch(841.384,(v+V)/2,4.733,V-v,'hedge',.169)
  }
  for(const v of [-47.965,8.409])s.patch(837.317,v,3.91,42.791,'asphalt',.185,0xe9e7e6)
  for(let j=0;j<16;j++)s.patch(834.927,-26.22+j*.816,4.108,.401,milk,.244)
  arrow(s)
  boxJunction(s)
  for(const j of signs)corner(s,j)
  k.flush('East Gate · directional arrows, crosswalk and cycleway')
}

// Looking left and right from the gate: the posts are behind the kerb,
// the flowering trees are set back into separate clipped beds.
function plantedCorner(g,u,v,w,d,r,j){
  const f=site(g.k,lowerGrid,g.y(u,v))
  g.patch(u,v,w+.26,d+.26,'granite',.252)
  g.patch(u,v,w,d,'hedge',.292)
  g.post(u,v,w-.06,d-.068,.073,.513,0x516b39)
  g.patch(u,v,w-.075,d-.084,'hedge',.522,0xe0efad)
  floweringTree(f,u,v,r,j,v< -40?.813:.608,v< -40?.903:.641)
  for(const a of signs)for(const b of signs){
    const x=u+w*.356*a,z=v+d*.352*b
    beam(g.k,g.q(x,z,.443),f.q(u+.072*a,v+.072*b,2.285),.047,.052,0x516959)
  }
}

function guideFrame(g,x,z){
  const a=site(g.k,lowerGrid,g.y(x,z))
  column(a,x,z,.11,-.21,6.91,silver,10,.087)
  column(a,x,z,.187,-.01,.536,silver,10)
  for(const h of [4.498,6.493])a.post(x+2.574,z,5.711,.116,h,h+.113,silver)
  a.post(x+2.539,z+.122,4.722,.166,4.013,6.764,0xb7b7b4)
  for(let i=0;i<6;i++)a.post(x+.312+i*.899,z+.231,.047,.068,4.051,6.738,silver)
  for(const h of [4.063,5.312,6.687])a.post(x+2.531,z+.22,4.72,.067,h,h+.055,ink)
}

export function gateFrontage(g){
  const {k}=g
  plantedCorner(g,822.792,-7.571,7.123,7.636,1.458,3.3)
  plantedCorner(g,820.779,-33.142,4.091,4.271,1.578,.46)
  plantedCorner(g,821.714,-43.64,4.699,4.506,1.582,1.73)
  plantedCorner(g,822.476,-55.803,5.471,5.117,1.744,1.238)
  for(const z of [-34.201,-43.762,-51.201])g.bench(818.117,z,pi/2,false)
  for(const z of [-34.18,-49.421,-54.213])sapling(g,827.119,z,1.096,.163,-z)
  // Corner bollards leave the entrance of the cycleway open.
  for(const [x,v] of [[828.663,-5.21],[828.993,-36.431]]){
    for(const j of signs){
      g.post(x,v+j*.318,.693,.589,.167,1.145,0x59575a)
      g.post(x,v+j*.318,.724,.614,1.13,1.174,silver)
      g.post(x+.351,v+j*.318,.022,.428,.822,.982,0x2c2c2e)
    }
  }
  // Back of the roadside direction sign: the text faces oncoming traffic.
  guideFrame(g,841.185,-48.334)
  const median=[[858.54,-35],[859.51,14]]
  g.path(median,2.352,'granite',.193)
  g.stripe([835.312,-3.014],[835.267,32.64],.079,0xefefec,.213)
  for(let i=0;i<14;i++){
    const v=-33.249+i*3.48,x=858.56+i*.068
    g.post(x,v,1.997,3.497,-.136,.792,0x466131,0x628040,-.019)
    g.patch(x,v,1.981,3.469,'hedge',.808,0xdbe6b4)
    if(i%2===0)sapling(site(k,lowerGrid,g.y(x,v)),x,v,1.426+.277*Math.cos(i),.397,i*.72)
  }
  for(const [x,z] of [[841.776,5.66],[843.051,-39.861]]){
    const f=site(k,lowerGrid,g.y(x,z))
    column(f,x,z,.124,-.08,9.162,0xbbbabb,12,.073)
    for(const dir of signs){
      beam(k,f.q(x,z,8.538),f.q(x+dir*1.831,z,9.248),.063,.076,silver)
      f.post(x+dir*1.892,z,.687,.183,9.21,9.318,ink,silver,0,true)
    }
  }
  for(let i=0;i<10;i++){
    const x=842.067+.08*i,z=-4.384+4.676*i
    g.post(x,z,2.33,4.679,-.143,.566,0x5b7937)
    g.patch(x,z,2.324,4.67,'hedge',.576)
    if(i%2===1)g.tree(x,z,1.91+.07*i,.431+.021*i,2)
  }
  for(let i=0;i<9;i++){
    const v=-51.295+i*9.43
    g.tree(875.82+i%2*1.077,v,3.294+.673*Math.cos(i),.318+.022*i,3)
    sapling(site(k,lowerGrid,g.y(875.1,v)),875.1,v+3.729,1.148+.397*Math.sin(i),.16,i*.42)
  }
  // The blue guide board in 3l is read at a distance. Its street names
  // are indistinct, so show only the size, colours and arrow on its face.
  const f=site(k,lowerGrid,g.y(842.991,32.298))
  column(f,842.991,32.298,.107,.014,8.11,silver,9,.089)
  f.post(846.11,32.298,6.413,.189,5.324,7.824,0xf2eee5)
  f.panel([849.191,32.19],[843.034,32.19],5.457,7.683,0x254d8a)
  for(let i=0;i<3;i++){
    const u=844.036+i*2.036
    f.post(u,32.175,.112,.024,5.898,7.13,milk)
    for(const j of signs)beam(k,f.q(u,32.169,7.138),f.q(u+.314*j,32.169,6.783),.114,.036,milk)
  }
  k.flush('East Gate · Longfei Avenue planting and sign supports')
}
