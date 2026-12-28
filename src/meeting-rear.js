// VR 70040612. The long face above the ramp has blue casements. On the
// short face two deep slots alternate with open brickwork. The underside
// of the pale return is visible from the double yellow markings below it.
import {edge,metal,milk,concrete,frame} from './envelope.js'
import {beam} from './spatial.js'
const stone=0xece9e0,sill=0x8a8c8c,ash=0xa3a09c,iron=0x4c5054
const dark=0x232429,cobalt=0x637a9d,brick=0x948d85
const west=681.914,east=726.45,front=-120.401,back=-153.588

function piercedBrick(e,x,X,y,Y){
  e.panel(x,X,y,Y,0x211c19,.081)
  const h=(Y-y)/13,w=(X-x)/5
  for(let j=0;j<13;j++){
    const b=y+h*j
    e.bar(x,X,b,b+.04,ash,.123,.074)
    for(let i=0;i<5;i++){
      const u=x+w*(i+.5),half=(i+j)%2?w*.193:w*.455
      e.bar(u-half,u+half,b+.036,b+h,brick,.124,.083,sill)
    }
  }
}

function slots(e,x,y,wide=false){
  const a=x+.997,b=x+2.995,c=x+3.948,h=2.347
  for(const u of [x,b]){
    const offset=wide&&u===x
    if(offset){
      piercedBrick(e,x,x+.646,y,y+h)
      e.reveal(x+.72,x+1.871,y,y+h,.201,0x929798,iron)
      continue
    }
    e.reveal(u,u+.917,y,y+h,.169,0x637281,iron)
    for(const t of [.613,1.162,1.82])e.bar(u,u+.911,y+t,y+t+.036,sill,.069,.145)
  }
  if(!wide)piercedBrick(e,a,b-.059,y,y+h)
  e.panel(x,c,y+h+.067,y+h+.096,0x4c4846,.076)
}

function blueLights(e,x,y,w,h,push){
  e.reveal(x,x+w,y,y+h,.087,0x758eb8,0x8c909a,1,.091)
  e.panel(x+.01,x+w-.01,y+.012,y+.313,cobalt,.181)
  if(push){
    const a=x+.124,b=x+w-.016,Y=y+h-.066,d=Y-h*.696,q=e.l.q
    e.panel(a,b,d,Y,dark,.191)
    const v=[q(a,.491,d),q(b,.491,d),q(b,.212,Y),q(a,.212,Y)]
    e.l.k.quad(...v,0x66809d)
    for(let i=0;i<4;i++)beam(e.l.k,v[i],v[(i+1)%4],.042,.055,milk)
  }else e.panel(x,x+w,y+.713,y+.759,sill,.191)
}

function returnBay(s,e){
  const u=705.196,z=-157.521,w=east-u,d=back-z
  const bay=edge(s,[east,z],[u,z])
  bay.bar(0,w,4.699,14.811,stone,d,-d,concrete,true)
  bay.panel(0,w,4.724,14.807,'quartz',.052,0xe1e0da)
  bay.bar(0,w,14.718,14.888,milk,.36,-.174)
  for(let i=0;i<5;i++){
    const x=i*3.948+.437
    bay.reveal(x,x+2.514,6.152,8.077,.146,0x75839a,frame,2)
    bay.bar(x+2.376,x+2.53,6.124,8.114,0x93562f,.39,.128)
  }
  for(const x of [u,east])s.panel([x+(x===u?-.018:.018),z],[x+(x===u?-.018:.018),back],4.703,14.871,'quartz')
  s.post(u+.072,z+d/2,.167,d+.063,14.769,14.875,stone,milk,0,true)
  // The narrow gallery ends against the projecting stone return.
  const a=east-u,b=30.781
  e.panel(a,b,6.486,10.629,0x414149,.088)
  e.curtain(7.851,10.427,1,2.231,{left:a,right:b,d:.127,trim:iron,fins:.106,light:0})
  e.bar(a,b,6.414,7.831,ash,.391,.154,stone)
  e.bar(a,b,10.237,10.953,stone,.457,.074,stone,true)
  e.bar(a,b,11.586,11.659,frame,.077,.289)
  for(let i=0;i<=7;i++){
    const t=a+(b-a)*i/7
    e.bar(t-.032,t+.032,10.908,11.647,frame,.075,.284)
  }
}

export function rearWall(s){
  const n=edge(s,[east,back],[west,back]),w=n.w
  const side=edge(s,[west,back],[west,front])
  n.panel(.01,w+.015,-6.482,9.764,'greyBrick',.048,0xa5a6ae)
  n.bar(.001,w,-.159,19.627,stone,.351,-.36)
  n.panel(.002,w,9.758,19.851,'quartz',.051,0xedeae3)
  n.panel(w-.128,w+.031,-1.413,9.758,'greyBrick',.067,0xbbbab6)
  n.bar(.001,25.53,-.231,-.149,iron,.092)
  n.curtain(-1.174,1.633,1,1.116,{left:25.62,right:39.581,d:.089,fins:.057,trim:0x767c7f,band:.072,light:0})
  n.bar(25.483,39.646,1.612,1.743,stone,.323,.043,milk,true)
  n.bar(38.639,39.613,-1.151,1.649,sill,.143,.065)
  n.pane(38.657,39.561,-1.127,1.623,0x809598,.232,1,1,'portal')
  for(const j of [0,1]){
    const y=2.621+j*3.732
    blueLights(n,39.034,y,.727,2.467,false)
    blueLights(n,36.231,y,1.193,2.427,j===0)
    blueLights(n,32.029,y,1.292,2.38,j===0)
    blueLights(n,33.627,y,.59,2.376,false)
  }
  blueLights(n,25.706,2.734,.809,2.265,false)
  blueLights(n,24.358,2.734,.632,2.265,true)
  n.panel(35.483,w,9.76,19.764,'quartz',.093)
  for(let j=0;j<2;j++)for(const t of [39.428,42.213])blueLights(n,t,10.582+4.51*j,t<40?.768:1.421,3.307,false)
  returnBay(s,n)
  side.bar(0,side.w,0,19.827,stone,.344,-.347)
  side.panel(-.019,side.w,-1.492,9.777,'rearBrick',.029,0xeeeaea)
  side.panel(.001,side.w,9.757,19.82,'quartz',.039)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const x=3.774+i*7.164
    slots(side,x,-.725+j*3.528,j===0)
  }
  side.bar(.001,side.w,10.204,10.292,sill,.074,.046)
  side.panel(.08,side.w,10.316,11.787,'quartz',.111)
  side.windows(12.283,19.728,2,{bay:3.294,dep:.222,width:.421})
}
