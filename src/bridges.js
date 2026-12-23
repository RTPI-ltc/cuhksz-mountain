// Estimated deck profiles. The ground grid only describes the hillside and
// roads below. The routes into the hill keep one datum across each span.
import {site,between,pi,signs} from './site.js'
import {origin} from './streetscape.js'
import {stair} from './teaching.js'
import {beam} from './spatial.js'
const concrete=0xb4b2aa,paint=0xeae6da,steel=0x7b858a
const motorway=new Set([166211928,171486436,171486431,310229039,310229862])
const crossing=556004694
const stairs=[556004696,665213781,665213783,665213784]
const grade=(x,z)=>z<505?66.47+(505-z)*.0183:66.47-(z-505)*.0082

function portal(k,a,b,y,w){
  const f=site(k,[...a,Math.atan2(b[1]-a[1],b[0]-a[0])],y)
  for(const j of signs){
    f.post(-1.6,j*(w*.5+.81),5.87,1.59,-5.1,4.57,0x989992)
    f.post(.62,j*(w*.5+.86),1.05,1.81,-.7,4.59,0xb8b9b3)
    f.post(1,j*(w*.5+.86),.46,1.24,.13,1.54,0x464646)
    for(let t=0;t<4;t++)f.post(1.23,j*(w*.5+.86),.08,1.24,.23+t*.341,.36+t*.341,0xf3c139)
    f.post(-4.42,j*(w*.5+.78),6.61,1.32,2.86,6.54,0x97988f)
  }
  const r=w*.5+.66,point=(a,rise,d)=>f.q(d,Math.cos(a)*r,3.91+Math.sin(a)*(3.61+rise))
  for(let j=0;j<18;j++){
    const a=j*pi/18,b=(j+1)*pi/18
    k.quad(point(a,0,1.26),point(b,0,1.26),point(b,1.14,1.26),point(a,1.14,1.26),j%2?0xb3b4aa:0xcac9bf)
    k.quad(point(a,0,1.26),point(b,0,1.26),point(b,0,-21),point(a,0,-21),0x51504d)
    k.quad(point(a,1.14,1.26),point(b,1.14,1.26),point(b,1.14,-19),point(a,1.14,-19),concrete)
    k.triangle(point(a,0,-5.8),point(b,0,-5.8),f.q(-5.8,0,3.67),0x1e2221)
  }
  f.post(-6.32,0,.71,w+1.25,-1.16,4.019,0x292b2c)
  f.post(-3.7,0,9.3,w,-.22,.1,0x4e5051)
  for(let j=1;j<4;j++)f.post(j*-1.54,0,.183,.55,7.25,7.42,0xeee6c6)
}

