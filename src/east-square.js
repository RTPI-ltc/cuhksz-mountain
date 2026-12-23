// VR 4, 8 and 292. The two pedestrian gaps in the four stone uprights
// flank the name stone, separate from the vehicle entrance further north.
import {site,lowerGrid,smooth,signs,pi,arc} from './site.js'
import {column,beam} from './spatial.js'
import {metal,frame} from './envelope.js'
import {flowers} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
const white=0xf2f0e8,ash=0x8f9294,stone=0xcecbc7,amber=0xe7bc61

// Shallow grey-on-grey inlay. A hand-constructed outline and scroll stand
// in for the heraldic engraving. No photographic texture or official artwork.
function inlay(s){
  const p=([x,y])=>[793.24-y,15.253-x]
  const ring=(P,w=.114,dy=0,closed=false)=>{
    s.path(smooth(P,5,closed).map(p),w,0x83858a,.172+dy,closed)
  }
  for(const a of [1,.929]){
    const list=[[-3.73,3.78],[-3.62,-.45],[-2.51,-2.241],[0,-3.741],[2.51,-2.241],[3.62,-.45],[3.73,3.78]]
    s.path(list.map(([x,y])=>p([x*a,y*a])),a===1?.133:.068,ash,.18,true)
  }
  // Scroll folds and ribbon tails below the point of the shield.
  for(const j of signs){
    ring([[3.2*j,-2.232],[4.431*j,-3.584],[6.18*j,-3.97],[7.359*j,-4.97],
      [6.42*j,-4.973],[6.627*j,-5.55],[5.621*j,-5.33],[4.4*j,-4.86],[4.08*j,-3.54]],
    .121,.008)
    ring([[4.26*j,-3.32],[3.92*j,-2.12],[3.19*j,-2.18],[3.71*j,-4.74]],.121,.009)
    ring([[4.23*j,-3.249],[2.132*j,-4.184],[0,-4.428]],.138,.01)
    ring([[3.712*j,-4.744],[2.074*j,-5.857],[0,-6.11]],.132,.011)
  }
  for(let i=0;i<4;i++){
    const x=(i-1.5)*1.516
    const q=(a,b)=>s.q(...p([x+a,-5.238+.102*(x+a)**2+b]),.202)
    s.k.art.sign([q(-.593,-.613),q(.593,-.613),q(.593,.613),q(-.593,.613)],
      '博文約禮'[i],'',{fg:'#84868c',serif:true,font:'600'})
  }
  ring([[-2.82,2.381],[-1.4,2.896],[-.564,2.029],[-1.186,.984],[-.239,.081],[.747,.258],[1.592,1.781],[2.866,2.435]],.181,.014)
  ring([[-2.83,2.389],[-1.743,2.364],[-2.293,.981],[-1.817,-.713],[-.16,-1.079],[1.19,-.535],[2.06,.781],[2.868,2.414]],.143,.017)
  for(let j=0;j<3;j++){
    ring([[.119,.261+j*.4],[.674,1.277+j*.33],[1.25,2.367+j*.15],[2.69-.237*j,2.874+j*.136]],.118,.022+j*.002)
    ring([[-2.62-.209*j,.715+j*.403],[-2.46-j*.257,-.617],[0,-1.426-j*.359],[2.241+.34*j,-.29+j*.216]],.107,.023+j*.002)
  }
}
function upright(g,u,v,h){
  const f=site(g.k,[...g.p(u,v),g.angle],g.y(u,v))
  // Narrow vertical seam, alternating stone courses and projecting arm.
  const c=0xd8d6d1
  for(const j of signs){
    const z=j*.196
    f.post(0,z,.847,.383,-.291,h,c,white)
    f.post(j*.088,z,.934,.376,h-2.344,h-.02,0xd2d0cb,white)
    f.post(j*1.19,z*.19,2.21,.344,h-2.709,h-2.107,0xe0dedb,white,0,true)
    f.panel([-.429,j*.388],[.429,j*.388],.203,h-2.401,'porcelain')
    for(let i=0;i<7;i++){
      const y=.662+i*1.207
      f.panel([j*.429,-.383],[j*.429,.383],y,y+.012,0x979796)
    }
    const disk=arc(0,h-1.096,.092,.092,0,pi*2,10)
    for(let i=0;i<disk.length;i++){
      const point=([z,y])=>f.q(j*.576,z,y)
      g.k.triangle(point([0,h-1.096]),point(disk[i]),point(disk[(i+1)%disk.length]),0x5e6161)
    }
  }
  f.post(0,0,.83,.776,.027,h-.037,0x9f9d97)
}
function lattice(g,x,start,end,n){
  const {k}=g
  for(let i=0;i<=n;i++){
    const z=start+(end-start)*i/n
    g.post(x,z,.096,.114,.216,1.78,frame)
    if(i===n)continue
    const v=start+(end-start)*(i+1)/n
    for(const j of signs)beam(k,g.q(x+.034*j,z,j>0?.572:1.547),
      g.q(x+.034*j,v,j>0?1.547:.572),.044,.046,0x3a3c3a)
    if(i%2===0)g.post(x,z,.287,.181,.132,.338,0x262828)
  }
}
function crossing(g){
  g.patch(809.872,31.18,7.097,90.44,'asphalt',.194)
  for(const x of [806.396,813.347]){
    for(const [z,d] of [[1.03,8.976],[41.236,70.941]])g.patch(x,z,.134,d,white,.222)
    g.kerb([x+(x<809?-.14:.14),-4.78],[x+(x<809?-.14:.14),3.188],.173,.053,.274,0xc3c0bc)
    g.kerb([x+(x<809?-.14:.14),7.03],[x+(x<809?-.14:.14),72.11],.173,.057,.268,0xc3c0bc)
  }
  for(let j=0;j<8;j++)g.patch(806.903+j*.846,4.863,.437,3.605,white,.248)
  for(let j=0;j<13;j++)g.patch(809.883,8.358+5.352*j,.098,2.407,amber,.236)
  for(let j=0;j<3;j++)g.patch(811.693,9.101+.884*j,3.187,.212,white,.233)
  g.patch(808.034,15.307,.144,3.443,white,.238)
  g.fill([[808.019,17.396],[807.695,16.411],[808.401,16.411]],white,.239)
  g.patch(811.617,15.354,.143,3.161,white,.234)
  for(const j of signs){
    const h=811.617
    g.path([[h,15.389],[h+j*.563,14.779],[h+j*.563,14.301]],.124,white,.241)
    g.fill([[h+j*.563,13.311],[h+j*.226,14.474],[h+j*.913,14.474]],white,.247)
  }
}

