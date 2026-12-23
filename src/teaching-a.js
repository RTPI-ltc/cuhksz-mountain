// Teaching A is organized around a public terrace and a lower paved court.
// Survey cues: the guardrail and terracotta paving in VR 38, the continuous
// column line and entrance in 39, the three passages in 36. Slab elevations,
// room depths and stairs are estimates, using the OSM footprint and VR 1.
import {parkedBikes} from './bike-park.js'
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,volume,parapet,frame,metal,milk,concrete} from './envelope.js'
import {tread} from './step-cut.js'
import {column,beam} from './spatial.js'
import {poster} from './poster-art.js'
const warm=0xd2c4ad,brass=0xb59f81,grey=0x948e8c,steel=0x484448
const stone=0xebdfcc,wood=0x78523b
const court=-4.478

// The rectangular trough and the soft spikes of potted dracaenas are
// visible from opposite sides of the balustrade.
function pot(s,x,z,r=1){
  const k=s.k
  column(s,x,z,.168*r,.002,.518*r,milk,12,.239*r)
  s.base(arc(x,z,.246*r,.246*r,0,2*pi,12),.503*r,.555*r,milk,0x553f30)
  for(let i=0;i<3;i++){
    const t=2*pi*i/3,v=z+.161*r*Math.sin(t),u=x+.161*r*Math.cos(t)
    const h=(1.273+i*.26)*r
    beam(k,s.q(x,z,.485*r),s.q(u,v,h),.057*r,.058*r,wood)
    for(let j=0;j<27;j++){
      const y=j*2.399+.52*i,d=r*(.328+.496*k.random())*(1-j*.031),L=r*(.167+k.random()*.718)
      const c=[0x6c9038,0x6a7b30,0x394a2c,0x497347][j%4]
      const f=(a,b,w=0)=>s.q(u+Math.cos(y)*d*a+Math.sin(y)*w,v+Math.sin(y)*d*a-Math.cos(y)*w,b)
      const left=f(.59,h+L*.531,.025*r),right=f(.59,h+L*.531,-.025*r)
      k.triangle(f(0,h),left,right,c)
      k.triangle(left,f(1,h+L*(j/17-.489)),right,c)
    }
  }
}
function railing(s,a,b,h=.03,height=1.131,curb=true){
  const n=Math.ceil(s.k.dist(a,b)/.126)
  if(curb)s.kerb(a,b,.135,h-.05,h+.125,grey,concrete)
  s.kerb(a,b,.068,h+height-.053,h+height,steel,metal)
  for(let i=0;i<=n;i++){
    const t=i/n,w=i%11===0?.041:.021
    s.post(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,w,w,h,h+height,steel)
  }
}

function seating(s,x,z,r){
  const p=site(s.k,[...s.p(x,z),s.angle+r],s.y(x,z)+court)
  p.post(0,0,.066,.065,.061,2.71,wood)
  p.post(0,0,1.092,1.061,.787,.861,0x805340)
  const R=arc(0,0,1.619,1.619,0,pi*2,8)
  for(let i=0;i<8;i++){
    const a=R[i],b=R[(i+1)%8]
    p.k.triangle(p.q(...a,2.352),p.q(...b,2.352),p.q(0,0,2.733),i%2?milk:0xf6efe0)
    p.panel(a,b,2.269,2.353,milk)
  }
  for(const h of signs)for(const j of signs){
    const x=h*.906,z=j*.344
    p.post(x,z,.433,.457,.451,.498,wood)
    p.post(x+h*.21,z,.041,.457,.573,.924,wood)
    for(const a of signs)p.post(x+h*.194,z+.193*a,.04,.036,.04,.897,frame)
    p.post(x-h*.185,z,.04,.039,.047,.482,frame)
  }
}
function lowerCourt(s,stair){
  // Main deck and undercroft share the inward face of this retaining wall.
  const {post,patch,k}=s
  const y=court
  post(638.14,90.11,25.42,23.661,-6.341,y-.041,grey)
  patch(638.304,90.18,20.92,20.09,'oakDeck',y,0xc2a99b)
  for(const z of [84.89,95.04])patch(638.11,z,18.84,.128,'ash',y+.014)
  for(const [a,b] of [[[628.32,80.916],[648.136,80.916]],
    [[628.31,97.91],[628.31,81.07]],[[648.059,80.863],[648.059,97.231]],
    [[648.152,97.608],[628.249,97.608]]]){
    const wall=edge(s,a,b)
    wall.bar(0,wall.w,y-.471,-.301,warm,1.45,-1.45)
    wall.curtain(y+.073,-.572,1,1.528,{fins:.091,trim:frame,d:.121,light:0})
    for(let j=0;j<3;j++){
      const x=.103+wall.w*(j+1)/4
      wall.bar(x-.178,x+.184,y-.057,-.314,stone,.417,.11)
    }
    if(a[1]>97.4&&b[1]>97.4)wall.door(12.315,2.776,3.32,y+.04,2,.273,false)
  }
  // Downward towards the tables, tucked beside the terrace balustrade.
  stair(s,635.426,82.614,y,-y,8.409,2.207,0,concrete)
  post(644.902,82.614,2.211,2.306,y-.36,-.002,grey,concrete)
  railing(s,[643.833,83.763],[645.969,83.763],.016)
  railing(s,[629.71,81.27],[645.731,81.27],.027)
  railing(s,[629.79,81.27],[629.79,97.31],.036)
  railing(s,[645.907,83.883],[645.907,97.27],.032)
  for(const u of [631.67,636.19,640.487,644.701])pot(s,u,80.893,.93)
  for(const [x,z] of [[630.707,93.36],[635.391,94.827],[644.94,90.24]])seating(s,x,z,x*.57)
  k.passage('Teaching A lower court',s.q(639.51,78,.046),s.q(646.519,78,.048),
    s.q(646.519,82.617,.038),s.q(643.844,82.617,.036),s.q(635.4,82.617,y),
    s.q(633.13,82.617,y),s.q(633.13,89.152,y),s.q(639.84,89.347,y))
}


