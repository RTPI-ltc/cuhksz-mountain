import { collegeBase, colleges } from './colleges.js'
import { yard } from './yard.js'
import { entrance } from './diligentia.js'
import { drawLandmark } from './landmarks.js'
import { street } from './street.js'
import { athletics } from './athletics.js'
import * as T from 'three'

const pi=Math.PI, cos=Math.cos, sin=Math.sin
const cream=0xe5ded0, stone=0xb2ad9e, dark=0x444b51, brass=0xc08d53, glass=0x486676
const point=(x,z,u,v,a)=>[x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a)]
const rect=(x,z,w,d,a=0)=>[[-w,-d],[-w,d],[w,d],[w,-d]].map(([u,v])=>point(x,z,u/2,v/2,a))
const oval=(x,z,w,d,a,n=40)=>Array.from({length:n},(_,i)=>point(x,z,w*cos(i*2*pi/n),-d*sin(i*2*pi/n),a))
const mid=pts=>pts.reduce(([x,z],[a,b])=>[x+a/pts.length,z+b/pts.length],[0,0])
const dist=([x,z],[a,b])=>Math.hypot(x-a,z-b)
const lift=([x,z],h)=>[x,h,z]
const ring=pts=>T.ShapeUtils.isClockWise(pts.map(p=>new T.Vector2(...p)))?pts:pts.slice().reverse()

