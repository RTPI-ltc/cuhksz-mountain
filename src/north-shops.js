// Shops under the northern court. VR 274 looks back at Q Hair and the
// southern gallery from the supermarket doors. Depths inside the glass,
// positions of the back counter and laundry frontage are approximate.
import {qHouse,windowHall} from './north-services.js'
import {serviceArcade} from './salon-passage.js'
import {cleaners} from './north-cleaner.js'
import {marketFront,marketFascia,marketWalk} from './north-market.js'
import {storey,podium,parapetTop} from './north-levels.js'
import {edge,volume,metal,frame,milk} from './envelope.js'
import {casework} from './stocked.js'
import {signs} from './site.js'
import {pebble} from './residences.js'

const ruby=0xb81849,ink=0x272830,stone=0x4e4d51,ivory=0xf5f3ef
const door=24.37,z0=-10.241
const left=16.116,right=30.276,rear=-20.394

function interior(l){
  const {post,patch,diffuser,k,q}=l
  const w=right-left,d=z0-rear,x=(left+right)/2,v=(rear+z0)/2
  // A separate floor below the upper paving. No terrain, solid facade,
  // or decorative glazing crosses the clear opening.
  post(x,v,w,d,-1.918,.112,0x88847e,ivory)
  patch(x,v,w,d,'porcelain',.152)
  post(x,v,w+.041,d+.076,3.456,storey+.002,ivory,0xc3c0b8,0,true)
  patch(x,v,w+.072,d+.097,'northPavers',podium)
  post(x,rear+.096,w,.191,.09,3.466,0xeae9e7)
  for(const u of [left+.09,right-.089])post(u,v,.186,d,.071,3.47,milk)
  for(const u of [left+.367,23.337,26.659,29.933]){
    post(u,v,.113,d,.19+3.16,3.46,ink)
  }
  for(let i=0;i<10;i++){
    const z=rear+.49+i*1.022
    post(24.993,z,3.227,.992,3.349,3.455,ivory,ivory,0,true)
    for(let j=0;j<7;j++)post(16.847+j*.971,z,.134,1.038,3.29,3.457,0x594d49,milk,0,true)
    if(i%2===1){
      for(const u of [18.092,21.968,24.991,28.211])diffuser(u,z,3.251,u===24.991?2.967:.118,u===24.991?.927:.874,4.892,3.064,.946)
    }
  }
  for(const z of [-16.475,-13.14]){
    for(const u of [18.803,21.95])casework(l,u,z,2.579,.839,1.616,false)
  }
  casework(l,28.121,-16.279,2.297,.819,1.713,false)
  for(const u of [18.47,21.815,25.182,28.461])casework(l,u,-19.693,3.222,.875,2.36,false)
  const head=edge(l,[16.33,rear+.94],[30.019,rear+.94])
  head.bar(.022,head.w,2.364,3.391,ruby,.23)
  head.sign(4.083,9.983,2.433,3.303,'天猫校园','TMALL CAMPUS',{fg:'#fdefed'},.243)
  for(let i=0;i<2;i++){
    const a=1.162+i*10.727
    head.panel(a,a+.132,2.52,3.124,0xe56b90,.251)
  }
  // Till, receipt printer, counter screen, gum rack, nested baskets.
  post(26.946,-13.077,2.791,1.039,.115,1.065,0x9e1447)
  post(26.95,-13.065,2.876,1.131,1.049,1.136,ivory)
  post(26.462,-13.136,.142,.142,1.114,1.387,ink)
  post(26.46,-13.031,.487,.1,1.28,1.581,ink)
  post(26.451,-12.978,.442,.023,1.313,1.549,0x5983a3)
  post(27.497,-13.097,.214,.282,1.136,1.329,ink)
  casework(l,25.755,-12.21,.542,.401,1.234,false)
  for(let i=0;i<8;i++)post(26.122,-10.987,.487,.544,.224+i*.067,.284+i*.067,i%2?ruby:0x8e1b2e)
  for(const x of [17.933,21.278,27.983])for(const z of [-15.223,-11.798]){
    for(const t of signs)post(x+t*.397,z,.021,.021,2.832,3.431,frame)
    const ticket=edge(l,[x-.581,z],[x+.581,z])
    ticket.bar(0,ticket.w,2.354,2.968,ruby,.028)
    ticket.sign(.048,ticket.w-.046,2.414,2.927,x>25?'收银':x>19?'零食':'日用','',{fg:'#fff6ed'},.043)
  }
  k.passage('North court · through the supermarket doors',
    q(door,-6.895,.129),q(door,-9.893,.162),q(door,-12.112,.144),
    q(24.018,-14.885,.159),q(24.023,-18.246,.159),q(18.094,-18.247,.164))
  k.flush('North court · supermarket floor, shelving and check-out')
}

