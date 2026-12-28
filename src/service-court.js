// The lower service courtyard is framed by the east end of the laboratory
// podium, Lee Yin Yee and the angled side of Teaching D (VR 137–138). The
// lower street and the coffee terrace above share the same retaining wall.
import {site,lowerGrid,pi,signs} from './site.js'
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {raised} from './cast-type.js'
import {pierced} from './slab.js'
import {serviceShuttles} from './service-shuttles.js'
import {familyMart} from './family-mart.js'
import {column} from './spatial.js'
import {bicycle} from './ling-west.js'
import {parkedBikes,scooter} from './bike-park.js'
import {woodPlanter,coffeeTable} from './campus-shops.js'
import {entranceGlass} from './teaching-halls.js'
import {ironStair} from './teaching-walk.js'
import {timberPot} from './palms.js'
import {clinicGarden} from './service-gardens.js'
import {healthStation} from './health-station.js'

const stone=0xdcceb2,slate=0x575552,cream=0xe8dfcf,steel=0x373840
const ink=0x222328,ruby=0x8c1a2c,red=0xa3233c
const level=54.33,rise=5.331

function canopy(e,x,title,sub){
  // The rounded end caps, scalloped cornice and front lettering belong
  // to the small labs below the plaza rather than the taller wing behind.
  const {k,q}=e.l,y=3.169
  const W=e.w>25?1.884:1.738
  const p=(i,j)=>{
    const a=i*pi/18,b=j*pi/20
    return q(x+W*Math.sin(a)*Math.cos(b),.221+1.569*Math.cos(a)*Math.cos(b),y+1.236*Math.sin(b)*.742)
  }
  for(let i=-9;i<9;i++)for(let j=0;j<10;j++){
    const color=i%5===1?ruby:red
    if(j===9)k.triangle(p(i,j),p(i+1,j),p(i,j+1),color)
    else k.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),color)
    if(!j)k.quad(p(i,0),p(i+1,0),q(x+W*Math.sin((i+1)*pi/18),.221,y),q(x+W*Math.sin(i*pi/18),.221,y),ruby)
  }
  e.bar(x-1.38,x+1.38,y,y+.491,red,.171,1.621,ruby)
  e.sign(x-1.334,x+1.334,y+.039,y+.467,title,sub,{fg:'#fff5df',bg:'#a3233c'},1.811)
}

function microscopy(s){
  const {k,post}=s
  const x=344.141
  // A dark metal balustrade traces the top of the podium.
  post(337.104,70.32,14.024,52.203,-.981,4.331,stone,concrete)
  const e=edge(s,[x,96.249],[x,50.957])
  e.panel(.037,e.w-.038,-.154,5.081,'quartz',.043,0xfbf0d8)
  e.bar(0,e.w,4.953,5.217,stone,.259,-.231)
  for(const t of [.192,2.721])e.panel(.029,e.w,t,t+.028,0xaca699,.065)
  // The two signs can be read across the paved court. The window rhythm
  // breaks once, for the central plant-room doors and their thin steel hood.
  const a=96.249-68.739,b=96.249-56.224
  for(let i=0;i<29;i++){
    const X=e.w*(i+.5)/29
    if(Math.abs(X-a)<1.973||Math.abs(X-b)<1.981||X>a+3.563&&X<b-3.721)continue
    e.reveal(X-.432,X+.432,.174,2.84,.168,0x7992a9,steel,1,.109)
    e.panel(X-.417,X+.418,2.215,2.279,steel,.299)
  }
  for(const [i,x] of [a,b].entries()){
    e.door(x,2.279,2.901,.038,2,.189,false)
    canopy(e,x,i?'CUHK(SZ)–MCPIO':'CUHK(SZ)',i?'Materials Characterization and Preparation Center':'Kobilka Cryo-EM Center')
  }
  const mid=(a+b)*.5
  e.bar(mid-3.031,mid+3.031,.063,2.911,0xc1b79f,.299)
  e.bar(mid-3.223,mid+3.223,2.873,3.015,0x63676a,1.339,.01,0x77777a,true)
  for(const m of signs){
    const u=mid+m*1.443
    e.panel(u-.833,u+.844,.044,2.786,0x938c7f,.303)
    for(const n of signs){
      const p=u+n*.419
      e.panel(p-.399,p+.399,.056,2.771,0xbdb6ab,.315)
      e.panel(p-.344,p+.344,2.16,2.656,'screen',.333)
      e.bar(p-.111,p+.075,1.138,1.179,steel,.061,.331)
    }
  }
  for(const v of [54.197,58.322,66.584,70.76]){
    woodPlanter(s,345.713,v,.581,.582,.065)
  }
  const lee=edge(s,[364.898,96.012],[315.448,96.012])
  lee.panel(.072,lee.w,.127,9.839,'quartz',.061,0xfaf0dd)
  // The name is deliberately on the courtyard face visible above the lab.
  lee.panel(15.53,34.92,22.909,27.668,'quartz',.34,0xf1e3ce)
  raised(lee,'李 賢 義 樓',18.244,28.263,24.422,25.721,.358,.154,0x343435,frame)
  lee.sign(18.054,28.457,23.331,24.149,'Lee Yin Yee Building','',{fg:'#322e2a'},.572)
  for(let i=0;i<22;i++){
    const X=lee.w*(i+.5)/22
    if(X>19.737)break
    for(const h of [1.317,6.514])lee.reveal(X-.594,X+.594,h,h+2.803,.168,0xabb8c3,frame,2,.137)
  }
  for(const u of [346.27,354.527,362.72]){
    post(u,95.786,.741,1.019,-.47,10.187,0xccc5b4)
    s.tree(u-.14,92.999,2.326,.426,4,.132)
    s.patch(u-.17,92.927,2.45,2.44,'lawn',.102)
  }
  k.flush('Laboratory court · red awnings and Lee Yin Yee')
}

