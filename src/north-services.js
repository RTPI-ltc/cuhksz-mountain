// Ground-floor services below Minerva. VR 274 and the university
// commercial facilities directory constrain the shopfront, not the plan
// of the salon behind its reflective glass. The stations are indicative.
import {edge,volume,metal,frame,milk} from './envelope.js'
import {signs} from './site.js'
import {lights} from './sports-fixtures.js'
import {column} from './spatial.js'
import {room,partition} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {lightGrid,slab,liner} from './north-rooms.js'
import {mirror} from './training.js'
import {parapetTop} from './north-levels.js'

const ink=0x26252b,chair=0x493835,oak=0x96664c
const z=-5.839,Z=4.087

function salon(s){
  const l=room(s,0,0,0,.149),{k,post,q}=l
  slab(l,31.712,38.781,z,Z,'porcelain',0,0xc7c3c1)
  liner(l,31.636,38.819,z,Z,2.829)
  lightGrid(l,31.867,38.827,z,Z,2.811,3,4,'panel')
  for(const u of [z,Z])post(35.35,u,7.017,.159,-.06,2.896,0xb5afab)
  post(38.844,(z+Z)/2,.162,Z-z,-.214,3.193,0xd6ccc1)
  const front=[]
  partition(l,front,[31.878,z],[31.878,Z],2.794,[
    [4.273,1.979,'',glassPair('Q Hair',92,{frame:ink,handle:[.462,1.958]})]
  ],false,2.312,ink)
  k.threshold(q(31.878,z+4.273),l.angle+Math.PI/2,1.756)
  const glass=entranceGlass(k,front,'North court · dark salon glazing')
  glass.material.userData.exteriorTint=.985
  const wall=edge(l,[38.742,z],[38.742,Z])
  for(let i=0;i<4;i++){
    const v=1.204+i*2.401,t=v+z
    wall.bar(v-.819,v+.813,0,2.325,oak,.147)
    mirror(wall,v-.714,v+.712,2.242)
    wall.bar(v-.797,v+.799,.824,.911,oak,.594,.143)
    for(const dir of signs){
      wall.bar(v+.756*dir-.024,v+.756*dir+.024,1.024,2.256,0xffeccb,.049,.193)
      column(l,38.29,t+dir*.59,.051,.917,1.107,i%2?0xf3e2d2:0x484455,9,.045,true)
      post(38.285,t+dir*.59,.092,.029,1.107,1.155,frame)
    }
    const x=37.11
    column(l,x,t,.31,.009,.071,metal,15)
    column(l,x,t,.081,.049,.504,metal,10)
    post(x,t,.566,.633,.452,.599,chair)
    post(x-.286,t,.122,.621,.552,1.082,chair)
    post(x-.326,t,.133,.373,1.074,1.261,chair)
    for(const dir of signs){
      post(x,t+.344*dir,.524,.065,.567,.734,metal)
      post(x,t+.344*dir,.547,.076,.734,.825,chair)
    }
    post(x+.453,t,.224,.604,.154,.199,metal)
    post(x+.376,t,.053,.038,.158,.477,metal)
  }
  post(33.569,1.656,.826,2.695,-.051,1.034,0xc3b39a)
  post(33.569,1.656,.871,2.751,1.011,1.093,0x48444b)
  post(33.436,1.037,.228,.294,1.091,1.139,ink)
  post(33.436,1.037,.046,.087,1.118,1.389,metal)
  post(33.413,1.037,.051,.521,1.239,1.514,ink)
  post(33.377,1.037,.026,.477,1.256,1.492,0x6b899b)
  post(33.823,-4.957,2.978,.813,.116,.487,0x735753)
  post(33.823,-5.321,2.945,.177,.435,.979,chair)
  for(let j=0;j<4;j++)post(32.729+j*.739,-4.946,.723,.539,.418,.527,0x694d4b)
  k.passage('North court · salon vestibule and reception',
    q(28.569,-1.558,-.04),q(30.689,-1.566),q(31.894,-1.566),q(34.953,-1.566),q(34.913,1.047))
  k.flush('North court · four salon chairs, mirrors and reception')
}

