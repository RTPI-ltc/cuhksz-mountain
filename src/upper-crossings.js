// VR 194, 195 and the two more recent aerials. Road markings, paved
// walks and verge edges all share the same draped terrain triangles.
import {turf} from './grade.js'
import {breakPaint} from './road-paint.js'
import {site,signs,pi,arc,smooth,between} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {arrow,asphalt,hatch,museFrame} from './streetscape.js'
import {flowers,spray} from './horticulture.js'
import {flax,groundcover} from './border.js'
import {randomStream} from './random.js'
import {staffCourt} from './staff-court.js'
import {gardenWalk} from './upper-garden.js'

const stripe=0xf5f2ed,ochre=0xe3ba57,grey=0xafadab,iron=0x575b62,brick=0xcca8a1
const level=.262
export const bend=[-725.836,-179.221,0]
const curve=P=>smooth(P,3,false)

function lineOfKerbs(s,P,w=.196){
  for(let j=1;j<P.length;j++)s.kerb(P[j-1],P[j],w,.078,.307,grey,milk)
  s.path(P,w+.012,0xdcd6c9,.314)
}
function walk(s,P,w,key='redPavers',tint=0xffffff){
  s.path(P,w+.249,'granite',.168)
  s.path(P,w,key,.191,false,tint)
}
// Diagonal white bars on the two aprons between walking paths and
// traffic. Interpolate both ends independently, keeping the tapered edge.
function bars(s,a,b,c,d,n,w=.43){
  for(let i=0;i<n;i++){
    const t=(i+.5)/n
    s.stripe(between(a,b,t),between(c,d,t),w,stripe,.282)
  }
}
export function speedTable(s,x,z,w,a){
  const g=site(s.k,[...s.p(x,z),s.angle+a])
  const n=Math.ceil(w/.481)
  g.patch(0,0,w+.11,.566,0x292932,.272)
  for(let i=0;i<n;i++){
    const X=w*((i+.5)/n-.5)
    g.post(X,0,w/n-.018,.382,.224,.331,i%2?0x3e4142:0x24282f)
    if(i%4===1)g.patch(X,0,w/n-.028,.341,0xe9ddbd,.351)
    for(const v of signs)g.patch(X,v*.136,.058,.04,0x939698,.363)
  }
}
// The low, silver street light has a long upturned neck.
function light(s,x,z,a,withCamera=false){
  const t=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const {post,k,q}=t,silver=0x8b8d90
  post(0,0,.327,.327,-.37,.449,iron)
  post(0,0,.235,.235,.316,.968,silver)
  column(t,0,0,.101,.492,7.039,silver,8,.06)
  let u=0,h=7
  for(const [d,y] of [[.138,7.429],[.411,7.672],[.846,7.78],[1.656,7.881]]){
    beam(k,q(u,0,h),q(d,0,y),.094,.102,silver)
    u=d
    h=y
  }
  beam(k,q(1.159,0,7.819),q(2.089,0,7.94),.366,.207,iron,.248,.127)
  beam(k,q(1.224,0,7.715),q(2.06,0,7.815),.278,.041,0xfff5df)
  if(!withCamera)return
  post(-.17,0,.36,.34,2.254,2.831,milk)
  post(.528,0,1.136,.142,5.092,5.235,milk)
  post(.038,0,.263,.22,4.933,5.386,milk)
  post(.978,0,.169,.18,4.653,5.244,milk)
  column(t,.979,0,.184,4.573,4.845,0xe7e8df)
  column(t,.979,0,.131,4.448,4.574,0x3f4344,9,.164)
}

