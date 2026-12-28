// Streets at the two ends of Shaw College, panoramas 22 and 24.
import {site,pi,signs} from './site.js'
import {column,beam} from './spatial.js'
import {edge,metal,frame,concrete} from './envelope.js'
import {groundcover,flax} from './border.js'
import {flowers,spray,flowerTrough} from './horticulture.js'
import {crossing} from './streetscape.js'

const pale=0xe9e7df,aluminium=0x969a9c,brass=0xe8bb4b
const pots=[[240.133,-18.181],[243.239,-18.151],[246.708,-17.974],
  [167.421,-15.482],[167.849,-10.809]]

function trough(s,x,z,i){
  const {post,k,q}=s
  post(x,z,.731,.653,.194,.688,0x672e22,0x39271a)
  for(const v of signs){
    for(let j=0;j<7;j++){
      post(x+(j-3)*.101,z+v*.336,.092,.038,.222,.643,j%2?0x88432e:0x944b34)
      post(x+v*.372,z+(j-3)*.089,.034,.08,.224,.64,j%2?0x914431:0x794336)
    }
    for(const h of [.195,.634]){
      post(x,z+v*.345,.786,.062,h,h+.071,0x593329)
      post(x+v*.371,z,.069,.705,h,h+.071,0x583226)
    }
  }
  for(let j=0;j<7;j++){
    const a=j*2.393+i,r=.441*((j+1)/7)**.7
    const X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,y=1.33+.399*k.random()-.37*r
    beam(k,q(x+.057*Math.sin(a),z,.666),q(X,Z,y),.034,.033,0x6f4d32,.019,.019)
    for(const m of signs){
      spray(s,X,Z,y-.127,.445,.432,0x496722,a+m*.784,k.random())
      spray(s,X+.074*m,Z,y+.087,.439,.438,m>0?0xd54973:0xb12954,a+1.206*m,k.random())
    }
  }
}

function standard(s,x,z,a){
  const {k}=s
  const t=site(k,[...s.p(x,z),s.angle+a],s.y(x,z)),{q,post}=t
  column(t,0,0,.09,-.24,6.783,aluminium,9,.055)
  column(t,0,0,.187,.057,.371,aluminium,9,.14)
  beam(k,q(0,0,6.499),q(.383,0,6.99),.08,.075,metal)
  beam(k,q(.383,0,6.99),q(1.754,0,7.313),.08,.075,metal)
  beam(k,q(1.534,0,7.263),q(2.217,0,7.366),.246,.133,frame,.189,.063)
  beam(k,q(1.579,0,7.208),q(2.186,0,7.308),.209,.068,0xfdf9e6)
  post(0,0,.148,.152,.317,.542,metal)
}
function marker(s,x,z,a){
  const {k}=s
  const t=site(k,[...s.p(x,z),s.angle+a],s.y(x,z))
  column(t,0,0,.052,-.282,2.965,0xd4d5d0)
  for(let j=0;j<3;j++){
    const v=.579,h=2.574-j*.242
    const u=site(k,[...t.p(0,0),t.angle+j*pi*.5],t.y(0,0))
    u.post(v,0,1.172,.088,h,h+.238,brass)
    const e=edge(u,[0,.065],[1.156,.065])
    e.sign(.062,1.101,h+.023,h+.212,'→','',{fg:'#fff8e6'},.031)
  }
}

