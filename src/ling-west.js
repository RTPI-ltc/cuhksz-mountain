// Ling C · the end of this block is almost normal to the road. Use its
// own survey frame so that the return meets the rotated gallery, not the kerb.
import {site,pi,rectCorners} from './site.js'
import {shell,parapet,metal} from './envelope.js'
import {room} from './community-rooms.js'
import {arrayRoof} from './residential.js'
import {parkedBikes} from './bike-park.js'
import {beam} from './spatial.js'
import {museFrame} from './streetscape.js'

const white=0xf6f6f4,silver=0xc4c8ca,ink=0x41454b,blue=0x155694
const zinc=0x949b9e,D=15.165,W=47.42,step=3.934
const tint=[0xb4c5d8,0xdadce5,0xbfcddc,0xc7d6e4,0xededed,0x93a9c3,0xd4d3ce]
function opening(e,bay,i,j,x,y,width,flat=false){
  const col=tint[(3*i+2*j+(i*j)%7)%7]
  if(flat){
    e.pane(x-width*.5,x+width*.5,y+.218,y+2.014,col,.102,width>1.63?3:2)
    e.bar(x-width*.5-.08,x+width*.5+.08,y+.127,y+.223,white,.35,.035)
    e.panel(x-.035,x+.037,y+.228,y+2.012,silver,.138)
    return
  }
  const l=x-width/2,r=l+width
  bay(e,x,y,width,2.164,white,.57,col)
  const c=x+.369
  e.bar(c-.834,c+.834,y+2.61,y+3.464,white,.325,.044)
  e.panel(c-.686,c+.686,y+2.693,y+3.387,'louver',.384,0x9d9b9d)
  e.panel(c-.722,c-.624,y+2.674,y+3.416,silver,.392)
  e.panel(l+.03,r-.03,y+.713,y+.785,ink,.487)
  for(let z=1;z<=7;z++){
    const u=l+width*z/8
    e.panel(u-.015,u+.015,y+.052,y+.726,metal,.475)
  }
  // A few partly open casements break the reflection in the fixed panes.
  if((i*11+j*7)%13<2){
    const {q,k}=e.l,b=x+.39
    k.quad(q(b,.136,y+.839),q(r-.214,.644,y+.839),q(r-.214,.644,y+2.06),q(b,.136,y+2.06),0x8399ab)
  }
}

function roadWall(e,bay){
  // Twelve columns on face f/r of panorama 195. Blue paint behind
  // the hoods is confined to the two low rows at the north corner.
  e.panel(0,W,-1.9,43.008,'porcelain',.02,0xfdfdfd)
  e.panel(0,W,-4.42,.448,'paleBrick',.054)
  e.panel(0,11.141,.452,6.224,blue,.059)
  e.panel(0,7.631,6.233,10.157,blue,.059)
  e.panel(0,3.823,10.153,14.103,blue,.059)
  e.bar(0,W,.287,.449,0xeff1ef,.215,.045,white,true)
  for(let i=0;i<12;i++){
    const x=1.647+i*3.832
    for(let j=0;j<10;j++)opening(e,bay,i,j,x,2.444+j*step,2.41)
    if(i>=3&&i<=8)continue
    const h=i<2?-2.012:-1.62
    e.pane(x-1.145,x+1.142,h,.264,0xbcc5c8,.074,3)
    for(let t=-5;t<6;t++)e.panel(x+.19*t-.022,x+.19*t+.022,h,.276,metal,.145)
  }
  e.panel(11.83,35.1,-4.62,.283,'redBrick',.062)
  for(const [x,w] of [[14.46,4.2],[20.49,5.82],[28.14,7.51],[33.4,2.26]]){
    e.pane(x-w/2,x+w/2,-2.04,.176,0x8b9ca9,.096,Math.round(w/1.08))
    e.panel(x-w/2,x+w/2,-.06,.013,ink,.124)
    e.panel(x-w/2,x+w/2,-.832,-.764,ink,.124)
  }
}

