import * as T from 'three'
import {studio,makeModel} from './world.js'
import {makeRider,makeWalker} from './rider.js'
import {plan,clamp} from './courses.js'
import {landscape,makeTrack} from './track.js'
import {concourse,cutaway} from './concourse.js'
import {RISE,doorway,stairHeight,stairX,halfStair,BASE,TOP} from './walk.js'
import {target} from './ride.js'
import {floorMap} from './floor-map.js'
import {onCampus,walkRadar,baySurface} from './campus-walk.js'
import {footing} from './footing.js'
import {gatePoint} from './diligentia.js'

const byId=id=>document.getElementById(id)
function minimap(roads,items){
  const ctx=byId('map').getContext('2d')
  const makePath=points=>{
    const p=new Path2D()
    for(const [x,z] of points)p.lineTo(x,z)
    return p
  }
  const base=document.createElement('canvas')
  base.width=2850;base.height=2100
  const g=base.getContext('2d')
  g.scale(1.5,1.5);g.translate(800,650)
  g.fillStyle='#8cba8c';g.fillRect(-800,-650,1900,1400)
  for(const k of ['boundary','water','building','pitch']){
    g.fillStyle=({water:'#6cbcc6',boundary:'#acc78f',building:'#718677',pitch:'#be905f'})[k]
    for(const p of items)if(p.kind===k)g.fill(makePath(p.pts))
  }
  for(const road of roads){
    g.lineWidth=Math.max(1.5,road.width*.9);g.strokeStyle='#ebefd4';g.stroke(makePath(road.pts))
  }
  let active,path
  return (r,p)=>{
    const at=r.sample(p.s,p.x),finish=r.sample(target(r,p)),size=2.35
    ctx.save()
    ctx.translate(200,227);ctx.scale(size,size)
    ctx.rotate(at.yaw);ctx.translate(-at.x,-at.z)
    ctx.drawImage(base,-800,-650,1900,1400)
    if(active!==r){path=makePath(r.pts.slice(0,r.stop+1));active=r}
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
  const {renderer,camera,scene,resize,draw,sun,hemi}=studio(byId('world'),false,true)
  let routes,adjust,map,ground,inside
  const {model,at}=await makeModel(true,data=>{
    const planned=plan(data)
    routes=planned
    ground=data.ground
    map=minimap(data.roads,data.items)
    return planned
  })
  scene.add(model)
  adjust=landscape(model,ground)
  const rider=makeRider(),walker=makeWalker(),track=makeTrack(scene)
  const clip=cutaway(renderer,model)
  let hall,pickup,foot,street
  walker.root.visible=false
  scene.add(walker.root)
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
  function leave(){
    rider.seated(true);walker.root.visible=false
    hall?.animate([])
    inside?.reset?.()
    inside=null;radarT=0;boom=3.16
  }
  function enter(preview=false){
    leave()
    if(pickup){
      foot??=footing(model,at,(x,z,y)=>street(x,z,y))
      inside=onCampus(r,pickup,foot,preview)
    }else inside=hall.start(preview)
    marker.hidden=true
    inside.transition=preview?1:0
    if(!pickup)inside.person.heading=preview?0:r.meta.side*Math.PI/2
    inside.status=inside.walk({},0)
    return inside
  }
  function select(index,id){
    leave()
    r=routes.trip(index,id)
    adjust(r)
    hall?.dispose()
    pickup=model.pickups.get(r.meta.shop)
    track.set(r,!!pickup)
    street=pickup?baySurface(r):null
    hall=pickup?null:concourse(r.meta,track.door)
    if(hall)scene.add(hall.root)
    clip(hall)
    const mx=r.sample(r.last*.52)
    sun.target.position.set(mx.x,55,mx.z)
    sun.position.copy(sun.target.position).add(new T.Vector3(930,1120,350))
    const span=Math.max(150,r.last*.55+30)
    Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span})
    sun.shadow.camera.updateProjectionMatrix()
    renderer.shadowMap.needsUpdate=true
    return r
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
  let radarT=0,boom=3.16
  const pointLocal=new T.Vector3(),lookLocal=new T.Vector3()
  const smooth=n=>n*n*(3-2*n)
  function follow(dt,portrait){
    if(inside.native){
      const {person:v,transition,car,foot}=inside
      const k=smooth(transition),walking=transition>=1
      if(walking)rider.seated(false)
      else rider.dismount(transition,r.meta.side)
      const sn=Math.sin(v.yaw),cs=Math.cos(v.yaw)
      let back=car.flight||car.active?.inside?0:portrait?3.48:3.11
      let floor=v.y
      for(let d=.15;d<=back;d+=.14){
        const h=foot.test(v.x+sn*d,v.z+cs*d,floor,.342,.504)
        if(h==null||Math.abs(h-v.y)>1.65){back=Math.max(0,d-.267);break}
        floor=h
      }
      boom=Math.min(back,boom+dt*4.2)
      const reveal=smooth(clamp((boom-.54)/1.4,0,1))
      walker.root.visible=walking&&boom>.95
      if(walker.root.visible){
        walker.root.position.set(v.x,v.y,v.z)
        walker.root.rotation.y=v.heading
        walker.update(v.steps,v.moving,v.packed)
      }
      const height=1.589+reveal*((portrait?.68:.61)-Math.min(.44,v.pitch))
      const pitch=v.pitch-.156*reveal
      pointLocal.set(v.x+sn*boom,v.y+height+Math.max(0,floor-v.y)*reveal,v.z+cs*boom)
      lookLocal.copy(pointLocal).addScaledVector(mpos.set(-sn,Math.tan(pitch),-cs),5.36)
      eye.lerp(pointLocal,k);focus.lerp(lookLocal,k)
      camera.fov=T.MathUtils.lerp(camera.fov,(portrait?77:65)+6*(1-reveal),k)
      if(car.flight)camera.far=32
      return
    }
    const {person:v,cabs,plan,transition}=inside
    hall.animate(cabs)
    const k=smooth(transition)
    const rotation=hall.root.rotation.y
    const walking=transition>=1
    if(walking)rider.seated(false)
    else rider.dismount(transition,r.meta.side)
    const sn=Math.sin(v.yaw),cs=Math.cos(v.yaw)
    const shaft=cabs.find(l=>Math.abs(l.x-v.x)<1.39&&v.q>9.19&&v.q<12.3)
    // Retract at a jamb, guardrail or the back of the lift instead of letting
    // the camera cross the wall. On a stair follow the pitch of the flight.
    let back=portrait?3.49:3.16
    const h=plan.door
    for(let d=.08;d<=back;d+=.085){
      const x=v.x+sn*d,q=v.q-cs*d
      if(Math.abs(x)>plan.width*.5-.25||
        (Math.abs(q-h)<.32&&!doorway(plan,v.level,x,.08))||
        (q>h&&(!hall.floors.has(v.level)||q>h+hall.floors.get(v.level).depth-2))||
        (q>h&&Math.abs(x)>hall.floors.get(v.level).width/2-.25)||
        (q<1.94&&q>-.55&&Math.abs(x)>(plan.student?4.64:1.31))||
        (v.level&&q<BASE+.1&&!(inside.status.stairs&&q>BASE-.5))||
        (plan.step&&Math.abs(x-stairX)<halfStair+.08&&q>BASE&&q<TOP&&!inside.status.stairs)||
        (inside.status.stairs&&Math.abs(x-stairX)>halfStair-.1&&q>BASE&&q<TOP)||
        (cabs.some(l=>q>9.18&&q<12.54&&Math.abs(l.x-x)<1.58))){
        back=Math.max(0,d-.19);break
      }
    }
    if(shaft)back=0
    boom=Math.min(back,boom+dt*5)
    const reveal=smooth(clamp((boom-.46)/1.37,0,1))
    walker.root.visible=walking&&boom>.89
    if(walker.root.visible){
      walker.root.position.set(v.x,v.y,-v.q).applyMatrix4(hall.root.matrixWorld)
      walker.root.rotation.y=rotation+v.heading
      walker.update(v.steps,v.moving,v.packed)
    }
    const ramp=q=>plan.step*RISE*stairHeight(q)
    const rising=plan.step&&Math.abs(v.x-stairX)<halfStair&&v.q>BASE-1.2&&v.q<TOP+1.2
    const slope=rising?(ramp(v.q+cs*1.4)-ramp(v.q-cs*1.4))/2.8:0
    const floor=rising?ramp(v.q-cs*boom):v.y
    const height=1.59+reveal*(portrait?.72:.66)-Math.min(.43,v.pitch)*reveal
    const pitch=v.pitch-.14*reveal+.71*slope
    pointLocal.set(v.x+sn*boom,floor+height,-v.q+cs*boom)
    lookLocal.copy(pointLocal).addScaledVector(mpos.set(-sn,Math.tan(pitch),-cs),5.36)
    eye.lerp(pointLocal.applyMatrix4(hall.root.matrixWorld),k)
    focus.lerp(lookLocal.applyMatrix4(hall.root.matrixWorld),k)
    camera.fov=T.MathUtils.lerp(camera.fov,(portrait?77:65)+6*(1-reveal),k)
    // The interior's opaque rear wall hides the distant forest.
    if(v.q>4&&cs>.74&&walking)camera.far=80
  }
  function render(p,t,dt,menu){
    camera.far=13800
    camera.near=inside?.09:.5
    const side=r.meta.side
    const s=menu?r.pick-3.5:inside?r.pick:p.s
    const park=smooth(clamp(1-Math.abs(s-r.pick)/10,0,1))
    const x=menu?side*1.2:T.MathUtils.lerp(p.x,side*2.01,park)
    const obj=track.update(p,t,menu||!!inside)
    const a=r.sample(s,x),b=r.sample(s+1.2,x)
    const delta=b.yaw-a.yaw
    const steer=clamp(-Math.atan2(Math.sin(delta),Math.cos(delta))*3.7+p.dx*.19,-1,1)
    rider.root.position.set(a.x,a.y+.019,a.z)
    rider.root.rotation.set(a.pitch,a.yaw+(menu?-side*.38:-Math.atan2(p.dx,p.speed+5)),0,'YXZ')
    rider.update(menu?0:p.speed,menu?.2*side:steer,p.carry,dt)
    const w=innerWidth,h=innerHeight,portrait=w<=730&&w<h
    if(menu){
      const back=portrait?10.65:10.26
      point(eye,r.pick-back,-side*(1.65+.16*Math.cos(t*.44)),portrait?2.16:2.33)
      point(focus,r.pick-1.5,side*(portrait?3.55:3.94),1.73)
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
      if(t>=radarT){
        if(inside?.native)walkRadar(byId('map').getContext('2d'),inside)
        else if(inside)floorMap(byId('map').getContext('2d'),inside,hall)
        else map(r,p)
        radarT=t+.071
      }
    }
    if(inside)follow(dt,portrait)
    camera.position.copy(eye)
    camera.lookAt(focus);camera.updateProjectionMatrix()
    draw()
    if(!inside)markerAt(obj,p,menu)
  }
  function downscale(){
    if(scale<.72)return
    scale*=.88;fit()
  }
  return {select,options:routes.options,fit,render,downscale,leave,enter}
}
