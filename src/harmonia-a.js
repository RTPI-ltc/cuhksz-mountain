// Room numbers follow the college handbook and activity announcements.
// The unphotographed order, service bay and joins to the hall are inferred.
import {room} from './community-rooms.js'
import {edge} from './envelope.js'
import {paint,threshold,windowWall,services,roomFloor} from './harmonia-rooms.js'
import {reading} from './harmonia-reading.js'
import {studio,study,seminar} from './harmonia-study.js'
import {parkedBikes} from './bike-park.js'
import {flowerTrough} from './horticulture.js'

const front=-50.444,rear=-43.872
const height=3.198
const rows=[
  [104,'自习室',-13.175,-45.877,-16.521,-9.953,-13.172,-85],
  [105,'阅览室',-4.822,-45.536,-9.783,-1.603,-2.561,-85],
  [107,'研讨室',4.415,-46.128,.963,7.726,6.679,-86],
  [110,'艺术工作室',11.19,-46.414,7.898,14.512,11.338,-128]
]

function sideDoor(s){
  const e=edge(s,[-3.408,2.167],[-3.408,.249])
  e.bar(0,e.w,0,2.317,0x514435,.061,-.016)
  for(let j=0;j<2;j++){
    const a=.024+j*.965
    e.bar(a,a+.922,.043,2.243,0x786956,.042,.061)
    e.bar(a+.342,a+.59,1.12,2.055,0x50606c,.018,.111)
    e.bar(.846+j*.148,.923+j*.148,.883,.968,0xa3927d,.123,.081)
  }
}

export function harmoniaA(a){
  const s=room(a,0,0,0,.321),{post,k,q}=s
  k.art.area('Harmonia A · ground floor',.734)
  for(const x of [-16.584,-9.868,-1.517,.877,7.812,14.59]){
    post(x,-47.149,.172,6.637,-.036,height,paint)
  }
  // Back of reception. Keep the entire corridor clear of the counter.
  post(-16.594,-41.141,.178,6.02,-.062,height,paint)
  post(-.329,front,2.417,.216,-.048,height,paint)
  post(15.572,front,1.924,.213,-.045,height,paint)
  post(15.574,rear,1.921,.143,-.031,height,paint)
  for(const x of [-14.561,-8.014,-3.031,2.08,7.891,13.017]){
    post(x,-42.952,1.558,.093,2.976,3.032,0x9fa5a7)
    s.diffuser(x,-42.952,2.972,1.509,.088,3.684,2.919,.781)
  }
  const e=edge(s,[-.41,-50.326],[.732,-50.326])
  e.sign(.153,1.006,1.469,1.804,'A 座','HARMONIA',{bg:'#315980',fg:'#f5d485'},.067)
  const end=q(-6.773,-42.926,.017)
  k.passage('Harmonia · A lobby to rooms',q(-6.774,-40.512,.01),end)
  k.flush('Harmonia A · north passage and dividing walls')
  for(const [num,label,x,z,l,r,door,turn] of rows){
    const id='A'+num,L=l-x,R=r-x,F=front-z,B=rear-z
    const f=room(s,x,z)
    threshold(f,id,label,L,R,B,door-x,height,turn)
    roomFloor(f,L,R,F,B,height,num===105?0xb1c3d5:0xb1c3da)
    if(num===105){
      // The narrow side light stands forward of the main window. In
      // the second panorama the return hides the end of the high table.
      windowWall(f,'A105 side',L,-3.663,-4.158,height,[[-4.913,-4.063,1,.039,2.891,2.452]])
      f.post(-3.742,-4.542,.181,.805,-.01,height,paint)
      f.post(-4.347,-4.507,1.247,.863,2.975,height,paint,paint,0,true)
    }
    const bays=num===105?[[-2.328,2.674,5,.481,2.901,2.442]]:
      num===107?[[-3.113,-.481,2,1.023,2.701,0],[.31,3.037,2,1.023,2.701,0]]:
      num===110?[[-2.679,-1.698,1,.041,2.891,2.348],[-1.645,3.047,5,.04,2.901,2.382]]:
      [[L+.397,R-.433,6,.043,2.994,2.46]]
    windowWall(f,id,num===105?-3.803:L,R,F,height,bays,num===105?.431:num===107?.275:0)
    services(f,L,R,F,B,height,num===105?'library':'long')
    if(num===104)study(f)
    if(num===105)reading(f)
    if(num===107){sideDoor(f);seminar(f)}
    if(num===110)studio(f)
    k.passage('Harmonia · '+id+' threshold',end,q(door,-42.926,.017),q(door,rear,.016),q(door,rear-1.308,.016))
    const from=q(door,rear-1.308,.016)
    k.threshold(q(door,rear,.018),s.angle,1.01)
    if(num===104)k.passage('Harmonia · A104 study aisle',from,f.q(.004,.623,.026),f.q(-.001,-2.926,.026))
    if(num===105)k.passage('Harmonia · A105 bookcases',from,f.q(1.572,.134,.024),f.q(-1.374,.111,.017),f.q(-1.359,-.562,.02))
    if(num===107)k.passage('Harmonia · A107 tea table',from,f.q(1.148,.586,.022),f.q(-.093,.444,.024),f.q(-.09,.025,.024))
    if(num===110)k.passage('Harmonia · A110 centre aisle',from,f.q(.019,.684,.026),f.q(.021,-2.611,.027))
    k.flush('Harmonia '+id+' · fittings and exposed ceiling')
  }
  garden(a)
}

function garden(s){
  const {post,patch}=s
  post(-.027,-52.499,33.355,4.095,-.297,.223,0xb9b5a8)
  patch(-.022,-52.497,33.349,4.082,'buff',.268)
  patch(11.34,-52.509,6.856,4.046,'ash',.279)
  for(const x of [-15.667,-8.848,-1.575,7.804,14.74])post(x,-54.16,.281,.301,.207,3.758,paint)
  for(const [x,X] of [[-16.622,7.816],[8.739,15.236]]){
    s.rail([x,-54.383],[X,-54.383],.269,1.021,0x49504c,1.338)
  }
  for(let j=0;j<12;j++){
    const x=-16.414+j*2.847
    // Keep compact shrubs beside the low end of the overhanging wing.
    const radius=j<3?1.064:1.207+.42*Math.cos(j*3.032)
    s.tree(x,-56.338+.603*Math.cos(j*1.274),radius,.448,2,.076)
  }
  for(let j=0;j<5;j++)flowerTrough(s,-8.96+j*1.904,-54.74,1.843,.532,.126)
  parkedBikes(s,[-8.663,-53.438],[-2.736,-53.437],8,.281,51,[2,6])
  s.k.flush('Harmonia A · rear path and planting')
}
