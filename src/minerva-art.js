// Daylight views of Minerva's illuminated line paintings, and the small
// bulb marquee shown on the college life-space page. The exact cinema bay
// is not documented in the older tour. It is set beneath a sheltered bay.
import {edge} from './envelope.js'
import {signs,pi} from './site.js'
import {pebble} from './residences.js'
import {randomStream} from './random.js'

const red=0xb63227,warm=0xffe1a1,rim=0xe79649,white=0xfff6d3
const ink=0x302934,black=0x25212b
// The ropes are white in the daytime tour. The college evening photos
// identify the line work: constellations, waves and the whale beside the
// arch. Draw a daylight version, keeping the denser light net underneath.
export function illuminatedBand(k,f,a,b,y,Y,depth,variant){
  const words=variant==='title',arc=variant==='arches'
  const paint=k.art.illustration('Minerva · '+variant+' light ropes',words?2464:1824,170,(c,w,h)=>{
    const rng=randomStream(35332+w)
    c.fillStyle='#393a44';c.fillRect(0,0,w,h)
    c.lineWidth=.72;c.strokeStyle='#737680'
    for(let i=-42;i<w;i+=6){
      c.beginPath();c.moveTo(i,0);c.lineTo(i+15,h);c.stroke()
    }
    for(let y=4;y<h;y+=9){
      c.beginPath();c.moveTo(0,y)
      for(let x=0;x<w;x+=11)c.lineTo(x,y+2.57*Math.sin(x*.05))
      c.stroke()
    }
    for(let i=0;i<4982;i++){
      const x=rng()*w,y=rng()*h,r=rng()*.85+.63
      c.fillStyle=['#a7afb5','#9baab4','#e9ecef','#919e9d','#cac5bb'][i%5]
      c.fillRect(x,y,r*1.57,r*1.44)
    }
    c.strokeStyle=words?'#9696a0':'#d4d2cb';c.lineWidth=1.52
    for(let i=0;i<10;i++){
      const x=-61+i*w/9,y=36+74*rng(),a=-.24-.44*rng()
      c.beginPath();c.ellipse(x+58,y,81+rng()*112,8+rng()*17,a,0,2*pi);c.stroke()
      for(let j=0;j<4;j++){
        const r=1.26+6*rng()
        c.beginPath();c.arc(x+12+rng()*164,r+rng()*(h-2*r),r,0,2*pi);c.stroke()
      }
      c.beginPath();c.arc(x+37,y-4,i%2?20:31,0,2*pi);c.stroke()
    }
    if(words){
      c.translate(w*.49,h*.52)
      c.font='italic 700 170px Arial,"Helvetica Neue",sans-serif'
      c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
      const title='MINERVA COLLEGE'
      c.scale(w*.923/c.measureText(title).width,1.069)
      c.strokeStyle='#252630';c.lineWidth=6.11;c.strokeText(title,0,8)
      c.strokeStyle='#f1f0e7';c.lineWidth=2.39;c.strokeText(title,0,8)
      c.lineWidth=.89;c.strokeStyle='#b7bcc9';c.strokeText(title,-3,4)
    }else if(arc){
      c.lineWidth=2.1
      for(let i=0;i<3;i++){
        c.beginPath();c.moveTo(-10,137+i*6)
        for(let j=0;j<28;j++)c.quadraticCurveTo(j*68+28,75-41*Math.sin(j*1.07),j*68+58,137+i*6)
        c.stroke()
      }
      for(let n=0;n<4;n++){
        const m=126+192*n
        c.beginPath();c.ellipse(m,126,93,102,0,pi,pi*2);c.stroke()
        for(let x=-75;x<82;x+=18){
          c.beginPath();c.moveTo(m+x,128);c.lineTo(m+x,126-Math.sqrt(8649-x*x));c.stroke()
        }
      }
      c.font='italic bold 113px Georgia';c.strokeStyle='#ffd4a2';c.lineWidth=2.37
      c.strokeText('Inclusiveness',913,117,783)
    }else{
      for(let n=0;n<4;n++){
        c.save();c.translate(-128+n*567,0);c.lineWidth=2
        for(let j=0;j<3;j++){
          c.beginPath();c.moveTo(-68,119+j*8)
          c.bezierCurveTo(121,169+j*5,242,89+j*4,266,64+j*4)
          c.bezierCurveTo(292,38+j*5,274,8,357,9+j*7)
          c.bezierCurveTo(418,20+j*7,501,73+j*6,549,45+j*8);c.stroke()
        }
        c.beginPath();c.moveTo(19,96);c.bezierCurveTo(109,-12,240,137,332,75)
        c.quadraticCurveTo(393,33,391,59);c.quadraticCurveTo(342,92,457,96)
        c.quadraticCurveTo(403,135,339,94);c.bezierCurveTo(305,101,204,163,19,96);c.stroke()
        c.beginPath();c.arc(82,84,4,0,2*pi);c.stroke();c.restore()
      }
    }
  })
  paint([[a,y],[b,y],[b,Y],[a,Y]].map(([x,h])=>f.l.q(x,depth,h)))
}

