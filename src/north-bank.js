// Split-level arrival. The valley drive passes to the left of the
// planted island. The only pedestrian lobby is beside the broad stair.
import {turf} from './grade.js'
import {between,site,signs,pi,rectCorners} from './site.js'
import {beam,column} from './spatial.js'
import {flowers} from './horticulture.js'
import {flax,groundcover} from './border.js'
import {edge,concrete} from './envelope.js'
import {breakPaint} from './road-paint.js'
import {b3Level} from './north-lift.js'
import {kerb,leftBank} from './north-ramp.js'

const charcoal=0x404147,stone=0x88898e
const clip=x=>Math.max(0,Math.min(1,x))
const lerp=(a,b,t)=>a+(b-a)*t
function welcome(c,w,h){
  // The temporary welcome banner is an original graphic, not a crop.
  c.scale(w/1200,h/226)
  const gold='#f7bc4a',purple='#392548',paper='#fffce9'
  const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)}
  c.lineJoin='round'
  for(const [dy,width,tint] of [[26,62,gold],[5,91,purple]]){
    c.beginPath();c.moveTo(232,47+dy)
    c.bezierCurveTo(438,251+dy,460,25+dy,721,118+dy)
    c.bezierCurveTo(915,207+dy,984,8+dy,1139,99+dy)
    c.strokeStyle=tint;c.lineWidth=width;c.stroke()
    c.lineTo(1122,16+dy);c.lineTo(1191,107+dy);c.lineTo(1103,158+dy)
    c.lineWidth=4;c.stroke();c.fillStyle=tint;c.fill()
  }
  for(let j=0;j<4;j++){
    c.save();c.translate(133,183-j*40);c.rotate(.118*j-.172)
    rect(-81,-19,163,39,['#bf413b','#7791be','#dcc34b','#a94450'][j])
    rect(-59,-14,135,29,paper)
    for(let i=0;i<4;i++)rect(-43,-9+4*i,110,1,'#baa792')
    c.restore()
  }
  rect(527,16,397,199,gold);rect(534,15,387,124,purple)
  c.fillStyle=paper;c.font='700 75px "Songti SC",serif';c.textAlign='center'
  c.fillText('欢迎新同学',727,103,373)
  c.fillStyle=purple;c.font='bold 24px sans-serif';c.fillText('Welcome Aboard',726,187)
  c.fillStyle=paper;c.font='bold 23px sans-serif'
  for(const [str,x,y] of [['博文約禮',367,136],['CUHKSZ',1002,95]])c.fillText(str,x,y)
}
function retaining(s,g,signup,index,a,b){
  const {k}=s
  const at=t=>between(a,b,t)
  const P=(t,h,dx=0)=>{
    const [x,z,rise]=at(t)
    return k.lift(g.p(x+dx,z),rise+h)
  }
  const K=t=>{
    const [x,z]=at(t)
    return k.lift(g.p(x,z),Math.min(s.y(x,z),g.y(x,z))-.18)
  }
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])
  k.art.skin('basalt',[K(0),K(1),P(1,0),P(0,0)],L,3.38,0xc8c5c5)
  const d=signup ? .252 : -.252
  k.quad(P(0,0),P(1,0),P(1,0,d),P(0,0,d),stone)
  k.quad(P(0,-.136,-d*.111),P(1,-.136,-d*.111),P(1,.023,-d*.111),P(0,.023,-d*.111),0x88817f)
  // One continuous graphic across the bend. Reduce its height with
  // the wall and use contiguous UVs instead of repeating at each panel.
  if(!signup&&[2,3,4].includes(index)&&a[0]>-35){
    const art=k.art.illustration('Upper welcome ribbon',2048,296,welcome)
    const start=index===2?.374:0,end=index===4?.524:1
    const point=(t,bottom)=>{
      const [x,z,y]=at(t)
      return bottom?P(t,s.y(x,z)-y+.116,.063):P(t,-.154,.063)
    }
    const u=t=>(81.716-at(t)[1])/(81.716-58.114)
    art([point(end,1),point(start,1),point(start,0),point(end,0)],0xffffff,
      [[u(end),0],[u(start),0],[u(start),1],[u(end),1]])
  }
}
const laneSide=[[-34.894,50,91.779],[-35.141,54,90.366],[-36.014,65,87.059],
  [-37.067,77,85.142],[-37.396,86,84.378],[-36.419,90.966,84.124],[-34.628,95.151,83.531]]
