import * as T from 'three'
import {updateDetail} from './woodland.js'

// Plan shear makes the interior walls visible while keeping the near
// clipping plane horizontal. The same projection draws the route overlay.
export function framing(sheet,extra){
  // The clipping height follows the floor, even when a label points at
  // a raised counter, shelf or sign. Including that height hides interiors.
  const points=sheet.paths.flat()
  const h=Math.max(...points.map(p=>p[1]))
  points.push(...extra.map(p=>p.point))
  if(sheet.target)points.push(sheet.target)
  const skew=sheet.open?.06:.56
  const box=new T.Box3().setFromPoints(points.map(([x,y,z])=>new T.Vector3(x,h,z+(h-y)*skew)))
  const center=box.getCenter(new T.Vector3())
  const {x,z}=box.getSize(new T.Vector3())
  const half=Math.max(5.85,x*.703,z*.703)
  const height=110
  const cam=new T.OrthographicCamera(-half,half,half,-half,sheet.open?.1:height-2.16,360)
  cam.position.set(center.x,h+height,center.z)
  cam.up.set(0,0,-1)
  cam.lookAt(center)
  cam.updateMatrixWorld()
  const e=cam.projectionMatrix.elements
  e[9]=skew/half
  e[13]=height*skew/half
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
  return {cam,span:2*half}
}

// Use a transient offscreen target on the existing context. Map sheets are
// stills. The main loop is paused for the entire time the dialog is open.
function capture({scene,renderer,lunch,model,marks},cam,n,ctx){
  const rt=new T.WebGLRenderTarget(n,n,{colorSpace:T.SRGBColorSpace,samples:2})
  const data=new Uint8Array(n*n*4)
  const fog=scene.fog.density,before=renderer.getRenderTarget()
  const people=lunch.visible,signs=marks.visible
  try{
    scene.fog.density=.00021
    lunch.visible=marks.visible=false
    updateDetail(model,cam)
    model.reduceDetail?.(cam,true,n)
    renderer.setRenderTarget(rt)
    renderer.render(scene,cam)
    renderer.readRenderTargetPixels(rt,0,0,n,n,data)
  }finally{
    renderer.setRenderTarget(before)
    rt.dispose()
    scene.fog.density=fog
    lunch.visible=people
    marks.visible=signs
  }
  // In-place row swap preserves all four byte channels.
  const r=4*n,line=new Uint8Array(r)
  for(let a=0,b=r*(n-1);a<b;a+=r,b-=r){
    line.set(data.subarray(a,a+r))
    data.copyWithin(a,b,b+r)
    data.set(line,b)
  }
  ctx.putImageData(new ImageData(new Uint8ClampedArray(data.buffer),n,n),0,0)
}

