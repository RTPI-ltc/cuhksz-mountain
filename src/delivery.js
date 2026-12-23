import {createView} from './dispatch-view.js'
import {orders,groups,pickupView} from './dining.js'
import {shift,ride,interact,target} from './ride.js'

const $=id=>document.getElementById(id)
const symbols={
 sound:'M3 9h4l5-4v14l-5-4H3ZM16 8q4 4 0 8m3-11q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2.4c-1.1.8-2 1.2-2 2.6m0 3v.2',
 pause:'M8 5v14M16 5v14',map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15',
 order:'M8 5H5v16h14V5h-3M8 3h8v4H8zM9 12h6m-6 4h4',
 left:'m14.5 5-7 7 7 7',right:'m9 5 7 7-7 7',
 arrow:'M3 12h17m-7-7 7 7-7 7',
 coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 8l3 4 3-4m-6 4h6m-6 3h6m-3-3v5',
 flag:'M5 21V4q4-2 7 0t7 0v10q-4 2-7 0t-7 0',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
 bag:'M4 8h16l1 13H3zM9 9V6a3 3 0 0 1 6 0v3M9 14q3 4 6 0',
 shop:'M3 11v10h18V11M2 10l3-7h14l3 7q-2 4-5 0-3 4-5 0-3 4-5 0-3 4-5 0ZM9 21v-6h6v6'
}
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+symbols[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=svg(el.dataset.i))
const txt=(el,s)=>{if(el.textContent!==String(s))el.textContent=s}
const clock=sec=>Math.floor(sec/60).toString().padStart(2,'0')+':'+(sec%60).toString().padStart(2,'0')
const metres=m=>m<1000?Math.ceil(m)+' m':(m/1000).toFixed(2)+' km'
const keys={},touch=new Map(),kb=new Set(),modal=$('modal')
let mode='loading',current=0,view,r,p,t=0,last=0,sound=true,ctx,closing=false
let toastUntil=0,lastTip=-1,dirty=true
let frameCount=0,measureStart=0,delivered=false
const stats=location.search.includes('benchmark')?window.bench={draws:0}:null
function read(id){
  try{return JSON.parse(localStorage.getItem('mountain.ride.'+id))}catch{return null}
}
function save(id,x){try{localStorage.setItem('mountain.ride.'+id,JSON.stringify(x))}catch{}}
function audio(){
  if(!sound||!window.AudioContext)return
  try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
function play(notes,volume=.05,len=.15){
  if(!sound||!ctx)return
  notes.forEach((f,i)=>{
    const osc=ctx.createOscillator(),g=ctx.createGain(),when=ctx.currentTime+i*.092
    osc.frequency.value=f;osc.type=f<170?'triangle':'sine'
    g.gain.setValueAtTime(.001,when);g.gain.exponentialRampToValueAtTime(volume,when+.008)
    g.gain.exponentialRampToValueAtTime(.0001,when+len)
    osc.connect(g).connect(ctx.destination);osc.start(when);osc.stop(when+len+.02)
  })
}
function mute(v){
  sound=v
  $('sound').innerHTML='<i>'+svg(v?'sound':'mute')+'</i>'
  $('sound').setAttribute('aria-pressed',v)
}
mute(read('sound')!==false)
$('sound').onclick=()=>{mute(!sound);save('sound',sound);audio();play([540,760])}
function resetKeys(){
  touch.clear();kb.clear()
  for(const k of ['gas','brake','left','right'])keys[k]=false
  document.querySelectorAll('.held').forEach(b=>b.classList.remove('held'))
}
function setMode(next){
  mode=next;document.body.dataset.state=mode
  $('loading').hidden=next!=='loading';$('board').hidden=next!=='menu'
  $('hud').hidden=$('pause').hidden=next!=='play'
  measureStart=frameCount=0;dirty=true;last=0;resetKeys()
}
const chooser=$('chooser'),search=$('search')
let room=null,choosingShops=true,filter='',drag=null
const keyOf=m=>'campus-v4.'+m.index+'.'+m.id
const urlFor=(n,id)=>'#order-'+(n+1)+(id===orders[n].dest?'':'-'+id)
function select(n,id){
  current=(n+orders.length)%orders.length
  room=null;setInside(false)
  r=view.select(current,id);p=shift(r)
  const m=r.meta,best=read(keyOf(m))
  document.body.dataset.level=m.level
  txt($('count'),String(current+1).padStart(2,'0')+' / '+orders.length)
  $('dishart').innerHTML='<img width="100%" alt="" src="media/meal'+m.art+'.svg">'
  for(const k of ['food','to','route','level'])txt($(k),m[k])
  $('exit').href='./#'+(pickupView(current)??'home')
  txt($('from'),m.shop)
  const pathHint={student:m.floor==='2F'?'广场左侧楼梯或电梯':'黄墙玻璃门',wind:'厚含 B3 乘梯至 B1',diligentia:'B 栋右侧乘梯',dc:'来恩 · 快递柜侧',
    conference:'礼文堂西侧下楼',shaw:'B 座外楼梯',muse:'中庭一侧',harmonia:'广场沿 B 座前行',
    teaching:'玻璃门内下楼',music:'面向主路入口',td:m.floor==='1F'?'从服务庭院上楼':'服务庭院'}[m.site]
  txt($('vicinity'),m.region+' · '+m.from+(pathHint?' · '+pathHint:''))
  txt($('spot'),m.spot+' · 取餐柜')
  txt($('distance'),metres(r.stop-r.pick));txt($('deadline'),clock(m.limit));txt($('money'),'¥ '+m.reward.toFixed(2))
  $('record').classList.toggle('best',!!best)
  txt($('record'),best?'最佳　'+'★'.repeat(best.stars)+'　¥ '+best.total.toFixed(2)+'　'+best.time.toFixed(1)+' 秒':orders.length+' 个取餐选择　·　'+view.options(current).length+' 个可送地点')
  setMode('menu')
  history.replaceState(null,'',location.pathname+location.search+urlFor(current,m.id))
}
function populate(){
  const list=$('results')
  const term=search.value.trim().toLowerCase().replace(/\s/g,'')
  const entries=choosingShops?orders:view.options(current)
  const labels=choosingShops?groups:['下园','中园','上园']
  list.replaceChildren()
  for(const label of labels){
    if(filter&&label!==filter)continue
    const rows=entries.filter(m=>(choosingShops?groups[m.category]:m.region)===label&&
      (choosingShops?[m.shop,m.food,m.alias,m.region,m.from]:[m.to,m.spot,m.region]).join('').toLowerCase().replace(/\s/g,'').includes(term))
    if(!rows.length)continue
    const section=document.createElement('h3')
    section.textContent=label+' · '+rows.length;list.append(section)
    for(const m of rows){
      const b=document.createElement('button')
      const on=choosingShops?m.index===current:m.id===r.meta.id
      const icon=choosingShops?'<img alt="" src="media/meal'+m.art+'.svg">':svg('flag')
      const title=choosingShops?m.shop:m.to
      const note=choosingShops?m.from+' · '+m.food:m.region+' · '+m.spot
      b.classList.toggle('selected',on)
      b.innerHTML='<i>'+icon+'</i><span><b>'+title+'</b><small>'+note+'</small></span>'+(on?'<em>已选</em>':svg('right'))
      b.onclick=()=>{chooser.close();choosingShops?select(m.index):select(current,m.id)}
      list.append(b)
    }
  }
  if(!list.children.length)list.textContent='没有匹配地点，试试楼名或书院名。'
  list.scrollTop=0
}
function choose(shops){
  choosingShops=shops;filter='';search.value=''
  const count=shops?orders.length:view.options(current).length
  txt($('chooseTitle'),(shops?'选择取餐店铺':'选择送达地点')+' · '+count)
  search.placeholder=shops?'搜学一、东南西北风或菜名':'搜书院、楼名或场馆'
  const tabs=$('filters')
  tabs.replaceChildren()
  for(const group of ['全部',...(shops?groups:['下园','中园','上园'])]){
    const b=document.createElement('button')
    b.textContent=group;b.classList.toggle('active',group==='全部')
    b.onclick=()=>{
      filter=group==='全部'?'':group
      for(const t of tabs.children)t.classList.toggle('active',t===b)
      populate()
    }
    tabs.append(b)
  }
  populate();chooser.showModal()
}
$('shops').onclick=()=>choose(true)
$('places').onclick=()=>choose(false)
search.oninput=populate
$('cancel').onclick=()=>chooser.close()
chooser.onclose=()=>{dirty=true;last=0}
function setInside(isIn){
  document.body.classList.toggle('inside',isIn)
  $('visit').hidden=mode!=='visit'||!isIn
  $('receipt').hidden=$('guide').hidden=!isIn
  $('via').hidden=true
  $('action').hidden=true
  document.querySelector('[data-key="gas"]').textContent=isIn?'前进':'加速'
  document.querySelector('[data-key="brake"]').textContent=isIn?'后退':'刹车'
  drag=null
  if(isIn){
    txt($('receipt'),r.meta.from+'　取餐码 '+r.meta.code)
    txt($('roomTitle'),r.meta.shop)
    const touch=matchMedia('(pointer: coarse)').matches
    const help=room.native?(touch?'长按前进沿路走，点路标对准':'按住 W 沿路走 · 拖动环顾 · Q 对准路线'):
      touch?'拖动环顾，按键移动':'WASD 步行，拖动环顾，Q 转向路标'
    txt($('roomFloor'),r.meta.from+' · '+help)
  }
}
$('preview').onclick=()=>{
  setMode('visit')
  room=view.enter(true)
  setInside(true);actionInfo()
  $('hud').hidden=false
  history.replaceState(null,'',location.pathname+location.search+urlFor(current,r.meta.id)+'/inside')
}
$('back').onclick=()=>select(current,r.meta.id)
const canvas=$('world')
canvas.onpointerdown=e=>{
  if(!room)return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
}
canvas.onpointermove=e=>{
  if(!room||!drag||drag.id!==e.pointerId)return
  room.look(e.clientX-drag.x,e.clientY-drag.y)
  drag.x=e.clientX;drag.y=e.clientY
}
canvas.onlostpointercapture=()=>{drag=null}
$('prev').onclick=()=>select(current-1)
$('next').onclick=()=>select(current+1)
function toast(message,duration=1.6,cls=''){
  txt($('toast'),message);$('toast').className='show '+cls;toastUntil=t+duration
}
function notify(kind,damage){
  if(kind==='tip'){
    play([825+110*(p.coins%3)],.036)
    if(t>lastTip+.9){toast('小费 +¥0.20',.78,'tip');lastTip=t}
  }
  if(kind==='hit'){play([114,73],.19,.21);toast('碰到路障　完好度 −'+damage+'%',1.2,'bad')}
  if(kind==='stop'){play([554,740]);$('toast').className='';actionInfo()}
}
function actionInfo(){
  let label=''
  if(!room&&p.locked)label=p.carry?'确认送达':'下车 · 步行取餐'
  else if(room&&room.transition===1&&!room.returning){
    const next=room.status.next??(room.person.level===0?(room.plan.step>0?'2F':'B1'):'1F')
    if(mode==='visit'&&room.status.command==='collect')label=''
    else label=({lift:'乘电梯去 '+next,call:'呼叫电梯',collect:'取餐 · '+r.meta.code,mount:'装箱上车'})[room.status.command]
  }
  $('action').hidden=!label
  if(label)$('action').innerHTML='<kbd>E</kbd>'+label
}
function compass(){
  const {status:z,person:v}=room
  $('via').hidden=!z.via||room.transition<1
  if(z.via)txt($('via').lastElementChild,z.via)
  txt($('floor'),z.floor)
  const reached=z.command==='collect'||z.command==='mount'||(mode==='visit'&&v.level===room.plan.target&&Math.hypot(v.x-room.pickup[0],v.q-room.pickup[1])<1.68)
  txt($('waypoint'),reached?(v.packed?'已到停车位':'已到取餐口'):z.label+(z.command?'':' · '+metres(z.remaining)))
  const angle=Math.atan2(z.x-v.x,z.q-v.q)+v.yaw-Math.PI/2
  $('bearing').style.transform='rotate('+angle+'rad)'
}
$('via').onclick=()=>{
  $('via').blur()
  if(!room||room.returning||room.transition!==1||!room.changeRoute?.())return
  room.status=room.walk({},0)
  compass();actionInfo()
}
$('guide').onclick=()=>{if(room&&!room.returning)room.faceGoal();$('guide').blur()}
function start(){
  audio();play([440,659,880])
  view.leave();room=null;setInside(false)
  p=shift(r);delivered=false;lastTip=-1
  setMode('play');actionInfo();hud()
  toast((matchMedia('(pointer:coarse)').matches?'按住加速':'按住 W 加速')+'，前往'+r.meta.shop,2.8)
  $('accept').blur()
}
$('accept').onclick=start
function act(){
  if(modal.open||(!p.locked&&mode!=='visit')||p.result)return
  if(room){
    if(room.transition<1||room.returning)return
    const cmd=room.action()
    if(cmd==='lift'||cmd==='call'){
      if(room.operate()){play([640]);resetKeys();room.status=room.walk({},0);actionInfo()}
      return
    }
    if(mode==='visit')return
    if(cmd==='mount'){
      room.returning={time:0,...room.person}
      resetKeys();actionInfo();return
    }
    if(cmd!=='collect')return
  }
  const result=interact(r,p)
  resetKeys();$('action').blur()
  if(result==='dismounted'){
    room=view.enter();setInside(true)
    play([392,523]);actionInfo();hud()
    toast(room.native?(matchMedia('(pointer:coarse)').matches?'长按前进沿路走，点路标重新对准':'按住 W 沿路线走 · 拖动环顾 · Q 重新对准'):
      matchMedia('(pointer:coarse)').matches?'按键步行，点下方路标转向':'WASD 步行 · 拖动环顾 · Q 转向路标',3)
  }else if(result==='collected'){
    room.person.packed=true;room.faceGoal()
    room.status=room.walk({},0)
    play([494,659,988]);toast('已取餐，步行回到电动车旁',2.5)
    actionInfo();hud()
  }else if(result==='delivered')settle()
}
function onFoot(dt){
  if(room.returning){
    const a=room.returning,v=room.person
    a.time+=dt
    const k=Math.min(1,a.time/.32)
    if(room.native)room.board(a,k)
    else{
      v.x=a.x*(1-k);v.q=a.q+(-3.05-a.q)*k;v.y=-.094
      v.heading=a.heading+(r.meta.side*Math.PI/2-a.heading)*k
      v.moving=k<1;v.steps=a.steps+k*Math.hypot(a.x,a.q+3.05)
    }
    room.transition=1-Math.max(0,a.time-.32)/.74
    if(room.transition<=0){
      p.atBike=true
      if(interact(r,p)==='mounted'){
        view.leave();room=null;setInside(false);resetKeys();play([523,784])
        toast('餐品已装箱，出发送餐',2);actionInfo()
      }
    }
    return
  }
  const before=room.status.command,ready=room.transition===1
  room.transition=Math.min(1,room.transition+dt/.76)
  room.status=room.walk(ready?keys:{},dt)
  const cmd=room.status.command
  p.near=cmd==='collect'
  if(cmd!==before||(!ready&&room.transition===1)){
    if(p.near&&mode!=='visit'){play([659,880]);toast('请核对取餐码 '+r.meta.code,1.6)}
    if(before==='riding')play([783,523])
    actionInfo()
  }
  compass()
}
$('action').onclick=act
function hud(){
  const left=p.indoors?room.status?.metres??room.status?.remaining??9:target(r,p)-p.s
  txt($('phase'),p.carry?'送餐':p.packed?'返车':p.indoors?'步行':'取餐')
  $('phase').classList.toggle('carry',p.carry)
  txt($('target'),p.carry?r.meta.to:r.meta.shop)
  txt($('kmh'),Math.round(p.speed*3.6))
  txt($('clock').lastElementChild,clock(Math.ceil(p.remaining)))
  $('clock').classList.toggle('late',p.remaining<=10)
  txt($('remain'),metres(left))
  txt($('condition'),p.condition+'%')
  txt($('tips'),'¥'+(p.coins*.2).toFixed(1))
  const from=p.carry?r.pick:r.start
  $('fill').style.width=(100*(p.indoors?(p.packed?1-room.status.progress:room.status.progress):(p.s-from)/(target(r,p)-from)))+'%'
  if(t>toastUntil)$('toast').className=''
}
function dismiss(){
  closing=true;modal.close();closing=false
  last=0;dirty=true;resetKeys()
}
function openDialog(title,content,cta,onGo,more){
  resetKeys()
  txt($('title'),title);$('body').innerHTML=content
  txt($('continue'),cta)
  $('options').hidden=!more
  $('copy').hidden=true
  $('continue').onclick=()=>{dismiss();onGo?.()}
  modal.showModal()
  measureStart=frameCount=0
}
const instructions=`<p><strong>按住 W 或 ↑ 加速</strong>，A / D 或左右键控制横向位置，S、↓ 或空格刹车。手机可同时按住方向和加速。</p>
<p>电动车会跟随道路过弯，到站自动停车。按 <strong>E</strong> 下车，WASD 步行，拖动环顾。按 Q 或点路标转向。学一在一楼，去学二要走左侧楼梯上楼右转，按 F 或点「改乘电梯」可换路线，走进电梯按 E 乘梯。去学勤 B 栋右侧乘电梯到下首层，或从书院站走进厚含 B3，乘梯到 B1 后沿广场走到东南西北风。按住 W 沿路线走，拖动转向可自由步行，Q 恢复引导。到指定档口按 E 取餐，走回电动车旁按 E 装箱上车。到终点按 E 送达。找金币加小费，避开橙色路障，高速撞击会洒更多餐。</p>
<p>按时送达得一星，完好度达 75% 加一星。完好度达 94%、剩余时间至少 15% 且捡到 4 枚金币，再加一星。</p>
<p>按 P 或 Esc 暂停。取餐楼层参考校方资料，门厅、室内布局和订单均为模拟，成绩只保存在本机。</p>`
function pause(help=false){
  if(mode==='loading'||mode==='visit'||modal.open||p?.result)return
  const home=mode==='menu'
  openDialog(help?'配送指南':'已暂停',help?instructions:'<p><strong>'+r.meta.food+' · '+r.meta.to+'</strong></p><p>'+r.meta.note+'</p><p>剩余 '+clock(Math.ceil(p.remaining))+'　餐品完好度 '+p.condition+'%</p>',home?'知道了':'继续配送',null,!home)
}
$('pause').onclick=()=>pause()
$('help').onclick=()=>pause(true)
$('retry').onclick=()=>{dismiss();start()}
$('menu').onclick=()=>{dismiss();select(current,r.meta.id)}
modal.oncancel=e=>{
  e.preventDefault()
  if(p?.result){dismiss();select(current,r.meta.id)}
  else if(!closing)dismiss()
}
function settle(){
  if(delivered)return
  delivered=true
  const z=p.result,best=read(keyOf(r.meta))
  if(z.ok&&(!best||z.stars>best.stars||z.stars===best.stars&&(z.total>best.total||z.total===best.total&&z.time<best.time)))save(keyOf(r.meta),z)
  play(z.ok?[523,659,784,1047]:[330,247,165],.07,.34)
  const title=z.ok?'准时送达！':z.reason==='spill'?'餐品已洒完':'订单超时'
  const line=(k,v)=>'<div class="line"><span>'+k+'</span><b>'+v+'</b></div>'
  const food=z.ok?'<div class="stars">'+'★'.repeat(z.stars)+'☆'.repeat(3-z.stars)+'</div>':''
  const details=food+'<p>'+r.meta.food+'　→　'+r.meta.to+'</p>'+
    line('用时 / 配送时限',z.time.toFixed(1)+' 秒 / '+r.meta.limit+' 秒')+
    line('餐品完好度',p.condition+'%')+line('收集金币',p.coins+' 枚')+
    line('配送费 + 小费','¥ '+z.reward.toFixed(2)+' + '+z.bonus.toFixed(2))+
    '<div class="tear"></div>'+line('本单收入','¥ '+z.total.toFixed(2))
  openDialog(title,details,z.ok?'查看下一单':'再试一次',z.ok?()=>select(current+1):start,true)
  $('retry').hidden=!z.ok
  if(z.ok&&navigator.clipboard){
    const share=$('copy')
    share.hidden=false
    txt(share,'复制成绩，挑战同一单')
    const link=new URL('delivery.html'+urlFor(current,r.meta.id),location.href)
    const text='山间速递 · '+r.meta.route+' '+'★'.repeat(z.stars)+'\n我用 '+z.time.toFixed(1)+' 秒把'+r.meta.shop+'的'+r.meta.food+'送到了'+r.meta.to+'，完好度 '+p.condition+'%，共赚 ¥'+z.total.toFixed(2)+'。你能超过我吗？\n'+link
    share.onclick=async()=>{
      try{await navigator.clipboard.writeText(text);txt(share,'成绩和挑战链接已复制')}
      catch{txt(share,'浏览器未允许复制，可分享地址栏链接')}
    }
  }
}
modal.addEventListener('close',()=>{$('retry').hidden=false})
const binds={KeyW:'gas',ArrowUp:'gas',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyS:'brake',ArrowDown:'brake',Space:'brake'}
function controls(){
  const pressed=[...touch.values(),...[...kb].map(k=>binds[k])]
  for(const k of ['left','right','gas','brake'])keys[k]=pressed.includes(k)
  document.querySelectorAll('[data-key]').forEach(b=>b.classList.toggle('held',keys[b.dataset.key]))
}
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||mode==='loading'||chooser.open)return
  if(mode==='visit'&&e.code==='Escape'){$('back').click();return}
  if(modal.open){
    if(e.code==='KeyP'&&!e.repeat&&!p?.result)dismiss()
    return
  }
  if(mode==='menu'){
    if(e.code==='ArrowLeft')select(current-1)
    if(e.code==='ArrowRight')select(current+1)
    if(e.code==='Enter'&&e.target===document.body&&!e.repeat)start()
    return
  }
  if(binds[e.code]){e.preventDefault();kb.add(e.code);controls()}
  if(e.repeat)return
  if(e.code==='KeyE')act()
  if(e.code==='KeyF'&&room&&!$('via').hidden)$('via').click()
  if(e.code==='KeyQ'&&room)$('guide').click()
  if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();pause()}
})
addEventListener('keyup',e=>{if(kb.delete(e.code))controls()})
document.querySelectorAll('[data-key]').forEach(b=>{
  b.onpointerdown=e=>{
    e.preventDefault();b.setPointerCapture(e.pointerId)
    touch.set(e.pointerId,b.dataset.key);controls()
  }
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=e=>{touch.delete(e.pointerId);controls()}
  b.oncontextmenu=e=>e.preventDefault()
})
const blur=()=>{resetKeys();if(mode==='play'&&!modal.open)pause()}
addEventListener('blur',blur)
document.addEventListener('visibilitychange',()=>{if(document.hidden)blur()})
addEventListener('resize',()=>{view?.fit();dirty=true})
function loop(now){
  requestAnimationFrame(loop)
  if(document.hidden||modal.open||chooser.open)return
  if(mode==='menu'&&!dirty&&now-last<32)return
  if(!dirty&&now-last<16.1)return
  const dt=last?Math.min(.15,(now-last)*.001):0
  last=now;dirty=false;t+=dt
  if(room)onFoot(dt)
  if(mode==='play'){
    const steps=Math.ceil(dt*120)
    for(let i=0;i<steps;i++)ride(r,p,keys,dt/steps,notify)
    hud()
  }
  // Resizing clears the frame buffer. Adjust resolution just before the
  // next frame so that the canvas never flashes the page background.
  if((mode==='play'||mode==='visit')&&!modal.open){
    if(!measureStart)measureStart=now
    else if(now-measureStart>1030){
      if(frameCount*1000/(now-measureStart)<54)view.downscale()
      measureStart=now;frameCount=0
    }
    frameCount++
  }
  view.render(p,t,dt,mode==='menu')
  if(stats){stats.draws++;stats.s=p.s;stats.speed=p.speed;stats.x=p.x;stats.hits=p.hits;stats.stop=r.stop;stats.locked=p.locked;stats.indoor=p.indoors;stats.near=p.near;stats.level=r.meta.level
    Object.assign(stats,{px:room?.person.x,q:room?.person.q,y:room?.person.y,yaw:room?.person.yaw,
      floor:room?.person.level,command:room?.status.command,hint:room?.status.label,stairs:room?.status.stairs,
      native:!!room?.native,waypoint:room?.status.index,deck:room?.status.floor,guided:room?.guided,
      packed:p.packed,carry:p.carry,transition:room?.transition,
      nextCoin:p.carry?r.events.find(e=>e.type==='tip'&&!e.gone&&e.s>p.s-1)?.x:null,result:p.result?.reason})
  }
  if(p.result)settle()
}
async function boot(){
  view=await createView()
  function fromHash(){
    const hash=location.hash.replace(/\/inside$/,'')
    const match=hash.match(/^#order-(\d+)(?:-([a-zA-Z]+))?$/)
    const n=Number(match?.[1])-1
    const preview=location.hash.endsWith('/inside')
    select(orders[n]?n:0,match?.[2])
    if(preview&&match)$('preview').click()
  }
  fromHash()
  addEventListener('hashchange',()=>{if(['menu','visit'].includes(mode)&&!modal.open&&!chooser.open)fromHash()})
  requestAnimationFrame(loop)
}
boot().catch(e=>{
  console.error(e)
  $('loadtext').textContent='游戏载入失败，请检查网络和 WebGL 2 支持，刷新后重试。'
})
