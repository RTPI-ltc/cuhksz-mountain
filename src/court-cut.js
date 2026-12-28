// Upper Road runs along a steep green bank directly behind the hoop.
// The terrain grid is wider than the entire bank. Subdivide *only* the
// intersected faces and use the same planar cut for paving and footfall.
import {museFrame} from './muse-grid.js'
const [X,Z,a]=museFrame,c=Math.cos(a),s=Math.sin(a)
const floor=Math.fround(87.011)
const sides=[()=>floor, u=>floor+1.17*(-119.169-u),u=>floor+1.28*(u+82.14),
  (u,v)=>floor+1.983*(-100.534-v),(u,v)=>floor+1.21*(v+57.94)]
export const onShelf=(x,z)=>x>-718&&x<-624&&z>-218&&z<-126
export function courtGrade(x,z,h){
  if(!onShelf(x,z)||h<=floor)return h
  const u=(x-X)*c+(z-Z)*s,v=(z-Z)*c-(x-X)*s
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
  const cols=[],rows=[]
  for(let i=start;i<=end;i++){
    if(p.getX(i)>-728&&p.getX(i)<-613)cols.push(i)
    if(p.getZ(i*(n+1))>-226&&p.getZ(i*(n+1))<-117)rows.push(i)
  }
  for(const j of rows)for(const i of cols)for(let k=0;k<6;k+=3){
    const t=(j*n+i)*6+k,ids=[index[t],index[t+1],index[t+2]]
    const v=ids.map(i=>[p.getX(i),p.getY(i),p.getZ(i)])
    if(v.every(([x,y,z])=>!onShelf(x,z)||y<floor+.00001))continue
    if(sides.some(f=>v.every(([x,y,z])=>y<=f((x-X)*c+(z-Z)*s,(z-Z)*c-(x-X)*s)+1e-6)))continue
    for(const d of ids)reuse.set([p.getX(d),p.getY(d),p.getZ(d)].map(a=>Math.round(a*1e5)).join(','),d)
    const first=extra.length
    cutShelf(v,ids.map(i=>[uv.getX(i),uv.getY(i)]),[[0,1,2]],add)
    if(extra.length===first)continue
    for(let d=0;d<3;d++)index[t+d]=extra[first+d]
    extra.splice(first,3)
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