export function qHouse(s){
  const shop=edge(s,[31.876,z],[31.876,Z])
  shop.bar(-.007,shop.w+.013,2.961,3.565,milk,2.188,-.014,milk,true)
  shop.bar(-.02,shop.w+2.147,3.546,parapetTop,ink,2.167,-.019)
  shop.panel(.007,shop.w+2.112,3.547,parapetTop,'courtStone',2.177)
  volume(s,30.854,5.121,2.214,2.075,.092,3.697,'courtStone')
  shop.bar(.021,shop.w-.018,2.936,3.487,0x69629a,.046,2.17)
  shop.panel(.052,shop.w-.051,2.966,3.46,0xf6f6f8,2.223)
  shop.sign(1.17,3.09,3.072,3.281,'Q发屋香港中文大学（深圳）分店','',{fg:'#fff',bg:'#493c82'},2.252)
  shop.sign(4.43,5.665,3.016,3.417,'Q 发屋','',{fg:'#362460',font:'800'},2.255)
  shop.sign(5.754,6.213,3.027,3.417,'烫染','造型',{fg:'#fff',bg:'#403376'},2.252)
  shop.sign(7.464,8.96,3.059,3.341,'QC HOUSE','',{fg:'#392a6c',font:'800'},2.251)
  // The aluminium struts carry a clear continuous canopy with a seam
  // just above the violet fascia.
  const top=[]
  for(let j=0;j<11;j++){
    const x=.012+j*1.087
    shop.bar(x,x+.053,3.47,3.568,0xbabcc4,1.047,2.143)
    shop.bar(x-.013,x+.068,3.471,3.617,metal,.116,2.184)
    const q=shop.l.q
    top.push([q(x,2.149,3.556),q(x+1.067,2.149,3.556),q(x+1.067,3.198,3.504),q(x,3.198,3.504)])
    if(j<9){
      column(shop.l,x+.488,1.433,.065,2.925,2.965,0xedeadf,8,.062,true)
      shop.l.diffuser(x+.488,1.433,2.916,.115,.118,2.837,2.547,.113)
    }
  }
  shop.bar(.043,11.923,3.482,3.523,metal,.071,3.176)
  const roof=entranceGlass(s.k,top,'North court · clear salon awning')
  roof.material.opacity=.164
  salon(s)
}

// The college commercial directory shows a narrow passage, a window on
// the right and a small counter inside a metal door. Its exact position
// behind the entrance in VR 192b is inferred from the view down the hill.
function laundryHeader(f){
  const logo=f.k.art.illustration('North court · laundry sign',768,184,(c,w,h)=>{
    c.fillStyle='#daf9f4';c.fillRect(0,0,w,h)
    c.fillStyle='#253844'
    c.font='bold 77px sans-serif';c.textAlign='center'
    c.fillText('美家洁洗衣',472,91,497)
    c.font='bold 32px sans-serif'
    c.fillText('MEI JIA JIE LAUNDRY',474,143,508)
    c.save();c.translate(127,89);c.scale(1,.77)
    c.strokeStyle='#428c35';c.lineWidth=18
    c.beginPath();c.arc(0,0,88,Math.PI*.985,Math.PI*1.985);c.stroke()
    for(let i=0;i<3;i++){
      c.beginPath();c.moveTo(-63+38*i,3);c.lineTo(-28+38*i,-44);c.lineTo(-8+38*i,-12);c.stroke()
    }
    c.strokeStyle='#1f5895';c.lineWidth=13
    for(let i=0;i<3;i++){
      const v=38+i*23,u=83-13*i
      c.beginPath();c.moveTo(-u,v);c.quadraticCurveTo(-u*.48,v+9,0,v-2);c.quadraticCurveTo(u*.47,v-11,u,v-3);c.stroke()
    }
    c.restore()
  })
  const board=f.k.art.illustration('North court · fabric services',640,292,(c,w,h)=>{
    c.fillStyle='#e9eeee';c.fillRect(0,0,w,h)
    const names=['衣物洗护','家纺清洗','鞋靴清洁','箱包护理']
    c.font='bold 24px sans-serif'
    for(let i=0;i<2;i++){
      const x=7+318*i
      for(let j=0;j<4;j++){
        const y=6+j*72
        c.fillStyle=['#239298','#50b0b2','#4278aa','#ce726f'][(i+j)%4]
        c.fillRect(x,y,305,65)
        c.fillStyle='#f5f6ed'
        c.fillText(i===1?['清洗','熨烫','收件','取件'][j]:names[j],x+20,y+41)
        for(let k=0;k<5;k++)c.fillRect(x+168,y+12+9*k,104-26*(k%3),4)
      }
    }
  })
  const q=f.q
  logo([[.08,2.238],[2.378,2.238],[2.378,2.772],[.08,2.772]].map(([x,y])=>q(x,.178,y)))
  board([[.386,.123],[2.073,.123],[2.073,.891],[.386,.891]].map(([x,y])=>q(x,-.916,y)))
}

