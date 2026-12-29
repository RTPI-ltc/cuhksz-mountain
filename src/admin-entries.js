// Two distinct ground-level frontages at the rear of the open portal.
// The cyan sign uses the building name as a location cue. Its exact small
// lettering is not legible in the source sweep.
import {edge,concrete,frame,metal} from './envelope.js'
import {flax,groundcover} from './border.js'
import {arc,pi} from './site.js'
import {beam} from './spatial.js'

function gallery(s){
  const {post,patch}=s
  const a=edge(s,[581.517,-37.841],[581.517,-77.72])
  // A continuous strip of reflective glass in a dark bronze spandrel.
  // Canopy and strip are kept above both the lift door and stair opening.
  a.panel(.01,a.w,8.734,12.619,'charcoal',.061,0xc7bab1)
  for(let i=0;i<24;i++){
    const x=.052+i*1.653
    a.pane(x,x+1.597,9.512,11.571,0xf3eeff,.122)
    if(i%4===1)a.panel(x+.024,x+1.561,10.697,11.559,0xa8a4a1,.169)
    a.bar(x-.046,x+.036,8.444,12.85,0xbfc2c3,.249,.06)
  }
  a.bar(.014,a.w,8.333,8.667,0x635f5c,.965,-.496,concrete,true)
  a.bar(.014,a.w,12.642,12.835,metal,.614,-.311,concrete,true)
  a.bar(.086,18.411,12.842,16.905,0x726c6b,.518,-.477)
  for(let j=0;j<7;j++){
    const x=2.112+j*2.402
    a.panel(x,x+.032,12.847,16.899,frame,.066)
  }
  a.panel(19.018,39.807,1.574,8.199,'terrazza',.03,0xb6b2af)
  a.panel(19.312,39.733,8.201,8.357,0x312f2f,.095)
  post(582.15,-59.04,2.148,6.613,1.45,4.369,concrete)
  patch(582.137,-59.047,2.121,6.614,'granite',4.391)
  // Entrance wall seen through the passage.
  const front=edge(s,[581.231,-36.824],[581.231,-49.34])
  for(const [a,b] of [[0,5.807],[10.529,front.w]])
    front.bar(a,b,4.438,8.33,0x434344,.205,-.133)
  front.bar(5.797,10.541,7.848,8.386,0x424248,.214,-.149)
  front.curtain(4.489,8.128,1,1.537,{light:0,d:.094,fins:.087,trim:frame,
    openings:[front.doorCut(8.168,4.717,3.667,4.451)]})
  // The fixed and operable leaves are set in this opening in admin-west.
  patch(582.384,-45.107,.972,3.69,0x3b3c41,4.49)
  const east=edge(s,[581.536,-57.103],[581.536,-61.879])
  east.curtain(4.51,8.263,1,1.407,{trim:frame,band:.151,d:.099})
  for(const z of [-38.628,-41.182,-48.906,-54.704,-56.933,-61.837])
    post(581.646,z,.357,.369,4.367,8.711,0x9b998f,0xb8b7ad)
}
function eastEntrance(s){
  const {k,post,patch}=s
  post(621.79,-45.3,23.92,19.08,1.35,16.89,0x555259)
  const rear=edge(s,[633.753,-54.84],[609.829,-54.84])
  rear.panel(.014,rear.w,.989,16.879,'terrazza',.036,0xb7b7bf)
  for(let i=0;i<5;i++){
    const x=1.131+i*3.948
    rear.panel(x-.061,x+2.407,12.492,16.66,0x3a3838,.076)
    rear.pane(x,x+2.35,12.578,16.58,0xb3c3e2,.118,2)
    rear.bar(x-.141,x+2.525,15.495,15.605,metal,.604,.039)
  }
  rear.bar(.059,rear.w-.057,12.22,12.446,0x625d5b,.28,.024)
  // Projecting lower return, including the folding glass reveal.
  post(617.51,-56.362,15.444,3.082,1.26,11.489,0x888685)
  const cheek=edge(s,[625.22,-57.941],[609.794,-57.941])
  cheek.panel(.019,cheek.w,1.321,11.48,'terrazza',.067,0xbeb9b9)
  cheek.bar(.004,cheek.w,11.421,11.591,0x626366,.214,.016)
  const a=edge(s,[609.782,-57.949],[609.782,-35.74])
  a.panel(0,3.157,2.16,11.477,'terrazza',.083,0xc6c7ce)
  a.panel(3.157,a.w,2.16,16.8,'terrazza',.083,0xc6c7ce)
  a.bar(.039,13.006,8.184,9.155,0x80797a,.326,.008,concrete,true)
  a.curtain(4.47,8.16,1,2.581,{left:.53,right:12.57,trim:metal,light:2,fins:.058,d:.121,
    openings:[a.doorCut(8.673,7.495,3.51,4.46)]})
  a.door(8.673,7.495,3.51,4.46,4,.307,false)
  a.bar(7.449,9.864,8.209,9.05,0x55555b,.277,.304)
  a.sign(7.467,9.842,8.212,9.043,'行政楼','',{fg:'#2d82a4',bg:'#fbfbfc',serif:true},.604)
  patch(608.665,-49.142,.931,3.411,0x383940,4.488)
  for(const x of [.512,2.817,12.765,14.408])
    a.bar(x-.113,x+.113,4.408,8.31,0x909096,.22,.113)
  for(const [x,y] of [[8.621,10.987],[8.621,14.855],[13.498,10.979]]){
    a.bar(x-.423,x+.423,y-.073,y+1.596,0x4a494e,.106,.074)
    a.pane(x-.364,x+.364,y,y+1.531,0xd4e5fa,.199)
  }
  for(const y of [9.223,12.61,16.713])a.panel(y<11?0:3.133,a.w,y,y+.053,0x524f52,.136)
  for(let i=0;i<4;i++){
    const x=14.269+i*2.044
    a.bar(x,x+.403,4.428,16.894,0x514747,.213,.122)
    a.panel(x+.072,x+.353,8.821,16.871,0x3e3330,.356)
    const q=a.l.q
    for(const h of [9.712,13.477]){
      k.quad(q(x+.421,.36,h),q(x+.958,.54,h+.203),q(x+.958,.357,h+2.971),q(x+.421,.357,h+2.971),0xacb9c2)
    }
  }
  k.passage('Administration rear lobby',s.q(581.97,-47.01,4.45),s.q(595.25,-47.01,4.44),s.q(608.83,-49.292,4.45))
  // A low planter turns the back of the service core into the bank.
  post(616.847,-60.292,9.167,4.187,2.037,4.652,0x92918c)
  patch(616.85,-60.27,9.087,4.124,'hedge',4.679)
  groundcover(s,616.643,-60.564,9.193,3.34,1.006,148,4.67)
  for(let i=0;i<6;i++)flax(s,612.714+i*1.321,-59.132,4.64,1.943+.178*Math.sin(i),0x416444)
  for(const [x,z,r] of [[615.663,-60.811,2.157],[620.263,-60.904,3.312]])s.tree(x,z,r,.064,3,4.672)
  // Slender poles and crowns of bamboo beside the upper flight.
  for(let i=0;i<16;i++){
    const x=608.343+.65*Math.sin(i*3.099),z=-39.19+.291*i
    const t=8.568+.114*i+.658*Math.cos(i*11)
    beam(k,s.q(x,z,4.375),s.q(x-.211,z+.171,t),.045,.046,0x806d39,.028,.027)
    groundcover(s,x-.143,z+.019,.322,.419,.785,6,t-.831)
  }
}
export function administrationDoors(s){
  gallery(s)
  eastEntrance(s)
  const {k,patch,post}=s
  k.flush('Administration · bronze window strip, glass foyer and stone wing')
  // On the actual bridge underside, joints in pale metal sheets lead to
  // recessed lights. Limit this lining to the open span.
  for(let i=0;i<18;i++)for(let j=0;j<14;j++){
    const x=582.33+i*1.542,z=-55.757+j*1.417
    patch(x,z,1.526,1.398,0xe6e6e3,16.831)
    if(i%4===2&&j%4===1){
      post(x,z,.161,.154,16.795,16.857,0x8f8c86,0xb8b4aa,0,true)
      s.base(arc(x,z,.058,.058,0,2*pi,8),16.768,16.798,0xffedc2,0xfff9ed,true)
    }
  }
  k.flush('Administration · panelled soffit and pin lights',false)
}
