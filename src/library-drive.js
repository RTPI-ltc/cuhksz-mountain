// Library side road at the foot of Administration. The kerb, dashed
// centre line, trees and horn sign share the line used by the rider.
// VR 14 looks both ways from the main lane, facing the hillside mural.
import {site,lowerGrid,pi} from './site.js'
import {libraryDrive} from './avenue-drive.js'
import {turf} from './grade.js'
import {beam,column} from './spatial.js'
import {arrow} from './streetscape.js'
import {flax,groundcover} from './border.js'

const white=0xf1efe8,silver=0xadaba6,stone=0xaaa69e
const centre=v=>{
  const i=v<libraryDrive[8][1]?8:7
  const [x,z]=libraryDrive[i],[X,Z]=libraryDrive[i+1]
  return x+(X-x)*(v-z)/(Z-z)
}
const sat=x=>Math.min(1,Math.max(0,x))
const ease=t=>sat(t)**2*(3-2*sat(t))

function hornSign(g,u,v){
  const {k}=g
  const s=site(k,[...g.p(u,v),g.angle+1.108],g.y(u,v))
  column(s,0,0,.058,.09,6.971,silver,9,.049)
  const radius=.326,y=2.934
  const rim=(i,d)=>s.q(Math.cos(i*pi/16)*radius,d,y+radius*Math.sin(i*pi/16))
  for(let j=0;j<32;j++){
    k.quad(rim(j,.075),rim(j+1,.075),rim(j+1,.125),rim(j,.125),silver)
    k.triangle(rim(j,.074),rim(j+1,.074),s.q(0,.074,y),0x888987)
  }
  // The sign is round in plan. Fit a UV fan to the red rim.
  const key='Administration slope · horn sign'
  k.art.illustration(key,256,256,c=>{
    c.fillStyle='#fffdf9';c.fillRect(0,0,256,256)
    c.fillStyle='#292828';c.fillRect(48,112,56,26)
    c.beginPath();c.moveTo(86,132);c.lineTo(161,82);c.lineTo(161,161);c.fill()
    c.strokeStyle='#312f2d';c.lineWidth=7;c.beginPath()
    c.ellipse(98,142,39,22,0,0,2*pi);c.stroke()
    for(let j=0;j<3;j++){
      c.beginPath();c.arc(161,121,14+j*13,-.542,.542);c.stroke()
    }
    c.strokeStyle='#d43139';c.lineWidth=18;c.beginPath()
    c.arc(128,128,117,0,2*pi);c.moveTo(43,43);c.lineTo(213,213);c.stroke()
  })
  const uv=j=>[.5+.497*Math.cos(j*pi/16),.5+.497*Math.sin(j*pi/16)]
  for(let j=0;j<32;j++)k.art.put(key,[s.q(0,.128,y),rim(j,.128),rim(j+1,.128)],[[.5,.5],uv(j),uv(j+1)],0xffffff,[[0,1,2]])
  for(const h of [y-.17,y+.17])s.post(0,.064,.154,.062,h-.026,h+.026,0x676969)
}
function hillside(g){
  const {k}=g
  // Start at the inner face of the kerb and merge back into the surveyed
  // terrain along the upper edge. The driveway cuts a curved notch in front.
  const bank=site(k,lowerGrid,(u,v)=>{
    const x=u-centre(v)-3.389
    const width=ease(x/10.493)*(1-ease((x-12.933)/3.991))
    const span=ease((v+112.24)/18.63)*(1-ease((v+65.091-.232*x)/8.133))
    return g.y(u,v)+.127+.132*ease(x*2)+width*span*(3.361+.376*Math.sin(v*.379)+.169*Math.sin(u*.432))
  })
  const point=(i,j)=>[centre(-113.061+j*1.296)+3.411+i*1.008,-113.061+j*1.296]
  for(let i=0;i<17;i++)for(let j=0;j<46;j++){
    const uv=[point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j)]
    const height=t=>bank.y(...t)-.337*ease((t[1]+56.864)/2.432)
    turf(k,uv.map(p=>k.lift(g.p(...p),height(p))),uv,0xd2e894)
  }
  for(const [x,z,r] of [[539.019,-71.862,4.27],[543.392,-74.239,3.771],
    [545.691,-69.25,4.612],[546.16,-63.277,4.553],[543.772,-60.325,3.711],
    [546.045,-56.444,3.991],[541.267,-82.295,4.312],[538.023,-87.277,3.649],
    [546.14,-85.632,4.591],[537.442,-92.729,3.72],[543.246,-94.839,4.721],
    [540.994,-102.873,4.164],[536.696,-98.59,3.702],[539.2,-110.376,3.68]])
    bank.tree(x,z,r,.223+.104*(Math.round(r*9)%4),2,-.115)
  hornSign(g,535.115,-63.751)
}
function parking(g){
  const {k}=g
  const m=0x646265,t=0xe7e3d8
  const inner=[[534.304,-56.44],[535.549,-55.012],[537.016,-54.52],[549.528,-54.23],
    [550.168,-41.482],[550.937,-21.117],[536.003,-19.771],[534.7,-23.557]]
  g.fill(inner,'granite',.202,0xe6e6df)
  const bays=[[534.017,-55.934],[535.247,-54.631],[536.911,-54.176],[549.232,-53.897],
    [550.401,-21.559],[535.864,-20.377],[534.183,-23.633]]
  g.fill(bays,'asphalt',.222,0xccced1)
  for(let j=0;j<12;j++){
    const v=-53.384+2.686*j,x=546.337+.031*(v+53.38)
    g.stripe([x-2.667,v],[x+2.576,v-.17],.095,t,.245)
    if(j===11)break
    g.stripe([x+2.575,v-.162],[x+2.667,v+2.576],.095,t,.246)
    g.post(x+1.969,v+1.206,.163,1.661,.157,.341,m,m,-.034)
    for(const a of [-.57,.57])g.patch(x+1.969,v+1.206+a,.176,.271,0xf2be45,.345)
  }
  for(let j=0;j<9;j++){
    const v=-50.315+j*3.136,x=550.387+.047*(v+50.315)
    flax(g,x,v,.133,2.085+j%2*.68,0x57853f)
    if(j%3===0)g.tree(x,v+.981,2.881,.181,3)
  }
  // Triangular island: a short break at either end lets cars into the row.
  const K=[[534.403,-45.339],[535.241,-46.51],[536.393,-46.476],[537.441,-45.244],
    [537.863,-31.713],[537.222,-30.836],[535.536,-30.812],[534.734,-31.681]]
  g.fill(K,'hedge',.333,0xc7e5a2)
  for(let i=0;i<K.length;i++)g.kerb(K[i],K[(i+1)%K.length],.174,.156,.383,0x98948f,0xc8c1b5)
  groundcover(g,536.118,-38.591,2.406,14.512,.644,108,.311)
  g.tree(536.562,-43.197,2.83,.277,3)
  const f=site(k,[...g.p(536.274,-40.097),g.angle],g.y(536.274,-40.097))
  column(f,0,0,.091,.096,6.471,0x6d7274,12,.062)
  for(let i=0;i<7;i++){
    const q=j=>f.q(.74*(Math.cos(pi*j/14)-1),0,6.471+.811*Math.sin(pi*j/14))
    beam(k,q(i),q(i+1),.101,.102,0x65686c)
  }
  f.post(-1.035,0,1.048,.247,7.207,7.379,0x7d7d81)
  arrow(g,539.995,-43.127,pi*.49)
}
function grass(g){
  const {post}=g
  const near=v=>[centre(v)-3.562,v],far=v=>[centre(v)-5.994,v]
  const start=-103.863,end=-21.798
  const line=[start,-54.48,end]
  const aisle=line.map(v=>[centre(v)-4.849,v])
  g.path(aisle,2.689,'redPavers',.214,false,0xdfb5a8)
  for(let j=0;j<2;j++){
    const a=line[j],b=line[j+1]
    for(const point of [near,far])g.kerb(point(a),point(b),.125,.085,.243,stone,0xd2cdc4)
  }
  g.path([[526.265,-65.584],[512.359,-65.118],[508.83,-66.411],[502.121,-70.917]],
    1.871,'clay',.228,false,0xe6d5c2)
  g.path([[526.104,-64.974],[511.332,-64.865],[504.126,-67.923]],.216,'granite',.249)
  const S=[[499.723,-80.573],[513.047,-101.881],[520.539,-101.836],[523.76,-78.178],
    [524.967,-36.948],[525.934,-20.602],[511.49,-20.246],[485.615,-48.634],[492.674,-58.713],[500.194,-65.917]]
  g.fill(S,'lawn',.118,0xdce898)
  for(let j=0;j<12;j++){
    const v=-30.127-6.333*j
    g.tree(centre(v)-8.151,v,3.482+.632*Math.cos(j*.74),.174+(j%3)*.171,j%3?2:3)
    if(j%3===1)g.tree(513.718,v-.127,3.424,.147,2)
  }
  for(const [x,v,r] of [[505.18,-57.039,3.668],[511.527,-51.068,3.071],[498.077,-47.115,4.035],
    [501.041,-59.663,4.362],[507.768,-44.363,3.72],[502.615,-42.018,3.037],[515.714,-30.92,3.973],
    [489.618,-56.318,3.14],[508.883,-34.346,3.712]])g.tree(x,v,r,.38,2)
  // Timber lawn marker on the side facing the eastbound traffic.
  const x=524.259,z=-63.143
  post(x,z,.112,.114,.009,1.078,0x714931)
  post(x,z,.123,.431,.617,1.029,0x765634)
  g.sign([x+.071,z+.177],[x+.071,z-.177],.693,.974,'爱护草坪','',{fg:'#fff7bc',bg:'#805b41'})
  g.post(522.37,-92.9,.16,.13,-.24,2.26,0x7d7b73)
  g.k.passage('Library · red path past the lawn',...aisle.map(p=>g.q(...p,.22)))
}
export function libraryRoad(k){
  const g=site(k)
  k.art.area('Library · east drive')
  hillside(g)
  parking(g)
  grass(g)
  for(const [a,b] of [[-102.874,-54.386],[-54.386,-46.717],[-30.454,-24.381]]){
    const x=[centre(a)+3.404,a],z=[centre(b)+3.404,b]
    g.kerb(x,z,.143,.106,.277,stone,white)
    g.stripe([centre(a)+3.155,a],[centre(b)+3.155,b],.136,white,.24)
  }
  const side=[-103.74,-54.386,-24.731].map(v=>[centre(v)-3.12,v])
  g.path(side,.104,white,.237)
  arrow(g,centre(-56.06)+1.596,-56.06,-pi*.509)
  arrow(g,centre(-52.47)-1.52,-52.47,pi*.49,-1)
  arrow(g,centre(-86.582)+1.573,-86.582,-pi*.509)
  for(const a of [-55.84,-35.67,-78.254,-91.431]){
    const x=centre(a)+2.841
    g.patch(x,a,.633,1.229,0x4c4843,.221)
    for(let j=0;j<13;j++)g.patch(x,a+.085*(j-6),.558,.029,0x1f1e21,.233)
  }
  k.flush('Library · horn sign, grass bank and Administration car park')
}
