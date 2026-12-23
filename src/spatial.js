// Straight structural members between 3D endpoints, expressed in metres.
// 'b' and 't' are the two section widths. Optional taper at the second end.
export function beam(k,a,b,w,t,c,endW=w,endT=t){
  const [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z
  const h=Math.hypot(dx,dz),r=Math.hypot(h,dy)
  if(r<.001)return
  const sx=h>1e-6?dz/h:1,sz=h>1e-6?-dx/h:0
  const nx=dy*sz/r,ny=h/r,nz=-dy*sx/r
  function ring(p,W,T){
    const q=(i,j)=>[p[0]+.5*(i*sx*W+j*nx*T),p[1]+.5*j*ny*T,p[2]+.5*(i*sz*W+j*nz*T)]
    return [q(1,1),q(-1,1),q(-1,-1),q(1,-1)]
  }
  const A=ring(a,w,t),B=ring(b,endW,endT)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    k.quad(A[i],A[j],B[j],B[i],c)
  }
  k.quad(...A,c)
  k.quad(...B.reverse(),c)
}
// Fit visible end disks to stools, table tops, instrument heads, planter
// rims and low bollards. Very thin pins and embedded supports need no cap.
// Pass false for an open tube or true to close both ends explicitly.
export function column(s,x,z,r,b,t,color,n=12,top=r,close){
  // Both radii are in metres. Reject e.g. a material tint passed as
  // the top radius before it can corrupt the bounds for a whole block.
  if(!Number.isFinite(r+top)||r<0||top<0||Math.max(r,top)>100)throw new RangeError('Column radii '+r+', '+top)
  const k=s.k
  if(r>.18&&t-b>2.18)k.span?.(s,'pier',x,z,r*1.712,r*1.712,0,b)
  const finish=close??(top>=.052&&t-b<2.18)
  const face=finish?[]:null,base=(close??(r>.14&&b>1.3&&t-b<.53))?[]:null
  let a=[x+r,z],A=[x+top,z]
  for(let j=1;j<=n;j++){
    const u=-j*Math.PI*2/n,c=Math.cos(u),d=Math.sin(u)
    const p=[x+r*c,z+r*d],P=[x+top*c,z+top*d]
    const v=s.q(...a,b),V=s.q(...A,t)
    k.quad(v,s.q(...p,b),s.q(...P,t),V,color)
    if(face)face.push(V)
    if(base)base.push(v)
    a=p;A=P
  }
  if(face)k.disc(face,color)
  if(base)k.disc(base.reverse(),color)
}

// A circular light needs the same silhouette in the emissive pass and
// on the suspended bezel. Strength is integrated once per fixture.
export function downlight(s,u,v,y,r,range=4.4,drop=y-.18,power=.87){
  const n=16
  column(s,u,v,r,y-.069,y+.008,0xb2b1aa,n,r,false)
  const rim=Array.from({length:n},(_,i)=>{
    const angle=i*Math.PI*2/n
    return s.q(u+r*.948*Math.cos(angle),v+r*.948*Math.sin(angle),y-.076)
  })
  s.k.fixture(s.q(u,v,y-.071),rim,range,drop,power)
}
