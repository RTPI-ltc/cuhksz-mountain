// Shops under the northern court. VR 274 looks back at Q Hair and the
// southern gallery from the supermarket doors. Depths inside the glass,
// positions of the back counter and laundry frontage are approximate.
import {edge,volume,metal,frame,milk} from './envelope.js'
import {casework} from './stocked.js'
import {signs} from './site.js'
import {pebble} from './residences.js'

const ruby=0xb81849,blue=0x547bc7,ink=0x272830,stone=0x4e4d51,ivory=0xf5f3ef
const door=24.37,z0=-10.241
const left=16.116,right=30.276,rear=-20.394

function interior(l){
  const {post,patch,diffuser,k,q}=l
  const w=right-left,d=z0-rear,x=(left+right)/2,v=(rear+z0)/2
  // A separate floor below the upper paving. No terrain, solid facade,
  // or decorative glazing crosses the clear opening.
  post(x,v,w,d,-1.918,.112,0x88847e,ivory)
  patch(x,v,w,d,'porcelain',.152)
  post(x,v,w+.041,d+.076,3.456,4.612,ivory,0xc3c0b8,0,true)
  patch(x,v,w+.072,d+.097,'mosaic',4.734)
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
    q(24.646,-14.885,.159),q(24.641,-18.246,.159),q(18.094,-18.247,.164))
  k.flush('North court · supermarket floor, shelving and check-out')
}

function supermarket(l){
  const {k,post,patch,q}=l
  const e=edge(l,[0,z0],[31.901,z0])
  for(const [a,b] of [[14.799,left],[right,31.868]])e.panel(a,b,.114,3.52,'basalt',.104)
  for(const [a,b] of [[left,door-1.049],[door+1.048,right]]){
    e.curtain(.171,3.022,1,1.073,{left:a,right:b,trim:ink,light:0,d:.033,fins:.067,band:.123,
      openings:[[16.291,22.456,.089,3.343]]})
    e.panel(a,b,2.274,2.384,ink,.109)
    const reverse=edge(l,[b,z0-.036],[a,z0-.036])
    reverse.curtain(.137,3.354,1,1.191,{d:.051,trim:ink,light:1})
  }
  e.bar(door-1.116,door+1.117,2.344,3.377,ink,.189,-.086)
  for(let j=0;j<3;j++)e.pane(door-1.042+j*.707,door-.389+j*.707,2.443,2.988,0xd2d5cf,.119)
  k.threshold(q(door,z0+.077,.146),l.angle,2.05)
  // Open leaves with black edges and a dotted safety strip.
  for(const m of signs){
    const x=door+m*1.039,t=x+m*.032
    const f=edge(l,[x,z0+.051],[t,z0+1.028])
    post(x,z0,.113,.197,.111,2.578,ink)
    // The open leaf is a thin perimeter frame. The near and far faces
    // use the same winding as their respective sides of the storefront.
    f.bar(0,.034,.147,2.362,ink,.072,-.031)
    f.bar(.929,f.w,.147,2.362,ink,.072,-.031)
    f.bar(.034,.929,.147,.227,ink,.072,-.031)
    f.bar(.034,.929,2.314,2.362,ink,.072,-.031)
    for(const dir of signs){
      const face=dir>0?f:edge(l,[t,z0+1.028],[x,z0+.051])
      const a=dir>0?.034:f.w-.929,b=dir>0?.929:f.w-.034
      face.pane(a,b,.227,2.314,0xc7dbe2,.04,1,1,'portal')
      f.panel(.032,.915,1.191,1.243,ruby,dir*.085)
      f.bar(.788,.819,.885,1.918,metal,.047,dir<0?-.192:.151)
    }
    for(const h of [.95,1.874])f.bar(.802,.829,h,h+.042,metal,.338,-.169)
  }
  patch(door,-9.916,2.155,.712,'granite',.17)
  for(const [a,b,c] of [[16.291,20.416,blue],[20.457,22.456,ruby]]){
    e.bar(a,b,.089,3.343,c,.321)
    e.pane(a+.163,b-.163,.827,2.279,0xc0c8d8,.368)
  }
  e.sign(20.477,22.361,2.582,3.028,'天猫校园','TMALL CAMPUS',{fg:'#fff8e9',bg:'#b61f4e'},.396)
  e.sign(17.976,20.386,2.581,3.017,'校园生活','',{fg:'#fbf2eb',bg:'#494880'},.397)
  e.sign(20.639,22.301,1.063,2.175,'新鲜市集','',{bg:'#d53c66',fg:'#ffefcc'},.409)
  // A low mobile stand with a red striped skirt, two tiered stacks and
  // a blue and red valance. Additional seats face the planter.
  e.bar(25.704,27.354,.132,.968,ivory,.844,.358)
  e.bar(25.691,27.368,.975,1.031,ivory,.926,.319)
  for(let j=0;j<12;j++)e.panel(25.713+j*.136,25.776+j*.136,.167,.987,0xb42744,1.217)
  for(const a of [25.731,27.319]){
    e.bar(a-.026,a+.024,.126,2.184,0xbf865a,.067,1.165)
    for(const y of [1.645,1.759,1.865])pebble(l,a,z0+1.126,y,.067,.085,.081,0xa32227)
  }
  e.bar(25.66,27.397,2.119,2.222,0xc94457,.993,.285)
  e.sign(25.647,27.401,1.959,2.182,'天猫校园','',{fg:'#fff1e1',bg:'#4371ad'},1.292)
  for(let j=0;j<5;j++){
    e.bar(25.819,26.613,1.049+.154*j,1.193+.154*j,j%2?ivory:0x304780,.441,.523)
    e.bar(26.738,27.168,1.047+.067*j,1.112+.067*j,0xd6c8b9,.357,.694)
  }
  for(let i=0;i<4;i++){
    const u=22.991-i*.537
    post(u,z0+.485,.484,.427,.491,.554,0x9aa4ad)
    post(u,z0+.274,.498,.034,.506,.889,0xafb5b9)
    for(const m of signs)post(u+m*.172,z0+.46,.043,.068,.093,.52,frame)
  }
  const bins=[19.51,20.063,20.762]
  for(const [i,x] of bins.entries()){
    post(x,-6.239,.482,.487,.129,.841,i===2?0x22835b:ink)
    post(x,-6.231,.508,.492,.828,.933,0x525457)
    post(x,-6.291,.382,.31,.92,.945,ink)
  }
  for(const x of [20.027,21.272]){
    post(x,-9.123,.167,.167,.137,.279,0xa37654)
    for(let j=0;j<6;j++)pebble(l,x+.119*Math.sin(j*2.1),-9.102+.116*Math.cos(j*2.1),
      .377+.055*j,.097,.118,.168,j%2?0x5a7f39:0x3c6646)
  }
}

