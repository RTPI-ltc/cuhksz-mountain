import {ShapeUtils,Vector2} from 'three'

// One set of indices for the floor, the soffit and the sides of each cut.
// In particular the turn of the library wing is independent of the grid
// of its atrium. No hidden deck is left across the top of a stair.
export function piercedPlan(s,outline,holes,y,material='terrazzo',depth=.31,side=0xf0eee9,tint=0xffffff,soffit=null){
  const {k,q}=s
  k.region?.(s,outline,holes,y)
  const points=path=>path.map(([x,z])=>new Vector2(x,z))
  const indices=ShapeUtils.triangulateShape(points(outline),holes.map(points))
  const paths=[outline,...holes],P=paths.flat()
  const top=P.map(a=>q(...a,y)),base=P.map(a=>q(...a,y-depth))
  const [w,d]=k.art.surfaces[material]
  k.art.put(material,top,P.map(([x,z])=>[x/w,-z/d]),tint,indices.map(([a,b,c])=>[a,c,b]),false)
  if(soffit){
    const [w,d]=k.art.surfaces[soffit]
    k.art.put(soffit,base,P.map(([x,z])=>[x/w,z/d]),0xffffff,indices)
  }else for(const [a,b,c] of indices)k.triangle(base[a],base[b],base[c],side)
  let j=0
  for(const path of paths){
    for(let i=0;i<path.length;i++){
      const a=j+i,b=j+(i+1)%path.length
      k.quad(base[a],base[b],top[b],top[a],side)
    }
    j+=path.length
  }
}

// Split a horizontal slab around one or more rectangular stairwells. Holes
// are specified as [left,right,back,front] in the slab's own site frame.
// A well reaching the perimeter may also serve as an open-sided notch.
export function pierced(s,x,z,w,d,lo,hi,side,top,openings){
  const L=x-w/2,R=x+w/2,B=z-d/2,F=z+d/2
  let pieces=[[L,R,B,F]]
  for(const [l,r,b,f] of openings){
    const next=[]
    for(const [a,c,u,v] of pieces){
      if(r<=a||l>=c||b>=v||f<=u){next.push([a,c,u,v]);continue}
      if(l>a)next.push([a,l,u,v])
      if(r<c)next.push([r,c,u,v])
      if(b>u)next.push([Math.max(l,a),Math.min(r,c),u,b])
      if(f<v)next.push([Math.max(l,a),Math.min(r,c),f,v])
    }
    pieces=next
  }
  for(const [a,c,u,v] of pieces){
    if(c-a>.002&&v-u>.002)s.post((a+c)/2,(u+v)/2,c-a,v-u,lo,hi,side,top,0,true)
  }
}
