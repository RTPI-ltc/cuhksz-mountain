// Teaching A. The glass door, screen beside the stair and counter are
// adjacent views of one panorama (153). The stair opens towards the high
// street, and the dining room towards the lower court (38).
import {dolci,ristorante} from './stelle-room.js'
import {room} from './community-rooms.js'
import {pi,signs,arc} from './site.js'
import {edge,metal,milk,frame,concrete} from './envelope.js'
import {beam,column} from './spatial.js'
import {lights} from './sports-fixtures.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {poster} from './poster-art.js'

const stone=0xe2d4b9,black=0x322924,wood=0x66412d,gold=0xb6884d,linen=0xfff4df
const rise=2.951,top=3.011,glassZ=-6.092,opposite=10.71,centerX=3.059,gateX=1.194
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
  // VR 153 looks straight through the passage under the timber soffit
  // towards a narrow door. The edge of the podium is fixed by the court.
  const z=glassZ
  const panel=edge(s,[5.366,z],[-14.54,z])
  for(const [l,r] of [[-14.54,gateX-.967],[gateX+.967,5.356]]){
    const n=Math.ceil((r-l)/3.811)
    for(let j=0;j<n;j++){
      const l0=l+(r-l)*j/n,r0=l+(r-l)*(j+1)/n
      if(j>0)s.post(l0,z,.33,.351,-.401,3.872,stone)
      if(l0>2||r0< -2.405){
        panel.bar(5.366-r0,5.366-l0,-.312,3.951,stone,.182,-.12)
        panel.curtain(.079,3.574,1,1.21,{left:5.366-r0+.11,right:5.366-l0-.102,d:.159,trim:frame})
      }else{
        lights(s,panes,[l0,z],[r0,z],3,.127,3.218,.092,frame,false)
        s.post((l0+r0)/2,z,r0-l0,.216,-.133,.154,frame)
      }
    }
  }
  const d=room(s,gateX,z)
  pivot(d,panes)
  for(const j of signs){
    d.post(.957*j,0,.083,.21,.007,3.222,black)
    d.post(.551*j,.029,.041,.094,2.529,3.238,metal)
  }
  d.post(0,0,1.98,.189,2.246,2.322,black)
  d.post(0,0,1.98,.189,2.69,2.743,black)
  s.post(-4.501,z,19.833,.387,3.219,4.117,frame,stone,0,true)
  const u=5.366-gateX
  panel.bar(u-1.751,u+1.751,2.639,3.254,0x513628,.398,-.017)
  panel.sign(u-1.66,u+1.66,2.672,3.228,'Le Stelle','星想',{fg:'#fff0cb',serif:true},.411)
  d.post(0,-.242,3.604,.751,-.323,-.059,concrete)
  d.patch(0,.671,1.914,1.239,0x5b4233,.022)
}

function ribbed(s,a,b,n,h=2.902,clear=false){
  const e=edge(s,a,b),w=e.w/n,{q}=e.l
  for(let j=0;j<=n;j++){
    const x=j*w,r=j===0||j===n?.028:.016
    e.bar(x-r,x+r,0,h,wood,.067,-.036)
    e.bar(x-r+.004,x-r+.013,.051,h-.047,gold,.074,-.028)
    if(!j)continue
    const l=x-w
    const points=[q(l,0,.052),q(x,0,.052),q(x,0,h-.027),q(l,0,h-.027)]
    if(clear)s.k.art.skin('leFrost',points,w,h,0xffebb7)
    else s.k.art.skin('leScreen',points,w,h,0xfbe9bc)
    for(let m=1;m<4;m++){
      const y=l+w*m/4
      e.panel(y-.004,y+.004,.053,h-.06,m===2?0x6d4c2c:0x886743,.006)
    }
  }
  for(const y of [.044,1.173,2.273,h-.063])e.bar(0,e.w,y,y+(y===.044?.028:.011),wood,.041,-.023)
}

