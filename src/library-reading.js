// Upper reading halls. The book wall is broken at the bridges rather
// than being an image across the gallery. The oak reading hall is two
// floors high with one side open to the upper balcony.
import {edge,milk,frame,metal} from './envelope.js'
import {pi,between,signs,arc} from './site.js'
import {column,beam} from './spatial.js'
import {levels,floor,inside,eastArc,arcBand} from './library-plan.js'
import {entry,wall,lights,pot} from './sports-fixtures.js'
import {oak,honey,ivory,iron,shelf,stacks,readingTable,lounge,teaTable,screen,pad} from './library-fixtures.js'
import {chair} from './hall-furniture.js'

export function arrayLights(s,high,x,z,n,m,dx,dz,style=0,omit=()=>false){
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const X=x+dx*i,Z=z+dz*j
    if(omit(X,Z))continue
    const w=style===2?.818:style===1?.22:1.774,d=style===2?.668:style===1?.2:.183
    s.k.span?.(s,'recess',X,Z,w+.13,d+.131,0,high)
    s.post(X,Z,w+.13,d+.131,high-.151,high-.042,style===2?0xafab9f:0xede7da,milk,0,true)
    s.diffuser(X,Z,high-.159,w,d,Math.max(dx,dz)*1.11,high+.469,style===2?1.49:1.29)
  }
}
function bookHall(s,i,H){
  const rows=Math.floor((H-.447)/.311)
  const shelfLine=(a,b)=>shelf(s,a,b,rows,.406)
  const P=arcBand(-8.913,6)
  shelfLine([415.3,-52.959],[425.391,-52.959])
  shelfLine([427.982,-52.959],P[0])
  for(let j=1;j<P.length;j++)shelfLine(P[j-1],P[j])
  const front=edge(s,[425.355,-52.959],[428.082,-52.959])
  if(H>3.228){
    front.bar(-.044,2.77,2.616,H-.053,oak,.435,-.217,oak,true)
    front.bar(-.042,2.77,2.588,2.726,honey,.54,-.273)
    if(H>3.798)shelf(inside(s,0,0,2.651),[425.36,-52.959],[428.1,-52.959],3,.491)
  }
  for(const u of [.088,2.657])front.bar(u-.072,u+.072,0,2.64,oak,.521,-.243)
  const wall=edge(s,[415.409,-62.664],[424.543,-62.664])
  if(i===5)shelfLine([415.41,-62.614],[424.581,-62.614])
  else{
    wall.bar(.014,wall.w-.032,.008,.612,0x96623d,.411,-.19)
    for(let j=0;j<4;j++)pad(s,416.051+2.41*j,-62.534,.612,j%2?0x497684:0x9b4143)
  }
  const x=429.756
  if(i===3||i===4){
    const f=edge(s,[x,-62.602],[434.608,-62.602])
    f.bar(0,f.w,0,.91,oak,.42,-.279)
    for(let j=0;j<3;j++)pad(s,x+.691+1.556*j,-62.566,.91)
  }
  for(const [X,Z] of [[415.091,-66.874],[432.087,-65.265],[441.886,-52.383]]){
    column(s,X,Z,.443,.002,H,milk,13)
  }
  s.diffuser(425.643,-56.243,H-.258,0,0,8.55,H+1.949,1.76)
  s.diffuser(431.052,-56.584,H-.246,0,0,7.917,H+1.899,1.69)
  s.diffuser(420.372,-57.288,H-.236,0,0,7.287,H+1.829,1.51)
}

