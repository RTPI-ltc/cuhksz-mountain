// A site frame shares one horizontal datum or follows the grade at each point.
import { ShapeUtils, Vector2 } from 'three'
export const lowerGrid=[293.5,287.5,-.8468]
export const pi=Math.PI
export const signs=[-1,1]
export const lerp=(a,b,t)=>a+(b-a)*t
export const between=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t))
export const rectCorners=(u,v,w,d)=>[[u-w/2,v-d/2],[u-w/2,v+d/2],[u+w/2,v+d/2],[u+w/2,v-d/2]]
export function arc(u,v,r,d,start=0,stop=2*pi,n=24){
  return Array.from({length:n+(stop-start<2*pi?1:0)},(_,i)=>{
    const a=lerp(start,stop,i/n)
    return [u+r*Math.cos(a),v+d*Math.sin(a)]
  })
}
export function smooth(P,n=4,loop=true){
  const list=[]
  const get=i=>P[loop?(i+P.length)%P.length:Math.max(0,Math.min(i,P.length-1))]
  for(let i=0;i<P.length-(loop?0:1);i++){
    const a=get(i-1),b=P[i],c=get(i+1),d=get(i+2)
    for(let j=0;j<n;j++){
      const t=j/n
      list.push(b.map((x,k)=>x+.5*t*((c[k]-a[k])+t*(2*a[k]-5*x+4*c[k]-d[k]+t*(3*(x-c[k])+d[k]-a[k])))))
    }
  }
  if(!loop)list.push(P.at(-1))
  return list
}
export function site(k,origin=lowerGrid,level=null){
  const [x,z,angle]=origin
  const p=(u,v)=>k.point(x,z,u,v,angle)
  const uv=([X,Z])=>[(X-x)*Math.cos(angle)+(Z-z)*Math.sin(angle),(Z-z)*Math.cos(angle)-(X-x)*Math.sin(angle)]
  const y=typeof level==='function'?level:level==null?(u,v)=>k.at(...p(u,v)):()=>level
  const q=(u,v,h=0)=>k.lift(p(u,v),y(u,v)+h)
  const clear=(u,v,r=.2)=>k.clear(...p(u,v),r)
  const post=(u,v,w,d,b,t,c,top=c,a=0,bottom=false)=>{
    const h=y(u,v)
    k.box(...p(u,v),w,d,angle+a,h+b,h+t,c,top,bottom)
  }
  const base=(P,b,t,c,top=c,under=false)=>{
    const center=k.mid(P),h=y(...center)
    k.block(k.ring(P.map(a=>p(...a))),h+b,h+t,c,top,under)
  }
  const panel=(a,b,lo,hi,key,tint=0xffffff)=>{
    const pts=[q(...a,lo),q(...b,lo),q(...b,hi),q(...a,hi)]
    if(typeof key==='string')k.art.skin(key,pts,k.dist(a,b),hi-lo,tint)
    else k.quad(...pts,key)
  }
  const sign=(a,b,lo,hi,text,sub='',opts={})=>k.art.sign([q(...a,lo),q(...b,lo),q(...b,hi),q(...a,hi)],text,sub,opts)
  function drape(list,key,h,tint,locals=list){
    if(level!==null||!k.at.drape)return false
    return k.at.drape(list.map(a=>p(...a)),locals,h,(pts,uv,triangles)=>{
      if(typeof key==='string'){
        const [w,d]=k.art.surfaces[key]
        k.art.put(key,pts,uv.map(([a,b])=>[a/w,-b/d]),tint,triangles,false,true)
      }else for(const [a,b,c] of triangles)k.triangle(pts[a],pts[b],pts[c],key)
    })
  }
  // A rectangular patch is subdivided only when it follows the
  // terrain. Offset is relative to the local grade, not sea level.
  function patch(u,v,w,d,key,h=.082,tint=0xffffff,a=0){
    if(w<=0||d<=0)return
    if(level===null){
      const L=rectCorners(0,0,w,d),P=L.map(([x,z])=>k.point(u,v,x,z,a))
      if(drape(P,key,h,tint,a?L:P))return
    }
    const slope=level==null||typeof level==='function'
    const cols=slope?Math.ceil(w/3.6):1,rows=slope?Math.ceil(d/3.6):1
    const f=(i,j)=>k.point(u,v,(i/cols-.5)*w,(j/rows-.5)*d,a)
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const list=[f(i,j),f(i,j+1),f(i+1,j+1),f(i+1,j)]
      const pts=list.map(([x,z])=>q(x,z,h))
      if(typeof key==='string')k.art.floor(key,pts,a?list.map(([x,z])=>k.point(0,0,x-u,z-v,-a)):list,tint,true)
      else k.quad(...pts,key)
    }
  }
  function fill(P,key,h=.094,tint=0xffffff){
    if(level===null&&k.at.drape){
      // Clip a concave site to terrain faces one convex triangle at a time.
      const triangles=ShapeUtils.triangulateShape(P.map(([u,v])=>new Vector2(u,v)),[])
      if(triangles.length&&triangles.every(ids=>drape(ids.map(i=>P[i]),key,h,tint)))return
    }
    const pts=P.map(([u,v])=>q(u,v,h))
    if(typeof key==='string')k.art.floor(key,pts,P,tint)
    else k.cap(P.map(a=>p(...a)),y(...k.mid(P))+h,key)
  }
  const stripe=(a,b,w,key,h=.105,tint=0xffffff)=>{
    const m=between(a,b,.5)
    patch(...m,k.dist(a,b),w,key,h,tint,Math.atan2(b[1]-a[1],b[0]-a[0]))
  }
  // A mitred ribbon on the slope with continuous edge joints at corners.
  function path(P,w,key,h=.11,loop=false,tint=0xffffff){
    const side=(a,b)=>{
      const l=k.dist(a,b)||1
      return [(a[1]-b[1])/l,(b[0]-a[0])/l]
    }
    const offsets=P.map((b,i)=>{
      const f=i>0||loop?side(P[(i+P.length-1)%P.length],b):side(b,P[1])
      const g=i<P.length-1||loop?side(b,P[(i+1)%P.length]):f
      const norm=between(f,g,.5),s=w/Math.max(.72,2*(norm[0]**2+norm[1]**2))
      return [b.map((v,j)=>v-s*norm[j]),b.map((v,j)=>v+s*norm[j])]
    })
    const road=['avenue','highway','twoway','serviceLane'].includes(key)
    let travel=0
    for(let i=0;i<P.length-(loop?0:1);i++){
      const [a,b]=offsets[i],[c,d]=offsets[(i+1)%P.length]
      const end=travel+k.dist(P[i],P[(i+1)%P.length])
      const uv=road?[[0,travel],[1,travel],[1,end],[0,end]]:undefined
      travel=end
      if(drape([a,b,d,c],key,h,tint,uv))continue
      const m=level==null?Math.max(1,Math.ceil(k.dist(b,d)/3.6)):1
      for(let j=0;j<m;j++){
        const list=[between(a,c,j/m),between(b,d,j/m),between(b,d,(j+1)/m),between(a,c,(j+1)/m)]
        const pts=list.map(t=>q(...t,h))
        if(typeof key==='string')k.art.floor(key,pts,list,tint,true)
        else k.quad(...pts,key)
      }
    }
  }
  function fall(a,b,lo,hi,c){
    if(level!==null||!k.at.drape?.cuts)return panel(a,b,lo,hi,c)
    const cuts=k.at.drape.cuts(p(...a),p(...b))
    for(let i=1;i<cuts.length;i++)panel(between(a,b,cuts[i-1]),between(a,b,cuts[i]),lo,hi,c)
  }
  // Project each side separately so the kerb never spans an entire hollow.
  function kerb(a,b,w,lo,hi,c,top=c){
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const f=(pt,side)=>k.point(...pt,0,side*w*.5,yaw)
    const P=[f(a,-1),f(a,1),f(b,1),f(b,-1)]
    for(let i=0;i<4;i++)fall(P[i],P[(i+1)%4],lo,hi,c)
    if(!drape(P,top,hi))k.quad(...P.map(pt=>q(...pt,hi)),top)
  }
  function rail(a,b,lo=.11,height=1.03,metal=0x474d4c,step=1.65){
    const n=Math.max(1,Math.round(k.dist(a,b)/step)),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    for(let j=0;j<=n;j++){
      const c=between(a,b,j/n)
      post(...c,.065,.085,lo-.08,lo+height,metal,metal,yaw)
    }
    kerb(a,b,.087,lo+height-.065,lo+height,metal)
    for(const t of [.22,.5,.78])fall(a,b,lo+t*height,lo+t*height+.038,metal)
  }
  function planter(u,v,w,d,h=.46,a=0,shrubs=true){
    if(!clear(u,v,Math.min(w,d)*.45))return
    const rim=0xb5af9f
    post(u,v,w,d,-.23,h,rim,0xd2cbbd,a)
    post(u,v,w-.38,d-.38,h,h+.03,0x635339,0x635339,a)
    if(shrubs){
      const P=rectCorners(0,0,w-.23,d-.23).map(([s,t])=>k.point(u,v,s,t,a))
      base(P,h,h+.41,0x486b31)
      fill(P,'hedge',h+.43,0xcaf192)
    }
  }
  function bench(u,v,a=0,back=true){
    if(!clear(u,v,1.25))return
    const pos=(i,j)=>k.point(u,v,i,j,a),c=0x6d6c66
    for(const i of [-.89,.89]){
      post(...pos(i,0),.22,.53,-.25,.47,c,c,a)
      if(back)post(...pos(i,-.26),.086,.093,.4,.95,c,c,a)
    }
    for(let j=-1;j<=1;j++)post(...pos(0,j*.174),2.34,.152,.47,.56,0x875233,0xa57149,a)
    if(back)for(const b of [.67,.84])post(...pos(0,-.302),2.34,.088,b,b+.14,0x915d39,0xbb8661,a)
  }
  function light(u,v,h=4.1,a=0,c=0x525557){
    if(!clear(u,v,.43))return
    post(u,v,.18,.18,-.33,h,c,c,a)
    post(u,v,.32,.32,-.18,.38,c,c,a)
    post(u,v,.26,.26,h-.06,h+.42,0xe7e2cd,0xe4dbc6,a)
    post(u,v,.38,.38,h+.42,h+.49,c,c,a)
  }
  function diffuser(u,v,h,w,d,radius=4.91,drop=3.2,strength=1){
    const corners=w&&d?rectCorners(u,v,w,d).map(a=>q(...a,h-.009)):null
    const origin=q(u,v,h)
    k.fixture(origin,corners,radius,drop,strength)
    k.art.reflector(origin,h,w,d,angle,strength)
  }
  const tree=(u,v,r=3,tint=.52,kind=2,rise=null)=>k.plant(...p(u,v),r,tint,kind,rise===null?undefined:y(u,v)+rise)
  return {k,p,q,uv,y,post,base,panel,sign,patch,fill,stripe,path,kerb,rail,planter,bench,light,diffuser,tree,clear,angle}
}