function cameraPost(s,x,z,angle){
  const m=site(s.k,[...s.p(x,z),angle],s.y(x,z))
  const {post}=m
  column(m,0,0,.083,.121,4.73,milk,9,.061)
  post(0,0,.249,.249,1.983,2.403,0xc7c8ca)
  post(0,0,.37,.19,3.214,3.311,0x8b8b86)
  for(const a of signs)post(a*.157,0,.047,.089,3.267,4.393,0xbcbbb6)
  post(.136,0,.374,.083,4.527,4.65,milk)
  column(m,.299,0,.143,4.311,4.539,0xf6f6ea,10,.119,true)
  column(m,.299,0,.085,4.259,4.314,0x3c4142,9,.104)
}
function slopeTrees(s){
  const {k,q}=s
  // Slender trunks in the grass between the carriageway and hill walk.
  for(let j=0;j<5;j++){
    const x=-2.475+j*1.557,z=11.854+j*4.492
    s.tree(x,z,1.663+.331*Math.sin(j),.817,4)
    for(const a of [0,2.094,4.189]){
      const u=x+1.009*Math.cos(a),v=z+.943*Math.sin(a)
      beam(k,q(u,v,.088),q(x,z,2.356),.061,.068,0x455d52)
    }
  }
  const x=-3.012,z=13.938
  column(s,x,z,.104,.152,.961,0x923427,10,.088)
  column(s,x,z,.145,.867,.94,0xd24b43,10,.127)
  column(s,x,z,.122,.926,1.014,0x962737,10,.036,true)
  for(const t of signs)beam(k,q(x,z,.656),q(x+t*.199,z,.739),.142,.154,0xad3b33)
  const post=site(k,[...s.p(-3.322,10.931),1.718],s.y(-3.322,10.931))
  post.post(0,0,.482,.087,.116,1.118,0x99413c)
  post.sign([-.217,.06],[.217,.06],.26,1.029,'消火栓','',{vertical:true,fg:'#fff9f6'})
}

function parking(s,x,z,a,towards,arrowOnly=false){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)),plum=0x502e6b,lead=0x43464e
  const W=arrowOnly?.853:.881,h=arrowOnly?2.786:2.937
  g.post(0,0,W,.176,-.255,h,arrowOnly?lead:plum)
  const e=edge(g,[-W/2,.09],[W/2,.09])
  if(arrowOnly){
    e.panel(0,W,1.664,h,plum,.015)
    e.sign(.048,W-.038,1.847,2.648,'P '+towards,'',{fg:'#ffffff',font:'700'},.037)
    for(let j=0;j<4;j++)e.panel(.151,j===1?.518:.704,1.786-j*.094,1.805-j*.094,0xb19fae,.04)
  }else{
    e.panel(0,W,1.03,2.61,0xf1efeb,.017)
    e.sign(.062,W-.06,1.843,2.46,'P','',{fg:'#42305b',font:'800'},.049)
    e.sign(.03,W-.046,1.581,1.816,'停车场','PARKING',{fg:'#42305b'},.049)
    e.sign(.127,W-.129,1.122,1.561,towards,'',{fg:'#ffffff',bg:'#59286d',font:'800'},.049)
  }
}
function wayfinding(s,x,z,a){
  const t=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const white=0xf5efda
  t.post(0,0,.146,.162,-.12,3.235,milk)
  t.post(0,0,.19,.171,3.198,3.403,0x513f66)
  for(const i of signs){
    t.post(i*.593,0,1.174,.096,2.618,2.911,i===1?white:0xefce68)
    for(const j of signs){
      const a=i*.593-j*.534,b=i*.593+j*.534
      t.panel([a,.054*j],[b,.054*j],2.723,2.754,0xa5a098)
      t.panel([a,.054*j],[.72*b+.28*a,.054*j],2.663,2.675,0xa5a098)
    }
  }
}
export function pedestrianSign(s,x,z,a){
  const t=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  t.post(0,0,.079,.079,-.17,2.78,metal)
  t.post(0,0,.838,.073,2.131,2.893,grey)
  for(const d of signs){
    const pt=(u,h,z=.073)=>t.q(u*d,z*d,h)
    t.panel([-.418*d,.046*d],[.418*d,.046*d],2.136,2.891,milk)
    t.panel([-.384*d,.058*d],[.384*d,.058*d],2.16,2.862,0x184187)
    t.k.triangle(pt(-.361,2.224),pt(.347,2.224),pt(0,2.786),milk)
    for(let i=-2;i<=2;i++)t.panel([(i*.099-.035)*d,.084*d],[(i*.099+.035)*d,.084*d],2.246,2.282,frame)
    for(const [x,y,u,h] of [[.021,2.566,-.049,2.444],[-.061,2.456,.054,2.414],[.052,2.418,.038,2.303],
      [-.038,2.461,-.146,2.318],[-.019,2.514,.122,2.489]])
      beam(t.k,pt(x,y,.106),pt(u,h,.106),.024,.035,0x252526)
    t.post(.036*d,.097*d,.071,.026,2.56,2.633,frame)
  }
}