const ink='#0b3432',gold='#ffcf65',ivory='#fffdf4',size=480
function disc(c,x,y,r,fill,edge,width=2){
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  c.fillStyle=fill;c.fill()
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
}
function round(c,x,y,w,h,r,color){
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
}
function path(c,points,dash){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  for(const [color,width] of [[ivory,10],[ink,8],[gold,4.5]]){
    if(dash&&color===gold)c.setLineDash([7,8])
    c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  c.setLineDash([])
  let left=46
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],dx=points[i][0]-x,dy=points[i][1]-y
    const d=Math.hypot(dx,dy)
    while(left<d){
      if(left>8&&d-left>9){
        c.save()
        c.translate(x+dx*left/d,y+dy*left/d)
        c.rotate(Math.atan2(dy,dx))
        c.beginPath()
        c.moveTo(-5,-6);c.lineTo(7,0);c.lineTo(-5,6);c.lineTo(-2,0);c.closePath()
        c.fillStyle=ink;c.fill();c.lineWidth=1.55;c.strokeStyle=gold;c.stroke()
        c.restore()
      }
      left+=84
    }
    left-=d
  }
}
export function marker(c,[x,y],angle){
  c.save();c.translate(x,y);c.rotate(-angle)
  disc(c,0,0,16,'#105ea93e')
  c.beginPath();c.moveTo(0,-15);c.lineTo(10,10);c.lineTo(0,6.5);c.lineTo(-10,10);c.closePath()
  c.strokeStyle=ink;c.lineWidth=5;c.stroke()
  c.strokeStyle=ivory;c.lineWidth=3;c.stroke()
  c.fillStyle='#0879e0';c.fill()
  c.restore()
}
// Reserve space for turns and route markers. Try short leaders in eight
// directions, then longer ones when two floors overlap in projection.
function labels(c,pins,paths,here){
  const samples=[]
  for(const points of paths){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],dx=points[i][0]-x,dy=points[i][1]-y
      const n=Math.ceil(Math.hypot(dx,dy)/5)
      for(let j=0;j<n;j++)samples.push([x+dx*j/n,y+dy*j/n])
    }
  }
  const used=[[size-30,31,29,29],[58,size-26,58,29],...pins.map(({pt:[x,y]})=>[x,y,11,11])]
  if(here)used.push([...here,19,19])
  c.font='650 16px system-ui,"PingFang SC",sans-serif'
  c.textAlign='center';c.textBaseline='middle'
  for(const {pt:[x,y],text,fill,fg} of pins){
    const w=Math.ceil(c.measureText(text).width/2)+12,h=15
    let best=Infinity,tx=x,ty=y
    for(const reach of [14,29,47,69]){
      for(const [a,b] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]]){
        const px=x+a*(w+reach),py=y+b*(h+reach)
        if(px<w+5||px>size-w-5||py<h+5||py>size-h-5)continue
        let cost=Math.hypot(px-x,py-y)
        for(const [u,v,r,s] of used)
          if(Math.abs(px-u)<w+r&&Math.abs(py-v)<h+s)cost+=1500
        for(const [u,v] of samples)
          if(Math.abs(px-u)<w+7&&Math.abs(py-v)<h+7)cost+=24
        if(cost<best){best=cost;tx=px;ty=py}
      }
    }
    used.push([tx,ty,w+5,h+5])
    c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty)
    c.strokeStyle=ivory;c.lineWidth=4;c.stroke()
    c.strokeStyle=ink;c.lineWidth=2;c.stroke()
    disc(c,x,y,6,fill,ink,2.4)
    round(c,tx-w-1,ty-h-1,w*2+2,2*h+2,9,'#092e2ce0')
    round(c,tx-w,ty-h,w*2,2*h,8,fill)
    c.fillStyle=fg;c.fillText(text,tx,ty+.5)
  }
}
function compass(c,span){
  const x=size-29
  disc(c,x,29,20,ink,ivory,1.5)
  c.font='bold 13px system-ui';c.textBaseline='middle';c.textAlign='center'
  c.fillStyle=ivory;c.fillText('N',x,21)
  c.fillStyle='#ff9273'
  c.beginPath();c.moveTo(x,27);c.lineTo(x-7,41);c.lineTo(x,38);c.lineTo(x+7,41);c.fill()
  const m=[.5,1,2,5,10,20,50,100].findLast(v=>v<=span*.186)||.5
  const w=m*size/span,left=12,top=size-47
  round(c,left,top,w+22,36,10,'#082a28df')
  c.fillStyle=ivory;c.fillText(m+' m',left+11+w/2,top+12)
  c.beginPath();c.moveTo(left+11,top+21);c.lineTo(left+11,top+26)
  c.lineTo(left+11+w,top+26);c.lineTo(left+11+w,top+21)
  c.lineWidth=2;c.strokeStyle=ivory;c.stroke()
}

export function cutaway(canvas,studio,sheet,extra,hint,pos){
  const {cam,span}=framing(sheet,extra)
  const n=innerWidth<680?864:1152
  canvas.width=canvas.height=n
  const ctx=canvas.getContext('2d',{alpha:false})
  capture(studio,cam,n,ctx)
  const project=xyz=>{
    const p=new T.Vector3(...xyz).project(cam)
    return [(1+p.x)*size/2,(1-p.y)*size/2]
  }
  const lines=sheet.paths.map(points=>points.map(project))
  const level=sheet.level==null||sheet.level===hint.level
  const loc=project([pos.x,pos.y,pos.z])
  const visible=level&&!hint.wrong&&!hint.flight&&loc.every(p=>p>13&&p<size-13)
    &&(sheet.level==null||Math.abs(pos.y-hint.point[1])<1.4)
  const here=visible?loc:null
  const pins=[
    {pt:sheet.target?project(sheet.target):lines.at(-1).at(-1),text:sheet.to,fill:gold,fg:ink},
    {pt:lines[0][0],text:sheet.from,fill:ivory,fg:ink},
    ...extra.map(p=>({pt:project(p.point),text:p.text,fill:ink,fg:ivory}))
  ]
  if(hint.back)[pins[0].fill,pins[1].fill]=[pins[1].fill,pins[0].fill]
  if(lines.length>1)pins.push({pt:lines[0].at(-1),text:'电梯',fill:ink,fg:ivory})
  ctx.scale(n/size,n/size)
  ctx.lineJoin=ctx.lineCap='round'
  lines.forEach((line,i)=>path(ctx,hint.back?[...line].reverse():line,i!==0))
  const guides=[...lines]
  if(sheet.target){
    // A dotted sight line separates a stop in the aisle from the
    // service window. It is not another leg of the walking path.
    const end=lines.at(-1).at(-1),anchor=pins[0].pt
    const dx=anchor[0]-end[0],dy=anchor[1]-end[1],d=Math.hypot(dx,dy)
    if(d>13){
      const n=Math.ceil(d/10)
      for(let i=1;i<n;i++)disc(ctx,end[0]+dx*i/n,end[1]+dy*i/n,2.6,gold,ink,1.6)
      disc(ctx,...end,5.6,ink,gold,2)
      guides.push([end,anchor])
    }
  }
  labels(ctx,pins,guides,here)
  if(here)marker(ctx,here,pos.yaw)
  compass(ctx,span)
  return !!here
}