// The two small pink signs in 190f and 190l point in opposite directions.
// The freestanding curved arrow by the A passage is a later installation.
export function pinkDirection(e,center,left=true){
  const paint=e.l.k.art.illustration('Minerva · '+(left?'north':'south')+' lobby tab',640,344,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,542,221)
    grad.addColorStop(0,'#ffe1ee');grad.addColorStop(1,'#fd789e')
    c.save()
    if(!left){c.translate(w,0);c.scale(-1,1)}
    c.fillStyle=grad;c.lineWidth=9;c.strokeStyle='#fff1f7'
    c.beginPath();c.roundRect(188,16,437,277,54);c.fill();c.stroke()
    c.beginPath();c.moveTo(214,236);c.lineTo(134,236);c.lineTo(134,187)
    c.lineTo(7,259);c.lineTo(134,334);c.lineTo(134,293);c.lineTo(254,293);c.closePath();c.fill()
    c.restore()
    const x=left?404:236
    c.beginPath();c.roundRect(x-188,49,378,205,39)
    const paper=c.createLinearGradient(0,0,w,h)
    paper.addColorStop(0,'#ed99bd');paper.addColorStop(1,'#a9c5ed')
    c.fillStyle=paper;c.fill()
    c.textAlign='center';c.fillStyle='#fff';c.font='bold 84px "PingFang SC",sans-serif'
    c.fillText(left?'北区大堂':'南区大堂',x,166,349)
    c.font='bold 20px sans-serif';c.fillText(left?'LOBBY OF NORTH WING':'LOBBY OF SOUTH WING',x,205)
  })
  paint([[center-.587,1.762],[center+.587,1.762],[center+.587,2.393],[center-.587,2.393]].map(([x,y])=>e.l.q(x,.035,y)))
}

