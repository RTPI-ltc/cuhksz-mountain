// Phase II pond elevation and VR 6. A road, an open stair below the
// colonnade, the pedestrian street and a thin roof occupy different levels.
import {beam,column} from './spatial.js'
import {edge,metal,milk,concrete} from './envelope.js'
import {signs} from './site.js'
import {groundcover,gardenRock} from './border.js'
import {sapling} from './horticulture.js'

const high=.203,low=-4.871,wet=-6.138,sand=0xd5cec2,iron=0x615b55
const loZ=-145.886,hiZ=-131.608,cx=751.322

function underpass(s,g){
  const {k,q,post,patch}=s
  post(745.75,-106.485,8.317,.376,-6.247,.09,0x958f84)
  const end=edge(s,[749.838,-106.711],[741.688,-106.711])
  end.panel(.933,7.288,-5.393,-1.128,'louver',.044,0x6d6760)
  end.bar(.817,7.426,-1.238,-1.038,metal,.286)
  for(const x of [741.897,749.789]){
    post(x,-129.815,.377,46.817,-6.916,high-.366,concrete)
    const wall=x<743?edge(s,[742.091,-106.572],[742.091,-153.21]):edge(s,[749.594,-153.221],[749.594,-106.544])
    wall.panel(.001,wall.w-.001,-5.449,-.149,'greyBrick',.028,0xab9991)
    wall.bar(.013,wall.w-.017,-5.64,-4.785,0x878176,.061,.043)
    for(let i=1;i<=6;i++){
      const z=-105.18-7.11*i
      post(x+(x<743?.354:-.354),z,.516,.675,-5.633,-.241,concrete)
      for(let j=0;j<5;j++)post(x+(x<743?.612:-.612),z,.029,.685,
        -5.291+j*.181,-5.11+j*.181,j%2===1?0x302d2b:0xd8ad45)
    }
  }
  // Set the circular approach over a continuous base at the street level.
  post(737.054,-136.944,10.018,32.654,-6.713,high-.019,0x8f8a83)
  post(745.707,-137.037,8.482,32.758,-.462,high-.021,0x918d89,concrete,0,true)
  patch(745.713,-137.057,8.474,32.611,'granite',high)
  patch(737.058,-136.984,9.983,32.606,'granite',high+.002)
  for(let i=0;i<8;i++){
    const z=-110.43-i*5.667
    post(745.639,z,7.561,.346,-.812,-.225,concrete,concrete,0,true)
    for(const m of signs){
      const x=745.642+1.844*m
      post(x,z,.807,.173,-.901,-.808,milk,milk,0,true)
      s.diffuser(x,z,-.91,.766,.121,6.412,4.615,.76)
    }
  }
  const approach=[[698.93,-165.321],[720.144,-165.52],[738.1,-165.595],
    [742.185,-163.472],[744.091,-161.105],[745.704,-157.491],[745.669,-152.316],
    [745.669,-138.095],[745.669,-111.217]]
  k.passage('Conference II · drive beneath the upper street',...approach.map(p=>g.q(...p,.148)))
  for(let i=0;i<7;i++){
    const x=736.238-i*.698
    g.patch(x,-165.825,.371,5.13,0xeae6d4,.159)
  }
  for(const x of [742.336,749.253]){
    post(x,-152.918,.821,1.078,-5.967,.169,concrete)
    post(x,-153.516,1.233,.143,-5.967,.283,milk)
    post(x,-153.61,.055,.039,-4.265,-.431,metal)
  }
  post(745.741,-153.306,8.736,.29,-.814,.182,sand,sand,0,true)
  const brick=edge(s,[749.988,-106.671],[749.988,-153.279])
  brick.panel(.006,brick.w-.014,-5.457,-.363,'greyBrick',.036,0xada4a0)
  brick.door(19.111,1.541,2.37,-5.292,1,.176,false)
  brick.panel(17.691,20.533,-2.021,-1.431,'louver',.093)
  // A short wing wall continues the kerb towards the pedestrian crossing.
  // The upper landing and retaining wall are shared with Conference II.
  const wall=edge(s,[742.058,-153.834],[731.774,-153.834])
  wall.pane(1.153,9.477,-3.52,-1.222,0xb4afb3,.066,6)
  for(let j=0;j<6;j++){
    const t=j*1.741+.178
    wall.bar(t,t+.136,-5.321,.187,concrete,.192)
  }
  k.flush('Swan Lake · through lane, crossing and light fittings')
}

