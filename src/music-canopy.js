// Fan-shaped roof at the music plaza and the split between its promenades.
// Sections follow the plan through the waist. The visible ribs, edge fascia,
// glass, opaque triangular sails and the tree columns are separate geometry.
import * as T from 'three'
import {site,pi,lerp,smooth,arc} from './site.js'
import {musicLevel} from './music-halls.js'
import {beam,column} from './spatial.js'
import {metal,milk,frame} from './envelope.js'
import {coveredWalk} from './music-bridge.js'
import {origin} from './streetscape.js'
export const courtFrame=[-183,530,-.54]
const forest=0x627938,cream=0xf3eee4
const at=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t))
function shell(k){
  const f=site(k,courtFrame,musicLevel)
  // The outer two sections form rounded triangular fans. Entries from the
  // slatted screen determine the height of each verge independently.
  const stations=[
    [-26.34,-47.21,4.25,-49.24,10.59,11.25,2.13],
    [-25.57,-44.21,10.58,-47.09,9.56,10.28,3.82],
    [-20.71,-40.47,13.78,-43.71,8.58,9.42,4.94],
    [-17.51,-37.41,16.7,-40.32,7.8,9.18,5.17],
    [-15.05,-33.82,21.33,-36.24,7.49,8.56,4.89],
    [-12.77,-30.15,22.31,-32.38,7.1,7.77,4.67],
    [-10.88,-26.73,17.85,-28.57,6.82,7.46,4.11],
    [-9.84,-23.29,13.2,-24.85,6.22,7.23,3.6],
    [-9.33,-19.46,9.72,-21.04,6.02,7.03,3.29],
    [-8.66,-15.9,8.04,-17.05,5.91,6.59,3.032],
    [-8.01,-12.15,7.5,-13.08,5.83,6.41,2.79],
    [-8.41,-7.96,7.91,-8.88,5.76,6.22,2.54],
    [-8.95,-4.28,8.66,-5.11,5.78,6.15,2.43],
    [-9.46,-.58,9.28,-1.39,5.84,6.03,2.49],
    [-10.04,3.14,10.12,2.29,6.02,6.04,2.57],
    [-10.64,7.07,10.81,6.17,6.21,6.14,2.67],
    [-11.32,11.12,11.59,10.09,6.43,6.27,2.67],
    [-11.9,15.21,12.3,13.93,6.7,6.4,2.81],
    [-12.58,19.07,12.91,17.58,7.07,6.516,3.05],
    [-13.23,22.84,13.64,21.35,7.44,6.68,3.43],
    [-13.86,26.79,14.28,25.24,7.78,6.82,3.91],
    [-14.49,30.84,14.99,28.72,8.14,7.01,4.41],
    [-15.13,35.19,15.75,32.1,8.32,7.18,4.64],
    [-15.87,39.77,16.34,35.27,8.58,7.36,4.78],
    [-16.53,44.08,16.94,37.24,8.84,7.68,4.94],
    [-17.35,49.84,17.21,38.69,9.25,7.96,5.13]
  ]
  const n=8,L=stations.length-1
  const rows=stations.map(([a,b,c,d,y,h,v],j)=>Array.from({length:n+1},(_,i)=>{
    const t=i/n,bulge=t*(1-t)*4
    const z=lerp(b,d,t)+(j===0?-4.7:j===1?-2.33:j===2?-.97:j===L?-1.67:j===L-1?-1.12:0)*bulge
    return f.q(lerp(a,c,t),z,lerp(y,h,t)+v*bulge)
  }))
  const glass=[],drop=(p,d)=>[p[0],p[1]-d,p[2]]
  for(let j=0;j<=L;j++)for(let i=0;i<=n;i++){
    const p=rows[j][i]
    if(j<L){
      const end=i===0||i===n
      beam(k,p,rows[j+1][i],end?.48:.169,end?.611:.341,cream)
    }
    if(i<n){
      const end=j===0||j===L
      beam(k,p,rows[j][i+1],end?.57:.134,end?.722:.337,cream)
    }
    if(i>=n||j>=L)continue
    const q=rows[j][i+1],r=rows[j+1][i+1],u=rows[j+1][i]
    const alt=(i+j)%2===0
    const [a,b,c,d]=alt?[p,q,r,u]:[q,r,u,p]
    // The short diagonal and the white space frame remain visible from below.
    beam(k,a,c,.142,.301,cream)
    k.triangle(drop(a,.068),drop(b,.068),drop(c,.068),[0xe6dbc9,0xd1ac84,0xb26940,0xf0eee3][(j+(i%3===2?2:0))%4])
    glass.push([a,c,d])
    if(j%2===1&&i%2===1){
      const centre=drop(at(a,c,.51),.348)
      beam(k,drop(a,.115),centre,.044,.061,metal)
      beam(k,centre,drop(c,.115),.044,.061,metal)
    }
  }
  for(const [i,j,x,z,y] of [[2,4,-10.4,-35.64,5.73],[6,4,10.33,-35.39,5.85],[1,16,-7.76,10.33,4.04],[7,17,8.93,14.18,4.38]]){
    column(f,x,z,.318,.17,y+.31,milk,12,.307)
    for(const [u,v] of [[-1,-1],[1,1],[-1,1],[1,-1],[0,0]]){
      beam(k,f.q(x,z,y),rows[j+v][i+u],.393,.392,milk,.131,.121)
    }
  }
  k.flush('Music arcade · branched supports, lattice and triangular shade panels')
  for(const t of glass)k.triangle(...t,0x92b5c4)
  k.flush('Music arcade · skylights',false,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,
    shininess:69,specular:0xaca99d,transparent:true,opacity:.42,depthWrite:false}))
}

export function musicCanopy(k){
  k.art.area('Music arcade')
  shell(k)
  connector(k)
}

function connector(k){
  const s=site(k,origin,musicLevel)
  coveredWalk(s)
  const south=site(k,[-234.7,429.6,.231],musicLevel)
  for(let j=0;j<2;j++){
    const B=site(k,[...south.p(j===0?-24.92:8.9,-.01),south.angle],musicLevel)
    const P=smooth([[-8.1,-.36],[-1.16,-1.19],[5.48,-1.03],[8.62,.19],[4.24,1.062],[-3.58,.914]],4)
    B.base(P,.211,.397,0xbdb8ab,forest)
    B.fill(P,'hedge',.43)
    for(let i=0;i<10;i++){
      const x=i*1.311-5.89
      for(let m=0;m<7;m++){
        const phi=m*2.4126,w=.31+.18*Math.sin(m+i)
        const y=.834+.369*Math.cos(m*2.39+i)
        k.triangle(B.q(x-.194,Math.sin(phi)*.21,.41),B.q(x+.194,Math.sin(phi)*.21,.41),
          B.q(x+Math.cos(phi)*w,Math.sin(phi)*w,y),[0x4a723c,0x38602e,0x809449,0x83a446][m%4])
      }
    }
    for(let i=0;i<6;i++){
      const x=-5.74+i*2.161
      B.base(arc(x,2.05,.17,.17,0,pi*2,9),.214,.275,frame)
      B.post(x,2.05,.058,.061,.24,1.27,frame)
    }
    B.post(-.344,2.05,10.81,.029,1.12,1.196,0x2f2929)
    B.bench(.19,-1.792,pi)
    B.bench(3.04,-1.792,pi)
  }
  for(let i=0;i<4;i++)s.bench(-244.633+i*5.136,489.991,-.083)
  k.flush('Music school · planting beds beside Yuren')
}