function bulb(s,x,z,h,r=.046){
  pebble(s,x,z,h,r,r*.825,r,warm,0,0,6)
  pebble(s,x,z+r*.61,h,r*.769,r*.56,r*.77,white,0,0,5)
}
export function cinema(spine){
  const origin=spine.s
  const z=-spine.d/2+2.184
  const e=edge(origin,[5.806,z],[1.756,z])
  const s=e.l,{k,post,q}=s
  e.bar(.38,3.682,.083,2.746,black,.165)
  e.door(2.019,1.995,2.409,.15,2,.249,false)
  const print=k.art.illustration('Minerva · theatre prints',384,480,(c,w,h)=>{
    c.fillStyle='#927052';c.fillRect(0,0,w,h)
    c.fillStyle='#f0ddac';c.fillRect(11,10,w-22,h-20)
    c.fillStyle='#4c3330';c.fillRect(22,26,w-44,h-50)
    c.lineWidth=9;c.strokeStyle='#ca945a'
    for(let j=0;j<5;j++){
      c.beginPath();c.arc(192,247,156-j*23,pi,2*pi);c.stroke()
      c.fillStyle=j%2?'#84463c':'#b18a53'
      c.fillRect(36+j*23,246,11,137);c.fillRect(337-j*23,246,11,137)
    }
    c.beginPath();c.arc(194,291,48,0,pi*2);c.stroke()
    c.fillStyle='#f5ddb0';c.font='bold 50px Georgia';c.textAlign='center'
    c.fillText('CINEMA',w/2,439)
  })
  const on=(a,b,v,h,d)=>print([q(a,d,v),q(b,d,v),q(b,d,h),q(a,d,h)])
  on(1.128,1.825,.421,2.36,.336)
  e.sign(2.312,2.823,.565,2.238,'厚含電影館','',{fg:'#f7ddb7',vertical:true,serif:true},.375)
  for(const side of signs){
    const x=2.024+side*1.196
    post(x,.552,.441,1.09,.071,2.741,red)
    post(x,.61,.52,1.117,.135,1.451,0xa12620)
    post(x,.612,.566,1.129,1.406,1.495,rim)
    for(const i of signs)post(x+i*.229,1.178,.021,.023,.15,1.417,rim)
    for(const y of [.374,.747,1.12]){
      k.quad(q(x,1.181,y-.145),q(x+.097,1.181,y),q(x,1.181,y+.145),q(x-.097,1.181,y),0xc96635)
    }
    for(let j=0;j<5;j++)bulb(s,x,1.124,1.592+j*.226,.061)
  }
  k.art.illustration('Minerva · red and ivory marquee',768,112,(c,w,h)=>{
    c.fillStyle='#a32f24';c.fillRect(0,0,w,h)
    c.fillStyle='#f9e4bd';c.fillRect(0,10,w,92)
    c.fillStyle='#aa713c';c.font='900 83px Georgia';c.textAlign='center'
    c.fillText('MINERVA CINEMA',w/2,85,w-24)
  })
  const arc=t=>[2.024+1.477*Math.sin((t-.5)*2.482)/Math.sin(1.241),
    .849+.655*Math.cos((t-.5)*2.482)]
  const at=(t,h)=>q(...arc(t),h)
  const p0=q(2.024,.03,2.672),p1=q(2.024,.03,3.156)
  for(let j=0;j<16;j++){
    const t=j/16,T=(j+1)/16
    k.quad(at(t,2.655),at(T,2.655),at(T,3.183),at(t,3.183),red)
    k.triangle(p0,at(t,2.655),at(T,2.655),0xb32922)
    k.triangle(p1,at(t,3.183),at(T,3.183),0xcd4231)
    const pt=(t,h)=>{const [x,z]=arc(t);return q(x,z+.017,h)}
    k.art.put('Minerva · red and ivory marquee',[pt(t,2.713),pt(T,2.713),pt(T,3.125),pt(t,3.125)],
      [[t,0],[T,0],[T,1],[t,1]],0xffffff,undefined,false)
    for(const h of [2.673,3.167]){
      const [x,z]=arc((t+T)*.5)
      bulb(s,x,z+.031,h,.038)
    }
  }
  for(const u of [1.446,2.023,2.594])for(const z of [.565,.931,1.226])
    s.diffuser(u,z,2.638,.109,.107,2.754,2.527,.299)
  // Free-standing film reels on the small sandwich board.
  const a=edge(s,[3.256,1.435],[3.842,1.386])
  a.bar(.023,.559,.167,1.236,0x4f433b,.081)
  a.sign(.026,.557,.41,.805,'FILM','CLUB',{bg:'#2d717b',fg:'#f6e6c3',serif:true},.104)
  for(const u of [.158,.414]){
    pebble(a.l,u,.138,.974,.153,.039,.152,0xe0caa9)
    for(let i=0;i<5;i++){
      const r=i*2*pi/5
      pebble(a.l,u+.089*Math.cos(r),.172,.974+.086*Math.sin(r),.035,.009,.035,ink,0,0,5)
    }
  }
  k.flush('Minerva · cinema marquee, bulbs, lettering and print')
}