function descend(s){
  const {post,k,q}=s
  const half=(high+low)/2,mid=(loZ+hiZ)/2
  for(const [front,end,a,b] of [[hiZ,mid+.991,high,half],[mid-.991,loZ,half,low]]){
    const n=15,d=(end-front)/n,r=(b-a)/n
    for(let i=0;i<n;i++){
      const z=front+d*(i+.5),h=a+(i+1)*r
      post(cx,z,2.395,-d+.011,h-.492,h-.01,0x968d85,concrete,0,true)
      s.patch(cx,z,2.39,-d+.006,'granite',h)
      s.patch(cx,z+d*.377,2.381,.037,0x95816b,h+.009)
      if(i%3===0)for(const m of signs)
        post(cx+1.107*m,z,.046,.049,h-.039,h+1.063,iron)
    }
    for(const m of signs){
      const x=cx+1.107*m
      beam(k,q(x,front,a+.94),q(x,end,b+.94),.069,.065,iron)
      beam(k,q(x,front,a+.41),q(x,end,b+.41),.037,.042,metal)
    }
  }
  post(cx,mid,2.402,2.027,half-.479,half,concrete,sand,0,true)
  for(const m of signs)s.rail([cx+1.107*m,mid-.986],[cx+1.107*m,mid+.988],half,.935,iron)
  k.passage('Conference II · stair below the colonnade',q(cx,-129.058,high),q(cx,hiZ,high),
    q(cx,mid+.991,half),q(cx,mid-.991,half),q(cx,loZ,low),q(cx,-147.771,low))
}

function terrace(s,g){
  const {post,k,q,patch}=s
  // The last broad tread runs into the pond. Two offset strips of white
  // stone planters leave the stairs and the return at the bottom open.
  const edgeX=754.691,run=4.522,n=8
  const begin=-159.792,end=-141.492
  post(752.166,-151.343,5.189,16.946,low-2.781,low-.022,concrete)
  patch(752.166,-151.343,5.181,16.93,'granite',low)
  for(let i=0;i<n;i++){
    const x=edgeX+(i+.5)*run/n,h=low+(i+1)*(wet-low)/n
    post(x,(begin+end)/2,run/n+.029,end-begin,wet-1.305,h-.009,0x938a7c)
    patch(x,(begin+end)/2,run/n+.019,end-begin-.01,'granite',h,0xe1d9cc)
    patch(x+.211,(begin+end)/2,.058,end-begin-.037,0xb5a48d,h+.003)
  }
  for(const [i,[x,z,w,d,b]] of [
    [757.214,-142.773,5.144,2.498,low+.042],[756.994,-148.688,4.754,2.175,low-.637],
    [757.648,-151.118,3.871,2.592,low-.936],[757.531,-158.445,4.143,2.661,low-.611],
    [752.215,-157.743,2.296,3.625,low+.103]
  ].entries()){
    post(x,z,w,d,wet-1.277,b+.346,milk,0x736752)
    patch(x,z,w-.186,d-.173,'hedge',b+.403,0xc4cc92)
    groundcover(s,x,z,w-.47,d-.245,.548,39,b+.411)
    if(i===0||i===2||i===4)sapling(s,x,z,i===2?.678:.838,b+.328,i*3.31)
  }
  for(const v of [-145.811,-154.644]){
    k.passage('Swan Lake · limestone tiers',q(753.873,v,low),q(edgeX,v,low),q(edgeX+run-.205,v,wet))
  }
  k.passage('Swan Lake · between the planted beds',q(cx,-147.771,low),q(753.873,-147.771,low),
    q(753.873,-145.811,low),q(753.873,-154.644,low))
  for(let i=0;i<6;i++){
    const x=751.987+i*.452,z=-125.358-i*2.885
    const y=-5.323-i*.068
    post(x,z,6.609,3.066,-8.014,y,0x696041,0x55763b)
    patch(x,z,6.57,2.982,'lawn',y+.008,0xbcd798)
    groundcover(s,x+1.381,z,3.479,2.888,.828,33,y+.047)
    if(i%2===0){
      sapling(s,x+1.487,z,.645,y+.053,i)
      for(const j of signs)beam(k,q(x+1.487,z,y+1.686),q(x+1.558+j*.665,z+j*.359,y-.096),.054,.051,0x395d4d)
    }
  }
  for(let i=0;i<18;i++){
    const x=751.018+(i%5)*1.558,z=-161.1-(i%7)*.896
    gardenRock(g,x,z,.694+.197*(i%4))
  }
}

