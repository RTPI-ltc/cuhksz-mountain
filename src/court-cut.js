// Grade the bank beside the P block courts and the buried lower floor at
// Ling and at the international conference centre. Subdivide only faces crossing a cut. Footfalls, terrain and surface
// panels all use the same upper envelope of five planes for each site.
import {lowerGrid} from './site.js'
import {museFrame} from './muse-grid.js'
import {lingFrame} from './ling-grid.js'
function shelf([X,Z,a],bounds,h,[u,U,v,V],slopes){
  const c=Math.cos(a),s=Math.sin(a),floor=Math.fround(h)
  const sides=[()=>floor,x=>floor+slopes[0]*(u-x),x=>floor+slopes[1]*(x-U),
    (x,z)=>floor+slopes[2]*(v-z),(x,z)=>floor+slopes[3]*(z-V)]
  return {X,Z,c,s,floor,sides,bounds}
}
const courts=shelf(museFrame,[-718,-624,-218,-126],87.011,
  [-119.169,-82.14,-100.534,-57.94],[1.17,1.28,1.983,1.21])
// At the gym, hold the upper road at its surveyed height. The excavation
// ends inside the masonry on the street side of the building.
const gym=shelf(lingFrame,[-563,-491,-83,-12],77.44,[-31.83,1.317,-14.136,2.551],[10,6,9.85,5])
// The east stair at the international conference centre descends from
// the bridge inside the glazed volume. The cut tapers within its walls.
const stairHall=shelf(lowerGrid,[697,776,-319,-246],55.152,
  [714.875,734.035,-55.017,-42.656],[8.34,18.81,18.53,15.488])
// At Administration the grade rises behind the glazed west lobby.
// The stair, forecourt and upper plaza keep independent levels.
const admin=shelf(lowerGrid,[618,675,-186,-126],59.438,
  [554.31,579.697,-36.925,-19.866],[3.14,2.1,2.02,1])
const inside=(x,z,[x0,x1,z0,z1])=>x>x0&&x<x1&&z>z0&&z<z1
function locate(x,z){
  return inside(x,z,courts.bounds)?courts:inside(x,z,gym.bounds)?gym:inside(x,z,stairHall.bounds)?stairHall:inside(x,z,admin.bounds)?admin:null
}
export const onShelf=(x,z)=>locate(x,z)!==null
export function courtGrade(x,z,h){
  const cut=locate(x,z)
  if(!cut||h<=cut.floor)return h
  const {X,Z,c,s,floor,sides}=cut,u=(x-X)*c+(z-Z)*s,v=(z-Z)*c-(x-X)*s
  return Math.min(h,Math.max(floor,sides[1](u,v),sides[2](u,v),sides[3](u,v),sides[4](u,v)))
}
function split(poly,f){
  const hi=[],lo=[]
  let p=poly.at(-1),d=f(p)
  for(const q of poly){
    const e=f(q)
    if((d<0&&e>0)||(d>0&&e<0)){
      const r=d/(d-e),v=p.map((x,i)=>x+(q[i]-x)*r)
      hi.push(v)
      lo.push(v)
    }
    if(e>=0)hi.push(q)
    if(e<=0)lo.push(q)
    p=q
    d=e
  }
  return [hi,lo]
}
// Work in the local frame, carrying texture coordinates at intersections.
// Each uncut strip keeps its original height. Within the excavation the
// pavement and four slopes are the upper envelope of the five planes.
export function cutShelf(P,uv,triangles,emit,lift=0){
  const cut=locate(P[0][0],P[0][2])
  if(!cut)return emit(P,uv,triangles)
  const {X,Z,c,s,sides}=cut
  const list=P.map(([x,y,z],i)=>[(x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s,y-lift,x,z,...uv[i]])
  const point=(p,side)=>[p[3],lift+(side?side(p[0],p[1]):p[2]),p[4]]
  function add(poly,side){
    if(poly.length<3)return
    const tri=[],p=poly[0]
    for(let i=1;i<poly.length-1;i++){
      const q=poly[i],r=poly[i+1]
      if(Math.abs((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]))>1e-8)tri.push([0,i,i+1])
    }
    if(tri.length)emit(poly.map(v=>point(v,side)),poly.map(p=>p.slice(5)),tri)
  }
  for(const tri of triangles){
    let inside=tri.map(i=>list[i])
    const before=inside,rest=[]
    for(const f of sides){
      const h=p=>p[2]-f(p[0],p[1])
      if(inside.every(p=>h(p)<=.000001)){inside=[];break}
      const [clipped,plain]=split(inside,h)
      rest.push(plain)
      inside=clipped
      if(inside.length<3)break
    }
    if(inside.length<3){add(before);continue}
    for(const poly of rest)add(poly)
    for(const f of sides){
      let patch=inside
      for(const g of sides)if(g!==f){
        patch=split(patch,p=>f(p[0],p[1])-g(p[0],p[1]))[0]
        if(patch.length<3)break
      }
      add(patch,f)
    }
  }
}

export function refineBank(plane,n){
  const {position:p,uv}=plane.attributes,index=plane.index.array
  const vertices=[],mapping=[],extra=[],reuse=new Map()
  const add=(P,M,segments)=>{
    const keys=P.map((v,i)=>{
      const key=v.map(a=>Math.round(a*1e5)).join(',')
      if(reuse.has(key))return reuse.get(key)
      const j=p.count+vertices.length/3
      reuse.set(key,j)
      vertices.push(...v)
      mapping.push(...M[i])
      return j
    })
    for(const t of segments)for(const j of t)extra.push(keys[j])
  }
  // Uniform spacing in the central part of the published raster.
  const start=n>>3,end=n-start
  for(const {X,Z,c,s,floor,sides,bounds} of [courts,gym,stairHall,admin]){
    const [w,e,north,south]=bounds
    const cols=[],rows=[]
    for(let i=start;i<=end;i++){
      if(p.getX(i)>w-10&&p.getX(i)<e+11)cols.push(i)
      if(p.getZ(i*(n+1))>north-8&&p.getZ(i*(n+1))<south+9)rows.push(i)
    }
    for(const j of rows)for(const i of cols)for(let k=0;k<6;k+=3){
      const t=(j*n+i)*6+k,ids=[index[t],index[t+1],index[t+2]]
      const v=ids.map(i=>[p.getX(i),p.getY(i),p.getZ(i)])
      if(v.every(([x,y,z])=>!inside(x,z,bounds)||y<floor+.00001))continue
      if(sides.some(f=>v.every(([x,y,z])=>y<=f((x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s)+1e-6)))continue
      for(const d of ids)reuse.set([p.getX(d),p.getY(d),p.getZ(d)].map(a=>Math.round(a*1e5)).join(','),d)
      const first=extra.length
      cutShelf(v,ids.map(i=>[uv.getX(i),uv.getY(i)]),[[0,1,2]],add)
      if(extra.length===first)continue
      for(let d=0;d<3;d++)index[t+d]=extra[first+d]
      extra.splice(first,3)
    }
  }
  function extend(a,b){
    const dst=new Float32Array(a.length+b.length)
    dst.set(a);dst.set(b,a.length)
    return dst
  }
  plane.setAttribute('position',new p.constructor(extend(p.array,vertices),3))
  plane.setAttribute('uv',new uv.constructor(extend(uv.array,mapping),2))
  plane.deleteAttribute('normal')
  const full=new Uint32Array(index.length+extra.length)
  full.set(index);full.set(extra,index.length)
  plane.index.array=full
  plane.index.count=full.length
}
