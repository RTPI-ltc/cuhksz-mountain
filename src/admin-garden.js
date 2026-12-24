// VR 11, looking both ways from the landing. The trail turns between
// two short flights to an open, round pavilion. Dimensions are inferred
// from the stair proportions and the corners of the administration block.
import {turf} from './grade.js'
import {arc,pi,lowerGrid,site,between} from './site.js'
import {column,beam} from './spatial.js'
import {edge} from './envelope.js'
import {clippedTree,flowers,sapling} from './horticulture.js'
import {gardenRock,groundcover,flax} from './border.js'

const stairStone=0xb9b9b9,pearl=0xdad8d1,red=0x8f382f,gilt=0xc88a5b
const deck=4.429,gazebo=7.284
const gx=592.048,gz=-76.167
function roundHouse(s){
  const {k,q}=s
  const circle=(r,h)=>s.base(arc(gx,gz,r,r,0,pi*2,32),h-.264,h,stairStone,pearl)
  const section=(angle,r)=>[gx+r*Math.cos(angle),gz+r*Math.sin(angle)]
  const P=(a,r,h)=>q(...section(a,r),gazebo+h)
  const n=48,d=2*pi/n,black=0x39383a
  s.base(arc(gx,gz,2.927,2.927,0,2*pi,32),5.974,gazebo-.352,stairStone)
  for(let i=0;i<3;i++)circle(3.048-.332*i,gazebo-.151*(2-i))
  for(let j=0;j<6;j++){
    const a=(j/3+.067)*pi
    const b=a+pi/3,c=section(a,2.142)
    column(s,...c,.241,gazebo,gazebo+.128,0x807978)
    column(s,...c,.199,gazebo+.128,gazebo+3.398,red,12,.17)
    const e=edge(s,c,section(b,2.142))
    e.bar(.01,e.w-.01,gazebo+2.426,gazebo+2.517,red,.137,-.068)
    e.bar(.03,e.w-.03,gazebo+3.017,gazebo+3.138,red,.137,-.068)
    const y=gazebo+2.761
    for(let t=0;t<5;t++){
      const x=.175+.363*t
      for(const m of [1,-1]){
        e.bar(x+.129+.156*m-.017,x+.129+.156*m+.016,y-.217,y+.217,gilt,.057,-.017)
        e.bar(x-.022,x+.291,y+.207*m-.013,y+.207*m+.013,gilt,.057,-.017)
        e.bar(x+.116,x+.146,y+.104*m-.067,y+.104*m+.067,gilt,.055,-.012)
        e.bar(x+.13+.08*m-.081,x+.13+.08*m+.081,y-.101*m-.016,y-.101*m+.012,gilt,.059,-.012)
      }
    }
    beam(k,P(a,.073,3.384),P(a,3.161,3.526),.143,.173,red)
  }
  s.base(arc(gx,gz,2.297,2.297,0,pi*2,36),gazebo+3.087,gazebo+3.581,0x80352c,red,true)
  s.base(arc(gx,gz,3.241,3.241,0,pi*2,n),gazebo+3.47,gazebo+3.639,0x784035,black,true)
  // Separate rolls and pans over the concave tiled roof. A short drip
  // projects past the wooden rim where each joint meets the eaves.
  const R=[[3.29,3.673],[2.88,3.628],[1.83,3.718],[.88,3.965],[.314,4.395],[.174,4.637]]
  for(let j=0;j<n;j++){
    const a=d*j,b=a+d
    for(let i=1;i<R.length;i++){
      const [r,h]=R[i-1],[t,y]=R[i]
      k.quad(P(a,r,h),P(b,r,h),P(b,t,y),P(a,t,y),j%3===2?0x464442:0x514f48)
      beam(k,P(a,r,h+.012),P(a,t,y+.012),.034*r+.015,.103,0x696963,.034*t+.015,.094)
    }
    beam(k,P(a,3.251,3.661),P(a,3.327,3.677),.164,.144,black)
  }
  for(const [h,t,r,w] of [[4.467,4.628,.325,.184],[4.63,4.713,.131,.254],[4.71,4.861,.241,.117],
    [4.856,5.019,.092,.191],[5.014,5.243,.194,.226],[5.24,5.38,.226,.027]])
    column(s,gx,gz,r,gazebo+h,gazebo+t,black,12,w)
  s.base(arc(gx,gz,.084,.084,0,pi*2,9),gazebo+5.31,gazebo+5.381,black)
  k.flush('Administration · round pavilion, red columns and lattice')
}

