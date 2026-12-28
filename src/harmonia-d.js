// Second floor on the hill side of Harmonia. The studio windows look
// out on grass at almost sill height. The wing's position is surveyed.
// The return, the hillside terrace and the shared stair are estimates.
import {pi,signs} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {partition,room} from './community-rooms.js'
import {beam} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {stair} from './teaching.js'
import {threshold,windowWall,paint,wood} from './harmonia-rooms.js'
import {spray} from './horticulture.js'
import {randomStream} from './random.js'
import {musicRoom,rehearsal,woodLining,smallLibrary} from './harmonia-music.js'
import {dance,lightsAbove} from './harmonia-dance.js'

const level=3.884,ground=.17
const rise=level-ground
const frames=[
  // ID, title, x, z, L, R, door, heading, soffit, bays, furniture
  [206,'形体室',5.596,84.112,-7.042,4.807,-6.105,78,2.814,
    [[-6.862,-2.495,4,.052,2.759,1.035],[-1.971,4.639,6,.051,2.759,1.033]],dance],
  [207,'乐队排练室',16.074,83.624,-3.124,3.297,2.485,-86,2.877,
    [[-2.992,3.155,6,.046,2.839,2.474]],rehearsal],
  [208,'钢琴室',21.273,83.624,-1.234,1.919,-.486,82,2.833,
    [[-1.088,1.789,3,.046,2.789,2.468]],musicRoom],
  [209,'钢琴室',24.686,83.624,-1.138,2.031,1.252,-84,2.833,
    [[-1.024,1.901,3,.046,2.789,2.468]],musicRoom],
  [202,'自习室',30.543,83.624,-4.724,4.573,-3.877,86,3.077,
    [[-4.353,-.346,4,.042,2.958,2.488],[.296,4.103,4,.043,2.957,2.487]],smallLibrary],
]

function entry(s){
  const {post,k}=s
  const g=room(s,0,0,0,ground)
  const panes=[]
  // The door is tucked behind the two rows of piers. The first few
  // treads can be seen from outside, through this pair of glass leaves.
  post(30.43,68.969,7.694,26.034,-.225,ground-.013,0xaca7a2)
  s.patch(30.43,68.969,7.71,26.068,'ash',ground,0xddd9d3)
  post(30.351,60.374,7.256,8.377,-.372,3.727,paint)
  post(30.351,78.791,7.257,6.338,-.288,3.623,paint)
  const doors=partition(g,panes,[26.623,55.998],[26.623,81.991],3.314,
    [[11.072,2.496,'',glassPair('Harmonia D foyer',87,{frame:0x707475,warning:true})]],false,2.588,frame)
  partition(g,panes,[34.275,81.989],[34.275,56.017],3.314,[],false,2.588,frame)
  for(const z of [55.996,81.994])partition(g,panes,[26.627,z],[34.274,z],3.318,[],false,2.581,frame)
  doors.bar(9.63,12.514,2.681,3.118,0x254663,.153,-.03)
  doors.sign(9.742,12.413,2.713,3.067,'祥波书院　D 座','HARMONIA  ·  BLOCK D',{bg:'#254663',fg:'#f8f7ef'},.145)
  entranceGlass(k,panes,'Harmonia D · glazed entry under the wing')
  post(30.273,70.423,3.269,5.948,-.16,.158,0xb6b8b7)
  for(const x of [26.735,34.17])for(const z of [56.014,61.089,73.772,81.956])
    post(x,z,.443,.482,-.232,3.712,paint)
  k.threshold(g.q(26.623,67.07,.016),s.angle+pi/2,2.365)
  stair(s,30.201,68.241,ground,rise,7.329,2.581,pi/2,0x91989b)
  k.passage('Harmonia · D court to stair',s.q(18.588,71.226,.158),s.q(23.43,67.07,.169),
    s.q(26.623,67.07,.183),s.q(30.201,67.07,.177),s.q(30.201,68.369,ground+rise/21),
    s.q(30.201,75.635,level+.009),s.q(30.201,78.132,level+.009))
  for(const x of [28.676,31.726]){
    post(x,71.881,.201,7.268,0,level+2.927,paint)
    post(x+(x<30?-1:1)*.828,70.214,1.666,10.731,3.645,level,paint,paint,0,true)
    post(x+(x<30?-1:1)*.836,70.216,1.709,10.724,level,7.316,paint)
  }
  post(30.201,66.125,3.275,2.575,3.272,level+.043,paint,paint,0,true)
  post(30.201,66.347,3.116,3.063,level,7.388,paint)
  post(30.181,71.852,3.171,7.562,6.956,7.278,paint,paint,0,true)
  for(const z of [67.183,71.732,74.658]){
    const t=z<68?3.166:6.888
    post(30.203,z,1.67,.122,t,t+.096,0xb7bbbd)
    s.diffuser(30.203,z,t-.009,1.628,.111,3.647,t-.032,1.161)
  }
  k.flush('Harmonia D · foyer and covered stairway')
}