function donated(s){
  // The long faceted reading-room window is at the head of the west
  // wing. Keep the clear cross-aisle between the tables and the books.
  const D=floor(s,3),g=inside(D,415.602,-92.753,0,.0762)
  const H=levels[5]-levels[3]-.376
  g.patch(-.569,-.861,20.913,18.727,'oakDeck',.019,0xfff9df)
  shelf(D,[427.145,-102.236],[424.869,-83.16],27,.506,'',true)
  const banner=edge(D,[427.151,-102.236],[424.866,-83.16])
  banner.bar(3.338,15.938,2.293,3.439,0xb38a43,.19,.339)
  banner.sign(3.411,15.852,2.362,3.371,'香港中文大學圖書館贈書','Gift Books from the Chinese University of Hong Kong Library',
    {fg:'#f3dca6',bg:'#592965',font:'600'},.548)
  for(const x of [-5.757,.177,5.633]){
    for(const z of [-6.729,-2.506,1.814,5.79])readingTable(g,x,z,3)
  }
  for(const z of [-5.847,.882,6.35])pot(g,-9.537,z,1.332)
  arrayLights(g,H,-6.125,-8.144,4,5,4.176,3.815,2)
  arrayLights(g,H,-4.936,-6.113,3,4,4.176,3.817,1)
  for(const z of [-100.628,-88.26]){
    shelf(D,[402.913,z],[402.913,z+6.77],8)
    readingTable(D,405.367,z+3.267,4,pi/2)
  }
  // Inner ledge of the double-height room. Recessed uplights.
  const upper=floor(s,4)
  for(let j=0;j<5;j++){
    const x=409.36+j*3.413,z=-84.027+j*.224
    D.post(x,z-.116,.428,.201,4.21,4.391,ivory)
    D.diffuser(x,z-.311,4.375,.341,.19,2.74,2.644,.512)
  }
  for(const z of [-99.148,-91.928,-85.533])readingTable(upper,403.734,z,3,pi/2)
  shelf(upper,[400.367,-96.812],[400.367,-82.021],8)
  s.k.passage('Library · gift books',D.q(414.609,-80.371),D.q(414.609,-82.556),D.q(413.319,-84.587),g.q(-2.721,6.233),g.q(-2.721,-8.614))
}

