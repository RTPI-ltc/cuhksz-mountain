// Lower arrival at the split between the upper colleges (VR 188).
// The lawns rise above two splayed cheek walls. The paved incline reaches
// B3. There is no vehicular ramp through the restaurant court.
import {turf} from './grade.js'
import {between,signs,site,pi} from './site.js'
import {beam} from './spatial.js'
import {flowers} from './horticulture.js'
import {flax,groundcover} from './border.js'
import {edge,concrete} from './envelope.js'

const charcoal=0x404147,stone=0x88898e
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
  c.fillStyle=purple;c.font='bold 24px sans-serif';c.fillText('WELCOME  ABOARD',726,187)
  c.fillStyle=paper;c.font='bold 23px sans-serif'
  for(const [str,x,y] of [['博文約禮',367,136],['CUHKSZ',1002,95]])c.fillText(str,x,y)
}
function wall(s,g,sign,index,start,end){
  const {k}=s
  const a=start,b=end
  const at=t=>between(a,b,t)
  const P=(t,h,dx=0)=>{
    const [x,z,rise]=at(t)
    return k.lift(g.p(x+dx,z),s.y(x,z)+rise+h)
  }
  const K=(t,dx=0)=>{
    const [x,z]=at(t)
    return k.lift(g.p(x+dx,z),s.y(x,z)-.84)
  }
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])
  k.art.skin('basalt',[K(0),K(1),P(1,0),P(0,0)],L,3.38,0xd6d1d3)
  k.quad(P(0,0),P(1,0),P(1,0,sign*.566),P(0,0,sign*.566),stone)
  k.quad(P(0,-.136,-sign*.016),P(1,-.136,-sign*.016),P(1,.023,-sign*.016),P(0,.023,-sign*.016),0x837e7b)
  if(sign<0&&index===2){
    const art=k.art.illustration('Upper welcome ribbon',1536,288,welcome)
    art([P(.922,-1.674,.079),P(.036,-2.222,.079),P(.036,-.146,.079),P(.922,-.141,.079)])
  }
}
// Raised, triangular lawns taper towards the street. Only the inner edge
// uses the elevated path datum. The outer edge returns to existing ground.
function plantedCheek(s,g,sign){
  const {k}=s
  const pts=sign<0?[[-33.81,43.783,4.306],[-34.71,49.34,2.954],[-36.93,63.61,1.914],
      [-41.73,78.19,1.047],[-49.479,91.344,.252]]:
    [[-21.593,43.783,4.306],[-20.701,49.34,2.913],[-19.29,63.61,1.841],
      [-16.646,78.19,.827],[-13.86,84.619,.261]]
  const across=sign<0?-81.27:-10.894
  const mound=(x,z)=>{
    const i=pts.findIndex(p=>p[1]>z)
    const a=i<0?pts.at(-2):pts[Math.max(0,i-1)],b=i<0?pts.at(-1):pts[Math.max(1,i)]
    const [u,,h]=between(a,b,Math.max(0,Math.min(1,(z-a[1])/(b[1]-a[1]))))
    const dist=Math.max(0,(x-u)/(across-u)),m=Math.min(1,dist)
    const y=s.y(u,z)+h-.089
    const fade=sign<0?Math.min(1,.45*dist+dist**4):Math.min(1,2*dist)
    const bump=Math.sin(m*pi)*Math.max(0,1-(z-44)/47)*(sign<0?1.424:.632)
    return y*(1-fade)+(g.y(x,z)-.163)*fade+bump
  }
  const bed=site(k,[...g.p(0,0),g.angle],mound)
  for(let i=1;i<pts.length;i++){
    const a=pts[i-1],b=pts[i]
    wall(s,g,sign,i,a,b)
    const n=sign<0?14:5
    const point=(m,j)=>{
      const [x,z]=between(a,b,j/6)
      return [x+.159*sign+(across-x)*m/n,z]
    }
    for(let j=0;j<6;j++){
      const [x,z]=point(0,j+.54)
      const u=x+sign*.676,r=.954-.082*i
      groundcover(bed,u,z,1.047,2.264,r,8)
      flowers(bed,u,z,.899,1.954,.511,7,[0xd02f54,0xf8be80,0xdc6a57,0xe59093])
      if(j%3===1)flax(bed,x+sign*1.261,z,.038,.948)
      for(let m=0;m<n;m++){
        const p=[point(m,j),point(m,j+1),point(m+1,j+1),point(m+1,j)]
        turf(k,p.map(a=>bed.q(...a)),p,0xfafdce)
      }
    }
  }
  const end=pts.at(-1)
  const edgeOfGarden=[[...end.slice(0,2)],[across,end[1]],[across,end[1]+1.82],[end[0]+sign*.1,end[1]+1.829]]
  turf(k,edgeOfGarden.map(([x,z],i)=>i<2?bed.q(x,z):g.q(x,z,-.13)),edgeOfGarden,0xf9facc)
  if(sign<0){
    for(const [x,z,r] of [[-40.917,54,2.722],[-46.033,64.126,2.245],
      [-53.623,73.994,2.792],[-57.143,83.623,2.531],[-57.015,64.3,2.46],[-66.779,66.42,2.72],[-72.919,50.43,3.626]]){
      bed.tree(x,z,r,.24,3,-.075)
      for(let i=0;i<3;i++){
        const phi=i*2*pi/3
        beam(k,bed.q(x,z,1.85),bed.q(x+Math.cos(phi)*1.316,z+Math.sin(phi)*1.316,-.151),.06,.066,0x977552)
      }
    }
  }
}
export function northBank(k,s,g,approach,base){
  k.art.area('North approach')
  const path=approach
  for(const j of signs)plantedCheek(path,g,j)
  path.fill([[-49.44,91.22],[-42.143,78.053],[-40.471,78.364],[-40.882,91.226]],'banded',.071)
  path.fill([[-16.934,78.207],[-16.833,76.447],[-12.909,76.332],[-8.538,84.831],[-13.846,86.611]],'banded',.074)
  const mouth=edge(s,[-44.235,43.699],[-16.11,43.699])
  mouth.bar(0,10.482,-14.44,-.587,charcoal,.376)
  mouth.bar(22.551,mouth.w,-14.48,-.595,charcoal,.377)
  mouth.panel(.016,10.452,-13.381,-.576,'basalt',.397)
  mouth.panel(22.581,mouth.w-.082,-12.22,-.658,'basalt',.395)
  // The continuous upper facade spans the short portal below. Two
  // storeys intervene between the lintel and the roofed gallery.
  mouth.bar(10.338,22.723,-8.416,-.582,0x555459,.637,-.175,concrete,true)
  mouth.panel(10.38,22.633,-8.419,-5.846,'basalt',.502)
  mouth.panel(.008,mouth.w-.01,-5.818,-.622,'porcelain',.541)
  for(let j=0;j<7;j++){
    const x=1.028+3.97*j
    mouth.reveal(x,x+1.893,-4.774,-2.962,.111,0x95aab8,0x525757,2,.569)
  }
  mouth.bar(.07,mouth.w-.06,-5.978,-5.762,0xb5b3a9,.759,-.106)
  mouth.bar(10.317,22.712,-8.484,-8.258,0x66696a,1.213,-.19,stone,true)
  for(const x of [-33.975,-21.337])
    s.post(x,39.031,.548,10.227,-12.211,-.597,0x454746,0x545354)
  for(let i=0;i<5;i++)s.diffuser(-31.983+2.154*i,43.37,-8.495,.083,2.246,3.911,3.194,.47)
  // The two little hedge beds open out towards the main staircase.
  const tan=site(k,base,84.91)
  const apron=edge(tan,[28.81,53.275],[28.81,44.504])
  apron.panel(.09,8.722,.221,11.25,'terrazza',.039,0xf4eee1)
  apron.panel(.116,8.711,2.165,9.307,'hedge',.087)
  for(let i=0;i<7;i++){
    const u=1.047+1.116*i
    apron.panel(u-.106,u+.132,1.576,10.14,'louver',.145)
  }
  // Exposed side of the return stair.
  for(let j=0;j<36;j++){
    const x=3.194+j*15.764/36
    const top=5.38+6.204*(j+1)/36
    tan.panel([x,53.021],[x+.439,53.021],.079,top,'terrazza',0xf6f6ed)
  }
  tan.panel([18.937,53.282],[28.735,53.282],.229,11.526,'terrazza')
  tan.panel([19.167,53.319],[28.47,53.319],1.31,10.794,'hedge')
  k.passage('Minerva · road to B3 portal',g.q(-28.063,94.961,.125),path.q(-28.063,90.78,.071),
    path.q(-28.063,78.3,.06),path.q(-28.063,44.361,.06))
  k.flush('North entrance · flared cheek walls, planted approach and mural')
  k.art.area('North court')
}
