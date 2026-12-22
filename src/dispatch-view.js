import * as T from 'three'
import {studio,makeModel} from './world.js'
import {makeRider} from './rider.js'
import {plan,clamp} from './courses.js'
import {landscape,makeTrack} from './track.js'
import {target} from './ride.js'
import {gatePoint} from './diligentia.js'

const byId=id=>document.getElementById(id)
function minimap(courses,roads,items){
  const ctx=byId('map').getContext('2d')
  const makePath=points=>{
    const p=new Path2D()
    for(const [x,z] of points)p.lineTo(x,z)
    return p
  }
  const base=document.createElement('canvas')
  base.width=2400;base.height=1600
  const g=base.getContext('2d')
  g.scale(1.5,1.5);g.translate(800,650)
  g.fillStyle='#8cba8c';g.fillRect(-800,-650,1600,1100)
  for(const k of ['boundary','water','building','pitch']){
    g.fillStyle=({water:'#6cbcc6',boundary:'#acc78f',building:'#718677',pitch:'#be905f'})[k]
    for(const p of items)if(p.kind===k)g.fill(makePath(p.pts))
  }
  for(const road of roads){
    g.lineWidth=Math.max(1.5,road.width*.9);g.strokeStyle='#ebefd4';g.stroke(makePath(road.pts))
  }
  const routes=courses.map(r=>makePath(r.pts.slice(0,r.stop+1)))
  return (r,p)=>{
    const at=r.sample(p.s,p.x),finish=r.sample(target(r,p)),size=2.35
    ctx.save()
    ctx.translate(200,227);ctx.scale(size,size)
    ctx.rotate(at.yaw);ctx.translate(-at.x,-at.z)
    ctx.drawImage(base,-800,-650,1600,1600/1.5)
    const path=routes[courses.indexOf(r)]
    ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle='#fffde8';ctx.lineWidth=9;ctx.stroke(path)
    ctx.strokeStyle='#116656';ctx.lineWidth=6;ctx.stroke(path)
    ctx.beginPath()
    ctx.arc(finish.x,finish.z,8,0,2*Math.PI);ctx.fillStyle='#ff822d';ctx.fill()
    ctx.lineWidth=2;ctx.strokeStyle='white';ctx.stroke()
    ctx.restore()
    ctx.beginPath()
    ctx.moveTo(200,201);ctx.lineTo(222,247);ctx.lineTo(200,238);ctx.lineTo(178,247);ctx.closePath()
    ctx.lineWidth=5;ctx.fillStyle='#ff7426';ctx.strokeStyle='white';ctx.fill();ctx.stroke()
  }
}

