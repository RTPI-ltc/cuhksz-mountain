// Teaching A. The glass door, screen beside the stair and counter are
// adjacent views of one panorama (153). The stair opens towards the high
// street, and the dining room towards the lower court (38).
import {handoff} from './handoff.js'
import {room} from './community-rooms.js'
import {pi,signs,arc} from './site.js'
import {edge,metal,milk,frame,concrete} from './envelope.js'
import {beam,column} from './spatial.js'
import {chair,dinerSeat} from './hall-furniture.js'
import {lights} from './sports-fixtures.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {register} from './retail-counter.js'
import {poster} from './poster-art.js'

const stone=0xe2d4b9,black=0x322924,wood=0x66412d,honey=0x995b39,gold=0xb6884d,linen=0xfff4df
const rise=2.951,top=3.396,glassZ=-6.092,opposite=10.71,centerX=3.36
const lowerX=642.78,lowerZ=103.7

// With the two volumes open the structure around them is modelled as
// separate piers, walls and soffits. No retaining wall crosses either door.
function podium(a,s,panes,pot){
  const block=(l,r,b,t,lo,hi,c=stone)=>a.post((r+l)/2,(t+b)/2,r-l,t-b,lo,hi,c,c,0,true)
  block(617.558,663.18,101.637,114.261,2.184,5.049,0xc8bba8)
  block(617.558,644.833,109.836,114.268,-2.408,2.186)
  block(654.282,663.18,109.836,114.268,-2.408,2.186)
  block(617.558,632.278,101.637,109.861,-4.511,2.186)
  block(647.472,663.18,101.637,109.861,-4.62,2.186)
  block(632.275,644.812,101.637,109.801,-.087,2.186)
  const lip=edge(a,[617.612,114.41],[663.179,114.41])
  for(const [l,r] of [[0,27.23],[36.65,lip.w]]){
    lip.bar(l,r,-2.403,2.54,frame,.364,-.344)
    lip.curtain(-1.711,2.451,1,1.421,{left:l+.05,right:r-.02,d:.09,trim:frame,fins:.13})
  }
  lip.bar(0,lip.w,2.137,4.628,concrete,.397,-.241)
  lip.panel(0,lip.w,2.189,4.69,'porcelain',.192,0xeee6e0)
  lip.door(20.96,3.151,3.105,-1.526,4,.531,false)
  for(const x of [617.551,663.196]){
    const a0=[x,101.625],a1=[x,114.41]
    const e=x<650?edge(a,a0,a1):edge(a,a1,a0)
    e.curtain(-1.512,4.617,2,1.51,{trim:metal,d:.08})
  }
  const f=room(s,0,0,0,rise),{post}=f
  // The upper landing of the stair projects through a separate opening
  // in the slab. Its elevation is independent of the main teaching terrace.
  post(6.776,8.464,9.439,4.863,-3.872,-.012,frame)
  f.patch(6.817,8.463,9.406,4.871,'quartz',0,0xd6c3aa)
  // A single high pavement bridges the retaining cut to the street.
  // Carry it under the adjacent entrance and the full-width glass front.
  post(-.221,12.889,32.357,4.558,-3.944,-.114,0xac9d87)
  f.patch(-.221,12.889,32.348,4.546,'granite',-.083,0xd9c9b8)
  f.patch(-.221,14.987,32.348,.121,0xb59e76,-.078)
  post(6.84,8.416,9.424,4.889,3.531,3.719,stone,stone,0,true)
  const gate=651.674-lowerX
  for(const [l,r] of [[2.077,gate-.984],[gate+.994,11.494]]){
    lights(f,panes,[l,opposite],[r,opposite],Math.ceil((r-l)/1.463),.067,3.271,.086,0x463e34,false)
    post((r+l)/2,opposite,r-l,.196,.018,.164,0x473831)
  }
  pivot(room(f,gate,opposite,pi),panes)
  post(6.786,opposite,9.454,.568,3.266,3.866,wood,wood,0,true)
  const brow=edge(f,[2.069,opposite],[11.487,opposite])
  brow.bar(0,brow.w,3.803,4.43,0x603e2c,.641,-.187)
  brow.sign(1.814,8.518,3.305,4.374,'Le Stelle','星想 · 地中海餐厅',{fg:'#ffecd1',bg:'#603e2c',serif:true},.488)
  for(const x of [2.423,4.137,6.931,10.863]){
    post(x,8.451,.124,3.653,3.488,3.549,linen,milk,0,true)
    f.diffuser(x,8.451,3.466,.108,3.55,3.5,2.64,.91)
  }
  post(7.936,6.072,6.914,.232,-.212,3.558,stone)
  const wall=edge(f,[4.478,6.192],[11.429,6.192])
  for(let i=0;i<3;i++){
    const x=.701+1.33*i
    wall.bar(x,x+.937,.893,2.237,black,.051)
    const pt=(u,h)=>wall.l.q(x+u,.056,h)
    poster(s,pt(.041,.922),pt(.893,.922),pt(.893,2.198),pt(.041,2.198),i+2)
  }
  wall.sign(4.571,6.422,1.057,1.841,'←  餐厅','DINING ROOM',{fg:'#562f1c'},.061)
  pot(f,10.89,7.78,.904)
  // Timber skirting and a pair of low upholstered waiting benches.
  for(const x of [2.176,11.385])post(x,8.49,.129,4.373,.021,.166,wood)
  post(7.945,6.245,6.862,.121,0,.183,wood)
  for(let i=0;i<2;i++){
    const x=5.368+i*1.716
    post(x,6.537,1.482,.57,.036,.413,wood)
    post(x,6.537,1.506,.63,.412,.502,0xbd8c6b)
    post(x,6.295,1.506,.117,.496,.789,0xb2836b)
  }
  for(const z of [6.231,9.618]){
    post(2.273,z,.327,.413,.023,.923,wood)
    post(2.277,z,.333,.418,.922,.998,gold)
  }
  // Recesses on the court continue to the outside wall of the arcade.
  const z=glassZ
  const panel=edge(s,[5.366,z],[-14.54,z])
  for(const [l,r] of [[-14.54,-1.012],[1.012,5.356]]){
    const n=Math.ceil((r-l)/4.081)
    for(let j=0;j<n;j++){
      const l0=l+(r-l)*j/n,r0=l+(r-l)*(j+1)/n
      if(j>0)s.post(l0,z,.33,.351,-.401,3.872,stone)
      if(l0>=.994||r0< -2.405){
        panel.bar(5.366-r0,5.366-l0,-.312,3.951,stone,.182,-.12)
        panel.curtain(.079,3.574,1,1.21,{left:5.366-r0+.11,right:5.366-l0-.102,d:.159,trim:frame})
      }else{
        lights(s,panes,[l0,z],[r0,z],3,.127,3.218,.092,frame,false)
        s.post((l0+r0)/2,z,r0-l0,.216,-.133,.154,frame)
      }
    }
  }
  pivot(room(s,0,z),panes)
  s.post(-4.501,z,19.833,.387,3.219,4.117,frame,stone,0,true)
  panel.bar(3.627,7.108,2.639,3.254,0x513628,.398,-.017)
  panel.sign(3.716,7.013,2.672,3.228,'Le Stelle','星想',{fg:'#fff0cb',serif:true},.411)
  s.post(0,z-.242,3.604,.751,-.323,-.059,concrete)
  s.patch(0,z+.671,1.914,1.239,0x5b4233,.022)
}

