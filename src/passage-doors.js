// Some panoramas look from an open room at a closed one. Keep real
// operable leaves that turn about the jamb. Openness is a function of
// position so a still, a comparison and the same point on foot agree.
import {edge,metal} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'

export function swingDoor(f,id,x,z,width,turn,colour,inside=false,badge=null,bounds=null,vision=inside,rise=0){
  const {k}=f,label=badge?id:'Diligentia '+id
  const w=Math.abs(width),d=edge(f,[x,z],[x+width,z])
  k.flush(label+' · fixed wall and frame')
  if(vision){
    // Yellow doors have a narrow vertical vision panel. Preserve the
    // opening through the panel and the thin grey glazing bead.
    const a=w-.354,b=w-.114
    d.bar(.008,w,.036,.982,colour,.051,-.026)
    d.bar(.008,w,1.996,2.264,colour,.051,-.026)
    d.bar(.008,a,.982,1.996,colour,.051,-.026)
    d.bar(b,w,.982,1.996,colour,.051,-.026)
    for(const t of [a,b])d.bar(t-.013,t+.013,.962,2.016,0x847e66,.06,-.03)
    for(const h of [.982,1.996])d.bar(a,b,h-.012,h+.012,0x928871,.061,-.031)
  }else d.bar(.004,w,.032,2.242+rise,colour,.073,-.038)
  d.bar(w-.123,w-.071,.811,.966,0x999998,.173,-.087)
  for(const sign of [-1,1])d.bar(w-.239,w-.068,.889,.931,0xc1bbb1,.042,sign*.079-.021)
  for(const h of [.281,1.134,2.003])d.bar(0,.042,h,h+.106,0x766f5f,.066,-.033)
  badge?.decorate?.(d,w)
  const leaf=k.flush(label+' · swinging leaf',false)
  let glass=null,decal=null
  if(badge){
    const {q}=d.l,a=w-.354,b=w-.114
    if(vision){
      const panel=[q(a,0,.982),q(b,0,.982),q(b,0,1.996),q(a,0,1.996)]
      glass=entranceGlass(k,[panel],label+' · vision panel')
    }
    const faces=[]
    for(const dir of [-1,1]){
      const [a,b,l,h,offset]=badge.rect??[.123,.547,1.65,1.81,.039]
      const left=dir===1?a:b,right=dir===1?b:a,z=offset*dir
      faces.push([q(left,z,l),q(right,z,l),q(right,z,h),q(left,z,h)])
    }
    decal=k.art.movingLabel(label+' · room number',faces,badge.text??badge,badge.style??{bg:'#244771',fg:'#ffe5aa'})
  }
  hinge(f,id,x,z,width,turn,inside,leaf,glass,x+width*.5,decal,bounds)
}

// Clear glass leaves pivot at the edges. A frame can be added around
// each pane. Pull bars, painted rails and patch fittings all belong
// to the same rigid body as the transparent pane.
export function glassPair(name,angle=90,{frame=null,handle=[.603,1.851],bars=metal,warning=false,single=false,radius=2.048,decorate=null}={}){
  return (f,m,w,h)=>{
    const {k,q,post}=f
    k.flush(name+' · transom and fixed joinery')
    for(const sign of (single?[-1]:[-1,1])){
      const id=single?name:name+(sign<0?' L':' R')
      const x=m+sign*(w/2-.042),end=single?m+w/2-.048:m+sign*.008,u=end+sign*.085
      const mid=x-sign*.078
      const [low,high]=handle
      for(const side of [-1,1]){
        post(u,side*.071,.024,.029,low,high,bars)
        for(const y of [low+.054,high-.05])post(u,side*.034,.027,.087,y,y+.025,bars)
      }
      if(frame!==null){
        for(const v of [x,end+.025*sign])post(v,0,.052,.057,.027,h-.03,frame)
        post((x+end)*.5,0,Math.abs(x-end),.059,.027,.133,frame)
        post((x+end)*.5,0,Math.abs(x-end),.059,h-.104,h-.031,frame)
      }
      let decal=null
      if(warning){
        const quads=[]
        const left=Math.min(x,end)+.118,right=Math.max(x,end)-.118
        for(const side of [-1,1]){
          const a=side>0?left:right,b=side>0?right:left
          const z=.024*side
          quads.push([q(a,z,1.236),q(b,z,1.236),q(b,z,1.356),q(a,z,1.356)])
        }
        decal=k.art.movingLabel(id+' · safety stripe',quads,warning.label??'小心碰撞',{bg:warning.bg??'#774339',fg:warning.fg??'#fff0c9'})
      }
      for(const y of [.023,h-.107]){
        post(mid,0,.165,.052,y,y+.08,metal)
        post(x,0,.037,.064,y-.02,y+.1,0x504f46)
      }
      post(end,0,.007,.014,.043,h-.055,0x96a29a)
      decorate?.(f,x,end,sign)
      const leaf=k.flush(id+' · pull bars and pivots',false)
      const glass=entranceGlass(k,[[q(x,0,.033),q(end,0,.033),q(end,0,h-.052),q(x,0,h-.052)]],id+' · clear leaf')
      glass.material.opacity=.086
      // A pair can have a wider approach for its normally open leaf.
      const reach=Array.isArray(radius)?radius[sign<0?0:1]:radius
      const sweep=Array.isArray(angle)?angle[sign<0?0:1]:angle
      hinge(f,id,x,0,end-x,-sign*sweep,false,leaf,glass,m,decal,null,reach,Array.isArray(radius)?reach:2.993)
    }
  }
}

export function hinge(f,id,x,z,width,turn,inside,leaf,glass=null,centreX=x+width*.5,decal=null,bounds=null,radius=2.048,span=2.993){
  const {k,q}=f
  // The fixed part, jambs and lintel remain in the walking collision
  // mesh. The moving leaf is already clear before the walker reaches it.
  leaf.renderOnly=true
  if(glass)glass.renderOnly=true
  const [hx,hy,hz]=q(x,z),[cx,,cz]=q(centreX,z)
  const [a,,b]=q(centreX,z-1)
  const dx=a-cx,dz=b-cz,limit=turn*Math.PI/180
  const set=fraction=>{
    const yaw=limit*fraction
    if(leaf.rotation.y===yaw)return
    const c=Math.cos(yaw),s=Math.sin(yaw)
    // Keep the vertex positions in campus space for the offline analyses.
    leaf.position.set(hx-hx*c-hz*s,0,hz+hx*s-hz*c)
    leaf.rotation.y=yaw
    if(glass){glass.position.copy(leaf.position);glass.rotation.y=yaw}
    if(decal){decal.position.copy(leaf.position);decal.rotation.y=yaw}
  }
  const update=({x,y,z})=>{
    const u=x-cx,v=z-cz,h=y-hy,inward=u*dx+v*dz
    const lateral=v*dx-u*dz
    const outside=bounds&&inward>0?lateral<bounds[0]||lateral>bounds[1]||inward>bounds[2]:Math.abs(lateral)>span
    if(h<-.07||h>3.025||Math.abs(inward)>8.1||outside){set(0);return}
    if(inside===true&&inward>=0){set(1);return}
    const r=Math.max(0,Math.min(1,(radius-Math.hypot(u,v))/.758))
    set(r*r*(3-2*r))
  }
  k.swingDoors.push({id,leaf,glass,decal,update,hinge:[hx,hy,hz],centre:[cx,hy,cz],limit,radius})
  set(1)
}
