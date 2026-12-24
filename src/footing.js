// Walking uses the rendered mesh, including the individual treads and
// the underside of an elevated deck. Keep a small grid around the walker.
// No extra copy of the campus-wide triangle array is needed.
import {floorTiles} from './walk-plan.js'
const step=.352,drop=.6,radius=.181,head=1.82
const count=16,width=2
const inside=(u,v)=>u>=-1e-6&&v>=-1e-6&&u+v<=1.000001
const clamp=n=>Math.min(1,Math.max(n,0))
function rail(x,z,lo,hi,a,b,c,d,e,f){
  if((b<lo&&e<lo)||(b>hi&&e>hi))return false
  const dx=d-a,dz=f-c,y=e-b
  let t=clamp(((x-a)*dx+(z-c)*dz)/(dx*dx+dz*dz||1))
  if(y!==0&&b+t*y<lo)t=(lo-b)/y
  if(y!==0&&b+t*y>hi)t=(hi-b)/y
  return (a+t*dx-x)**2+(c+t*dz-z)**2<radius*radius
}

function blocks(model){
  const batches=[],trees=[]
  model.updateMatrixWorld(true)
  model.traverse(o=>{
    if(!o.isMesh||o.renderOnly||o.name==='Shenxian Ridge · terrain')return
    if(o.isInstancedMesh){
      if(o.instanceColor){
        o.computeBoundingBox()
        trees.push({bounds:o.boundingBox,m:o.instanceMatrix.array})
      }
      return
    }
    const a=o.geometry.attributes.position,ix=o.geometry.index?.array
    const m=o.matrixWorld.elements
    const identity=m.every((v,i)=>v===(i%5===0?1:0))
    const p=identity?a.array:a.clone().applyMatrix4(o.matrixWorld).array
    const wet=o.material?.name==='lagoon'||o.material?.name==='reflection'||o.material?.isMeshPhongMaterial&&!o.name.startsWith('Music arcade')
    const n=ix?.length??a.count
    for(let start=0;start<n;start+=240){
      const end=Math.min(n,start+240)
      let l=Infinity,r=-Infinity,b=Infinity,f=-Infinity,d=Infinity,h=-Infinity
      for(let j=start;j<end;j++){
        const k=(ix?ix[j]:j)*3
        l=Math.min(l,p[k]);r=Math.max(r,p[k]);b=Math.min(b,p[k+2]);f=Math.max(f,p[k+2])
        d=Math.min(d,p[k+1]);h=Math.max(h,p[k+1])
      }
      batches.push({p,ix,start,end,l,r,b,f,d,h,wet,name:o.name})
    }
  })
  return {batches,trees}
}