function ribbed(s,panes,a,b,n,h=top){
  const e=edge(s,a,b),w=e.w/n,{q}=e.l
  for(let j=0;j<=n;j++){
    const x=j*w,r=j===0||j===n?.045:.016
    e.bar(x-r,x+r,0,h,wood,.067,-.036)
    if(!j)continue
    const l=x-w
    panes.push([q(l,0,.052),q(x,0,.052),q(x,0,h-.027),q(l,0,h-.027)])
    for(let m=1;m<9;m++){
      const y=l+w*m/9
      e.panel(y-.004,y+.004,.053,h-.06,m%2?0xeed3a2:0xc79565,.006)
    }
  }
  for(const y of [.044,1.837,2.678,h-.063])e.bar(0,e.w,y,y+.029,wood,.047,-.024)
}
// The slatted ceiling changes direction at the corner above the counter.
// Light coves wrap around the ribbed glass and the back-bar shelves.
function fittings(s,panes,pot){
  const {post,q,k}=s
  const glow=0xffedb7,white=0xfffbf1
  s.post(-3.012,-.164,14.943,11.934,-.463,-.021,0x907b69)
  s.patch(-3.013,-.17,14.926,11.761,'quartz',.001,0xb3967d)
  post(-10.366,-.653,.269,10.964,-.291,3.961,0xefdcc2)
  post(-4.118,3.982,12.527,.29,-.331,3.951,0xe4d6bc)
  post(4.501,-.119,.207,12.184,-.131,3.862,0xe3d2b6)
  post(-4.099,-1.064,12.632,10.166,top,3.699,stone,stone,0,true)
  post(3.464,-2.827,2.692,6.847,top,3.831,stone,stone,0,true)
  // Solid bays between the recessed screens.
  post(-6.398,-4.567,7.678,2.919,-.178,top,stone)
  post(3.704,-4.546,1.577,3.076,-.073,top,stone)
  post(3.713,-3.044,1.668,.274,-.056,top,0xeadcc4)
  post(4.169,-4.554,.722,2.912,-.051,top,0xe9d7b7)
  post(-2.972,-2.393,.833,1.71,-.097,top,stone)
  post(-5.656,-2.478,6.558,1.544,0,top,0xe6cf9f)
  for(let i=0;i<3;i++)ribbed(s,panes,[-8.877+2.177*i,-1.681],[-6.774+2.177*i,-1.681],4)
  ribbed(s,panes,[-2.537,-5.776],[-2.537,-2.04],7)
  ribbed(s,panes,[2.203,.145],[2.203,4.963],9,3.715)
  post(2.196,2.482,.138,4.741,3.229,3.71,wood)
  post(2.192,5.612,.169,1.419,0,3.749,wood)
  post(2.118,2.364,.196,7.422,3.641,6.593,stone)
  post(4.561,3.164,.249,6.232,3.693,6.518,stone)
  for(let j=0;j<2;j++){
    const x=2.834-j*5.245
    post(x,-3.041,.116,5.602,3.283,3.329,glow,linen,0,true)
    s.diffuser(x,-3.286,3.275,.122,4.901,4.097,2.593,.809)
  }
  post(-5.728,-1.491,6.691,.079,3.276,3.326,glow,linen,0,true)
  for(let j=0;j<4;j++)s.diffuser(-8.243+j*1.714,-1.34,3.255,1.559,.063,2.959,2.51,.56)
  post(-.012,-2.366,2.411,7.122,3.331,3.388,0x281d19,black,0,true)
  post(2.822,-1.301,3.261,2.881,3.328,3.377,0x291e19,black,0,true)
  for(let i=0;i<35;i++){
    const z=-5.868+.199*i,r=z< -2.937||z>.114?1.19:4.437
    post((r-1.207)/2,z,r+1.207,.097,3.201,3.345,wood,wood,0,true)
  }
  for(const [x,z] of [[-.382,-4.557],[.27,-.785],[3.124,-1.162],[-3.481,.421],[-6.612,1.843],[-9.493,-.249],[-.612,2.712]]){
    const y=x< -1||z>1.356?3.342:3.182
    column(s,x,z,.093,y,y+.044,white,10)
    post(x,z,.111,.107,y-.018,y+.006,white,white,0,true)
    s.diffuser(x,z,y-.021,.093,.091,3.428,2.909,.931)
  }
  // Two ends of the same short straight flight, with bronze nosings.
  const t=.163,d=4.882,n=17
  for(let i=0;i<n;i++){
    const h=(i+1)*rise/n,z=t+d*(i+.5)/n
    post(centerX,z,2.225,d/n+.006,-.044,h,0x815a3b,0xb28a66)
    post(centerX,t+d*i/n+.011,2.226,.032,h-.045,h+.007,black)
  }
  post(centerX,5.607,2.492,1.159,-.078,rise,0x816a59,0xc3a98a)
  post(centerX,3.321,2.614,5.779,6.403,6.612,stone,stone,0,true)
  for(const z of [1.59,4.553]){
    post(centerX,z,.253,.259,6.374,6.404,white,milk,0,true)
    s.diffuser(centerX,z,6.366,.241,.247,4.336,3.713,.957)
  }
  const a=q(4.338,t,.915),b=q(4.338,t+d,3.864)
  beam(k,a,b,.046,.058,wood)
  for(let j=0;j<8;j++){
    const v=j/7,h=.871+v*rise
    post(4.382,t+v*d,.144,.051,h,h+.055,gold)
  }
  for(const [y,z,r] of [[2.033,-.772,.218],[1.411,-1.178,.145]]){
    const p=arc(0,0,r,r,0,2*pi,19).map(([u,v])=>q(4.34,z+u,y+v))
    for(let i=0;i<p.length;i++)beam(k,p[i],p[(i+1)%p.length],.035,.048,0xd1ad7a)
  }
  // Menu board and two slim fire extinguishers by the glass door.
  const sign=edge(s,[3.363,-2.179],[3.775,-1.639])
  sign.bar(0,sign.w,.071,1.028,0x433024,.07)
  sign.sign(.025,sign.w-.025,.125,.974,'Le Stelle','MENU',{fg:'#fcf3e8',bg:'#343028',serif:true},.088)
  post(3.962,-1.702,.366,.044,.021,.329,wood)
  for(const x of [1.869,2.082]){
    column(s,x,-5.451,.093,.006,.519,0xab2d26,9)
    column(s,x,-5.451,.093,.518,.598,0xb83222,9,.034)
    post(x,-5.451,.133,.044,.596,.671,black)
  }
  pot(s,3.993,-2.285,.982)
  pot(s,1.355,-5.545,.838)
  pot(s,-9.435,-.832,1.167)
  pot(s,-4.949,3.181,.901)
  const exit=edge(s,[-.513,-5.719],[.513,-5.719])
  exit.bar(0,1.026,2.593,2.937,black,.077,-.041)
  exit.sign(.059,.955,2.617,2.916,'安全出口','EXIT',{fg:'#d6ffdf',bg:'#325934'},.045)
}

