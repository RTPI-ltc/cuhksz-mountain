// Plan from the actual floor under the rider. Work in a small square
// around the route, rasterising a new slice only after crossing the
// margin or changing floor. Turning the camera reuses the same canvas.
const half=32,scale=12
const tau=2*Math.PI
const stroke=(g,path,c,w)=>{
  g.strokeStyle=c;g.lineWidth=w;g.stroke(path)
}
function tile({batches,trees,thresholds,lifts},v){
  const {x,z,y}=v
  const img=document.createElement('canvas')
  img.width=img.height=half*2*scale
  const ctx=img.getContext('2d')
  ctx.fillStyle='#d4e4c7';ctx.fillRect(0,0,img.width,img.height)
  ctx.scale(scale,scale);ctx.translate(half-x,half-z)
  const l=x-half,r=x+half,b=z-half,f=z+half
  const sky=y+1.27
  const deck=new Path2D(),treads=new Path2D(),water=new Path2D(),tables=new Path2D(),walls=new Path2D()
  function triangle(path,a,c,d,h,u,v,det){
    path.moveTo(a,c)
    // Consistent winding lets overlapping solids occupy the same footprint.
    if(det>0){path.lineTo(d,h);path.lineTo(u,v)}
    else{path.lineTo(u,v);path.lineTo(d,h)}
    path.closePath()
  }
  for(const o of batches){
    if(o.l>r||o.r<l||o.b>f||o.f<b||o.h<y-.65||o.d>sky)continue
    const {p,ix}=o
    for(let j=o.start;j<o.end;j+=3){
      const i=(ix?ix[j]:j)*3,k=ix?ix[j+1]*3:i+3,t=ix?ix[j+2]*3:i+6
      const B=p[i+1],E=p[k+1],H=p[t+1],bottom=Math.min(B,E,H),top=Math.max(B,E,H)
      if(top<y-.65||bottom>sky)continue
      const A=p[i],D=p[k],G=p[t]
      if(Math.min(A,D,G)>r||Math.max(A,D,G)<l)continue
      const C=p[i+2],F=p[k+2],I=p[t+2]
      if(Math.min(C,F,I)>f||Math.max(C,F,I)<b)continue
      if(bottom<sky&&top>=sky&&top-bottom>.077){
        // Cut each wall triangle at chest height. Glazed passages use the
        // very same triangles and open leaves that stop the walker.
        let a,c,d,h
        const ab=(B<sky)!==(E<sky),bc=(E<sky)!==(H<sky)
        if(ab){
          const n=(sky-B)/(E-B)
          a=A+n*(D-A);c=C+n*(F-C)
        }else{
          const n=(sky-B)/(H-B)
          a=A+n*(G-A);c=C+n*(I-C)
        }
        if(bc){
          const n=(sky-E)/(H-E)
          d=D+n*(G-D);h=F+n*(I-F)
        }else{
          const n=(sky-B)/(H-B)
          d=A+n*(G-A);h=C+n*(I-C)
        }
        if((d-a)**2+(h-c)**2>.011){walls.moveTo(a,c);walls.lineTo(d,h)}
        continue
      }
      const den=(D-A)*(I-C)-(G-A)*(F-C)
      const area=Math.abs(den)*.5
      if(top-bottom>.153||area<.059)continue
      const height=(B+E+H)/3-y
      if(o.wet)triangle(water,A,C,D,F,G,I,den)
      else if(height<.333){
        const long=Math.max((A-D)**2+(C-F)**2,(G-D)**2+(I-F)**2,(G-A)**2+(I-C)**2)
        const steps=long>2.37&&area*2/Math.sqrt(long)<.426&&Math.abs(height)>.061
        triangle(steps?treads:deck,A,C,D,F,G,I,den)
      }else if(area<19)triangle(tables,A,C,D,F,G,I,den)
    }
  }
  ctx.lineCap='round';ctx.lineJoin='round'
  ctx.fillStyle='#80c8cd';ctx.fill(water)
  ctx.fillStyle='#f9f2e2';ctx.fill(deck)
  ctx.fillStyle='#e7d2ae';ctx.fill(treads)
  stroke(ctx,treads,'#a7967b',.042)
  ctx.fillStyle='#b0bfba';ctx.fill(tables)
  for(const o of trees){
    const {min,max}=o.bounds
    if(min.x>r||max.x<l||min.z>f||max.z<b)continue
    const m=o.m
    for(let i=0;i<m.length;i+=16){
      const X=m[i+12],Z=m[i+14],Y=m[i+13]
      if(X>r||X<l||Z>f||Z<b||Y>y+1||Y<y-1.493)continue
      const size=Math.hypot(m[i],m[i+1],m[i+2])
      if(size<1.8)continue
      ctx.fillStyle='#86b484'
      ctx.beginPath();ctx.arc(X,Z,Math.min(1.31,size*.122),0,tau);ctx.fill()
      ctx.fillStyle='#598767'
      ctx.beginPath();ctx.arc(X,Z,.212,0,tau);ctx.fill()
    }
  }
  stroke(ctx,walls,'#59766f',.165)
  for(const {p:[X,Y,Z],angle,width} of thresholds){
    if(Math.abs(Y-y)>.42||X>r||X<l||Z>f||Z<b)continue
    const d=Math.cos(angle)*width*.447,e=Math.sin(angle)*width*.447
    const p=new Path2D()
    p.moveTo(X-d,Z-e);p.lineTo(X+d,Z+e)
    stroke(ctx,p,'#d0eee4',.57)
    stroke(ctx,p,'#34b095',.156)
  }
  for(const lift of lifts){
    if(!lift.stops.some(t=>Math.abs(t.y-y)<.46))continue
    ctx.save();ctx.translate(lift.x,lift.z);ctx.rotate(lift.angle)
    ctx.fillStyle='#d0c2e5';ctx.fillRect(-1.116,-2.297,2.232,2.174)
    const chevrons=new Path2D()
    for(const i of [-1,1]){
      const h=-1.189+i*.275
      chevrons.moveTo(-.463,h);chevrons.lineTo(0,h+i*.391);chevrons.lineTo(.463,h)
    }
    stroke(ctx,chevrons,'#6e4d9c',.172)
    ctx.restore()
  }
  return {img,x,y,z}
}
export function floorTiles(data){
  let last,next
  const fits=(view,v)=>view&&Math.abs(view.x-v.x)<=9&&Math.abs(view.z-v.z)<=9&&Math.abs(view.y-v.y)<=.63
  return (ctx,v,flight)=>{
    // Keep the departure plan on screen in the lift. Cut the destination
    // floor while the doors are closed, before the exit view is drawn.
    if(flight){
      last??=tile(data,{...v,y:flight.src.y})
      if(flight.elapsed>.841&&!next)next=tile(data,{...v,y:flight.dst.y})
    }else{
      if(!fits(last,v))last=fits(next,v)?next:tile(data,v)
      next=null
    }
    ctx.drawImage(last.img,last.x-half,last.z-half,2*half,2*half)
  }
}
