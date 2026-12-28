// Lower plaza. In 181 the painted court sits between the long covered
// walk on the west and B's undercroft. The wordmark is at the north tip.
import {arc,pi,signs} from './site.js'
import {frame,edge,metal,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {wordmark} from './haroma.js'
import {flowers,flowerTrough,azalea} from './horticulture.js'

const stone=0xb0a79b,white=0xe8e9e6,green=0x39614f,steel=0x74727a
function sportsMat(s){
  const {patch,post,k,q}=s
  patch(0,0,11.491,18.985,0x5184b0,.19)
  patch(0,0,10.093,17.429,0x2b688e,.198)
  for(const j of signs){
    const z=8.388*j
    patch(j*4.704,0,.068,16.855,white,.211)
    patch(0,z,9.49,.076,white,.212)
    patch(0,6.152*j,3.961,4.431,0x4283ae,.205)
    for(const i of signs)patch(i*1.964,6.173*j,.059,4.486,white,.213)
    patch(0,3.97*j,3.941,.061,white,.211)
    s.path(arc(0,3.96*j,1.479,1.479,0,2*pi,32),.054,white,.21,true)
    post(0,z+j*.634,.151,.188,.186,3.018,0x314452)
    beam(k,q(0,z+j*.632,2.19),q(0,z-j*.85,3.277),.139,.146,frame)
    post(0,z-j*.89,1.699,.066,2.949,4.026,0xb8c9d1)
    for(const i of signs){
      post(.812*i,z-j*.918,.058,.057,2.947,4.01,milk)
      post(.297*i,z-j*.945,.044,.044,3.19,3.624,milk)
      post(0,z-j*.95,.647,.043,3.385+.219*i,3.438+.219*i,milk)
    }
    const p=(i,r,y)=>q(r*Math.sin(i*pi/7),z-j*1.23+r*Math.cos(i*pi/7),y)
    for(let i=0;i<14;i++){
      beam(k,p(i,.227,3.221),p(i+1,.227,3.221),.024,.024,0xd26231)
      for(const t of signs)beam(k,p(i,.222,3.211),p(i+2*t,.134,2.874),.008,.008,0xc2c5c6)
    }
  }
  s.path(arc(0,0,1.356,1.356,0,2*pi,32),.081,white,.212,true)
  patch(0,0,9.444,.067,milk,.211)
  return k.flush('Harmonia · two hoops, painted court and netting')
}

// Green mat and inlaid lines in the dated outdoor photograph.
function earlierMat(s){
  const {patch,k}=s
  patch(0,0,11.446,18.873,0x407964,.181)
  patch(0,0,11.252,18.697,0x36826d,.19)
  for(let i=0;i<2;i++){
    const x=-2.658+i*5.316
    patch(x,0,4.962,15.661,0x297365,.197)
    for(const j of signs){
      patch(x+2.441*j,0,.061,15.631,white,.204)
      for(const t of [2.331,6.812,7.773])patch(x,t*j,4.891,.052,white,.208)
      patch(x+2.017*j,0,.034,15.614,white,.21)
      patch(x,5.022*j,.039,5.362,white,.213)
    }
    patch(x,0,4.885,.073,white,.213)
  }
  const mesh=k.flush('Harmonia · green sports mats')
  mesh.removeFromParent()
  return mesh.geometry
}

function tunnel(s){
  const {q,k,post}=s
  const spans=9,length=spans*2.918
  const rib=(v,j)=>q(1.898*Math.cos(j*pi/10),v,2.586+Math.sin(j*pi/10)*.697)
  for(let j=0;j<10;j++){
    const pts=[rib(-.051,j),rib(length+.065,j),rib(length+.065,j+1),rib(-.051,j+1)]
    k.art.put('hedge',pts,[[0,j/5],[14,j/5],[14,(j+1)/5],[0,(j+1)/5]],0xe8e9ce,[[0,1,2],[2,3,0],[0,2,1],[2,0,3]])
  }
  for(let i=0;i<=spans;i++){
    const z=i*2.918
    for(const t of signs){
      post(1.88*t,z,.087,.093,.071,2.696,steel)
      post(1.893*t,z,.178,.181,.139,.347,0x878279)
    }
    for(let j=0;j<10;j++)beam(k,rib(z,j),rib(z,j+1),.066,.072,metal)
    if(i<spans&&i%3!==0)s.bench(-1.077,z+1.498,-pi/2)
    if(i%2)continue
    post(0,z,.031,.036,2.882,3.238,0x606f62)
    column(s,0,z,.131,2.674,2.936,0xebe1ac,10,.146)
  }
  for(let j=-2;j<=2;j++){
    const x=j*.724,y=2.545+.643*Math.cos(j*.425)
    post(x,length*.5,.045,length+.131,y-.052,y+.008,0x535852)
    for(let i=0;i<49;i++)post(x,.116+i*.538,.066,.071,y-.113,y-.053,j%2?0x7595bf:0xf8dc87)
  }
  k.flush('Harmonia · pergola ribs and festoon lights')
}

function kiosk(s){
  const {post,patch}=s
  post(0,0,6.191,2.639,.176,3.113,0xe1e3e2)
  post(0,0,6.332,2.807,3.079,3.254,0xe7e8e4,white)
  const e=edge(s,[-3.087,1.343],[3.087,1.343])
  e.pane(1.486,6.071,.278,2.911,0xaab8c1,.042,5)
  for(let j=0;j<5;j++){
    const a=1.481+j*.919
    e.bar(a,a+.036,.245,2.936,white,.096,.037)
    e.panel(a+.122,a+.767,.418,1.079,0xd8d6ce,.08)
  }
  e.bar(1.489,6.056,1.537,1.653,white,.121,.093)
  e.sign(.197,1.315,1.457,2.452,'H','HARMONIA',{fg:'#4c8ac0',font:'900'},.141)
  for(let j=0;j<22;j++)post(-2.897+j*.272,0,.081,2.725,3.233,3.302,0xd5d7d5)
  patch(0,1.533,6.379,.526,'granite',.184)
}

function plazaLamp(s,x,z,a=0){
  const f=room(s,x,z,a)
  column(f,0,0,.101,.131,4.811,0x686b6d,10,.073)
  column(f,0,0,.127,.131,.572,steel)
  for(let i=0;i<3;i++)f.post(-.283+.24*i,0,.07,.107,.271,4.905,metal)
  f.post(-.043,0,.586,.127,4.783,4.971,0xbfc5c5)
  f.post(-.036,0,.546,.121,4.673,4.77,milk)
}

export function harmoniaGarden(a){
  const {k,post,patch}=a
  post(1.212,-20.333,57.67,34.823,-1.968,.082,0x998b79)
  patch(1.212,-20.333,57.666,34.829,'harmoniaStone',.128)
  post(-2.673,14.614,54.584,44.985,-1.232,.099,stone)
  patch(-2.682,14.621,54.573,44.987,'harmoniaStone',.142)
  for(const x of [-18.091,8.974])patch(x,-23.077,.152,19.637,'louver',.155)
  for(const z of [-32.748,-28.867])patch(-4.887,z,31.096,.157,'louver',.156)
  a.stripe([-18.025,-25.981],[-27.556,-26.019],.193,'louver',.165)
  patch(-10.854,-2.249,12.075,28.375,'lawn',.179,0x99ad69)
  post(-9.666,-16.219,10.639,2.925,.098,.227,stone,0x849357)
  patch(-9.641,-16.197,10.588,2.825,'lawn',.242,0xa3ba7d)
  wordmark(a)
  const bed=room(a,-4.987,-14.49)
  bed.post(-5.117,10.012,11.013,19.778,-.019,.179,green)
  bed.patch(-5.137,10.039,10.987,19.821,'lawn',.194,0x9db476)
  for(let n=0;n<7;n++){
    const z=-13.576+2.847*n
    post(-5.783,z,1.245,2.926,.162,.881,0x394b2b)
    patch(-5.773,z,1.248,2.918,'hedge',.907,0xa7c477)
  }
  for(let i=0;i<9;i++){
    const z=-14.63+i*2.419
    post(-4.414,z,.621,.627,.132,.736,0x8b4033)
    patch(-4.413,z,.643,.654,'hedge',.761)
    flowers(a,-4.412,z,.591,.553,.769,9)
  }
  for(const [x,z,r] of [[-9.324,-13.587,2.528],[-8.144,-8.351,2.921],[-13.411,-8.43,2.166],
    [-11.432,-2.414,3.144],[-8.714,1.454,2.981],[-11.695,5.868,2.763]])a.tree(x,z,r,.398,5,.182)
  const way=edge(a,[-5.233,-14.09],[-5.233,-16.688])
  post(-5.223,-15.412,.16,.149,.124,3.483,white)
  way.bar(.054,2.532,2.811,3.292,0xdabc43,.109)
  way.sign(.142,2.492,2.852,3.232,'祥波書院   →','',{fg:'#60482a',bg:'#efce46'},.149)
  for(const [x,z] of [[-17.52,-28.644],[8.611,-28.762],[8.538,-14.638],[-4.511,8.442],[-4.417,29.14]])plazaLamp(a,x,z)
  for(const x of [-16.376,-14.643,-13.129])flowerTrough(a,x,-33.298,1.47,.654,.183)
  for(let i=0;i<6;i++)azalea(a,-4.171,12.036+i*3.984,.274)
  a.rail([-19.654,-15.811],[-19.592,8.871],.185,1.024,green)
  for(const [x,z,r] of [[-27.511,1.587,3.142],[-28.736,9.787,3.34],[-28.534,18.342,3.592],
    [-27.432,25.739,2.948],[-20.117,6.604,2.978],[-30.941,27.4,2.643],[-22.143,10.537,1.798],
    [17.48,-9.849,3.481],[19.471,-25.123,3.831],[20.081,-16.432,3.72],[24.228,-19.13,3.717]]){
    a.tree(x,z,r,.364,5,.165)
  }
  k.flush('Harmonia · planted approach and wayfinding')
  kiosk(room(a,-19.141,-18.383,pi))
  tunnel(room(a,-22.046,-17.84))
  const court=room(a,-11.774,20.766)
  const archive=earlierMat(court)
  sportsMat(court).periodGeometry=archive
}
