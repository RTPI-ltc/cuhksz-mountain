// University Administration Building. East glazed wing, stone-clad west wing,
// occupied sky bridge and the garden visible through it. Reference: VR 1,10–12.
import {site,lowerGrid,rectCorners,signs,pi} from './site.js'
import {westLobby} from './admin-west.js'
import {administrationDoors} from './admin-entries.js'
import {calligraphy,couplets,bridgeScrolls} from './admin-silk.js'
import {rearGarden} from './admin-garden.js'
import {rearTerrace} from './admin-terrace.js'
import {edge,volume,parapet,roofPlant,metal,frame,concrete,milk} from './envelope.js'

// An original feather motif marks the position and scale of the crest.
// The university's seal is not distributed with the open source assets.
function plume(c,w,h,ink){
  c.scale(w/360,h/400)
  c.save()
  c.translate(180,213)
  c.fillStyle=ink||'#f7d075';c.strokeStyle=ink||'#ffe6a1';c.lineWidth=5
  for(const sign of signs){
    c.save();c.scale(sign,1)
    for(let j=0;j<8;j++){
      const y=68-j*14,x=49+j*13,top=32-j*24.5
      c.beginPath();c.moveTo(8,y)
      c.bezierCurveTo(35,y+16,x+3,top+18,x,top-16)
      c.bezierCurveTo(x-7,top+6,x*.68,y-5,8,y-6);c.fill()
    }
    c.restore()
  }
  c.beginPath();c.moveTo(31,120)
  c.bezierCurveTo(-51,47,47,-13,4,-72)
  c.bezierCurveTo(-15,-97,-52,-94,-25,-133)
  c.bezierCurveTo(-60,-118,-67,-88,-31,-57)
  c.bezierCurveTo(20,-17,-75,56,31,120);c.fill();c.stroke()
  c.beginPath();c.moveTo(-37,-96);c.quadraticCurveTo(12,-153,46,-98)
  c.quadraticCurveTo(24,-105,20,-88);c.lineTo(-14,-91);c.closePath();c.fill()
  c.restore()
}
export function shield(e,x,h,r=.95,depth=.8,bronze=false){
  const {q,k}=e.l
  const P=(a,b,d=0)=>q(x+a*r,depth+d,h+b*r)
  for(const [f,d,c] of [[1,0,bronze?0x45284a:0xebe4cc],[.934,.04,bronze?0xf0ce8d:0x8a2459]]){
    k.quad(P(-f,-.26*f,d),P(f,-.26*f,d),P(f,1.18*f,d),P(-f,1.18*f,d),c)
    k.quad(P(-f,-.26*f,d),P(-.69*f,-.86*f,d),P(.69*f,-.86*f,d),P(f,-.26*f,d),c)
    k.quad(P(-.69*f,-.86*f,d),P(-.095*f,-1.2*f,d),P(.095*f,-1.2*f,d),P(.69*f,-.86*f,d),c)
  }
  const symbol=bronze?((c,w,h)=>plume(c,w,h,'#694373')):plume
  k.art.illustration(bronze?'Bronze plume':'Golden plume',360,400,symbol)(
    [P(-.874,-.976,.104),P(.874,-.976,.104),P(.874,1.081,.104),P(-.874,1.081,.104)])
  if(bronze){
    // The long cast ribbon has curled returns on the two sides of the shield.
    for(const side of signs)for(let j=0;j<17;j++){
      const row=t=>{
        const u=1.764*t+.284*Math.sin(4*pi*t),y=-1.298+.205*Math.sin(pi*t)-.083*t
        return [u*side,y,.091+.124*t]
      }
      const a=row(j/17),b=row((j+1)/17)
      for(const [y,Y,c] of [[-.255,-.208,0x543154],[-.208,.106,0xf8ecd3],[.106,.163,0x543154]]){
        const v=([u,h,d],l)=>P(u,h+l,d)
        k.quad(v(a,y),v(b,y),v(b,Y),v(a,Y),c)
      }
    }
    e.sign(x-.945*r,x+.945*r,h-1.489*r,h-1.126*r,'博 文 約 禮','',{serif:true,fg:'#543154',bg:'#fcf0dc'},depth+.251)
    return
  }
  e.sign(x-1.58*r,x+1.58*r,h-1.58*r,h-1.15*r,'博 文 約 禮','',{serif:true,fg:'#61374f',bg:'#f6e7ca',border:'#ca9c68'},depth+.12)
}
// The end of the office bar is seen square-on from the Shaw bridge.
// The metal return turns the corner above the open ground storey. A
// separate stair bay carries the two purple scrolls (70040621 l).
function bridgeEnd(s,plume){
  const {post,patch,k}=s
  const glass=689.176,near=-11.793,turn=-21.795,stone=687.014,end=-33.486
  const rim=0x6f6f75,light=0xd3d0ce,graphite=0x454755
  const screen=edge(s,[glass,near],[glass,turn])
  post(685.014,(near+turn)/2,8.32,near-turn,6.533,16.492,graphite,concrete,0,true)
  patch(685.014,(near+turn)/2,8.301,near-turn-.037,'roof',16.528)
  const north=edge(s,[680.857,near],[glass,near])
  const nose=edge(s,[680.811,near],[680.811,-15.359])
  for(const e of [screen,north,nose]){
    const n=Math.max(2,Math.round(e.w/1.106))
    e.pane(.023,e.w-.023,6.561,16.453,0x8895ae,.048,n,3)
    for(let i=0;i<=n;i++){
      const u=e.w*i/n
      e.bar(u-.026,u+.026,6.543,16.469,rim,.097,.045)
    }
    for(let j=0;j<4;j++){
      const h=6.524+j*3.296
      e.bar(0,e.w,h,h+.062,rim,.076,.043)
      if(j===3)continue
      e.panel(.027,e.w-.027,h+.086,h+.369,0x738298,.072)
    }
    e.bar(0,e.w,16.454,16.521,graphite,.142,.038)
  }
  screen.bar(3.611,3.977,6.451,16.436,rim,.302,.033,graphite,true)
  screen.bar(3.803,3.947,6.542,16.362,graphite,.117,.295)
  const cheek=edge(s,[glass,turn],[stone,turn])
  cheek.panel(.001,cheek.w,6.541,16.453,'zinc',.032,0x8991a6)
  const strip=edge(s,[stone,-13.319],[stone,end])
  strip.bar(.004,8.51,-.241,6.54,graphite,2.283,-2.215,concrete,true)
  strip.curtain(.014,6.488,2,1.152,{left:1.135,right:8.396,trim:metal,fins:.109,light:0,band:.069,d:.063})
  strip.panel(.028,1.126,-.116,6.48,'quartz',.101)
  strip.bar(.316,.858,-.268,6.501,light,.261,.138)
  // A narrow dark reveal separates the two stone piers.
  const face=edge(s,[stone,turn],[stone,end])
  face.bar(0,face.w,-.503,17.065,light,1.439,-1.419,concrete,true)
  face.panel(.007,face.w-.016,.107,17.057,'quartz',.044,0xebe5dc)
  face.panel(6.381,7.571,.122,17.061,'louver',.069,0x48464b)
  for(const u of [6.375,7.575])face.bar(u-.036,u+.031,.038,17.095,rim,.109,.038)
  face.bar(.01,face.w-.007,17.046,17.142,rim,.239,-.096)
  for(const u of [3.372,8.953])face.bar(u,u+1.411,17.103,17.352,graphite,.918,-.883)
  bridgeScrolls(face,plume)
  s.panel([stone,end-.026],[685.694,end-.026],-.02,17.085,'quartz',0xd8d7d4)
  const returnBay=edge(s,[685.861,end],[685.861,-36.665])
  returnBay.pane(.017,returnBay.w,5.744,11.603,0x738495,.151,3,2)
  returnBay.panel(.017,returnBay.w,11.604,16.432,'quartz',.162)
  k.flush('Administration · glass overhang and paired scrolls across the bridge')
}

