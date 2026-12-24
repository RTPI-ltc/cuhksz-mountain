import {routes} from './walk-routes.js'
import {poster} from './directory.js'
const $=id=>document.getElementById(id)

export function routePanel(visit,icon){
  const panel=$('routeList'),choice=$('routeChoice')
  function populate(){
    for(const from of new Set(routes.map(r=>r.group||r.from))){
      const section=document.createElement('section')
      const title=document.createElement('h3')
      title.textContent=routes.some(r=>r.group===from)?from:'从'+from+'出发'
      const group=document.createElement('div')
      section.append(title,group)
      for(const route of routes.filter(r=>(r.group||r.from)===from)){
        const b=document.createElement('button')
        b.dataset.route=route.key
        const frame=document.createElement('span')
        frame.className='routePhoto'
        frame.append(poster(route.image,true))
        b.append(frame)
        const text=document.createElement('span')
        text.innerHTML='<strong>'+route.title+'</strong><small>'+route.detail+'</small>'
        b.append(text)
        b.onclick=()=>visit(route.view,null,route)
        group.append(b)
      }
      panel.append(section)
    }
  }
  function show(open,info=false){
    if(open&&!panel.querySelector('section'))populate()
    panel.hidden=!open
    choice.hidden=info
    $('panel-heading').textContent=info?'关于模型':open?'步行路线':'全校导览'
    $('browse').hidden=open||info
    choice.innerHTML=open?'<i>'+icon('grid')+'</i>全校导览':'<i>'+icon('stroll')+'</i>步行路线'
    choice.setAttribute('aria-expanded',open)
    if(open)panel.scrollTop=0
  }
  choice.onclick=()=>show(panel.hidden)
  return {show}
}

export function walkingPanel(canvas){
  const trail=$('trail'),button=$('follow'),arrow=$('direction'),progress=$('trailProgress')
  const put=(el,text)=>{if(el.textContent!==text)el.textContent=text}
  let prior=''
  function hide(){
    trail.hidden=true
    prior=''
    document.body.classList.remove('guided')
    for(const el of document.querySelectorAll('#liftPanel .suggested'))el.classList.remove('suggested')
  }
  function update(h){
    if(trail.hidden){
      trail.hidden=false
      document.body.classList.add('guided')
    }
    const metres=Math.round(h.metres)
    put($('trailGoal'),h.name+(metres&&!h.wrong?'　·　余 '+metres+' 米':''))
    put($('trailCue'),h.label)
    button.hidden=h.hold
    put(button,h.arrived?(h.back?'再出发':'返程'):h.following?'暂停':'跟走')
    const mode=h.arrived?'arrived':h.hold?'lift':'move'
    if(mode!==prior){
      arrow.dataset.mode=mode
      prior=mode
    }
    const bearing=mode==='move'?h.bearing:0
    arrow.firstElementChild.style.transform='rotate('+(-bearing).toFixed(3)+'rad)'
    progress.style.transform='scaleX('+Math.max(.01,1-h.metres/h.total).toFixed(4)+')'
    for(const el of document.querySelectorAll('#liftPanel button'))
      el.classList.toggle('suggested',h.waiting&&el.dataset.floor===h.choice)
  }
  function bind(choose,leave){
    for(const [b,fn] of [[button,choose],[$('leaveTrail'),leave]]){
      b.onclick=()=>{fn();canvas.focus({preventScroll:true})}
    }
  }
  return {hide,update,bind}
}