export async function createView(){
  const {renderer,camera,scene,resize,draw,sun,hemi}=studio(byId('world'))
  let courses,adjust,map,ground
  const {model}=await makeModel(true,data=>{
    const planned=plan(data)
    courses=planned.courses
    ground=data.ground
    map=minimap(courses,data.roads,data.items)
    return planned.forest
  })
  scene.add(model)
  adjust=landscape(model,ground)
  const rider=makeRider(),track=makeTrack(scene)
  scene.add(rider.root)
  rider.root.traverse(m=>{m.castShadow=false})
  camera.near=.09
  hemi.userData.base=1.99
  sun.intensity=3.8
  scene.fog.density=.00155
  renderer.shadowMap.autoUpdate=false
  sun.shadow.normalBias=.064
  sun.shadow.bias=-.000012
  let r,scale=1
  const marker=byId('marker'),mpos=new T.Vector3(),eye=new T.Vector3(),focus=new T.Vector3()
  function fit(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(1580000/(innerWidth*innerHeight)))*scale)
    resize(innerWidth,innerHeight)
    camera.clearViewOffset()
  }
  fit()
  function select(index){
    r=courses[index]
    adjust(r)
    track.set(r)
    const mx=r.sample(r.last*.52)
    sun.target.position.set(mx.x,55,mx.z)
    sun.position.copy(sun.target.position).add(new T.Vector3(930,1120,350))
    const span=[205,313,770][index]
    Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span})
    sun.shadow.camera.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate=true
  }
  function point(v,s,x,y){
    const a=r.sample(s,x)
    v.set(a.x,a.y+y,a.z)
  }
  function markerAt(obj,p,menu){
    const d=target(r,p)-p.s
    mpos.copy(obj.position)
    mpos.y+=p.carry?3.8:3.99
    mpos.project(camera)
    const u=Math.round(innerWidth*(mpos.x+1)/2),v=Math.round(innerHeight*(1-mpos.y)/2)
    const off=mpos.z>1||u<60||u>innerWidth-55||v<85||v>innerHeight-70
    marker.hidden=menu||off||d>95||p.locked
    if(marker.hidden)return
    marker.style.transform='translate3d('+u+'px,'+v+'px,0) translate(-50%,-100%)'
    const title=(p.carry?'送餐':'取餐')+' · '+Math.ceil(d)+' m'
    if(marker.lastElementChild.textContent!==title)marker.lastElementChild.textContent=title
  }
  const stopEye=new T.Vector3(),stopFocus=new T.Vector3()
  let radarT=0
  function render(p,t,dt,menu){
    const side=r.meta.side
    const s=menu?r.pick-3.5:p.s,x=menu?side*1.2:p.x
    const obj=track.update(p,t,menu)
    const a=r.sample(s,x),b=r.sample(s+1.2,x)
    const delta=b.yaw-a.yaw
    const steer=clamp(-Math.atan2(Math.sin(delta),Math.cos(delta))*3.7+p.dx*.19,-1,1)
    rider.root.position.set(a.x,a.y+.019,a.z)
    rider.root.rotation.set(a.pitch,a.yaw+(menu?-side*.38:-Math.atan2(p.dx,p.speed+5)),0,'YXZ')
    rider.update(menu?0:p.speed,menu?.2*side:steer,p.carry,dt)
    const w=innerWidth,h=innerHeight,portrait=w<=730&&w<h
    if(menu){
      const back=portrait?9.34:8.75
      point(eye,r.pick-back,-side*(1.65+.16*Math.cos(t*.44)),portrait?2.16:2.33)
      point(focus,r.pick-1.5,side*(portrait?3.65:4.26),1.16)
      camera.fov=portrait?56:42
      camera.setViewOffset(w,h,portrait?0:-w*.119,portrait?h*.18:0,w,h)
    }else{
      if(camera.view?.enabled)camera.clearViewOffset()
      const shake=p.stun*.21*Math.sin(71*t)
      const back=(portrait?5.15:4.43)+p.speed*.036
      const cam=r.sample(s-back,x*.76)
      eye.set(cam.x,cam.y+(portrait?2.81:2.45)+p.speed*.029+shake,cam.z)
      point(focus,s+3+p.speed*.21,x*.61,.72+shake*.6)
      camera.fov=(portrait?67:54)+p.speed*.46
      // Ease into the loading bay to show the hatch, or look towards the gate
      // at the end of the long order. Follow the rider out of a bay on departure.
      const finish=p.carry&&s>r.pick+15
      const distance=Math.abs((finish?r.stop:r.pick)-s)
      let turn=clamp(1-distance/10,0,1)
      turn=turn*turn*(3-2*turn)
      if(turn){
        const sign=finish?r.meta.finish:r.meta.side
        if(finish&&r.meta.to==='学勤书院'){
          stopEye.set(...gatePoint(portrait?-2.83:-1.35,portrait?30.4:25,portrait?3.87:3.12))
          stopFocus.set(...gatePoint(-.6,0,portrait?1.18:1.67))
        }else{
          point(stopEye,s-(portrait?10.9:5.45),-sign*2.1,2.38)
          point(stopFocus,s+.06,sign*2.05+x*.4,1.23)
        }
        eye.lerp(stopEye,turn);focus.lerp(stopFocus,turn)
        camera.fov=T.MathUtils.lerp(camera.fov,portrait?(finish&&r.meta.to==='学勤书院'?76:70):55,turn)
      }
      if(t>=radarT){map(r,p);radarT=t+.071}
    }
    camera.position.copy(eye)
    camera.lookAt(focus);camera.updateProjectionMatrix()
    draw()
    markerAt(obj,p,menu)
  }
  function downscale(){
    if(scale<.72)return
    scale*=.88;fit()
  }
  return {courses,select,fit,render,downscale}
}
