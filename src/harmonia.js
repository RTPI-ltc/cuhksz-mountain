// Harmonia, upper courtyard. Reconstruct the negative space between wings
// from the sky and floor of university panorama 198. The map footprint
// compresses the inner court into a service shaft. All dimensions in metres.
import {pi,signs} from './site.js'
import {edge,parapet,frame,concrete,metal,milk} from './envelope.js'
import {cWing,cFront,cRooms} from './harmonia-c.js'
import {cantilever} from './residential.js'
import {harmoniaRoof} from './college-roofs.js'
import {column} from './spatial.js'
import {azalea} from './horticulture.js'

const crimson=0x9b3e43,wine=0x712e36,cream=0xeeeae8,ink=0x2d3039,zinc=0xa5a5a9
const h=29.51,lo=3.866,n=7,dy=(h-lo)/n

// Small blue doors along dark-red open access galleries, projecting decks,
// a black balustrade and a short glazed canopy on every second level.
function corridor(e){
  const {w,l}=e
  for(let i=0;i<n;i++){
    const y=lo+i*dy
    e.panel(0,w,y,y+dy,wine,.039)
    for(let j=0;j<4;j++){
      const u=(j+.5)*w/4
      e.panel(u-.57,u+.57,y,y+2.291,ink,.085)
      e.panel(u-.493,u+.493,y,y+2.216,0x364050,.09)
      e.panel(u+.306,u+.41,y+.91,y+1.041,metal,.11)
      e.panel(u-.22,u+.22,y+2.31,y+2.45,0xc6beb4,.121)
      e.bar(u-.164,u+.164,y+dy-.432,y+dy-.375,0xe8e4ce,.105,.975)
    }
    e.bar(0,w,y-.273,y+.046,cream,2.09,0,0x939397,true)
    l.kerb([.096,1.976],[w-.089,1.976],.063,y+1.046,y+1.104,ink)
    e.panel(.03,w-.03,y+.051,y+1.073,'screen',1.974,0x807f86)
    for(let j=0;j<=9;j++)l.post(j*w/9,2.019,.041,.061,y,y+1.094,ink)
    if(i===1||i===4){
      for(let j=0;j<=5;j++)l.kerb([j*w/5,1.98],[j*w/5,3.58],.093,y-.17,y-.094,zinc)
      l.patch(w/2,2.794,w,1.558,'glass',y-.081,0xe6f0f0)
    }
  }
}

function rear(e){
  const start=lo-.22,a=e.w*.492,b=e.w*.732
  for(const [x,X] of [[0,a-.013],[b+.013,e.w]])e.panel(x,X,start,h,crimson,.06)
  e.panel(a-.016,b+.016,start,lo+dy*5,crimson,.06)
  for(let j=0;j<=n;j++)e.panel(.063,e.w-.079,lo+j*dy-.018,lo+j*dy+.016,0x813340,.077)
  for(const [x,X] of [[a-.676,a],[b,b+.674]])e.panel(x,X,start,h,cream,.129)
  e.panel(a,b,start,lo+dy*5,cream,.129)
  for(let j=0;j<n;j++){
    const y=lo+dy*j
    const occupied=j>=5
    if(occupied){
      // The inner two bays are real windows on the sample and laundry floors.
      e.pane(a+3.579,b,y+1.279,y+dy-.228,0xc2c6c8,.183,3)
      e.panel(a,b,y+dy-.276,y+dy,cream,.17)
      e.panel(a,b,y,y+.982,cream,.131)
    }else e.pane(a,b,y+1.279,y+dy-.228,0xc2c6c8,.183,5)
    for(let j=occupied?3:1;j<=4;j++){
      const u=a+(b-a)*j/5
      e.panel(u-.044,u+.042,y+1.202,y+dy-.11,metal,.299)
      e.panel(u-.27,u-.095,y+1.369,y+dy-.292,j%2?0xe3e4e2:0x89969f,.221)
    }
    const screen=occupied?1.04:1.423
    e.panel(a,b,y+.07,y+screen,'louver',.737,0xe1dfd9)
    e.bar(a,b,y+screen+.013,y+screen+.066,cream,.758,.05)
    if(occupied)e.bar(a+3.502,a+3.637,y+screen,y+dy,cream,.666,.074)
    for(const x of [a,b])e.bar(x-.08,x+.08,y,y+dy,milk,.679,.069)
    for(const [l,r] of [[2.36,5.27],[6.71,8.36],[9.26,11.67],[b+3.69,b+5.39]]){
      e.reveal(l,r,y+1.78,y+2.497,.134,0xb9cce1,0x7f7776,2,.089)
    }
    e.bar(1.94,a-.973,y+2.546,y+2.745,zinc,.932,.016,milk,true)
    e.bar(b+2.99,b+5.81,y+2.546,y+2.745,zinc,.932,.016,milk,true)
  }
  e.bar(0,e.w,lo-.442,lo+.12,0xe6e4d9,2.152,0,concrete,true)
  e.panel(.013,e.w-.013,lo+.11,lo+1.12,'screen',2.053,0x7d8187)
  e.bar(0,e.w,lo+1.115,lo+1.179,ink,.074,2.033)
}

