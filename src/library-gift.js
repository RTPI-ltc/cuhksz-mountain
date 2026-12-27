// Fourth floor. The window, the slope of the stacks, and the two
// balcony edges are registered to the four views of panorama 25181868.
import {pi,signs} from './site.js'
import {oakDesk} from './library-seats.js'
import {edge,milk,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {levels,floor,giftFrame,inside} from './library-plan.js'
import {shelf,readingTable} from './library-fixtures.js'
import {lights,pot} from './sports-fixtures.js'

const wood=0xa4693a,edgeTone=0x88502d,gold=0xd4a764,white=0xfaf7ee
const slope=v=>7.588-.129*v
const back=-9.042,end=11.684

// Spines are authored, not a photograph. Vary the packing, hue, labels
// and book angle per compartment. The shelf fronts have physical depth.
function collection(c,w,h){
  let seed=81868
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const colours=['#ddc095','#e9e4cb','#c7c5b9','#eaeadf','#eee9de','#4f6982','#253e60',
    '#914036','#65373a','#915031','#6a3532','#c7935a','#1c3047','#724339','#4a595d','#364c36']
  const unit=w/30,step=h/27
  c.fillStyle='#38231d';c.fillRect(0,0,w,h)
  for(let r=0;r<27;r++)for(let j=0;j<30;j++){
    const b=h-r*step-1.4,x=j*unit+1.63
    const volume=rand(),tilt=r>9&&j>5&&j<16&&volume<.27
    let hue=0,height=0,spine=0
    c.save()
    c.beginPath();c.rect(x,b-step+1,unit-2,step);c.clip()
    if(tilt){c.translate(x,b);c.transform(1,0,-.62,1,-19,0);c.translate(-x,-b)}
    for(let u=x;u<x+unit-.9;){
      if(u===x||rand()<.268){
        hue=colours[Math.floor(rand()*(volume<.37?6:colours.length))]
        height=step*(.54+.362*rand())
        spine=2.17+rand()*3.79
      }
      c.fillStyle=hue;c.fillRect(u,b-height,spine-.1,height)
      c.fillStyle='#23190c7a';c.fillRect(u+spine-.86,b-height,.86,height)
      c.fillStyle='#ffffff55';c.fillRect(u,b-height,.65,height)
      c.fillStyle=volume<.37?'#414342':'#f1d8a3'
      for(let i=0;i<3;i++)c.fillRect(u+.58,b-height+1.71+i*1.41,spine-1.27,.61)
      c.fillStyle='#f3e5c8';c.fillRect(u+.16,b-5.4,spine-.88,3.04)
      u+=spine+.33
      if(rand()<.079)u+=rand()*3.041
    }
    c.restore()
    c.fillStyle='#b17643';c.fillRect(x-1.9,b+1,unit,1)
    c.fillStyle='#1e1612a6';c.fillRect(x,b-step+2,unit-2,1.25)
  }
}
function plaque(c,w,h){
  c.fillStyle='#54285f';c.fillRect(0,0,w,h)
  c.lineWidth=2;c.strokeStyle='#c59555';c.strokeRect(1,1,w-2,h-2)
  c.textAlign='center';c.fillStyle='#f4d687';c.textBaseline='middle'
  const title='香港中文大學圖書館贈書'
  c.font='600 57px "Songti SC",STSong,serif'
  Array.from(title).forEach((v,i)=>c.fillText(v,439+i*92,48))
  c.font='34px Georgia,serif'
  c.fillText('Gift Books from the Chinese University of Hong Kong Library',947,111,1073)
  // Small, original book-and-laurel device in place of the crest.
  c.save();c.translate(234,79);c.strokeStyle='#f6d893';c.lineWidth=4.6
  for(const side of signs){
    c.save();c.scale(side,1)
    c.beginPath();c.moveTo(0,15);c.lineTo(0,-22);c.quadraticCurveTo(13,-36,31,-32)
    c.lineTo(31,4);c.quadraticCurveTo(9,5,0,15);c.stroke()
    for(let j=0;j<3;j++){
      c.beginPath();c.moveTo(7,-17+7*j);c.lineTo(24,-23+7*j);c.stroke()
    }
    c.beginPath();c.moveTo(0,40);c.quadraticCurveTo(50,28,46,-30);c.stroke()
    for(let j=0;j<7;j++){
      const t=j*.207
      c.beginPath();c.ellipse(54*Math.cos(t),-23+57*Math.sin(t),8,4,-1.3+t,0,Math.PI*2);c.fill()
    }
    c.restore()
  }
  c.restore()
}

function giftWall(g){
  const {q,k}=g,a=-8.155,b=11.685,w=b-a,H=8.742
  const z=i=>a+i*w/30
  const crown=v=>slope(v)-.097
  const x=10.074
  k.span?.(g,'case',x+.207,(a+b)/2,.453,w)
  g.post(x+.23,(a+b)/2,.452,w,.014,H+.05,edgeTone)
  g.post(x-.041,(a+b)/2,.142,w,.011,.109,edgeTone,gold)
  const draw=k.art.illustration('Library · donation spines',2048,896,collection)
  // Recess each panel into its bay. The vertical boards stand proud
  // of the printed book spines and do not cover them.
  for(let j=0;j<30;j++){
    const v=z(j)+.018,V=z(j+1)-.018,u=x-.018-.014*Math.abs(Math.sin(4.53*j))
    const uv=(r,h)=>[(r-a)/w,(h-.106)/H]
    draw([q(u,v,.106),q(u,V,.106),q(u,V,crown(V)),q(u,v,crown(v))],
      0xffffff,[uv(v,.106),uv(V,.106),uv(V,crown(V)),uv(v,crown(v))])
  }
  for(let j=0;j<=30;j++){
    const v=z(j)
    g.post(x-.061,v,.152,.036,.098,crown(v),j%4?wood:0x935e38)
  }
  for(let j=1;j<=26;j++){
    const h=.106+j*H/27,last=Math.min(b,(7.49-h)/.129)
    if(last>a)g.post(x-.055,(last+a)/2,.113,last-a,h-.017,h+.017,0xc38954,gold)
  }
  beam(k,q(x-.074,a,crown(a)),q(x-.074,b,crown(b)),.174,.081,wood)
  for(let i=0;i<10;i++){
    const v=z(3*i+1.5)
    g.diffuser(x-.28,v,crown(v)-.053,0,0,2.21,1.941,.757)
  }
  // The sign sits below the centre of the wall. Letter spacing on the
  // upper line follows the book bays in the reference.
  const l=-4.218,r=6.231
  g.post(9.836,(l+r)/2,.241,r-l+.076,2.264,3.304,edgeTone,gold)
  const board=k.art.illustration('Library · gift books plaque',1600,152,plaque)
  board([q(9.704,l,2.288),q(9.704,r,2.288),q(9.704,r,3.28),q(9.704,l,3.28)])
  const left=edge(g,[10.298,back],[10.298,a])
  left.bar(0,left.w,0,8.798,0xe1d8c7,.407,-.153)
}

function ceiling(g){
  const {q,k}=g,x=-4.281,X=10.445
  const L=(u,v,d=0)=>q(u,v,slope(v)+d)
  k.quad(L(x,back),L(x,end),L(X,end),L(X,back),0xf3f2eb)
  for(const u of [x,X]){
    k.quad(L(u,back),L(u,end),q(u,end,8.824),q(u,back,8.824),0xe5e2d6)
  }
  k.quad(L(x,end),L(X,end),q(X,end,8.827),q(x,end,8.827),milk)
  for(let j=0;j<6;j++)for(let v=-7.249;v<11;v+=2.412){
    const x=-3.19+2.287*j
    const plate=(u,v,w,d,t,c)=>k.quad(L(u-w,v-d,t),L(u+w,v-d,t),L(u+w,v+d,t),L(u-w,v+d,t),c)
    plate(x,v,.362,.226,-.014,0x9d988b)
    plate(x,v,.341,.208,-.023,0xfffbeb)
    g.diffuser(x,v,slope(v)-.068,.62,.372,3.74,6.81,1.021)
    if(j%2){
      plate(x,v+.733,.111,.118,-.017,0xd7d0c3)
      plate(x,v+.733,.069,.07,-.021,0x776b5e)
    }
  }
  for(let j=1;j<10;j++){
    const v=-7.58+j*1.918
    g.post(-4.03,v,.139,.139,slope(v)-.046,slope(v)+.019,0xb9aba1,milk,0,true)
  }
}

export function giftRoom(s,panes){
  const d=floor(s,3),g=giftFrame(d),upper=floor(s,4)
  g.patch(-.844,1.588,21.75,20.752,'blondeOak',.018,0xffeed2)
  giftWall(g)
  ceiling(g)
  gallery(g,panes)
  study(g)
  for(const z of [-99.148,-91.928,-85.533])readingTable(upper,403.734,z,3,pi/2)
  shelf(upper,[400.367,-96.812],[400.367,-82.021],8)
  s.k.passage('Library · gift books',d.q(414.609,-80.371),g.q(0,12.94),g.q(0,9),g.q(0,0),g.q(0,-7.36))
  s.k.passage('Library · gift cross-aisle',g.q(-8.67,0),g.q(0,0),g.q(9.16,0))
}

function gallery(g,panes){
  const H=levels[4]-levels[3]
  g.post(3.027,11.759,14.698,.18,2.692,H,white,white,0,true)
  g.post(-4.371,1.507,.182,20.336,2.692,H,white,white,0,true)
  for(const [u,v] of [[3.379,11.87],[-4.547,11.902],[-4.452,3.986]]){
    column(g,u,v,.381,.009,8.788,0xd8d6cd,16)
  }
  g.post(4.768,-7.35,.82,.59,.014,8.492,0xd8d7cc)
  g.post(4.768,-7.018,.174,.09,1.923,2.035,milk)
  for(const [x,X] of [[-4.14,-1.26],[1.26,3.021],[3.481,8.132]]){
    lights(g,panes,[x,11.926],[X,11.926],Math.round((X-x)/1.893),.04,2.644,.041,metal,false)
    g.panel([x,11.902],[X,11.902],1.118,1.161,white)
  }
  // Continuous soffits meet the solid walls of the gallery, below the
  // 5F handrail. The turn into the glazed passage stays clear.
  g.post(-7.835,1.366,7.132,20.692,2.632,2.717,0xd1c1ac,white,0,true)
  g.post(3.018,11.817,14.713,.428,2.625,2.731,0xc6a67f,milk,0,true)
  g.post(-4.242,1.366,.075,20.69,2.606,2.704,0xcba878)
  for(let j=0;j<11;j++){
    const v=back+.916+j*1.889
    for(const u of [-4.869,-7.92,-10.1]){
      g.post(u,v,.193,.185,2.607,2.636,white,white,0,true)
      g.diffuser(u,v,2.601,.136,.134,2.232,2.663,.764)
    }
    if(v>=-4 && v<=9)g.post(-7.83,v-.901,6.945,.018,2.622,2.635,0xbfac90)
  }
  // Hang small original landscapes where the public panorama shows
  // artworks. No reproduction or sampling of the exhibited pictures.
  const turn=inside(g,-4.239,0,0,pi/2)
  const right=inside(g,0,11.607)
  for(const [wall,x,i] of [[right,5.58,0],[right,-1.27,1],[turn,-2.29,2],[turn,6.88,3]])miniature(wall,x,i)
  for(const x of [-3.126,.534,3.842,7.448,9.478])sconce(right,x)
  for(const v of [-6.893,-3.821,-.489,2.805,5.174,8.667,10.956])sconce(turn,v)
  const bookcase=(a,b)=>shelf(g,[-10.982,a],[-10.982,b],9,.573)
  bookcase(-7.18,1.004)
  bookcase(2.414,6.517)
  bookcase(8.319,10.739)
  for(const [a,b] of [[-8.72,1.005],[2.381,6.587],[8.281,10.911]]){
    g.post(-11.46,(a+b)/2,.317,b-a,0,3.569,0xe3d9c2)
  }
  for(const [a,b,h] of [[1.004,2.414,2.521],[6.517,8.319,2.103]]){
    g.post(-10.984,(a+b)/2,.62,b-a,h,2.962,0xb48855,wood,0,true)
    for(const v of [a,b])g.post(-11.434,v,1.488,.11,0,2.642,wood)
  }
  g.post(-10.643,4.218,.151,1.924,1.102,2.502,0x533828)
  g.post(-10.551,4.218,.044,1.748,1.188,2.411,0x212127)
  g.post(-10.983,-7.892,.568,1.43,0,2.869,wood)
  for(let j=0;j<27;j++)g.post(-10.631,-7.887,.156,1.347,.093+j*.071,.135+j*.071,0x928a7f)
  for(const x of [-3.19,-1.89,-.687,.741,1.993,3.652,5.656,7.464,9.411])
    pot(g,x,-7.82,.877+.228*Math.cos(x*11.94))
}

function study(g){
  // The short ends face the window. A cross-aisle interrupts each
  // paired run, with an additional gap before the second desk.
  for(const x of [-8.384,-5.834,-3.218,-1.421,1.38,3.813,6.263,8.715]){
    for(const z of [-5.504,-3.813,-1.571,1.441,3.958,5.648,8.011,9.704]){
      if(x===-3.218 && (z===3.958||z===5.648))continue
      if(x===-1.421||x===-3.218){
        if(x===-1.421 && Math.abs(z)>3.74)continue
        if(x===-3.218 && Math.abs(z)<3)continue
      }
      oakDesk(g,x,z,1.652,pi/2,2,1.226)
    }
  }
  for(const x of [-6.58,3.696,7.506]){
    g.post(x,.094,.153,.154,.019,.023,0x4a4136)
    g.post(x,.094,.105,.102,.022,.025,0x1e2024)
    g.post(x,.094,.03,.041,.023,.027,0xd3ccc0)
  }
}

function sconce(g,u){
  g.post(u,-.105,.22,.24,3.204,3.253,0xb9a68f,white,0,true)
  g.post(u,-.117,.187,.205,3.251,3.267,0xfff6db)
  g.diffuser(u,-.131,3.281,.091,.151,1.26,1.142,.61)
}

function miniature(g,x,i){
  const paint=g.k.art.illustration('Library · landscape '+i,256,256,(c,w,h)=>{
    const tones=[['#8aadc4','#fed998','#4e673c','#25412b','#b7a843'],['#c1dbec','#fff7b7','#a56883','#545787','#db9184'],
      ['#87c7e7','#b8dbec','#3c8c7f','#15455a','#97c952'],['#ccc4ac','#ede5a4','#606f41','#374345','#8cbb69']][i]
    const sky=c.createLinearGradient(0,0,0,206)
    sky.addColorStop(0,tones[0]);sky.addColorStop(1,tones[1])
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    let r=1831+i
    const rand=()=>((r=Math.imul(1664525,r)+1013904223>>>0)/4294967296)
    c.fillStyle='#fff3ca';c.beginPath();c.arc(96+36*i,79,16+6*i,0,2*pi);c.fill()
    for(let k=0;k<4;k++){
      for(let n=0;n<3600;n++){
        const u=rand()*w,v=119+24*k+(rand()-.25)*97+21*Math.sin(i+k+u/56)-.002*(u-118)**2
        c.fillStyle=tones[rand()<.146?4:k%2+2];c.globalAlpha=rand()*.66+.29
        c.fillRect(u,v,rand()*8,rand()*5)
      }
    }
  })
  g.post(x,-.056,1.776,.105,2.731,4.53,0xd6ac68)
  g.post(x,-.111,1.709,.018,2.762,4.499,white)
  const p=(dx,h)=>g.q(x+dx,-.125,h)
  paint([p(.831,2.791),p(-.831,2.791),p(-.831,4.472),p(.831,4.472)])
}
