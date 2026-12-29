// Raised and free-standing lettering, including the cut-outs in closed
// letters. Trace the locally rendered text at build time in the browser.
// The final geometry uses the existing opaque, shadow-casting mesh.
import {Vector2,ShapeUtils} from 'three'

const cache=new Map()

function simplify(p){
  // Reduce stair-stepping from the mask before constructing the side walls.
  const points=[]
  function section(i,j){
    const {x,y}=p[i],u=p[j].x-x,v=p[j].y-y,d=u*u+v*v
    let worst=1.18*1.18,t=-1
    for(let l=i+1;l<j;l++){
      const dx=p[l].x-x,dy=p[l].y-y
      const ratio=Math.min(1,Math.max(0,(u*dx+v*dy)/(d||1)))
      const error=(dx-ratio*u)**2+(dy-ratio*v)**2
      if(error>worst){worst=error;t=l}
    }
    if(t<0)points.push(p[i])
    else{section(i,t);section(t,j)}
  }
  let pivot=0,span=0
  for(let i=1;i<p.length;i++){
    const d=p[i].distanceToSquared(p[0])
    if(d>span){pivot=i;span=d}
  }
  if(!pivot)return points
  section(0,pivot)
  section(pivot,p.length-1)
  return points
}
function contains(poly,p){
  let yes=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i],b=poly[j]
    if((a.y>p.y)!==(b.y>p.y)&&p.x<a.x+(p.y-a.y)*(b.x-a.x)/(b.y-a.y))yes=!yes
  }
  return yes
}

function trace(text,font){
  const canvas=document.createElement('canvas')
  const c=canvas.getContext('2d',{willReadFrequently:true})
  c.font=font
  const w=canvas.width=Math.ceil(c.measureText(text).width)+44,h=canvas.height=185
  c.font=font
  c.fillText(text,18,133)
  const a=c.getImageData(0,0,w,h).data
  const edges=new Map()
  const add=(from,to)=>{
    if(!edges.has(from))edges.set(from,[])
    edges.get(from).push(to)
  }
  // Clockwise exterior, counter-clockwise holes, viewed from the front.
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
    const k=y*w+x
    if(a[k*4+3]<120)continue
    if(a[(k-w)*4+3]<120)add(k,k+1)
    if(a[(k+1)*4+3]<120)add(k+1,k+w+1)
    if(a[(k+w)*4+3]<120)add(k+w+1,k+w)
    if(a[(k-1)*4+3]<120)add(k+w,k)
  }
  const solids=[],voids=[]
  let left=w,right=0,top=-h,bottom=0
  while(edges.size){
    const start=edges.keys().next().value
    let i=start,prior=0
    const loop=[]
    do{
      loop.push(new Vector2(i%w,-Math.floor(i/w)))
      const list=edges.get(i)
      const turn=prior===1?w:prior===w?-1:prior===-1?-w:1
      const j=list.splice(list[1]===i+turn?1:0,1)[0]
      if(!list.length)edges.delete(i)
      prior=j-i
      i=j
    }while(i!==start)
    const out=simplify([...loop,loop[0]])
    if(out.length<3)continue
    const area=ShapeUtils.area(out)
    if(Math.abs(area)<6)continue
    if(area>0){voids.push(out);continue}
    solids.push({out,area:-area,holes:[]})
    for(const p of out){
      left=Math.min(left,p.x);right=Math.max(right,p.x)
      bottom=Math.min(bottom,p.y);top=Math.max(top,p.y)
    }
  }
  solids.sort((a,b)=>a.area-b.area)
  for(const hole of voids){
    const parent=solids.find(o=>contains(o.out,hole[0]))
    if(parent)parent.holes.push(hole)
  }
  const pieces=[]
  for(const {out,holes} of solids){
    const triangles=ShapeUtils.triangulateShape(out,holes)
    const points=[],sides=[]
    for(const p of [out,...holes]){
      const first=points.length
      p.forEach(({x,y},i)=>{
        sides.push([first+i,first+(i+1)%p.length])
        points.push([(x-left)/(right-left),(y-bottom)/(top-bottom)])
      })
    }
    pieces.push({points,triangles,sides})
  }
  return pieces
}

export function raised(e,text,u,v,y,Y,z,depth,face,edge,weight=800,family='Arial, "PingFang SC", "Noto Sans CJK SC", sans-serif'){
  const k=e.l.k
  const font=weight+' 108px '+family
  const key=font+text
  if(!cache.has(key))cache.set(key,trace(text,font))
  const point=(a,b,d)=>e.l.q(u+(v-u)*a,d,y+(Y-y)*b)
  for(const {points,triangles,sides} of cache.get(key)){
    const F=points.map(([a,b])=>point(a,b,z+depth))
    const B=points.map(([a,b])=>point(a,b,z))
    for(const [a,b,c] of triangles){
      k.triangle(F[a],F[b],F[c],face)
      k.triangle(B[a],B[c],B[b],edge)
    }
    for(const [a,b] of sides)k.quad(F[a],F[b],B[b],B[a],edge)
  }
}
