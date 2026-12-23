// Harmonia, upper courtyard. Reconstruct the negative space between wings
// from the sky and floor of university panorama 198. The map footprint
// compresses the inner court into a service shaft. All dimensions in metres.
import {pi,signs} from './site.js'
import {edge,volume,shell,parapet,frame,concrete,metal,milk} from './envelope.js'
import {cantilever} from './residential.js'
import {harmoniaRoof} from './college-roofs.js'
import {column} from './spatial.js'
import {azalea} from './horticulture.js'

const crimson=0x9b3e43,wine=0x712e36,cream=0xeeeae8,ink=0x2d3039,zinc=0xa5a5a9
const h=29.51,lo=3.866,n=8,dy=(h-lo)/n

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
  const start=lo-.22,a=e.w*.461,b=e.w*.692
  e.panel(0,e.w,start,h,crimson,.06)
  e.panel(a-.676,b+.674,start,h,cream,.129)
  for(let j=0;j<n;j++){
    const y=lo+dy*j
    e.pane(a,b,y+.936,y+dy-.23,0xd8e2ef,.183,4)
    e.panel(a,b,y+.07,y+.998,'louver',.737,0xc6c3c6)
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
  volume(s,-28.434,46.602,12.831,36.38,-.98,lo-.237,0xb9b9b7,concrete)
  const hall=edge(s,[-21.994,60.453],[-21.994,32.211])
  for(const [left,right] of [[2.594,6.495],[6.798,10.433],[12.093,18.41],[22.96,24.68]]){
    hall.curtain(.225,3.29,1,1.13,{left,right,light:1,d:.135,fins:.061,trim:frame})
  }
  hall.door(15.25,2.456,2.671,.244,2,.216,false)
  for(const x of [12.7,17.797]){
    hall.panel(x-.487,x+.487,1.02,2.61,0xe2e9e8,.314)
    hall.l.post(x,.343,1.276,.064,2.622,2.683,metal)
    hall.l.post(x,.382,.412,.032,1.7,2.11,0xa4362a,0xc44037,pi/4)
  }
  hall.sign(19.68,20.667,1.68,2.686,'C','',{fg:'#f9faf8',font:'500'},.214)
  hall.bar(10.51,12.004,.177,3.498,cream,.442,.056)
  for(let j=0;j<25;j++)hall.panel(10.649,11.88,.272+j*.124,.336+j*.124,0x949697,.528)
  hall.l.post(18.907,.64,.382,.446,.152,.876,frame,metal)
  hall.l.post(18.907,.648,.393,.453,.227,.623,0x708eaa)
  for(const [x,X,z] of [[-19.8,-8.66,32.153],[-19.8,-8.332,60.355]]){
    for(let j=0;j<=2;j++){
      const a=x+(X-x)*j/2
      s.post(a,z,.721,.431,-.48,3.735,0xe5e4df)
      s.post(a,z,.766,.51,.138,.429,0x757881)
    }
    const lockers=edge(s,[x+.538,z+.327],[X-6.36,z+.327])
    lockers.bar(0,lockers.w,.246,2.249,0x98ad42,.736,-.743,frame)
    for(let m=1;m<7;m++)lockers.panel(lockers.w*m/7-.009,lockers.w*m/7+.015,.242,2.251,frame,.037)
    for(let m=1;m<8;m++)lockers.panel(0,lockers.w,.244+m*.249,.26+m*.249,0x708134,.049)
    lockers.panel(1.934,2.305,1.34,1.98,ink,.068)
  }
  // The restaurant faces the terrace road. Keep the passage through C open.
  volume(s,-16.39,28.814,11.11,4.014,-.82,3.579,0x7f3631,concrete)
  const cafe=edge(s,[-10.795,26.791],[-22.051,26.791])
  cafe.curtain(.232,3.512,1,1.565,{d:.115,trim:0x392d2c,fins:.122,light:2})
  cafe.door(5.589,4.642,2.636,.228,4,.348,false)
  cafe.bar(1.539,9.639,2.957,3.657,0x352e2e,.332,.184)
  cafe.sign(2.517,8.661,3.016,3.612,'香波餐厅','',{fg:'#ffe9c0',serif:true},.55)
  for(const side of signs){
    const u=-16.385+4.18*side
    s.post(u,26.236,1.15,.773,.116,.687,0x65473e)
    s.patch(u,26.236,1.142,.757,'bouquet',.699)
  }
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
  s.post(3.67,48.79,65.48,50.81,-.514,.143,concrete)
  s.patch(3.67,48.79,65.461,50.799,'ash',.172,0xe7ecf2)
  for(let j=0;j<=7;j++)s.patch(-19+j*6.825,46.714,.046,26.831,0x595d66,.19)
  for(let j=0;j<=3;j++)s.patch(3.728,36.35+j*6.785,51.05,.047,0x595d66,.193)
  s.patch(-8.99,46.5,.154,32.357,milk,.207)
  s.patch(-6.376,39.128,29.521,.14,milk,.206)
  const rim=[[.465,58.52],[.465,46.363],[26.388,46.363],[26.388,58.52]]
  const dark=0x414449
  s.post(13.427,52.613,25.922,12.523,.17,.254,0x72767a,0x454a50)
  s.patch(13.427,52.613,25.907,12.513,'louver',.271,0x454b4a)
  for(let j=0;j<rim.length-1;j++){
    const a=rim[j],b=rim[j+1]
    s.kerb(a,b,.204,.153,.35,concrete)
    s.rail(a,b,.339,1.055,dark,.744)
    s.panel(a,b,.336,1.261,'screen',0x77797f)
  }
  for(let j=0;j<4;j++){
    const x=2.681+4.393*j
    table(s,x,44.91)
    azalea(s,x+2.117,45.62,.412)
  }
  for(let j=0;j<4;j++)azalea(s,-.181,47.57+2.55*j,.448)
  for(const x of [13.818,18.17]){
    table(s,x,32.663)
    azalea(s,x+2.141,31.388,.462)
  }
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
  s.patch(-.73,52.074,.16,12.33,'louver',.21)
}

export function harmoniaCourt(s){
  const outline=[[-35.1,25.91],[-35.1,68.141],[-7.97,68.141],[-7.97,60.223],
    [-21.758,60.223],[-21.758,32.836],[-7.97,32.836],[-7.97,25.91]]
  const E=shell(s,outline,lo-.302,h,cream,'roof',0xffffff,true)
  for(const j of [0,1,7])cantilever(E[j],lo,h,n,{bays:Math.round(E[j].w/3.79),
     accent:0xa6a6a7,rim:0xf7f7f6,reach:.734,barDepth:.103})
  for(const j of [2,6]){
    const e=E[j]
    for(let i=0;i<n;i++)e.pane(e.w*.53,e.w*.53+.436,lo+1.65+i*dy,lo+2.333+i*dy,0xb0bac4,.067)
  }
  rear(E[4])
  corridor(E[3]);corridor(E[5])
  parapet(s,outline,h,0xc2beba,.261,.527)
  harmoniaRoof(s,'C',h)
  lobby(s)
  terrace(s)
  s.k.flush('Harmonia C · red gallery, terrace and open-sided lobbies')
}