function highTerrace(s,g){
  const {k}=s
  const west=site(k,lowerGrid,58.804)
  // The return of the ITSO office stands on the upper pavement. Keep the
  // two public levels continuous along the western side of the slab.
  const level=(x,z)=>58.813+.869*Math.max(0,Math.min(1,(x-332.22)/10.15))
  const ramp=site(k,lowerGrid,level)
  ramp.patch(336.851,67.605,17.235,57.223,'paving',.024)
  west.patch(321.937,67.627,12.624,57.233,'paving',.033)
  // Taper both the wood ramp and its crossfall into the higher walk.
  const corner=site(k,lowerGrid,(x,z)=>{
    const t=Math.min(1,Math.max(0,(38.83-z)/6.64))
    const h=level(x,z)
    return h+t*(Math.max(59.43,h)-h)
  })
  corner.patch(330.558,33.811,29.871,10.784,'oakDeck',.036)
  // Rails along the drop are visible over the heads of the two labs.
  west.post(323.564,72.201,13.521,48.954,-4.39,-.044,0xc8bfae,0xdbd2c7)
  ramp.rail([344.752,51.467],[344.752,95.608],.031,1.119,frame,1.163)
  // A gradient wall behind the shaded tables, seen from the kiosk (VR 68).
  const e=edge(west,[333.096,74.968],[317.546,74.968])
  e.bar(.02,e.w-.02,.009,2.933,0x6388b0,.213)
  const p=(u,h)=>e.l.q(u,.233,h)
  k.art.illustration('Research plaza · mural',816,162,(ctx,w,h)=>{
    const r=ctx.createLinearGradient(0,0,0,h)
    r.addColorStop(0,'#4693b9');r.addColorStop(.5,'#ffc780');r.addColorStop(1,'#bd546c')
    ctx.fillStyle=r;ctx.fillRect(0,0,w,h)
    ctx.fillStyle='#82465c'
    for(let i=0;i<51;i++)ctx.fillRect(i*16,h-13-i*37%46,14,74)
    ctx.textAlign='right';ctx.fillStyle='#463951'
    ctx.font='900 54px Arial';ctx.fillText('CUHK-SZ',w-26,127)
    ctx.fillStyle='#b33449';ctx.fillText('I ♥',w-27,64)
  })([p(.046,.071),p(e.w-.038,.071),p(e.w-.038,2.872),p(.046,2.872)])
  for(const v of [52.006,56.139,59.917,63.518,67.35]){
    const x=339.113
    coffeeTable(site(k,lowerGrid,level(x,v)),x,v,.492,v===59.917,.629,.043)
  }
  for(const u of [321.718,325.336,333.317])coffeeTable(west,u,69.634,.518,false,.314,.044)
  k.passage('Research A · coffee plaza to ITSO',west.q(320.574,47.657,.029),west.q(328.579,47.609,.033),
    ramp.q(341.328,45.376,.026),ramp.q(343.464,43.422,.029))
  // Short return level with the glazed courtyard face under the head.
  const f=edge(s,[344.129,51.401],[377.66,51.401])
  // The glazed screen returns at the covered public passage, which
  // continues under the Teaching D bridge to the Student Centre.
  for(const [left,right] of [[0,11.744],[23.464,25.345],[29.331,f.w]]){
    f.bar(left,right,-.141,4.857,0xb8aea1,.235,-.314)
    f.curtain(.184,4.619,1,1.46,{left,right,light:0,band:.337,trim:metal})
  }
  f.bar(0,f.w,4.619,5.341,0xb7b1a5,.35,-.216)
  // The upper glass stops before the landing returning from the shop stair.
  f.bar(.088,28.572,5.383,9.756,0xd5c5ac,.121,-.144)
  f.curtain(6.37,9.202,1,1.335,{light:1,band:.222,trim:frame,right:28.572})
  // 156r looks through the secondary covered passage to the stair.
  f.bar(25.345,29.331,3.497,4.733,0xbebab1,.36,-.153,milk,true)
  f.bar(11.739,23.468,3.201,4.778,0x938d84,.43,-.339,metal,true)
  f.sign(17.074,23.003,3.23,3.754,'学生中心　·　下沉广场','Student Centre　/　Sunken Plaza',
    {bg:'#52585e',fg:'#fff4d4'},.136)
  for(const u of [346.261,354.451,361.724,368.633])s.post(u,52.59,.741,.761,-.157,9.938,0xcdc6b3)
  s.post(362.719,46.036,36.445,11.237,4.439,5.257,stone,cream,0,true)
  k.flush('Research A · upper coffee terrace')
}