// Each section gives a plan position and a number of risers. The terrain
// is rolled into the new stair profile, then tapered into the existing DEM.
const path=[[604.318,-62.362,0],[602.89,-64.537,0],[601.537,-65.986,5],
  [599.204,-67.784,0],[597.786,-68.739,4],[595.741,-70.017,0],
  [594.012,-71.079,5],[589.789,-73.814,0],[589.409,-75.207,0]]
const rise=(gazebo-.448-deck)/14
const levels=[]
for(const [x,z,n] of path)levels.push([x,z,(levels.at(-1)?.[2]??deck)+n*rise])
const grade=(x,z)=>{
  let b=levels.at(-1)[2],m=3000
  for(let i=1;i<levels.length;i++){
    const a=levels[i-1],c=levels[i],dx=c[0]-a[0],dz=c[1]-a[1]
    const t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)))
    const d=between(a,c,t),r=Math.hypot(x-d[0],z-d[1])
    if(r<m){m=r;b=d[2]}
  }
  return [b,m]
}
const clamp=t=>Math.max(0,Math.min(t,1))
function lawn(s){
  const datum=s.y(0,0)
  const ground=(x,z)=>{
    const [b,r]=grade(x,z),h=s.k.at(...s.p(x,z))-datum
    const hill=deck+Math.max(0,-62.1-z)*.164+.033+Math.cos(.37*x)*.25
    const ht=b-.089+(hill-b+.045)*clamp((r-.514)*.268)
    const blend=clamp(Math.min((x-580.4)/2.92,(623-x)/6.77,(z+93.18)/6.69))
    const mound=(1.274*Math.exp(-.039*(x-605)**2-.039*(z+73.86)**2)+
      1.793*Math.exp(-.013*(x-597.891)**2-.077*(z+82.03)**2))*clamp((r-.81)*.63)
    const level=Math.max(h+.067,ht+mound)
    return (level-h+.22)*blend+h-.22
  }
  const Y=(x,z)=>datum+ground(x,z)
  const bank=site(s.k,lowerGrid,Y)
  for(let i=0;i<52;i++)for(let j=0;j<39;j++){
    const x=580.391+.824*i,z=-62.29-j*.804
    const P=[[x,z-.804],[x,z],[x+.824,z],[x+.824,z-.804]]
    turf(s.k,P.map(t=>bank.q(...t)),P,0xe7f5b8)
  }
  return bank
}

function gardenStairs(s){
  const {k,patch,post}=s
  for(let i=1;i<levels.length;i++){
    const a=levels[i-1],b=levels[i],n=path[i][2]
    const r=Math.atan2(b[1]-a[1],b[0]-a[0]),run=Math.hypot(b[0]-a[0],b[1]-a[1])/(n||1)
    if(n===0){
      const [x,z]=between(a,b,.5),h=b[2]+.011*(i%3)
      post(x,z,run+.47,1.384,h-.693,h-.019,stairStone,pearl,r)
      patch(x,z,run+.47,1.379,'granite',h+.018,0xf8f9fc,r)
    }
    for(let t=0;t<n;t++){
      const [x,z]=between(a,b,(t+.5)/n),h=a[2]+(t+1)*rise
      post(x,z,run+.002,1.408,h-.561,h-.022,0x908e8d,pearl,r)
      patch(x,z,run+.001,1.408,'granite',h+.014,0xf3f5fc,r)
      const [u,v]=between(a,b,(t+.145)/n)
      patch(u,v,.077,1.394,t===n-1||t===0?0xe5b544:0xe0dfdb,h+.026,0xffffff,r)
    }
  }
  k.passage('Administration · across to the garden',s.q(595.53,-47.01,4.447),s.q(604.29,-47.468,deck))
  k.passage('Administration hillside pavilion',s.q(604.29,-47.468,deck),...levels.map(p=>s.q(...p)),s.q(gx,gz,gazebo))
}