export function leStelle(a,y,pot){
  const {k}=a
  const s=room(a,lowerX,lowerZ,0,y+.017),{q}=s,panes=[]
  k.art.area('Teaching A · Le Stelle',0.89)
  podium(a,s,panes,pot)
  fittings(s,panes,pot)
  dining(s)
  wineBar(s,panes)
  k.flush('Le Stelle · two entrances, staircase and dining room')
  entranceGlass(k,panes,'Le Stelle · fluted glazing and dining room doors')
  k.passage('Le Stelle · upper door to dining room',q(8.894,14.585,rise-.094),q(8.894,opposite,rise),
    q(8.894,8.224,rise),q(centerX,8.224,rise),q(centerX,5.048,rise),
    q(centerX,.159,.086),q(centerX,-.831),q(.166,-.831),q(.166,1.173))
  k.passage('Le Stelle · court entrance',a.q(633.13,89.152,y),a.q(642.769,89.448,y),
    q(0,glassZ),q(.139,-.819),q(.141,1.179))
}

function roundTop(s,x,z,r,h,c,n=10){
  s.base(arc(x,z,r,r,0,pi*2,n),h,h+.012,c)
}
function setting(s,x,z,a,count=2,long=false){
  const f=room(s,x,z,a),{q,post}=f
  // A pleated undercloth supports a smaller square top cloth.
  const r=long?.779:.463,w=long?1.459:.863,zr=long?.66:.441
  post(0,0,.166,.162,.003,.787,wood)
  post(0,0,w*.782,.535,.009,.048,black)
  let prev
  for(let j=0;j<=32;j++){
    const t=j*pi/16,factor=j%2?.971:1.061
    const uv=(h,k)=>q(Math.cos(t)*r*k,Math.sin(t)*zr*k,h)
    const next=[uv(.797,1),uv(.717,1.034),uv(.167+.024*Math.cos(t*7),factor)]
    if(prev){
      for(let i=0;i<2;i++)s.k.quad(prev[i],next[i],next[i+1],prev[i+1],i?0xcdb393:linen)
      s.k.triangle(prev[0],next[0],q(0,0,.798),linen)
    }
    prev=next
  }
  const P=[[-w/2,-zr],[-w/2,zr],[w/2,zr],[w/2,-zr]]
  for(const [i,p] of P.entries()){
    const b=P[(i+1)%P.length]
    const rim=v=>q(...v,.799),hang=([x,z])=>q(x*1.045,z*1.068,.612)
    const mid=q((p[0]+b[0])*.5,(p[1]+b[1])*.5,.774)
    s.k.triangle(rim(p),rim(b),q(0,0,.801),linen)
    s.k.quad(rim(p),hang(p),mid,rim(b),0xf9f3df)
    s.k.triangle(mid,hang(b),rim(b),0xeadcc3)
  }
  for(const j of signs)for(let i=0;i<count/2;i++){
    const x=(i-(count-2)*.25)*.672,z=j*(zr+.218)
    chair(f,x,z,j===1?0:pi,0x92593d,true)
    dinerSeat(f,x,z,j===1?0:pi,'plate',.403,.831)
    roundTop(f,x,j*(zr-.185),.151,.805,0xd0bca0,12)
    roundTop(f,x,j*(zr-.185),.133,.817,0xf9f6f2,11)
    post(x+.169*j,j*(zr-.181),.013,.219,.803,.822,0x878786)
    column(f,x-.143*j,j*(zr-.357),.039,.806,.883,0xc0b691,7,.047)
  }
  column(f,0,0,.038,.804,.934,0x8c9f82,8,.025)
  post(0,0,.012,.014,.924,1.052,0x507438)
  for(let i=-1;i<=1;i++)column(f,i*.031,.013*Math.sin(i*2),.016,1.018,1.079+.023*Math.cos(i),0xc9463b,6,.038)
}
function dining(s){
  // Opposite pairs of upholstered chairs leave a continuous central aisle
  // between the screens, wider at the foot of the staircase.
  for(const [x,z,yaw] of [[1.496,-4.029,.09],[-1.572,-4.858,-.176],[-1.612,-2.756,.394]]){
    setting(s,x,z,yaw)
  }
  setting(s,1.748,-2.433,pi/2+.152)
  for(const x of [-3.729,-6.843]){
    setting(s,x,-.447,-.052,4,true)
    if(x< -5)setting(s,x,2.393,.149)
  }
  setting(s,-9.021,1.643,pi/2,4,true)
  // Framed still-life prints on the cream wall.
  for(const [ax,az,bx,bz] of [[-10.196,.118,-10.196,-1.087],[-7.797,3.814,-9.168,3.814],
    [2.887,-4.591,2.887,-3.604]]){
    const e=edge(s,[ax,az],[bx,bz]),pt=(x,h)=>e.l.q(x,.069,h)
    e.bar(0,e.w,1.344,2.228,0xb9a378,.037)
    e.bar(.024,e.w-.024,1.371,2.191,linen,.056)
    poster(s,pt(.098,1.46),pt(e.w-.098,1.46),pt(e.w-.098,2.11),pt(.098,2.11),1)
  }
}
function bottle(s,x,z,h,shade,r=.044){
  column(s,x,z,r,h,h+.177,shade,7)
  column(s,x,z,r,h+.177,h+.226,shade,7,r*.418)
  column(s,x,z,r*.418,h+.226,h+.312,shade,7)
  column(s,x,z,r+.002,h+.043,h+.125,linen,7)
  column(s,x,z,r*.491,h+.289,h+.316,gold,7)
}
// +z of the bar is the guest side. The refrigerated display is cut into
// the bar profile with clear fronts over the pastries, cans and bottles.
function wineBar(s,panes){
  const f=room(s,-.689,1.94,pi),{post,q}=f
  const cocoa=0x604331,marble=0x835f47
  post(.439,-.445,4.996,.806,.018,.961,cocoa,marble)
  post(.439,-.051,4.953,.116,.937,1.015,black,0xb29674)
  const front=edge(f,[-2.071,.013],[2.952,.013])
  front.panel(0,5.02,.023,.951,'terrazzo',.012,0x99684c)
  post(-.859,-.042,1.994,.102,.046,.274,cocoa)
  post(-.859,-.023,1.997,.089,.258,.921,black)
  for(const x of [-1.883,.157])post(x,.052,.063,.186,.239,.973,gold)
  for(const y of [.271,.486,.704,.94]){
    post(-.854,.073,2.028,.181,y,y+.023,0xb4a88c)
    if(y>.3)post(-.854,.138,2.014,.019,y-.018,y,0xfff1a2,milk,0,true)
  }
  for(let j=0;j<3;j++)for(let i=0;i<13;i++){
    const x=-1.746+i*.148,y=.292+.216*j
    if(j===2){
      post(x,.086,.119,.111,y,y+.078,i%3?0xb37838:0xf3da96)
      post(x,.09,.107,.093,y+.078,y+.091,i%4?0xffefd3:0x8e5639)
    }else{
      const c=[0xbd4130,0x629249,0xe7ad34,0xa8bbb5][Math.floor(i/4)]
      column(f,x,.077,.046,y,y+.13,j?0xf0cd8d:c,7)
      column(f,x,.077,.043,y+.129,y+.155,0xc8c9c1,7)
    }
  }
  panes.push([q(-1.886,.184,.248),q(.168,.184,.248),q(.168,.184,.945),q(-1.886,.184,.945)])
  post(-.853,.032,2.046,.421,1.015,1.046,black,marble)
  handoff(f,9,-.823,.056,1.046)
  register(f,-1.514,-.176,1.015)
  post(1.817,-.253,1.183,.272,1.015,1.047,black,0xa96b41)
  for(let i=0;i<4;i++)bottle(f,1.393+i*.19,-.261,1.047,i%2?0x284630:0x6b4328)
  const rack=edge(f,[-2.107,-1.883],[2.851,-1.883])
  post(.362,-1.817,4.967,.313,.089,top,wood)
  post(.294,-1.65,4.844,.454,.218,.917,marble,stone)
  post(1.126,-1.501,1.096,.427,.922,1.258,0x48413c,metal)
  for(let i=0;i<5;i++)post(.701+i*.196,-1.278,.119,.037,1.176,1.232,linen)
  for(const x of [-1.069,-.548,.039]){
    post(x,-1.269,.323,.402,.931,1.236,0xbbaa84)
    post(x,-1.251,.337,.411,1.231,1.296,milk)
  }
  for(let j=0;j<4;j++){
    const y=1.4+j*.444
    post(.338,-1.655,4.847,.298,y,y+.036,honey,wood,0,true)
    post(.338,-1.552,4.824,.039,y-.029,y+.003,0xffedb7,linen,0,true)
    for(let i=0;i<9;i++){
      const x=-2.043+i*.511
      post(x,-1.624,.033,.361,y+.015,y+.462,wood)
      if((i+j*4)%9===3)continue
      for(let l=0;l<2+i%2;l++)bottle(f,x+.138+.124*l,-1.598,y+.041,[black,0x2c4c33,0x7c3d27][(i+l+j)%3])
    }
    f.diffuser(.132,-1.501,y-.054,4.431,.046,2.873,1.513,.41)
  }
  post(2.462,-1.593,.781,.271,1.466,3.171,black)
  rack.sign(4.24,4.922,2.704,3.081,'Le Stelle','',{fg:'#e6d2aa',serif:true},.444)
  for(let j=0;j<9;j++)post(2.422,-1.444,.491-.071*(j%3),.014,1.638+j*.104,1.653+j*.104,0xc3b69d)
  // Blackboards, wine cooler and brass base at the end of the service run.
  post(-2.118,-.287,.163,.631,.048,2.471,wood)
  const tag=edge(f,[-2.079,.034],[-1.534,.034])
  tag.bar(0,.54,1.627,2.389,0xe5cda6,.047)
  tag.sign(.031,.506,1.688,2.25,'取餐','PICK UP',{fg:'#742f19'},.061)
  column(f,-2.513,-.309,.201,.017,.059,metal)
  column(f,-2.513,-.309,.039,.058,.69,metal)
  column(f,-2.513,-.309,.161,.668,1.006,metal,11,.21)
  roundTop(f,-2.513,-.309,.19,1.002,0x343537)
  f.diffuser(-.852,.206,.942,1.918,.043,1.561,.79,.418)
}
