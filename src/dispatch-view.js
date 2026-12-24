import * as T from 'three'
import {studio,makeModel} from './world.js'
import {lunchtime} from './lunch.js'
import {makeRider,makeWalker,pickupBag} from './rider.js'
import {plan,clamp} from './courses.js'
import {landscape,makeTrack} from './track.js'
import {target} from './ride.js'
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

export async function createView({capture=false,footroom=0}={}){
  const {renderer,camera,scene,resize,draw,sun,hemi}=studio(byId('world'),capture,true)
  let routes,adjust,map,ground,inside
  const {model,at}=await makeModel(true,data=>{
    const planned=plan(data)
    routes=planned
    ground=data.ground
    if(!capture)map=minimap(data.roads,data.items)
    return planned
  })
  scene.add(model)
  adjust=landscape(model,ground)
  const parcel=pickupBag(scene)
  const rider=makeRider(),walker=makeWalker(parcel.bag),track=makeTrack(scene,at)
  const lunch=lunchtime(model.seats,model.staff)
  scene.add(lunch.root)
  let pickup,foot,street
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
    renderer.setPixelRatio(capture?1:Math.min(devicePixelRatio,1.65,Math.sqrt(1580000/(innerWidth*innerHeight)))*scale)
    resize(innerWidth,innerHeight)
    camera.clearViewOffset()
  }
  fit()
  function leave(){
    rider.seated(true);walker.root.visible=false
    parcel.bag.visible=false
    inside?.reset?.()
    inside=null;radarT=0;boom=3.16;eyeY=undefined;groundRise=0;shoulder=0
  }
  function enter(preview=false){
    leave()
    foot??=footing(model,at,(x,z,y)=>street(x,z,y))
    inside=onCampus(r,pickup,foot,preview)
    parcel.set(inside.handoff,r.meta.code)
    if(!capture)marker.hidden=true
    inside.transition=preview?1:0
    inside.status=inside.walk({},0)
    return inside
  }
  function select(index,id){
    leave()
    r=routes.trip(index,id)
    adjust(r)
    pickup=model.pickups.get(r.meta.shop)
    if(!pickup)throw new Error('Missing pickup route for '+r.meta.shop)
    track.set(r)
    street=baySurface(r)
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
  let radarT=0,boom=3.16,eyeY,groundRise=0,shoulder=0
  const pointLocal=new T.Vector3(),lookLocal=new T.Vector3()
  const smooth=n=>n*n*(3-2*n)
  function follow(dt,portrait){
    const {person:v,transition,car,foot}=inside
    const k=smooth(transition),walking=transition>=1
    parcel.bag.visible=v.packed||!!inside.handoff&&v.level===inside.plan.target
    if(walking)rider.seated(false)
    else rider.dismount(transition,r.meta.side)
    const sn=Math.sin(v.yaw),cs=Math.cos(v.yaw)
    // Move across the aisle while approaching a numbered bag. The rider's
    // helmet otherwise hides precisely the receipt the player needs.
    let shift=0
    if(parcel.bag.visible&&inside.guided&&!v.packed){
      const {face,side}=inside.handoff
      const x=v.x-face[0],z=v.z-face[2],d=Math.max(.01,Math.hypot(x,z))
      shift=side*smooth(clamp((3.24-d)/1.748,0,1))*smooth(clamp(((x*sn+z*cs)/d-.791)*6,0,1))
    }
    shoulder+=(shift-shoulder)*(1-Math.exp(-dt*11))
    const fraction=Math.abs(shoulder)
    const view=inside.handoff?.view
    const lateral=shoulder*(view?.spread??.951)
    let back=car.flight||car.active?.inside?0:Math.min(portrait?3.48:3.11,boom+dt*4.2)
    back=Math.min(back,T.MathUtils.lerp(portrait?3.48:3.11,portrait?Math.max(1.881,view?.back??0):(view?.back??1.596),fraction))
    let floor=v.y
    for(let d=.15;d<=back;d+=.14){
      const h=foot.test(v.x+(sn+lateral*cs)*d,v.z+(cs-lateral*sn)*d,floor,.342,.504,fraction)
      if(h==null||Math.abs(h-v.y)>1.65){back=Math.max(0,d-.267);break}
      floor=h
    }
    boom=back
    const reveal=smooth(clamp((boom-.54)/1.4,0,1))
    walker.root.visible=walking&&boom>1.2
    if(walker.root.visible||v.taking){
      walker.root.position.set(v.x,v.y,v.z)
      walker.root.rotation.y=v.heading
      walker.update(v.steps,v.moving,v.packed,v.taking)
    }
    const height=1.589+reveal*((portrait?.68:.61)-Math.min(.44,v.pitch))
    // Follow the slope as the boom climbs behind a descending rider.
    // Keep the head in frame and damp the camera on individual treads.
    const weight=1-Math.exp(-dt*15)
    const ride=car.flight||car.active?.inside
    const ramp=clamp(floor-v.y,-.334,1.63)
    groundRise=ride?0:groundRise+(ramp-groundRise)*weight
    eyeY=ride||eyeY==null||Math.abs(eyeY-v.y)>.55?v.y:eyeY+(v.y-eyeY)*weight
    const rise=clamp(groundRise,ramp-.19,ramp+.25)*reveal
    const pitch=v.pitch-.196*reveal-Math.atan2(rise,Math.max(1.81,boom+.239))
    pointLocal.set(v.x+(sn+lateral*cs)*boom,eyeY+height+rise-fraction*.146,v.z+(cs-lateral*sn)*boom)
    lookLocal.copy(pointLocal).addScaledVector(mpos.set(-sn,Math.tan(pitch),-cs),5.36)
    if(fraction>.001){
      const distance=boom+.877
      const y=inside.handoff.face[1]+(view?.rise??.283)
      lookLocal.lerp(mpos.set(v.x-sn*.877,y,v.z-cs*.877),fraction)
      lookLocal.addScaledVector(mpos.set(cs,0,-sn),-.048*shoulder*distance)
    }
    eye.lerp(pointLocal,k);focus.lerp(lookLocal,k)
    camera.fov=T.MathUtils.lerp(camera.fov,(portrait?77:65)+6*(1-reveal)-fraction*(view?.zoom??10),k)
    if(car.flight){
      // Cull the distant campus only while the cabin is closed. Restore
      // the exit view progressively before the first panel slides open.
      const {elapsed:t,duration}=car.flight
      const reveal=clamp(Math.max((.78-t)*4,(t-duration+.37)*1.23),0,1)
      camera.far=32*Math.pow(13800/32,reveal)
    }
  }
  function render(p,t,dt,menu,simulateOnly=false){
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
    const w=innerWidth,h=innerHeight,portrait=(capture||w<=730)&&w<h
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
        const gate=finish&&r.meta.id==='gate'
        if(gate){
          // The opposite bus shelter projects into the old sight line.
          // Stay on the roadway side of its roof through the whole turn.
          stopEye.set(...gatePoint(portrait?-2.771:-3.91,portrait?22.73:23.272,portrait?2.185:2.303))
          stopFocus.set(...gatePoint(-.449,-4.71,portrait?1.864:2.108))
          // Follow the scooter sideways until stopped. A fixed gate-facing
          // view would already centre the empty bay while it is still moving.
          // Sampling the road in metres puts opposite approaches at
          // slightly different stopping points. Frame the actual bike.
          const base=gatePoint(-2.154,16.514,0)
          const dx=a.x-base[0],dz=a.z-base[2]
          stopEye.x+=dx;stopEye.z+=dz
          stopFocus.x+=dx;stopFocus.z+=dz
          // Aim both rays at the depth of the rider before interpolating.
          // The gate is much farther away than the usual lead point, which
          // otherwise causes the lens to pan before it has moved sideways.
          const centre=rider.root.position
          focus.lerp(eye,1-eye.distanceTo(centre)/eye.distanceTo(focus))
          stopFocus.lerp(stopEye,1-stopEye.distanceTo(centre)/stopEye.distanceTo(stopFocus))
        }else{
          point(stopEye,s-(portrait?10.9:5.45),-sign*2.1,2.38)
          point(stopFocus,s+.06,sign*2.05+x*.4,1.23)
        }
        if(gate){
          // Preserve the camera distance on the arc. A straight chord
          // cuts across the rear wheel on the way to the side view.
          const from=Math.hypot(eye.x-a.x,eye.z-a.z)
          const to=Math.hypot(stopEye.x-a.x,stopEye.z-a.z)
          eye.lerp(stopEye,turn)
          const radius=Math.hypot(eye.x-a.x,eye.z-a.z)
          const ratio=T.MathUtils.lerp(from,to,turn)/Math.max(.001,radius)
          eye.x=a.x+(eye.x-a.x)*ratio
          eye.z=a.z+(eye.z-a.z)*ratio
        }else eye.lerp(stopEye,turn)
        focus.lerp(stopFocus,turn)
        camera.fov=T.MathUtils.lerp(camera.fov,portrait?(gate?76:70):55,turn)
      }
      if(!capture&&t>=radarT){
        if(inside)walkRadar(byId('map').getContext('2d'),inside)
        else map(r,p)
        radarT=t+.071
      }
    }
    if(inside)follow(dt,portrait)
    // Seeking the trailer still advances the suspension and the follow camera.
    if(simulateOnly)return
    // Shift the lens before drawing rather than cropping the tall master.
    // Leave room for subtitles under the rider's hands and the order tag.
    if(capture&&portrait&&footroom){
      const extra=inside?inside.transition:0
      camera.setViewOffset(w,h,0,h*footroom*(.38+.62*extra),w,h)
    }
    lunch.update(eye,t)
    camera.position.copy(eye)
    camera.lookAt(focus);camera.updateProjectionMatrix()
    draw()
    if(!capture&&!inside)markerAt(obj,p,menu)
  }
  function downscale(){
    if(scale<.72)return
    scale*=.88;fit()
  }
  // Looking out through the lift doors reveals different building and tree
  // materials. Link their programs during loading, before any timed walk.
  await renderer.compileAsync(scene,camera)
  // On first use, WebGL still has to upload vertex buffers and query
  // linked attributes. A tiny aerial frame visits every campus district.
  camera.position.set(0,2400,.01)
  camera.lookAt(0,0,0)
  camera.fov=92;camera.updateProjectionMatrix()
  renderer.setViewport(0,0,2,2)
  draw()
  fit()
  return {get diners(){return lunch.count},select,options:routes.options,fit,render,downscale,leave,enter,
    ...(capture?{inspection:{renderer,camera,rider:rider.root,trip:routes.trip}}:{})}
}
