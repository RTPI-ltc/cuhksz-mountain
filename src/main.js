import * as T from 'three'
import {gatePoint} from './diligentia.js'
import {OrbitControls} from '../vendor/OrbitControls.js'
import {makeModel,studio} from './world.js'
import {views,deck,positionFor} from './views.js'

const $=id=>document.getElementById(id)
const paths={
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
let current='home',dest=null,shown=true,active=false,fly,zoom,orient
const film=$('film'),player=film.querySelector('video'),panel=$('panel')
$('play').onclick=()=>{film.showModal();player.play().catch(()=>{})}
film.oncancel=film.onclose=()=>player.pause()
for(const modal of [film,panel]){
  modal.querySelector('.close').onclick=()=>modal.close()
  modal.onclick=e=>{if(e.target===modal)modal.close()}
}
function showPanel(info){
  panel.querySelector('h2').textContent=info?'关于模型':'地标导览'
  $('directory').hidden=info
  $('about').hidden=!info
  panel.showModal();panel.scrollTop=0
}
$('info').onclick=$('credit').onclick=()=>showPanel(true)
$('guide').onclick=()=>showPanel(false)
$('tags').onclick=()=>{
  shown=!shown;if(shown)refresh();$('pins').hidden=!shown;$('tags').setAttribute('aria-pressed',shown)
}
function visit(id){
  panel.close()
  if(active)fly(id)
  else dest=id
}
function button(parent,cls,html,id){
  const el=document.createElement('button')
  el.className=cls;el.innerHTML=html;el.onclick=()=>visit(id)
  $(parent).appendChild(el)
  return el
}
const thumbnails={},pins=[]
const closeViews=['gate','sign','court','garden']
for(const id of new Set([...deck,...closeViews])){
  const tag=id==='home'?'全景':id==='gate'?'学勤书院':views[id][0]
  thumbnails[id]=button('destinations','thumb','<img alt="" src="media/'+id+'.jpg"><span>'+tag+'</span>',id)
}
for(const [id,[name,,symbol,p,xyz]] of Object.entries(views)){
  button('directory','','<i>'+icon(symbol)+'</i>'+(id==='home'?'校园全景':name),id)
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
  const detail=closeViews.includes(id)
  for(const [key,thumb] of Object.entries(thumbnails)){
    thumb.hidden=detail?key!=='home'&&!closeViews.includes(key):!deck.includes(key)
    thumb.setAttribute('aria-pressed',key===id)
  }
  thumbnails.gate.querySelector('span').textContent=detail?'牌坊':'学勤书院'
  document.body.dataset.view=id
  history.replaceState(null,'',location.pathname+location.search+(id==='home'?'':'#'+id))
}
$('brand').onclick=$('reset').onclick=()=>visit('home')
$('plus').onclick=()=>zoom?.(.72)
$('minus').onclick=()=>zoom?.(1.38)
$('compass').onclick=()=>orient?.(0)
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('full').hidden=true
window.addEventListener('hashchange',()=>{const id=location.hash.slice(1);visit(Object.hasOwn(views,id)?id:'home')})
let refresh=()=>{}
async function start(){
  const canvas=$('scene')
  const {camera,scene,renderer,draw,resize}=studio(canvas)
  const controls=new OrbitControls(camera,canvas)
  controls.enableDamping=true;controls.dampingFactor=.13;controls.maxDistance=3800
  controls.minDistance=1.6;controls.maxPolarAngle=Math.PI*.585;controls.minPolarAngle=.07
  controls.screenSpacePanning=true;controls.rotateSpeed=.56;controls.zoomSpeed=1.12
  const {model,at}=await makeModel(true)
  scene.add(model)
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  let dirty=true,animation=null,last=0,measuring=0,frames=0,scale=1
  refresh=()=>{dirty=true}
  function fit(){
    const ratio=Math.min(devicePixelRatio,Math.sqrt(1670000/(innerWidth*innerHeight)),1.6)*scale
    renderer.setPixelRatio(ratio)
    resize(innerWidth,innerHeight)
    dirty=true
  }
  window.addEventListener('resize',fit)
  fit()
  const vector=new T.Vector3(),point=new T.Vector3()
  function place(){
    const w=innerWidth,h=innerHeight
    const available=[]
    const distance=controls.getDistance()
    const tight=w<820
    const close=distance<50
    const visible=close||!shown ? [] :
      distance>1000?['lake','upper','tower','library','music','ridge','track','lower']:
      ['library','gate','lake','tower','music','research','student','track','shaw','admin','ridge','lower','upper']
    const wanted=new Set()
    for(const key of visible){
      const pin=pins.find(o=>o.id===key)
      if(!pin||pin.id===current)continue
      const c=vector.copy(pin.point).project(camera)
      const x=Math.round((c.x+1)*w*.5),y=Math.round((1-c.y)*h*.5)
      if(c.z<0||c.z>1||x<62||x>w-(tight?91:111)||y<(tight?119:163)||y>h-(tight?275:(x<440?238:145)))continue
      if(available.some(([a,b])=>Math.abs(x-a)<(tight?119:149)&&Math.abs(y-b)<(tight?54:75)))continue
      if(!close&&pin.point.distanceTo(camera.position)>distance*1.7+150)continue
      if(key==='ridge'||key==='upper'||key==='lake'||key==='gate'){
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
    $('compass').firstElementChild.style.transform='rotate('+(-controls.getAzimuthalAngle())+'rad)'
  }
  const v=p=>new T.Vector3(...p)
  const tween=(end,focus,fov,fog,ms=1200,arc=0)=>{
    animation={begin:performance.now(),a:camera.position.clone(),b:controls.target.clone(),f:camera.fov,
      density:scene.fog.density,end,focus,fov,fog,ms:reduced?0:ms,arc}
    dirty=true
  }
  fly=(id,instant=false)=>{
    const p=positionFor(id,camera.aspect)
    const end=v(p.slice(0,3)),focus=v(p.slice(3,6))
    const len=end.distanceTo(camera.position)
    const from=current
    const inside=closeViews.includes(from)&&closeViews.includes(id)
    label(id)
    if(instant){camera.position.copy(end);controls.target.copy(focus);camera.fov=p[6];scene.fog.density=p[7];camera.updateProjectionMatrix();controls.update();dirty=true}
    else {
      tween(end,focus,p[6],p[7],inside?Math.min(1700,650+len*21):len<35?850:1650,inside||len<35?0:Math.min(len*.45,450))
      // Through the gate, then between piers towards the fountain. The straight
      // chord from the forecourt to the C garden would cut through the west wing.
      if(inside&&from!==id&&len<63&&!reduced){
        const outside=k=>k==='gate'||k==='sign'
        const steps=[]
        if(outside(from)!==outside(id))steps.push([1.25,6,2.1],[0,0,2.2],[-1.4,-9,2.25])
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
    const d=controls.target
    const rel=camera.position.clone().sub(d)
    const len=T.MathUtils.clamp(rel.length()*factor,controls.minDistance,controls.maxDistance)
    tween(rel.setLength(len).add(d),d.clone(),camera.fov,scene.fog.density,320)
  }
  orient=yaw=>{
    const d=controls.target,s=new T.Spherical().setFromVector3(camera.position.clone().sub(d))
    s.theta=yaw
    tween(new T.Vector3().setFromSpherical(s).add(d),d.clone(),camera.fov,scene.fog.density,500)
  }
  window.addEventListener('keydown',e=>{
    if(panel.open||film.open)return
    if(e.key==='Home')visit('home')
    if(e.key==='+'||e.key==='=')zoom(.75)
    if(e.key==='-')zoom(1.33)
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')orient(controls.getAzimuthalAngle()+(e.key==='ArrowLeft'?-.29:.29))
  })
  controls.addEventListener('start',()=>{animation=null;dirty=true})
  controls.addEventListener('change',()=>{dirty=true})
  function loop(t){
    requestAnimationFrame(loop)
    if(document.hidden||film.open||t-last<16.1)return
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
    controls.update()
    if(!dirty){measuring=0;frames=0;return}
    const pos=camera.position
    pos.y=Math.max(pos.y,at(pos.x,pos.z)+1.65)
    const dist=controls.getDistance()
    const near=dist<60?.13:dist<200?.5:1.25
    if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}
    if(!animation)scene.fog.density=T.MathUtils.clamp(.5/(dist+370),.00015,.00057)
    draw()
    if(location.search.includes("benchmark"))window.drawCount=(window.drawCount||0)+1
    place()
    dirty=false;last=t
    if(!measuring)measuring=t
    else if(t-measuring>1050){
      const fps=frames*1000/(t-measuring)
      if(fps<52&&scale>.68){scale*=.86;fit()}
      measuring=t;frames=0
    }
    frames++
  }
  active=true
  const hash=location.hash.slice(1)
  fly(dest||(Object.hasOwn(views,hash)?hash:'home'),true)
  loop(performance.now()+20)
  document.body.classList.add('ready')
  $('status').hidden=true
}
start().catch(e=>{
  console.error(e)
  $('status').textContent='三维场景载入失败，请检查网络和 WebGL 2 支持。仍可观看影片或在说明中下载模型。'
  $('tools').hidden=$('guide').hidden=$('destinations').hidden=$('tags').hidden=true
})
