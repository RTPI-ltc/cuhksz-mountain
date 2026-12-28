// Looking towards Shaw from outside the Gift Shop, VR 132 shows a
// covered lane below the avenue of trees. Its final bays run under the
// upper student entrance. Both walks share one wall, with separate beds.
import {site,lowerGrid} from './site.js'
import {beam} from './spatial.js'

import {studentPlazaHeight as topGrade} from './network.js'
export const treeGrade=u=>Math.max(58.571,59.45+.0134*Math.min(0,u-322))
const ramp=u=>54.432+.0497*Math.min(85.34,Math.max(0,321.555-u)*85.34/80.325)
const wall=u=>-10.602+(u-329.74)*.0124+4.073*Math.max(0,Math.min(1,(u-270)/50))
const zinc=0x53575d,ink=0x3a3b40

export function slope(k){
  const bottom=site(k,lowerGrid,ramp)
  const north=site(k,lowerGrid,topGrade),south=site(k,lowerGrid,treeGrade)
  const {q}=bottom
  const ledge=(s,z,x,X)=>[s.q(x,z(x),.031),s.q(X,z(X),.031)]
  // Keep the upper pavement on its own slab as the lower path drops.
  // The northern wall carries the pedestrian rail beside the bike lane.
  for(let j=0;j<24;j++){
    const L=241.21+j*80.215/24,R=241.21+(j+1)*80.215/24
    const face=d=>u=>wall(u)+d
    const northEdge=u=>-19.078-2.345*Math.max(0,Math.min(1,(u-246)/17))
    for(const [r,z] of [[north,northEdge],[south,face(0)]]){
      const lo=[q(L,z(L),-.36),q(R,z(R),-.36)]
      const hi=ledge(r,z,L,R)
      k.quad(...lo,hi[1],hi[0],r===north?0xb7b3aa:0x858682)
      if(r===north)continue
      // Slender joints on the retaining wall under the row of trees.
      const n=Math.floor((treeGrade(R)-ramp(R))/.44)
      for(let i=0;i<n;i++){
        const y=-i*.429
        k.quad(south.q(L,z(L)-.019,y),south.q(R,z(R)-.019,y),
          south.q(R,z(R)-.019,y-.021),south.q(L,z(L)-.019,y-.021),0x696963)
      }
    }
    const strip=(s,a,b,material,y,tint)=>{
      const P=[[L,a(L)],[L,b(L)],[R,b(R)],[R,a(R)]]
      k.art.floor(material,P.map(pt=>s.q(...pt,y)),P,tint,true)
    }
    strip(bottom,face(-5.531),face(.048),'granite',0,0xf2f0e9)
    strip(bottom,face(-5.836),face(-5.528),'sand',.014,0xfdf9e5)
    // The opposite view down the ramp in Zhang Chao’s photograph
    // resolves the return: planted bank, not an exposed retaining wall.
    // The crest stays short of the existing cycle lane on the upper side.
    const toe=u=>.715*face(-5.827)(u)+.285*northEdge(u)
    strip(bottom,toe,face(-5.827),'lawn',.023,0xc6dc91)
    const point=(u,t)=>{
      const v=toe(u)+(northEdge(u)-toe(u))*t
      const y=(topGrade(u)+.091-ramp(u)-.023)*t*(.527+.473*t)
      return [u,v,y+.023]
    }
    for(let i=0;i<4;i++){
      const P=[point(L,i/4),point(L,(i+1)/4),point(R,(i+1)/4),point(R,i/4)]
      k.art.floor(i===3?'hedge':'lawn',P.map(pt=>bottom.q(...pt)),P.map(([u,v])=>[u,v]),i===3?0xd2dba3:0xd1e19d,true)
    }
    if(j===23){
      for(let i=0;i<4;i++){
        const A=point(R,i/4),B=point(R,(i+1)/4)
        k.quad(bottom.q(...A),bottom.q(...B),q(R,B[1],-.116),q(R,A[1],-.116),0x869c53)
      }
    }
    if(j>4&&j%2===0){
      const x=L+.354,z=northEdge(x)-.514
      north.tree(x,z,2.05+.111*(j%3),.131,4,.098)
      for(const sign of [-1,1])beam(k,north.q(x+sign*.756,z,.108),north.q(x,z,1.62),.037,.042,0x7a603b)
    }
    strip(south,face(-.055),()=>1.666,'lawn',.037,0xb7cf88)
    strip(north,()=>-33.16,northEdge,'granite',.074,0xfaf7f0)
    if(j>1){
      const v=u=>northEdge(u)-.176
      north.kerb([L,v(L)],[R,v(R)],.12,.051,.181,0x9e988d)
      for(const y of [.247,1.157])beam(k,north.q(L,v(L),y),north.q(R,v(R),y),.058,.057,ink)
      for(let i=0;i<24;i++){
        const x=L+(R-L)*i/24
        north.post(x,v(x),i===0?.061:.024,.039,.165,1.167,ink)
      }
    }
  }
  // Narrow metal canopy along the lower wall, stopping where the
  // wall drops below canopy height. The roof follows the gradient.
  for(let j=0;j<10;j++){
    const L=321.507-(j+1)*3.926,R=L+3.926
    const p=(x,d,h)=>q(x,wall(x)-d,h)
    for(const [z,t] of [[.086,.166],[2.588,.17]]){
      beam(k,p(L,z,3.043),p(R,z,3.043),t,.178,ink)
    }
    const a=(d,h)=>p(L,d,h),b=(d,h)=>p(R,d,h)
    k.quad(a(.056,3.073),a(2.58,3.073),b(2.58,3.073),b(.056,3.073),0x758391)
    k.quad(a(.055,3.168),a(2.58,3.168),b(2.58,3.168),b(.055,3.168),0xbec2c1)
    bottom.post(L,wall(L)-.27,.171,.218,-.052,3.031,ink)
    beam(k,a(.104,2.91),a(2.592,2.91),.144,.211,zinc)
    for(let t=1;t<=9;t++){
      const x=L+t*(R-L)/10
      beam(k,p(x,.213,3.045),p(x,2.558,3.045),.043,.081,0x929ca5)
    }
    beam(k,a(.23,2.345),a(1.751,2.911),.091,.095,zinc)
    bottom.post(L,wall(L)-1.61,.081,.432,2.76,2.81,0xf7edda,0xffffff,0,true)
    bottom.diffuser(L,wall(L)-1.61,2.723,.079,.418,2.781,2.654,.528)
    // A grated drain follows the open edge of the covered paving.
    const u=wall(L)-5.692,v=wall(R)-5.692
    bottom.kerb([L,u],[R,v],.168,.018,.029,0x454948)
    for(let t=0;t<24;t++){
      const x=L+(R-L)*(t+.5)/24
      bottom.post(x,wall(x)-5.694,.047,.178,.023,.041,0xa2a49f)
    }
  }
  const points=Array.from({length:7},(_,i)=>{
    const x=241.702+i*13.241
    return q(x,wall(x)-3.138)
  })
  k.passage('Shaw to lower student arcade',...points,q(324.976,-10.776),q(330.915,-10.776))
  // The upper path joins the paved forecourt at the foot of the canteens.
  k.passage('Student pavement over the lower flank',north.q(243.1,-23.839,.072),north.q(293.841,-23.839,.08),
    north.q(317.332,-23.712,.078))
  k.flush('Student Centre · lower lane, canopy and upper pavement')
}