function trafficSigns(s){
  const stop=s.k.art.illustration('Shaw · vehicle restriction',224,290,c=>{
    c.fillStyle='#fff8eb';c.fillRect(3,3,218,284)
    c.fillStyle='#b4242b';c.fillRect(8,9,208,270)
    c.fillStyle='#eac34f';c.beginPath();c.arc(112,97,78,0,pi*2);c.fill()
    c.fillStyle='#c32d35';c.beginPath();c.arc(112,97,60,0,pi*2);c.fill()
    c.fillStyle='white';c.fillRect(68,85,88,22)
    c.fillStyle='#edce60';c.fillRect(12,187,200,89)
    c.fillStyle='#594830';c.fillRect(35,212,154,8);c.fillRect(64,235,103,7)
  })
  const caution=s.k.art.illustration('Shaw · pedestrian crossing',168,168,c=>{
    c.fillStyle='#0468a3';c.fillRect(0,0,168,168)
    c.fillStyle='#f6f4ee';c.beginPath();c.moveTo(84,9);c.lineTo(159,151);c.lineTo(9,151);c.fill()
    c.fillStyle='#2e3841';c.beginPath();c.arc(76,59,8,0,pi*2);c.fill()
    c.lineWidth=7;c.strokeStyle='#2e3841'
    c.beginPath();c.moveTo(59,125);c.lineTo(89,98);c.lineTo(79,71);c.lineTo(52,94)
    c.moveTo(79,71);c.lineTo(114,93);c.moveTo(86,92);c.lineTo(110,124);c.stroke()
    for(let i=0;i<6;i++)c.fillRect(38+i*16,133,12,4)
  })
  for(const [x,z,a,no] of [[163.877,-16.859,-.556,true],[159.545,-35.594,-.238,false]]){
    const t=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
    column(t,0,0,.048,-.101,2.734,0xa7a7a7)
    const W=no?.348:.394,H=no?.887:.787
    t.post(0,0,W*2,.096,2.168,2.168+H,0xbab9b4)
    const P=(u,h)=>t.q(u,.069,2.168+h)
    ;(no?stop:caution)([P(-W,0),P(W,0),P(W,H),P(-W,H)])
  }
}