function bicycleApron(s,panes){
  const {k,post,patch,q}=s
  patch(18.654,10.656,34.096,5.283,'lunaTile',.042)
  patch(17.217,15.069,36.032,3.747,'asphalt',.037)
  patch(16.976,16.714,36.342,.119,0xf2eee4,.062)
  patch(17.623,19.202,36.451,4.591,'granite',.045)
  healthStation(s,panes)
  const u=6.184,z=10.879,length=10.839,run=(length-1.62)*.5
  ironStair(s,u,z,.049,rise-.032,length,3.052)
  const px=19.728,pz=10.375,w=5.511,d=4.202
  post(px,pz,w,d,rise-.667,rise+.011,0xd1cfc5,milk,0,true)
  // The street edge is deeper than the return under the roof. Close the
  // side and underside with a continuous sloping fascia above the bicycles.
  const end=(j,m,h)=>q(px+j*w*.5,pz+m*d*.5,h)
  const low=m=>m>0?4.383:4.639
  for(const j of signs){
    k.quad(end(j,-1,low(-1)),end(j,1,low(1)),end(j,1,rise-.665),end(j,-1,rise-.665),0xd1cfc5)
    k.quad(end(-1,j,low(j)),end(1,j,low(j)),end(1,j,rise-.665),end(-1,j,rise-.665),0xd1cfc5)
  }
  k.quad(end(-1,-1,low(-1)),end(1,-1,low(-1)),end(1,1,low(1)),end(-1,1,low(1)),0xdbdad4)
  for(const x of [17.368,19.773,21.569])post(x,10.363,.136,4.047,4.114,4.673,0xbcbdb9)
  post(18.213,10.031,.079,3.111,3.557,3.653,0xd9d8d2)
  column(s,18.167,11.568,.048,3.574,4.56,0xd6d4cc,8)
  for(const [x,v,X,V] of [[17.042,12.431,22.465,12.431],[22.465,12.431,22.465,8.442],[17.026,9.346,17.026,8.271]]){
    s.rail([x,v],[X,V],rise+.044,1.181,ink,.782)
    const n=Math.ceil(Math.hypot(X-x,V-v)/.108)
    for(let j=0;j<=n;j++)post(x+(X-x)*j/n,v+(V-v)*j/n,.033,.032,rise,rise+1.198,ink)
  }
  k.passage('Teaching D · outer stair to gallery',q(5.026,z,.039),q(u,z,.046),
    q(u+run,z,rise*.5+.038),q(u+run+1.62,z,rise*.5+.038),q(u+length,z,rise+.023),
    q(18.22,z,rise+.028),q(18.22,3.227,rise+.032))
  // Leave the alcove beyond the diagonal window open to the street.
  // The second row of bicycles can be seen from the waiting room.
  patch(9.513,4.552,11.195,7.793,'lunaTile',.033)
  for(const x of [6.624,10.495,14.573])post(x,1.713,.599,.623,-.132,4.898,concrete)
  for(let j=0;j<6;j++){
    bicycle(site(k,[...s.p(9.785+.846*j,2.468),s.angle+pi*.45],level+.039),0,0,j+1)
  }
  for(const u of [9.711,13.274]){
    post(u,4.51,.164,7.717,4.589,4.879,0xc1beb7,milk,0,true)
    post(u,5.177,.129,1.401,4.534,4.579,milk,milk,0,true)
    s.diffuser(u,5.177,4.525,.128,1.376,4.281,4.441,.7)
  }
  parkedBikes(s,[12.438,9.586],[21.532,9.586],14,.044,31,[2,8,11])
  const bay=site(k,[...s.p(0,0),s.angle+pi*.5],level+.042)
  for(const [i,x] of [14.13,17.909,19.867,21.848].entries())bicycle(bay,9.345,-x,i+2)
  for(const [j,x] of [2.104,6.318,10.623,15.477,20.238,23.301,26.684,31.941].entries()){
    timberPot(s,x,j%2?17.307:17.241,34+j,.043,j%2?.569:.613)
  }
  k.passage('Lower clinic · entry from street',q(24.763,18.284,.052),q(24.738,15.684,.039),q(25.193,13.041,.044),q(25.191,11.148,.04))
  k.passage('Lower clinic · walkway to FamilyMart',q(25.191,11.148,.04),q(23.711,12.547,.043),
    q(20.356,12.811,.041),q(5.219,12.823,.036),q(3.138,10.963,.036),
    q(2.918,8.739,.031),q(-16.076,8.389,.032),q(-22.906,9.72,.032))
  k.passage('Teaching D · stair to curb',q(5.026,z,.039),q(5.219,12.823,.036))
  k.passage('Teaching D · arcade to stair',q(-22.906,9.72,.032),q(-25.223,8.718,.032),q(-30.049,8.262,.032),
    q(-33.934,6.938,.026),q(-34.651,5.232,.026))
  k.passage('Teaching D · covered side entrance',q(5.026,z,.039),q(4.932,7.148,.041),
    q(6.04,6.037,.035),q(13.196,4.518,.029))
}