function lobby(s){
  cFront(s)
  const hall=edge(s,[-21.994,60.453],[-21.994,32.211])
  for(const [left,right] of [[.816,5.09],[5.451,10.181],[23.399,24.957]]){
    hall.curtain(.225,3.29,1,1.13,{left,right,light:1,d:.135,fins:.061,trim:frame,
      openings:[hall.doorCut(16.123,2.456,2.671,.244)]})
  }
  for(const x of [13.57,18.67]){
    hall.panel(x-.487,x+.487,1.02,2.61,0xe2e9e8,.314)
    hall.l.post(x,.343,1.276,.064,2.622,2.683,metal)
    hall.l.post(x,.382,.412,.032,1.7,2.11,0xa4362a,0xc44037,pi/4)
  }
  hall.sign(20.411,21.419,1.68,2.686,'C','',{fg:'#f9faf8',font:'500'},.214)
  hall.pane(21.681,22.591,1.464,2.31,0x677c91,.151)
  hall.bar(10.481,12.818,.177,3.498,cream,.442,.056)
  for(let j=0;j<25;j++)hall.panel(10.557,12.719,.272+j*.124,.336+j*.124,0x949697,.528)
  hall.l.post(19.846,.64,.382,.446,.152,.876,frame,metal)
  hall.l.post(19.846,.648,.393,.453,.227,.623,0x708eaa)
  for(const [x,X,z] of [[-19.8,-7.67,33.066],[-19.8,-8.332,61.765]]){
    for(let j=0;j<=2;j++){
      const a=x+(X-x)*j/2
      s.post(a,z,.721,.431,-.108,3.735,0xe5e4df)
      s.post(a,z,.766,.51,.138,.429,0x757881)
    }
    const point=z>45?64.362:34.497
    const lockers=edge(s,[-19.213,point],[-19.213,point-3.955])
    lockers.bar(0,lockers.w,.246,2.249,0x98ad42,.736,-.743,frame)
    for(let m=1;m<7;m++)lockers.panel(lockers.w*m/7-.009,lockers.w*m/7+.015,.242,2.251,frame,.037)
    for(let m=1;m<8;m++)lockers.panel(0,lockers.w,.244+m*.249,.26+m*.249,0x708134,.049)
    lockers.panel(1.934,2.305,1.34,1.98,ink,.068)
    for(let i=0;i<7;i++){
      const u=.185+lockers.w*i/7
      for(let j=0;j<7;j++)lockers.panel(u,u+.093,.382+j*.249,.442+j*.249,0xbad269,.059)
    }
  }
  // The dining entrance is one storey below, across from the wordmark.
  // Keep the elevated court and the underside of this wing open.
  s.post(-7.98,30.322,.824,8.714,3.423,3.909,cream)
  s.post(-7.756,34.298,1.225,1.073,.167,3.772,cream)
  s.post(-7.726,27.037,.872,.592,.167,3.772,cream)
  for(const x of [-18.679,-12.99,-8.87])s.post(x,27.234,.493,.485,.142,3.699,cream)
  s.rail([-20.517,26.51],[-14.712,26.51],.178,1.056,frame,1.174)
}

function table(s,x,z){
  const steel=0x355d5d,top=0x4a7e77
  for(const i of signs){
    const u=x+i*.742
    for(const j of signs){
      s.post(u,z+j*.337,.073,.073,.161,.88,steel)
      s.post(u,z+j*.715,.055,.062,.155,.594,steel)
      s.post(u,z+j*.422,.077,.63,.162,.219,steel)
    }
    s.post(x,z+i*.723,1.988,.363,.577,.638,steel,top)
  }
  s.post(x,z,2.094,.872,.865,.936,0x547a74,0xc0d0c7)
  column(s,x,z,.038,.264,3.256,0x485358,8)
  for(let j=0;j<8;j++)column(s,x,z,.189-j*.018,1.59+j*.204,1.805+j*.204,j%2?0x52677a:0x415769,10,.19-j*.019)
  for(let j=0;j<9;j++){
    const t=j*2*pi/9
    s.post(x+.12*Math.sin(t),z+.12*Math.cos(t),.056,.053,1.609,2.428,0x445970)
  }
  column(s,x,z,.191,2.253,2.372,0x324052,10)
}

