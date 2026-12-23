// West entrance reference: four consecutive directions of university VR 94.
// Tower grids follow the mapped footprints. Ground-floor bay sizes, artwork,
// intermediate landings and the short return stair are interpreted from view.
import {edge,volume} from './envelope.js'
import {pi,signs} from './site.js'
import {glyph} from './lettering.js'
import {azalea,clippedTree} from './horticulture.js'
import {groundcover} from './border.js'
import {column,beam} from './spatial.js'

const white=0xf3f0e6,ivory=0xe6e2d9,stone=0xaaa79e,gray=0x555357,ink=0x343031
const lemon=0xefd377,gold=0xddaf3e,rail=0x463e35,pipes=0x9c3c35
function paint(col,variant){
  return (c,w,h)=>{
    c.fillStyle='#fffdf4'
    c.fillRect(0,0,w,h)
    const swirl=(x,z,length,y,bend,width,tone)=>{
      c.beginPath()
      c.moveTo(x,z)
      c.bezierCurveTo(x+.225*length,z+bend,x+.76*length,y-bend,x+length,y)
      c.lineWidth=width;c.strokeStyle=tone;c.stroke()
    }
    const shade=['#e85c47','#8261b7','#edc338','#409460','#4d559f']
    if(col){
      for(let i=0;i<6;i++){
        const n=i+variant
        swirl(-50,i*225-46,260,176+i*225-(n%3)*142,(n%2?-1:1)*58,53+(n%3)*17,shade[n%5])
      }
      c.fillStyle='#fff9d9';c.fillRect(2,225,124,527)
      c.fillStyle='#373042';c.textAlign='center';c.font='bold 26px sans-serif'
      for(const [j,str] of ['WORK','SMART','PLAY','HARD'].entries())c.fillText(str,64,291+j*43)
      // Small original owl with round glasses on a field of yellow.
      c.fillStyle='#8079b5';c.beginPath()
      c.moveTo(4,551);c.lineTo(64,584);c.lineTo(124,551)
      c.quadraticCurveTo(114,718,64,710);c.quadraticCurveTo(14,718,4,551);c.fill()
      for(const x of [37,91]){
        c.fillStyle='#fff1ca';c.beginPath();c.arc(x,607,26,0,2*pi);c.fill()
        c.fillStyle='#383553';c.beginPath();c.arc(x+1,612,14,0,2*pi);c.fill()
        c.fillStyle='#fff';c.beginPath();c.arc(x+6,608,6,0,2*pi);c.fill()
      }
      c.fillStyle='#efb040';c.beginPath();c.moveTo(52,636);c.lineTo(77,636);c.lineTo(65,652);c.fill()
    }else{
      for(let i=0;i<7;i++){
        const a=i*158+variant*57
        swirl(a-285,-24,234+(i%3)*56,161,i%3===1?149:-51,[22,27,46,56][i%4],shade[(i+variant)%5])
      }
      c.fillStyle='#f9f1c2';c.fillRect(354,22,311,79)
      c.fillStyle='#be4d34';c.textAlign='center';c.font='900 63px sans-serif'
      c.fillText('SHAW',510,87)
    }
  }
}
function mural(e,key,x,X,y,Y,dep=.02,column=false,i=0){
  const {k,q}=e.l
  k.art.illustration(key,column?128:1024,column?1024:128,paint(column,i))(
    [q(x,dep,y),q(X,dep,y),q(X,dep,Y),q(x,dep,Y)])
}
export function lemonBays(e,name){
  // On the storey immediately below the open commons, the long
  // windows have the same yellow fins as the study rooms above.
  const w=e.w,n=name==='F'?8:11,dx=w/n
  e.panel(.03,w-.03,4.409,8.332,0x675f60,.03)
  {
    const y=4.41
    e.bar(.014,w-.021,y,y+.384,ivory,.487,.026,white,true)
    for(let i=0;i<n;i++){
      const l=i*dx,r=l+dx
      const left=l+(i%3?.55:.311),right=r-.523,m=(left+right)*.5
      if(name==='D'&&i===5)continue // bridge doorway at the 4.5 m landing
      e.panel(left-.083,right+.083,y+.901,y+3.121,ink,.054)
      e.pane(left,right,y+1.013,y+3.039,i%3?0xced4e7:0x979cb5,.079,2)
      e.panel(m-.032,m+.036,y+1,y+3.067,gray,.107)
      e.panel(left,right,y+2.547,y+2.61,gray,.106)
      e.bar(l+.08,left-.037,y+.346,y+3.314,lemon,.393,.015,lemon,true)
      e.bar(r-(i%3?.356:.426),r-.053,y+.335,y+3.322,i%4?0xe9cd74:ivory,.336,.02,lemon,true)
    }
  }
  e.bar(0,w,7.741,8.4,white,.677,.02,ivory,true)
}
function lobby(s,x,z,w,d,label,face=1){
  const room=volume(s,x,z,w,d,-.37,4.172,0x655e58,stone)
  for(let i=0;i<4;i++){
    const e=room[i]
    const u=e.w/2+(label==='E'?.871:label==='D'?-.826:0),width=label==='E'?3.041:Math.min(3.55,e.w*.431)
    const right=label==='D'&&i===1?14.564:e.w
    e.curtain(.207,3.257,1,1.428,{d:.084,fins:.065,light:0,trim:gray,band:.174,right,
      openings:i===face?[e.doorCut(u,width,2.946,.176)]:[]})
    e.panel(.017,right-.017,3.255,3.939,'louver',.163,0x47444a)
    if(i!==face)continue
    e.door(u,width,2.946,.176,4,.208,false)
    const panel=label==='E'?.877:.194
    if(label==='E')e.bar(u-2.54,u+2.54,3.239,3.924,ink,.817,.031,stone,true)
    e.sign(u-2.417,u+2.417,3.308,3.895,'逸夫书院　'+label+' 座','',{bg:'#39373b',fg:'#f8ecc4'},panel)
  }
}
function eCourt(s,w,d,flight){
  const {post}=s
  const face=edge(s,[-w/2,d/2],[w/2,d/2]),length=w-.686
  const pitch=length/8,v=d/2-.342
  for(let i=0;i<=8;i++){
    const x=(i-4)*pitch
    for(const z of [v,.084,-v]){
      post(x,z,.538,.63,-.44,4.266,white)
      if(z===v)post(x,z,.569,.688,.117,4.032,0xf4db85)
    }
    if(i<7)post(x,0,.215,d,3.979,4.405,ivory,white,0,true)
    const center=w/2+x
    mural(face,'Shaw · owl and streamers '+i%2,center-.287,center+.287,.178,3.984,.026,true,i%2)
    if(i<8&&i!==4)mural(face,'Shaw · athletics ribbon '+i%2,center-.262,center+pitch-.25,3.979,4.51,.121,false,i%2)
  }
  // Exposed ceiling services, split into two bays by a deep white beam.
  post(0,v,w,.692,3.966,4.512,white,ivory,0,true)
  post(-2.37,0,w-4.74,.469,3.972,4.413,ivory,white,0,true)
  for(const z of [6.3,1.135]){
    beam(s.k,s.q(-16.38,z,3.737),s.q(12.21,z,3.737),.098,.094,pipes)
    for(let i=0;i<10;i++){
      post(i*2.874-15.83,z,.056,.146,3.636,4.295,0x5f5952)
      s.diffuser(i*2.874-15.83,z-.7,4.217,.103,.341,3.923,4.136,.331)
      post(i*2.874-15.83,z-.7,.121,.353,4.217,4.362,0xfff1cc,white,0,true)
    }
  }
  for(let i=0;i<4;i++){
    const x=(i-3.5)*pitch
    s.patch(x,4.56,3.41,5.19,'ash',.182)
    for(const j of signs)post(x+1.683*j,4.56,.054,5.21,.181,.2,white)
    for(const j of signs)post(x+j*.719,2.345,.614,.17,.181,.318,gray,gold)
  }
  lobby(s,-7.11,-3.992,19.04,7.43,'E')
  // The two golden letters are set under the overhang, in depth.
  for(const [letter,x,z] of [['E',8.31,4.418],['F',8.31,-4.3]]){
    post(x+.69,z,1.581,.511,.122,.224,stone,ivory)
    glyph(s,letter,x,z,.216,1.38,1.836,.446,0xe4b229,0xb5731e)
    clippedTree(s,x-.615,z,.663,.154)
  }
  for(const x of [7.72,16.635])azalea(s,x,9.1,.696)
  const end=edge(s,[w/2,d/2],[w/2,-d/2])
  end.bar(0,8.616,3.947,4.53,white,.14,-.073,white,true)
  end.sign(.462,8.139,4.015,4.432,'SHAW COLLEGE OFFICE','',{fg:'#8b3642',font:'700'},.091)
  mural(end,'Shaw · owl and streamers 1',.029,.649,.182,3.931,.026,true,1)
  // Double flight visible behind the right pier. A small flat landing
  // between the flights keeps the route at its actual walked elevation.
  post(16.636,2.433,.536,5.01,.083,4.379,white)
  flight(s,[15.39,5.511],[15.39,1.508],.158,2.314,1.73)
  post(14.457,.636,3.645,1.853,2.073,2.316,ivory,white,0,true)
  flight(s,[13.525,1.508],[13.525,5.511],2.316,4.495,1.73)
  post(14.434,6.662,4.43,2.319,4.17,4.497,white,stone,0,true)
  // Leave the upper flight open to the light well, including the inside
  // half of the landing. There is a full head height over the stairs.
  post(-2.308,0,w-4.616,d,4.207,4.483,white,stone,0,true)
  post(14.646,-4.383,4.627,d*.5-.346,4.212,4.483,white,stone,0,true)
  post(14.656,8.107,4.644,.616,4.198,4.483,white,stone,0,true)
  post(14.634,3.778,4.638,9.017,7.419,7.693,white,ivory,0,true)
  post(12.243,3.78,.104,8.97,4.408,7.557,ivory)
  post(14.531,-.374,4.617,.243,4.251,7.416,ivory)
  s.rail([14.48,5.602],[16.536,5.602],4.497,.983,ink,.27)
  s.rail([14.481,1.628],[14.481,5.603],2.317,1.11,rail,.171)
  edge(s,[12.316,7.891],[12.316,5.434]).door(1.23,1.583,2.376,4.499,2,.091,false)
}
function dCourt(s,w,d){
  lobby(s,7.069,-1.329,18.818,11.411,'D')
  const {post}=s,front=edge(s,[-w/2,d/2],[w/2,d/2])
  for(let i=0;i<=6;i++){
    const x=(i-3)*(w-1.62)/6
    for(const z of signs)post(x,(d*.5-.743)*z,.387,.493,-.361,4.318,ivory)
    post(x,0,.361,d,3.934,4.397,ivory,white,0,true)
  }
  // Yellow fins flank the recessed door. Dark stone carries a simple D.
  for(const x of [-1.877,-.346,1.284,8.611,9.435,10.681,11.63]){
    post(x,4.892,.457,.947,.169,4.345,lemon,lemon)
  }
  const U=w-4.86
  front.panel(U,U+4.66,.084,4.235,'basalt',-2.554)
  front.sign(U+.519,U+2.751,1.327,3.271,'D','',{fg:'#f4efe1',font:'400'},-2.523)
  for(const j of [1,2,3,4]){
    const x=7.768+j*.627
    post(x,5.537,.588,.643,.158,1.217,[ink,0x2b6661,0x398673,0x4c758b,0x916541][j])
    post(x,5.537,.632,.672,1.191,1.272,ink,gray)
    post(x,5.867,.342,.014,.735,.891,ivory)
  }
}
export function shawGround(s,name,w,d,flight){
  const {post}=s
  if(name!=='E')post(0,0,w,d,4.269,4.431,ivory,white,0,true)
  if(name==='E')eCourt(s,w,d,flight)
  else if(name==='D')dCourt(s,w,d)
  else{
    // Recess the leaves in a clear bay between the columns.
    lobby(s,-.044,-.28,w-5.027,d-5.56,'F')
    s.post(-.317,6.871,16.623,4.684,-.286,.142,stone)
    s.patch(-.317,6.871,16.609,4.667,'ash',.164)
    s.patch(-.055,6.163,4.172,.137,'louver',.181)
    s.k.passage('Shaw F · sheltered forecourt',s.q(-.046,5.311,.164),s.q(-.046,8.277,.164),s.q(7.864,8.277,.164))
    for(const i of signs)for(let j=0;j<6;j++)post(-w*.5+.68+(w-1.36)*j/5,i*(d/2-.58),.531,.469,-.38,4.336,white)
  }
}