function loading(s){
  const {k,post,patch,q}=s
  // The stair opens into the upper gallery. Inside the cut, the half
  // landing sits above (and protects) the small bicycle rack.
  pierced(s,-.062,0,62.764,16.701,rise-.451,rise+.004,concrete,milk,
    [[-29.054,-26.61,-1.43,6.318]])
  k.flush('Teaching D · shop slab and corner stairwell')
  patch(-11.564,8.102,43.924,5.298,'lunaTile',.032,0xf1f3f5)
  patch(-11.564,10.745,43.918,.069,0xe9a12a,.049)
  patch(-20.411,-.352,22.198,11.284,'granite',.019)
  patch(-25.936,6.14,1.407,3.213,'lunaTile',.037)
  patch(-28.443,7.092,6.562,1.329,'ash',.048,0x797575)
  patch(-33.681,6.63,4.001,1.328,'ash',.046,0x787470,.223)
  for(let i=0;i<4;i++){
    const x=-26.824+i*8.347+(i?.438:0),v=10.386
    post(x,v,.647,.734,-.266,4.932,concrete)
    post(x,v,.675,.747,.021,.135,slate)
    if(i){
      post(x-.567,v,.429,.409,.036,.731,0x333343)
      post(x-.567,v,.482,.45,.717,.826,0x282a39)
      post(x-.567,v,.436,.382,.822,.896,0x24252b)
      post(x-.774,v,.043,.238,.749,.811,0x0d0d11)
    }else{
      column(s,x,v-.396,.064,.029,4.816,0xb4b3ab,10)
      for(const y of [.228,2.923,4.172])column(s,x,v-.396,.082,y,y+.044,0x484642)
      const a=edge(s,[x+.731,v+.292],[x+.731,v-.312])
      a.bar(.012,.588,.039,.106,ink,.371,-.216)
      a.bar(.292,.338,.081,.939,ink,.063,-.049)
      a.bar(.003,.603,.739,1.532,ink,.067,-.053)
      a.sign(.022,.581,1.286,1.497,'温馨提示','NOTICE',{bg:'#273e84',fg:'#fffeee'},.02)
      a.sign(.022,.581,.772,1.283,'爱护校园环境','请勿随地丢弃垃圾',{bg:'#33509a',fg:'#fffefd'},.021)
    }
  }
  post(-11.177,9.522,31.56,2.462,rise-.53,rise+.009,concrete,milk,0,true)
  post(-11.171,10.431,31.586,.443,4.299,4.842,0xbab9b1,milk,0,true)
  for(let x=-25.641;x<5;x+=2.112){
    post(x,7.913,.241,5.088,4.431,4.912,concrete,milk,0,true)
    column(s,x-.018,8.144,.068,4.249,4.518,0xe3dfd8,10,.097,true)
    column(s,x-.018,8.144,.056,4.232,4.256,0xffffee,10,.072,true)
  }
  // Paired white drain lines turn at the stair, below the grey cross beams.
  for(const z of [6.683,7.344]){
    const section=(x,v,y,dx,dz,i,r=.138)=>{
      const t=pi*i*.2,u=Math.cos(t)*r
      return q(x+dx*u,v+dz*u,y+Math.sin(t)*r)
    }
    const rings=[[4.533,z,4.263,0,1],[-25.221,z,4.263,0,1]]
    for(let i=1;i<=5;i++){
      const a=pi*i/10
      rings.push([-25.221-.512*Math.sin(a),z-.512*(1-Math.cos(a)),4.263,-Math.sin(a),Math.cos(a)])
    }
    rings.push([-25.733,z-2.062,4.263,-1,0])
    for(let j=1;j<rings.length;j++)for(let i=0;i<10;i++){
      const a=rings[j-1],b=rings[j]
      k.quad(section(...a,i),section(...a,i+1),section(...b,i+1),section(...b,i),0xe6e4dd)
    }
  }
  for(let x=-24.949;x<4.1;x+=3.974){
    post(x,7.011,.061,1.057,4.078,4.127,0xb2b4b1)
    for(const z of [6.496,7.528])post(x,z,.028,.027,4.123,4.887,metal)
  }
  const panes=[]
  familyMart(s,panes,rise+.007)
  // The bookshop opens to the arcade at the other end of the passage.
  // Some of the bays along the service road are back-of-house.
  const end=edge(s,[-6.473,5.472],[4.282,5.472])
  end.bar(0,end.w,-.143,4.913,cream,.294,-.265)
  for(let j=0;j<7;j++){
    const x=.174+j*1.501
    end.reveal(x,x+1.337,.236,3.216,.178,0xb4c5ce,steel,1,.064)
    end.panel(x,x+1.327,1.067,1.134,steel,.199)
  }
  end.panel(.037,end.w,3.483,4.421,'airScreen',.074,0x919598)
  bicycleApron(s,panes)
  scooter(s,-19.572,11.46,-1.041,.022,5,0x296456)
  timberPot(s,-18.067,11.681,28,.023,.647)
  for(const x of [-17.21,-8.725,-4.621]){
    timberPot(s,x,11.991,Math.round(-x),.023,.761)
  }
  k.flush('Teaching D · shopfronts, stairs and clinic')
  entranceGlass(k,panes)
}

export function serviceCourt(k,ds){
  const g=site(k),s=site(k,lowerGrid,level)
  const d=site(k,[...ds.p(0,0),ds.angle],level)
  k.art.area('Laboratory retail court')
  s.patch(371.997,80.39,56.008,58.588,'paving',.007)
  s.patch(372.341,80.39,55.312,57.846,'granite',.011)
  g.patch(378.69,112.789,64.47,17.179,'granite',.169)
  // Bay marks are confined to the lower vehicle court.
  for(let j=0;j<=5;j++)s.patch(357.983+j*2.654,86.147,.081,5.219,0xe5ddce,.049)
  s.patch(364.598,88.761,13.312,.081,0xf2ebe1,.051)
  serviceShuttles(s,d)
  microscopy(s)
  highTerrace(s,g)
  loading(d)
  clinicGarden(d)
}
