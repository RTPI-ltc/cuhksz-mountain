// West entrance reference: four consecutive directions of university VR 94.
// Tower grids follow the mapped footprints. Ground-floor bay sizes, artwork,
// intermediate landings and the short return stair are interpreted from view.
import {edge,volume} from './envelope.js'
import {pi,signs} from './site.js'
import {glyph} from './lettering.js'
import {azalea,clippedTree,flowerTrough,sapling} from './horticulture.js'
import {groundcover} from './border.js'
import {westEvents} from './shaw-function.js'
import {westRhythm} from './shaw-sky.js'
import {westGate} from './shaw-gate.js'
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
  if(name==='D')return westRhythm(e,4.409)
  const w=e.w,n=name==='F'?8:11,dx=w/n
  e.panel(.03,w-.03,4.409,8.332,0x675f60,.03)
  {
    const y=4.41
    e.bar(.014,w-.021,y,y+.384,ivory,.487,.026,white,true)
    for(let i=0;i<n;i++){
      const l=i*dx,r=l+dx
      const left=l+(i%3?.55:.311),right=r-.523,m=(left+right)*.5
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
  const face=edge(s,[-w/2,d/2],[w/2,d/2]),v=d/2-.342
  const xs=[-16.62,-12.483,-8.09,-3.876,.168,4.626,9.218,13.747,16.679]
  for(let i=0;i<=8;i++){
    const x=xs[i],pitch=xs[i+1]-x
    for(const z of [v,.084,-v]){
      post(x,z,.538,.63,-.44,4.266,white)
      if(z===v)post(x,z,.569,.688,.117,4.032,0xf4db85)
    }
    if(i<7)post(x,0,.215,d,3.979,4.405,ivory,white,0,true)
    const center=w/2+x
    mural(face,'Shaw · owl and streamers '+i%2,center-.287,center+.287,.178,3.984,.026,true,i%2)
    if(i<8&&i!==4)mural(face,'Shaw · athletics ribbon '+i%2,center-.262,center+pitch-.25,3.991,4.729,.129,false,i%2)
  }
  // Exposed ceiling services, split into two bays by a deep white beam.
  post(0,v,w,.692,3.966,4.729,white,ivory,0,true)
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
    const x=(xs[i]+xs[i+1])*.5
    s.patch(x,4.56,3.41,5.19,'ash',.182)
    for(const j of signs)post(x+1.683*j,4.56,.054,5.21,.181,.2,white)
    for(const j of signs)post(x+j*.719,2.345,.614,.17,.181,.318,gray,gold)
  }
  lobby(s,-7.11,-3.992,19.04,7.43,'E')
  // The two golden letters are set under the overhang, in depth.
  for(const [letter,x,z,w,h] of [['E',4.384,3.55,1.32,1.822],['F',3.448,-7.08,1.496,2.14]]){
    post(x+w/2,z,w+.158,.511,.122,.224,stone,ivory)
    glyph(s,letter,x,z,.216,w,h,.446,0xe4b229,0xb5731e)
    clippedTree(s,x-.615,z,.663,.154)
  }
  for(const x of [3.31,15.617])azalea(s,x,8.952,.506)
  // Two red landing valves share the planter at the end column.
  for(const j of [0,1]){
    const x=16.832-j*.598,z=8.721
    column(s,x,z,.06,.155,.971,0xa63430,9)
    column(s,x,z,.131,.544,.74,0x9b3929,9)
    post(x,z,.478,.112,.822,.947,pipes)
    post(x+.199,z,.092,.241,.786,.898,stone)
  }
  // A second mural on the broad side of the corner column.
  const short=edge(s,[w/2,d/2-.17],[w/2,d/2-6.16])
  mural(short,'Shaw · owl and streamers 0',.077,.721,.179,3.972,.039,true,0)
  const end=edge(s,[w/2,d/2],[w/2,-d/2])
  end.bar(0,8.616,3.947,4.53,white,.14,-.073,white,true)
  end.sign(.462,8.139,4.015,4.432,'◀◀  SHAW COLLEGE OFFICE','',{fg:'#8b3642',font:'700'},.091)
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
  const slab=volume(s,7.572,-1.427,18.377,11.411,-1.315,4.172,0x575756,stone)
  for(const j of [0,3])slab[j].curtain(.177,3.284,1,1.316,{fins:.053,opaque:true})
  slab[2].panel(.035,slab[2].w-.035,-1.063,4.25,'basalt',.123,0x88898f)
  const {post}=s,front=edge(s,[-w/2,d/2],[w/2,d/2])
  for(let i=0;i<=6;i++){
    const x=(i-3)*(w-1.62)/6
    for(const z of signs)post(x,(d*.5-.743)*z,.387,.493,-.361,4.318,ivory)
    post(x,0,.361,d,3.934,4.397,ivory,white,0,true)
  }
  // Yellow fins flank the recessed door. Dark stone carries a simple D.
  for(const x of [-1.96,-.54,.402,.993,3.482,4.401,5.711,6.816,8.111]){
    post(x,5.544,.597,1.146,.163,4.283,0xecc462)
  }
  const glass=edge(s,[-2.411,5.238],[7.918,5.238])
  glass.pane(0,10.229,.148,4.073,0x56636b,.021,7)
  for(const x of [1.111,3.339,5.727,7.191,9.028])glass.bar(x,x+.076,.152,4.379,gray,.119)
  glass.door(4.645,1.566,2.581,.192,2,.267,false)
  glass.bar(4.472,4.818,2.918,3.23,ivory,.087,.224)
  const U=w-8.619
  front.panel(U,U+8.614,.084,4.235,'basalt',-.729)
  front.pane(U+.202,U+1.759,.592,3.994,0x8593a2,-.671,1,2)
  front.door(U+1.068,1.587,2.311,.19,1,-.52,false)
  front.sign(U+2.947,U+4.667,1.372,3.185,'D','',{fg:'#f4efe1',font:'400'},-.661)
  for(const j of [1,2,3,4]){
    const x=6.468+j*.627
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
  g.patch(141.1,-136.88,44,28,'courtPavers',.194,0xe3d5d2)
  g.patch(142.39,-171.19,16.46,24.93,'granite',.169)
  g.patch(158.6,-121.602,15.447,14.788,'courtPavers',.183,0xf6e7dd)
  // The paving turns into a side lane past a rounded hedge, with a
  // single potted azalea in the shade under the last tree.
  const hedge=[[117.827,-138.456],[138.332,-138.114],[140.134,-137.822],[141.824,-136.374],
    [142.832,-134.599],[143.472,-131.761],[145.289,-118.462],[144.411,-115.541]]
  g.fill([...hedge,[109.44,-114.528],[109.733,-138.148]],'lawn',.212,0xadbf8d)
  for(let i=1;i<hedge.length;i++){
    const a=hedge[i-1],b=hedge[i],L=g.k.dist(a,b),N=Math.ceil(L/2.984)
    g.kerb(a,b,.156,.17,.291,0xb5a28b)
    for(let j=0;j<N;j++){
      const r=(j+.5)/N,x=a[0]+(b[0]-a[0])*r-(b[1]-a[1])/L*.889,z=a[1]+(b[1]-a[1])*r+(b[0]-a[0])/L*.889
      groundcover(g,x,z,i<4?L/N+.211:1.719,i<4?1.743:L/N+.204,1.272,21,.384)
    }
  }
  for(const [x,z,r] of [[120.113,-136.028,4.193],[132.399,-135.219,4.213],[139.696,-132.311,3.341],
    [140.252,-127.203,3.168],[142.211,-121.88,4.181],[133.24,-124.181,4.38]])g.tree(x,z,r,.279)
  flowerTrough(g,146.752,-133.529,.691,1.426,.22)
  for(const [x,z] of [[140.436,-133.655],[142.291,-129.41],[143.18,-125.21]])
    groundcover(g,x,z,3.272,4.153,2.033,36,.48)
  // One tree and a clipped hedge hide the returning stair supports.
  s.planter(158.765,-139.994,3.463,4.026,.129,.142,true)
  groundcover(s,158.818,-140.215,3.381,4.276,.734,66,.258)
  sapling(s,158.213,-138.931,.532,.214,1)
  sapling(s,160.089,-138.179,.658,.212,3)
  s.planter(159.663,-139.121,1.651,2.787,.132,.137,true)
  groundcover(s,159.663,-139.121,1.61,2.754,.817,26,.249)
  // The two stair arrivals share the same long gallery on the west
  // face of D. Leave the slab open over both the lower flights.
  flight(s,[156.188,-142.682],[156.188,-146.611],.185,2.347,2.037)
  deck(157.281,-147.574,4.273,1.966,2.349)
  flight(s,[158.374,-146.611],[158.374,-142.682],2.349,4.493,2.037)
  deck(161.467,-141.429,8.231,2.542,4.495)
  for(const x of [155.197,159.373])guard(x,-146.624,x,-148.509,2.351)
  guard(155.197,-148.509,159.373,-148.509,2.35)
  guard(157.379,-142.611,157.379,-140.174,4.494)
  guard(157.379,-140.174,163.504,-140.174,4.494)
  guard(159.411,-142.643,165.544,-142.643,4.494)
  for(const [x,z,h] of [[155.337,-148.134,2.157],[158.011,-140.622,4.209],[162.961,-141.23,4.211]])post(x,z,.223,.267,-.365,h,white)
  deck(164.485,-133.374,2.688,14.183,4.494)
  deck(161.432,-130.729,3.472,7.718,4.493)
  deck(162.474,-137.991,2.113,1.889,6.493)
  deck(162.474,-142.338,2.11,1.534,8.494)
  deck(160.127,-144.263,11.23,2.382,8.494)
  flight(s,[162.474,-134.523],[162.474,-137.068],4.494,6.492,2.079)
  flight(s,[162.474,-138.911],[162.474,-141.595],6.492,8.495,2.079)
  for(const x of [161.451,163.492]){
    guard(x,-137.048,x,-138.929,6.492)
    guard(x,-141.596,x,-143.12,8.494)
  }
  guard(159.754,-134.523,159.754,-126.901,4.493)
  guard(159.754,-134.523,161.427,-134.523,4.493)
  guard(163.504,-134.523,163.504,-140.176,4.494)
  guard(163.512,-143.129,165.536,-143.129,8.495)
  guard(154.729,-143.119,161.431,-143.119,8.495)
  guard(157.447,-145.414,165.713,-145.414,8.495)
  for(const x of [160.06,162.681])for(const z of [-134.392,-127.4])column(s,x,z,.121,-.288,4.376,0x87817e,10)
  // The front stair returns in the portal. Its second run is further
  // back than the first in VR 25. The other stair is seen from VR 94.
  deck(164.132,-117.953,1.913,2.318,.126)
  flight(s,[163.208,-117.968],[159.265,-117.968],.126,2.348,2.104)
  deck(158.371,-119.082,1.844,4.346,2.348)
  flight(s,[159.265,-120.153],[162.84,-120.153],2.348,4.493,2.083)
  deck(164.229,-119.098,2.815,4.266,4.494)
  deck(164.451,-123.754,2.647,5.118,4.494)
  for(const z of [-121.185,-116.976])guard(157.548,z,159.265,z,2.348)
  guard(157.531,-121.191,157.531,-116.956,2.348)
  guard(162.902,-116.997,165.417,-116.997,4.494)
  guard(162.901,-116.992,162.901,-119.068,4.494)
  guard(163.181,-121.257,163.181,-126.871,4.494)
  // A landing above a garden at knee height receives the south stair.
  deck(160.911,-120.723,2.351,1.581,.181)
  flight(s,[160.911,-121.492],[160.911,-126.884],.181,4.493,2.31)
  guard(162.092,-126.903,163.073,-126.903,4.494)
  s.planter(158.861,-123.668,1.493,4.125,.513,.032,true)
  groundcover(s,158.83,-123.668,1.361,4.08,.588,34,.659)
  const a=edge(s,[165.49,-151.1],[165.49,-116.71])
  a.door(26.48,1.841,2.638,4.5,2,.787,false)
  post(160.077,-144.282,11.361,2.576,12.117,12.511,white,ivory,0,true)
  for(const x of [155.035,158.964,163.221])post(x,-145.217,.213,.263,8.266,12.357,white)
  westGate(s,g)
  s.k.passage('Shaw West · around the bulbs',g.q(157.563,-108.123,.195),
    g.q(160.661,-111.266,.194),g.q(164.058,-114.061,.199),s.q(164.058,-115.124,-.754),
    s.q(164.058,-116.977,.004),s.q(164.059,-117.968,.126))
  s.k.passage('Shaw West · to D letter',g.q(176.86,-115.181,.216),
    g.q(169.675,-115.181,.223),g.q(167.136,-115.181,.221),s.q(164.058,-115.124,-.754),
    s.q(164.058,-116.977,.004),s.q(164.059,-117.968,.126))
  s.k.passage('Shaw West · letter to third floor',
    s.q(164.059,-117.968,.126),s.q(163.208,-117.968,.126),s.q(159.265,-117.968,2.348),
    s.q(158.384,-117.968,2.348),s.q(158.384,-120.153,2.348),s.q(159.265,-120.153,2.348),
    s.q(162.84,-120.153,4.493),s.q(164.281,-120.153,4.494),s.q(164.281,-131.281,4.494),
    s.q(162.474,-131.281,4.493),s.q(162.474,-134.523,4.494),s.q(162.474,-137.068,6.492),
    s.q(162.474,-138.911,6.492),s.q(162.474,-141.595,8.495),s.q(162.474,-144.221,8.494))
  s.k.passage('Shaw West · D overbridge to E and F',
    s.q(164.37405,-144.2316,8.51),
    s.q(162.474,-144.221,8.494),s.q(155.58831,-144.22088,8.513))
  s.k.passage('Shaw West · paired terraces',
    s.q(145.936,-137.703,.194),s.q(153.071,-138.284,.198),s.q(156.188,-141.454,.188),
    s.q(156.188,-142.682,.185),s.q(156.188,-146.611,2.347),s.q(156.188,-147.574,2.349),s.q(158.374,-147.574,2.349),
    s.q(158.374,-146.611,2.349),s.q(158.374,-142.682,4.493),s.q(158.374,-141.429,4.494),s.q(164.281,-141.429,4.494),
    s.q(164.281,-133.891,4.494),s.q(162.474,-133.891,4.494),s.q(162.474,-134.523,4.494))
  eLink(s)
  westEvents(s)
}

function eLink(s){
  const {post,k,q}=s
  // A pair of galleries enclosing the smaller light well, then the open
  // court, matches the two L-shaped wings in the published plan.
  const y=8.494
  const slabs=[[124.774,-164.441,3.113,10.973],[141.594,-161.629,30.702,3.12],
    [156.053,-150.896,2.915,19.689],[161.519,-159.146,8.216,4.869],
    [160.726,-147.712,6.304,4.612],[164.451,-152.189,2.354,13.652]]
  for(const [x,z,w,d] of slabs){
    for(const t of [y,12.401])post(x,z,w,d,t-.294,t,white,t===y?stone:ivory,0,true)
    s.patch(x,z,w-.027,d-.024,'roof',12.414)
  }
  for(const [x,z,X,Z] of [[123.279,-160.092,123.279,-168.745],[126.211,-163.113,126.211,-168.754],
    [126.207,-163.104,156.551,-163.104],[156.551,-161.661,156.551,-163.104],
    [157.466,-149.981,157.466,-156.814],[157.466,-156.814,163.314,-156.814],
    [163.314,-149.981,163.314,-156.814],[157.466,-149.981,163.314,-149.981],
    [165.561,-150.229,165.561,-161.601]]){
    s.rail([x,z],[X,Z],y,1.118,rail,.231)
    const face=edge(s,[x,z],[X,Z]),L=Math.hypot(X-x,Z-z)
    face.bar(0,L,y-.367,y+.133,ivory,.154,-.066)
    face.bar(0,L,11.777,12.321,ivory,.192,-.097)
    const N=Math.ceil(L/5.978)
    for(let i=0;i<=N;i++){
      const u=i*L/N
      face.bar(u-.111,u+.111,y,12.133,white,.211,-.107)
    }
  }
  for(const x of [128.947,135.711,142.478,149.318,155.976,165.027])
    post(x,-162.846,.448,.458,-.582,8.25,white)
  for(const x of [157.635,165.332])post(x,-150.095,.445,.519,-.582,8.257,ivory)
  // The E threshold, the turn into the tower and the south leaf of F301
  // share exact endpoints with the corresponding interior walk meshes.
  k.passage('Shaw West · E to F',q(128.4163,-162.13285,8.51),q(128.438,-161.616,8.494),
    q(124.768,-161.616,8.494),q(124.67388,-168.77746,8.494))
  k.passage('Shaw West · rear court',q(155.58831,-144.22088,8.513),q(155.997,-146.315,8.494),
    q(155.997,-158.419,8.494),q(161.861,-158.419,8.494),q(161.861,-160.351,8.5))
  k.passage('Shaw West · hillside garden',q(155.997,-158.419,8.494),q(155.997,-161.616,8.494),
    q(128.438,-161.616,8.494))
}
