import {site,lowerGrid,pi,signs} from './site.js'
import {metal,milk} from './envelope.js'
import {beam} from './spatial.js'
import {featherPalm} from './palms.js'
import {pebble} from './residences.js'
import {clippedTree,flowers,topiary,sapling} from './horticulture.js'

// This is one T-shaped deck with a short path running along the hedge.
// Work in the garden's own frame so the grilles meet the board edges.
export const deckOrigin=[52.821,-53.212,.03423]
const parkingAngle=deckOrigin[2]
export const parkingPoint=(u,v)=>[deckOrigin[0]+u*Math.cos(parkingAngle)-v*Math.sin(parkingAngle),
  deckOrigin[1]+v*Math.cos(parkingAngle)+u*Math.sin(parkingAngle)]

function woodenBoxes(f){
  const {k,q}=f
  for(let i=-18;i<=18;i++){
    if([-1,9,-12].includes(i))continue
    const z=i*1.061-.455,x=4.764
    f.post(x,z,.628,.924,.232,.574,0x6d443b,0x43352a)
    for(const dir of signs){
      for(const dy of [.259,.491])f.post(x+dir*.32,z,.044,.964,dy,dy+.074,0x512f2b)
      for(const v of [-.414,-.203,0,.203,.414])f.post(x+dir*.316,z+v,.047,.051,.242,.581,0x4b2d26)
    }
    const H=1.446+Math.sin(i*1.53)*.223
    for(const dir of signs)
      beam(k,q(x,z-.085,.564),q(x+.151*dir,z+.26*dir,H),.028,.025,0x795133)
    flowers(f,x,z,.65,.92,H,18,[0x883838,0x96204b,0xcc5370,0xcc819d])
  }
}

