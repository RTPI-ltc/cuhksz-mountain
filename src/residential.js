// Common construction details. Repeating units use procedural UVs, while
// projections, soffits, corners, shadow gaps and the street level stay 3D.
import {site,rectCorners,signs,pi} from './site.js'
import {volume,edge,parapet,roofPlant,metal,concrete,frame,milk} from './envelope.js'
import {dormStrip} from './shaw.js'

export function arrayRoof(s,u,v,w,d,h,a=0,shade=0xd6dee7,grid=true){
  const f=site(s.k,[...s.p(u,v),s.angle+a],s.y(u,v)+h)
  const n=Math.max(1,Math.floor(d/2.28)),b=d/n
  f.patch(0,0,w+.45,d+.25,'roof',.021)
  for(let j=0;j<n;j++){
    const start=j*b-d*.5,end=start+b*.92
    const A=f.q(-w/2,start,.68),B=f.q(-w/2,end,.18),C=f.q(w/2,end,.18),D=f.q(w/2,start,.68)
    f.k.art.put('solar',[A,B,C,D],[[0,1],[0,0],[w/2.1,0],[w/2.1,1]],shade)
    f.panel([-w/2,start],[w/2,start],.1,.68,0x9a9fa0)
    f.panel([w/2,end],[-w/2,end],.1,.18,0x9d9ea1)
  }
  if(grid){
    for(let j=0;j<=n;j++)f.post(0,j*b-d*.5,w+.26,.116,.04,.71,0xaeb2af)
    for(const i of signs)f.post(i*(w*.5+.16),0,.18,d+.17,.09,.77,concrete)
  }
}
// Steel grilles hanging in front of the window and air conditioning unit.
export function screenBay(e,lo,hi,rows,{n=Math.round(e.w/3.37),left=0,right=e.w,depth=.58,shift=.03,full=true,trim=0xefece6,facade=0xfffcf6,open=true,vent=false}={}){
  const bay=(right-left)/n,dy=(hi-lo)/rows
  if(n<1)return
  for(let j=0;j<rows;j++){
    const y=lo+j*dy,top=y+dy
    dormStrip(e,'lightBay',left,right,y,top,n,1,facade,.054)
    if(full)e.bar(left,right,y-.05,y+.115,trim,depth+.14,-.014,0xcecfc9,true)
    for(let i=0;i<n;i++){
      const x=left+(i+shift)*bay,X=x+bay*.31
      if(open&&(i*3+j)%7===3){
        const start=left+(i+.69)*bay
        e.panel(start,start+.19*bay,y+dy*.277,y+dy*.666,0x252933,.067)
        const p=e.l.q
        e.l.k.quad(p(start,.077,y+dy*.274),p(start+.147*bay,.462,y+dy*.274),
          p(start+.147*bay,.462,y+dy*.67),p(start,.077,y+dy*.67),0x8495a6)
        e.panel(start+.142*bay,start+.157*bay,y+dy*.27,y+dy*.68,trim,.464)
      }
      const lower=y+(full?.11:.62),upper=top-(full?.05:.09)
      if(vent){
        const q=e.l.q,d=depth+.04
        e.l.k.art.skin('airScreen',[q(x,d,lower),q(X,d,lower),q(X,d,upper),q(x,d,upper)],1,1)
        e.panel(x-.027,X+.027,lower-.066,lower+.036,trim,d+.073)
        e.panel(x-.026,X+.026,upper-.079,upper+.016,trim,d+.073)
        e.panel(x,X,lower+.895,lower+.938,trim,d+.066)
      }else e.panel(x,X,lower,upper,'louver',depth+.04)
      for(const offset of [x,X]){
        const p=e.l.q
        e.l.k.quad(p(offset,.053,lower),p(offset,depth+.061,lower),
          p(offset,depth+.061,upper),p(offset,.053,upper),trim)
      }
      e.panel(x-.016,x+.041,lower,upper,trim,depth+.069)
      e.panel(X-.037,X+.026,lower,upper,trim,depth+.069)
      if(!full)e.bar(x,X,upper-.062,upper+.033,trim,depth,.058)
    }
  }
}

export function cantilever(e,lo,hi,n,options={}){
  const {left=0,right=e.w,accent=0x6b7172,rim=0xe9e7e1,reach=1,bays=Math.round((right-left)/3.51),
    stock=false,barDepth=.1,divider=true,upper=0x3d4245}=options
  const dy=(hi-lo)/n
  for(let j=0;j<n;j++){
    const y=lo+dy*j
    dormStrip(e,stock?'roomBay':'openBay',left,right,y,y+dy,bays,1,0xfbfbfc,.068)
    e.bar(left,right,y-.104,y+.083,rim,reach+.137,-.006,0x999897,true)
    e.panel(left,right,y+.108,y+.977,'louver',reach+.031,accent)
    e.panel(left,right,y+.95,y+1.067,upper,reach+.079)
    if(!stock){
      const b=(right-left)/bays
      for(let i=0;i<bays;i++){
        const x=left+b*i
        e.panel(x+.24*b,x+.965*b,y+dy*.87,y+dy*.94,0x999795,.15)
        if(i*2%5+j%3===3)e.panel(x+.35*b,x+.475*b,y+1.46,y+2.13,0x788697,reach*.635)
      }
    }
  }
  e.bar(left,right,hi-.12,hi+.18,rim,reach+.137,-.022,concrete,true)
  if(divider)for(let j=0;j<=bays;j++){
    const a=left+j*(right-left)/bays
    e.bar(a-barDepth,a+barDepth,lo,hi,rim,reach-.018,.031)
  }
}

export function accessCore(e,x,w,b,t,rows,accent=0x7b8795,depth=.245){
  e.panel(x,x+w,b,t,accent,depth)
  e.pane(x+.21,x+w-.21,b+.15,t-.11,0xdcddea,depth+.038,3,rows*1.05)
  for(let j=0;j<rows;j++)e.panel(x,x+w,b+(t-b)*j/rows,b+(t-b)*j/rows+.2,concrete,depth+.062)
  for(let j=0;j<=3;j++){
    const a=x+.158+(w-.316)*j/3
    e.bar(a-.055,a+.055,b,t,concrete,.137,depth+.014)
  }
}
