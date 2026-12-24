import {shareURL} from './assets.js'
import {cards} from './reference-cards.js'
import {mapSection,mapSheets} from './map-sheets.js'
import {cutaway} from './map-cutaway.js'
import {itinerary,routeOf} from './walk-routes.js'

const $=id=>document.getElementById(id)
const words=(id,s)=>$(id).textContent=s

export function routeMap(studio,walk,resume){
  const dialog=$('routeMap'),picture=$('mapPicture'),tabs=$('mapPages')
  const live=$('mapLocation'),ref=$('mapSource'),copy=$('copyMap').lastElementChild
  const back=$('resumeWalk').lastElementChild
  let pages,hint,selected,base,now,timer,neighbor
  function reset(){
    clearTimeout(timer)
    copy.textContent='复制本页链接'
  }
  function paint(index){
    reset()
    if(!Number.isInteger(index)||!pages[index])index=0
    selected=index
    const sheet=pages[index]
    const {spec}=walk.plan
    const extra=neighbor&&sheet.level===1?[neighbor]:[]
    const here=cutaway(picture,studio,sheet,extra,hint,walk.position)
    for(const [i,el] of [...tabs.children].entries())el.setAttribute('aria-pressed',i===index)
    const {stages}=walk.plan.branch
    let caption=sheet.caption
    if(hint.back){
      const backTo=spec.from
      const code=stages.length>1?stages[0].code:null
      const where=sheet.level===1?'出发后沿箭头走到电梯，选 '+code+'。':code&&index===0?'乘电梯回到 '+code+'，':''
      caption=sheet.level===1&&!sheet.from.includes('电梯')?'先沿箭头走回'+sheet.from+'，再按原路回电梯。'
        :where+(sheet.level===1?'出电梯后按原路回'+backTo+'。':'沿箭头走回'+sheet.from+'。')
    }
    words('floorSummary',hint.back?sheet.to+' → '+sheet.from:sheet.from+' → '+sheet.to)
    words('floorHint',caption)
    const note=spec.key==='portrait'?'楼内动线为推定':pages[0].paths.length>1?'电梯位置为估算':'距离取自模型'
    words('floorCaveat',(index?'这段':'全程')+'约 '+Math.round(sheet.distance)+' 米　·　'+note)
    picture.setAttribute('aria-label',spec.title+'，'+sheet.name+'，'+$('floorSummary').textContent+'的三维路线图')
    live.disabled=here||hint.flight||!!hint.wrong
    live.lastElementChild.textContent=hint.wrong?'当前在 '+hint.wrong+'，请回电梯选 '+hint.choice
      :hint.flight?hint.label:here?'蓝箭头为你的位置'+(hint.back?' · 返程中':''):'查看我所在的路段'
    const card=cards.get(sheet.source)
    ref.hidden=!card
    if(card){
      ref.href='#'+sheet.source+'/compare/'+card.side
      ref.title='新标签页打开'+card.title
      ref.querySelector('span').textContent=['sycorridor','adminnorth','acwalk','acposter','minervacross','winddoors'].includes(sheet.source)
        ?'附近实景':'实景对照'
    }else ref.removeAttribute('href')
    history.replaceState(null,'',base+'/map/'+index)
  }
  function open(tab){
    if(!walk.plan||dialog.open)return
    walk.suspend()
    const {spec}=walk.plan
    hint=walk.route
    pages=mapSheets(walk.plan)
    now=mapSection(pages,hint)
    base='#'+spec.view+'/walk/'+spec.key
    neighbor=null
    if(spec.key==='burger'||spec.key==='pizza'){
      const next=routeOf(spec.view,spec.key==='burger'?'pizza':'burger')
      const other=itinerary(studio.model,next)
      neighbor={point:other.counter,text:next.title}
    }
    words('mapOrigin',hint.back?'返回'+spec.from+'　/　分层路线图':spec.from+'出发　/　分层路线图')
    words('mapTitle',spec.title)
    back.textContent=hint.following&&!hint.hold?'继续跟走':hint.waiting?'回到电梯':'回到步行'
    tabs.replaceChildren(...pages.map(({name},i)=>{
      const el=document.createElement('button')
      el.textContent=name
      el.onclick=()=>paint(i)
      return el
    }))
    paint(tab??now)
    dialog.showModal()
    dialog.scrollTop=0
  }
  function close(){
    if(!dialog.open)return
    dialog.close()
    if(location.hash.startsWith(base+'/map/'))history.replaceState(null,'',base)
    picture.width=picture.height=1
    reset()
    resume()
  }
  $('copyMap').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(shareURL())
      copy.textContent='链接已复制'
    }catch{copy.textContent='请复制地址栏'}
    timer=setTimeout(reset,2400)
  }
  live.onclick=()=>paint(selected===now?0:now)
  dialog.onkeydown=e=>{
    const step={ArrowLeft:-1,ArrowRight:1}[e.key]
    if(!step||e.ctrlKey||e.metaKey||e.altKey)return
    e.preventDefault()
    const i=(selected+step+pages.length)%pages.length
    paint(i)
    tabs.children[i].focus({preventScroll:true})
  }
  dialog.onclick=e=>{if(e.target===dialog)close()}
  dialog.oncancel=e=>{e.preventDefault();close()}
  dialog.querySelector('.close').onclick=$('resumeWalk').onclick=close
  $('mapTrail').onclick=()=>open()
  return {open,close}
}