const inner=leftBank.map(([z,x],j)=>[x,z,[91.771,89.144,86.647,85.296,84.246,83.53][j]])
inner.splice(-1,0,[-32.881,90.966,83.869])
const bank=[[-47.164,50,91.778],[-47.653,54,91.731],[-49.194,65,91.616],
  [-52.016,77,90.366],[-55.207,86,90.411],[-58.661,94,86.417],[-63.098,103.08,82.923]]
function fillHill(g,grid,left,right,arched){
  const k=g.k
  const height=(x,z)=>{
    let j=left.findIndex(a=>a[1]>=z)
    if(j<0)j=left.length-1
    j=Math.max(j,1)
    const t=Math.min(1,Math.max(0,(z-left[j-1][1])/(left[j][1]-left[j-1][1])))
    const a=between(left[j-1],left[j],t),b=between(right[j-1],right[j],t)
    const m=Math.min(1,Math.max(0,(x-a[0])/(b[0]-a[0]||.01)))
    return a[2]+(b[2]-a[2])*m-.078+Math.sin(m*pi)*arched*Math.max(0,1-(z-50)/44)
  }
  const f=site(k,grid,height)
  for(let j=1;j<left.length;j++){
    const q=(m,i)=>{
      const [x,z]=between(between(left[j-1],left[j],i),between(right[j-1],right[j],i),m)
      return [x,z]
    }
    for(let i=0;i<5;i++)for(let m=0;m<12;m++){
      const a=m/12,b=(m+1)/12,c=i/5,d=c+.2
      const p=[q(a,c),q(a,d),q(b,d),q(b,c)]
      turf(k,p.map(a=>f.q(...a)),p,0xe5e6bc)
    }
  }
  return f
}
function border(k,g,path,grid){
  for(let j=1;j<inner.length;j++){
    retaining(path,g,false,j,inner[j-1],inner[j])
    retaining(path,g,true,j,laneSide[j-1],laneSide[j])
  }
  for(let j=1;j<bank.length;j++)retaining(path,g,false,j,bank[j-1],bank[j])
  const left=bank.map(([,z])=>[-78,z,g.y(-78,z)])
  const t=fillHill(g,grid,left,bank,.547)
  const bed=fillHill(g,grid,laneSide,inner,.743)
  for(const [x,z,r] of [[-55.961,52,2.73],[-62.021,68.51,3.636],[-73.197,69.61,3.39],
    [-57.386,73.517,2.396],[-71.353,86.294,3.521],[-63.97,55.24,3.49]]){
    t.tree(x,z,r,.324,2,-.131)
  }
  for(let i=1;i<inner.length-1;i++){
    const n=i===1?3:6
    for(let j=0;j<n;j++){
      const [x,z]=between(inner[i-1],inner[i],(j+.5)/n)
      const u=x-1.026
      groundcover(bed,u,z,1.422,2.504,.391,9)
      if(j%2===1)flowers(bed,u,z,1.663,1.946,.34,7,[0xac4364,0xeca45c,0xcd3e40,0xf5979d])
      if(j%3===1)flax(bed,x-1.81,z,.068,.93)
    }
  }
  for(const [x,z,r] of [[-22.768,54.836,2.033],[-27.286,59.951,2.366],[-30.161,71.036,2.745],[-34.616,60.443,2.419]]){
    bed.tree(x,z,r,.298,2,-.106)
    for(let i=0;i<3;i++){
      const phi=i*2*pi/3
      beam(k,bed.q(x,z,1.897),bed.q(x+Math.cos(phi)*1.434,z+Math.sin(phi)*1.434,-.151),.062,.068,0x967354)
    }
  }
  for(const [x,z,h] of [[-30.125,81.029,6.643],[-23.747,61.8,6.669],[-35.447,92.02,8.993]]){
    column(bed,x,z,.114,-.699,h,0xb1b3b5,10,.068)
    bed.post(x,z,.429,.181,h-.023,h+.162,0x66686b)
    for(const d of signs)bed.post(x+.371*d,z,.439,.272,h+.059,h+.231,0xe3e3e1)
  }
  for(const a of [bank,laneSide]){
    for(let j=1;j<=(a===bank?4:1);j++){
      const start=a[j-1],end=a[j],n=Math.ceil(k.dist(start,end)/2.151)
      const p=(t,h)=>{
        const [x,z,y]=between(start,end,t)
        return g.k.lift(g.p(x,z),y+h)
      }
      beam(k,p(0,.996),p(1,.996),.053,.061,0xb7b9bb)
      for(let i=0;i<=n;i++)beam(k,p(i/n,-.08),p(i/n,1.011),.046,.046,0xb7b9bb)
    }
  }
  k.flush('Minerva · planted median, stone walls and welcome banner')
}
function drive(k,g,grid){
  // Both the grey vehicular ramp and the paving fan terminate at the
  // oblique kerb line. The pedestrian path never goes through this bay.
  const y=(x,z)=>Math.max(lerp(83.989,g.y(x,kerb(x))+.219,clip((z-50)/(kerb(x)-50))),g.y(x,z)+.184)
  const t=site(k,grid,y)
  const cross=[...laneSide,[-34.592,95.185,83.537]]
  const west=[...bank.slice(0,-2),[-57.131,90.966],[-59.192,95.151],[-62.981,103.383]]
  const unit=(n,j,u)=>{
    const p=between(west[j],cross[j],n),q=between(west[j+1],cross[j+1],n)
    return between(p.slice(0,2),q.slice(0,2),u)
  }
  for(let j=0;j<cross.length-1;j++){
    for(let i=0;i<5;i++)for(let m=0;m<4;m++){
      const a=m/4,b=(m+1)/4,c=i/5,d=c+.2
      const p=[unit(a,j,c),unit(a,j,d),unit(b,j,d),unit(b,j,c)]
      k.art.floor(j<2?'granite':'asphalt',p.map(a=>t.q(...a)),p,j<2?0xb7afb0:0xd9d5cf,true)
    }
    for(const i of signs){
      const u=i<0?.034:.966
      t.stripe(unit(u,j,0),unit(u,j,1),.126,0xe5b150,.017)
    }
  }
  for(const x of [-44.193,-38.39]){
    const j=x< -40?1:-1
    const f=site(k,[...g.p(x,79.081),g.angle+.135+(j===1?0:pi)],y(x,79.081))
    f.stripe([0,1.281],[0,-1.296],.139,0xe3e3df,.035)
    for(const i of signs)f.stripe([0,-1.387],[.417*i,-.343],.153,0xe3e3df,.039)
  }
  const gate=site(k,[...g.p(-41.672,70.653),g.angle+.099],y(-41.672,70.653))
  gate.patch(0,0,11.719,1.533,'grill',.026,0xb98e84)
  gate.post(0,0,.548,3.873,-.148,.214,0xc99436,0xe4a733)
  for(const i of signs){
    gate.post(i*.389,-.57,.375,.397,-.091,1.016,0xc49421)
    gate.post(i*.389,-.57,.421,.491,.771,1.126,0x22232a)
    gate.post(i*.151,.17,.087,.082,.14,1.953,0x3b3845)
    gate.post(i*.182,.14,.277,.382,1.901,2.113,0x555461)
    gate.post(i*2.958,-.57,4.956,.068,.798,.923,0xe0dfd8)
    for(let j=0;j<8;j++)gate.post(i*(.857+j*.572),-.567,.242,.091,.802,.927,0x9d3934)
  }
  const zone=site(k,[...g.p(-48.499,kerb(-48.499)),g.angle-.284])
  breakPaint(zone,1.811,1.347,31.636,7.227)
  zone.patch(.26,1.376,27.57,3.179,'asphalt',.212)
  for(let i=0;i<34;i++)zone.patch(-13.164+.807*i,-1.622,.337,3.068,0xece9e0,.291)
  zone.path([[-14.331,.272],[14.62,.272],[14.62,3.337],[-14.331,3.337]],.097,0xe4b75a,.289,true)
  for(let j=0;j<14;j++)for(const i of signs)
    zone.stripe([-12.82+1.934*j-1.419*i,.295],[-12.82+1.934*j+1.419*i,3.318],.074,0xe4b75a,.279+i*.003)
  k.flush('Minerva · west tunnel approach, gate arms, arrows and hatched junction')
}
// Underside of the B1 promenade. Two lintels have very different
// heights and widths. There is a solid abutment between the portals.
function frontage(k,l,g,grid){
  const base=site(k,grid,b3Level)
  const street=edge(base,[-71.113,49.937],[5.673,49.937])
  for(const [x,X] of [[-71.113,-47.131],[-34.844,-17.191],[-8.837,5.673]]){
    street.bar(x+71.113,X+71.113,-2.219,7.697,charcoal,.126,-5.714)
    street.panel(x+71.113,X+71.113,-.029,7.727,'basalt',.167,0xbebfc3)
  }
  const cap=(x,X,h)=>{
    street.bar(x+71.113,X+71.113,h,7.716,0x4a4748,.143,-6.199,stone,true)
    street.panel(x+71.113,X+71.113,h+.063,7.648,'basalt',.188,0xb4b3b1)
    street.bar(x+71.113,X+71.113,h-.054,h+.158,charcoal,.408,-.142)
  }
  cap(-17.234,-8.799,3.621)
  cap(-47.224,-34.833,4.437)
  base.post(-13.011,50.821,8.481,2.036,3.166,3.592,0x484547,0x747175,0,true)
  base.post(-13.008,51.879,8.592,.178,3.098,3.677,0x524e52,0x7f7e7a,0,true)
  for(const u of [-16.22,-14.001,-11.946,-9.857])base.diffuser(u,50.944,3.147,.087,.443,3.216,3.137,.867)
  const tunnel=site(k,grid,83.988)
  k.region?.(tunnel,rectCorners(-40.982,42.183,12.392,15.61),[],0)
  tunnel.post(-40.982,42.173,12.496,15.82,-.993,-.013,concrete)
  tunnel.patch(-40.982,42.183,12.492,15.805,'asphalt',.005,0xbab5b0)
  tunnel.post(-41.027,42.051,12.337,15.834,4.542,6.986,0x52515a,stone,0,true)
  tunnel.post(-41.018,34.324,12.287,.216,-.283,4.571,0x23272d)
  for(const x of [-47.157,-34.894]){
    tunnel.post(x,42.066,.16,15.87,-.155,4.57,0xb9b7b3)
    for(const z of [37,42.26,47.442]){
      tunnel.post(x,z,.363,.434,-.317,4.517,0x767472)
      for(let j=0;j<7;j++)tunnel.post(x,z,.387,.449,.138+j*.191,.318+j*.19,j%2?0x1c1f24:0xd8ab56)
    }
  }
  const inside=edge(tunnel,[-46.915,34.486],[-35.144,34.486])
  inside.panel(.028,11.743,.1,4.23,'louver',.121,0x46474a)
  for(const x of [-44.18,-38.242]){
    for(const z of [36.7,40.881,45.792])tunnel.diffuser(x,z,4.53,1.593,.137,5.183,4.519,.812)
    tunnel.patch(x,41.476,.11,14.28,0xddd8b8,.021)
  }
  const beamFace=edge(tunnel,[-47.125,50.254],[-34.934,50.254])
  beamFace.bar(1.781,10.237,3.83,4.598,0x293d4c,.071,-.236,stone,true)
  beamFace.sign(2.212,9.883,3.931,4.507,'P　　地下停车场　　↓','',{fg:'#eee9d9'},.097)
  l.post(-32.83,46.918,76.518,6.847,-.242,.043,stone,stone,0,true)
  l.patch(-32.83,46.937,76.51,6.833,'banded',.108)
  l.rail([-69.378,49.976],[-17.677,49.976],.098,.763,0x89898a,2.442)
  l.post(-14.695,50.181,12.506,.216,-.153,.126,0x99989b)
  g.k.passage('Minerva · walk over both openings',l.q(-58.751,46.927,.105),
    l.q(-32.91,46.927,.105),l.q(-17.967,46.927,.105),l.q(-.72,46.927,.105))
  k.flush('Minerva · two lintels, B3 canopy and west parking portal')
}
export function northBank(k,l,g,path,grid){
  k.art.area('North approach')
  border(k,g,path,grid)
  drive(k,g,grid)
  frontage(k,l,g,grid)
  k.art.area('North court')
}