function expressway(k,road){
  const P=road.pts,w=road.width,W=w*.5
  k.art.area('Yanlong Avenue')
  const s=site(k,origin,grade)
  s.path(P,w,'asphalt',0,false,0xe1e5e3)
  let start=0
  for(let j=1;j<P.length;j++){
    const a=P[j-1],b=P[j],len=k.dist(a,b),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const p=(u,v)=>k.point(...a,u,v,yaw)
    const lanes=w>7?3:1
    const line=(v,width,lo,hi,c)=>s.kerb(p(0,v),p(len,v),width,lo,hi,c)
    for(const h of signs){
      line(h*(W-.19),.406,-.92,.643,concrete)
      line(h*(W-.15),.153,.984,1.078,steel)
      line(h*(W-.8),.123,.027,.041,h===-1?0xe6c45b:paint)
      for(let u=1;u<len;u+=4.21)s.post(...p(u,h*(W-.15)),.095,.105,.62,1.06,steel)
    }
    for(let f=1;f<lanes;f++){
      const v=(f/lanes-.5)*(w-1.61)
      for(let u=-(start%10);u<len;u+=10){
        if(u+4.17<=0)continue
        s.stripe(p(Math.max(0,u),v),p(Math.min(len,u+4.17),v),.124,paint,.048)
      }
    }
    line(0,w-.21,-1.06,-.017,0x958f84)
    for(const side of signs)line(side*w*.26,w*.189,-1.45,-.94,0x8e8a80)
    for(let u=15-(start%30);u<len;u+=30){
      if(u<0)continue
      const [x,z]=p(u,0)
      if(!k.clear(x,z,2.21)||Math.hypot(x+45.3,z-385.6)<12||
        (x>-118&&x<-96&&z>382&&z<409))continue
      const base=k.at(x,z)-s.y(x,z)
      if(base>-2.58)continue
      for(const side of w>7?signs:[0]){
        const v=w*.194*side
        s.post(...p(u,v),1.64,1.69,base-1.31,-2.05,concrete,concrete,yaw)
        s.post(...p(u,v),1.85,2.38,-2.55,-1.37,0x948f85,0x948f85,yaw)
      }
      s.post(x,z,1.89,w*.86,-2.47,-1.29,0x9c9b94,0x9c9b94,yaw,true)
    }
    for(let u=16-start%28;u<len-3;u+=28){
      if(u<2)continue
      const side=lanes===3?[-3.26,3.26,0][Math.floor(k.random()*3)]:0
      const f=site(k,[...p(u,side),yaw],s.y(...p(u,side)))
      const c=[0xe9e8de,0x36526a,0x754847,0xa2a2a3,0x414a4f,0x33576c][Math.floor(k.random()*6)]
      f.post(0,0,4.27,1.78,.25,.96,c)
      f.post(-.27,0,2.5,1.67,.91,1.49,0x39505a,c)
      for(const d of signs)for(const r of signs)f.post(1.37*d,r*.818,.61,.247,.032,.53,0x313535)
      f.post(-2.15,0,.06,1.43,.55,.67,0x9f3936)
    }
    start+=len
  }
  if(road.osmId===166211928)portal(k,P[0],P[1],grade(...P[0]),w)
  if(road.osmId===171486436)portal(k,P.at(-1),P.at(-2),grade(...P.at(-1)),w)
}

// Grey ribbed covers visible between the upper residences and the forest in
// VR 181 and 182. The two carriageways diverge at the southern portals.
function coveredDrive(k,road){
  const inward=road.osmId===166211932
  const P=inward?[...road.pts].reverse():road.pts
  const w=road.width
  k.art.area('Yanlong Avenue · north portal')
  const end=P.at(-1)
  portal(k,end,P.at(-2),k.at(...end)+.115,w)
  let last=null
  for(let j=1;j<P.length;j++){
    const [x,z]=P[j-1],X=P[j][0],Z=P[j][1],dx=X-x,dz=Z-z
    if(Z<(inward?-327:-323))continue
    const L=Math.hypot(dx,dz),n=Math.max(1,Math.ceil(L/5.41))
    const sx=dz/L,sz=-dx/L
    for(let i=last?1:0;i<=n;i++){
      const u=x+dx*i/n,v=z+dz*i/n
      if(v<(inward?-327:-323))continue
      const h=k.at(u,v)
      const point=(s,y)=>[u+sx*s,h+y,v+sz*s],rim=[]
      const r=w*.5+.82
      // The feeder from Qingchun Road runs beside the outer lane before
      // merging. Carry the western wall round it instead of across it.
      const wing=inward?0:Math.max(0,(-v-248)*.183+3.8-r)
      const base=(s)=>[u+sx*s,k.at(u+sx*s,v+sz*s)+.149,v+sz*s]
      rim.push(base(-r-wing))
      for(let b=0;b<=10;b++){
        const a=b*.1*pi
        rim.push(point(-wing*.5-(r+wing*.5)*Math.cos(a),3.86+3.29*Math.sin(a)))
      }
      rim.push(base(r))
      if(last){
        for(let t=1;t<rim.length;t++){
          const flat=t===1||t===rim.length-1
          const face=[last[t-1],last[t],rim[t],rim[t-1]]
          if(flat)k.art.skin('glass',face,4,2,0xb3afa5)
          else{
            const a=(j*19+i*5+t)%9
            const c=a<2?0xe9ded5:a<5?0xf9fcff:0xf7eee3
            k.art.skin('acoustic',face,1,1,(t<3||t>10)?0xa9a8a1:c)
          }
        }
      }
      for(let t=1;t<rim.length;t++){
        const p=rim[t-1],q=rim[t]
        if(t===1||t===rim.length-1)beam(k,p,q,.21,.227,0xbdbbb5)
        else{
          const a=t*pi*.1-.15
          const dy=Math.sin(a)*.136,du=-Math.cos(a)*.13
          const top=([x,y,z],d)=>[x+sx*du+sz*d,y+dy,z+sz*du-sx*d]
          k.quad(top(p,-.08),top(q,-.08),top(q,.08),top(p,.08),0xe0ddd6)
          k.quad(p,q,top(q,.08),top(p,.08),0x92918d)
        }
      }
      last=rim
    }
  }
  k.flush('Upper hillside · covered carriageway')
}