function westBend(s,g){
  const P=[[151.692,-17.225],[154.625,-20.298],[156.903,-24.488],[158.034,-29.912],
    [158.034,-36.982],[158.034,-48.696],[158.055,-76.402],[158.039,-85.953]]
  const walk=[[144.997,-9.26],[147.972,-12.922],...P]
  g.fill([[145.029,-9.348],[164.866,-9.154],[164.873,-32.025],[158.034,-32.025],...walk.slice(1,6).reverse()],'paving',.208,0xf7f8fa)
  g.fill([[147.126,-9.686],[146.881,-7.95],[163.765,-7.967],[166.376,-14.73],[173.746,-18.012],
    [164.692,-23.718],[163.512,-19.722],[160.095,-14.994]],'courtPavers',.177,0xe8e9ed)
  g.path([[154.308,-30.184],[154.309,-52.617],[154.322,-93.475]],7.427,'asphalt',.201)
  g.patch(160.935,-59.754,5.728,59.088,'northPavers',.187)
  // A pair of white lines bends round the end of the yellow arch.
  g.path(walk,.143,pale,.239)
  g.path(walk.map(([x,z],i)=>[x-(i<4?.302:.31),z-(i<4?.307:.069)]),.104,pale,.244)
  g.path([[150.718,-32.211],[150.726,-82.84]],.128,pale,.225)
  g.path([[151.689,-16.805],[154.513,-13.949],[158.841,-9.664]],.177,0x777576,.233)
  for(const z of [-31.485,-45.98]){
    const x=154.222
    for(let j=0;j<17;j++){
      const u=x+(j-8)*.427
      g.patch(u,z,.434,.316,0x323236,.223)
      if(j%4===2)g.patch(u,z,.403,.219,0xf8e9ba,.236)
    }
  }
  crossing(g,154.31,-38.371,7.049,3.06,pi/2,10)
  for(let j=0;j<6;j++){
    const z=-43.244-j*6.853
    flowerTrough(g,159.89,z,1.223,.748,.131)
    if(j%2===1)standard(g,159.859,z-2.851,pi)
    if(j!==2)g.planter(162.341,z,1.595,4.912,.302)
  }
  g.patch(141.945,-10.352,.225,.526,'louver',.225)
  s.post(155.212,-10.819,.116,.126,-.233,.583,concrete)
  standard(s,155.212,-10.819,.982)
  marker(s,149.204,-7.803,-1.135)
  trafficSigns(g)
  const hedge=[[146.879,-8.04],[148.203,-9.163],[153.682,-10.147],[158.574,-10.133]]
  for(let i=1;i<hedge.length;i++){
    const a=hedge[i-1],b=hedge[i]
    s.kerb(a,b,1.078,.112,.841,0x395728,0x648643)
    groundcover(s,...a,1.294,1.13,1.323,18,.19)
  }
  for(const [x,z,r] of [[152.624,-6.122,3.239],[156.919,-6.946,2.344],[194.395,-5.607,1.713],[213.287,-5.842,2.554]])
    s.tree(x,z,r,.486,2)
  // Low screen on the lamp side. The gap over the path below the
  // branches opens towards Tu, as seen looking right from the bend.
  const frameSign=edge(s,[156.195,-5.903],[154.87,-6.277])
  frameSign.panel(0,frameSign.w,1.125,1.821,0xc5c9c9,.05)
  frameSign.panel(.051,frameSign.w-.051,1.173,1.775,0x647761,.059)
  for(const u of [.066,frameSign.w-.066])frameSign.bar(u-.029,u+.03,.076,1.143,metal,.063)
  g.post(152.359,-10.967,.235,.24,.216,1.219,0x81868b,0xb2b7b9)
  // VR 24l, the planted triangular verge facing the glass return.
  const verge=[[129.282,-26.594],[133.256,-27.67],[136.971,-26.741],[142.079,-22.045],
    [143.879,-23.647],[146.823,-31.174],[147.192,-50.467],[129.853,-49.829]]
  g.fill(verge,'lawn',.235,0xb2c875)
  g.path([[131.143,-25.414],[137.326,-24.742],[141.567,-21.794],[144.041,-22.072],[146.931,-30.733]],
    .371,0xc2bfb5,.239)
  g.path([[138.788,-18.687],[142.332,-23.259],[144.921,-30.984],[145.293,-49.338]],
    1.626,'paving',.246)
  for(const [u,v,r] of [[133.354,-29.239,3.581],[135.735,-37.363,4.188],[142.833,-30.94,3.616],
    [142.299,-35.118,3.947],[144.693,-41.734,3.784],[135.126,-46.297,3.368]]){
    g.tree(u,v,r,.194,2)
    groundcover(g,u,v,r*1.339,1.723,.789,17,.282)
  }
  g.kerb([143.431,-25.384],[145.642,-29.752],.931,.243,.831,0x496321,0x6f842c)
  groundcover(g,144.657,-27.371,1.12,4.254,.992,36,.27)
  for(const [x,z] of [[147.19,-7.768],[151.812,-8.014],[157.301,-8.67]]){
    groundcover(s,x,z,2.419,1.776,1.363,19,.121)
    flowers(s,x,z,2.337,1.446,1.416,37)
  }
  s.k.flush('Shaw east · road bend and west crossing')
}