export function eastSquare(g){
  const {k}=g,low=site(k,lowerGrid,54.24)
  k.art.area('East Gate square')
  low.patch(791.19,15.47,25.51,38.39,'granite',.14)
  low.patch(791.48,15.236,22.471,29.74,'ash',.154,0xe1dedf)
  inlay(low)
  g.patch(804.941,16.819,2.813,42.771,'granite',.167)
  g.patch(819.18,15.21,11.379,37.194,'granite',.175)
  g.patch(828.341,15.21,7.963,34.917,'granite',.183)
  crossing(g)
  for(const z of [1.741,7.964,20.591,26.943])upright(g,816.941,z,10.369)
  // Low hedge between the two open pedestrian routes. The text faces
  // outwards. Panorama 4 sees only the plain back of this stone.
  for(const [z,d] of [[14.258,12.313],[32.618,10.45],[-1.634,5.816]]){
    g.post(818.831,z,4.43,d,-.357,.447,0x506633)
    g.patch(818.821,z,4.412,d,'hedge',.458,0xd6ebba)
    for(let i=0;i<Math.floor(d/1.173);i++)
      flowers(g,817.691,z-d*.5+.63+i*1.173,1.706,1.29,.477,7,[0x70913a,0x768340,0x42562b])
  }
  g.post(819.49,14.237,1.12,8.662,.238,1.672,0xb5aba2,stone)
  g.panel([818.913,9.934],[818.913,18.54],.439,1.666,'porcelain',0xd4cec2)
  g.sign([820.077,18.247],[820.077,10.222],.61,1.543,'香港中文大学（深圳）','THE CHINESE UNIVERSITY OF HONG KONG, SHENZHEN',
    {serif:true,fg:'#6b5035'})
  lattice(g,821.63,7.69,20.967,24)
  lattice(g,821.63,27.241,35.956,17)
  lattice(g,821.63,-4.317,1.533,11)
  for(const v of [4.863,23.51]){
    const a=817.889
    for(const j of signs)column(g,a,v+j*2.281,.124,.159,.953,metal,9)
    k.passage('East Gate pedestrian entrance',g.q(830.04,v,.185),g.q(803.11,v,.171),low.q(783.36,v,.157))
  }
  // White booth with cantilever roof immediately inside the northern pair.
  g.post(817.691,-2.841,4.012,5.135,-.52,2.741,0xddd6c7)
  g.post(817.432,-2.809,5.036,5.911,2.737,2.941,stone,white,0,true)
  g.panel([815.665,-4.687],[815.665,-.927],1.141,2.643,'glass')
  g.panel([816.217,-.263],[818.924,-.263],1.097,2.62,'glass')
  g.post(816.75,.384,.395,.421,.139,1.183,metal)
  g.post(817.766,.196,.126,.123,.189,1.933,frame)
  g.post(817.766,.178,.263,.221,1.82,2.037,frame)
  for(const [x,z,r] of [[818.449,29.69,3.22],[821.82,36.008,4.036],[823.76,43.33,2.951]])g.tree(x,z,r,.456)
  parkedBikes(g,[827.601,-46.491],[827.492,-40.649],8,.188,6,[3,5])
}