// The stair is visible against the blank wall behind it. Continuous low
// stringers hold thin open vertical balusters above each exposed side.
function switchback(s){
  const {k,post,patch}=s
  const pitch=4.89,start=632.221,end=638.34
  for(let j=0;j<3;j++){
    // Two short flights per storey reverse at their half landing.
    const h=pitch*j
    const west=site(k,[...s.p(0,0),s.angle],s.y(0,0)+h)
    for(let pass=0;pass<2;pass++){
      const a=pass?start:end,b=pass?end:start
      const z=pass?62.528:64.768,w=2.098
      const y=pass*pitch*.5,n=14
      const f=t=>a+t*(b-a),g=t=>y+t*pitch*.5
      for(let i=0;i<n;i++){
        const m=f((i+.5)/n),t=g((i+1)/n)
        west.post(m,z,(end-start)/n+.002,w,t-.382,t,0xa5a09a,0xdfdad1,0,true)
        west.patch(m,z,(end-start)/n,w,'granite',t+.012)
      }
      for(const d of signs){
        const v=z+d*w/2
        beam(k,west.q(a,v,y+.063),west.q(b,v,y+pitch*.5+.063),.14,.518,0xd3c7b5)
        beam(k,west.q(a,v,y+1.112),west.q(b,v,y+pitch*.5+1.112),.073,.076,metal)
        for(let i=0;i<38;i++)west.post(f(i/38),v,.026,.027,g(i/38)+.24,g(i/38)+1.106,frame)
      }
      k.passage('Teaching A outer stair',west.q(a,z,y+.086),west.q(b,z,y+pitch*.5))
    }
    const level=h+pitch*.5
    post(631.003,63.641,2.45,4.387,level-.351,level,concrete,milk,0,true)
    railing(s,[629.803,65.832],[632.221,65.832],level,1.14,false)
    post(639.49,63.637,2.338,4.444,h+pitch-.426,h+pitch,concrete,milk,0,true)
    railing(s,[638.317,65.862],[640.662,65.862],h+pitch,1.14,false)
    railing(s,[640.655,61.492],[640.655,65.884],h+pitch,1.13,false)
    k.passage('Teaching A stair landing',s.q(638.956,64.768,h+.043),
      s.q(638.254,64.768,h+.156),s.q(632.2,64.768,level+.01),s.q(631.241,64.768,level),
      s.q(631.241,62.527,level),s.q(632.205,62.527,level+.02),
      s.q(638.399,62.527,h+pitch),s.q(639.534,62.527,h+pitch),s.q(639.534,60.801,h+pitch))
  }
  for(const y of [pitch,pitch*2,pitch*3]){
    post(638.149,57.992,16.48,6.999,y-.596,y,0xd7cdbd,milk,0,true)
    railing(s,[629.882,61.387],[638.224,61.387],y,1.094)
    railing(s,[629.897,54.536],[637.419,54.536],y,1.094)
    if(y>14)railing(s,[646.181,54.556],[646.181,61.364],y,1.107)
    railing(s,[640.647,61.372],[645.929,61.372],y,1.102)
    for(let i=0;i<9;i++){
      const u=630.444+i*1.927
      post(u,58.334,.113,1.321,y-.649,y-.591,0xfff3dc,milk,0,true)
      s.diffuser(u,58.334,y-.649,.099,1.31,4.71,4.1,.392)
    }
  }
  for(let j=0;j<18;j++){
    const x=640.771+j*.325
    post(x,61.388,.113,.418,4.017,9.438,0xa35d36)
  }
  post(645.82,61.067,.684,.783,-1.18,14.42,stone)
  pot(s,630.769,64.568,1.09)
  pot(s,635.346,65.8,1.09)
}

