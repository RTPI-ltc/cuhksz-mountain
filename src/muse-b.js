// Two grids serve the street wing and the turn over the service square.
// The B219 venue notice puts the leisure terrace directly outside. The
// stair position and the intervening corridor are a playable reconstruction.
import {galleries} from './muse-gallery.js'
import {gathering} from './muse-events.js'
import {guest} from './muse-guest.js'
import {games} from './muse-pool.js'
import {quiet,seminar,study,reading} from './muse-study.js'
import {room} from './community-rooms.js'
import {pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {stair} from './teaching.js'
import {panelLight,ivory,ink,vent} from './muse-common.js'
import {glassPair} from './passage-doors.js'
import {pot} from './sports-fixtures.js'
import {bicycle} from './ling-west.js'

export const linkTop=8.653
export const upperOutline=[[40.147,4.268],[39.943,-39.658],[8.151,-57.882],[-.419,-42.93],[24.201,-28.817],[24.19,4.269]]
const pod=s=>room(s,8.414,-60.711,.5205)
const low=.19,level=4.632,olive=0x939859,putty=0xc8c3b7,cobalt=0x3c4384

export function museNorth(e,H){
  // Purple verse strips on the service-side end of C. An older pair
  // of green title panels was inferred here before the front photo.
  e.panel(.015,e.w-.015,linkTop,H,'porcelain',.064,0xeae9e5)
  e.panel(7.046,10.893,linkTop,H,0x625c5a,.099)
  for(let j=0;j<8;j++){
    const y=linkTop+.911+j*3.424
    e.bar(7.298,8.609,y,y+1.622,0x282831,.036,.106)
    e.panel(7.334,8.553,y+.077,y+1.476,'screen',.148)
    e.bar(7.215,8.728,y-.053,y+.089,0x7e7d7a,.279,.11)
  }
  for(const j of [0,1]){
    const a=1.006+j*3.186
    e.bar(a,a+2.521,linkTop+.396,H-.107,cobalt,.047,.17)
    e.panel(a+.017,a+2.508,linkTop+.417,H-.114,0x48408b,.225)
    // Only the portions above the tree canopy are legible.
    e.sign(a+.341,a+2.214,j?linkTop+1.834:linkTop+.987,H-3.794,
      j?'神州大地萬象更新晴空萬里光耀':'大灣展眸春暖　開曙光一片福照思廷','',
      {fg:'#f9e8a9',serif:true,vertical:true},.249)
    e.sign(a+.371,a+2.205,H-2.829,H-1.016,'思','MUSE',{serif:true,fg:'#e3be81'},.256)
  }
  e.sign(12.219,14.197,H-8.948,H-1.424,'思廷書院','',{vertical:true,fg:'#27354b',serif:true},.15)
}

function lobby(s){
  const {k,q,post}=s
  const g=room(s,0,0,0,low),e=edge(g,[38.497,-17.341],[38.497,-22.459])
  g.post(32.161,-17.398,12.431,39.526,-.414,-.008,0xbab4a9)
  g.patch(32.161,-17.398,12.431,39.526,'lunaTile',.006)
  g.patch(38.803,-19.9,2.66,4.612,'ashBrick',.011)
  e.bar(0,e.w,2.933,4.124,0x41494a,.18,-.079)
  e.pane(.039,e.w-.041,3.097,4.036,0xc4cbce,.107,4)
  for(const j of signs){
    const a=j<0?.024:3.768
    e.bar(a,a+1.318,.028,2.957,0x839693,.09,-.045)
    e.pane(a+.057,a+1.26,.117,2.839,0xbcc4c0,.078)
    e.bar(a,a+1.316,1.197,1.244,ink,.172,-.08)
    e.bar(j<0?a+1.263:a-.064,j<0?a+1.348:a+.017,.019,2.952,frame,.17,-.081)
  }
  e.sign(1.243,3.874,3.159,3.861,'思廷書院　B 棟','MUSE COLLEGE  ·  BLOCK B',
    {bg:'#365846',fg:'#eee7cf',serif:true},.136)
  glassPair('Muse B foyer',90,{warning:true,frame})(e.l,2.559,2.368,2.928)
  k.threshold(g.q(38.497,-19.9,.017),e.l.angle,2.295)
  // Reception, a clear sight line to the stair and the grey mail wall.
  g.post(32.08,-22.221,4.212,.724,.016,.967,0xbb9466)
  g.post(32.07,-22.191,4.331,.849,.965,1.042,milk)
  g.post(32.949,-22,.676,.09,1.111,1.53,ink)
  g.post(32.949,-22,.062,.053,1.029,1.148,frame)
  for(let i=0;i<30;i++)g.post(30.057+i*.139,-21.842,.031,.038,.121,.943,0x886442)
  g.post(32.341,-24.13,12.041,.198,-.1,4.22,ivory)
  const desk=edge(g,[29.112,-24.023],[34.922,-24.023])
  desk.bar(0,desk.w,.084,3.953,0x466152,.075)
  desk.sign(.864,4.94,1.629,2.454,'思廷書院','MUSE COLLEGE',{fg:'#f1d392',serif:true},.099)
  pot(g,34.783,-22.42,1.24)
  g.post(35.019,-15.163,6.932,.205,.018,4.201,putty)
  for(let i=0;i<12;i++)for(let j=0;j<5;j++){
    const y=.344+j*.343,x=32.256+i*.501
    g.post(x,-15.443,.484,.397,y,y+.326,0xb6babb)
    g.post(x,-15.646,.137,.019,y+.177,y+.197,0x565858)
  }
  for(const [x,z,b,d] of [[28.003,-23.974,3.31,.16],[26.398,-25.855,.174,4.02],
    [32.292,-31.352,10.586,11.787]]){
    g.post(x,z,b,d,.025,4.238,ivory,ivory,0,true)
  }
  g.post(32.628,-4.515,11.659,12.775,.006,4.221,olive)
  g.post(31.466,-12.731,.151,8.276,.006,4.235,ivory)
  g.post(35.343,-11.417,6.054,6.793,.006,4.231,0xa1a88e)
  for(const u of [28.468,31.109,33.844,36.556]){
    for(const v of [-22.941,-20.055,-17.612])panelLight(g,u,v,4.067,.883,.544)
    vent(g,u,-18.775,4.072,.372)
  }
  const sign=edge(g,[31.801,-18.391],[31.801,-21.451])
  sign.bar(.017,3.041,2.683,3.115,0x355847,.079)
  sign.sign(.059,2.989,2.724,3.078,'← 2F　功能房','',{fg:'#f1efdc'},.09)
  const p=(x,z,h=low+.013)=>q(x,z,h)
  k.passage('Muse B · lobby',p(43.249,-19.9,.178),p(40.944,-19.9,.19),p(38.497,-19.9),
    p(35.407,-19.9),p(28.318,-19.9),p(28.318,-17.563))
  k.flush('Muse B · reception and mailboxes')
}

function flights(s){
  const {k,post,q}=s
  const a=28.318,b=30.241,start=-17.329,end=-12.943,mid=(low+level)/2
  stair(s,a,start,low,mid-low,end-start,1.721,pi/2)
  stair(s,b,end,mid,level-mid,end-start,1.721,-pi/2)
  post((a+b)/2,-12.028,3.891,1.87,mid-.246,mid,ivory,ivory,0,true)
  post((a+b)/2,-11.08,4.072,.129,low,level+3.497,ivory)
  post(27.191,-13.97,.188,6.122,low,level+3.557,ivory)
  for(const x of [27.418,31.136]){
    post(x,-12.052,.136,1.883,mid-.212,mid+.931,putty)
    post(x,-12.052,.087,1.891,mid+.946,mid+1.04,metal)
  }
  for(const [h,number] of [[low+.91,'1'],[level+.91,'2']]){
    const wall=edge(s,[31.184,-10.967],[31.184,-17.309])
    wall.bar(.076,6.316,h-.914,h+2.275,ivory,.097,-.075)
    const inner=edge(s,[31.097,-17.309],[31.097,-10.967])
    inner.sign(.552,1.368,h+.068,h+.906,number+' F','',{bg:'#405540',fg:'#e4ca89'},.026)
  }
  const plaque=edge(s,[31.261,-11.188],[27.349,-11.188])
  plaque.sign(.904,2.984,mid+1.31,mid+1.814,'B 棟　·　2F','',{bg:'#405540',fg:'#f9f4dc'},.071)
  panelLight(s,29.394,-12.091,level+3.016)
  // Guard the high side of the cut but keep the return landing open.
  post(28.263,-17.373,2.002,.103,level-.102,level+.942,0xc1bdb4)
  post(28.263,-17.373,2.042,.109,level+.947,level+1.045,metal)
  const p=(x,z,h)=>q(x,z,h)
  k.passage('Muse B · return stair',p(a,-17.563,low+.013),p(a,start+.021,low+(mid-low)/13),p(a,end-.03,mid),
    p(a,-12.063,mid),p(b,-12.063,mid),p(b,end-.022,mid+(level-mid)/13),p(b,start+.027,level),
    p(b,-18.735,level+.006))
  k.flush('Muse B · two stair flights and the inner landing')
}

function arcade(f){
  const {k,post,q}=f
  f.patch(4.823,-1.649,65.459,8.451,'honey',.181,0xe9dfbc)
  const wall=edge(f,[37.718,2.765],[-28.878,2.765])
  const bay=(u,v,skin=olive)=>{
    const a=37.718-v,b=37.718-u
    wall.bar(a,b,-.018,4.352,skin,.238,-.228)
    wall.bar(a,b,.015,.316,0x565a54,.115)
  }
  const shop=(u,v)=>{
    const e=edge(f,[v,2.631],[u,2.631])
    e.bar(0,e.w,-.031,4.382,0x34363b,.231,-.179)
    e.curtain(.247,4.292,1,1.537,{trim:frame,d:.111,light:1})
    e.bar(.021,e.w-.013,1.978,2.05,frame,.132,.088)
  }
  for(const [u,v] of [[32.184,37.716],[17.957,26.306],[-20.014,.42]])shop(u,v)
  for(const [u,v] of [[26.302,32.214],[15.539,17.964],[.417,11.959],[-28.886,-20.012]])bay(u,v)
  // Recessed vertical fins, a service door and vent grids frame the
  // through passage seen in the lower left of the university photograph.
  for(const u of [6.504,8.549,9.477,11.486,17.103,29.667]){
    post(u,2.543,.177,.467,.085,4.319,0x818748)
    post(u,2.441,.207,.127,.083,4.324,0xaca965)
  }
  for(const [u,v] of [[.45,3.92],[4.467,6.311],[6.682,8.382],[9.641,11.32]]){
    wall.panel(37.718-v,37.718-u,3.529,4.112,'louver',.217,0x8a8372)
  }
  for(const x of [2.442,16.634,-23.974]){
    post(x,2.671,1.189,.159,.17,2.604,0x544541)
    post(x+.41,2.571,.066,.052,1.143,1.437,metal)
  }
  for(const u of [11.909,15.571]){
    post(u,8.395,.143,11.924,-.031,4.348,olive)
    post(u,2.497,.222,.25,.1,4.361,0x47494c)
  }
  post(13.739,2.644,3.623,.223,3.121,4.441,0x444348)
  post(13.739,2.527,1.632,.044,3.894,4.147,0x7c7c74)
  f.patch(13.738,8.685,3.476,13.449,'ash',.183)
  for(const z of [5.382,10.831,16.097])panelLight(f,13.751,z,4.249,.478,.354)
  for(const x of [21.596,30.78,-24.929])post(x,11.375,x<0?7.531:8.512,16.805,-.061,4.194,0xa4a392)
  // Slim metal cabinets in front of the pool-room window. Two fan
  // circles and a ribbed grille read from both sides of each unit.
  const rack=edge(f,[11.99,.804],[1.221,.804])
  rack.bar(0,rack.w,4.306,4.762,0x737171,1.839,-1.798)
  rack.bar(0,rack.w,4.734,4.802,0x97969b,.163,.078)
  for(let i=0;i<6;i++){
    const u=10.391-1.609*i,y=4.807
    post(u,1.542,1.427,1.06,y,6.422,0x9ba3a6)
    for(const j of signs){
      const face=edge(f,[u-j*.691,1.542+j*.544],[u+j*.691,1.542+j*.544])
      face.panel(.036,1.349,y+.092,6.346,'grill',.012,0x66737b)
      face.bar(.039,.27,6.163,6.33,0x436379,.033,.019)
      for(let n=0;n<4;n++)face.bar(.066+.379*n,.087+.379*n,y+.083,6.306,0x737779,.04,.022)
    }
    for(const x of [u-.507,u+.502])post(x,1.628,.127,1.066,4.75,4.899,0x545959)
  }
  k.flush('Muse · podium window wall, passage and AC housings')
  const rackFloor=room(f,-7.794,-1.211,-pi/2,.193)
  for(let j=0;j<17;j++)bicycle(rackFloor,.143*Math.sin(.87*j),j*.757-6.182,j)
  for(let j=0;j<6;j++)bicycle(rackFloor,.18*Math.sin(.75*j),-12.337+j*.737,j+3)
  k.flush('Muse · bicycle row under the long windows')
}

// Name and local reference point, room angle, left/right/front/back
// wall offsets, clear opening centre, rough width and dropped ceiling.
const rooms=[
  [212,'静思斋','b',34.024,-20.387,pi/2,-1.656,1.819,-5.597,1.513,-0.858,1.137,2.794], // 222
  [213,'研讨室','b',34.399,-24.714,pi/2,-0.717,2.547,-5.222,1.662,1.939,1.083,2.706], // 223
  [214,'自习室','t',35.135,7.061,0,-7.742,5.15,-4.438,2.504,-2.187,1.116,2.694], // 224
  [216,'阅读室','t',18.725,8.182,0,-6.077,3.531,-5.559,1.82,1.024,1.086,2.726], // 225
  [218,'桌球室','t',6.454,5.498,0,-4.997,2.084,-2.875,4.504,1.352,1.071,2.832], // 226
  [0,'访客房 B','b',35.85,-5.314,pi/2,-0.877,2.974,-3.774,2.611,-0.115,1.101,3.447], // 227
  [219,'多功能活动室','t',-4.926,4.622,-pi/2,-5.681,1.842,-8.133,6.234,3.701,1.531,2.88], // 228
]
function classes(b,t){
  const {k}=b
  const make={212:quiet,213:seminar,214:study,216:reading,218:games,0:guest,219:gathering}
  for(const [number,name,key,x,z,yaw,L,R,F,B,m,w,H] of rooms){
    const l=room(key==='b'?b:t,x,z,yaw)
    const id=number?'B'+number:'访客房 B'
    k.art.area('Muse '+id,number===218?.994:number===212?.705:number===219?.568:.113)
    make[number](l,{L,R,F,B,m,w,H,id,name})
    k.flush('Muse '+id+' · furnishings, fabric and fixtures')
  }
}
export function museB(s){
  const {k}=s,f=pod(s),b=room(s,0,0,0,level),t=pod(b)
  // The floor is continuous except at the stair. A small outside deck
  // reaches across to C, with room for the B219 terrace behind the glass.
  piercedPlan(s,upperOutline,[[[27.218,-17.309],[31.32,-17.309],[31.32,-11.002],[27.218,-11.002]]],
    level,'terrazzo',.334,0xe6e3dd,0xe1dfd4,'zinc')
  f.post(-13.874,9.632,30.67,15.746,4.317,level,0xaaa69b)
  f.patch(-13.879,9.664,30.601,15.692,'terrazzo',level+.005,0xe6e2db)
  f.post(-6.247,6.464,15.157,8.747,8.243,8.569,ivory,0x918f88,0,true)
  f.post(-6.251,2.399,15.124,.471,8.414,8.842,0xd2d3cf,0x696965)
  f.patch(-6.307,6.409,14.831,8.083,'roof',8.584)
  k.flush('Muse B · podium and stair aperture')
  arcade(f)
  lobby(s)
  flights(s)
  classes(b,t)
  galleries(b,t)
  k.art.area('Muse')
}