function returns(walls,bay){
  const [,south,east,north]=walls
  east.panel(0,W,-4.18,43.019,'porcelain',.018)
  east.panel(0,W,-4.11,3.64,'redBrick',.041,0xebe3db)
  east.panel(0,W,3.644,4.245,0xe9eae9,.094)
  for(let i=0;i<12;i++){
    const x=2.017+i*3.919
    if(i>5)east.pane(x-1.522,x+1.489,.369,3.398,0xafc0ca,.058,3)
    if(i===4||i===5)continue
    for(let j=0;j<9;j++)opening(east,bay,i,j,x,6.607+j*step,i===8?1.37:2.218,i<9)
  }
  for(const e of [north,south]){
    e.panel(0,D,e===north?-4.48:3.266,43.011,'porcelain',.019)
    if(e===north)e.panel(0,D,-4.48,1.414,'redBrick',.043)
    for(let j=0;j<10;j++){
      if(e===north){
        opening(e,bay,5,j,12.41,2.44+j*step,1.74,true)
        e.panel(.11,.957,2.192+j*step,3.291+j*step,'louver',.049)
      }else{
        opening(e,bay,2,j,6.119,3.753+j*3.746,.911,true)
        opening(e,bay,3,j,9.113,3.753+j*3.746,1.799,true)
        opening(e,bay,4,j,12.954,3.825+j*3.746,2.436,true)
        e.bar(11.358,14.471,3.867+j*3.746,4.061+j*3.746,white,.813,.041)
        for(const x of [11.371,14.335])e.bar(x,x+.146,4.06+j*3.746,6.12+j*3.746,white,.813,.041)
      }
    }
  }
  // The two vertical blue strips and small openings on the return are
  // visible above the western portal in the College's outdoor album.
  for(const [x,text] of [[.732,'不忘明天係國家棟梁'],[3.116,'諸位今天是桃李芬芳']]){
    south.panel(x,x+1.607,19.132,43.009,blue,.063)
    south.sign(x+.057,x+1.561,22.967,41.873,text,'',{vertical:true,serif:true,fg:'#fcf8ec'},.109)
    south.sign(x+.076,x+1.552,42.172,42.838,'CUHK','',{fg:'#faf6eb'},.112)
    south.panel(x+.041,x+1.562,20.571,20.646,0x1f729c,.104)
  }
  south.panel(.01,4.042,3.282,11.731,blue,.044)
  south.panel(0,D,3.291,3.684,0xe4e4dd,.055)
  north.panel(7.141,D,1.426,6.238,blue,.057)
  north.panel(11.032,D,6.233,10.157,blue,.057)
  north.panel(12.49,D,10.153,14.103,blue,.057)
  for(const x of [3.097,8.013,12.91])north.pane(x-1.466,x+1.462,-2.49,1.06,0x99adb5,.083,3)
}

export function lingWest(k,bay){
  const s=room(site(k,museFrame,82.1),-51.89,62.308,.01752)
  const plan=rectCorners(D/2,W/2,D,W)
  const walls=shell(s,plan,3.241,43.018,white,'roof',0xffffff,true)
  s.post(D*.5,(W-3.011)*.5,D,W-3.011,-9.821,3.244,white)
  roadWall(walls[0],bay)
  returns(walls,bay)
  parapet(s,plan,43.018,silver,.296,.594)
  arrayRoof(s,8.65,5.933,9.857,11.31,43.137,pi/2)
  s.post(11.89,30.948,6.382,31.34,43.019,48.54,white,metal)
  for(let i=0;i<20;i++)s.post(11.89,15.351+i*1.641,6.406,.191,48.53,49.09,white)
  for(const x of [8.834,10.388,11.927,13.469,15.041])s.post(x,30.948,.144,31.364,48.506,49.09,silver)
  k.flush('Ling · C residence, twelve bays and blue stair return')
  cycleStore(s)
}

// The transparent cantilever has a curved leading rib and a rainwater
// channel. It spans the two ranks without supporting posts in the aisle.
function shelter(s,a,b){
  const {k,q,post}=s
  const rim=[[-.51,2.152],[-.936,2.342],[-1.522,2.472],[-2.233,2.527],[-4.63,2.52],[-5.19,2.461]]
  for(let i=1;i<rim.length;i++){
    const [x,h]=rim[i-1],[u,y]=rim[i]
    const pts=[q(x,a,h),q(x,b,h),q(u,b,y),q(u,a,y)]
    k.quad(...pts,0x93a3ae)
    for(const z of [a,b])beam(k,q(x,z,h),q(u,z,y),.128,.124,zinc)
  }
  const n=Math.round((b-a)/.927)
  for(let j=1;j<n;j++){
    const z=a+(b-a)*j/n
    beam(k,q(-.62,z,2.133),q(-1.458,z,2.401),.058,.081,silver)
    beam(k,q(-1.458,z,2.401),q(-5.157,z,2.408),.054,.088,zinc)
  }
  post(-5.144,(a+b)/2,.151,b-a,2.371,2.509,zinc,silver)
  for(let i=0;i<4;i++){
    const z=a+.165+(b-a-.33)*i/3
    post(-.672,z,.167,.165,0,2.245,ink)
    beam(k,q(-.662,z,1.637),q(-3.34,z,2.426),.112,.128,ink)
    post(-.658,z,.365,.37,.003,.123,metal)
  }
}