function lamps(s){
  const {k,post,q}=s,cream=0xffcf82
  // The ceiling changes from plaster to a dark timber trellis above
  // the corner of the bar. There is a real cutout over the stairs.
  post(-5.257,-.214,10.526,11.997,top,3.398,0xedc682,0xf2d3a6,0,true)
  post(1.098,-.165,2.192,11.963,top,3.399,stone,0xf2d3a6,0,true)
  post(3.432,-2.544,2.504,7.434,top,3.377,stone,stone,0,true)
  post(1.146,-.184,2.202,11.807,2.975,3.011,0x1d1613,wood,0,true)
  post(3.099,-2.518,1.864,7.273,2.976,3.011,0x392620,wood,0,true)
  for(let j=0;j<76;j++){
    const z=-5.998+j*.157
    const end=z<1.152?3.976:2.204
    post((end+.074)/2,z,end-.074,.031,2.839,2.978,0x604131,wood,0,true)
    post((end+.074)/2,z,end-.074,.035,2.833,2.844,0xa17854,wood,0,true)
  }
  for(const [x,z,d,a] of [[-3.001,-2.142,4.883,0],[-.105,-4.097,3.811,pi/2],
    [3.791,-3.571,4.857,pi/2],[3.672,-5.843,.497,0],[-5.131,1.025,4.947,0],[-2.62,3.453,4.612,pi/2],
    [-1.651,1.008,1.962,0],[2.144,3.473,4.584,pi/2],[-5.765,-1.389,1.62,pi/2]]){
    const h=x>.2?2.809:2.938
    post(x,z,d,.067,h,h+.073,cream,milk,a,true)
    const P=(u,v)=>q(x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a),h-.009)
    k.fixture(q(x,z,h),[P(-d/2,-.031),P(-d/2,.031),P(d/2,.031),P(d/2,-.031)],3.481,2.715,.811)
    k.art.batten(q(x,z,h-.011),d,s.angle+a+pi/2,.811,1.408)
    k.art.reflector(q(x,z,h),h,d,.073,s.angle+a,.733)
  }
  for(const [x,z] of [[-1.316,.165],[-2.433,.165],[-4.24,.132],[-6.034,.179],[-8.119,-.134],
    [-2.43,3.089],[-2.407,4.783],[1.489,2.043],[.305,-.497],[1.011,-.472],[2.922,-.509],[1.441,4.639],
    [1.329,-3.437],[2.835,-4.746],[.834,-4.839],[-.674,-2.011],[-6.87,-1.457]]){
    const y=x>.046?2.832:2.976
    column(s,x,z,.068,y,y+.031,0x846842,12)
    s.diffuser(x,z,y-.004,.074,.072,2.419,2.582,.873)
    k.art.batten(q(x,z,y-.011),.089,s.angle,1.448,2.091)
  }
  for(const z of [-2.219,5.717])post(-.029,z,.239,.178,2.556,2.783,black)
  post(-.357,.432,.169,.129,2.923,3.009,cream)
  column(s,-.708,-.655,.052,2.949,3.015,cream,14)
}

