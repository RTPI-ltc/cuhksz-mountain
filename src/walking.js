import * as T from 'three'
import {liftOperator} from './lift-operator.js'
import {footing} from './footing.js'
import {guidedWalk} from './guided-walk.js'
import {walkingPanel} from './route-panel.js'
import {footMarks} from './foot-marks.js'
import {landing,eye,walkLabels} from './landings.js'
import {views,positionFor} from './views.js'

const $=id=>document.getElementById(id)
const clamp=T.MathUtils.clamp
const direction=new T.Vector3()
const keys=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']
export function walking({model,at,camera,scene,controls,canvas,refresh,stopFlight,modal,current,guide}){
  const held=new Set(),fingers=new Map(),b=$('stroll'),stick=$('joystick')
  let foot=null,pos=null,save=null,lastTime=null,joyId=null,jx=0,jz=0,stride=0,moved=0
  let label='',timeout,tour=null,changed=false,walkFoV=64,manualZoom=false
  const trail=walkingPanel(canvas),marks=footMarks(scene)
  function display(){
    const hint=tour?.locate(pos)
    marks.update(hint,foot)
    if(document.body.classList.contains('clean'))marks.mesh.visible=false
    if(hint)trail.update(hint)
    refresh()
  }
  const nearbyName=walkLabels(model.lifts)
  const lifts=liftOperator(model.lifts),panel=$('liftPanel')
  let liftState='',choices=[]
  function selectFloor(i){
    if(!lifts.ready||!lifts.start(pos,choices[i]))return
    clear()
    liftPanel()
    canvas.focus({preventScroll:true})
    refresh()
  }
  function liftPanel(){
    const {active,flight,ready}=lifts
    const state=active?[active.lift.id,active.index,ready,flight?.to].join('/'):''
    if(state===liftState)return
    liftState=state;choices=[]
    // At normal pace the doors can already be fully open on entry.
    // Rebuilding the buttons must refresh the cue even in a still frame.
    if(tour)changed=true
    if(pos)locate()
    panel.replaceChildren()
    panel.hidden=!active
    if(!active)return
    const {stops}=active.lift
    const now=stops[active.index],label=document.createElement('span')
    label.textContent=flight?now.code+' → '+flight.dst.code:
      now.code+(ready?' · '+now.title:'　请走进电梯')
    panel.append(label)
    if(!ready)return
    const order=[...stops.entries()],menu=active.lift.menu
    if(menu)order.sort(([,a],[,b])=>menu.indexOf(a.code)-menu.indexOf(b.code))
    for(const [i,to] of order){
      if(i===active.index)continue
      const key=choices.length
      choices.push(i)
      const b=document.createElement('button'),hint=document.createElement('kbd')
      hint.textContent=key?String(key+1):'E'
      b.append(hint,to.code+'　'+to.title)
      b.dataset.floor=to.code
      b.onclick=()=>selectFloor(key)
      panel.append(b)
    }
  }
  function locate(){
    if(!pos)return
    const name=nearbyName(pos,lifts)
    if(label!==name){$('here').textContent=label=name}
    moved=0
  }
  function apply(){
    camera.position.x=pos.x
    camera.position.z=pos.z
    camera.rotation.set(pos.pitch,pos.yaw,0,'YXZ')
    controls.target.copy(camera.position).addScaledVector(camera.getWorldDirection(direction),15)
    refresh()
  }
  function lens(fov){
    camera.fov=fov
    camera.updateProjectionMatrix()
    refresh()
  }
  function begin(p){
    if(!p)return
    stopFlight()
    save={eye:camera.position.clone(),focus:controls.target.clone(),fov:camera.fov,order:camera.rotation.order}
    controls.enabled=false
    pos=p
    camera.position.y=p.y+eye
    walkFoV=camera.aspect<.88?78:64;manualZoom=false
    lens(walkFoV)
    apply()
    lastTime=null
    document.body.classList.add('walking')
    b.setAttribute('aria-pressed','true')
    locate()
    canvas.focus({preventScroll:true})
  }
  function clear(){
    held.clear();fingers.clear();stride=0;jx=0;jz=0;joyId=null
    stick.firstElementChild.style.transform=''
  }
  function focusRoute(){
    if(!tour||lifts.flight)return
    tour.toggle(pos)
    changed=true
  }
  function endRoute(){
    if(!tour)return
    tour=null;changed=false
    document.body.classList.remove('at-counter')
    if(!manualZoom)lens(walkFoV)
    trail.hide()
    display()
    $('ride').href='./delivery.html'
    $('ride').title='山间速递 · 外卖模拟器'
    history.replaceState(null,'','#'+current())
  }
  function startRoute(spec){
    init()
    tour=guidedWalk(model,foot,lifts,spec)
    begin({...tour.start})
    if(spec.order){
      $('ride').href='./delivery.html#order-'+spec.order
      $('ride').title='接单 · '+spec.title
    }
    history.replaceState(null,'','#'+current()+'/walk/'+spec.key)
    display()
  }
  trail.bind(focusRoute,endRoute)
  function exit(){
    if(!pos)return
    clear()
    endRoute()
    lifts.reset()
    liftPanel()
    pos=null
    controls.enabled=true
    camera.position.copy(save.eye)
    camera.rotation.order=save.order
    controls.target.copy(save.focus)
    lens(save.fov)
    controls.update()
    document.body.classList.remove('walking')
    b.setAttribute('aria-pressed','false')
    canvas.focus({preventScroll:true})
  }
  function init(){
    if(foot)return
    foot=footing(model,at)
  }
  function toggle(){
    if(pos){exit();return}
    init()
    const id=current(),[x,y,z]=positionFor(id,camera.aspect),p=camera.position
    // After a manual orbit, descend where the visitor is looking. The
    // planned foot of a tour view is preferred to a rooftop intersection.
    const original=views[id][3]
    const movedFrom=q=>Math.hypot(p.x-q[0],p.z-q[2])
    if(Math.min(movedFrom([x,y,z]),movedFrom(original))>30&&place(0,0))return
    const start=landing(id,at,foot)
    begin(start||landing('axis',at,foot))
  }
  function place(u,v){
    const ray=new T.Raycaster()
    ray.setFromCamera({x:u,y:v},camera)
    let hit=null
    model.traverse(o=>{
      if(!o.isMesh||o.isInstancedMesh||!o.visible)return
      const result=ray.intersectObject(o,false)
      if(result.length&&(hit===null||hit.distance>result[0].distance)){
        hit=result[0];ray.far=hit.distance+.012
      }
    })
    if(!hit)return false
    const {x,y,z}=hit.point
    const normal=hit.face.normal.clone().transformDirection(hit.object.matrixWorld)
    if(Math.abs(normal.y)<.59||y-at(x,z)>10.6)return false
    const deck=foot.test(x,z,y,.3,.33)
    if(deck===null)return false
    const dir=camera.getWorldDirection(direction)
    begin({x,y:deck,z,yaw:Math.atan2(-dir.x,-dir.z),pitch:-.035})
    return true
  }
  canvas.addEventListener('dblclick',e=>{
    if(pos||e.button!==0||modal())return
    init()
    if(!place(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)){
      $('notice').hidden=false
      clearTimeout(timeout);timeout=setTimeout(()=>{$('notice').hidden=true},1800)
    }
  })
  function turn(dx,dy){
    if(tour&&(dx||dy)){tour.pause();changed=true}
    pos.yaw-=dx*.00395
    pos.pitch=clamp(pos.pitch-dy*.00395,-1.39,1.39)
    apply()
  }
  function zoom(factor){
    manualZoom=true
    walkFoV=clamp(camera.fov*factor,34,104)
    lens(walkFoV)
  }
  function separate(){
    const [a,b]=fingers.values()
    return Math.max(4,Math.hypot(b.x-a.x,b.y-a.y))
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!pos||modal())return
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  })
  canvas.addEventListener('pointermove',e=>{
    const f=fingers.get(e.pointerId)
    if(!pos||!f||lifts.flight)return
    const distance=fingers.size===2?separate():0
    const dx=e.clientX-f.x,dy=e.clientY-f.y
    f.x=e.clientX;f.y=e.clientY
    if(distance)zoom(distance/separate())
    else turn(dx,dy)
  })
  for(const type of ['pointercancel','pointerup','lostpointercapture']){
    canvas.addEventListener(type,e=>fingers.delete(e.pointerId))
    stick.addEventListener(type,e=>{
      if(e.pointerId===joyId){joyId=null;jx=jz=0;stick.firstElementChild.style.transform=''}
    })
  }
  canvas.addEventListener('wheel',e=>{
    if(!pos)return
    e.preventDefault()
    zoom(Math.exp(clamp(e.deltaY*.0014,-.21,.21)))
  },{passive:false})
  function steer(e){
    if(e.pointerId!==joyId)return
    const box=stick.getBoundingClientRect(),r=box.width*.342
    const dx=(e.clientX-box.left-box.width/2)/r,dz=(e.clientY-box.top-box.height/2)/r
    const scale=1/Math.max(1,Math.hypot(dx,dz))
    jx=dx*scale;jz=dz*scale
    stick.firstElementChild.style.transform='translate('+jx*r+'px,'+jz*r+'px)'
  }
  stick.onpointerdown=e=>{
    if(joyId!==null)return
    joyId=e.pointerId;stick.setPointerCapture(joyId);steer(e)
  }
  stick.onpointermove=steer
  window.addEventListener('blur',clear)
  window.addEventListener('keydown',e=>{
    if(modal()||e.metaKey||e.ctrlKey||e.altKey)return
    if(e.code==='KeyV'&&!e.repeat)toggle()
    if(pos&&e.code==='Escape'){exit();return}
    if(pos&&tour&&e.code==='KeyG'&&!e.repeat){focusRoute();return}
    if(pos&&lifts.ready&&!e.repeat&&(e.code==='KeyE'||/^Digit[1-9]$/.test(e.code))){
      e.preventDefault()
      selectFloor(e.code==='KeyE'?0:Number(e.code.slice(5))-1)
      return
    }
    if(!pos||lifts.flight||!keys.includes(e.code))return
    held.add(e.code)
    if(!e.shiftKey||!e.code.startsWith('Shift'))e.preventDefault()
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  const pressed=(a,b)=>held.has(a)||held.has(b)?1:0
  function update(t){
    const dt=lastTime==null?0:clamp((t-lastTime)/1000,0,.052)
    lastTime=t
    if(modal()||document.hidden){clear();return}
    const x=pressed('KeyD','ArrowRight')-pressed('KeyA','ArrowLeft')+jx
    const z=pressed('KeyS','ArrowDown')-pressed('KeyW','ArrowUp')+jz
    const len=Math.hypot(x,z)
    let change=lifts.update(pos,dt)
    const run=pressed('ShiftLeft','ShiftRight')
    liftPanel()
    if(tour&&!lifts.flight){
      if(len>.065){tour.pause();changed=true}
      else if(tour.advance(pos,dt,run)){
        change=true
        moved+=dt*(run?6.58:3.61)
        if(moved>1.2)locate()
      }
    }
    if(lifts.flight){
      camera.position.y=pos.y+eye
      stride=0
    }else if(len>.065){
      stride=Math.min(stride+dt*18,run?6.9:joyId!==null?4.03:2.76)
      const step=dt*stride/Math.max(1,len),s=Math.sin(pos.yaw),c=Math.cos(pos.yaw)
      change=foot.move(pos,(x*c+z*s)*step,(z*c-x*s)*step)||change
      if(change){moved+=len*step;if(moved>1.2)locate()}
    }else stride=0
    // Smooth the camera, never the collision height. Interpolating the foot
    // itself would make several successive stair risers impossible to climb.
    const dy=pos.y+eye-camera.position.y
    if(Math.abs(dy)>.0008){
      camera.position.y+=dy*(1-Math.exp(-dt*19))
      change=true
    }
    // On narrow displays reserve room for the whole counter sign after
    // following finishes. Never change the field chosen by pinch or zoom.
    if(tour){
      const wide=camera.aspect<.75&&tour.framed
      document.body.classList.toggle('at-counter',wide)
      if(!manualZoom){
        const target=wide?clamp(360/Math.PI*Math.atan(.531/camera.aspect),walkFoV,103):walkFoV
        if(camera.fov!==target){
          lens(Math.abs(camera.fov-target)<.05?target:target+(camera.fov-target)*Math.exp(-dt*9.5))
          change=true
        }
      }
    }
    if(tour&&(changed||change)){
      display()
      changed=false
    }
    if(change)apply()
  }
  b.onclick=toggle
  $('exitwalk').onclick=exit
  $('walkguide').onclick=guide
  return {get active(){return !!pos},get position(){return pos},lifts,toggle,exit,update,zoom,
    startRoute,display,get route(){return tour?.locate(pos)},get plan(){return tour?.plan},
    get markers(){return marks.mesh},suspend(){clear();lastTime=null},
    north(){tour?.pause();changed=true;pos.yaw=0;pos.pitch=0;apply()}}
}