export function garden(k){
  const g=site(k),s=site(k,lowerGrid,56.4)
  const f=site(k,[...g.p(deckOrigin[0],deckOrigin[1]),g.angle+deckOrigin[2]],56.4)
  // The brick court continues under the ground-floor arcade.
  f.patch(12.422,-.239,16.257,55.968,'redPavers',.184,0xe9d4dc)
  f.patch(30.913,-1.119,10.781,55.225,'redPavers',.196,0xe2d4db)
  f.patch(-4.824,-.882,18.681,50.53,'lawn',.236,0xdbd39a)
  const board=(x,z,w,d,h)=>f.patch(x,z,w,d,'flutedDeck',h,0xf3eeeb,pi/2)
  board(-4.078,.209,9.12,16.701,.261)
  board(.948,.297,22.18,5.893,.268)
  for(const z of [-9.172,-4.279,4.713,7.732]){
    f.patch(.951,z,5.886,.017,0x5c4740,.274)
  }
  f.patch(2.428,.315,.018,22.18,0x664a3e,.278)
  f.patch(-7.521,.204,.02,8.98,0x664a3e,.278)
  for(const z of [-10.711,11.374]){
    f.post(3.795,z,.206,.176,.159,3.697,metal)
    f.post(3.795,z,.172,.183,1.045,3.648,0xf2ebe0)
  }
  for(const z of [-4.121,4.429]){
    f.post(3.783,z,.197,.243,.168,3.802,0xaba4a2)
    f.post(3.783,z,.201,.192,.81,3.674,0xe8e4e4)
  }
  for(const z of [-4.702,4.961]){
    f.post(-1.702,z,.158,.146,.11,.851,metal)
    f.post(-1.702,z,.214,.21,.818,.957,0xe5e3df)
    f.post(-1.702,z,.267,.278,.952,1.012,0x696969)
  }
  // Green outdoor exercise stations in the recessed end of the deck.
  for(const dir of signs){
    const x=-8.119,z=dir*2.976
    for(const v of [-.416,.416])f.post(x,z+v,.147,.138,.259,.617,0x343c3b)
    for(let j=0;j<4;j++)f.post(x-.294+j*.163,z,.132,1.583,.583,.664,0x265e4d)
    f.post(x-1.131,z-dir*1.269,.172,.167,.254,2.426,0x216455)
    f.post(x-1.131,z-dir*1.269,.207,.204,2.398,2.583,0xa0924a)
    beam(k,f.q(x-1.131,z-dir*1.269,1.711),f.q(x-.475,z,1.189),.079,.081,0x2d6856)
  }
  f.post(-12.728,.141,1.156,12.449,.099,1.146,0x395a29)
  f.patch(-12.728,.141,1.173,12.459,'hedge',1.149)
  for(const j of signs){
    f.patch(-8.521,j*5.389,7.812,1.672,'hedge',.835)
    f.post(-8.521,j*5.389,7.766,1.67,.205,.816,0x405324)
  }
  for(const [x,z,r] of [[-6.122,-8.855,3.503],[-6.337,-12.953,4.408],[-14.543,-4.385,3.096],
    [-15.964,1.217,3.782],[-15.117,6.203,3.586],[-9.651,10.137,3.223]]){
    f.tree(x,z,r,.326,2,.163)
  }
  for(let j=0;j<13;j++){
    const z=-4.775+j*.814
    topiary(f,-13.091,z,1.093,.596+.239*Math.sin(j*1.986),0x889549)
    if(j%3===1)sapling(f,-13.547,z,1.089,.267,j)
  }
  for(let i=0;i<6;i++){
    const x=-7.11+Math.sin(i*2.37)*3.6,z=21.071-i*2.369
    pebble(f,x,z,.18,.77,.629,.539,0x7f7770,.21,i*2.3,10)
    if(i%2)flowers(f,x+1.981,z,2.284,2.14,.778,18,[0xe9ba46,0xe8c2cc,0xda8362])
    if(i<4)f.tree(x,z,1.734+i*.176,.248,3)
  }
  for(let j=0;j<6;j++){
    const z=-14.236-j*2.436
    f.tree(-5.916+1.768*Math.sin(j*4.853),z,4.499-.443*(j%3),.191+.047*j)
  }
  for(let i=-13;i<=13;i++)f.patch(7.728,i*1.961,4.946,.037,0xe1d3ba,.214,0xffffff,-.024)
  woodenBoxes(f)
  // Small laying-out slab and tactile line across the alley to Le Tian.
  s.patch(53.171,-86.032,26.181,7.876,'redPavers',.218,0xe7d7e3,.058)
  for(let j=0;j<10;j++){
    const x=36.944+j*2.641,z=-86.177+(x-44)*.069
    s.stripe([x+.112,z-2.59],[x-.189,z+2.531],.042,0xd8c7b3,.23)
  }
  s.patch(48.563,-81.387,25.423,2.043,'lawn',.226,0xdce1b4,.061)
  for(let j=0;j<7;j++){
    const x=36.307+j*3.534,z=-82.082+j*.238
    featherPalm(s,x,z,8.896+Math.sin(j)*.619,307+j,1.05)
    if(j%2===1)s.post(x+1.389,z,.208,.211,-.31,3.459,milk)
  }
  for(let j=0;j<6;j++)featherPalm(s,39.653+j*.23,-75.124+j*6.837,8.964+.49*Math.sin(j),526+j,1.023)
  s.stripe([62.692,-28.025],[64.471,-81.185],.448,'tactile',.247)
  s.stripe([89.217,-28.781],[91.136,-81.857],.055,0xffebcb,.213)
  for(const x of [85.169,88.319])clippedTree(s,x,-86.626,.831,.132)
  // Route checks cover both directions, including the change from deck to pavers.
  k.passage('Zhi Ren · garden',f.q(-5.88,.241,.267),f.q(.751,.241,.272),
    f.q(3.495,-1.516,.269),f.q(5.261,-1.516,.209),f.q(6.139,-.917,.201),f.q(14.937,.241,.194))
  k.passage('Zhi Ren · deck centre',f.q(0,0,.267),f.q(.751,.241,.272))
  k.passage('Zhi Ren · promenade',f.q(.943,-10.73,.271),f.q(.939,10.971,.27))
  k.flush('Zhi Ren · wooden deck, potted flowers and green exercise equipment')
}