// The message display spans the small parking road. The legs are trussed
// in the traffic direction and the braces above are visible in silhouette.
function staffGantry(s){
  const k=s.k,t=site(k,[...s.p(-12.146,2.66),-2.01119],s.y(-12.146,2.66))
  const {q,post}=t,steel=0x848891,w=5.136
  for(const i of signs){
    const x=w*i
    post(x,0,.593,1.228,-.67,.349,0x949496)
    post(x,0,.48,1.027,.34,.487,iron)
    for(const v of signs)post(x,v*.381,.19,.197,.456,6.842,steel)
    for(let j=0;j<4;j++){
      const a=(j%2?1:-1)*.381
      beam(k,q(x,a,.49+1.086*j),q(x,-a,1.581+1.086*j),.081,.106,steel)
    }
    post(x,0,.144,.941,4.395,4.572,steel)
    post(x,0,.118,.898,6.65,6.811,steel)
    for(const v of signs){
      if(i===1)for(const h of [4.17,4.612,6.686])post(0,.379*v,10.415,.154,h,h+.142,steel)
      if(i===1)for(let j=0;j<=10;j++)post(j-5,.379*v,.125,.124,4.17,4.68,steel)
      post(2.953*i,.386*v,.139,.175,4.576,6.738,steel)
      for(const j of signs)beam(k,q((w-.056)*i,.379*v,5.671-j*.965),q(2.958*i,.379*v,5.671+j*.965),.077,.098,steel)
    }
  }
  post(0,0,5.921,.841,4.655,6.84,0x313741,0x494953,0,true)
  const led=edge(t,[-2.874,.439],[2.874,.439])
  led.panel(0,5.748,4.742,6.761,0x604f86,.015)
  led.panel(.081,5.66,4.846,6.639,0xb6add7,.023)
  led.sign(.31,5.43,5.323,6.006,'Carbon Emissions','',{fg:'#3d2236',font:'700'},.064)
  for(let j=0;j<47;j++){
    const h=4.86+.0377*j
    for(const x of [0,4.826])led.panel(x+.126,x+.8,h,h+.011,0x88759e,.042)
  }
  const r=site(k,bend)
  speedTable(r,-10.886,1.961,7.997,pi/2-.052)
  parking(r,-9.112,8.092,-pi/2+.172,'➜')
  wayfinding(r,-10.173,-3.951,-1.03)
  pedestrianSign(r,-10.966,-6.851,-1.217)
  light(r,-10.431,-7.296,-.188)
  cameraPost(r,-10.896,-5.747,-.263)
  // A small directional plate facing the two entrances.
  const e=site(k,[...r.p(-12.18,-4.19),-pi/2+.54],r.y(-12.18,-4.19))
  e.post(0,0,.411,.074,.17,1.533,0x7c5137)
  e.post(0,0,.093,.091,-.168,.33,0x71513a)
  for(let i=0;i<4;i++)e.panel([-.167,.051],[.124,.051],1.214-i*.126,1.227-i*.126,milk)
  // Metal rails and the concrete termination of the car park ramp.
  const rail=[[-17.062,-4.253],[-15.57,-12.286],[-15.786,-16.742],[-17.437,-29.512]]
  for(let i=1;i<rail.length;i++){
    const a=rail[i-1],b=rail[i],n=Math.ceil(k.dist(a,b)/.182)
    r.kerb(a,b,.25,-.46,.607,milk)
    r.kerb(a,b,.087,1.541,1.612,iron)
    for(let j=0;j<n;j++)r.post(...between(a,b,j/n),.037,.049,.51,1.559,iron)
  }
  k.flush('Faculty parking · electronic display and truss')
}

