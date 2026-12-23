// Daylight views of Minerva's illuminated line paintings, and the small
// bulb marquee shown on the college life-space page. The exact cinema bay
// is not documented in the older tour. It is set beneath a sheltered bay.
import {edge} from './envelope.js'
import {signs,pi} from './site.js'
import {pebble} from './residences.js'
import {randomStream} from './random.js'

const red=0xb63227,warm=0xffe1a1,rim=0xe79649,white=0xfff6d3
const ink=0x302934,black=0x25212b
export function illuminatedBand(k,f,n){
  const drawing=k.art.illustration('Minerva · stars and line drawings',1920,144,(c,w,h)=>{
    const rng=randomStream(36922)
    c.fillStyle='#2c3644';c.fillRect(0,0,w,h)
    // Wiring grid behind the coloured light ropes.
    c.lineWidth=.6;c.strokeStyle='#677079'
    for(let i=0;i<w;i+=7){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke()}
    for(let i=0;i<h;i+=6){c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}
    for(let i=0;i<2346;i++){
      const x=rng()*w,y=rng()*h,r=rng()*.86+.34
      c.fillStyle=['#64b5ca','#6c8093','#bfe6eb','#6cb1b3','#dfba92'][i%5]
      c.fillRect(x,y,r*1.87,r*1.59)
    }
    for(let i=0;i<8;i++){
      const x=31+i*234
      c.save();c.translate(x,70)
      c.strokeStyle=i%3===0?'#e5ba7f':i%3===1?'#9bcdd4':'#929dcf'
      c.lineWidth=1.97
      for(let j=0;j<3;j++){
        c.beginPath();c.moveTo(-47,10+6*j)
        c.bezierCurveTo(19,21+j*4,123,-94+j*8,151,-47+3*j)
        c.bezierCurveTo(204,-6+2*j,-47,92-j*6,61,12+j*3)
        c.bezierCurveTo(113,-16+j*6,176,36+4*j,193,11+6*j)
        c.stroke()
      }
      for(const [u,v,r] of [[163,-39,6],[7,-44,4],[101,34,5]]){
        c.beginPath();c.arc(u,v,r,0,2*pi);c.stroke()
      }
      c.restore()
    }
    c.font='bold italic 41px Georgia';c.strokeStyle='#e1acc9';c.lineWidth=1.5
    c.strokeText('Inclusiveness',1634,92,224)
  })
  for(const [e,a,b,d] of [[f,9.786,32.593,.407],[n,.053,16.173,.207]]){
    drawing([[a,3.667],[b,3.667],[b,4.821],[a,4.821]].map(([u,v])=>e.l.q(u,d,v)))
  }
  // Keep a narrow break for rainwater between the coloured strips.
  f.panel(11.324,12.137,3.633,4.865,0x393f47,.426)
}

function bulb(s,x,z,h,r=.046){
  pebble(s,x,z,h,r,r*.825,r,warm,0,0,6)
  pebble(s,x,z+r*.61,h,r*.769,r*.56,r*.77,white,0,0,5)
}
export function cinema(spine){
  const origin=spine.s
  const z=-spine.d/2+2.184
  const e=edge(origin,[2.025,z],[-2.025,z])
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