function eastWalk(s,g){
  const {k}=s
  // Paving runs along A, crosses the student access lane and changes
  // bond at the plant beds. The walk to the lecture halls is narrower.
  g.patch(200.719,-12.867,87.893,7.942,'courtPavers',.198,0xe3d6d5)
  g.patch(197.701,-17.213,73.621,3.658,'northPavers',.146)
  s.patch(240.312,-8.427,13.818,6.941,'courtPavers',.207,0xe4d6d4)
  s.patch(237.397,-15.088,7.62,6.484,'courtPavers',.209,0xe4d6d4)
  s.patch(240.761,-11.386,4.514,1.297,'courtPavers',.213,0xe6d8d3)
  // A short apron descends onto the lower lane, then follows its
  // engineered grade. Keep it flush with the level promenade.
  const ramp=site(k,[...s.p(0,0),s.angle],u=>Math.min(58.74,54.432+.0497*(326.57-u)+Math.max(0,(245.86-u)*.024)))
  ramp.patch(244.078,-15.354,5.783,7.274,'courtPavers',.021,0xe4d6d4)
  ramp.patch(241.62,-15.312,.786,7.268,'northEdge',.028)
  g.patch(238.944,-43.402,9.658,49.937,'paving',.213)
  g.patch(242.999,-23.782,8.266,9.921,'northPavers',.214)
  s.patch(247.147,-9.964,.133,4.006,0x8c8785,.222)
  g.patch(238.448,-12.783,17.386,.172,0xbdb6b0,.22)
  s.patch(243.288,-8.911,.109,5.319,0xadaba6,.223)
  for(const x of [244.373,233.144,220.58,193.416,171.573]){
    s.patch(x,-9.951,.879,.889,0x87817f,.224)
    s.patch(x,-9.951,.808,.831,'paving',.229)
    for(const v of signs)s.patch(x+.182*v,-9.619,.116,.049,0x4b4543,.235)
  }
  for(const [x,z] of [[235.314,-17.76],[236.989,-25.407],[236.392,-37.116],[237.281,-46.178],[236.589,-54.904]]){
    g.planter(x,z,1.13,1.47,.276)
    g.tree(x,z,z>-22?2.46:1.939,.174,3)
    for(const j of signs){
      beam(k,g.q(x+.69*j,z-.469,.234),g.q(x,z,2.168),.042,.048,0x446347)
    }
  }
  // Low hedge in front of the grove. The opening at its south end
  // preserves the upper walk from A around to the canteens.
  s.kerb([244.971,-68.756],[244.981,-33.512],1.586,.037,1.036,0x466430)
  for(let j=0;j<7;j++){
    const z=-35.407-j*4.932
    groundcover(s,244.839,z,1.724,4.766,1.273,22,.162)
    if(j%2===0)flowers(s,244.991,z,1.893,2.381,1.299,18)
    g.tree(249.201,z-1.424,2.46+(j%3)*.471,.33,2)
  }
  for(let j=0;j<7;j++){
    const x=250.392+j*1.946
    const y=58.571-58.55+Math.max(0,(x-256.403)*.0134)
    groundcover(s,x,-11.361,.576,.438,.96,12,y+.11)
    flowers(s,x,-11.349,.739,.394,.951+y,8)
  }
  for(const [x,z,w,d] of [[247.26,-6.391,2.681,2.512],[250.51,-6.162,3.91,1.957],[244.041,-2.519,6.322,3.173],[247.612,-7.086,2.216,1.449],[255.181,-6.369,1.723,.671]]){
    groundcover(s,x,z,w,d,.661,40,.122)
    flowers(s,x,z,w,d,.751,22)
    for(let j=0;j<4;j++)flax(s,x+.561*j-.755,z+.483,.186,1.104,0x709339)
  }
  for(const [x,z,r] of [[240.177,-3.836,1.88],[243.08,-1.971,2.113],[245.032,-3.463,1.516],[246.992,-3.618,2.24],
    [250.553,-16.88,1.324],[252.191,-17.034,1.067],[253.71,-17.287,1.436],[254.881,-16.671,1.128]]){
    groundcover(s,x,z,2.239,z< -15?.876:2.044,r,20,z< -15?-.31:.167)
    if(r>1.7)flowers(s,x,z,2.056,1.838,r+.239,29)
  }
  standard(g,234.626,-1.876,.398)
  for(const x of [173.279,193.14,212.77,232.47])standard(g,x,-2.856,-1.546)
  k.flush('Shaw east · pink paving and the three flower boxes')
}
export function shawWalk(s,g){
  westBend(s,g)
  eastWalk(s,g)
  s.k.passage('Shaw · walk past the portico',
    s.q(152.724,-15.631,.208),s.q(158.42,-13.307,.19),s.q(167.563,-13.274,.19),s.q(178.506,-13.09,.19),
    s.q(198.116,-12.871,.186),s.q(220.667,-12.718,.18),s.q(233.485,-12.87,.192),
    s.q(238.083,-10.147,.19),s.q(244.38,-8.995,.217))
  pots.forEach(([x,z],i)=>trough(s,x,z,i))
  s.k.flush('Shaw east · square planters')
}
