// Compute the visible sections of road paint after all branches have been
// built. Work in the horizontal plane and drape the resulting pieces on
// the same terrain triangles as the pavements.
import {site,between} from './site.js'

const white=0xf2f1e6,yellow=0xf2bd56
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]]
const dot=([a,b],[c,d])=>a*c+b*d
const direction=(a,b)=>{
  const [x,z]=sub(b,a),l=Math.hypot(x,z)||1
  return [x/l,z/l]
}
const normal=([x,z])=>[-z,x]
const add=(p,d,n)=>[p[0]+d[0]*n,p[1]+d[1]*n]

function footprint(a,b,width,extension,road=null){
  const u=direction(a,b),v=normal(u),l=Math.hypot(...sub(b,a))
  const margin=width/2+extension
  return {a,u,v,l,w:width/2,extension,road,
    left:Math.min(a[0],b[0])-margin,right:Math.max(a[0],b[0])+margin,
    top:Math.min(a[1],b[1])-margin,bottom:Math.max(a[1],b[1])+margin}
}

// Subtract the parametric interval inside a crossing or another road.
// A pair of parallel carriageways can share the same perimeter.
export function keepPaint(a,b,masks,road){
  const left=Math.min(a[0],b[0]),right=Math.max(a[0],b[0])
  const top=Math.min(a[1],b[1]),bottom=Math.max(a[1],b[1])
  const d=sub(b,a),l=Math.hypot(...d)
  let parts=[[0,1]]
  for(const m of masks){
    if(m.road&&m.road===road||m.left>right||m.right<left||m.top>bottom||m.bottom<top)continue
    if(m.road&&Math.abs(dot(d,m.v))<.218*l)continue
    const q=sub(a,m.a)
    let first=0,last=1
    for(const [u,min,max] of [[m.u,-m.extension,m.l+m.extension],[m.v,-m.w,m.w]]){
      const s=dot(q,u),r=dot(d,u)
      if(Math.abs(r)<1e-9){
        if(s<min||s>max)last=-1
        continue
      }
      const x=(min-s)/r,y=(max-s)/r
      first=Math.max(first,Math.min(x,y))
      last=Math.min(last,Math.max(x,y))
    }
    if(first>=last)continue
    const kept=[]
    for(const [u,v] of parts){
      if(u<first)kept.push([u,Math.min(v,first)])
      if(v>last)kept.push([Math.max(u,last),v])
    }
    parts=kept
    if(!parts.length)break
  }
  return parts.filter(([u,v])=>(v-u)*l>.067)
}
export function breakPaint(g,x,z,length,width,yaw=0){
  const k=g.k,p=g.p(x,z),r=yaw+g.angle
  const ends=[-1,1].map(i=>k.point(...p,i*length/2,0,r))
  k.markings.gaps.push(footprint(...ends,width,0))
}

export function paintRoads(k){
  const g=site(k,[0,0,0]),{roads,gaps}=k.markings
  const masks=gaps.slice()
  const batches=new Map()
  for(const r of roads){
    const {P,w}=r
    for(let i=1;i<P.length;i++){
      if(k.dist(P[i-1],P[i])<.052)continue
      masks.push(footprint(P[i-1],P[i],w+.49,.167,r))
    }
  }
  for(const r of roads){
    const {P,w,h,style,dashes}=r
    if(style==='none')continue
    let travel=0
    const offsets=P.map((p,i)=>{
      const f=normal(i?direction(P[i-1],p):direction(p,P[1]))
      const t=i+1<P.length?normal(direction(p,P[i+1])):f
      const n=between(f,t,.5),s=(.5*w-.243)/Math.max(.36,dot(n,n))
      return [add(p,n,-s),add(p,n,s)]
    })
    for(let j=1;j<P.length;j++){
      const a=P[j-1],b=P[j],L=k.dist(a,b)
      if(L<.04)continue
      const group=Math.floor(a[0]/224)+'/'+Math.floor(a[1]/224)
      if(!batches.has(group))batches.set(group,[])
      const batch=batches.get(group)
      const line=(p,q,w,c,y)=>{
        for(const [u,v] of keepPaint(p,q,masks,r))batch.push([between(p,q,u),between(p,q,v),w,c,y])
      }
      if(dashes){
        for(let m=-travel;m<L-.024;m+=7.96){
          if(m+3.36<.024)continue
          line(between(a,b,Math.max(0,m)/L),between(a,b,Math.min(L,m+3.36)/L),.119,white,h+.041)
        }
        travel=(travel+L)%7.96
      }
      if(style==='edge')for(const i of [0,1])line(offsets[j-1][i],offsets[j][i],.093,yellow,h+.043)
    }
  }
  for(const [key,list] of batches){
    for(const args of list)g.stripe(...args)
    k.flush('Road paint · '+key,false)
  }
}