function magazine(s){
  const f=edge(s,[629.76,97.321],[629.76,61.1])
  f.panel(0,f.w,4.224,14.823,'quartz',.031,0xf8f1e4)
  edge(s,[629.77,97.321],[629.77,68.416]).windows(4.493,14.33,2,{bay:2.32,width:.432,height:.723,sill:.127,dep:.209,div:1})
  f.bar(.01,f.w,3.729,4.511,0xc5b7a4,.192,-.048)
  for(const x of [4.66,10.65,20.89,28.15]){
    f.bar(x-.346,x+.363,-.221,4.172,warm,.72,-.633)
  }
  f.bar(28.701,f.w,-.268,4.3,stone,.59,-.56)
  f.panel(28.71,f.w,.146,4.01,'quartz',.059,0xf6e5cf)
  // The Fairy Lake Magazine emblem on the wall opposite the open east bay.
  const x=29.983,h=2.75,r=.621
  const point=([u,y],d=.147)=>f.l.q(u,d,y)
  const R=arc(x,h,r,r,0,2*pi,28)
  R.forEach((a,i)=>s.k.triangle(point([x,h]),point(a),point(R[(i+1)%R.length]),0x352c29))
  const disc=arc(x-.217,h+.329,.151,.151,0,pi*2,12)
  disc.forEach((a,i)=>s.k.triangle(point([x-.217,h+.329],.172),point(a,.172),point(disc[(i+1)%disc.length],.172),stone))
  for(const j of signs)s.k.triangle(point([x+j*.656,h-.186],.174),
    point([x-j*.169,h-.186],.174),point([x+j*.263,h+(j>0?.131:.016)],.174),stone)
  for(let i=0;i<3;i++)f.panel(x-.529+i*.102,x+.529-i*.102,h-.277-i*.086,h-.249-i*.086,stone,.173)
  f.sign(x-1.431,x+1.43,1.164,2.003,'神 仙 湖','THE FAIRY LAKE MAGAZINE',{fg:'#3e3029',serif:true},.169)
  const inner=edge(s,[624.587,97.4],[624.587,60.61])
  inner.bar(.026,inner.w,-.32,4.5,milk,1.44,-1.44)
  inner.door(23.946,2.16,2.85,.089,2,.197,false)
  inner.door(28.294,2.02,2.844,.09,2,.192,false)
  for(const x of [12.18,16.872,18.85,20.991])inner.pane(x,x+1.62,2.44,3.021,0xb8b4ae,.135)
  inner.l.post(19.693,.557,.841,.639,.034,1.066,metal)
  inner.l.post(19.693,.56,.887,.648,1.048,1.184,0x758895)
  for(let j=0;j<6;j++)s.post(627.33,63.58+j*6.307,5.09,.142,3.701,4.298,0xb9b4a9,metal,0,true)
}