function supermarket(l){
  const e=edge(l,[0,z0],[31.901,z0])
  for(const [a,b] of [[14.799,left],[right,31.868]])e.panel(a,b,.114,3.52,'basalt',.104)
  marketFront(l,door)
}

function vending(l){
  const {post,patch}=l
  // Prize cases below the stair, lockers and a wheeled display just
  // outside the doors. Use flat highlights instead of extra glass passes.
  const f=edge(l,[0,z0],[16.047,z0])
  for(let i=0;i<4;i++){
    const x=13.648+i*.932
    post(x,-9.688,.943,.829,.091,.777,ivory)
    post(x,-9.684,.943,.84,1.963,2.152,0xcdee8d)
    post(x,-10.079,.916,.061,.733,2.055,0x5f8395)
    for(const j of signs)for(const z of [-9.289,-10.076])post(x+j*.445,z,.035,.031,.701,1.987,0xababaf)
    f.bar(x-.436,x+.438,.243,.637,0xccd8d9,.052,.937)
    f.panel(x-.187,x+.192,.256,.561,0x6e8da3,1.013)
    f.panel(x-.384,x+.384,1.996,2.099,0xf4ffe3,1.038)
    post(x,-9.678,.028,.031,1.573,2,ink)
    post(x,-9.678,.27,.04,1.566,1.63,metal)
    for(const j of signs)post(x+j*.117,-9.677,.029,.052,1.429,1.615,metal)
    for(let j=0;j<9;j++)pebble(l,x+.256*(j%3-1),-9.625+.11*Math.sin(j*2+i),.846+.173*Math.floor(j/3),
      .147,.137,.129,[0xebcc92,0x949ed2,0xd6888c,0xffebae,0x83b893][(2*i+j)%5],0,0,6)
  }
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
    const u=6.299+i*.437,h=.151+j*.368
    f.bar(u,u+.424,h,h+.356,0xb5bbbd,.493,.161)
    f.panel(u+.313,u+.388,h+.169,h+.214,frame,.671)
  }
  marketWalk(l)
}

function arcade(l){
  const {k,post,patch}=l
  // Soffit continues behind the last two flights of the central stair.
  post(23.096,-8.203,18.069,4.016,3.208,podium-.012,0xe2dfd4,stone,0,true)
  post(23.001,-5.962,17.717,.552,3.533,podium-.012,0xc2bdb8,stone,0,true)
  patch(22.997,-7.994,17.684,4.645,'granite',podium+.022)
  for(const [u,w] of [[14.737,.728],[18.609,1.004],[30.28,1.018]])
    volume(l,u,-6.425,w,1.137,.09,3.548,'courtStone')
  // Shaded return between the right stair cheek and the garden. The
  // floor beneath this wall remains open to the campus store.
  post(14.707,-8.167,.582,4.967,3.114,parapetTop+.062,ink,stone,0,true)
  for(const u of [14.408,15.006])
    l.panel([u,-10.544],[u,-5.701],3.098,parapetTop+.067,'courtStone')
  post(14.703,-10.584,.623,.237,3.107,parapetTop+.069,ink,stone,0,true)
  post(23.201,-5.848,16.923,.252,podium-.187,parapetTop+.067,ink,stone)
  l.panel([31.647,-5.986],[14.794,-5.986],podium-.042,parapetTop+.073,'courtStone')
  const e=edge(l,[14.609,-5.677],[31.89,-5.677])
  e.bar(.003,e.w-.003,3.497,parapetTop+.061,ink,.133,-.071)
  e.panel(.029,e.w-.029,3.529,parapetTop+.054,'basalt',.093)
  e.bar(.02,e.w-.02,3.198,3.622,ivory,.229,-.11)
  marketFascia(l,e,parapetTop)
  qHouse(l)
  k.art.area('B1 salon',.691)
  serviceArcade(l)
  k.art.area('North court')
  windowHall(l)
  k.art.area('B1 laundry',.484)
  cleaners(l)
  k.art.area('North court')
  k.passage('North court · continuous arcade under the top landing',
    l.q(24.313,-7.553,.153),l.q(18.171,-7.925,.149),l.q(9.398,-8.022,.106),l.q(3.456,-7.822,.101))
  k.flush('North court · Q Hair, arcade, shop fascia and shopfronts')
}

export function northShops(l){
  interior(l)
  supermarket(l)
  vending(l)
  arcade(l)
}
