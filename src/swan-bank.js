// The curved return, belvedere and stone edge at the foot of Li Wen Hall.
// Roof and shore are registered separately, as the overhang hides the path.
import {signs,smooth,between} from './site.js'
import {room} from './community-rooms.js'
import {edge} from './envelope.js'
import {groundcover,gardenRock,flax} from './border.js'
import {flowers,sapling} from './horticulture.js'
import {randomStream} from './random.js'

const brown=0x814e36,rail=0x986341,cedar=0xc08e56,concrete=0x9b9184
const level=-6.203
function railing(d,a,b){
  const e=edge(d,a,b),n=Math.ceil(e.w/.156)
  e.bar(0,e.w,1.066,1.134,rail,.133,-.06,cedar)
  e.bar(0,e.w,.11,.175,brown,.093,-.04)
  for(let i=0;i<=n;i++){
    const w=i%10?.041:.091
    e.l.post(i*e.w/n,0,w,.061,i%10?.157:-.091,1.091,i%3?rail:0x875135)
  }
}

// Blend the inferred pond level into the coarse ground mesh. The broad
// grass slope ends at the sampled terrain, so the rocks have a bank
// beneath them even where the water surface masks the low DEM triangle.
function bank(s,g,loop,d){
  const {k,q}=s
  const profiles=loop.map(([x,z],i)=>{
    const a=loop[(i+loop.length-1)%loop.length],b=loop[(i+1)%loop.length]
    const [u,v]=d.uv(s.p(x,z))
    const l=k.dist(a,b),nx=(b[1]-a[1])/l,nz=(a[0]-b[0])/l
    const cut=z>-128.26||x<760.194&&z< -141.17&&z> -160.937
    const scale=cut?.266:u>0&&Math.abs(v)<2.292?.73:1
    const bank=t=>[x+nx*t*scale,z+nz*t*scale]
    const foot=bank(3.148)
    return [q(...bank(-.178),level-.172),q(...bank(.287),level+.086),
      q(...bank(1.12),level+.208),g.q(...foot,-.096)]
  })
  for(let i=0;i<profiles.length;i++){
    const a=profiles[i],b=profiles[(i+1)%profiles.length]
    for(let j=0;j<3;j++){
      const P=[a[j],b[j],b[j+1],a[j+1]]
      if(j===0)k.quad(...P,0x79653f)
      else k.art.put('lawn',P,P.map(([x,,z])=>[x/4,-z/4]),j===1?0xa9c67b:0xc6db9d)
    }
  }
}

export function shore(s,g){
  const {k}=s
  const pond=smooth([[756.395,-130.61],[759.352,-136.2],[758.677,-143.806],[758.431,-153.399],[758.557,-158.39],[760.891,-162.911],
    [773.42,-176.51],[792.19,-173.224],[799.73,-163.303],[798.871,-149.23],
    [800.191,-136.917],[798.881,-130.374],[796.791,-125.062],[790.912,-123.048],
    [786.573,-127.317],[771.032,-127.511],[764.959,-126.921],[763.608,-121.491],
    [756.809,-121.143]],4)
  s.base(pond,-8.697,level-.018,0x6a7567,0x7e9278)
  s.fill(pond,'reflection',level,0x95b989)
  s.path(pond,.374,'sand',level+.059,true,0xbeb9a4)
  // Join the exposed edge of the restaurant slab to the pond, through the
  // curved timber return. The water is lower than the dining-room floor.
  const wall=smooth([[754.276,-121.773],[756.982,-121.167],[763.518,-121.269],[764.011,-126.837],
    [773.114,-126.936],[785.677,-126.877],[786.709,-124.174],[790.239,-121.352],
    [795.227,-121.479],[798.484,-121.478],[802.816,-121.158]],3,false)
  for(let i=1;i<wall.length;i++){
    const e=edge(s,wall[i],wall[i-1])
    e.bar(-.076,e.w+.073,level-1.342,level+.322,concrete,.953,-.832)
    e.panel(.001,e.w-.002,level-.61,level+.303,'basalt',.127,0xe1dac7)
    e.bar(-.062,e.w+.048,level+.231,level+.368,0xc3b6a1,.516,-.292,0xc9c7b1)
  }

  const d=room(s,792.342,-140.42,.768,-6.027)
  bank(s,g,pond,d)
  d.post(.654,0,11.257,2.358,-1.993,0,brown)
  d.patch(.654,0,11.257,2.357,'oakDeck',.014)
  for(const j of signs)railing(d,[-4.926,1.104*j],[6.185,1.104*j])
  railing(d,[-4.941,-1.089],[-4.941,1.089])
  // Land the timber walk on a continuous plinth until the height field
  // meets the apron. A draped walk leads back to the stadium-side doors.
  d.post(9.878,0,7.251,2.597,-1.564,.096,concrete)
  d.patch(9.878,0,7.249,2.589,'granite',.105)
  const P=[d.p(13.317,0),s.p(804.448,-128.204),s.p(806.377,-121.817),
    s.p(806.119,-108.07),s.p(806.429,-95.266)]
  const walk=P.map(p=>g.uv(p))
  g.path(walk,2.539,'granite',.179)
  k.passage('Swan Lake · timber rail to Lakeview',d.q(-3.984,0,.018),d.q(6.176,0,.018),
    d.q(12.959,0,.105),...walk.map(p=>g.q(...p,.179)),g.q(803.68,-95.266,.223))
  const water=room(s,0,0,0,level),rng=randomStream(2469)
  for(let i=0;i<pond.length;i++){
    const [x,z]=pond[i],a=pond[(i+1)%pond.length]
    const [u,v]=d.uv(s.p(x,z))
    if((Math.abs(v)<2.852&&u>0)||z> -129.11||(x<761.23&&z< -142&&z> -161.5))continue
    const centre=between([x,z],a,.49)
    gardenRock(water,...centre,.338+rng()*.498,0xa99874)
    groundcover(water,x,z,2.951,1.361,.537+rng()*.567,16,.163)
    if(i%2)flax(water,...centre,1.189,.737)
    if(i%4===1)flowers(water,x,z,1.584,.53,.896,6)
  }
  for(const [i,[x,z]] of [[792.238,-123.047],[795.619,-123.814],[798.116,-124.473],
    [801.214,-124.734],[799.533,-127.477],[800.698,-137.639],[802.881,-138.421]].entries()){
    gardenRock(water,x,z,.586+i*.114)
    groundcover(water,x,z,i===4?2.38:3.251,1.554,.788,32,.143)
    if(i===2||i===4)sapling(water,x,z,1.311,.223,i)
  }
  for(let i=0;i<10;i++){
    const x=755+i*5.91,z=-177.8-6.838*Math.sin(i*.39)
    g.tree(x,z,3.72,.21+.071*(i%7))
  }
  for(const z of [-136.318,-148.284,-153.567,-159.986,-166.582])
    g.tree(803.781+1.214*Math.sin(z),z,3.092,.471,3)
}
