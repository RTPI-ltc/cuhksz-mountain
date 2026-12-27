// Upper reading halls. The book wall is broken at the bridges rather
// than being an image across the gallery. The oak reading hall is two
// floors high with one side open to the upper balcony.
import {computerHall} from './library-media.js'
import {openStacks} from './library-stacks.js'
import {graduateStudy} from './library-study.js'
import {bridgeStacks} from './library-bridge.js'
import {giftRoom} from './library-gift.js'
import {edge,milk,metal} from './envelope.js'
import {pi,arc} from './site.js'
import {column} from './spatial.js'
import {levels,floor,inside,eastArc} from './library-plan.js'
import {wall,lights,pot} from './sports-fixtures.js'
import {oak,honey,ivory,shelf,stacks,readingTable,teaTable,pad} from './library-fixtures.js'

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
  bridgeStacks(s,i,H)
  const backs=i===5?[[415.419,417.723],[421.17,424.824]]:i===3?[[415.409,424.545]]:[]
  for(const [a,b] of backs){
    if(i===5)shelfLine([a,-62.501],[b,-62.501])
    else{
      const wall=edge(s,[a,-62.664],[b,-62.664])
      wall.bar(.014,wall.w-.032,.008,.612,0x96623d,.411,-.19)
      const n=Math.floor(wall.w/2)
      for(let j=0;j<n;j++)pad(s,a+wall.w*(j+.5)/n,-62.534,.612,j%2?0x497684:0x9b4143)
    }
  }
  for(const [X,Z] of [[415.091,-66.874],[432.087,-65.265],[441.886,-52.383]]){
    if(i>3&&X===432.087||i===4&&X===415.091)continue
    column(s,X,Z,.443,.002,H,milk,13)
  }
  s.diffuser(425.643,-56.243,H-.258,0,0,8.55,H+1.949,1.76)
  s.diffuser(431.052,-56.584,H-.246,0,0,7.917,H+1.899,1.69)
  s.diffuser(420.372,-57.288,H-.236,0,0,7.287,H+1.829,1.51)
}

function corner(s,i,H,panes){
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
  if(i===3)openStacks(g,panes)
  else{
    // The band at the window is visible from both upper levels.
    for(const x of [1.626,7.621,12.389])for(const z of [-5.56,-.313,5.573])readingTable(g,x,z,3)
    for(const z of [-7.49,7.364])pot(g,10.993,z,1.42)
    arrayLights(g,levels[6]-levels[4]-.305,3.904,-6.27,3,4,3.056,4.07,2)
    computerHall(g,panes)
  }
}
function upperWing(s,l,i,panes){
  const g=floor(s,i),f=floor(l,i),H=levels[i+1]-levels[i]-(i===5?.309:.377)
  bookHall(g,i,H)
  corner(s,i,H,panes)
  for(const [x,z] of [[403.914,-72.731],[415.088,-77.964],[461.193,-78.859],[454.042,-72.478],[449.383,-49.245]]){
    if(i===3&&z< -70&&x>450||i===5&&z<-75.8&&x>450||i===4&&(x===415.088||x===454.042))continue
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
    graduateStudy(g,panes)
    const e=edge(g,[408.118,-50.774],[424.467,-50.774])
    lights(g,panes,[408.118,-50.774],[415.788,-50.774],6,0,H-.133)
    lights(g,panes,[418.147,-50.774],[424.467,-50.774],5,0,H-.133)
    e.sign(7.725,10.125,2.722,3.044,'特藏阅览室','RARE BOOK COLLECTION',{fg:'#ffeed3',bg:'#563242'},.157)
    for(const x of [408.984,415.07,421.156])readingTable(g,x,-47.687,4)
  }else{
    // Research floor. The plan groups workstations in islands around
    // monitors. Exclude the opening over the lower reading room.
    const zone=inside(g,411.047,-75.041)
    for(const z of [0,4.949,9.591])for(const x of [-7.374,-1.318,4.87,10.97]){
      readingTable(zone,x,z>9&&x===4.87?10.436:z,3,0,'media')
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
    if(i===5||z===-16.311)readingTable(f,28.338,z,4)
  }
  const t=inside(f,10.021,-13.939)
  arrayLights(t,H,.144,0,5,3,4.506,4.712,0,(x,z)=>i===5&&x<6&&z<3)
  if(i!==4)arrayLights(g,H,400.747,-80.176,8,4,4.202,i===5?3.89:4.434,(i===4?1:0),(x,z)=>x>425.66&&z<-74)
  arrayLights(g,H,399.842,-61.913,2,4,4.833,4.897)
  arrayLights(g,H,409.612,-50.388,6,2,4.311,4.174)
  arrayLights(g,H,440.185,-65.242,5,4,4.461,4.528,0,(x,z)=>i===5?x<453&&z>-63||x<442:x<442&&z<-53&&z>-60)
  if(i===3)arrayLights(g,H,438.521,-69.659,5,1,4.259,4.458,2)
  // Public route from the bridge to the north and east wings.
  if(i===5)s.k.passage('Library · 6F east gallery',g.q(...eastArc(1.05,-1.377)),g.q(442.277,-56.347),
    g.q(442.434,-61.626),g.q(438.992,-63.891))
  else s.k.passage('Library · upper aisle '+(i+1),g.q(427.258,-62.994),g.q(427.511,-64.093),g.q(428.057,-67.497))
  s.k.flush('University Library · reading floor '+(i+1))
}
export function libraryReading(s,l,panes){
  for(let i=3;i<6;i++)upperWing(s,l,i,panes)
  giftRoom(s,panes)
  s.k.flush('University Library · gift collection and oak study hall')
}