export function footing(model,at,street=null){
  const {batches,trees}=blocks(model)
  const bins=Array.from({length:count*count},()=>[])
  let left=Infinity,back=Infinity,base=Infinity
  const cell=(x,l)=>Math.floor((x-l)/width)
  function index(item,l,r,b,f){
    const u0=Math.max(0,cell(l,left)),u1=Math.min(count-1,cell(r,left))
    const v0=Math.max(0,cell(b,back)),v1=Math.min(count-1,cell(f,back))
    for(let j=v0;j<=v1;j++)for(let i=u0;i<=u1;i++)bins[i+j*count].push(item)
  }
  function prepare(x,z,y){
    left=Math.floor(x)-count*width/2
    back=Math.floor(z)-count*width/2
    base=y
    const L=left-radius,R=left+count*width+radius,B=back-radius,F=back+count*width+radius
    for(const bin of bins)bin.length=0
    for(const o of batches){
      if(o.l>R||o.r<L||o.b>F||o.f<B||o.d>base+10||o.h<base-10)continue
      const {p,ix,wet,name}=o
      for(let j=o.start;j<o.end;j+=3){
        const i=(ix?ix[j]:j)*3,k=ix?ix[j+1]*3:i+3,t=ix?ix[j+2]*3:i+6
        const a=p[i],d=p[k],g=p[t],l=Math.min(a,d,g),r=Math.max(a,d,g)
        if(l>R||r<L)continue
        const c=p[i+2],f=p[k+2],s=p[t+2],b0=Math.min(c,f,s),b1=Math.max(c,f,s)
        if(b0>F||b1<B)continue
        const b=p[i+1],e=p[k+1],h=p[t+1],lo=Math.min(b,e,h),hi=Math.max(b,e,h)
        if(lo>base+10||hi<base-10)continue
        const ux=d-a,uy=e-b,uz=f-c,vx=g-a,vy=h-b,vz=s-c
        const den=ux*vz-vx*uz
        const level=den*den>((uy*vz-uz*vy)**2+(ux*vy-uy*vx)**2)*1.25
        if(!level&&Math.abs(den)<1e-12&&hi-lo<1e-5)continue
        index({a,b,c,d,e,f,g,h,s,l,r,b0,b1,lo,hi,ux,uy,uz,vx,vy,vz,den,level,wet,name},
          l-radius,r+radius,b0-radius,b1+radius)
      }
    }
    for(const {bounds:{min,max},m} of trees){
      if(min.x>R||max.x<L||min.z>F||max.z<B)continue
      for(let i=0;i<m.length;i+=16){
        const a=m[i+12],c=m[i+14]
        if(a>R+1||a<L-1||c>F+1||c<B-1)continue
        const size=Math.hypot(m[i],m[i+1],m[i+2]),r=radius+Math.max(.065,size*.039)
        index({tree:true,a,c,lo:m[i+13],hi:m[i+13]+size*1.31,rr:r*r},a-r,a+r,c-r,c+r)
      }
    }
  }
  let reason=''
  function test(x,z,y,up=step,down=drop,over=0){
    reason=''
    if(x< -3330||x>2750||z< -3690||z>2900){reason='extent';return null}
    if(street){
      const h=street(x,z,y)
      if(h!=null){
        if(h>y+up||h<y-down){reason='kerb';return null}
        return h
      }
    }
    let u=cell(x,left),v=cell(z,back)
    if(u<2||u>=count-2||v<2||v>=count-2||Math.abs(y-base)>6){
      prepare(x,z,y)
      u=cell(x,left);v=cell(z,back)
    }
    const bin=bins[u+count*v]
    let floor=at(x,z),water=-Infinity
    // Shaft walls are static. The moving car is walkable only at a
    // matching sill, including the short gap behind the outer doors.
    for(const lift of model.lifts||[]){
      if(Math.abs(x-lift.x)>3||Math.abs(z-lift.z)>3)continue
      const [side,depth]=lift.local(x,z)
      if(depth>0||depth< -2.56||Math.abs(side)>1.26)continue
      const stop=lift.stops.find(t=>t.y<=y+up&&t.y>=y-down)
      if(!stop||depth< -2.011||Math.abs(side)>(depth>-.452?.551:.827)){
        reason=lift.id+' · cab';return null
      }
      floor=Math.max(stop.y,floor)
    }
    if(floor>y+up){reason='uphill';return null}
    for(const p of bin){
      if(!p.level||p.hi<floor-.09||p.lo>y+up||x<p.l||x>p.r||z<p.b0||z>p.b1)continue
      const a=((x-p.a)*p.vz-(z-p.c)*p.vx)/p.den
      const b=((z-p.c)*p.ux-(x-p.a)*p.uz)/p.den
      if(!inside(a,b))continue
      const height=p.b+a*p.uy+b*p.vy
      if(height>y+up)continue
      if(p.wet)water=Math.max(water,height)
      else floor=Math.max(floor,height)
    }
    if(water>floor-.025){reason='water';return null}
    if(floor<y-down){reason='drop';return null}
    // A camera raised over the queue rails samples its own clearance.
    // The pedestrian keeps the original full-height collision envelope.
    const hi=floor+head+over*.43,lo=floor+step+.002+over*.958
    for(const p of bin){
      if(p.lo>hi||p.hi<lo)continue
      if(p.tree){
        if((x-p.a)**2+(z-p.c)**2<p.rr){reason='tree';return null}
        continue
      }
      if(x<p.l-radius||x>p.r+radius||z<p.b0-radius||z>p.b1+radius)continue
      if(Math.abs(p.den)>1e-9){
        const a=((x-p.a)*p.vz-(z-p.c)*p.vx)/p.den,b=((z-p.c)*p.ux-(x-p.a)*p.uz)/p.den
        if(inside(a,b)){
          const h=p.b+a*p.uy+b*p.vy
          if(h>=lo&&h<=hi){reason=p.name;return null}
        }
      }
      if(rail(x,z,lo,hi,p.a,p.b,p.c,p.d,p.e,p.f)||rail(x,z,lo,hi,p.d,p.e,p.f,p.g,p.h,p.s)||
        rail(x,z,lo,hi,p.g,p.h,p.s,p.a,p.b,p.c)){
        reason=p.name;return null
      }
    }
    return floor
  }
  function stepTo(pos,dx,dz){
    const x=pos.x+dx,z=pos.z+dz
    const y=test(x,z,pos.y)
    if(y==null)return false
    pos.x=x;pos.z=z;pos.y=y
    return true
  }
  function move(pos,dx,dz){
    // Subdivide large frame times to prevent skipping a railing.
    const n=Math.ceil(Math.hypot(dx,dz)/.075)
    dx/=n;dz/=n
    let moved=false
    for(let j=0;j<n;j++){
      if(stepTo(pos,dx,dz)){moved=true;continue}
      const len=Math.hypot(dx,dz)
      let slid=false
      for(const angle of [.35,-.35,.7,-.7,1.05,-1.05,1.36,-1.36]){
        const c=Math.cos(angle),s=Math.sin(angle)
        if(c*len<.0001)break
        if(stepTo(pos,(dx*c-dz*s)*c,(dz*c+dx*s)*c)){slid=true;break}
      }
      if(!slid)break
      moved=true
    }
    return moved
  }
  const drawPlan=floorTiles({batches,trees,thresholds:model.thresholds||[],lifts:model.lifts||[]})
  return {test,move,drawPlan,get reason(){return reason}}
}
