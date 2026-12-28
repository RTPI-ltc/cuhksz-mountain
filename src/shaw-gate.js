// VR 25, at the high end of the drive. The letter faces across the
// driveway. The timber screen faces the interior court at right angles.
import {site,pi,signs,between} from './site.js'
import {edge,concrete,metal,frame,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {groundcover} from './border.js'
import {flowers} from './horticulture.js'
import {parkedBikes} from './bike-park.js'

const linen=0xeeeae3,claret=0x591731,fuchsia=0xb62864,stone=0x716c6e
const brass=0xdea84c,paleblue=0xcaced4
function marquee(s,x,z,Y){
  const {q,k}=s
  const w=.881,H=.969,depth=.421
  const shape=(r,u)=>[[u,-H*r],[w*.121,-H*r],
    ...Array.from({length:19},(_,i)=>{
      const a=-pi/2+i*pi/18
      return [w*.121+w*r*Math.cos(a),H*r*Math.sin(a)]
    }),[w*.121,H*r],[u,H*r],[u,-H*r]]
  const outer=shape(1,-w),inner=shape(.582,-.556*w)
  const pt=([u,v],h)=>q(x+u,z+h,Y+H+v)
  for(let i=1;i<outer.length;i++){
    const l=outer[i-1],r=outer[i],a=inner[i-1],b=inner[i]
    if(Math.hypot(l[0]-r[0],l[1]-r[1])<.001)continue
    for(const h of [0,-depth])k.quad(pt(l,h),pt(r,h),pt(b,h),pt(a,h),h===0?fuchsia:claret)
    for(const [A,B] of [[l,r],[a,b]])k.quad(pt(A,0),pt(A,-depth),pt(B,-depth),pt(B,0),claret)
    for(const [A,B] of [[l,r],[a,b]])beam(k,pt(A,.016),pt(B,.016),.019,.019,0xdf6292)
  }
  // Individual warm circular bulbs set just proud of the face.
  const mid=shape(.791,-.778*w)
  for(let i=1;i<mid.length;i++){
    const a=mid[i-1],b=mid[i]
    if(i>2&&i<21&&i%2===0)continue
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.248)
    for(let j=0;j<n;j++){
      const [u,v]=between(a,b,j/n)
      for(let t=0;t<7;t++){
        const p=j=>pt([u+.029*Math.cos(j*pi*2/7),v+.029*Math.sin(j*pi*2/7)],.024)
        k.triangle(pt([u,v],.049),p(t),p(t+1),0xffe6a3)
      }
    }
  }
}

// A convex traffic mirror next to the hydrant and planter.
function mirror(s,x,z,h){
  const {k}=s
  const t=site(k,[...s.p(x,z),s.angle-.439],h)
  column(t,0,0,.058,-.186,2.658,0xebe9e3,9)
  column(t,0,0,.112,-.04,.175,0x686a67,9)
  const p=(i,r,a)=>t.q(r*Math.cos(i*pi/14),a,2.723+r*Math.sin(i*pi/14))
  for(let j=0;j<28;j++){
    for(const [r,R,d,D,c] of [[.489,.442,.164,.214,0xba752d],[.442,.398,.214,.212,brass],
      [.399,.233,.213,.25,j<14?0x7990a1:0x8a7870],[.488,.389,.165,.061,0xb27f57]]){
      k.quad(p(j,r,d),p(j+1,r,d),p(j+1,R,D),p(j,R,D),c)
    }
    k.triangle(p(j,.234,.249),p(j+1,.234,.249),p(0,0,.288),j<14?0x9fadb5:0x6d7270)
    k.triangle(p(j,.39,.061),p(j+1,.39,.061),p(0,0,.011),0x6b6b6b)
  }
}
function letterCourt(s,g){
  const {post}=s
  post(159.328,-116.085,4.581,1.09,-1.314,-.282,stone,concrete)
  const front=edge(s,[157.057,-115.541],[161.622,-115.541])
  front.panel( .016,4.543,-1.163,-.285,'basalt',.012,0xb59fa6)
  post(159.326,-115.794,4.633,.604,-.318,-.246,concrete)
  marquee(s,159.796,-116.134,-.249)
  groundcover(s,159.34,-116.351,4.089,.472,.694,66,-.244)
  post(159.378,-116.502,3.993,.474,-.23,.126,0x648037,0x97a747)
  for(let i=0;i<19;i++)post(157.635+.195*i,-116.441,.201,.262,.059,.212+.061*Math.cos(i*5),0x6a8729,0x86a43f)
  for(const [r,b,y] of [[.156,-.104,.167],[.105,.154,.721],[.143,.611,.712],[.115,.708,.776],[.047,.766,.863]])
    column(g,156.852,-114.936,r,b+.178,y+.178,0xb12d2b,10)
  g.post(156.852,-114.936,.491,.12,.626,.776,0xbe382f)
  for(const m of signs)g.post(156.852+.233*m,-114.936,.069,.169,.61,.789,0x8c2526)
  mirror(s,156.358,-115.561,63.052)
  column(g,152.229,-119.269,.067,.167,3.133,metal,8)
  const sign=edge(g,[151.951,-119.24],[152.521,-119.24])
  sign.sign(.013,.558,2.38,3.136,'P','',{bg:'#26709a',fg:'#f9f7db',font:'700'},.073)
  parkedBikes(g,[162.137,-116.032],[162.765,-115.991],2,.247,80)
}

