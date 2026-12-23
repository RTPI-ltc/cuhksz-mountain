// Stone approach between Li Wen Hall and the meeting wings. University
// panoramas 5 and 6 give views both along the walk and into the deep doors.
import {signs,arc} from './site.js'
import {edge,metal,frame,milk,concrete} from './envelope.js'
const sand=0xddd3c3,brass=0xb28f61,teak=0x7c4835,bronze=0x8e744e,ink=0x27282e

function balustrade(s,u,z,U,Z,t,h=.991){
  const length=Math.hypot(u-U,z-Z),n=Math.ceil(length/1.8)
  s.kerb([u,z],[U,Z],.067,t+h-.062,t+h,bronze,brass)
  for(let i=0;i<=n;i++){
    const a=i/n,x=u+(U-u)*a,v=z+(Z-z)*a
    s.post(x,v,.072,.074,t-.024,t+h-.04,bronze)
    if(i===n)break
    const A=u+(U-u)*(i+1)/n,B=z+(Z-z)*(i+1)/n
    s.panel([x,v],[A,B],t+.047,t+h-.09,'glass',0xaca797)
    s.kerb([x,v],[A,B],.063,t+.04,t+.097,metal)
  }
}

export function ceremonialHall(s){
  const {post,patch}=s
  // Pull the ground storey back to reveal the flat soffit. Leave the stage
  // doors slightly behind the plane of the service rooms.
  post(752.989,-89.932,5.65,63.23,5.23,5.61,concrete,concrete,0,true)
  const west=edge(s,[750.186,-121.53],[750.186,-58.35])
  west.bar(-.13,west.w+.03,5.042,5.562,0xcecbbe,.386,.01,milk,true)
  for(const a of [4.091,18.326,46.18,53.06]){
    for(const j of [0,1,2])west.reveal(a+j*.94,a+.89+j*.94,7.479,8.425,.12,0x8f9fae,0xb3aca1,2,.097)
  }
  for(let j=0;j<37;j++){
    const x=1.303+j*1.691
    if(j%5===1||j%5>2)west.panel(x,x+.026,5.63,7.23,0x7a6a58,.089)
  }
  for(const [l,r] of [[-121.44,-100.326],[-78.134,-58.351]]){
    const wt=edge(s,[752.381,l],[752.381,r])
    wt.bar(0,wt.w,-.394,5.278,0xc6b7a5,3.647,-3.548,concrete,true)
    wt.panel(.014,wt.w,-.263,5.172,'quartz',.114,0xe8d3bd)
    const x=l<-110?6.34:13.81
    wt.door(x,1.69,2.77,.167,2,.208,false)
    wt.panel(x-1.156,x+1.156,2.963,3.293,'louver',.22)
    for(const z of [l,r])s.panel([752.264,z+.012],[755.869,z+.012],.11,5.184,'quartz',0xe4cdb2)
  }
  const doors=edge(s,[755.641,-100.35],[755.641,-78.07])
  doors.bar(0,doors.w,3.713,5.337,teak,.333,-.19)
  for(const [a,b] of [[0,4.081],[6.559,9.63],[12.11,15.181],[17.659,22.281]]){
    doors.bar(a,b,.028,3.733,teak,.333,-.19)
    doors.panel(a,b,.172,3.751,'timber',.19)
  }
  doors.bar(0,doors.w,3.74,4.03,0xd4ccb9,4.02,.19,concrete,true)
  for(const x of [5.32,10.87,16.42]){
    doors.bar(x-2.66,x-2.117,.216,4.107,concrete,.644,.023)
    doors.bar(x+2.077,x+2.54,.219,4.107,concrete,.641,.018)
    doors.bar(x-2.108,x+2.108,3.359,3.771,ink,.201,.14)
    for(const a of signs){
      const u=x+a*1.217
      doors.panel(x+a*1.612-.341,x+a*1.612+.341,.209,3.342,teak,.269)
      doors.bar(u-.051,u+.051,.202,3.427,ink,.434,-.073)
      doors.bar(u-.041,u+.041,.218,3.357,teak,1.225,.38,brass)
      for(const n of signs)doors.l.post(u+.091*n,1.456,.029,.036,.911,2.147,brass)
    }
    s.k.threshold(doors.l.q(x,0,.201),doors.l.angle,2.267)
    s.k.passage('Li Wen · paired side door',s.q(744.297,x-100.35,.203),
      doors.l.q(x,0,.202),s.q(758.531,x-100.35,.228))
    for(let i=0;i<4;i++)post(754.99-1.13*i,x-100.48,.46,.89,3.713,3.759,i%2===0?0xede8d6:0xb9b4a8)
    patch(752.641,x-100.373,2.895,4.252,'louver',.256,0x87958a)
  }
  for(const z of [-100.212,-78.311]){
    for(let j=0;j<11;j++){
      post(750.123+.46*j,z,.178,.627,.161,5.226,j%3?brass:bronze)
      post(750.119+.46*j,z,.043,.685,.196,5.2,0xdcb981)
    }
  }
  for(const [z,d] of [[-108.941,16.938],[-62.411,6.21]]){
    post(750.83,z,2.657,d,.085,.222,0x746d5d)
    patch(750.82,z,2.601,d-.048,'ash',.235)
    balustrade(s,749.475,z-d/2,749.475,z+d/2,.202)
    for(const j of signs)balustrade(s,749.475,z+j*d/2,751.988,z+j*d/2,.202)
  }
  for(let i=0;i<3;i++)post(749.939,-118-i*.329,4.87,.336,-.662,.216-.127*i,concrete,milk)
  post(750.372,-123.862,12.37,5.719,5.11,5.611,sand,milk,0,true)
  for(const x of [746.23,753.628])s.base(arc(x,-123.81,.465,.465,0,Math.PI*2,12),-.74,5.12,concrete)
  for(const [a,b] of [[744.641,749.287],[753.102,757.11]])
    post((a+b)/2,-126.68,b-a,.227,-.317,1.114,metal)
}