export function cleaners(s){
  const g=room(s,0,0,0,.117),{post,k,q}=g,panes=[]
  const z=31.839,Z=44.394,h=2.886,wall=15.517
  slab(g,10.568,20.929,z,Z,'porcelain',0,0xc4c4ca)
  liner(g,10.562,20.93,z,Z,h,0xe1e0dc)
  // The aperture through to the view over the road is physically open.
  // No sky photograph or false backdrop behind these panes.
  const grey=0x48494a,wallInk=0x373536
  post(10.669,38.216,.238,12.461,-.077,h+.014,0x9b9997)
  post(20.883,38.162,.174,12.542,-.066,h+.011,0xd3d1c9)
  post(15.742,Z,10.641,.154,-.416,.487,0x808485)
  post(15.742,Z,10.703,.216,h,3.91,grey)
  const t=edge(g,[10.505,Z],[20.781,Z])
  lights(g,panes,[10.505,Z],[20.781,Z],7,.477,h,.089,grey,false)
  t.bar(.002,10.271,1.035,1.116,grey,.136,-.101)
  t.bar(.002,10.271,2.373,2.457,grey,.136,-.101)
  t.bar(.031,10.267,.442,.508,metal,.261,-.176)
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){
    const x=11.819+2.803*i,v=32.891+2.023*j
    post(x,v,.139,.139,h-.038,h-.009,0xffffec,milk,0,true)
    g.diffuser(x,v,h-.057,.097,.098,3.139,h-.137,.426)
  }
  const a=edge(g,[wall,z],[10.601,z])
  a.bar(.019,4.819,h-.05,3.632,0xdcdad6,2.342,-.041,milk,true)
  for(const u of [.024,4.593])a.bar(u,u+.285,.001,h,0x464349,.342,-.058)
  a.bar(.015,.663,0,h,wallInk,.863,-.231)
  for(let i=0;i<6;i++)a.bar(.143,4.804,3.47,3.529,metal,.041,.14+i*.404)
  a.bar(.214,.449,2.979,3.114,milk,.236,.311)
  a.panel(.245,.428,3.001,3.088,ink,.554)
  post(18.116,z,5.434,.274,-.11,5.71,0x46424a)
  post(18.122,38.105,5.532,12.64,h+.113,5.611,0x403e41)
  // A run of black transoms and a recessed return to the last door.
  partition(g,panes,[wall,z+.264],[wall,39.793],h,[],false,2.384,wallInk)
  post(wall,35.831,.11,7.69,2.247,2.326,wallInk)
  post(18.14,39.853,5.44,.166,-.071,h+.048,0xd9d6cc)
  post(19.038,35.864,3.59,7.775,-.021,h+.019,0x908d87)
  for(let j=0;j<3;j++){
    const v=33.272+j*2.3
    post(16.489,v,1.058,1.799,.021,.802,0x71554b)
    post(16.483,v,1.139,1.798,.79,.837,0xc8b89d)
    post(16.947,v,.128,1.647,.814,1.514,0xa99d91)
  }
  post(15.724,40.598,.205,1.496,-.044,h+.018,0xe9e7de)
  post(15.721,44.077,.234,.708,-.063,h+.019,0xd8d7d1)
  const door=edge(g,[15.698,41.276],[15.698,43.747])
  for(const u of [.01,2.269])door.bar(u,u+.189,.013,2.316,grey,.147,-.072)
  door.bar(.026,2.442,2.161,2.78,grey,.142,-.074)
  door.bar(.025,2.407,2.22,2.787,0xdaeee6,.121,.048)
  post(16.934,42.513,.599,1.903,.046,.965,0xc0bfac)
  post(16.888,42.516,.709,1.911,.951,1.013,0xf2f2ef)
  // Single door parked open on the right, as in the facilities picture.
  const leaf=room(g,15.628,43.545,-.126)
  leaf.post(-.514,0,1.006,.062,.017,2.175,0x706666)
  leaf.post(-.541,-.041,.901,.014,1.177,1.647,0xd8d4ce)
  for(const a of signs){
    leaf.post(-.914,.052*a,.057,.063,.893,1.016,0x443939)
    leaf.post(-.841,.085*a,.22,.044,.967,1.011,0x403736)
  }
  laundryHeader(door.l)
  post(17.138,43.289,.307,.359,1.009,1.089,ink)
  post(17.138,43.289,.047,.053,1.078,1.358,metal)
  post(17.166,43.289,.042,.403,1.181,1.469,grey)
  for(const v of [40.46,42.137,43.558]){
    post(18.753,v,.339,.594,.001,2.732,0x755944)
    for(let j=0;j<4;j++){
      const y=.288+j*.559
      post(18.526,v,.742,1.275,y,y+.051,0x927658)
      for(let m=0;m<3;m++){
        const u=v+(m-1)*.368,w=(m+j)%3
        post(18.493,u,.535,.323,y+.054,y+.346+.059*w,[0xd7ccaa,0xb29b7c,0xd0be9f][w])
        post(18.219,u,.018,.165,y+.233,y+.304,0xe9e2de)
      }
    }
  }
  post(17.296,42.174,.671,3.286,h-.08,h-.037,0xfffee3,milk,0,true)
  g.diffuser(17.325,42.321,h-.086,.589,2.536,3.632,h-.061,.835)
  for(let i=0;i<2;i++)g.diffuser(15.174,41.956+i*1.061,h-.025,.267,.265,2.168,h-.11,.691)
  entranceGlass(k,panes,'North court · laundry corridor glazing')
  k.passage('North court · plaza to laundry counter',
    q(12.877,24.482,-.027),q(12.871,30.424,-.027),q(12.894,33.464),q(12.893,42.442),q(15.833,42.469))
}