function south(s,g,academicBlock){
  // Retain the podium and vertical sunshades by South Gate. The second
  // floor, visible across the courtyard, has an open gallery behind it.
  const E=academicBlock(s,640.37,107.95,53.33,20.16,26.15,4,true,'roof',5.07,0,0,null,
    {front:false,sill:-1.418,court:true})
  const f=edge(s,[666.956,97.507],[613.782,97.507])
  for(const [i,a,b] of [[0,0,21.087],[1,21.087,37.113],[2,37.113,f.w]]){
    const side=edge(s,[f.a[0]-a,97.493],[f.a[0]-b,97.493])
    side.bar(0,b-a,-.62,5.57,warm,.592,-.583)
    side.panel(.055,b-a,.096,5.741,'quartz',.042,0xf0eadd)
    const n=Math.ceil((b-a)/1.79),dx=(b-a)/n
    for(let j=0;j<n;j++){
      const narrow=j>n*.461&&i===1,d=narrow?.081:.402,x=dx*(j+.5)
      side.reveal(x-d,x+d,.962,4.515,.143,0xf7f4ed,0x73695d,1,.083)
      if(!narrow)side.panel(x-d,x+d,3.736,3.785,frame,.251)
    }
    if(i===1){
      side.bar(0,b-a,5.193,5.67,concrete,.269,-.224)
      side.bar(0,b-a,9.208,10.092,warm,.288,-.272,concrete,true)
      side.bar(7.491,8.115,5.61,9.47,warm,.713,-.663)
      side.l.post(8,-4.657,16.149,9.337,5.335,5.649,grey,concrete)
      side.l.post(8,-4.578,16.146,9.318,9.142,9.677,warm,concrete,0,true)
      railing(s,[629.935,97.791],[645.84,97.791],5.642,1.134)
      for(let t=0;t<6;t++)for(let r=0;r<3;r++)side.l.post(1.597+t*2.41,-1.217-2.731*r,.107,1.61,9.079,9.149,0xfff5e2,milk,0,true)
    }
  }
  // The opening to the courtyard is above a continuous lower street front.
  const street=edge(s,[617.612,114.41],[663.179,114.41])
  street.panel(.01,street.w,-2.12,4.38,'porcelain',.211)
  street.curtain(-1.711,3.141,1,1.421,{left:.333,right:24.27,d:.279,trim:frame,fins:.126})
  street.door(20.96,3.151,3.105,-1.526,4,.531,false)
  street.curtain(-1.681,3.209,1,1.515,{left:24.535,right:44.393,d:.292,trim:0x514339,fins:.174})
  street.door(34.062,4.19,3.124,-1.517,4,.58,false)
  street.sign(29.82,38.27,1.878,2.862,'Le Stelle','星想 · 地中海餐厅',{fg:'#ffecd1',bg:'#603e2c',serif:true},.653)
  g.patch(640.393,118.976,46.149,9.803,'granite',.193)
  g.stripe([617.894,121.275],[663.517,121.275],.19,'ash',.224)
  for(const u of [619.71,623.792,628.814,634.216,641.718,657.318,660.444])
    g.planter(u,120.32,2.941,.926,.418)
}
function easternWing(s){
  const {post,patch}=s
  const up=volume(s,656.579,84.13,21.306,26.695,9.976,26.383,'quartz','roof',0xf9f3ef,true)
  up[0].windows(10.361,25.992,3,{bay:2.168,width:.469,height:.657,dep:.289})
  up[2].windows(10.312,25.993,3,{bay:2.301,width:.396,height:.667,dep:.226})
  up[0].bar(.02,26.641,9.753,10.438,0xd2c6b5,.223,-.072,metal,true)
  up[3].windows(10.336,26.046,3,{bay:2.227,width:.46,height:.626,dep:.201})
  for(let i=0;i<15;i++){
    const z=71.446+1.814*i
    post(656.363,z,21.841,.277,9.469,10.091,0xd7cfc3,milk,0,true)
  }
  for(const u of [646.334,655.013,664.081]){
    post(u,83.928,.67,26.789,9.131,9.548,0xd6d0c3,milk,0,true)
    for(const v of [71.379,81.019,89.342,96.881]){
      // Keep the clear descent at the lower terrace open.
      if(u<647&&v===81.019)continue
      post(u,v,.832,.823,-.239,9.344,0xc6c1b5)
    }
    for(let j=0;j<5;j++){
      const v=73.11+j*4.74
      post(u+1.412,v,.232,.229,9.116,9.671,0x999996,metal,0,true)
      post(u+1.412,v,.295,.294,9.063,9.137,0xfaf8ed,milk,0,true)
    }
  }
  for(let j=0;j<4;j++){
    const z=86.13+j*3.027
    post(655.428,z,1.326,.793,.81,.903,wood)
    post(655.428,z,.098,.114,.044,.821,frame)
    for(const i of signs)for(const d of signs){
      post(655.428+d*.361,z+i*.768,.418,.433,.451,.503,0xac7546)
      post(655.428+d*.361,z+i*.978,.413,.059,.452,.893,wood)
      for(const t of signs)post(655.428+d*.361+t*.174,z+i*.787,.041,.05,.036,.467,frame)
    }
  }
  const wall=edge(s,[667.043,96.895],[667.043,74.116])
  for(let i=0;i<19;i++){
    const u=.656+i*1.17
    if(i>12)continue
    wall.bar(u,u+.153,3.911,9.97,0xa36340,.677,-.216)
  }
  for(let i=0;i<3;i++){
    const u=652.292+i*4.354
    patch(u,78.229,.188,1.311,'louver',.076)
  }
}