export function administration(k){
  k.art.area('Administration')
  const s=site(k,lowerGrid,59.45)
  const {post,patch,tree}=s
  const bronze=0x716056, dark=0x48434a
  // Tall through opening. The central soffit stays above the second flight.
  // This upper bar is shorter than the overall footprint, which includes
  // both terraces. Keep the lift tower in front of the east return.
  const top=34.13,base=16.886
  const upper=volume(s,594.27,-47.051,81.837,18.865,base,top,'zinc','roof',0xe4e5e2,true)
  const [w,f,e,r]=upper
  for(const a of [w,e])a.curtain(base+.08,top-.08,4,1.595,{fins:.102,trim:0xb2b6b5})
  f.panel(0,f.w,16.91,21.72,'charcoal',.054,0xb69278)
  for(let i=0;i<21;i++){
    const x=3.651*i+.6
    for(let j=0;j<2;j++)if(j===0||i%3!==2)
      f.pane(x+j*1.131,x+.968+j*1.131,17.36,21.62,0xc4c6cc,.148)
    f.bar(x-.113,x+.01,17.14,21.87,bronze,.323,.097)
  }
  f.bar(0,f.w,16.793,17.169,0xa2a0a1,.836)
  f.curtain(21.607,top,3,1.114,{right:76.67,band:.138,fins:.697,trim:0xa2a4a9,opaque:true,d:.157})
  f.bar(76.738,81.817,21.631,top,0x494448,.156,-.093)
  for(let i=0;i<=69;i++){
    const x=76.495*i/69
    f.panel(x-.055,x+.055,21.467,top+.138,0xd3d7da,.884)
  }
  f.bar(0,f.w,top-.109,top+.182,0xb9bec0,1.217)
  shield(f,71.741,top-3.46,2.051,1.048)
  r.panel(.214,r.w-.194,16.917,top-.04,'porcelain',.063,0xf7f9ff)
  for(let j=0;j<4;j++){
    for(let i=0;i<6;i++){
      const x=9.82+i*10.371,h=17.933+4.099*j
      if(i===5&&j%2===0){
        r.pane(x,x+3.836,h,h+2.237,0xa2bffb,.201,3)
        r.pane(x+5.067,x+6.133,h,h+2.237,0xabccfa,.197)
        r.panel(x+7.564,x+8.703,h,h+2.237,0x484854,.192)
      }else r.pane(x,x+8.543,h,h+2.237,0xacc9ff,.182,6)
      r.bar(x+8.684,x+10.018,h-.64,h+2.859,0xe0e0e0,.245,.074)
    }
    r.bar(0,r.w,16.995+j*4.173,17.113+j*4.173,metal,.223,.071)
  }
  for(const a of [.1,r.w-8.686])r.curtain(16.968,top-.111,4,1.437,{left:a,right:a+8.579,fins:.116,trim:0xaeb9bd,d:.223})
  parapet(s,rectCorners(594.27,-47.051,81.837,18.865),top,0xabaca7,.41,.396)
  patch(594.34,-47.055,78.334,16.013,'sedum',top+.041,0xbec498)
  roofPlant(s,571.6,-47,7.284,4.21,top+.063,3)
  roofPlant(s,611.22,-45,6,3.2,top+.056,2)
  post(571.3,-49.6,7.61,4.61,top+.048,top+2.45,0xb5b6b9,0xcfcecd)
  // Glazed projecting lift bay on the right end of the office bar.
  const lift=volume(s,633.181,-45.401,6.114,18.902,16.423,top+.036,0x59656b,'roof',0xffffff,true)
  for(const wall of lift.slice(1,3))wall.curtain(16.453,top-.021,4,1.49,{fins:.165,trim:0x93979b,band:.1})
  // Left podium is recessed below its stone facade; open-sided shadow line
  // and narrow bronze reveals interrupt the long slabs of pale cladding.
  const west=volume(s,567.19,-25.751,27.97,20.962,10.67,15.422,'porcelain','deck',0xfaf6eb,true)
  // Slot spacing from the close and aerial views. In the east return,
  // three real recesses pass through to the rear of the meeting room.
  for(const [side,a] of west.slice(0,3).entries()){
    const slots=[
      [1.51,4.893,8.037,11.247,15.534,19.045],
      [1.51,6.473,10.146,12.741,18.213,21.858,24.583],
      [2.041,5.646,9.219,11.948,15.379,17.331,20.289]
    ][side]
    let u=0
    const wall=(b)=>{
      if(b<=u)return
      a.bar(u,b,5.176,10.691,0xa6a19c,.168,-.168)
      a.panel(u,b,5.176,10.711,'porcelain',.019,0xfaf6eb)
    }
    for(const [i,x] of slots.entries()){
      const high=side===1?i===2||i===5:side===2?i===2||i===6:i===2
      const open=side===2&&i>=3&&i<=5
      wall(x-.575)
      u=x+.575
      if(!open){
        a.panel(x-.582,x+.582,5.183,10.731,high?'porcelain':dark,.014,0xfaf6eb)
        if(!high)a.pane(x-.495,x+.471,5.846,10.609,0x9dacca,.061)
      }
      const short=side===2?i===0||i===4:side===0?i===1||i===5:i===0
      if(!short){
        a.panel(x-.584,x+.584,10.674,15.367,dark,.062)
        a.pane(x-.492,x+.486,10.775,14.31,0xb9bdc1,.087,1,2)
        a.panel(x-.48,x+.48,13.943,14.987,bronze,.138)
      }
      for(const j of signs)a.bar(x+j*.559-.046,x+j*.559+.046,high?10.68:5.199,short?10.661:15.441,bronze,.276,.038)
      if(!short||!high)a.panel(x-.612,x+.61,10.531,10.777,bronze,.15)
    }
    wall(a.w)
    a.bar(0,a.w,5.029,5.25,bronze,.35)
  }
  couplets(west,plume)
  westLobby(s)
  rearTerrace(s)
  parapet(s,rectCorners(567.19,-25.711,27.97,20.951),15.424,0xad9c91,.29,.47)
  for(const x of [557,565,575]){
    post(x,-25.539,1.44,13.1,15.411,15.923,0x976d50,0x8a5645)
    patch(x,-25.539,1.42,13.07,'hedge',15.938,0xd1dc8a)
    for(let i=0;i<2;i++)post(x,-20.127-i*10.24,1.54,1.57,15.911,16.822,0x637d34)
  }
  // East wing with an open colonnade, curtain walls and a planted roof.
  const east=volume(s,647.96,-26.06,75.61,21.36,5.296,16.456,frame,'sedum',0xffffff,true)
  const podium=volume(s,647.2,-29.214,72.45,18.232,-.48,5.273,'charcoal','roof',0xa9a5a3)
  podium[1].curtain(.18,5.02,1,2.13,{left:8.3,fins:.12,light:0,trim:0x515256,
    openings:[podium[1].doorCut(13.253,5.65,3.96,.233)]})
  podium[1].sign(1.48,6.85,2,3.68,'行政楼','ADMINISTRATION',{fg:'#ece9e5'})
  podium[1].door(13.253,5.65,3.96,.233)
  patch(624.125,-18.796,7.187,3.813,'granite',.226)
  for(let i=0;i<10;i++){
    const u=612.35+7.89*i,v=-18.526
    const foot=Math.min(-.24,k.at(...s.p(u,v))-s.y(u,v)-.443)
    post(u,v,.57,.62,foot,5.33,0x4f5052)
  }
  for(const e of east)e.curtain(5.317,16.394,2,1.796,{
    fins:.264,step:2,trim:0xd8dce2,light:2,band:.146,
    openings:e===east[0]?[[4.85,17.307,5.528,16.297]]:[]})
  calligraphy(east[0],plume)
  bridgeEnd(s,plume)
  administrationDoors(s)
  // The two entrances meet the *upper* rear plaza. Its walk extends
  // beneath the bridge to the facade, including the strips beside the stairs.
  for(const [x,z,w] of [[582.764,-46.28,3.271],[608.28,-45.08,3.43]]){
    post(x,z,w,19.43,.86,4.398,0x888782)
    patch(x,z,w,19.432,'granite',4.432)
    patch(x,z,w-.12,1.276,'sand',4.454)
    patch(x+(x<595?-.873:.934),z,.372,19.283,'ash',4.468)
  }
  parapet(s,rectCorners(647.96,-26.06,75.61,21.36),16.456,0xbabdbb,.35,.62)
  for(let j=0;j<5;j++){
    const x=617.7+j*14.35
    patch(x,-26.073,12.61,17.1,'lawn',16.49,0xb7cc80)
    post(x,-21.45,11.8,.36,16.451,16.825,0x5b7739)
    post(x+5.65,-25.32,.37,16.31,16.451,16.825,concrete)
  }
  roofPlant(s,677.31,-30.35,6,3.6,16.48,2)
  // Broad mid-landing and second set of steps, with narrow flanking gardens.
  post(595.36,-43.632,22.43,37.106,-.239,3.071,0x8b8581)
  patch(595.36,-43.632,22.43,37.106,'granite',3.091)
  for(let i=0;i<9;i++){
    const z=-27.26-i*.524,t=3.24+.145*i
    post(595.36,z,22.34,.524,3.065,t,metal,concrete)
    patch(595.36,z,22.32,.525,'granite',t+.014)
  }
  post(595.48,-45.28,22.28,27.17,3.04,4.4,0x8a8681,limestone)
  patch(595.48,-45.28,22.29,27.16,'granite',4.429)
  for(const j of signs){
    for(let i=0;i<6;i++){
      const z=-19.292-i*2.772,h=.944+i*.695
      post(595.52+12.73*j,z,2.45,2.796,-.22,h,0x939488,0x57843f)
      patch(595.52+12.73*j,z,2.49,2.728,'hedge',h+.02,0xdde194)
      if(i%2===0)tree(595.52+12.51*j,z,j<0?1.47:1.99,.5,2,h-.035)
    }
  }
  k.flush('Administration · three wings and open portal')
  rearGarden(s)
}
const limestone=0xb7b6af
