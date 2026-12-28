// Stone approach between Li Wen Hall and the meeting wings. University
// panoramas 5 and 6 give views both along the walk and into the deep doors.
import {signs} from './site.js'
import {raised} from './cast-type.js'
import {entranceGlass} from './teaching-halls.js'
import {column,beam} from './spatial.js'
import {flowers} from './horticulture.js'
import {edge,metal,frame,milk,concrete} from './envelope.js'
const sand=0xddd3c3,brass=0xb28f61,teak=0x7c4835,bronze=0x8e744e,ink=0x27282e

function balustrade(s,panes,u,z,U,Z,t,h=1.276,spacing=1.515){
  const length=Math.hypot(u-U,z-Z),n=Math.round(length/spacing)||1
  s.kerb([u,z],[U,Z],.067,t+h-.062,t+h,bronze,brass)
  for(let i=0;i<=n;i++){
    const a=i/n,x=u+(U-u)*a,v=z+(Z-z)*a
    s.post(x,v,.072,.074,t-.024,t+h-.04,bronze)
    if(i===n)break
    const A=u+(U-u)*(i+1)/n,B=z+(Z-z)*(i+1)/n
    panes.push([s.q(x,v,t+.067),s.q(A,B,t+.067),s.q(A,B,t+h-.089),s.q(x,v,t+h-.089)])
    s.kerb([x,v],[A,B],.063,t+.04,t+.097,metal)
  }
}

