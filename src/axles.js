// Use the finished pavement, including pavers and parking aprons, under
// each wheel. Test only cells containing a vehicle. This pass runs once.
import {coachwork} from './vehicles.js'

export function parkFleet(k,model,cars){
  if(model.surfaceAudit)model.fleet=[]
  const bins=new Map(),cell=x=>Math.floor(x/9)
  for(const car of cars){
    car.patch=[]
    for(const i of [-1,1])for(const j of [-1,1]){
      const v=j*(car.w*.5-.067)
      const [x,z]=car.map(i*car.axle,v)
      const h=car.level??k.at(x,z)
      const wheel={x,z,h,grade:h},id=cell(x)*8192+cell(z)
      car.patch.push(wheel)
      if(!bins.has(id))bins.set(id,[])
      bins.get(id).push(wheel)
    }
  }
  for(const o of model.children){
    if(!o.isMesh||!o.name.endsWith(' · ground')||
      !/^(asphalt|avenue|serviceLane|highway|twoway|granite|teal|paving|redPavers|piazza|ash|clay|buff)$/.test(o.material.name))continue
    const p=o.geometry.attributes.position.array,ix=o.geometry.index.array
    for(let i=0;i<ix.length;i+=3){
      const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
      const x=p[a],z=p[a+2],X=p[b],Z=p[b+2],U=p[c],V=p[c+2]
      const u=X-x,v=Z-z,r=U-x,t=V-z,det=u*t-v*r
      if(Math.abs(det)<1e-5)continue
      const x1=cell(Math.max(x,X,U)),z1=cell(Math.max(z,Z,V))
      for(let j=cell(Math.min(x,X,U));j<=x1;j++)for(let l=cell(Math.min(z,Z,V));l<=z1;l++){
        const candidates=bins.get(j*8192+l)
        if(!candidates)continue
        for(const item of candidates){
          const dx=item.x-x,dz=item.z-z,m=(dx*t-dz*r)/det,n=(u*dz-v*dx)/det
          if(m<0||n<0||m+n>1)continue
          const h=p[a+1]*(1-m-n)+p[b+1]*m+p[c+1]*n
          if(h-item.grade<.52&&h>item.h)item.h=h
        }
      }
    }
  }
  for(const {patch,map,bus,axle,w,length,color,variant} of cars){
    const [a,b,c,d]=patch.map(s=>s.h)
    // A rigid body uses the best fitting plane, with a small suspension
    // adjustment at each tyre when parked across a crown in the road.
    const span=w*.5-.067
    const pitch=(c+d-a-b)*.25/axle,roll=(b+d-a-c)*.25/span
    const center=(a+b+c+d)*.25
    const tweak=(a+d-b-c)*.25
    if(Math.abs(tweak)>.138||Math.abs(roll)>.17)continue
    const xyz=(u,v,h)=>k.lift(map(u,v),center+h+pitch*u+v*roll+.013)
    model.fleet?.push({center:xyz(0,0,0),forward:xyz(1,0,0),right:xyz(0,1,0),w,length,bus})
    coachwork(k,xyz,axle,w,length,color,bus,variant,tweak)
  }
  k.flush('Campus shuttles and cars')
  k.art.finish()
}
