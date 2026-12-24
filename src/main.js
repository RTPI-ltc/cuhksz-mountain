import * as T from 'three'
import {lunchtime} from './lunch.js'
import {gatePoint} from './diligentia.js'
import {OrbitControls} from '../vendor/OrbitControls.js'
import {makeModel,studio,lensNear} from './world.js'
import {views,closeViews,positionFor} from './views.js'
import {walking} from './walking.js'
import {pickupOrder} from './dining.js'
import {directory} from './directory.js'
import {routeOf} from './walk-routes.js'
import {routePanel} from './route-panel.js'
import {routeMap} from './route-map.js'
import {walkFilm} from './walk-film.js'
import {readView,referencePanel} from './reference-panel.js'

const $=id=>document.getElementById(id)
const paths={
  arrow:'M12 3 20 20 12 16 4 20Z',
  compare:'M3 5h18v14H3zM12 3v18M5 16l3-4 3 3M15 11a1.5 1.5 0 1 1 3 0 1.5 1.5 0 1 1-3 0',
  external:'M9 5H4v15h15v-5M13 4h7v7M20 4 9 15',
  link:'M9 15l6-6m-5-1 2-2a5 5 0 0 1 7 7l-2 2M14 16l-2 2a5 5 0 0 1-7-7l2-2',
  stroll:'M15 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM4 13l2-4 5-1 4 3 4 1M12 8l-2 6 5 3 1 5m-6-8-2 5-4 3',
  axis:'M9 3 3 21M15 3l6 18M12 5v2m0 4v2m0 4v3',
  search:'M17 10A7 7 0 1 1 3 10a7 7 0 1 1 14 0Zm-2 5 6 6',
  eye:'M2 12Q6 5 12 5t10 7q-4 7-10 7T2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  food:'M6 3v6M3 3v5q0 3 3 3t3-3V3M6 11v10M19 3q-5 2-5 10h5M19 3v18',
  mountain:'M2 19 9 7l4 6 3-4 6 10ZM6 13l3 1 2-2M17 4v1',
  building:'M2 21h20M4 21V8l8-5 8 5v13M8 10v2m4-2v2m4-2v2M8 16v2m8-2v2m-4-2v5',
  lake:'M2 8q3 3 6 0t6 0t7 0M2 13q3 3 6 0t6 0t7 0M2 18q3 3 6 0t6 0t7 0',
  gate:'M2 4v16M22 4v16M7 4v16M17 4v16M2 7h20M2 10h20M7 4h10',
  post:'M12 2v20M12 4H3v5h15l3-2.5L18 4h-6M12 13h9v5H6l-3-2.5L6 13h6',
  book:'M12 6q-5-3-10-2v14q6-1 10 2 4-3 10-2V4q-5-1-10 2v14',
  tower:'M12 2v3M7 21h10L15 5H9ZM5 8h14M5 12h14M5 16h14',
  track:'M9 5h6a7 7 0 1 1 0 14H9A7 7 0 0 1 9 5ZM9 9h6a3 3 0 0 1 0 6H9a3 3 0 0 1 0-6Z',
  music:'M9 18V5l12-2v13M9 9l12-2M9 18a3.5 2.5 0 1 1-7 0 3.5 2.5 0 0 1 7 0Zm12-2a3.5 2.5 0 1 1-7 0 3.5 2.5 0 0 1 7 0Z',
  pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  github:'M8 20c-5 1-4-2-6-3m14 5v-3q.2-2-1-2.7c4.4-.5 6-3.3 6-6.3 0-1.4-.6-2.8-1.5-3.6.3-1.4.1-2.5-.2-3.4-1.5 0-2.8.6-4 1.4a13 13 0 0 0-6.6 0C7.5 3.6 6.2 3 4.7 3c-.3.9-.5 2-.2 3.4C3.6 7.2 3 8.6 3 10c0 3 1.6 5.8 6 6.3Q8 17 8 19v3',
  info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 11v6m0-10v.2',
  plus:'M5 12h14M12 5v14',minus:'M5 12h14',home:'M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  play:'M5 3 21 12 5 21Z',close:'M5 5l14 14M5 19 19 5',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
}
const icon=key=>'<svg viewBox="0 0 24 24" fill="'+(key==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
let current='home',dest=null,shown=true,active=false,fly,zoom,orient,compare,plans,launch,displayTrail
const film=$('film'),panel=$('panel'),demo=walkFilm()
panel.querySelector('.close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel)panel.close()}
function showPanel(info){
  routeMenu.show(false,info)
  panel.classList.toggle('tour',!info)
  if(!info)catalog.reset()
  $('about').hidden=!info
  panel.showModal();panel.scrollTop=0
  if(!info&&matchMedia('(pointer:fine)').matches)$('query').focus()
}
$('info').onclick=$('credit').onclick=()=>showPanel(true)
$('guide').onclick=()=>showPanel(false)
$('tags').onclick=()=>{
  shown=!shown;if(shown)refresh();$('pins').hidden=!shown;$('tags').setAttribute('aria-pressed',shown)
}
function locationView(){
  const view=readView(location.hash),[,action,key,mode,n]=location.hash.split('/')
  if(action==='walk'){
    const spec=routeOf(view.id,key)
    if(spec)view.route=mode==='map'?{...spec,mapTab:Number(n||0)}:spec
  }
  return view
}
function visit(id,tab=null,route=null){
  panel.close()
  plans?.close()
  compare?.close()
  if(active){
    fly(id,tab!==null||!!route)
    if(route)launch(route)
    else if(tab!==null)compare.open(tab)
  }else dest={id,tab,route}
}
function button(parent,cls,html,id){
  const el=document.createElement('button')
  el.className=cls;el.innerHTML=html;el.onclick=()=>visit(id)
  $(parent).appendChild(el)
  return el
}
const pins=[],catalog=directory(visit,icon),routeMenu=routePanel(visit,icon)
for(const [id,[name,,symbol,p,xyz]] of Object.entries(views)){
  if(xyz){
    const el=button('pins','mark','<span class="badge"><i>'+icon(symbol)+'</i>'+name+'</span>',id)
    el.hidden=true
    pins.push({id,el,point:new T.Vector3(...xyz)})
  }
}
function label(id){
  current=id
  $('heading').textContent=views[id][0]
  $('subtitle').textContent=views[id][1]
  const order=pickupOrder(id)
  $('ride').href='./delivery.html'+(order?'#order-'+(order.index+1):'')
  $('ride').title=order?'接单 · '+order.shop:'山间速递 · 外卖模拟器'
  compare?.choose(id)
  catalog.select(id)
  document.body.dataset.view=id
  document.body.dataset.long=views[id][0].length>5?'yes':'no'
  history.replaceState(null,'',location.pathname+location.search+(id==='home'?'':'#'+id))
}
function toggleUI(){
  const hidden=document.body.classList.toggle('clean')
  $('restore').hidden=!hidden
  displayTrail?.()
  for(const el of document.querySelectorAll('header,#tools,#bottom,footer,#pins,#walkingUI'))el.inert=hidden
  $('scene').focus({preventScroll:true})
}
$('clean').onclick=$('restore').onclick=toggleUI
$('brand').onclick=$('reset').onclick=()=>visit('home')
$('plus').onclick=()=>zoom?.(.72)
$('minus').onclick=()=>zoom?.(1.38)
$('compass').onclick=()=>orient?.(0)
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('full').hidden=true
window.addEventListener('hashchange',()=>{const {id,tab,route}=locationView();visit(id,tab,route)})
let refresh=()=>{}
async function start(){
  const canvas=$('scene')
  const {camera,scene,renderer,draw:render,resize}=studio(canvas)
  const controls=new OrbitControls(camera,canvas)
  controls.enableDamping=true;controls.dampingFactor=.13;controls.maxDistance=3800
  controls.minDistance=1.6;controls.maxPolarAngle=Math.PI*.585;controls.minPolarAngle=.07
  controls.screenSpacePanning=true;controls.rotateSpeed=.56;controls.zoomSpeed=1.12
  const {model,at}=await makeModel(true)
  scene.add(model)
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  let dirty=true,finish=false,animation=null,last=0,measuring=0,frames=0,scale=1,headroom=0,initial=1
  refresh=()=>{dirty=true}
  const people=$('people'),lunch=lunchtime(model.seats,model.staff)
  scene.add(lunch.root)
  try{people.checked=localStorage.getItem('campus.people')!=='off'}catch{}
  people.onchange=()=>{
    try{localStorage.setItem('campus.people',people.checked?'on':'off')}catch{}
    last=0;refresh()
  }
  // Keep static views idle. Reuse the near-camera game figures on each
  // draw. A comparison is a clear view of the building in both modes.
  function draw(...args){
    lunch.root.visible=people.checked
    if(people.checked)lunch.update(camera.position,reduced?0:performance.now()*.001)
    if(location.search.includes('benchmark'))window.diningCount=people.checked?lunch.count:0
    render(...args)
  }
  function referenceDraw(...args){
    const shown=lunch.root.visible
    lunch.root.visible=false
    try{render(...args)}finally{lunch.root.visible=shown}
  }
  compare=referencePanel({canvas,camera,scene,draw:referenceDraw},()=>current,()=>{dirty=true;last=0})
  function fit(){
    const area=innerWidth*innerHeight
    const ratio=Math.min(devicePixelRatio,Math.sqrt(1670000/area),1.6)
    initial=Math.min(1,Math.sqrt(1240000/area)/ratio)
    scale=1
    headroom=0
    renderer.setPixelRatio(ratio)
    resize(innerWidth,innerHeight)
    dirty=true
  }
  window.addEventListener('resize',fit)
  fit()
  const walk=walking({model,at,camera,scene,controls,canvas,refresh,stopFlight:()=>{animation=null},
    modal:()=>panel.open||film.open||$('comparison').open||$('routeMap').open,current:()=>current,guide:()=>showPanel(false)})
  plans=routeMap({scene,renderer,model,lunch:lunch.root,marks:walk.markers},walk,demo,()=>{
    dirty=true;last=measuring=frames=0
    canvas.focus({preventScroll:true})
  })
  launch=route=>{
    walk.startRoute(route)
    if(route.mapTab!==undefined){
      draw(true,controls.target)
      plans.open(route.mapTab)
    }
  }
  displayTrail=()=>{if(walk.active)walk.display()}
  if(location.search.includes('benchmark'))window.walking=walk
  const vector=new T.Vector3(),point=new T.Vector3()
  function place(){
    const w=innerWidth,h=innerHeight
    const available=[]
    const distance=controls.getDistance()
    const tight=w<820
    const close=distance<50||camera.position.y-at(camera.position.x,camera.position.z)<15
    const visible=close||!shown ? [] :
      distance>1000?['lake','upper','lower','music','ridge','tower','track']:
      current==='home'&&distance>550?['axis','upper','music','lake','tower','library','shaw','track','admin','eastgate','ridge']:
      ['library','gate','lake','tower','harmonia','music','research','student','duan','track','shaw','admin','oldgate',
       'axis','muse','minerva','ling','eighth','uppergate','service','faculty','teaching','southgate','eastgate','ridge','upper','lower']
    const wanted=new Set()
    for(const key of visible){
      const pin=pins.find(o=>o.id===key)
      if(!pin||pin.id===current)continue
      const c=vector.copy(pin.point).project(camera)
      const x=Math.round((c.x+1)*w*.5),y=Math.round((1-c.y)*h*.5)
      if(c.z<0||c.z>1||x<62||x>w-(tight?91:111)||y<(tight?119:163)||y>h-(tight?275:(x<440?238:145)))continue
      if(available.some(([a,b])=>Math.abs(x-a)<(tight?119:149)&&Math.abs(y-b)<(tight?54:75)))continue
      if(!close&&pin.point.distanceTo(camera.position)>distance*1.7+150)continue
      {
        let obscured=false
        for(let i=1;i<18;i++){
          point.lerpVectors(camera.position,pin.point,i/18)
          if(point.y<at(point.x,point.z)){obscured=true;break}
        }
        if(obscured)continue
      }
      pin.el.style.transform='translate3d('+x+'px,'+y+'px,0)'
      wanted.add(pin);available.push([x,y])
      if(available.length===(tight?3:6))break
    }
    for(const p of pins)if(p.el.hidden===wanted.has(p))p.el.hidden=!p.el.hidden
    $('compass').firstElementChild.style.transform='rotate('+(walk.active?-walk.position.yaw:-controls.getAzimuthalAngle())+'rad)'
  }
  const v=p=>new T.Vector3(...p)
  const tween=(end,focus,fov,fog,ms=1200,arc=0)=>{
    animation={begin:performance.now(),a:camera.position.clone(),b:controls.target.clone(),f:camera.fov,
      density:scene.fog.density,end,focus,fov,fog,ms:reduced?0:ms,arc}
    dirty=true
  }
  fly=(id,instant=false)=>{
    const wasWalking=walk.active
    walk.exit()
    const p=positionFor(id,camera.aspect)
    const end=v(p.slice(0,3)),focus=v(p.slice(3,6))
    const len=end.distanceTo(camera.position)
    const from=current
    const inside=closeViews.includes(from)&&closeViews.includes(id)
    label(id)
    if(instant||wasWalking){camera.position.copy(end);controls.target.copy(focus);camera.fov=p[6];scene.fog.density=p[7];camera.updateProjectionMatrix();controls.update();dirty=true}
    else {
      tween(end,focus,p[6],p[7],inside?Math.min(1700,650+len*21):len<35?850:1650,inside||len<35?0:Math.min(len*.45,450))
      // Through the gate, then between piers towards the fountain. The straight
      // chord from the forecourt to the C garden would cut through the west wing.
      if(inside&&from!==id&&len<63&&!reduced){
        const outside=k=>k==='gate'||k==='sign'
        const steps=[]
        if(outside(from)!==outside(id))steps.push([-1.25,6,2.1],[-.181,-.21,2.2],[-.133,-5.94,2.164],[-1.13,-10.127,2.25])
        if(from==='garden'||id==='garden')steps.push([-3.6,-17.5,2.4],[-8,-24.2,2.57],[-17.3,-24.5,3.17])
        if(from==='garden'||from==='court'&&outside(id))steps.reverse()
        if(steps.length){
          animation.path=new T.CatmullRomCurve3([animation.a,...steps.map(step=>v(gatePoint(...step))),end])
          if(steps.length===6){
            // Keep looking down the main walk until the side garden is visible.
            animation.bend=v(gatePoint(11,-13,.7)).sub(v(gatePoint(0,0,0)))
          }
          animation.ms=780+animation.path.getLength()*34
        }
      }
    }
  }
  zoom=factor=>{
    if(walk.active)return walk.zoom(factor)
    const d=controls.target
    const rel=camera.position.clone().sub(d)
    const len=T.MathUtils.clamp(rel.length()*factor,controls.minDistance,controls.maxDistance)
    tween(rel.setLength(len).add(d),d.clone(),camera.fov,scene.fog.density,320)
  }
  orient=yaw=>{
    if(walk.active)return walk.north()
    const d=controls.target,s=new T.Spherical().setFromVector3(camera.position.clone().sub(d))
    s.theta=yaw
    tween(new T.Vector3().setFromSpherical(s).add(d),d.clone(),camera.fov,scene.fog.density,500)
  }
  window.addEventListener('keydown',e=>{
    if(panel.open||film.open||$('comparison').open||$('walkFilm').open)return
    if(walk.active&&e.code==='KeyM'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat){
      if($('routeMap').open)plans.close()
      else plans.open()
      return
    }
    if($('routeMap').open)return
    if(!walk.active&&e.key.toLowerCase()==='r'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat)compare.open()
    if(e.key.toLowerCase()==='h'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat)toggleUI()
    if(e.key.toLowerCase()==='p'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.repeat){
      people.checked=!people.checked
      people.onchange()
    }
    if(e.key==='Home')visit('home')
    if(e.key==='+'||e.key==='=')zoom(.75)
    if(e.key==='-')zoom(1.33)
    if(!walk.active&&(e.key==='ArrowLeft'||e.key==='ArrowRight'))orient(controls.getAzimuthalAngle()+(e.key==='ArrowLeft'?-.29:.29))
  })
  controls.addEventListener('start',()=>{animation=null;dirty=true})
  controls.addEventListener('change',()=>{dirty=true})
  function loop(t){
    requestAnimationFrame(loop)
    if(document.hidden||film.open||$('walkFilm').open||$('comparison').open||$('routeMap').open||t-last<16.1)return
    if(animation){
      const a=animation,u=a.ms?T.MathUtils.clamp((t-a.begin)/a.ms,0,1):1,k=u*u*(3-2*u)
      if(a.path)a.path.getPointAt(k,camera.position)
      else camera.position.lerpVectors(a.a,a.end,k)
      camera.position.y+=a.arc*4*k*(1-k)
      controls.target.lerpVectors(a.b,a.focus,k)
      if(a.bend)controls.target.addScaledVector(a.bend,4*k*(1-k))
      camera.fov=T.MathUtils.lerp(a.f,a.fov,k)
      scene.fog.density=T.MathUtils.lerp(a.density,a.fog,k)
      camera.updateProjectionMatrix()
      if(u===1)animation=null
      dirty=true
    }
    if(walk.active)walk.update(t)
    else controls.update()
    if(!dirty){
      if(finish&&t-last>138){
        draw(true,controls.target)
        finish=false
      }
      measuring=0;frames=0;return
    }
    const pos=camera.position
    if(!walk.active)pos.y=Math.max(pos.y,at(pos.x,pos.z)+1.65)
    const dist=controls.getDistance()
    const near=walk.active?.181:lensNear(pos.y,dist)
    if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}
    if(walk.active)scene.fog.density=.00049
    else if(!animation){
      const f=views[current][3]
      const target=Math.hypot(f[0]-f[3],f[1]-f[4],f[2]-f[5])
      scene.fog.density=T.MathUtils.clamp(f[7]*Math.sqrt((target+340)/(dist+340)),.00013,.00057)
    }
    draw(last===0,controls.target,initial*scale)
    finish=last!==0
    if(location.search.includes("benchmark")){
      window.drawCount=(window.drawCount||0)+1
      window.motionSize=[canvas.width,canvas.height].map(n=>Math.round(n*initial*scale))
    }
    place()
    dirty=false;last=t
    if(!measuring)measuring=t
    else if(t-measuring>1050){
      const fps=frames*1000/(t-measuring)
      // Reduce the moving target only. A pause restores the native map
      // resolution and full multisampling, independent of recent frame rate.
      if(fps<58&&scale>.7){scale*=.88;headroom=0}
      else if(fps>59.7&&scale<.99){
        if(++headroom>=4){scale=Math.min(1,scale/.88);headroom=0}
      }else headroom=0
      measuring=t;frames=0
    }
    frames++
  }
  active=true
  const {id,tab,route}=dest||locationView()
  fly(id,true)
  if(route)launch(route)
  loop(performance.now()+20)
  document.body.classList.add('ready')
  $('status').hidden=true
  if(tab!==null)compare.open(tab)
}
start().catch(e=>{
  console.error(e)
  $('status').textContent='三维场景载入失败，请检查网络和 WebGL 2 支持。仍可观看影片或在说明中下载模型。'
  $('tools').hidden=$('guide').hidden=$('destinations').hidden=$('tags').hidden=true
})