function facultyTurn(k,g,road){
  const s=site(k,bend),p0=curve([[-7.345,-30.84],[-7.213,-27.631],[-6.735,-24.865],
    [-4.412,-16.25],[-2.54,-9.46],[-.013,.02],[2.08,8.77]])
  asphalt(s,p0,9.071,.213,'none')
  // Additional width where the three lanes fan out into the crossing.
  const left=curve([[-11.712,-30.747],[-11.299,-25.11],[-9.045,-16.47],[-6.908,-8.18],
    [-7.397,-5.674],[-9.387,-3.452],[-12.14,-2.805],[-15.806,-2.411]])
  const right=curve([[-2.855,-30.67],[-2.458,-25.506],[-.425,-17.53],[1.207,-12.887],
    [2.944,-10.253],[6.114,-8.399],[9.436,-8.405],[23.514,-14.661]])
  const west=curve([[-20.853,5.18],[-17,5.653],[-10.438,5.481],[-6.877,5.583],[-3.737,7.19],[-2.01,10.187],[.608,18.11]])
  const east=curve([[28.04,-7.963],[12.092,-.688],[8.893,1.637],[7.386,4.419],[7.224,8.117],[8.255,12.038],[10.357,16.971]])
  // One intersection island, containing the two oblique zebra crossings.
  const j=[[-8.865,-14.127],[-.307,-16.426],[1.302,-12.834],[3.73,-9.464],[6.73,-8.265],
    [9.394,-8.391],[22.4,-14.29],[26.033,-7.097],[12.15,-.583],[9.314,1.323],
    [7.642,4.329],[7.257,8.61],[8.248,12.947],[.465,15.033],[-2.36,9.991],
    [-3.904,7.4],[-6.5,5.627],[-17.081,5.47],[-16.999,-2.063],[-9.274,-3.172],
    [-7.457,-5.299],[-6.774,-8.1]]
  breakPaint(s,0,.258,22.81,18.351)
  const lane=road(1204078517)
  asphalt(g,lane,7.94,.204,'none')
  // The upper ramp ends below the staff parking court. A second,
  // staggered branch leads up to the sheltered arrival of tower C.
  const branch=road(1204078515)
  asphalt(g,branch,5.84,.199,'none')
  g.path(branch,6.2,'granite',.153)
  g.path(lane,8.69,'granite',.162)
  const sideRoad=road(1204078516)
  asphalt(g,sideRoad.slice(0,3),8.825,.207,'edge')
  s.fill(j,'asphalt',level,0xe6e6e9)
  for(const l of [left,right,east,west])lineOfKerbs(s,l)
  walk(s,curve([[-13.142,-31.939],[-12.556,-24.28],[-10.349,-15.661],
    [-8.462,-8.194],[-10.84,-4.581],[-16.12,-3.697]]),2.59,'granite')
  walk(s,curve([[-1.71,-29.39],[-1.27,-23.76],[1.201,-15.855],[3.02,-12.114],
    [5.78,-10.007],[9.174,-9.772],[16.75,-13.355],[32.32,-20.029],[45.63,-26.593]]),2.94,'sand',0xf4dfbb)
  // Two short advance edges and short yellow lines take up the taper
  // before the pair of uphill and downhill traffic lanes begins.
  for(const i of signs)s.stripe([-7.34+4.06*i,-30.73],[-7.272+4.106*i,-26.843],.116,ochre,.257)
  s.path([[-7.368,-31.5],[-7.279,-25.66],[-5.013,-18.067],[-3.545,-13.294],
    [-2.247,-10.748],[.017,-8.324],[2.733,-6.954],[6.114,-6.132],[8.041,-5.528],
    [9.82,-4.01],[12.312,-4.973],[19.485,-8.681]],.113,ochre,.262)
  const x=.978,z=-5.383,R=2.207
  s.path(arc(x,z,R,R,0,2*pi,36),.126,stripe,.285,true)
  for(let i=-1.5;i<=1.5;i++){
    const a=i*.961,d=Math.sqrt(R*R-a*a),f=u=>k.point(x,z,u,a,-.918)
    s.stripe(f(-d),f(d),.146,stripe,.288)
  }
  bars(s,[-7.126,-9.718],[-1.803,-7.598],[-6.638,-6.31],[-1.479,-5.009],7,.405)
  s.stripe([-1.31,-7.659],[-1.147,-6.811],.42,stripe,.282)
  bars(s,[1.681,-2.91],[6.763,.501],[3.518,-4.621],[7.622,-.936],7,.407)
  bars(s,[-.077,-7.743],[2.479,-11.926],[3.216,-6.553],[4.247,-10.717],7,.305)
  s.stripe([-8.055,-11.231],[-4.361,-12.25],.237,stripe,.291)
  s.stripe([2.916,12.121],[6.904,10.97],.217,stripe,.283)
  arrow(s,-5.309,-20.648,-1.819,1)
  arrow(s,-9.611,-19.322,1.308)
  arrow(s,-17.212,3.346,-3.09,1)
  s.stripe([-14.108,1.724],[-17.27,1.624],.139,stripe,.286)
  for(let i=0;i<3;i++)s.stripe([20.81+.443*i,-14.281-.204*i],[24.461+.443*i,-6.58-.22*i],.185,ochre,.279)
  breakPaint(s,33.636,-13.839,12.53,3.47,-.443)
  hatch(s,33.636,-13.839,11.12,3.186,ochre,-.443)
  // The inner approach follows the path between the bank and two fenced
  // courts. Give it a flared mouth, a facing crossing and a footpath.
  const P=curve([[31.687,-15.179],[26.815,-19.222],[23.533,-21.154],
    [13.43,-23.883],[10.214,-26.453],[8.817,-30.647],[5.373,-43.747],
    [6.22,-49.514],[12.41,-67.42],[19.65,-88.14],[30.709,-122.816]])
  walk(s,P,3.644,'asphalt',0xe6e6e9)
  const Q=curve([[26.928,-21.762],[30.306,-24.234],[44.06,-30.48],
    [77.234,-45.842],[89.88,-53.131],[100.276,-57.438],[106.19,-56.147],
    [113.621,-59.414],[119.73,-62.431],[123.234,-64.276]])
  walk(s,Q,2.552,'sand')
  bars(s,[27.872,-15.982],[31.497,-17.658],[24.117,-19.314],[27.356,-20.874],5,.33)
  const hedge=curve([[9.47,-9.432],[17.05,-12.934],[25.678,-16.871]])
  s.path(hedge,1.092,'hedge',.633)
  for(let i=1;i<hedge.length;i++)s.kerb(hedge[i-1],hedge[i],1.016,-.24,.61,0x4d7037)
  for(const [u,v,a] of [[14.112,-12.931,1.132],[21.381,-16.063,1.107],
    [3.627,-14.758,2.763],[1.825,-20.859,2.763]])s.tree(u,v,1.935+Math.sin(u)*.38,.58,4)
  for(const [u,v,r] of [[-14.431,-7.341,3.44],[-13.622,-16.624,4.21],[-17.53,8.242,4.17],
    [17.562,-29.826,3.42],[29.651,-33.885,3.03],[32.983,-41.651,3.689],[13.326,-47.418,3.27],
    [48.412,-41.631,2.98],[51.14,-52.911,3.66],[56.702,-46.911,3.25],
    [77.914,-58.358,3.267],[-6.094,-51.201,3.67],[-7.443,-39.575,3.62]]){
    s.tree(u,v,u>12?r*.76:r,.296+.152*Math.cos(v),u>12?4:3)
  }
  light(s,10.73,-10.034,1.123)
  cameraPost(s,-7.346,8.413,.739)
  light(s,-3.726,11.871,-.578)
  slopeTrees(s)
  light(s,26.154,-4.951,-2.14)
  k.flush('Upper Road · sloping chevrons and circular refuge',false)
  staffGantry(s)
}

