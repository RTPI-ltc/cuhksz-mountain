// Looking towards Shaw from outside the Gift Shop, VR 132 shows a
// covered lane below the avenue of trees. Its final bays run under the
// upper student entrance. Both walks share one wall, with separate beds.
import {site,lowerGrid} from './site.js'
import {beam} from './spatial.js'

import {studentPlazaHeight as topGrade} from './network.js'
export const treeGrade=u=>Math.max(58.571,59.45+.0134*Math.min(0,u-322))
const ramp=u=>54.432+.0497*Math.min(85.34,Math.max(0,326.57-u))
const wall=u=>-10.602+(u-329.74)*.0124
const zinc=0x53575d,ink=0x3a3b40

export function slope(k){
  const bottom=site(k,lowerGrid,ramp)
  const north=site(k,lowerGrid,topGrade),south=site(k,lowerGrid,treeGrade)
  const {q}=bottom
  const ledge=(s,z,x,X)=>[s.q(x,z(x),.031),s.q(X,z(X),.031)]
  // Keep the upper pavement on its own slab as the lower path drops.
  // The northern wall carries the pedestrian rail beside the bike lane.
  for(let j=0;j<24;j++){
    const L=241.21+j*85.23/24,R=241.21+(j+1)*85.23/24
    const face=d=>u=>wall(u)+d,northEdge=()=>-19.078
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
    strip(bottom,face(-4.368),face(.048),'granite',0,0xf2f0e9)
    strip(bottom,face(-4.704),face(-4.363),'sand',.014,0xfdf9e5)
    strip(bottom,northEdge,face(-4.69),'lawn',.023,0xc6dc91)
    strip(south,face(-.055),()=>1.666,'lawn',.037,0xb7cf88)
    strip(north,()=>-33.16,northEdge,'granite',.074,0xfaf7f0)
    if(j>1){
      const v=-19.288
      north.kerb([L,v],[R,v],.12,.051,.181,0x9e988d)
      for(const y of [.247,1.157])beam(k,north.q(L,v,y),north.q(R,v,y),.058,.057,ink)
      for(let i=0;i<24;i++){
        const x=L+(R-L)*i/24
        north.post(x,v,i===0?.061:.024,.039,.165,1.167,ink)
      }
    }
  }
  // Narrow metal canopy along the lower wall, stopping where the
  // wall drops below canopy height. The roof follows the gradient.
  for(let j=0;j<10;j++){
    const L=326.522-(j+1)*3.926,R=L+3.926
    const p=(x,d,h)=>q(x,wall(x)-d,h)
    for(const [z,t] of [[.086,.166],[2.588,.17]]){
      beam(k,p(L,z,3.043),p(R,z,3.043),t,.178,ink)
    }
    const a=(d,h)=>p(L,d,h),b=(d,h)=>p(R,d,h)
    k.quad(a(.056,3.073),a(2.58,3.073),b(2.58,3.073),b(.056,3.073),0x758391)
    k.quad(a(.055,3.168),a(2.58,3.168),b(2.58,3.168),b(.055,3.168),0xbec2c1)
    bottom.post(L,wall(L)-.27,.171,.218,-.052,3.031,ink)
    beam(k,a(.104,2.91),a(2.592,2.91),.144,.211,zinc)
    beam(k,a(.23,2.345),a(1.751,2.911),.091,.095,zinc)
    bottom.post(L,wall(L)-1.61,.081,.432,2.76,2.81,0xf7edda,0xffffff,0,true)
    bottom.diffuser(L,wall(L)-1.61,2.723,.079,.418,2.781,2.654,.528)
    const z=wall(L)-5.317
    if(j%2===0){
      bottom.post(L+.891,z,1.917,.534,.013,.366,0x6c8573)
      bottom.patch(L+.891,z,1.919,.541,'hedge',.371,0xb5d382)
      bottom.post(L-.351,z,.086,.086,-.05,1.091,zinc)
      bottom.post(L-.351,z,.123,.121,1.087,1.218,0xfbf6d1)
    }
  }
  const points=Array.from({length:7},(_,i)=>{
    const x=241.702+i*14.092
    return q(x,wall(x)-2.194)
  })
  k.passage('Shaw to lower student arcade',...points,q(329.991,-12.861),q(335.93,-12.861))
  // The upper path joins the paved forecourt at the foot of the canteens.
  k.passage('Student pavement over the lower flank',north.q(243.1,-23.839,.072),north.q(293.841,-23.839,.08),
    north.q(317.332,-23.712,.078))
  k.flush('Student Centre · lower lane, canopy and upper pavement')
}