function passage(s){
  const {post,k}=s
  // Room windows face the retaining garden, opposite the dormitory side.
  post(18.063,81.45,34.89,11.761,-.267,-.008,paint,paint,0,true)
  post(12.693,75.208,24.137,.721,-.267,-.009,paint,paint,0,true)
  s.patch(18.074,78.24,34.863,4.492,'ash',.007,0xd0d4d7)
  post(14.654,76.186,27.952,2.143,-.02,3.362,0xecf0ef)
  post(33.5,76.572,3.66,1.462,-.014,3.344,paint)
  post(18.063,78.892,34.89,3.278,2.953,3.387,paint,paint,0,true)
  for(const x of [.716,35.388])post(x,81.144,.176,12.448,-.022,3.455,paint)
  for(const x of [12.701,19.277,22.571,25.902])
    post(x,83.798,.156,6.838,-.019,3.397,paint)
  for(const [x,X] of [[.892,28.539],[31.851,35.29]]){
    post((x+X)/2,77.269,X-x,.069,.932,1.022,wood)
    post((x+X)/2,77.264,X-x,.065,.081,.169,0x7b7774)
    for(let u=x+.25;u<X-.103;u+=1.482)post(u,77.264,.041,.041,.822,.945,metal)
  }
  for(let j=0;j<9;j++){
    const x=2.578+3.741*j
    post(x,78.785,1.36,.104,2.819,2.951,0xd9dddb)
    s.diffuser(x,78.785,2.811,1.353,.104,3.6,2.805,.881)
  }
  const e=edge(s,[14.827,77.312],[22.846,77.312])
  e.bar(1.166,3.382,1.271,2.022,0x395370,.062,-.057)
  e.sign(1.198,3.359,1.677,1.964,'D206 – D209　←','',{bg:'#2c4962',fg:'#f7f5f0'},.013)
  e.sign(1.198,3.359,1.311,1.638,'D202　→','',{bg:'#2c4962',fg:'#fce09c'},.013)
  k.flush('Harmonia D · passage and handrail')
}

function garden(s){
  const {post,k,q}=s
  const rng=randomStream(209210)
  // A narrow raised lawn reaches the natural slope. Keep the light
  // wells and vertical strips in front of the bamboo visible from inside.
  post(17.942,90.416,35.418,6.323,-4.228,-.106,0xb2ad9f)
  s.patch(17.953,90.427,35.386,6.321,'lawn',-.087,0xc6df9c)
  post(18.047,87.619,35.018,.442,-.127,-.033,0xc2bcae)
  post(17.934,93.076,35.403,.157,-.093,.218,0xafa697)
  for(const x of [1.031,6.432,10.479,15.349,19.309,24.87,30.25,34.265]){
    post(x,92.496,.29,.29,-.203,.564,0x53514c)
    post(x,92.496,.254,.248,.556,.768,0xece4ca)
    post(x,92.496,.301,.286,.771,.802,0x57534c)
  }
  for(let j=0;j<201;j++){
    const x=.486+j*.173+.075*rng(),z=93.657-rng()*.49
    const d=rng()*.429-.222,t=2.911+rng()*2.26
    const tone=[0x526b34,0x3f5b2e,0x6a7e3c,0x496934,0x78894c]
    beam(k,q(x,z,-.084),q(x+d,z+.091,t),.024,.023,j%3?0x879146:0xa9ad60,.014,.012)
    if(j%3===0)post(x,z,.035,.035,.568,.625,0x676d39)
    for(let a=0;a<4;a++)spray(s,x+d*.69,z,(a+.5)*t/4+.28*rng(),1.092,1.622,tone[(j+a)%5],rng()-.473,-.27+rng()*.437)
  }
  // The old generalised canopy includes a crown centred just behind
  // D208. Replant seeds in this strip on the uphill side of the screen.
  // Keep their order so the rest of the seeded forest does not change.
  const trees=k.trees,[cx,cz]=s.p(18,90)
  for(let i=0;i<trees.length;i+=5){
    if(Math.abs(trees[i]-cx)>24||Math.abs(trees[i+1]-cz)>24)continue
    const [x,z]=s.uv([trees[i],trees[i+1]])
    if(x<.247||x>35.644||z<86.729||z>93.372)continue
    const [u,v]=s.p(x,95.342+(z-86.729)*.49)
    trees[i]=u
    trees[i+1]=v
  }
  k.flush('Harmonia D · bamboo beyond studio windows')
}