function shelter(s){
  // The screen at the open end of the D terrace has two stacked bays
  // of timber fins. From the entry only the near edge of the frame shows.
  const {post}=s
  post(158.329,-119.641,3.182,16.847,12.056,12.518,ivory,white,0,true)
  post(161.147,-111.742,8.926,.97,-2.481,.243,stone,ivory)
  post(161.375,-114.882,8.05,5.537,-1.618,.152,stone,ivory)
  for(let j=0;j<5;j++)post(161.255,-114.085-j*.741,8.073,.061,.15,.161,stone)
  post(163.895,-135.15,6.167,32.311,12.078,12.514,ivory,white,0,true)
  post(160.607,-147.767,1.421,7.039,12.076,12.518,ivory,white,0,true)
  post(162.516,-114.742,6.07,7.036,12.05,12.519,ivory,white,0,true)
  post(165.184,-116.288,.478,.489,-.871,12.15,white)
  for(const x of [156.811,165.469])post(x,-111.629,.452,.81,-.386,12.311,white)
  for(const h of [0,4.164,12.16])post(161.064,-111.627,8.797,.826,h-.263,h+.267,white)
  for(let i=0;i<18;i++){
    const x=157.409+i*.452
    post(x,-111.496,.144,.516,.24,4.09,0x905936,stone)
    post(x,-111.551,.128,.54,4.218,12.09,0x986847,stone)
  }
  for(const z of [-111.201,-112.049]){
    const a=z<-111.62?-1:1
    s.sign([161.187-2.164*a,z],[161.187+2.164*a,z],2.089,2.903,'逸夫书院','SHAW COLLEGE',
      {bg:'#f6ead3',fg:'#876044',font:'700'})
  }
}