function screenLanding(s,pot){
  const {k,post,q}=s,t=1.143,d=4.757,n=17
  // The bottom riser is seen through textured glass. Both railing runs
  // and the illuminated ceiling follow the same flight up to the lobby.
  ribbed(s,[2.184,1.169],[2.184,5.911],7,2.921,true)
  post(2.186,3.582,.091,4.897,2.878,3.046,wood)
  post(2.123,5.975,.181,.351,-.068,3.771,wood)
  post(2.132,3.703,.18,4.859,3.032,6.593,stone)
  post(4.56,3.172,.246,6.19,3.283,6.519,stone)
  post(4.278,3.421,.728,5.345,.039,4.247,0xe1c699)
  for(let i=0;i<n;i++){
    const h=(i+1)*rise/n,z=t+d*(i+.5)/n
    post(centerX,z,1.747,d/n+.004,-.044,h,0x815538,0xd6b888)
    post(centerX,t+d*i/n+.011,1.741,.034,h-.04,h+.005,0x3f2c1e)
    post(centerX,t+d*i/n+.027,1.74,.013,h+.005,h+.011,0x553724)
    if(i%2===0)post(2.232,z,.027,.035,h-.082,h+.881,wood)
  }
  post(centerX,5.988,1.919,.186,-.078,rise,0x816a59,0xc3a98a)
  post(centerX,3.59,2.624,5.177,6.403,6.612,stone,stone,0,true)
  for(const z of [1.676,4.553]){
    post(centerX,z,.253,.259,6.374,6.404,milk,milk,0,true)
    s.diffuser(centerX,z,6.366,.241,.247,4.336,3.713,.957)
  }
  for(const x of [2.235,3.799])
    beam(k,q(x,t,1.001),q(x,t+d,rise+.858),.047,.052,wood)
  for(let j=0;j<8;j++){
    const v=j/7,h=.954+v*(rise-.136)
    post(3.864,t+v*d,.124,.026,h,h+.035,gold)
  }
  // On the wall behind the stair there are two shallow circular reveals.
  for(const [y,z,r] of [[2.015,.648,.218],[1.311,.237,.137]]){
    const loop=arc(0,0,r,r,0,2*pi,28).map(([u,v])=>q(3.858,z+u,y+v))
    for(let i=0;i<loop.length;i++){
      beam(k,loop[i],loop[(i+1)%loop.length],.059,.048,i<13?0xffedb5:0xd1a762)
    }
  }
  // End of the low partition, the stainless ice bucket, menu stand
  // and the two separate notices on opposite sides of the corner.
  ribbed(s,[2.186,-.701],[3.914,-.701],3,2.892,true)
  const arrow=edge(s,[1.792,-.931],[1.792,-.549])
  arrow.bar(.003,.375,2.617,2.817,0x1c2019,.054)
  arrow.sign(.012,.367,2.637,2.802,'← 出口 →','',{fg:'#ceffe2',bg:'#154233'},.097)
  for(const x of [.056,.304])arrow.l.post(x,.021,.018,.018,2.816,2.907,metal)
  post(2.377,-.806, .383,.244,.015,1.922,0xb99562)
  post(2.39,-.805,.406,.279,1.914,1.946,black,wood)
  const board=edge(s,[2.172,-.947],[2.172,-.545])
  board.sign(.049,.336,1.207,1.68,'按需点餐','光盘行动',{fg:'#ffeace',bg:'#a73919',border:'#f4d8b7'},.062)
  const small=edge(s,[2.634,-.68],[3.108,-.68])
  small.sign(.026,.444,1.21,1.82,'Le Stelle','星想',{fg:'#32322a',bg:'#e6b04a',serif:true},.071)
  const bucket=room(s,2.099,-1.022)
  column(bucket,0,0,.116,.006,.035,metal,16,.097)
  column(bucket,0,0,.019,.029,.599,0x9b7651)
  column(bucket,0,0,.128,.541,.579,0xbba885,18)
  column(bucket,0,0,.087,.582,.771,0xccb393,18,.109)
  column(bucket,0,0,.119,.77,.785,milk,18)
  column(bucket,0,0,.098,.783,.792,0x443939,18)
  k.art.contact(bucket,0,0,.245,.245)
  const chalk=edge(s,[2.431,-.523],[2.803,-.212])
  for(const m of signs){
    const x=chalk.w/2+.217*m
    for(const a of signs)beam(k,chalk.l.q(x,a*.217,.013),chalk.l.q(x,0,1.092),.025,.033,black)
    chalk.l.post(x,0,.027,.201,.33,.365,black)
  }
  const p=(u,h)=>chalk.l.q(u,(1.092-h)*.199+.033,h)
  k.quad(p(0,.251),p(chalk.w,.251),p(chalk.w,1.086),p(0,1.086),0x262322)
  k.art.sign([p(.018,.718),p(.471,.718),p(.471,.928),p(.018,.928)],'Le Stelle','MENU',{fg:'#f1dbc3',bg:'#292421',serif:true})
  for(let j=0;j<6;j++)beam(k,p(.067,.347+.046*j),p(j%3?.361:.401,.347+.046*j),.008,.009,0xe2c591)
  pot(s,3.463,-.401,.82)
}