export function westGate(s,g){
  const {post,k}=s,top=12.726
  // Keep the inside of the high portal and both ends of the staircase
  // open. Only the narrow slab on the east side spans the balconies.
  post(161.439,-118.217,8.348,4.187,top-.421,top,linen,milk,0,true)
  post(157.539,-116.456,.683,.678,-1.669,top,linen)
  post(157.529,-116.456,.714,.712,-1.498,.279,0x79777b)
  post(165.274,-116.652,.407,.615,-.981,top-.043,milk)
  post(158.52,-123.336,2.524,6.166,top-.45,top,linen,milk,0,true)
  post(164.369,-133.858,2.685,28.357,12.116,12.508,linen,milk,0,true)
  post(160.558,-123.371,2.822,6.135,12.118,12.514,linen,milk,0,true)
  // The screen runs along the western flank of the landing. In 94b
  // it recedes into the distance. In 25f we see just the thin edge.
  const x=157.317,z=-126.64,Z=-121.025
  for(const u of [z,Z])post(x,u,.591,.496,-.193,top,linen,milk)
  for(const h of [.288,3.184,top-.23])post(x,(Z+z)*.5,.61,Z-z,h-.227,h+.227,linen,milk)
  for(let j=0;j<13;j++){
    const v=z+.459+j*.394
    post(x-.041,v,.413,.114,.506,3.123,0x8b542f)
    post(x-.041,v,.441,.129,3.287,top-.187,0x9a6643)
  }
  const e=edge(s,[x-.329,z],[x-.329,Z])
  e.sign(1.121,3.81,1.113,2.113,'逸夫書院','SHAW COLLEGE',{bg:'#f7ecd3',fg:'#895331',font:'700'},.025)
  // The south apron is sloped. The court, all treads and the landings
  // behind the letter are level independently of that grade.
  g.patch(160.522,-117.687,12.163,6.252,'courtPavers',.212,0xf0ecee)
  g.fill([[153.536,-118.398],[154.063,-115.912],[155.091,-114.579],[157.197,-114.045],
    [163.723,-113.962],[167.623,-114.072],[167.669,-117.844]],'courtPavers',.222,0xe1dedc)
  const walk=[[153.479,-119.229],[153.898,-116.517],[154.636,-115.499],[155.771,-114.831],
    [157.591,-114.508],[164.407,-114.392],[172.252,-114.133]]
  g.fill([[150.9,-118.724],[153.636,-119.229],...walk.slice(1),[172.264,-111.819],[151.112,-111.872]],'asphalt',.182)
  g.path(walk,.247,0xc2c3c3,.25)
  const yellow=[[153.443,-119.18],[153.498,-116.584],[154.146,-115.126],[155.433,-114.543],
    [156.481,-114.212],[156.617,-113.844],[156.279,-113.538],[154.11,-113.013],[153.114,-112.446]]
  for(const j of signs)g.path(yellow.map(([u,v])=>[j<0?u:320.892-u,v]),.076,0xe5c659,.251)
  // Low granite curb turns into two risers before the return flight.
  for(const [i,u] of [165.892,165.511,165.131].entries()){
    post(u,-117.961,.39,1.876,-1.185,-.282+.146*i,stone,0xcfcbce)
  }
  for(const [j,z] of [-115.166,-115.489,-115.812,-116.135,-116.458,-116.781].entries())
    post(164.058,z,1.784,.333,-1.285,-.755+.147*j,stone,0xd3d1ce)
  letterCourt(s,g)
  westStreet(s,g)
  k.flush('Shaw west · D letter, screen, sign and bent approach')
}