export function westSteps(s,g,flight){
  const {post}=s
  const deck=(u,v,w,d,h)=>post(u,v,w,d,h-.323,h,white,stone,0,true)
  const guard=(x,z,X,Z,y)=>{
    const a=s.q(x,z,y),b=s.q(X,Z,y),n=Math.ceil(Math.hypot(x-X,z-Z)/.166)
    beam(s.k,s.q(x,z,y+1.03),s.q(X,Z,y+1.03),.075,.078,0xa9814a)
    beam(s.k,s.q(x,z,y+.14),s.q(X,Z,y+.14),.032,.042,rail)
    for(let i=0;i<=n;i++){
      const P=a.map((x,j)=>x+(b[j]-x)*i/n)
      const end=P.slice();end[1]+=1.031
      beam(s.k,P,end,i%9?.024:.049,.033,rail)
    }
  }
  g.patch(150.47,-141.82,34.31,26.956,'sand',.171,0xf2eceb)
  g.patch(142.39,-171.19,16.46,24.93,'granite',.169)
  g.patch(158.6,-121.602,15.447,14.788,'sand',.182,0xf6e7dd)
  // A sheltered side lane and a planted elbow at the inside of the turn.
  const planting=[[108.8,-146.27],[139.1,-143.48],[140.28,-141.03],[140.28,-114.73],[110.57,-112.57]]
  g.fill(planting,'lawn',.198,0xadbf8d)
  for(let i=0;i<10;i++){
    const x=111.514+i*2.941,z=-145.263+i*.272
    g.planter(x,z,2.996,1.657,.313,.093,true)
    groundcover(g,x,z,2.976,1.621,1.314,24,.434)
    if(i%2===0)g.tree(x,z,3.98,.234+.058*i)
  }
  for(let i=0;i<9;i++){
    const z=-140.96+i*3.179
    g.planter(139.221,z,1.833,3.21,.312,.012,true)
    groundcover(g,139.165,z,1.804,3.16,1.272,24,.504)
    if(i%2===0)g.tree(138.163,z,4.03,.229+.061*i)
    if(i%3===0)g.tree(132.151,z-2.97,4.959,.333)
  }
  for(const [x,z] of [[141.312,-143.529],[142.118,-138.713],[141.782,-125.419]])azalea(g,x,z,.562)
  // Ground to first deck, and the two staggered return flights on D.
  flight(s,[151.517,-151.519],[154.896,-151.519],.181,2.349,2.152)
  deck(155.812,-151.519,1.863,2.191,2.35)
  flight(s,[156.741,-151.519],[160.18,-151.519],2.35,4.494,2.152)
  deck(162.959,-151.516,5.62,2.235,4.494)
  for(const z of [-150.478,-152.554]){
    guard(154.962,z,156.731,z,2.35)
    guard(160.195,z,z<-151?165.731:163.097,z,4.495)
  }
  for(const x of [155.077,160.885,165.51])post(x,-152.014,.257,.268,-.365,x<158?2.281:4.496,white)
  deck(164.485,-137.581,2.688,25.723,4.496)
  deck(160.415,-132.455,5.489,11.213,4.494)
  deck(160.17,-145.067,2.433,1.936,6.493)
  deck(162.437,-151.223,7.074,2.541,8.494)
  deck(164.553,-137.991,2.712,24.155,8.494)
  for(const [u,v] of [[164.48,-132.021],[164.48,-142.609],[164.48,-149.725],[164.48,-125.43]]){
    post(u+1.03,v,.208,.248,-.38,12.26,white)
  }
  flight(s,[160.17,-138.026],[160.17,-144.112],4.495,6.492,2.303)
  flight(s,[160.17,-145.971],[160.17,-149.994],6.492,8.494,2.303)
  for(const x of [159.048,161.307])guard(x,-145.953,x,-144.125,6.492)
  guard(157.762,-138.005,157.762,-126.901,4.493)
  guard(157.762,-137.98,159.037,-137.98,4.493)
  guard(161.277,-137.98,163.181,-137.98,4.493)
  guard(163.174,-138.017,163.174,-150.386,4.494)
  guard(163.24,-149.904,163.24,-125.95,8.495)
  guard(158.99,-152.452,165.812,-152.452,8.493)
  for(const x of [158.998,162.317]){
    for(const z of [-137.62,-131.964,-127.4])column(s,x,z,.208,-.288,4.408,white,10)
  }
  // The exposed lower stair ends beside the tall screen, not on the road.
  flight(s,[159.134,-118.833],[159.134,-126.884],.18,4.493,2.427)
  guard(160.361,-126.903,163.073,-126.903,4.494)
  guard(163.097,-124.775,165.71,-124.775,4.494)
  for(const z of [-149.911,-144.311]){
    s.planter(156.181,z,4.364,1.222,.478,.02,true)
    groundcover(s,156.181,z,4.172,1.241,.663,24,.69)
    clippedTree(s,156.193,z,.971,.631)
  }
  s.planter(162.73,-120.58,3.552,4.612,.577,.032,true)
  groundcover(s,162.73,-120.58,3.391,4.48,.561,56,.747)
  for(const h of [4.5]){
    const a=edge(s,[165.49,-151.1],[165.49,-116.71])
    a.door(17.223,2.343,2.638,h,2,.847,false)
  }
  // White soffit between E and the upper return landing.
  post(154.394,-151.222,9.113,2.519,8.141,8.485,white,stone,0,true)
  post(154.394,-151.221,9.224,2.574,12.117,12.511,white,ivory,0,true)
  guard(149.847,-150.015,158.876,-150.015,8.488)
  guard(149.847,-152.433,158.876,-152.433,8.488)
  for(const x of [150.128,158.664])post(x,-152.297,.293,.317,8.271,12.357,white)
  shelter(s)
  s.k.passage('Shaw West · D overbridge to E and F',
    s.q(164.278,-133.891,8.494),s.q(164.278,-151.228,8.494),
    s.q(160.122,-151.228,8.494),s.q(150.851,-151.124,8.494))
  s.k.passage('Shaw West · paired terraces',
    s.q(151.491,-151.519,.17),s.q(154.93,-151.519,2.348),s.q(156.701,-151.519,2.346),
    s.q(160.209,-151.519,4.49),s.q(164.085,-151.519,4.493),s.q(164.085,-132.409,4.493),
    s.q(160.165,-132.409,4.493),s.q(160.165,-137.973,4.493),s.q(160.165,-144.128,6.489),
    s.q(160.165,-145.947,6.492),s.q(160.165,-150.039,8.492),s.q(160.165,-151.228,8.494))
}