function upperWalk(k,s,road){
  // One trace from the southwest crossing skirting the public ball
  // courts, then the rising back road from Ling College to the rotary.
  const P=curve([[-146.574,-106.127],[-147.957,-97.087],
    [-148.004,-91.521],[-147.344,-81.263],[-146.911,-70.21],[-146.992,-62.472],
    [-145.088,-56.432],[-141.506,-50.891],[-132.95,-42.983],[-115.27,-19.19],
    [-108.01,-6.698],[-104.727,3.246],[-103.357,13.898],[-101.412,45.667],
    [-100.248,59.138],[-97.768,67.153],[-96.365,73.102],[-88.618,98.99],[-85.871,110.03],
    [-69.614,171.74],[-65.931,185.611],[-64.589,191.012]])
  asphalt(s,P,8.324,.214,'edge',true)
  // The pink verge follows the inside of the corner. The green banks
  // on either side of the path separate the court fences from traffic.
  const walk1=curve([[-129.655,-106.389],[-135.35,-106.431],[-140.04,-104.276],
    [-141.98,-101.562],[-142.168,-95.486],[-141.66,-84.25],[-141.216,-70.345],
    [-141.217,-63.19],[-139.944,-58.56],[-136.49,-53.556],[-127.907,-46.87],
    [-117.507,-32.891],[-109.647,-22.274],[-102.918,-9.197],[-99.149,1.71],
    [-97.768,13.408],[-95.464,42.999],[-94.207,48.185],[-92.13,51.233],[-88.906,52.583],
    [-84.763,52.873],[-76.482,52.184]])
  walk(s,walk1,2.81,'redPavers',brick)
  walk(s,[[-129.8,-106.356],[-39.113,-105.5],[-10.339,-105.304]],2.33,'redPavers',brick)
  // A grass slope down to the basketball fences is visible in the
  // aerial AND from below (265). A dressed steel rail wraps the corner.
  const h=[[ -90.063,-104.113],[-113.221,-104.291],[-130.584,-104.641],
    ...curve([[-135.263,-104.427],[-138.29,-102.751],[-139.956,-100.185],
      [-140.129,-97.412],[-139.665,-85.112],[-139.245,-70.334],[-139.112,-63.522],
      [-138.118,-59.046],[-135.543,-55.291],[-131.168,-51.678]])]
  // Carry the paved edge across the last few metres of the shoulder.
  // The 7.5 m source grid alone would make the handrail follow each
  // steep triangle down into the cut, then turn up again on the next one.
  const top=x=>s.y(x,-106.97)
  const fill=(x,z)=>{
    const fade=Math.max(0,Math.min(1,(x+132)*.135,(-x-86)*.227))
    const along=(z+104.311)/7.05
    const lo=s.y(x,-97.262)+.135
    return top(x)+(lo-top(x))*Math.max(0,Math.min(1,along))-.12*(1-fade)
  }
  const bank=site(k,museFrame,(x,z)=>Math.max(s.y(x,z),fill(x,z)))
  const curb=site(k,museFrame,(x,z)=>x>-133?Math.max(s.y(x,z),top(x)):s.y(x,z))
  for(let j=0;j<29;j++){
    const x=-132+j*1.496,X=x+1.496
    for(const [v,V] of [[-104.691,-103.534],[-103.534,-101.268],[-101.268,-97.264]]){
      const P=[[x,v],[x,V],[X,V],[X,v]]
      turf(k,P.map(p=>bank.q(...p,.067)),P,0xe6ed9c)
    }
    const walk=[[x,-106.65],[x,-104.412],[X,-104.412],[X,-106.65]]
    const pts=walk.map(p=>curb.q(...p,.249))
    k.art.floor('redPavers',pts,walk,0xe6b8ae,true)
    if(x>-127){
      groundcover(bank,x,-101.373,1.634,4.435,.783,17,.136)
      groundcover(bank,x,-98.528,1.822,1.329,.572,9,.059)
    }
  }
  // Subdivide the rail to follow the gentler longitudinal grade.
  h.splice(0,3,...Array.from({length:20},(_,i)=>[-90.063-2.133*i,-104.168-.024*i]))
  for(let i=1;i<h.length;i++){
    const a=h[i-1],b=h[i],L=k.dist(a,b)
    curb.kerb(a,b,.231,-.598,.328,0x827c74)
    curb.kerb(a,b,.294,.312,.402,0xc9c3b6)
    curb.kerb(a,b,.091,1.423,1.493,0xb3aca7)
    const n=Math.ceil(L/.187)
    for(let j=0;j<n;j++)curb.post(...between(a,b,j/n),.036,.05,.273,1.449,0x949392)
    const m=Math.max(1,Math.round(L/2.07))
    // Two colours of cloth suspended in catenary-like folds.
    for(let j=0;j<m;j++){
      const u=(b[1]-a[1])/L,v=(a[0]-b[0])/L
      function hem(t,band){
        const [x,z]=between(a,b,(j+t)/m)
        const gap=.149+.071*Math.sin(t*pi)+.02*Math.cos(t*pi*6)
        const y=1.514-(.354+band*.051)*4*t*(1-t)-.097*band
        return curb.q(x-u*gap,z-v*gap,y)
      }
      for(let l=1;l<=5;l++)for(let r=0;r<3;r++){
        const tint=r===1?0xe7b878:r?0xae783d:0x8f304b
        const c=(t,r)=>hem(t/5,r)
        k.quad(c(l-1,r),c(l,r),c(l,r+1),c(l-1,r+1),tint)
      }
    }
  }
  const verge=curve([[-93.63,-102.163],[-113.35,-102.429],[-128.205,-102.74],
    [-134.219,-101.866],[-137.211,-99.475],[-137.55,-95.876],[-137.213,-82.036],
    [-136.742,-68.612],[-135.623,-60.815],[-132.429,-56.534]])
  const green=site(k,museFrame,(x,z)=>x<-132?s.y(x,z):bank.y(x,z))
  green.path(verge,1.18,'hedge',.412,false,0xadcf67)
  for(let j=1;j<verge.length;j++){
    const [u,v]=verge[j]
    green.kerb(verge[j-1],verge[j],1.127,-.343,.39,0x4e742c)
    groundcover(green,u,v,1.062,1.38,.67,4,.27)
  }
  for(let j=0;j<6;j++){
    const x=-155.56+.013*(j-2)**2,z=-101.16+6.831*j
    s.tree(x,z,2.418+.42*Math.sin(j),.661,3)
    const t=site(k,[...s.p(x,z),s.angle],s.y(x,z))
    for(let l=0;l<3;l++){
      const a=pi*2*l/3
      beam(k,t.q(0,0,2.133),t.q(1.361*Math.sin(a),1.361*Math.cos(a),-.285),.075,.078,0x887761)
    }
  }
  const path=road(1280431238).map(s.uv).slice(0,8)
  path[3]=[-122.024,-13.361]
  path[4]=[-141.834,-45.188]
  path[5]=[-146.649,-50.631]
  path[6]=[-152.144,-66.55]
  path[7]=[-153.648,-97.441]
  walk(s,curve(path),1.84,'ash')
  const through=road(1204078506).slice(-3).map(s.uv)
  asphalt(s,through,8.89,.208,'edge')
  walk(s,curve([[-82.08,65.379],[-59.39,65.522],[-46.25,65.741]]),2.218,'redPavers')
  const bend=road(1204078494).slice(1).map(s.uv)
  bend[0]=[-81.719,65.384]
  bend[1]=[-86.009,66.185]
  bend[2]=[-88.862,68.178]
  bend[3]=[-90.579,70.986]
  bend[4]=[-90.76,73.439]
  bend[5]=[-90.381,76.174]
  bend[6]=[-89.917,78.927]
  bend.splice(7,0,[-85.243,94.617],[-79.619,115.172],[-69.402,155.171])
  const line=curve(bend)
  walk(s,line,3.544,'redPavers',brick)
  const work=curve([[-91.311,53.328],[-94.552,50.985],[-96.735,46.827],
    [-97.161,40.73]])
  const near=curve([[-81.412,63.574],[-86.612,64.007],[-90.146,66.494],[-92.256,70.409],
    [-92.658,73.348],[-91.774,78.646],[-87.181,95.147],[-81.721,115.443],[-71.158,155.794]])
  lineOfKerbs(s,near,.171)
  lineOfKerbs(s,work,.182)
  const short=curve([[-107.082,45.331],[-105.201,54.301],[-104.795,59.673],[-103.279,67.273],
    [-101.137,74.516],[-98.76,81.184],[-95.58,91.58],[-89.312,115.48],[-73.79,173.079]])
  lineOfKerbs(s,short,.177)
  const grass=road(1204078495).map(s.uv)
  walk(s,curve(grass.slice(4)),2.27,'ash')
  // The shorter straight section steps across the sloping grass.
  const B=curve([[-106.168,52.84],[-106.011,60.032],[-104.613,67.484],[-102.279,74.596]])
  for(let i=1;i<B.length;i++){
    const a=B[i-1],b=B[i],n=Math.ceil(k.dist(a,b)/.777)
    for(let j=0;j<n;j++)s.stripe(between(a,b,j/n),between(a,b,(j+.866)/n),.748,'granite',.216)
  }
  const T=[[-104.292,48.676],[-96.759,46.958],[-94.431,51.256],[-91.101,53.704],[-86.184,54.847],
    [-78.179,54.831],[-78.18,63.354],[-86.624,63.651],[-90.313,66.313],[-92.321,70.59],
    [-92.68,73.681],[-101.3,75.327],[-103.421,67.22],[-104.62,59.62]]
  breakPaint(s,-95.431,59.021,22.58,14.927,.016)
  breakPaint(s,-100.6,72.83,8.061,6.977,-.315)
  s.fill(T,'asphalt',level,0xe8e9ed)
  bars(s,[-92.691,53.497],[-91.4,66.963],[-89.361,54.631],[-88.541,65.024],13,.441)
  s.path([[-85.262,54.817],[-85.263,59.208],[-78.608,59.182]],.167,stripe,.286)
  arrow(s,-82.36,56.619,pi,1)
  arrow(s,-81.259,61.37,0)
  s.path([[-92.066,77.941],[-92.81,74.916],[-92.897,71.947]],.106,ochre,.282)
  k.flush('Upper Road · red walks to the back of Ling',false)
}