function passage(s,g,fins,plantedRoof){
  const {post,k}=s
  const south=volume(s,653.041,44.108,28.434,20.23,10.099,34.092,'quartz','roof',0xfaf5f0,true)
  south[1].windows(14.993,33.811,4,{bay:2.318,dep:.245,height:.632})
  south[2].windows(10.423,33.882,5,{bay:2.461,dep:.168,height:.683,margin:1.259})
  south[0].windows(15.798,33.86,4,{bay:2.34,dep:.208,margin:1.348})
  south[3].windows(15.453,33.883,4,{bay:2.184,dep:.233,width:.419,margin:.911})
  south[0].sign(3.1,16.83,16.566,18.27,'Teaching  A','教学楼 A',{fg:'#353c45'},.429)
  const returnWall=volume(s,656.651,58.64,21.141,8.846,9.943,34.071,'quartz','roof',0xf5efe4,true)
  for(const j of [0,2])returnWall[j].windows(10.224,33.858,5,{bay:2.16,width:.389,margin:.421,dep:.133})
  returnWall[1].windows(10.18,33.898,5,{bay:2.33,margin:1.14})
  volume(s,660.011,66.91,14.318,7.947,10.127,34.07,'quartz','roof',0xf7f2ed,true).forEach((e,j)=>{
    if(j!==3)e.windows(10.561,33.763,5,{bay:2.37,width:.413,margin:.603,dep:.22})
  })
  plantedRoof(s,652.948,44.218,28.06,19.591,34.11)
  // Upper corridor and the loggia next to the copper screens.
  for(const h of [4.89,9.78,14.67]){
    post(621.779,65.073,15.928,64.47,h-.55,h,concrete,milk,0,true)
    post(640.677,37.876,52.853,8.478,h-.59,h,milk,concrete,0,true)
  }
  plantedRoof(s,621.834,65.311,15.74,63.459,14.678,false)
  for(let i=0;i<8;i++)post(615.48,39.39+i*7.63,.92,.93,-1.74,14.21,milk)
  const west=edge(s,[613.669,34.13],[613.669,97.19])
  west.curtain(4.89,14.132,2,1.36,{fins:.316,trim:0x938774})
  // Keep the north wall solid behind the first flight. The storey above
  // is set back, making the switchback visible from the sunken court.
  post(629.375,62.371,.749,11.51,-.52,15.328,0xd2c2ac,concrete)
  const cabinet=volume(s,651.733,48.247,28.664,12.097,-1.254,9.573,'quartz','roof')
  const core=volume(s,656.11,58.241,19.91,7.982,-1.142,9.784,'quartz','roof')
  core[1].curtain(.192,4.618,1,1.731,{left:.89,right:19.032,fins:.143,d:.065,trim:frame})
  core[1].door(8.161,3.741,3.249,.116,4,.261)
  cabinet[1].door(5.576,2.313,2.754,.047,2,.228,false)
  for(let i=1;i<=2;i++){
    cabinet[1].curtain(4.89*i+.03,4.89*i+4.738,1,1.711,{left:.483,right:8.293,fins:.091,d:.195,trim:frame})
    cabinet[1].door(4.725,2.17,2.995,4.89*i+.042,2,.267,false)
  }
  for(const h of [4.89,9.78,14.67]){
    post(633.79,50.392,7.648,8.722,h-.583,h,0xc6beb4,milk,0,true)
    railing(s,[630.138,46.059],[637.389,46.059],h,1.077)
  }
  for(let j=0;j<3;j++)post(648.166+j*8.732,66.67,.766,.821,-.323,10.314,stone)
  post(656.736,66.498,20.91,8.632,4.257,4.89,0xe4dac8,concrete,0,true)
  post(646.731,62.629,.767,.751,-.319,10.187,stone)
  for(const u of [646.341,667.111])s.rail([u,62.347],[u,70.78],4.911,1.13,steel)
  for(const u of [646.822,656.928,665.21])post(u,70.418,.771,.722,.02,10.014,0xd4cbbd)
  s.rail([646.326,70.857],[666.231,70.857],4.911,1.13,steel)
  // The Teaching A entrance in panorama 39 faces out onto the shaded walk.
  const walk=cabinet[3]
  walk.panel(.027,walk.w,-.314,4.39,'quartz',.062,0xead8be)
  walk.curtain(.044,4.288,1,1.356,{left:10.278,right:17.317,trim:frame,d:.177})
  walk.door(13.736,2.785,2.949,.159,2,.348,false)
  walk.sign(4.364,9.915,1.655,2.634,'Teaching  A','',{fg:'#3c393b',font:'600'},.118)
  walk.sign(11.8,15.374,3.237,3.627,'人文社科学院','School of Humanities and Social Science',
    {bg:'#703456',fg:'#fff3d1'},.312)
  for(let i=0;i<3;i++){
    const x=17.942+i*1.173,q=walk.l.q
    walk.bar(x,x+1.096,.946,2.698,0xe4e4dd,.052,.094)
    poster(s,q(x+.058,.177,1.083),q(x+1.021,.177,1.083),q(x+1.021,.177,2.267),q(x+.058,.177,2.267),3+i)
  }
  for(const u of [639.872,647.537,655.284,663.014]){
    post(u,35.12,.732,.754,-.27,14.53,milk)
    post(u,37.941,.299,8.491,3.818,4.344,concrete,milk,0,true)
  }
  parkedBikes(s,[648.674,35.914],[654.126,35.883],7,.022,23,[3])
  parkedBikes(s,[640.971,35.822],[644.667,35.93],5,.023,14,[1,3])
  pot(s,656.534,41.214,.91)
  s.bench(659.226,41.383,pi,false)
  fins(edge(s,[667.24,69.7],[667.24,55.83]),.23,10.36,.118,0x86513b,.41,.49)
  fins(edge(s,[667.04,33.665],[614.698,33.665]),3.145,14.91,.012,0xa16141,.476,.611)
  const upper=volume(s,628.019,44.647,18.016,17.208,14.703,22.61,'quartz','roof')
  for(const e of upper)e.windows(14.99,22.31,2,{bay:2.131,dep:.132,width:.48})
  k.passage('Teaching A east arcade',s.q(665.19,74.14,.045),s.q(657.74,74.14,.05),s.q(639.614,77.244,.028))
}