function fittings(s,pot){
  const {post,q,k}=s
  k.art.sheen('leStone',2.973,0xffc971,.083,1.03)
  post(-3.012,-.164,14.943,11.934,-.463,-.021,0x907b69)
  post(-3.027,5.838,14.899,.415,-.465,-.017,0x907b69)
  const corners=[[-10.457,-6.063],[-10.457,5.829],[4.441,5.829],[4.441,-6.063]]
  k.art.floor('leStone',corners.map(([x,z])=>q(x,z,.001)),corners.map(([x,z])=>[x-.488,z-.052]),0xffffff,true)
  post(-10.372,-.109,.193,12.104,-.153,3.557,0xdcc193)
  post(-4.159,5.957,12.658,.216,-.105,3.667,0xf4cd84)
  post(4.015,-2.485,.194,7.538,-.193,3.357,0xe8cb99)
  post(-6.492,2.509,7.593,2.743,-.108,3.434,0xe9c689)
  post(-6.421,-4.263,7.739,3.834,-.112,3.279,0xe7cca0)
  post(-1.413,-3.944,2.627,3.468,-.088,3.251,0xe2bd8c)
  post(-1.649,-2.279,2.073,.094,.018,top,0xffdfab)
  // A line of cream plaster returns separates the frosted screens.
  post(2.603,-5.816,.623,.527,-.12,3.107,stone)
  ribbed(s,[-2.385,-2.176],[-.603,-2.176],3)
  ribbed(s,[-5.586,-2.167],[-5.586,-.707],2)
  // A small service door, vents and downlights punctuate the plaster
  // wall behind the counter. The opening beyond is not visible in 153.
  const west=edge(s,[-8.917,1.11],[-2.711,1.11])
  west.bar(3.348,4.427,.014,2.48,0x58311d,.074,.012)
  west.bar(3.397,4.381,.023,2.419,0x89523a,.043,.089)
  west.bar(3.428,4.327,.203,2.397,0xd1a266,.037,.139)
  west.bar(3.934,4.247,1.708,1.889,0x73471e,.014,.183)
  west.bar(3.507,3.557,.969,1.277,gold,.077,.18)
  west.bar(.018,6.183,.017,.082,wood,.014,.002)
  const cabinet=edge(s,[-10.19,.89],[-10.19,-.039])
  cabinet.bar(0,.917,.008,2.479,0x5d4234,.318,.027)
  cabinet.pane(.047,.87,.166,2.389,0xedd5a6,.354,2,4)
  for(let j=0;j<3;j++)cabinet.bar(.031,.9,.59+j*.542,.641+j*.542,gold,.093,.373)
  post(-5.827,-1.459,.201,1.572,.011,2.954,wood)
  post(-5.669,-1.458,.042,1.519,.006,2.932,gold)
  post(-5.648,-1.446,.09,1.572,.008,2.933,0xffdea7)
  ribbed(s,[3.649,-2.28],[3.649,-.754],2)
  post(3.821,-1.525,.31,1.61,-.079,3.018,0xeace95)
  lamps(s)
  screenLanding(s,pot)
  pot(s,2.389,-5.412,1.291)
  pot(s,-5.071,-1.746,.871)
  pot(s,-9.723,-1.469,1.163)
  pot(s,1.961,5.311,.871)
  // Recessed alarm and two low, wall-mounted signal lights.
  post(-.129,5.807,.102,.092,2.249,2.338,0xa32b1e)
  post(-.119,5.806,.152,.117,2.563,2.625,milk)
  post(1.089,5.803,1.536,.095,2.762,2.824,linen)
  s.diffuser(1.089,5.721,2.766,1.539,.063,2.417,1.657,1.135)
  const exit=edge(s,[.716,-5.687],[1.676,-5.687])
  exit.bar(0,.963,2.459,2.707,black,.077,-.041)
  exit.sign(.054,.907,2.482,2.693,'安全出口','EXIT',{fg:'#daffe4',bg:'#1e4132'},.048)
  for(const [x,z] of [[-.276,5.62],[2.026,-5.819]]){
    column(s,x,z,.077,.005,.497,0xac2822,12)
    column(s,x,z,.074,.495,.558,0xbf3421,12,.029)
    post(x,z,.126,.031,.554,.611,black)
  }
}

export function leStelle(a,y,pot){
  const {k}=a
  const s=room(a,lowerX,lowerZ,0,y+.017),{q}=s,panes=[]
  k.art.area('Teaching A · Le Stelle',.912)
  podium(a,s,panes,pot)
  fittings(s,pot)
  ristorante(s)
  dolci(s,panes)
  k.flush('Le Stelle · two entrances, staircase and dining room')
  entranceGlass(k,panes,'Le Stelle · cabinet and dining room doors')
  k.passage('Le Stelle · upper door to dining room',q(8.894,14.585,rise-.094),q(8.894,opposite,rise),
    q(8.894,8.224,rise),q(centerX,8.224,rise),q(centerX,5.924,rise),
    q(centerX,1.153,.151),q(centerX,.552),q(.099,.124),q(-.464,1.983))
  k.passage('Le Stelle · from court steps',q(gateX,-10.332,-.017),q(gateX,glassZ),
    q(gateX,-3.717),q(gateX,-1.337),q(.099,.124))
  k.passage('Le Stelle · inner aisle',q(.099,.124),q(-2.33,.341),q(-6.219,.257))
  k.passage('Le Stelle · beside the case',q(.099,.124),q(.112,1.982),q(.172,3.354))
  k.passage('Le Stelle · court entrance',a.q(633.13,89.152,y),a.q(643.974,89.448,y),
    q(gateX,glassZ),q(gateX,-1.337),q(.099,.124),q(-.464,1.983))
}