function vending(l){
  const {post,patch}=l
  // Prize cases below the stair, lockers and a wheeled display just
  // outside the doors. Use flat highlights instead of extra glass passes.
  const f=edge(l,[0,z0],[16.047,z0])
  for(let i=0;i<4;i++){
    const x=11.927+i*.957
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
  const stop=edge(l,[30.547,-10.116],[30.547,-6.874])
  stop.bar(.03,stop.w,.028,3.082,milk,.169,-.01)
  stop.door(1.547,1.847,2.266,.175,2,.331,false)
  stop.sign(.879,2.209,2.513,2.717,'出口   EXIT','',{fg:'#ffffff',bg:'#449963'},.35)
  // Slot drains and contact strips at the ends of the arcade.
  patch(22.507,-5.364,12.887,.278,'granite',.164)
  for(let j=0;j<57;j++)post(16.311+j*.223,-5.36,.073,.036,.166,.179,frame)
  const stall=edge(l,[27.483,-9.033],[28.252,-9.033])
  stall.bar(.037,.716,.16,1.428,0xefcb59,.039)
  stall.sign(.067,.674,.841,1.334,'当季鲜果','FRESH',{fg:'#4a7351',bg:'#f7df8b'},.073)
  for(let i=0;i<3;i++){
    const x=27.607+i*.211
    post(x,-8.854,.21,.35,.162,.754,0xca9756)
    for(let j=0;j<4;j++)pebble(l,x+(j%2-.5)*.096,-8.835+.103*Math.cos(j*2),.762+.083*Math.floor(j/2),
      .067,.058,.07,[0xebc547,0x85a336,0xe28244][i],0,0,5)
  }
  const poster=edge(l,[22.397,-10.115],[22.874,-10.115])
  poster.bar(0,.481,1.316,2.169,0xf4edd7,.272)
  poster.sign(.008,.473,1.566,1.987,'书院','COLLEGE',{fg:'#72497a',bg:'#f4ebd6'},.286)
  post(22.791,-8.296,.146,.111,2.835,3.049,ivory)
  pebble(l,22.793,-8.298,2.801,.083,.086,.074,ink)
}

function arcade(l){
  const {k,post,patch}=l
  // Soffit continues behind the last two flights of the central stair.
  post(22.997,-7.991,17.731,4.692,3.045,4.722,0xe9e6df,stone,0,true)
  patch(22.997,-7.994,17.684,4.645,'granite',4.756)
  patch(19.033,-7.972,25.791,4.356,'slate',.141)
  for(const u of [15.119,19.421,30.694])volume(l,u,-6.134,.892,1.085,.09,3.156,'basalt')
  for(let i=0;i<13;i++){
    const u=15.589+i*1.26
    for(const v of [-7.913,-9.513])l.diffuser(u,v,3.029,.132,.123,3.887,2.941,.279)
    post(u,-8.069,.016,4.422,3.017,3.084,metal)
  }
  const e=edge(l,[14.609,-5.677],[31.89,-5.677])
  e.bar(.003,e.w-.003,3.497,5.987,ink,.133,-.071)
  e.panel(.029,e.w-.029,3.529,5.98,'basalt',.093)
  e.bar(.02,e.w-.02,3.062,3.511,ivory,.229,-.11)
  const graphic=k.art.illustration('North court · shop frieze',1024,128,(c,w,h)=>{
    const g=c.createLinearGradient(0,h,w,0)
    g.addColorStop(0,'#3a4374');g.addColorStop(.54,'#8cb6d8');g.addColorStop(1,'#d1b3ca')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.lineWidth=3
    for(let j=0;j<17;j++){
      c.strokeStyle=j%2?'#ffffff70':'#5056aa99'
      const x=51*j,y=85-17*Math.cos(j*5)
      c.strokeRect(x+17,y,41,h-y+5)
      c.beginPath();c.moveTo(x+3,y+4);c.lineTo(x+37,y-18);c.lineTo(x+82,y+4);c.stroke()
    }
    c.fillStyle='#b0a2db';c.fillRect(0,54,w,13)
  })
  graphic([[.074,3.603],[17.22,3.603],[17.22,5.843],[.074,5.843]].map(([u,h])=>e.l.q(u,.154,h)))
  // Q Hair wraps the inner corner. Its narrow white fascia is visible
  // through the gap between two dark piers from the supermarket stand.
  const shop=edge(l,[31.876,-5.653],[31.876,5.416])
  shop.bar(.023,shop.w-.028,2.469,3.061,ivory,2.129,-.013,milk,true)
  shop.bar(0,.612,.086,2.961,stone,.732,1.369)
  shop.bar(shop.w-.638,shop.w,.089,2.986,stone,.74,1.377)
  shop.panel(.012,.618,.108,2.977,'basalt',2.118)
  shop.panel(shop.w-.64,shop.w,.106,2.975,'basalt',2.125)
  shop.door(5.196,3.371,2.039,.173,4,.336,false)
  shop.sign(.693,3.237,2.57,2.888,'Q 发屋','',{fg:'#363177',bg:'#f7f7f9'},2.188)
  shop.sign(3.651,6.239,2.577,2.893,'QC HOUSE','',{fg:'#393c7d',bg:'#ffffff'},2.189)
  shop.sign(6.784,10.182,2.57,2.887,'Q 发屋','',{fg:'#343573',bg:'#fafcfa'},2.187)
  shop.panel(.039,shop.w-.03,3.211,3.659,'granite',2.194)
  shop.panel(.039,shop.w-.03,3.654,5.926,'granite',2.182)
  shop.bar(0,shop.w,3.076,3.123,0xb2c7c9,1.131,1.726)
  for(let i=0;i<9;i++)shop.bar(1.021+i*1.16,1.093+i*1.16,2.994,3.154,0xc9ced1,.781,2.114)
  const laundry=edge(l,[13.873,26.616],[13.873,33.916])
  laundry.bar(.09,7.207,3.047,3.608,milk,2.806,-.027,ivory,true)
  laundry.door(3.592,3.899,2.36,.163,4,.514,false)
  laundry.sign(1.23,5.999,2.733,3.039,'美家洁洗衣','MEI JIA JIE LAUNDRY',{fg:'#346482',bg:'#e7ebe2'},.628)
  for(let i=0;i<8;i++)laundry.bar(.378+i*.795,.429+i*.795,3.625,3.717,0xeff5ff,2.754)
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