function terrace(s){
  s.post(3.67,52.9,65.48,44.25,-.117,.143,concrete,concrete,0,true)
  s.patch(3.67,52.9,65.461,44.245,'harmoniaTile',.172,0xf5f7fb)
  for(let j=-4;j<=7;j++)s.patch(-.168+j*4.536,46.714,.041,27.215,0x5a6064,.19)
  for(let j=0;j<=6;j++)s.patch(3.728,34.348+j*4.48,51.05,.041,0x595d66,.193)
  s.patch(-7.781,46.5,.127,32.257,milk,.207)
  s.patch(1.46,32.18,18.485,.098,'louver',.208)
  const rim=[[.077,60.329],[.077,47.71],[26.388,47.71],[26.388,60.329]]
  const dark=0x414449
  s.post(13.248,54.093,26.241,12.617,.17,.254,0x72767a,0x454a50)
  s.patch(13.248,54.093,26.228,12.607,'louver',.271,0x454b4a)
  for(let j=0;j<rim.length-1;j++){
    const a=rim[j],b=rim[j+1]
    s.kerb(a,b,.204,.153,.35,concrete)
    s.rail(a,b,.339,1.055,dark,.744)
    for(let j=1,n=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/.17);j<n;j++){
      s.post(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,.025,.024,.355,1.336,dark)
    }
  }
  for(let j=0;j<4;j++){
    const x=3.672+4.051*j
    table(s,x,46.129)
    azalea(s,x-.931,47.491,.41,.57)
  }
  for(let j=0;j<4;j++)azalea(s,-.28-.102*j,47.43+2.031*j,.422,.517)
  for(let j=0;j<11;j++)azalea(s,31.728,27.85+2.596*j,.41)
  // Slim canopy frames the view across to the green hillside.
  for(const [x,z,w,d,a] of [[32.682,42.236,33.276,3.041,pi/2],[.29,59.82,20.837,2.769,0]]){
    s.post(x,z,w,d,3.26,3.644,0x383a3d,0x73716e,a,true)
    const n=Math.round(w/5.44)
    for(let j=0;j<=n;j++){
      const u=w*(j/n-.5)
      s.post(x+Math.cos(a)*u,z+Math.sin(a)*u,.23,.193,.171,3.36,frame)
    }
  }
  // Tactile and drainage strips flank the terrace access.
  s.patch(17.2,34.049,21,.157,'louver',.216)
  for(const z of [-.917,-1.073])s.patch(z,53.347,.136,12.384,'louver',.21)
  for(const z of [47.211,47.074])s.patch(13.01,z,28.309,.124,'louver',.201)
  // Display boards and planters tucked into the recess on the B side.
  const e=edge(s,[10.996,31.613],[23.891,31.613])
  for(let i=0;i<5;i++){
    const a=i*2.507
    e.bar(a,a+2.401,.371,2.252,metal,.118,-.173)
    e.panel(a+.069,a+2.328,.471,2.167,0xe9eace,.006)
    for(let j=0;j<3;j++){
      const u=a+.145+j*.731
      e.panel(u,u+.65,.65,1.987,[0xc0d1ce,0xb8c4cd,0xb69e80][(j+i)%3],.023)
      e.panel(u+.097,u+.54,1.181,1.834,0xe8e4d2,.032)
      for(let k=0;k<4;k++)e.panel(u+.041,u+.521,.774+k*.087,.808+k*.087,0x73828c,.029)
    }
    for(const j of [.113,2.246])e.l.post(a+j,-.109,.096,.097,.145,2.338,frame)
  }
  for(let i=0;i<6;i++)s.post(12.013+i*2.269,30.818,1.824,.811,.163,.817,0xe8e6e0,0x68845a)
}

export function harmoniaCourt(s){
  const outline=[[-35.1,25.91],[-35.1,68.141],[-7.97,68.141],[-7.97,61.934],
    [-21.758,61.934],[-21.758,32.836],[-7.97,32.836],[-7.97,25.91]]
  const E=cWing(s,outline)
  for(const j of [0,1])cantilever(E[j],j?lo:lo+dy,h,j?n:n-1,{bays:Math.round(E[j].w/3.79),
     accent:0xa6a6a7,rim:0xf7f7f6,reach:.734,barDepth:.103})
  // The south roof has a broad white end wall beside the red pier.
  const sign=E[7],end=sign.w-7.747
  cantilever(sign,lo,h,n,{right:end,reach:.739,bays:5,accent:0xa6a6a8,rim:cream,barDepth:.101})
  sign.bar(end,end+1.136,lo,h,wine,.703,.087)
  sign.panel(end+1.14,sign.w-.035,lo-.274,h-.032,'porcelain',.189)
  sign.sign(end+3.405,end+5.406,h-12.944,h-1.478,'祥波書院','',{serif:true,fg:'#24272b',vertical:true},.238)
  for(const j of [6]){
    const e=E[j]
    for(let i=0;i<n;i++)e.pane(e.w*.53,e.w*.53+.436,lo+1.65+i*dy,lo+2.333+i*dy,0xb0bac4,.067)
  }
  rear(E[4])
  corridor(E[3]);corridor(E[5])
  parapet(s,outline,h,0xc2beba,.261,.527)
  harmoniaRoof(s,'C',h)
  lobby(s)
  terrace(s)
  cRooms(s)
  s.k.flush('Harmonia C · red gallery, terrace and open-sided lobbies')
}