function overpass(k,a,b,h,w,setback=0){
  const A=k.lift(a,h-.22),B=k.lift(b,h-.22)
  beam(k,A,B,w,.49,0x969b9c)
  const s=site(k,origin,h)
  s.stripe(a,b,w-.12,'ash',.054)
  const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
  for(const i of signs){
    const v=i*(w*.5-.11),start=k.point(...a,setback,v,yaw),end=k.point(...b,-setback,v,yaw)
    s.kerb(start,end,.23,-.46,.27,0xb7bbb8)
    s.rail(start,end,.26,.99,0x6f7b7f,2.62)
    s.panel(start,end,.27,1.13,'pickets')
  }
}

export function bridges(k,roads){
  k.art.area('Footbridges')
  for(const r of roads)if([166211932,310231094].includes(r.osmId))coveredDrive(k,r)
  const above=59.95
  for(const r of roads.filter(r=>r.bridge)){
    const {pts:P,osmId:id}=r
    if(id===1493919267)continue // the small arch bridge is part of the wetland
    if(motorway.has(id)){expressway(k,r);continue}
    if(id===crossing){
      k.art.area('Longxiang Boulevard · footbridge')
      overpass(k,P[0],P[1],above,3.83,2.15)
      const s=site(k,origin,above)
      for(const p of P){
        s.post(...p,5.42,5.36,-.61,.039,concrete,concrete,.749,true)
        s.post(...p,1.24,2.94,-8.61,-.57,concrete,concrete,.749)
      }
      continue
    }
    if(stairs.includes(id)){
      const [a,b]=k.at(...P[0])>k.at(...P[1])?[P[1],P[0]]:P
      const A=k.dist(P[0],[338.1,474])<2||k.dist(P[0],[375.6,508])<2?P[1]:P[0]
      const B=A===a?b:a,y=k.at(...A),len=k.dist(A,B),angle=Math.atan2(B[1]-A[1],B[0]-A[0])
      stair(site(k,origin,y),...A,.08,above-y,len-2.58,2.65,angle)
      continue
    }
    // Smaller crossings in the surrounding city, retaining a level deck.
    const y=Math.max(...P.map(p=>k.at(...p)))+(r.width>7?2.7:4.7)
    for(let i=1;i<P.length;i++){
      const a=P[i-1],b=P[i],len=k.dist(a,b)
      if(len<.15)continue
      overpass(k,a,b,y,r.width)
      const n=Math.max(1,Math.ceil(len/33))
      for(let j=0;j<n;j++){
        const p=between(a,b,j/n)
        k.box(...p,1.04,r.width*.67,Math.atan2(b[1]-a[1],b[0]-a[0]),k.at(...p)-1,y-.2,concrete)
      }
    }
  }
  k.flush('Bridges')
}