export function ceremonialHall(s){
  const {post,patch}=s,panes=[]
  // Pull the ground storey back to reveal the flat soffit. Leave the stage
  // doors slightly behind the plane of the service rooms.
  post(752.989,-84.613,5.65,51.86,5.781,6.209,concrete,concrete,0,true)
  // At the lake end the open cross passage runs below a lower, thinner
  // roof. Only one round column interrupts the view past the parapet.
  post(751.462,-115.396,5.761,11.057,4.433,4.964,concrete,milk,0,true)
  post(753.749,-123.598,2.841,5.521,4.521,5.13,sand,milk,0,true)
  post(752.291,-110.13,7.115,.469,4.433,6.184,concrete,milk,0,true)
  post(749.601,-106.471,1.653,7.061,5.79,6.416,concrete,milk,0,true)
  column(s,748.928,-113.596,.418,.176,4.518,0xd5d1c7,18)
  post(752.842,-109.358,3.423,1.917,.116,4.371,0xaaa49d,concrete)
  const canopy=edge(s,[755.163,-117.334],[755.163,-110.212])
  canopy.bar(.019,canopy.w,.134,1.212,0xa9a5a1,.412,-.354,concrete)
  for(let i=0;i<4;i++){
    const v=-114.49+i*1.413
    const a=s.q(755.182,v,1.224),b=s.q(754.28,v,4.28)
    if(i<3){
      s.k.art.skin('glass',[a,s.q(755.182,v+1.407,1.224),s.q(754.28,v+1.407,4.28),b],1,1,0x7f9693)
    }
    beam(s.k,a,b,i%3===0?.347:.078,i%3===0?.334:.083,i%3===0?concrete:frame)
  }
  balustrade(s,panes,751.02,-113.61,751.02,-110.57,.209,1.007)
  post(753.695,-117.381,.189,4.721,.099,1.248,0xa9a193,concrete)
  post(753.73,-117.339,.228,4.804,1.231,1.278,0xc7c1bc,milk)
  post(753.394,-120.081,1.703,.662,.088,1.251,0xaba296,concrete)
  const service=edge(s,[751.056,-110.338],[751.056,-106.503])
  service.bar(0,service.w,.141,4.458,0xa19787,1.037,-1.013)
  service.panel(.001,service.w,.227,4.276,'shuttering',.039,0xbdb7a9)
  service.panel(2.448,3.503,.44,2.168,'shuttering',.148,0x736c61)
  service.bar(2.448,3.503,2.106,2.212,metal,.197,.153)
  for(const u of [2.736,3.192])service.bar(u,u+.064,1.252,1.371,ink,.064,.152)
  beam(s.k,s.q(750.453,-110.314,.292),s.q(749.614,-110.314,4.158),.447,.561,sand)
  post(748.878,-109.449,4.503,2.411,4.031,4.496,0xc8c0b7,sand,0,true)
  post(749.995,-108.428,2.108,3.477,4.335,4.54,sand,sand,0,true)
  for(const x of [749.186,750.44])post(x,-108.614,.069,.592,4.307,4.349,frame,milk,0,true)
  for(let i=0;i<3;i++){
    const x=747.016+i*.356
    post(x,-108.785,.361,3.412,.086,.249+.089*i,0x939091,concrete)
  }
  post(749.485,-108.785,3.237,3.396,.091,.426,concrete,sand)
  patch(749.484,-108.785,3.232,3.391,'granite',.433)
  s.stripe([745.106,-120.061],[744.927,-108.445],.079,0xe6b343,.249)
  s.stripe([744.927,-108.445],[746.971,-108.445],.079,0xe6b343,.249)
  const west=edge(s,[750.186,-110.54],[750.186,-58.35])
  west.bar(-.13,west.w+.03,5.669,6.155,0xcecbbe,.386,.01,milk,true)
  // Single blue slots and occasional black pivoting windows. The inner
  // frame and the outer, tilted frame are separate on the open leaves.
  const q=west.l.q
  for(const [a,y,n,span=.771] of [[9.408,10.365,4,.609],[12.801,10.524,2,1.157],[18.791,10.383,2,.762],
    [26.496,8.136,1],[29.639,8.123,1],[36.667,7.864,3],[39.8,7.49,1],
    [43.304,8.958,3],[43.222,7.181,3],[47.556,7.001,1],[47.609,8.732,1]]){
    for(let j=0;j<n;j++){
      const b=a+j*span,w=span-.047,h=a<21?1.084:.958
      west.reveal(b,b+w,y,y+h,.064,0x7388ac,0x575563,1,.094)
      if(a>21)west.panel(b+.34,b+.376,y,y+h,0x888d9c,.202)
      if(a===18.791||(n===1||a>36&&a<37.5&&j===2)&&j===n-1){
        const corners=[q(b,.381,y+.067),q(b+w,.381,y+.067),q(b+w,.185,y+h-.045),q(b,.185,y+h-.045)]
        s.k.quad(...corners,0x495665)
        for(let i=0;i<4;i++)beam(s.k,corners[i],corners[(i+1)%4],.041,.043,ink)
      }
    }
  }
  for(let j=0;j<58;j++){
    const x=.193+j*.895
    if(j%5===1||j%5>2)west.panel(x,x+.024,6.437,7.114,0x7a6a58,.089)
  }
  for(const [l,r] of [[-106.529,-98.117],[-77.416,-58.351]]){
    const x0=l<-100?750.28:752.381
    const wt=edge(s,[x0,l],[x0,r])
    wt.bar(0,wt.w,-.394,5.799,0xc6b7a5,755.869-x0,-(755.869-x0),concrete,true)
    wt.panel(.014,wt.w,.204,5.772,'quartz',.056,0xf5e2cc)
    if(l<-100){
      wt.door(6.017,1.346,2.747,.231,2,.117,false)
      wt.panel(4.917,7.117,3.036,3.325,'louver',.146)
    }
    for(const z of [l,r])s.panel([x0-.036,z+(z===r?.021:-.021)],[755.869,z+(z===r?.021:-.021)],.111,5.786,'quartz',0xe4cdb2)
  }
  const doors=edge(s,[755.641,-100.35],[755.641,-78.07])
  doors.bar(0,doors.w,3.713,5.337,teak,.333,-.19)
  for(const [a,b] of [[0,4.081],[6.559,9.63],[12.11,15.181],[17.659,22.281]]){
    doors.bar(a,b,.028,3.733,teak,.333,-.19)
    doors.panel(a,b,.172,3.751,'timber',.19)
  }
  doors.bar(0,doors.w+.311,3.921,4.133,0xd4ccb9,5.177,.194,concrete,true)
  doors.bar(.061,doors.w+3.006,3.888,5.792,0xb5ac9c,.107,4.335,concrete,true)
  doors.bar(doors.w+.14,doors.w+3.036,.204,5.736,0x82725c,.252,2.217,concrete)
  doors.bar(doors.w+.042,doors.w+3.005,3.894,4.102,0xd1cabc,5.076,.12,concrete,true)
  for(const x of [5.32,10.87,16.42]){
    if(x===5.32)doors.bar(x-2.66,x-2.106,.216,4.107,concrete,.644,.023)
    const jamb=x===16.42?x+4.283:x+2.743
    doors.bar(jamb-.314,jamb+.303,.211,4.107,0x928b80,.724,.168)
    doors.bar(x-2.108,x+2.108,3.359,3.771,ink,.201,.14)
    for(const a of signs){
      const u=x+a*1.217
      doors.panel(x+a*1.612-.341,x+a*1.612+.341,.209,3.342,teak,.269)
      doors.bar(u-.051,u+.051,.202,3.427,ink,.434,-.073)
      doors.bar(u-.041,u+.041,.218,3.357,0x6b4235,1.225,.38,brass)
      for(const n of signs)doors.l.post(u+.091*n,1.456,.029,.036,.911,2.147,brass)
    }
    s.k.threshold(doors.l.q(x,0,.201),doors.l.angle,2.267)
    s.k.passage('Li Wen · paired side door',s.q(744.297,x-100.35,.203),
      doors.l.q(x,0,.202),s.q(758.531,x-100.35,.228))
    for(let i=0;i<5;i++){
      const px=754.972-1.017*i
      for(let j=0;j<5;j++){
        const pz=x-100.35+(j-2)*1.109
        post(px,pz,1.011,1.102,3.869,3.937,0xc6c1b7,concrete,0,true)
        if((i===1||i===3)&&j%2===0){
          post(px,pz,.792,.736,3.861,3.878,0xa6a197,concrete,0,true)
          for(let g=0;g<8;g++)post(px-.29+g*.083,pz,.04,.672,3.855,3.869,0x77716b,metal,0,true)
        }
      }
    }
    patch(752.627,x-100.35,2.906,5.042,'louver',.255,0x697b76)
  }
  post(753.784,-78.157,3.211,.452,.191,5.809,0x85674b)
  s.panel([752.15,-77.903],[752.15,-78.397],.208,5.833,'quartz',0xcfaa87)
  doors.bar(20.352,22.997,.216,3.904,0x926c43,.371,.196)
  doors.panel(18.426,20.395,.212,3.741,0x30211f,.293)
  for(const v of [18.567,20.199])doors.bar(v,v+.066,.209,3.636,ink,.329,.246)
  doors.bar(18.544,20.27,3.031,3.058,bronze,.178,.304)
  for(const z of [-98.126,-75.809]){
    for(let j=0;j<9;j++){
      post(750.351+.592*j,z,.143,.619,.179,5.793,j%3?brass:bronze)
      post(750.351+.592*j,z,.037,.647,.198,5.778,0xdcb981)
    }
  }
  for(const [a,b,x,stop] of [[-106.736,-98.442,748.081,750.022],[-79.082,-75.498,751.113,755.284]]){
    const z=(a+b)/2,d=b-a
    post((x+stop)/2,z,stop-x,d,.091,.224,0x746d5d)
    patch((x+stop)/2,z,stop-x-.042,d-.033,'ash',.237)
    balustrade(s,panes,x,a,x,b,.219)
    for(const v of [a,b])balustrade(s,panes,x,v,stop,v,.217,1.307,1.418)
  }
  entranceGlass(s.k,panes,'Li Wen · bronze rails on the promenade')
}