function westStreet(s,g){
  const drive=[[133.522,-109.482],[151.338,-109.165],[159.268,-109.178],[165.142,-109.112],
    [177.134,-109.141],[185.312,-108.71],[188.533,-106.261],[190.52,-100.472],[189.126,-94.659],[202.784,-94.72]]
  g.path(drive,8.882,'asphalt',.176)
  g.fill([[156.5,-110.881],[165.412,-110.874],[176.952,-109.992],[177.05,-106.014],
    [167.452,-105.838],[165.673,-105.317],[161.882,-103.061],[161.063,-99.871],[153.092,-100.693]],'asphalt',.179)
  const bow=[[161.147,-99.862],[161.613,-101.236],[162.924,-103.098],[164.682,-104.048],[166.687,-104.411],[174.77,-104.366]]
  g.path(bow,.195,0xebebe8,.263)
  for(const u of [166.721,170.124,173.62])g.post(u,-112.969,2.841,.84,.218,.838,0x8c827f,0xababaf)
  for(const u of [166.721,170.124,173.62])groundcover(g,u,-112.969,2.841,.911,.567,29,.858)
  for(const m of signs){
    const u=177.719+3.789*m
    g.post(u,-109.871,.264,.242,-.06,.55,0xb5b6b7)
    g.post(u,-109.871,.31,.288,.544,.601,0xececec)
  }
  for(const z of [-106.749,-111.29]){
    const x=169.43,v=z<-109?1:-1
    g.patch(x,z,2.292,.206,0xf5efd9,.236)
    g.fill([[x+v*1.981,z],[x+v*.682,z-.437],[x+v*1.018,z],[x+v*.682,z+.437]],0xf5efd9,.243)
  }
  // The view back towards C shows an unbroken asphalt fork between two
  // raised planting strips. The west arm stops against a white fence.
  g.path([[157.013,-108.141],[155.332,-99.393],[154.331,-91.821],[154.328,-84.916]],9.466,'asphalt',.214)
  g.path([[124.557,-109.317],[138.038,-109.422],[152.433,-109.111]],9.272,'asphalt',.226)
  g.fill([[151.378,-107.722],[162.448,-107.535],[161.374,-101.12],[159.463,-95.451],
    [155.116,-96.217],[151.212,-103.314]],'asphalt',.217)
  g.path([[151.234,-103.621],[151.103,-99.461],[150.434,-93.237],[150.361,-88.183]],.083,0xe9e5e1,.24)
  g.path([[161.001,-101.593],[159.978,-99.114],[159.438,-92.242],[159.312,-87.841]],.079,0xe9e5e1,.24)
  g.patch(124.562,-109.339,3.826,10.469,'paving',.247)
  g.patch(145.616,-104.759,9.216,1.625,'paving',.237)
  g.patch(151.251,-99.022,1.269,8.271,'paving',.242)
  g.path([[127.282,-108.787],[144.693,-109.116],[149.003,-111.526],[150.211,-119.536],
    [150.413,-129.615],[149.615,-137.826]],6.477,'courtPavers',.181,0xdad2ca)
  const P=[[124.668,-113.403],[124.381,-105.42],[133.238,-104.226],[148.175,-104.103],[149.621,-103.482],[150.451,-102.603],[150.817,-98.32],[150.81,-89.677]]
  for(let i=1;i<P.length;i++){
    g.kerb(P[i-1],P[i],.125,.201,.355,0x9a9ea3)
    const n=Math.ceil(g.k.dist(P[i-1],P[i])/2.3)
    for(let j=0;j<n;j++)g.post(...between(P[i-1],P[i],j/n),.078,.082,.276,1.44,linen)
    for(const h of [.339,1.364])g.kerb(P[i-1],P[i],.073,h,h+.077,0xebe9e4)
    const m=Math.ceil(g.k.dist(P[i-1],P[i])/.14)
    for(let j=0;j<m;j++)g.post(...between(P[i-1],P[i],j/m),.033,.033,.339,1.413,0xa6a8ae)
  }
  for(const [x,z] of [[125.114,-107.162],[125.21,-111.63],[131.563,-105.266],[137.694,-104.925],[143.43,-104.687],[148.112,-104.955],[151.873,-100.283],[151.883,-95.791],
    [135.761,-113.46],[145.916,-114.057]]){
    g.post(x,z,2.162,.826,.188,.881,0x7e4030,0x663c20)
    for(let j=0;j<9;j++)g.post(x+.234*j-.935,z+.419,.176,.046,.213,.833,j%2?0x965634:0x8c4c2c)
    flowers(g,x,z,2.183,.872,1.149,21)
  }
  for(const [x,z,r] of [[138.691,-102.53,2.223],[143.017,-101.067,2.154],[148.704,-96.221,2.471],[163.162,-96.274,1.935],
    [161.723,-100.277,2.311],[165.107,-94.713,2.416],[181.181,-101.469,2.665]]){
    g.tree(x,z,r,.178,2)
    groundcover(g,x,z,2.917,2.164,.907,13,.202)
  }
  g.path([[161.77,-100.912],[164.258,-103.009],[171.728,-103.211],[174.422,-103.102]],2.007,'paving',.206)
  for(const u of [163.922,165.838,167.741,169.633,171.508]){
    g.kerb([u,-102.098],[u+1.899,-102.084],.747,.21,.889,0x674939)
    groundcover(g,u+.929,-102.101,2.041,1.122,.798,16,.904)
  }
  for(const z of [-101.118,-93.741]){
    const u=161.883
    column(g,u,z,.077,.059,6.819,paleblue,9)
    g.post(u+.367,z,.968,.171,6.721,6.882,0x999fa1)
  }
}
