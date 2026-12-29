import {shareURL} from './assets.js'
import * as T from 'three'
import {cards} from './reference-cards.js'
import {views} from './views.js'
import {lensNear} from './world.js'

const $=id=>document.getElementById(id)
const deg=Math.PI/180
export function readView(href){
  const [key,action,n]=href.replace(/^#/,'').split('/')
  const id=Object.hasOwn(views,key)?key:'home'
  const card=cards.get(id)
  const compare=action==='compare'&&card
  return {id,tab:compare?(card.shots[n]&&/^\d+$/.test(n)?Number(n):card.side):null}
}

// Reuse the actual campus and renderer. Project a square through the centre
// of the viewport, without resizing the moving view or adding another WebGL
// context. At portrait aspect the horizontal FOV is the limiting dimension.
function renderCard({canvas,camera,scene,draw},out,card,shot,id){
  const before=camera.clone(),fog=scene.fog.density
  const p=views[id][3],axis=new T.Vector3()
  const match=shot.photo?.eye||card.eye
  const extent=shot.photo?.aspect??(match?1:1.45)
  const w=Math.min(canvas.width,Math.floor(canvas.height*extent))
  const h=Math.min(canvas.height,Math.round(w/extent))
  const ctx=out.getContext('2d')
  // Some signs were replaced after the panorama. Keep the live scene on
  // the recent edition and borrow the earlier mesh only for this still.
  const sign=shot.periodMesh&&scene.getObjectByName(shot.periodMesh)
  const current=sign?.geometry,hidden=[]
  try{
    if(shot.omitEdition)scene.traverse(obj=>{
      if(obj.visible&&obj.edition===shot.omitEdition){
        hidden.push(obj)
        obj.visible=false
      }
    })
    if(sign?.periodGeometry)sign.geometry=sign.periodGeometry
    camera.up.set(0,1,0)
    if(match){
      const [x,y,z,yaw,pitch=0,roll=0]=match
      camera.position.set(x,y,z)
      camera.quaternion.setFromEuler(new T.Euler(pitch*deg,-yaw*deg,roll*deg,'YXZ'))
      if(!shot.photo&&shot.face<4)camera.rotateY(-shot.face*Math.PI/2)
      else if(!shot.photo)camera.rotateX(shot.face===4?Math.PI/2:-Math.PI/2)
      camera.getWorldDirection(axis).multiplyScalar(5).add(camera.position)
    }else{
      camera.position.fromArray(p)
      axis.fromArray(p,3)
      camera.lookAt(axis)
    }
    const fov=shot.photo?.fov??(match?90:p[6])
    camera.fov=2*Math.atan(Math.tan(.5*deg*fov)*canvas.height/h)/deg
    // The five-metre look vector of a cube camera is only a direction.
    // A nearby door handle or poster can be much closer than the orbit
    // camera's normal near plane. Keep the aerial precision rule intact.
    const near=lensNear(camera.position.y,camera.position.distanceTo(axis))
    camera.near=match&&camera.position.y<129?.109:near
    // Architectural photographs often keep the verticals parallel.
    // A rise of the lens shifts the principal point inside the crop
    // without introducing a false pitch or narrowing the hall.
    if(shot.photo?.rise){
      const W=canvas.width,H=canvas.height
      camera.setViewOffset(W,H,0,-h*shot.photo.rise,W,H)
    }
    camera.updateProjectionMatrix()
    scene.fog.density=p[7]||.0005
    draw(true,axis)
    out.width=w;out.height=h
    ctx.drawImage(canvas,(canvas.width-w)/2,(canvas.height-h)/2,w,h,0,0,w,h)
  }finally{
    if(current)sign.geometry=current
    for(const obj of hidden)obj.visible=true
    camera.copy(before)
    camera.updateMatrixWorld()
    scene.fog.density=fog
  }
}

export function referencePanel(studio,current,refresh){
  const panel=$('comparison'),show=$('reference'),out=$('referenceCanvas')
  const input=$('photoFile'),photo=$('localPhoto'),notice=$('photoNotice')
  const overlay=$('comparisonOverlay'),stage=$('referenceStage')
  const slider=$('division'),clear=$('clearPhoto')
  const text=(id,t)=>{$(id).textContent=t}
  let card,selected,picture=null
  function address(path){
    history.replaceState(null,'',location.pathname+location.search+'#'+path)
  }
  function choose(id){
    card=cards.get(id)
    show.hidden=!card
  }
  function wipe(){
    overlay.hidden=clear.hidden=true
    notice.textContent='仅在本机'
    photo.removeAttribute('src')
    input.value=''
    if(picture)URL.revokeObjectURL(picture)
    picture=null
  }
  function slide(){
    stage.style.setProperty('--edge',slider.value+'%')
  }
  slider.oninput=slide
  clear.onclick=wipe
  $('choosePhoto').onclick=()=>input.click()
  input.onchange=async()=>{
    const file=input.files[0]
    if(!file)return
    wipe()
    if(!['image/jpeg','image/png','image/webp','image/avif'].includes(file.type)){
      notice.textContent='请选择 JPG、PNG、WebP 或 AVIF'
      return
    }
    const url=picture=URL.createObjectURL(file)
    photo.src=url
    try{
      await photo.decode()
      if(picture!==url)return
      overlay.hidden=clear.hidden=false
      slider.value=50;slide()
      notice.textContent='拖动分界线'
    }catch{
      if(picture!==url)return
      wipe()
      notice.textContent='无法读取照片'
    }
  }
  function change(index){
    wipe()
    const id=current(),shot=card.shots[index]
    selected=index
    panel.classList.toggle('square',!!card.eye&&!shot.photo)
    stage.style.aspectRatio=shot.photo?String(shot.photo.aspect):''
    text('referenceKind',shot.photo?'模型 · 实拍机位':card.eye?'模型 · 全景机位':'模型 · '+views[id][0])
    text('referenceCaption',shot.caption)
    $('sourcePhoto').href=shot.url
    const source=shot.sourceName||'校方原图'
    $('sourcePhoto').firstChild.textContent='查看'+source+' '
    $('sourcePhoto').setAttribute('aria-label','在新标签页打开'+source+' · '+shot.label)
    $('referenceTabs').querySelectorAll('button').forEach((btn,j)=>btn.setAttribute('aria-pressed',String(index===j)))
    address(id+'/compare/'+index)
    $('shareComparison').querySelector('span').textContent='复制对照链接'
    renderCard(studio,out,card,shot,id)
  }
  function open(index){
    if(!card)return
    text('cardTitle',card.title)
    text('referenceNotes',card.note)
    $('referenceTabs').replaceChildren(...card.shots.map(({label},i)=>{
      const button=document.createElement('button')
      button.textContent=label
      button.onclick=()=>change(i)
      return button
    }))
    $('referenceMore').replaceChildren(...(card.sources||[]).map(([title,url])=>{
      const link=document.createElement('a')
      link.href=url;link.textContent=title
      link.target='_blank';link.rel='noopener noreferrer'
      return link
    }))
    if(!panel.open)panel.showModal()
    panel.scrollTop=0
    change(index??card.side)
  }
  function close(){
    if(panel.open)panel.close()
  }
  panel.onclose=()=>{
    if(panel.open)return
    wipe()
    if(readView(location.hash).tab!==null)address(current())
    refresh()
  }
  panel.onclick=e=>{if(e.target===panel)close()}
  panel.querySelector('.close').onclick=close
  show.onclick=()=>open()
  $('shareComparison').onclick=async()=>{
    const button=$('shareComparison').querySelector('span'),index=selected
    try{
      await navigator.clipboard.writeText(shareURL())
      if(index===selected)button.textContent='已复制对照链接'
    }catch{button.textContent='请复制地址栏链接'}
  }
  return {choose,open,close}
}