function colonnade(s){
  const {post,patch,k,q}=s
  const pier=754.552,over=755.862
  post(750.229,-126.513,8.822,10.194,-.262,high-.017,sand,concrete,0,true)
  patch(750.229,-126.513,8.816,10.194,'granite',high+.006)
  post(754.227,-142.417,3.244,21.656,-.291,high-.016,sand,concrete,0,true)
  patch(754.227,-142.417,3.243,21.645,'granite',high+.004)
  post(755.227,-126.471,1.232,10.168,-.275,high-.019,sand,concrete,0,true)
  patch(755.227,-126.471,1.224,10.166,'granite',high+.007)
  // The stair opens in the upper deck. Glass and a low stone parapet
  // stop each side, leaving a full landing on the approach from the hall.
  for(const z of [-127.091,-133.379,-139.641,-144.868,-152.164]){
    column(s,pier,z,.361,low-1.834,5.113,0xc8c2b6,16)
    post(pier,z,.892,.864,4.732,5.129,concrete)
  }
  for(const x of [749.996,752.589]){
    s.rail([x,-131.583],[x,-145.972],high,1.088,metal)
    post(x,-142.375,.154,21.596,-.312,high+.116,concrete)
  }
  for(const [a,b,x] of [[-121.764,-153.18,over],[-145.919,-153.122,752.6]]){
    post(x,(a+b)/2,.223,a-b,-.331,high+1.039,sand)
    post(x,(a+b)/2,.264,a-b,high+1.021,high+1.091,milk)
  }
  post(754.272,-153.163,3.373,.219,-.345,high+1.093,sand)
  post(740.984,-153.22,17.692,.218,-.275,high+1.094,sand)
  post(749.995,-142.384,.182,21.774,-.283,high+1.018,sand)
  // Narrow roof beams form the continuous pergola seen in the aerial.
  for(const x of [749.929,752.845,755.861])
    post(x,-139.746,.205,27.543,4.917,5.488,concrete,milk,0,true)
  for(let i=0;i<13;i++){
    const z=-126.852-i*2.209
    post(752.884,z,6.158,.149,5.102,5.45,milk,milk,0,true)
  }
  for(const [x,z] of [[749.958,-128.33],[749.958,-140.577],[749.958,-152.364]])
    column(s,x,z,.292,-.318,5.149,concrete)
  // Link the main pedestrian street, the open colonnade and both levels.
  k.passage('Li Wen · from side doors to the covered walk',q(744.297,-95.03,high),
    q(746.914,-115.457,high),q(749.361,-118.859,high),q(749.361,-123.805,high),q(cx,-123.805,high),q(cx,-129.058,high))
  k.passage('Conference II · lake parapet',q(cx,-129.058,high),q(753.348,-129.058,high),
    q(753.348,-152.207,high))
}

export function lakeSteps(s,g){
  s.k.art.area('Swan Lake · two-level promenade')
  underpass(s,g)
  colonnade(s)
  descend(s)
  terrace(s,g)
  s.k.flush('Swan Lake · sheltered steps and lakeside landing')
  s.k.art.area('Li Wen Hall · Swan Lake and Conference Building I')
}