export function teachingA(k,{stair,fins,plantedRoof,academicBlock}){
  const s=site(k,lowerGrid,59.541),g=site(k)
  k.art.area('Teaching A')
  // Hole in the deck, rather than two overlapping opaque floors.
  const slab=(l,r,b,f,lo,finish='granite')=>{
    s.post((l+r)/2,(b+f)/2,r-l,f-b,lo,0,0xbfb8ae,concrete,0,true)
    s.patch((l+r)/2,(b+f)/2,r-l-.002,f-b-.002,finish,.021,0xe6e4e1)
  }
  slab(613.812,629.801,33.361,109.74,-.46)
  slab(645.91,667.103,33.361,109.78,-.463)
  slab(629.801,645.91,33.36,81.293,-.416,'sand')
  slab(629.801,645.91,97.492,109.75,-.47)
  for(const [x,z,w,d] of [[614.23,83.1,.746,53.686],[666.676,84.236,.753,51.121],[640.66,109.659,52.991,.363]])
    s.post(x,z,w,d,-5.8,-.251,0xb3a897)
  for(const z of [40.164,55.934,70.267,78.12])s.patch(638.11,z,47.91,.114,'ash',.042)
  lowerCourt(s,stair)
  south(s,g,academicBlock)
  easternWing(s)
  passage(s,g,fins,plantedRoof)
  magazine(s)
  switchback(s)
  // An apron on the east side meets the level path between phases.
  for(let i=0;i<7;i++){
    const x=667.294+i*.365
    tread(s,[x,70.64],[x,92.033],-1.964,-.173*(i+1),.365,.12,-1)
  }
  k.passage('Teaching A court access',g.q(674.77,74.63,.171),g.q(669.384,74.63,.168),
    s.q(667.113,74.63,.037),s.q(662.713,74.63,.028))
  k.flush('Teaching A · switchback, dining court, lecture wings and colonnade')
}