export function architecture(model,items,roads,at,random,trees,ride=false) {
  const colors=new Map()
  let pos=[],rgb=[],idx=[]
  const standard=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  function vertex(p,c){
    if(!colors.has(c))colors.set(c,new T.Color(c))
    pos.push(...p)
    const {r,g,b}=colors.get(c)
    rgb.push(r,g,b)
  }
  function quad(a,b,c,d,color){
    const k=pos.length/3
    vertex(a,color);vertex(b,color);vertex(c,color);vertex(d,color)
    idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  function cap(pts,y,color,reverse=false) {
    const k=pos.length/3
    for(const p of pts)vertex(lift(p,y),color)
    const faces=T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(...p)),[])
    for(const [a,b,c] of faces)idx.push(k+a,k+(reverse?b:c),k+(reverse?c:b))
  }
  function sides(poly,lo,hi,c,upper=poly){
    for(let i=0,j=poly.length-1;i<poly.length;j=i++)
      quad(lift(poly[j],lo),lift(poly[i],lo),lift(upper[i],hi),lift(upper[j],hi),c)
  }
  function block(pts,lo,hi,c,top=c,bottom=false) {
    sides(pts,lo,hi,c)
    cap(pts,hi,top)
    if(bottom)cap(pts,lo,c,true)
  }
  function box(x,z,w,d,a,lo,hi,c,top=c,bottom=false){block(rect(x,z,w,d,a),lo,hi,c,top,bottom)}
  function line(a,b,w,lo,hi,c) {
    box(...mid([a,b]),dist(a,b)+.04,w,Math.atan2(b[1]-a[1],b[0]-a[0]),lo,hi,c)
  }
  function flush(name,cast=true,material=standard){
    if(!pos.length)return
    const geo=new T.BufferGeometry()
    geo.setIndex(idx)
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.computeVertexNormals()
    const mesh=new T.Mesh(geo,material)
    mesh.name=name
    mesh.castShadow=cast
    mesh.receiveShadow=true
    model.add(mesh)
    pos=[];rgb=[];idx=[]
  }
  // Window bays, mullions, sunshades, parapets and mechanical roof structures.
  function facade(pts,base,roof,n,kind,accent,roofColor,finish) {
    const dorm=kind==='dormitory',edu=kind==='teaching',off=kind==='context'
    const library=kind==='library',hall=kind==='hall',slats=kind==='slats',lab=kind==='lab'
    const top=roof-.55,floor=(top-base)/n
    const glassColors=[0x3d5361,0x466676,0x536e7a,0x608493,0x748d94,0x597688,0x456575]
    for(let i=0;i<pts.length;i++){
      const a=pts[i],b=pts[(i+1)%pts.length],l=dist(a,b)
      if (l<.2)continue
      const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
      const loc=(u,v)=>point(...a,u,v,yaw)
      const panel=(left,right,y1,y2,c,d=.11)=>{
        const A=loc(left,d),B=loc(right,d)
        quad(lift(A,y1),lift(B,y1),lift(B,y2),lift(A,y2),c)
      }
      if(!off)line(a,b,.45,roof-.55,roof+.43,roofColor)
      if(l<2.2)continue
      if(dorm && l<(finish?.[0]===0xefd28e?4:11) && accent){panel(.2,l-.2,base+.3,roof,accent);continue}
      const nb=Math.max(1,Math.round(l/(library?2.85:dorm?3.65:lab?2.45:off?4.8:3.4)))
      const step=l/nb
      const strip=lab||hall||slats||library&&l>23
      for(let f=0;f<n;f++){
        const y=base+floor*f
        const bot=y+floor*(strip?.09:.23),up=y+floor*(strip?.91:.83)
        if(off){panel(.65,l-.65,bot,up,0x728389);continue}
        if((edu||lab||dorm||hall)&&l>6){
          panel(0,l,y+.03,y+.28,0x818078)
          if (lab||hall||dorm&&f%3===0)box(...loc(l/2,.22),l,.69,yaw,y+.05,y+.28,cream)
        }
        for(let j=0;j<nb;j++){
          const t=step*j
          const inset=(strip?.05:finish?.[0]===0xefd28e?.23:dorm?.175:library?.218:edu?.115:.16)*step
          const c=finish&&random()>.31?finish[2]:glassColors[Math.floor(random()*glassColors.length)]
          if(library && !strip)panel(t+inset-.17,t+step-inset+.17,bot-.13,up+.13,0xb37642,.09)
          panel(t+inset,t+step-inset,bot,up,c,.15)
          if(l>7&&step>2.8&&!lab){
            panel(t+step*.5-.055,t+step*.5+.055,bot,up,dark,.21)
          }
          if(dorm){
            if(j%4===1)panel(t,t+.35,y,y+floor,accent||cream,.21)
            if(finish&&finish[0]===0x777e88)panel(t,t+.26,y,y+floor,cream,.235)
            if(finish&&finish[0]===0xefd28e){
              panel(t+.1,t+.23,y,y+floor,whiteFrame,.23)
              panel(t,t+step,y,y+.22,whiteFrame,.26)
              box(...loc(t+.14,.32),.14,.72,yaw,y+.04,y+floor,whiteFrame)
              panel(t+step*.72,t+step*.76,bot,up,whiteFrame,.225)
              panel(t+step*.38,t+step*.75,up-.39,up-.29,whiteFrame,.23)
              panel(t+.25,t+.99,bot,up,0xbabebc,.28)
              for(let r=0;r<6;r++)panel(t+.2,t+1.04,bot+r*.305,bot+.105+r*.305,whiteFrame,.31)
            }
          }
        }
      }
      if(l>4 && (edu||strip||library)){
        for(let j=0;j<=nb;j++){
          if(library&&!strip)continue
          const w=slats?.17:edu?.34:.16
          box(...loc(j*step,.23),w,slats?.9:.58,yaw,base,roof-.16,accent||cream)
        }
      }
      if (!off && !library && !slats && !hall && l>17){
        const p=loc(l*.5,-4.2)
        box(...p,Math.min(8,l*.32),4,yaw,roof,roof+1.45,stone,0xd4d0c1)
        box(...p,Math.min(7,l*.27),3,yaw,roof+1.46,roof+1.6,0x929491)
      }
    }
  }

  const kit={at,point,rect,oval,ring,mid,dist,lift,cap,sides,block,box,line,quad,facade,random,cream,stone,glass,brass,dark,flush,trees}
  function bell(y,h) {
    const a=.724, at=(u,v)=>point(293.5,287.5,u,v,a)
    const column=(u,v,w,d,b,t,c)=>box(...at(u,v),w,d,a,y+b,y+t,c)
    column(0,0,4.6,4.6,-2,h-3,0xcaa066)
    for(let j=0;j<14;j++){
      const level=j===0?5:10+(j-1)*(h-13)/12
      const w=j===0?12:10.3-Math.max(j-4,0)*.29
      column(0,0,w-.72,w-.72,level-.34,level,0xaaa392)
      column(0,0,w,w,level,level+.48,0xe9e6da)
    }
    for(const i of [-1,1])for(const j of [-1,1]){
      column(i*2.2,j*2.2,.47,.47,-1,h-3,0x997247)
      column(i*5,j*5,.57,.57,-1,5,0xd5d5d0)
    }
    column(0,0,3.12,3.12,h-3,h+.2,0xb48143)
  }
  function dam(pts,y){
    const bank=pts.slice(8,18).reverse()
    const total=[0]
    for(let i=1;i<bank.length;i++)total.push(total.at(-1)+dist(bank[i-1],bank[i]))
    const loc=(u,v,dh=0)=>{
      const j=Math.min(bank.length-1,total.filter(x=>x<=u).length)
      const a=bank[j-1],b=bank[j],t=(u-total[j-1])/(total[j]-total[j-1])
      return [a[0]+(b[0]-a[0])*t+v,y+.18+v*.34+dh,a[1]+(b[1]-a[1])*t]
    }
    for(let i=1;i<total.length;i++){
      const a=total[i-1],b=total[i]
      for(const [v,w,c] of [[-1,1,0xd7c9a7],[1,19,0x228965],[19,20,cream],[20,23,0x585f5b]]){
        quad(loc(a,v),loc(a,w),loc(b,w),loc(b,v),c)
      }
      const drop=t=>{const [x,,z]=loc(t,23);return [x,y-4,z]}
      quad(loc(a,23),drop(a),drop(b),loc(b,23),0x738c52)
    }
    const strokes=[
      [[1,1],[0,1],[0,0],[1,0]],
      [[0,1],[0,0],[1,0],[1,1]],
      [[0,1],[0,0],null,[1,1],[1,0],null,[0,.5],[1,.5]],
      [[0,1],[0,0],null,[0,.44],[1,1],null,[.32,.59],[1,0]],
      [[1,1],[0,1],[0,.5],[1,.5],[1,0],[0,0]],
      [[0,1],[1,1],[0,0],[1,0]]]
    strokes.forEach((path,k)=>{
      const u=total.at(-1)*(.12+k*.152)
      for(let j=1;j<path.length;j++){
        if(!path[j]||!path[j-1])continue
        const [x,y]=path[j-1],[X,Y]=path[j],angle=Math.atan2((Y-y)*12,(X-x)*6.5)
        const corners=rect(u+(x+X-1)*3.25,4+(y+Y)*6,Math.hypot((Y-y)*12,(X-x)*6.5)+1.38,1.78,angle)
        quad(...corners.map(([a,b])=>loc(a,b,.22)),0xffffff)
      }
    })
    flush('CUHKSZ · reservoir embankment')
  }
  function sports(y) {
    const loc=(u,v,h)=>lift(point(230,428,u,v,.724),y+h)
    const breaks=[[-66,16],[-40,17],[-20,21],[5,17],[45,17],[70,14]]
    for(let j=1;j<breaks.length;j++){
      const [u,h]=breaks[j-1],[w,k]=breaks[j]
      quad(loc(u,13,h),loc(w,13,k),loc(w,-12,k),loc(u,-12,h),0xbec2bf)
      for(const v of [13,-12])quad(loc(u,v,14),loc(w,v,14),loc(w,v,k),loc(u,v,h),0x6c8589)
    }
    const palette=[0xf7b936,0xcf7737,0xe6bb3b,0xa7bd48,0xd35a25]
    for(let i=-64;i<65;i+=1.8){
      const m=point(230,428,i,12,.724)
      box(...m,.25,1.1,.724,y+4.3,y+14,i>8?palette[Math.floor((i-8)/12)%5]:cream)
    }
    for(const h of [4.4,9.6,14])box(...point(230,428,0,12,.724),132,2,.724,y+h,y+h+.43,cream)
  }
  function musicHalls(y) {
    for(const [x,z,r] of [[-231,541,25],[-202,604,22]]){
      let outline=oval(x,z,r,r*.94,.74)
      block(outline,y+19,y+24,cream,0x52636c)
      const rim=oval(x,z,r+2,r*.94+2,.74)
      block(rim,y+20,y+22.5,0xf1ece0,cream)
      for(let j=1;j<=7;j++){
        const phi=j*pi/14, prev=(j-1)*pi/14
        const next=oval(x,z,r*cos(phi),r*.94*cos(phi),.74)
        sides(outline,y+24+4*sin(prev),y+24+4*sin(phi),j%2?0x48515c:0x515960,next)
        outline=next
      }
    }
  }
  // Approximate daylight sRGB finishes: wall, secondary screen, glazing.
  const whiteFrame=0xf3f0e9
  const paletteByName={
    学勤:[0xefd28e,0xe3ae36,0x556977],思廷:[0xdddcd0,0x6c8562,0x435762],
    祥波:[0xe9e6dd,0xb74939,0x556674],道扬:[0xe1e3df,0x657f94,0x465c70],
    厚含:[0xe6e6e1,0x3a7898,0x496674],永平:[0xe3e6e6,0x5283a2,0x466376],
    教职工:[0xe8e7e0,0x8e959b,0x607483],逸夫书院:[0x777e88,0xe3b345,0x415565],
    教学楼:[0xd8c9ac,0xc48357,0x526d7a],教学综合:[0xeee4d4,0x994c34,0x6e8180],
    礼文堂:[0xeee4d4,0x994c34,0x6e8180],科研楼:[0xe8cdb1,0xcf8a3b,0x354c60],
    行政楼:[0xc9cfcc,0x968476,0x537080],音乐学院:[0xe5dcd0,0x844c36,0x315963],
    第八书院:[0xeeeae0,0xb8573e,0x4d5663]
  }
  function build(p) {
    const {type:t,zone,osmId:id,levels,name}=p
    const pts=ring(p.pts),outside=zone==='context'
    const y=at(...mid(pts))
    if([544063815,544131073,544131074,1204078532,1204078533,1204078534].includes(id))return
    const raised=collegeBase(p)
    const h=y+p.height,lo=y+Math.max(raised,p.minHeight)
    if(t==='tower')return bell(y,p.height)
    if(drawLandmark(p,kit))return
    if (t==='corridor') {
      block(pts,lo,h,0xd3cab9,cream,true)
      if(h-y<15)for(let j=0;j<pts.length;j++){
        const a=pts[j],b=pts[(j+1)%pts.length],num=Math.ceil(dist(a,b)/15)
        for(let m=0;m<num;m++)box(a[0]+(b[0]-a[0])*m/num,a[1]+(b[1]-a[1])*m/num,.64,.64,0,y-6,lo,stone)
      }
      for (let i=0;i<pts.length;i++)line(pts[i],pts[(i+1)%pts.length],.28,h,h+.8,0xa4a59d)
      return
    }
    const dorm=t==='dormitory'||t==='apartments'
    const finish=paletteByName[Object.keys(paletteByName).find(k=>name.includes(k))]
    const palette=finish?.[1]||0x7d9291
    const lab=id===330000559 || id===556004689 || t==='sports'
    const teaching=/教学楼/.test(name)
    const hall=t==='music'||zone==='music'&&!dorm || t==='sports'
    const wall=finish?.[0]??(outside?0xd5d2c3:hall?0xe7dbcc:0xc6c1b6)
    const roof=/教学综合|礼文堂/.test(name)?0x92ab6d:outside?0xb6b6ab:hall?0xe4ded4:0xd0cdbd
    const lower=lo>y?lo:Math.min(y-1,...pts.map(q=>at(...q)-.9))
    block(pts,lower,h,wall,roof,lo>y)
    const style=outside?'context':lab?'lab':dorm?'dormitory':teaching?'teaching':hall?'hall':'school'
    const n=Math.max(1,Math.round(levels*(h-lo)/p.height))
    facade(pts,lo,h,n,style,lab?0xd6d4c8:finish?palette:cream,roof,finish)
    if(finish && dorm){
      for(let j=0;j<pts.length;j++){
        const a=pts[j],b=pts[(j+1)%pts.length]
        const width=dist(a,b)
        if(width<13 || width>35)continue
        const l=Math.atan2(b[1]-a[1],b[0]-a[0])
        const w=/祥波/.test(name)?4.5:/学勤|思廷/.test(name)?1.25:2.2
        box(...point(...a,width-.5*w,.2,l),w,.58,l,Math.max(lo,y+1),h+.1,palette)
      }
    }
    if(t==='music'){
      musicHalls(y)
      for(let b=6;b<19;b+=1.35)for(let j=0;j<pts.length;j++)line(pts[j],pts[(j+1)%pts.length],1.55,y+b,y+b+.59,0x804733)
    }
    if(id===1280428955)sports(y)
    if(zone==='music'&&h-y>27){
      for(let i=0;i<pts.length;i++){
        const a=pts[i],b=pts[(i+1)%pts.length]
        if(dist(a,b)<22)line(a,b,.64,y+1,h+.54,0xb35d43)
      }
    }
    if(/逸夫书院/.test(name)){
      const [x,z]=mid(pts)
      for(let j=-4;j<=4;j+=2.6)box(...point(x,z,0,j,.724),12,2.15,.724,h+.1,h+.53,0x476779)
    }
  }
  for(const p of items.filter(p=>p.kind==='building')){
    build(p)
    flush(p.name||p.type+' '+p.osmId)
  }
  // Reservoir, reflecting pools and ponds, with horizontal planes and a soft edge.
  for (const p of items.filter(p=>p.kind==='water')){
    const lake=p.osmId===51194164
    if(lake)dam(p.pts,63.5)
    const y=(lake?63.5:at(...mid(p.pts)))+.36
    cap(p.pts,y,lake?0x479ca1:0x6aa8ac)
    flush(p.name||'Pond',false,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x567776,shininess:13}))
    if(lake){
      const inside=(x,z)=>{
        let yes=false
        for(let i=0,j=p.pts.length-1;i<p.pts.length;j=i++){
          const [a,b]=p.pts[i],[c,d]=p.pts[j]
          if((b>z)!=(d>z) && x<(c-a)*(z-b)/(d-b)+a)yes=!yes
        }
        return yes
      }
      for(let i=0;i<2700;i++){
        const x=-1120+random()*560,z=230+random()*300
        if(inside(x,z))cap(rect(x,z,random()*6+1,random()*.38,.07),y+.085,random()<.24?0x99c7c0:0x5aabb0)
      }
      flush('Fairy Lake · ripples',false)
    }
  }
  entrance(model,kit)
  yard(model,kit,items)
  athletics(kit,items)
  street(kit,items,roads)
  for (const r of roads.filter(r=>r.bridge)){
    for(let j=1;j<r.pts.length;j++){
      const a=r.pts[j-1],b=r.pts[j],w=r.width/2,h1=at(...a)+5,h2=at(...b)+5
      const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
      const lane=(offset,width,d,c)=>{
        const pt=(p,k)=>lift(point(...p,0,k,yaw),(p===a?h1:h2)+d)
        quad(pt(a,offset),pt(a,offset+width),pt(b,offset+width),pt(b,offset),c)
      }
      lane(-w,w*2,0,0x888b88)
      lane(-w,.35,.13,cream);lane(w-.35,.35,.13,cream)
      const num=Math.max(1,Math.ceil(dist(a,b)/27))
      for(let k=0;k<num;k++){
        const t=k/num,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,y=h1+(h2-h1)*t
        if((num>1||j%2)&&!(ride&&Math.hypot(x+45.3,z-385.6)<5))box(x,z,1.45,w*.9,yaw,at(x,z)-3,y,stone)
      }
      for(const sign of [-1,1]){
        const A=point(...a,0,sign*w,yaw),B=point(...b,0,sign*w,yaw)
        quad(lift(A,h1-.85),lift(B,h2-.85),lift(B,h2+.45),lift(A,h1+.45),0xbdbab0)
      }
    }
  }
  flush('Bridges')
  colleges(kit,items)
  // A row of bronze screens at the old south gate and campus flagpoles.
  const gateY=at(386,348)
  for(const sign of [1,-1]){
    for(let t=10;t<=28;t+=1.1)box(...point(386,348,t*sign,0,.724),.48,1.6,.724,gateY-1,gateY+3.2,brass)
    box(...point(386,348,19*sign,0,.724),19.5,2.6,.724,gateY+3.2,gateY+3.75,cream)
  }
  for(let j=-1;j<=1;j++){
    const p=point(704,-137,3*j,0,.724)
    box(...p,.16,.16,0,at(...p)-1,at(...p)+14,cream)
  }
  flush('Gates')
  // Street markings draped over topography.
  for(const r of roads.filter(p=>p.width>=10&&!p.bridge)){
    for(let i=1;i<r.pts.length;i++){
      const a=r.pts[i-1],b=r.pts[i],l=dist(a,b),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
      for(let u=0;u<l;u+=9)for(const d of [-.265,.265]){
        const corner=(q,v)=>{
          const p=point(...a,q,d*r.width+v,yaw)
          return lift(p,at(...p)+.14)
        }
        const last=Math.min(u+4,l)
        quad(corner(u,0),corner(u,.2),corner(last,.2),corner(last,0),0xeee7d4)
      }
    }
  }
  flush('Avenues',false)
}