export function meetingWalk(s,g){
  const {post,patch}=s,panes=[]
  const face=edge(s,[736.641,-55.97],[736.641,-83.863])
  face.bar(0,face.w,.18,4.983,0x676768,1.76,-1.717,concrete,true)
  face.curtain(.28,4.956,1,1.178,{d:.125,fins:.044,trim:metal,band:.09})
  face.bar(4.472,19.318,3.234,4.901,0xd8d6d2,.106,.201)
  for(const [i,ch] of [...'逸夫國際會議中心'].entries()){
    const u=4.995+1.808*i
    raised(face,ch,u,u+.983,3.918,4.694,.312,.072,ink,metal,700)
  }
  raised(face,'Run Run Shaw International Conference Centre',4.922,19.053,3.416,3.779,.314,.048,ink,metal,600)
  for(const [a,b,h] of [[20.919,22.726,3.136],[23.291,26.454,4.878]]){
    for(let j=a;j<b;j+=.124)face.bar(j,j+.041,.332,h,0xa5a09e,.166,.232)
  }
  for(const u of [20.836,22.742,23.166,26.534,27.781])face.bar(u,u+.04,.205,4.973,metal,.114,.218)
  face.bar(0,face.w,4.928,5.042,ink,2.051,-1.677,metal,true)
  face.bar(22.821,27.828,.124,1.464,0xafa491,.218,.217)
  face.bar(19.961,20.074,4.987,5.97,frame,.108,-.094)
  face.bar(19.667,20.502,5.712,5.771,metal,.414,-.074)
  // Granite platforms and the two inlaid drains in 70040623 d.
  g.patch(742.097,-39.721,15.387,23.429,'granite',.216)
  g.stripe([742.636,-51.129],[742.636,-39.46],.083,0x726f69,.234)
  patch(744.832,-85.366,8.231,69.391,'promenade',.228)
  patch(738.27,-114.979,5.006,9.934,'promenade',.225)
  patch(735.326,-115.14,2.275,10.346,'promenade',.224)
  s.stripe([742.636,-116.13],[742.636,-50.635],.083,0x726f69,.241)
  s.stripe([737.817,-79.694],[744.975,-79.694],.077,0x716760,.243)
  post(713.561,-116.047,41.723,9.338,-.389,.18,concrete,milk,0,true)
  patch(713.561,-116.047,41.717,9.33,'granite',.209)
  g.patch(689.32,-112.78,16.02,14.447,'granite',.264)
  for(const [a,b] of [[-106.724,-83.919],[-78.224,-61.432],[-61.38,-45.654]]){
    const z=(a+b)/2,d=b-a
    post(738.865,z,4.525,d,.064,.467,0xbeb5a7)
    for(const [x,w,h,col,tint] of [[740.423,1.342,.719,0x8e9742,0xe2ef7c],[738.177,3.063,1.999,0x46632c,0xaac984]]){
      post(x,z,w,d-.07,.461,h,col)
      patch(x,z,w,d-.09,'hedge',h+.013,tint)
      for(const v of signs){
        s.panel([x+w*.5*v,a+.04],[x+w*.5*v,b-.04],.46,h,'hedge',tint)
        s.panel([x-w*.5,z+(d*.5-.026)*v],[x+w*.5,z+(d*.5-.026)*v],.46,h,'hedge',tint)
      }
      for(let i=0;i<Math.floor(d/.939);i++)
        flowers(s,x,z-d/2+.482+i*.939,w-.103,.944,h+.008,5,h<1?[0xbcd646,0x92a939]:[0x4e7b35,0x398027])
    }
  }
  for(const z of [-78.253,-83.875])balustrade(s,panes,737.14,z,739.639,z,.23)
  entranceGlass(s.k,panes,'Shaw centre · niche opposite the side doors')
  s.k.passage('Li Wen · street between the hall and the hedge',s.q(747.718,-71.761,.203),
    s.q(745.073,-81.114,.228),s.q(744.297,-89.48,.228),s.q(744.297,-95.03,.228))
  s.k.passage('Li Wen · across to the central door',s.q(744.297,-89.48,.228),s.q(750.121,-89.48,.203))
  s.k.passage('Li Wen · to the dining stair',s.q(745.073,-81.114,.228),s.q(747.718,-71.761,.203))
  s.k.passage('Li Wen · to the nine steps',s.q(744.297,-95.03,.228),s.q(743.048,-107.918,.228),
    s.q(741.926,-115.187,.228))
  s.k.passage('Conference II · to the first tread',s.q(741.926,-115.187,.228),s.q(736.238,-112.656,.203))
  s.k.passage('Conference II · to the landing',s.q(736.238,-123.02,1.66),s.q(736.238,-128.191,1.66),
    s.q(732.419,-128.191,1.66),s.q(726.45,-128.191,1.679),s.q(722.544,-128.191,1.678))
  s.k.passage('Conference II · from the pier to the lake',s.q(741.926,-115.187,.228),
    s.q(746.914,-115.457,.203))
  s.k.passage('Conference II · between the two buildings',s.q(741.926,-115.187,.228),
    s.q(728.918,-115.614,.203),s.q(710.003,-115.614,.207),s.q(694.11,-115.614,.207),
    g.q(688.559,-115.614,.264),g.q(683.497,-115.784,.265),g.q(675.821,-119.846,.204))
  s.k.passage('Shaw centre · hedge opening',s.q(745.073,-81.114,.228),s.q(738.179,-81.114,.203))
}