export function meetingWalk(s,g,C){
  const {post,patch}=s,facade=C[2]
  // Narrow recesses between the pale panels are continuous to the roof.
  facade.panel(0,facade.w,.056,19.744,ink,.055)
  const start=21.71
  for(let j=0;j<8;j++){
    const x=start+j*5.52
    facade.bar(x,x+4.251,.308,19.839,sand,.559,.094)
    facade.panel(x,x+4.253,.311,19.807,'quartz',.664)
    facade.panel(x+4.334,x+5.38,1.1,19.2,'louver',.123,0x888182)
  }
  facade.curtain(.36,19.43,4,1.597,{d:.168,fins:.218,right:start,trim:milk})
  const face=edge(s,[736.641,-55.97],[736.641,-96.565])
  face.bar(0,face.w,.18,4.679,0xefebe0,1.76,-1.717,concrete,true)
  face.curtain(.28,4.39,1,1.68,{d:.184,fins:.071,trim:metal})
  face.sign(.47,19.453,3.168,4.353,'逸夫國際會議中心','Shaw International Conference Centre',{bg:'#ebe9e2',fg:'#363940'},.335)
  for(let j=20.16;j<face.w;j+=.186)face.bar(j,j+.05,.22,4.434,concrete,.188,.252)
  face.bar(0,face.w,4.479,4.624,ink,1.931,-1.452,metal,true)
  // The dining rooms are under Li Wen Hall, across the promenade.
  // The paving turns into a suspended walk at the side stair.
  g.patch(742.097,-39.721,15.387,23.429,'granite',.216)
  g.stripe([741.569,-51.129],[741.569,-39.46],.083,0x726f69,.234)
  s.stripe([741.569,-116.13],[741.569,-50.635],.083,0x726f69,.231)
  s.stripe([750.06,-118.2],[740.18,-118.2],.054,0x766e63,.226)
  post(713.561,-116.047,41.723,9.338,-.389,.18,concrete,milk,0,true)
  patch(713.561,-116.047,41.717,9.33,'granite',.209)
  g.patch(689.32,-112.78,16.02,14.447,'granite',.264)
  for(const [a,b] of [[-110.92,-92.508],[-86.266,-63.18],[-63.08,-45.654]]){
    const z=(a+b)/2,d=b-a
    post(738.598,z,3.487,d,.064,.561,0xbeb5a7)
    for(const [x,w,h,col,tint] of [[739.872,.839,.845,0x8e9742,0xe2ef7c],[738.179,2.542,1.839,0x4f7234,0xb9e288]]){
      post(x,z,w,d-.07,.51,h,col)
      patch(x,z,w,d-.09,'hedge',h+.013,tint)
      for(const v of signs){
        s.panel([x+w*.5*v,a+.04],[x+w*.5*v,b-.04],.57,h,'hedge',tint)
        s.panel([x-w*.5,z+(d*.5-.026)*v],[x+w*.5,z+(d*.5-.026)*v],.58,h,'hedge',tint)
      }
    }
  }
  for(const z of [-86.25,-92.52])balustrade(s,737.14,z,740.31,z,.23)
  // Steps in the paved break at the back. A tall rectangular portal frames
  // the trees on the northern side of the lane.
  for(let j=0;j<9;j++)post(740.51,-119.4-.391*j,6.797,.393,-.613,.301+j*.169,concrete,milk)
  post(740.54,-129.66,6.93,14.461,-.688,1.676,concrete,milk)
  post(743.86,-129.81,.292,14.439,1.67,2.55,sand)
  post(742.78,-130.36,1.328,10.75,-.438,8.621,0xaaa292)
  post(741.17,-130.604,9.433,9.85,8.293,12.788,concrete,milk,0,true)
  const sky=edge(s,[736.452,-125.641],[745.94,-125.641])
  sky.panel(.14,9.288,8.42,12.79,'quartz',.039)
  sky.pane(.26,8.562,9.965,11.448,0xd1d6d4,.129,10)
  s.rail([743.578,-119.231],[743.578,-122.652],1.187)
}