function corner(s,i,H){
  // North-east fork, between the service core and the reading window.
  const f=floor(s,i)
  if(i===5){
    const g=inside(f,451.399,-71.453,0,-.728)
    for(const x of [-6.95,-.85,5.35])for(const z of [-2.225,3.417]){
      readingTable(g,x,z,3,0,'media')
      column(g,x,z,.037,1.199,2.548,metal,7)
      g.base(arc(x,z,1.492,1.016,0,2*pi,16),2.513,2.629,honey,ivory,true)
      g.diffuser(x,z,2.476,1.379,.841,2.76,2.592,.852)
    }
    arrayLights(g,H,-7.743,-3.863,5,4,3.929,3.034)
    shelf(g,[-4.321,7.38],[4.289,7.38],4)
    for(const t of [-32.11,-26.789,-21.468])teaTable(g,16.418,t+28.067,t)
    return
  }
  const g=inside(f,462.813,-80.465,0,-.726)
  if(i===3){
    for(const x of [-.417,4.399,9.454])for(const z of [-6.429,-2.027,2.34,6.77])
      readingTable(g,x,z,3)
    stacks(f,445.241,-65.86,5.282,8,2.447,-.741,'NOPQRSTU')
    arrayLights(g,H,-.616,-6.983,4,5,3.518,3.387)
  }else{
    // The band at the window is visible from both upper levels.
    for(const x of [1.626,7.621,12.389])for(const z of [-5.56,-.313,5.573])readingTable(g,x,z,3)
    for(const z of [-7.49,7.364])pot(g,10.993,z,1.42)
    arrayLights(g,levels[6]-levels[4]-.305,3.904,-6.27,3,4,3.056,4.07,2)
    const D=inside(f,445.994,-65.497,0,-.723)
    for(const x of [0,5.718,11.615,17.33]){
      for(const z of [-2.176,2.186]){
        readingTable(D,x,z,3,0,'media')
        column(D,x,z,.035,1.178,2.697,metal,7)
        D.base(arc(x,z,1.413,1.171,0,2*pi,16),2.656,2.77,honey,ivory,true)
        D.diffuser(x,z,2.623,1.391,.763,2.974,2.413,.871)
      }
    }
    arrayLights(D,H,-1.765,-4.703,5,3,4.485,4.37)
  }
}
function upperWing(s,l,i,panes){
  const g=floor(s,i),f=floor(l,i),H=levels[i+1]-levels[i]-(i===5?.309:.377)
  bookHall(g,i,H)
  corner(s,i,H)
  for(const [x,z] of [[403.914,-72.731],[415.088,-77.964],[461.193,-78.859],[454.042,-72.478],[449.383,-49.245]]){
    if(i===5&&z<-75.8&&x>450)continue
    column(g,x,z,.379,-.013,H,0xe2dfd4,12)
  }
  if(i===3){
    stacks(g,402.484,-69.662,4.51,9,2.888,0,'HIJKLMNOP')
    for(const z of [-80.513,-75.917])for(const x of [405.412,411.537,417.695,423.48])readingTable(g,x,z,4)
    for(let j=0;j<5;j++)shelf(g,[402.64+4.814*j,-50.733],[402.64+4.814*j,-46.237],7,.67,'HGFED'[j])
    for(let j=0;j<4;j++){
      const a=.17+j*.181,x=425.117+24.412*Math.sin(a),z=-69.301+18.185*Math.cos(a)
      const offset=j===2?2.94:j?1.824:0
      shelf(g,[x-offset*Math.sin(a),z+offset*Math.cos(a)],[x-5.421*Math.sin(a),z+5.421*Math.cos(a)],7,.67,'DCBA'[j])
    }
  }else if(i===4){
    for(const z of [-79.775,-74.963,-70.151]){
      for(const x of [404.492,410.674,416.713,422.83])readingTable(g,x,z,4)
    }
    shelf(g,[406.725,-66.232],[412.974,-66.232],9)
    shelf(g,[415.927,-66.319],[423.937,-66.319],9)
    const e=edge(g,[408.118,-52.113],[424.467,-52.113])
    lights(g,panes,[408.118,-52.113],[415.788,-52.113],6,0,H-.133)
    lights(g,panes,[418.147,-52.113],[424.467,-52.113],5,0,H-.133)
    e.sign(7.725,10.125,2.722,3.044,'特藏阅览室','RARE BOOK COLLECTION',{fg:'#ffeed3',bg:'#563242'},.157)
    for(const x of [408.984,415.07,421.156])readingTable(g,x,-47.687,4)
  }else{
    // Research floor. The plan groups workstations in islands around
    // monitors. Exclude the opening over the lower reading room.
    const zone=inside(g,411.047,-75.041)
    for(const z of [0,5.317,10.475])for(const x of [-7.374,-1.318,4.87,10.97]){
      readingTable(zone,x,z,3,0,'media')
    }
    for(const j of [0,1,2]){
      shelf(g,[406.925,-98.861+j*5.217],[423.811,-98.861+j*5.217],7)
      readingTable(g,414.206,-96.59+j*5.217,8)
    }
    for(const x of [403.087,413.116,422.581])readingTable(g,x,-47.676,6,0,'media')
    arrayLights(g,H,402.142,-99.79,6,4,4.03,4.463)
  }
  for(let j=0;j<3;j++)for(const t of [0,1]){
    if(i===3&&j===0)continue
    const x=10.057+j*6.537,z=-6.428-4.174*t
    readingTable(f,x,z,4,0,i===5?'media':'oak')
  }
  for(const z of [-21.616,-16.311]){
    readingTable(f,22.047,z,4)
    readingTable(f,28.338,z,4)
  }
  const t=inside(f,10.021,-13.939)
  arrayLights(t,H,.144,0,5,3,4.506,4.712,0,(x,z)=>i===5&&x<6&&z<3)
  arrayLights(g,H,400.747,-80.176,8,4,4.202,i===5?3.89:4.434,(i===4?1:0),(x,z)=>x>425.66&&z<-74)
  arrayLights(g,H,399.842,-61.913,2,4,4.833,4.897)
  arrayLights(g,H,409.612,-50.388,6,2,4.311,4.174)
  arrayLights(g,H,440.185,-65.242,5,4,4.461,4.528,0,(x,z)=>i===5?x<453&&z>-63||x<442:x<442&&z<-53&&z>-60)
  if(i===3)arrayLights(g,H,438.521,-69.659,5,1,4.259,4.458,2)
  // Public route from the bridge to the north and east wings.
  s.k.passage('Library · upper aisle '+(i+1),g.q(427.858,-61.982),g.q(428.072,-64.093),g.q(428.057,-67.497))
  s.k.flush('University Library · reading floor '+(i+1))
}
export function libraryReading(s,l,panes){
  for(let i=3;i<6;i++)upperWing(s,l,i,panes)
  donated(s)
  s.k.flush('University Library · gift collection and oak study hall')
}