export function harmoniaD(upper){
  const s=room(upper,0,0,0,level),{k}=s
  k.art.area('Harmonia D · entrance and stair',.69)
  entry(upper)
  passage(s)
  for(const [n,label,x,z,L,R,m,turn,H,bays,make] of frames){
    const f=room(s,x,z,pi),id='D'+n,F=z-87.179,B=z-80.457
    const music=n===207||n===208||n===209,dance=n===206
    k.art.area('Harmonia '+id,music?.87:.76)
    const width=dance?1.113:1.078
    threshold(f,id,label,L,dance?-.417:R,B,m,H,turn,width,B-F+.052,false,L,R)
    if(dance){
      threshold(f,'D206 侧门',label,-.417,R,B,1.822,H,-83,1.122,B-F,true)
      k.threshold(f.q(1.822,B,.019),f.angle,1.021)
      k.passage('Harmonia · D206 second door',f.q(1.822,B+.877,.024),f.q(1.822,B,.018),f.q(1.822,B-1.223,.017))
    }
    k.threshold(f.q(m,B,.024),f.angle,width-.101)
    windowWall(f,id,L,R,F,H,bays,dance?.213:.045)
    f.post((R+L)/2,F,R-L,.23,H,3.384,paint)
    f.post((R+L)/2,B,R-L,.154,H,3.366,paint)
    f.post((R+L)/2,(B+F)/2,R-L,B-F,H,H+.129,paint,paint,0,true)
    f.patch((R+L)/2,(B+F)/2,R-L,B-F,dance?'blondeOak':music?'practiceCarpet':'harmoniaVinyl',.014,
      dance?0xffedd4:music?0xf5f5f8:0xbacde0)
    if(music){
      woodLining(f,L,R,F,B,H,m,width)
      // Window light falls off across the carpet, especially in the
      // downwards view of the rehearsal room.
      f.diffuser((L+R)/2,F+.456,H-.316,0,0,4.51,H-.337,1.054)
    }
    lightsAbove(f,L,R,F,B,H,dance)
    k.flush('Harmonia '+id+' · glazing and sound treatment')
    make(f,n,L,R,F,B,H)
    const p=f.q(m,B-1.328,.021)
    k.passage('Harmonia · '+id+' threshold',s.q(30.201,78.132,.009),s.q(30.201,78.868,.012),
      s.q(x-m,78.868,.016),f.q(m,B,.021),p)
    const aisle={
      206:[[-5.271,.213],[-3.829,.174],[-.988,.137],[.026,.018]],
      207:[[1.468,1.097],[.017,.032]],
      208:[[-.393,.658],[.011,.044]],
      209:[[.237,1.128],[.133,-.524]],
      202:[[-3.823,1.179],[-3.789,-.61],[-3.788,-2.184]]
    }[n]
    k.passage('Harmonia · '+id+' inside',p,...aisle.map(([a,b])=>f.q(a,b,.026)))
    k.flush('Harmonia '+id+' · furniture and equipment')
  }
  k.art.area('Harmonia D · planting')
  garden(s)
}