export function rearGarden(s){
  const {k,post,patch}=s
  k.art.area('Administration slope')
  post(597.452,-59.126,28.841,6.387,1.37,4.388,0x858781)
  patch(597.452,-59.132,28.842,6.387,'granite',4.411,0xfffcf3)
  for(const [x,z,w,d] of [[597.57,-59.547,28.68,.422],[605.852,-59.118,.468,6.161]])
    patch(x,z,w,d,'slate',4.474,0xffddcc)
  for(const [x,z,w,d] of [[588.114,-62.45,9.973,.893],[596.935,-62.467,7.61,.879],[609.256,-62.39,4.873,.854]]){
    post(x,z,w,d,2.56,deck+.215,0x56603c)
    patch(x,z,w,d,'hedge',deck+.241)
    for(let i=0;i<w;i++)flax(s,x-w/2+i+.37,z,deck+.196,i%2?.592:.826,0x823e40)
  }
  const bank=lawn(s)
  gardenStairs(s)
  roundHouse(s)
  const positions=[[601.782,-68.932,.619],[605.629,-69.148,.533],
    [590.948,-71.581,.553],[595.131,-79.277,1.12],[596.548,-78.928,.538]]
  for(const [x,z,r] of positions){
    gardenRock(bank,x,z,r)
    flowers(bank,x-.13,z+.693*r,r*1.44,.73*r,.154,17,[0xd9c5ef,0xbdb7e3,0xa89bcf,0xe6dbea])
  }
  for(const [x,z,w,d] of [[609.4,-66.714,5.41,5.62],[606.38,-65.18,2.81,1.33],
    [585.18,-69.454,4.69,6.77],[593.651,-66.709,3.53,2.04],
    [603.78,-70.076,2.02,1.38],[598.754,-76.036,5.848,1.329]]){
    groundcover(bank,x,z,w,d,.648,Math.ceil(w*d*5))
  }
  for(const [x,z,h] of [[584.82,-66.819,1.967],[586.426,-70.634,1.279],[604.974,-71.518,1.115]]){
    clippedTree(bank,x,z,h,-.278)
  }
  for(const [x,z] of [[593.943,-73.263],[585.99,-76.517],[599.466,-70.057]]){
    bank.post(x,z,.104,.083,-.188,.34,0x394342)
    bank.post(x,z,.327,.211,.27,.488,0x323538,0xd2d9bd,.43)
  }
  // Keep full crowns on the garden side of the portrait wall.
  // Keep the inner side of the stairs low and open towards the grassy crest.
  for(const [x,z,r] of [[585.828,-78.09,2.971],[585.906,-73.998,3.089],[585.023,-68.979,2.738],
    [614.735,-71.142,3.963],[616.35,-66.717,3.84],[622,-75.33,4.81],[610,-80.77,3.301]])
    bank.tree(x,z,r,.18,2,-.074)
  for(const [x,z,r] of [[593.765,-81.803,1.123],[599.622,-85.18,.924],[605.33,-80.03,1.17],
    [606.448,-82.03,.96],[609.97,-77.611,1.126]])sapling(bank,x,z,r,-.027,x*.75)
  for(let i=0;i<13;i++){
    const x=583.771+.84*Math.sin(i*.81),z=-65.574-.921*i
    groundcover(bank,x,z,2.127,1.82,1.28,18,-.134)
  }
  k.flush('Administration · yellow nosings, stone path and garden slope')
  k.art.area('Administration')
}
