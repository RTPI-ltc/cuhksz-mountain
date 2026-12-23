// Grade a mountain walk as a continuous strip. A common vertical profile
// across both shoulders avoids the cliff at the end of an isolated flight.
// The centreline follows the supplied map. Actual riser counts are estimated.
import {between} from './site.js'
import {beam} from './spatial.js'

export function trailClearance(roads){
  const parts=[],ends=roads.flatMap(({pts})=>[pts[0],pts.at(-1)])
  for(const {pts} of roads)for(let i=1;i<pts.length;i++){
    const [x,z]=pts[i-1],[a,b]=pts[i],dx=a-x,dz=b-z
    parts.push({x,z,dx,dz,l:Math.min(x,a)-2.5,r:Math.max(x,a)+2.5,
      b:Math.min(z,b)-2.5,f:Math.max(z,b)+2.5,d:Math.max(.00001,dx*dx+dz*dz)})
  }
  const clear=([x,z],radius=.65)=>{
    for(const p of parts){
      if(x<p.l||x>p.r||z<p.b||z>p.f)continue
      const a=x-p.x,b=z-p.z,t=Math.min(1,Math.max(0,(a*p.dx+b*p.dz)/p.d))
      if((a-t*p.dx)**2+(b-t*p.dz)**2<radius*radius)return false
    }
    return true
  }
  clear.junction=([x,z])=>{
    let d=36
    for(const [a,b] of ends)d=Math.min(d,(x-a)**2+(z-b)**2)
    return Math.min(1,Math.max(0,(Math.sqrt(d)-1.98)/3.69))
  }
  return clear
}

export function footway(k,points,width,stairs,soil,clear){
  const P=[points[0]],length=[0]
  for(const p of points.slice(1)){
    const d=k.dist(p,P.at(-1))
    if(d<.09)continue
    P.push(p);length.push(length.at(-1)+d)
  }
  const total=length.at(-1)
  if(total<.2)return
  function sample(t){
    if(t<=0)return P[0]
    if(t>=total)return P.at(-1)
    let lo=0,hi=P.length-1
    while(hi-lo>1){
      const i=(hi+lo)>>1
      if(t<length[i])hi=i
      else lo=i
    }
    return between(P[lo],P[hi],(t-length[lo])/(length[hi]-length[lo]))
  }
  // Smooth just the cross section, leaving the surveyed bend in place.
  const N=Math.ceil(total/.328),dx=total/N
  const strip=[]
  for(let i=0;i<=N;i++){
    const t=i*dx,p=sample(t),a=sample(t-width*.82),b=sample(t+width*.82)
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    const side=v=>k.point(...p,0,v,angle)
    const l=side(-width*.5),r=side(width*.5)
    const hl=k.at(...l),hr=k.at(...r),hg=k.at(...p)
    const bank=Math.max(hl,hr,hg)
    strip.push({p,t,l,r,hl,hr,hg,angle,top:bank+.196})
  }
  // Carry a high shoulder smoothly around bends and taper to meet the
  // top of the adjoining path over several metres.
  for(let i=1;i<=N;i++)strip[i].top=Math.max(strip[i].top,strip[i-1].top-dx*.619)
  for(let i=N-1;i>=0;i--)strip[i].top=Math.max(strip[i].top,strip[i+1].top-dx*.619)
  for(let i=0;i<=N;i++){
    const a=strip[i],l=strip[Math.max(0,i-3)],r=strip[Math.min(N,i+3)]
    const k=clear.junction(a.p)
    a.left=a.top+(a.hl+.193-a.top)*(1-k)
    a.right=a.top+(a.hr+.193-a.top)*(1-k)
    a.joint=k<1
    a.stepped=!a.joint&&(stairs||Math.abs(r.top-l.top)>(r.t-l.t)*(soil?.263:.183))
    a.rail=stairs||Math.abs(r.top-l.top)>(r.t-l.t)*.348||a.top-Math.min(a.hr,a.hl)>.77
  }
  const face=soil?0x805d3b:0x9a9284
  const upper=soil?0xd5ac7b:0xe2dbcb
  const edge=soil?0x6f5639:0x8c826d
  let last=null
  for(let i=0;i<N;){
    const a=strip[i]
    let j=i+1
    if(!a.stepped&&!a.joint)while(j<N&&j-i<4&&!strip[j].stepped&&!strip[j].joint&&Math.abs(strip[j+1].top-a.top)<.193)j++
    const b=strip[j]
    const part=!!a.stepped&&!b.joint
    const y=part?Math.max(a.top,b.top):a.top,h=part?y:b.top
    const A=k.lift(a.l,part?y:a.left),B=k.lift(a.r,part?y:a.right)
    const C=k.lift(b.r,part?h:b.right),D=k.lift(b.l,part?h:b.left)
    const low=(item,side)=>k.lift(item[side],item['h'+side]-.091)
    k.art.floor(soil?'earth':'sand',[A,B,C,D],[[0,a.t],[width,a.t],[width,b.t],[0,b.t]],upper,true)
    if(last===null)k.quad(A,B,low(a,'r'),low(a,'l'),face)
    else if(!a.joint&&Math.abs(last-y)>.0001)
      k.quad(A,B,k.lift(a.r,last),k.lift(a.l,last),face)
    if(j===N)k.quad(C,D,low(b,'l'),low(b,'r'),face)
    k.quad(A,D,low(b,'l'),low(a,'l'),edge)
    k.quad(C,B,low(a,'r'),low(b,'r'),edge)
    i=j;last=h
  }
  // Continuous timber on the downhill side, with clear gaps at forks.
  let begin=null,side=1
  const foot=a=>k.point(...a.p,0,side*(width*.5+.024),a.angle)
  for(let i=0;i<=N;i++){
    const a=strip[i]
    if(a.t<1.49||total-a.t<1.49||!a.rail){begin=null;continue}
    if(!begin)side=a.hl<a.hr?-1:1
    const p=foot(a)
    if(!clear(p)){begin=null;continue}
    if(begin&&a.t-begin.t<1.826&&strip[i+1]?.rail)continue
    if(begin){
      const q=foot(begin)
      if(clear(between(p,q,.5))&&k.dist(p,q)<3.6){
        for(const y of [.645,1.14])
          beam(k,k.lift(q,begin.top+y),k.lift(p,a.top+y),.116,.102,0x7c5840)
      }
    }
    k.box(...p,.127,.128,a.angle,Math.min(a.hl,a.hr)-.18,a.top+1.195,0x5c4230,0x87654d)
    begin=a
  }
}
