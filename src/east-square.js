// VR 4, 8 and 292. The two pedestrian gaps in the four stone uprights
// flank the name stone, separate from the vehicle entrance further north.
import {site,lowerGrid,smooth,signs,pi,arc} from './site.js'
import {column,beam} from './spatial.js'
import {raised} from './cast-type.js'
import {metal,frame,edge} from './envelope.js'
import {flowers} from './horticulture.js'
import {eastWalks} from './east-gate-walk.js'
import {parkedBikes} from './bike-park.js'
const white=0xf2f0e8,ash=0x8b8c8e,stone=0xcecbc7

// Shallow grey-on-grey inlay. A hand-constructed outline and scroll stand
// in for the heraldic engraving. No photographic texture or official artwork.
function inlay(s){
  const p=([x,y])=>[791.766-y*.933,16.268-x*1.054]
  const ring=(P,w=.114,dy=0,closed=false)=>{
    s.path(smooth(P,5,closed).map(p),w,0x787880,.192+dy,closed)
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
    const x=(i-1.5)*1.943
    const q=(a,b)=>s.q(...p([x+a,-5.238+.086*(x+a)**2+b]),.202)
    s.k.art.sign([q(-.777,-.766),q(.777,-.766),q(.777,.766),q(-.777,.766)],
      '博文約禮'[i],'',{fg:'#64646a',serif:true,font:'600'})
  }
  ring([[-2.82,2.381],[-1.4,2.896],[-.564,2.029],[-1.186,.984],[-.239,.081],[.747,.258],[1.592,1.781],[2.866,2.435]],.225,.014)
  ring([[-2.83,2.389],[-1.743,2.364],[-2.293,.981],[-1.817,-.713],[-.16,-1.079],[1.19,-.535],[2.06,.781],[2.868,2.414]],.219,.017)
  for(let j=0;j<3;j++){
    ring([[.119,.261+j*.4],[.674,1.277+j*.33],[1.25,2.367+j*.15],[2.69-.237*j,2.874+j*.136]],.185,.022+j*.002)
    ring([[-2.62-.209*j,.715+j*.403],[-2.46-j*.257,-.617],[0,-1.426-j*.359],[2.241+.34*j,-.29+j*.216]],.172,.023+j*.002)
  }
}
function upright(g,u,v,h){
  const f=site(g.k,[...g.p(u,v),g.angle],g.y(u,v))
  // Narrow vertical seam, alternating stone courses and projecting arm.
  const c=0xbab9b8
  for(const j of signs){
    const z=j*.196
    f.post(0,z,.847,.383,-.291,h,c,white)
    f.post(j*.088,z,.934,.376,h-2.344,h-.02,0xb8b7b5,white)
    f.post(j*1.19,z*.19,2.21,.344,h-2.709,h-2.107,0xbdbcb9,white,0,true)
    f.panel([-.429,j*.388],[.429,j*.388],.203,h-2.401,'gateGranite',0xeeeeec)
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
// Oblique exterior view at the eastern entrance. The university name on
// this side is a single line of traditional Chinese. The lettering follows
// the slope of the five granite slabs. The plinth flares out at both ends.
function inscription(g){
  const {k}=g,z=15.632,base=site(k,lowerGrid,g.y(818.023,z))
  const q=(x,v,h)=>base.q(x,z+v,h)
  const a=q(817.445,-5.046,.182),b=q(819.063,-5.046,.182)
  const c=q(819.063,5.046,.182),d=q(817.445,5.046,.182)
  const A=q(817.445,-4.325,1.582),B=q(818.02,-4.325,1.582)
  const C=q(818.02,4.325,1.582),D=q(817.445,4.325,1.582)
  k.quad(c,b,B,C,0x414348)
  k.quad(a,d,D,A,0x9d9b96)
  k.quad(b,a,A,B,0x48494a)
  k.quad(d,c,C,D,0x48494a)
  k.quad(D,C,B,A,0xb1afa8)
  const e=edge(base,[818.729,z+4.33],[818.729,z-4.33])
  const slope=.5,n=Math.sqrt(1+slope*slope)
  const pt=(u,d,h)=>e.l.q(u,d/n-slope*(h-.644),h+d*slope/n)
  for(let i=0;i<5;i++){
    const l=i*1.732+.006,r=l+1.72
    const p=(u,d,h)=>pt(u,d,h)
    const face=(y,Y,d)=>[p(l,d,y),p(r,d,y),p(r,d,Y),p(l,d,Y)]
    k.art.skin('gateGranite',face(.632,1.545,0),1.72,1.027)
    k.quad(...face(1.545,1.616,.013),0xd8d2c9)
    k.quad(p(l,0,.632),p(r,0,.632),p(r,-.145,.632),p(l,-.145,.632),0x626063)
    k.quad(p(l,.013,1.616),p(r,.013,1.616),p(r,-.139,1.616),p(l,-.139,1.616),0xe2dcd4)
    for(const u of [l,r])k.quad(p(u,0,.632),p(u,0,1.617),p(u,-.139,1.617),p(u,-.139,.632),0x716d6c)
  }
  const relief={l:{q:pt,k}}
  const letters=[
    [.484,1.113,.852,1.367],[1.568,2.202,.902,1.358],[2.64,3.206,.686,1.366],
    [3.584,4.219,.955,1.342],[4.612,5.183,.921,1.363],[5.539,6.094,.836,1.393],
    [6.387,6.545,.863,1.358],[6.711,7.252,.918,1.357],[7.413,7.912,.95,1.333],[8.031,8.177,.856,1.361]]
  letters.forEach((row,i)=>raised(relief,'香港中文大學（深圳）'[i],...row,.002,.052,0xe1ba6d,0x634527,
    600,'"Kaiti TC","Kaiti SC",STKaiti,KaiTi,DFKai-SB,"Songti TC",serif'))
  // A low front hedge and a row of individual ground lights leave the sign clear.
  for(let i=0;i<9;i++){
    flowers(base,819.48,z+(i-4)*1.259,.795,1.29,.462,16,[0x788d38,0x91a449,0x657732,0xa7b83c,0x718732,0x939f45,0xbc5a37])
    const v=z+(i-4)*1.064
    base.post(819.972,v,.127,.157,.164,.284,frame)
    k.quad(base.q(819.887,v+.074,.305),base.q(819.887,v-.074,.305),
      base.q(820.043,v-.074,.396),base.q(820.043,v+.074,.396),0xc2c4c3)
    base.post(820.047,v,.028,.159,.186,.394,metal)
  }
}
function crossing(g){
  const left=803.993,right=811.243,mid=(left+right)/2,amber=0xd5aa63
  g.patch(mid,31.18,right-left+.084,90.44,'asphalt',.198)
  // The kerbs open only where the pedestrian paving meets the crossing.
  for(const x of [left,right]){
    const u=x+(x<mid?-.124:.124)
    for(const [z,Z] of [[-4.246,4.632],[8.256,72.624]]){
      g.patch(x,(z+Z)/2,.114,Z-z,white,.274)
      g.kerb([u,z],[u,Z],.192,.032,.274,0xb8b8b3,0xcccac7)
    }
  }
  for(let j=0;j<8;j++)g.patch(left+.443+j*.907,6.436,.421,3.626,white,.278)
  for(let j=0;j<12;j++)g.patch(mid,13.516+5.193*j,.091,2.343,amber,.254)
  for(let j=0;j<3;j++)g.patch(809.487,9.015+.947*j,3.195,.226,white,.266)
  // In 4b the near lane points towards the teaching wing. The far lane
  // has an additional return arrow curving away from the name stone.
  g.patch(805.594,15.662,.139,1.839,white,.261)
  g.fill([[805.594,17.505],[805.358,16.376],[805.835,16.376]],white,.269)
  g.patch(809.614,15.452,.148,4.649,white,.26)
  g.fill([[809.614,12.797],[809.263,13.994],[809.939,13.994]],white,.266)
  const turn=arc(809.273,15.527,.533,.686,-pi/2,pi/2,18)
  g.path([[809.615,14.086],...turn,[808.579,16.227],[808.231,15.999]],.129,white,.269)
  g.fill([[808.343,16.304],[807.911,15.648],[808.619,15.993]],white,.277)
}

export function eastSquare(g){
  const {k}=g,low=site(k,lowerGrid,54.24)
  k.art.area('East Gate square')
  low.patch(791.19,15.47,25.53,38.39,'granite',.14)
  low.patch(789.853,15.481,23.004,22.213,'gateSlabs',.154)
  inlay(low)
  g.patch(802.618,16.818,2.488,42.771,'gateGranite',.167,0xdbebe9)
  g.patch(817.87,15.21,13.327,37.194,'granite',.175)
  g.patch(828.341,15.21,7.963,34.917,'granite',.183)
  crossing(g)
  for(const z of [3.345,9.526,21.75,28.125])upright(g,814.672,z,10.669)
  // Low hedge between the two open pedestrian routes. The text faces
  // outwards. Panorama 4 sees only the plain back of this stone.
  for(const [z,d] of [[15.64,12.15],[33.418,10.423],[-.182,6.321]]){
    g.post(817.193,z,5.323,d,-.357,.447,0x506633)
    g.patch(817.19,z,5.291,d,'hedge',.458,0xd6ebba)
    for(let i=0;i<Math.floor(d/1.173);i++)
      flowers(g,815.611,z-d*.5+.63+i*1.173,1.706,1.29,.477,7,[0x70913a,0x768340,0x42562b])
  }
  inscription(g)
  for(const z of [9.526,21.75])lattice(g,816.433,z-.335,z+.335,4)
  lattice(g,820.113,28.106,36.923,17)
  lattice(g,820.113,-4.317,3.335,11)
  for(const v of [6.436,24.938]){
    const a=815.188
    for(const j of signs)column(g,a,v+j*2.281,.124,.159,.953,metal,9)
  }
  eastWalks(g,low)
  // White booth with cantilever roof immediately inside the northern pair.
  g.post(817.691,-2.841,4.012,5.135,-.52,2.741,0xddd6c7)
  g.post(817.432,-2.809,5.036,5.911,2.737,2.941,stone,white,0,true)
  g.panel([815.665,-4.687],[815.665,-.927],1.141,2.643,'glass')
  g.panel([816.217,-.263],[818.924,-.263],1.097,2.62,'glass')
  g.post(816.75,.384,.395,.421,.139,1.183,metal)
  g.post(817.766,.196,.126,.123,.189,1.933,frame)
  g.post(817.766,.178,.263,.221,1.82,2.037,frame)
  for(const [x,z,r] of [[818.449,34.66,3.22],[821.82,40.008,4.036],[823.76,47.33,2.951]])g.tree(x,z,r,.456)
  parkedBikes(g,[827.601,-46.491],[827.492,-40.649],8,.188,6,[3,5])
}