function lingVerge(k,s){
  const fill=curve([[-78.731,67.78],[-84.719,67.618],[-87.375,69.347],[-88.52,73.386],
    [-87.218,78.818],[-84.11,89.99],[-74.299,90.742],[-68.177,86.165],[-69.243,72.086]])
  s.fill(fill,'lawn',.111,0xabc082)
  const r=randomStream(194195)
  const garden=curve([[-80.346,67.647],[-85.463,68.092],[-87.895,70.956],
    [-87.871,75.379],[-86.718,79.744],[-84.58,86.975],[-82.37,90.623]])
  s.path(garden,3.738,'basalt',.177)
  for(let i=0;i<garden.length;i++){
    const [x,z]=garden[i]
    groundcover(s,x+.493,z-.082,2.214,1.35,.837,5,.193)
    if(i%3===1)flowers(s,x+.146,z,1.68,1.534,.798,12,[0xc56347,0xe3b258,0xc33257,0xf7c4af])
    if(i%3===0)flax(s,x-.601,z-.53,.185,.791,0xa9bf61)
  }
  for(let i=0;i<10;i++){
    if(i===0||i===1||i===3)continue
    const x=-79.315+i*2.819,z=67.806+r()*.817
    s.tree(x,z,2.493+r()*.39,.25+.46*r(),5)
  }
  for(let i=0;i<10;i++){
    const z=91.428+i*7.655,x=-83.806+(z-91.428)*.271
    s.tree(x,z,3.948+r()*.882,.317+r()*.325)
    if(i%2===1)groundcover(s,x,z,2.934,3.376,.656,15)
  }
  for(const [x,z,r] of [[-83.54,73.686,4.195],[-82.161,80.319,3.207],[-71.659,81.396,3.62],
    [-124.17,28.054,4.08],[-112.073,35.064,5.311],[-91.412,48.22,3.459],[-87.458,45.381,2.189],
    [-127.293,-4.192,4.335],[-130.301,-12.917,3.264],[-109.722,47.436,4.098]])s.tree(x,z,r,.487,2)
  // Low planting on the west side opens the view to Muse's recessed bays.
  const lawn=curve([[-92.428,42.547],[-92.051,46.693],[-89.716,49.763],[-85.136,50.057],
    [-82.133,49.962],[-79.892,48.748],[-78.637,46.27],[-77.64,42.636]])
  s.path(lawn,2.594,'hedge',.814)
  for(let i=1;i<lawn.length;i++){
    const [x,z]=lawn[i]
    s.kerb(lawn[i-1],lawn[i],2.483,-.166,.779,0x41642f)
    groundcover(s,x,z,1.977,2.113,.714,5,.37)
    spray(s,x,z,.918,1.08,.72,0x6b8d39,r()*pi,.921)
  }
  wayfinding(s,-89.975,47.375,-.126)
  wayfinding(s,-87.164,75.794,1.137)
  light(s,-90.016,67.411,-1.518)
  light(s,-91.884,69.685,2.216,true)
  light(s,-72.186,53.642,1.488)
  parking(s,-89.047,85.657,pi-.352,'↑',true)
  const bin=site(k,[...s.p(-87.041,80.407),s.angle+1.417],s.y(-87.041,80.407))
  bin.post(0,0,1.14,.63,.122,.961,0xc48426)
  bin.post(0,0,1.231,.686,.932,1.033,0x453e35)
  bin.post(0,.336,.172,.048,.813,.952,0x352e2b)

  for(const [x,z,a] of [[-143.64,-83.23,pi],[-146.768,-47.781,-.808],[-107.244,-18.12,2.716],
    [-98.5,12.861,pi],[-106.93,35.453,-.151],[-99.596,85.373,.113],[-90.535,119.479,.044],
    [-77.433,134.441,pi-.243],[-85.904,136.66,-.282],[-80.33,155.637,-.282]])light(s,x,z,a)
  k.flush('Ling · street lamps, flowering borders and parking')
}

export function upperCrossings(k,roads){
  const m=site(k,museFrame),road=id=>roads.find(r=>r.osmId===id).pts
  k.art.area('Upper Road')
  facultyTurn(k,site(k,[0,0,0]),road)
  staffCourt(k)
  upperWalk(k,m,road)
  lingVerge(k,m)
  gardenWalk(k,m,road)
}