export function bicycle(s,x,z,n){
  const {k}=s,r=room(s,x,z,-.18+.127*Math.sin(n*5.1)+(n%3===0?pi:0))
  const paint=[0x45749c,0x3c373b,0xc4c6be,0x7e3027,0x1b363a,0x252b30][n%6]
  const b=(x,h,u,y,c,w=.045)=>beam(k,r.q(x,0,h),r.q(u,0,y),w,w,c)
  for(const x of [-.538,.538]){
    const wheel=(i,t,d=0)=>r.q(x+t*Math.cos(i*pi/7),d,.328+t*Math.sin(i*pi/7))
    for(let i=0;i<14;i++){
      k.quad(wheel(i,.337),wheel(i+1,.337),wheel(i+1,.287),wheel(i,.287),0x222321)
      k.quad(wheel(i,.334,-.021),wheel(i+1,.334,-.021),wheel(i+1,.334,.021),wheel(i,.334,.021),0x292829)
      if(i%2===0)k.quad(wheel(i,.291),wheel(i+.153,.291),wheel(i+.153,0),wheel(i,.022),silver)
    }
  }
  b(-.538,.328,-.062,.293,paint)
  b(-.538,.328,-.184,.798,paint)
  b(-.061,.298,-.188,.926,ink)
  b(-.181,.796,.371,.832,paint)
  b(-.055,.288,.377,.812,paint,.068)
  b(.533,.329,.313,1.013,ink)
  r.post(.31,0,.048,.546,.994,1.048,ink)
  r.post(-.178,0,.244,.152,.909,.985,0x29282a)
  r.post(-.081,0,.106,.354,.257,.293,silver)
}

function cycleStore(S){
  const s=room(S,0,0,0,-1.329),{k,post}=s
  // Level apron with dark inset bands. Keep the southern landing on
  // the same datum all the way to the garden stair rather than following
  // the ground underneath the lower court.
  post(-9.751,25.113,19.534,52.411,-2.614,-.028,0x81817c)
  s.patch(-9.751,25.113,19.531,52.41,'paving',-.014,0xe1dace)
  for(let i=0;i<5;i++)for(let j=0;j<12;j++){
    s.patch(-2.124-3.824*i,1.01+j*4.322,3.342,3.847,'granite',-.005,0xd3c1b8)
  }
  for(let j=0;j<4;j++)for(let i=0;i<12;i++){
    s.patch(-2.134-j*3.825,1.273+i*4.32,3.315,.139,0x989089,-.002)
  }
  s.patch(-8.107,24.471,.148,50.914,'louver',.003,ink)
  s.patch(-9.774,3.148,19.404,.162,'louver',.004,ink)
  for(const [a,b] of [[10.972,19.526],[25.037,38.718]])shelter(room(s,0,0,0,-.294),a,b)
  for(let j=0;j<24;j++){
    if([4,11,14,17,22].includes(j))continue
    bicycle(s,-2.05-.229*Math.sin(j),5.48+j*.849,j)
  }
  parkedBikes(s,[-6.153,9.377],[-6.269,11.814],3,.002,17,[1])
  parkedBikes(s,[-4.051,11.889],[-4.134,23.908],13,.002,14,[4,7,11])
  parkedBikes(s,[-1.89,29.96],[-1.819,42.75],15,.002,11,[3,7,12],true)
  parkedBikes(s,[-4.019,30.784],[-4.033,41.48],11,.002,25,[2,3,6])
  for(const z of [12.683,21.66,22.592,32.281,40.117])bicycle(s,-5.731,z,Math.round(z))
  for(const z of [5.21,26.18,28.416,44.53])post(-.967,z,.129,.127,0,.83,zinc,white)
  k.passage('Ling · C bicycle shelters',s.q(-8.452,6.297,.014),s.q(-8.452,22.114,.014),s.q(-8.452,45.168,.014))
  k.flush('Ling · C cycle apron, two curved shelters and downstands')
}
