import {createView} from './dispatch-view.js'
import {orders} from './courses.js'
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
function select(n){
  current=(n+orders.length)%orders.length
  r=view.courses[current];p=shift(r);view.select(current)
  const m=r.meta,best=read(current)
  document.body.dataset.order=current
  txt($('count'),'0'+(current+1)+' / 03')
  $('dishart').innerHTML='<img width="100%" alt="" src="media/meal'+current+'.svg">'
  for(const k of ['food','to','route','level'])txt($(k),m[k])
  txt($('from'),m.shop);txt($('vicinity'),m.from)
  txt($('distance'),metres(r.stop-r.pick));txt($('deadline'),clock(m.limit));txt($('money'),'¥ '+m.reward.toFixed(2))
  $('record').classList.toggle('best',!!best)
  txt($('record'),best?'最佳成绩　'+'★'.repeat(best.stars)+'　¥ '+best.total.toFixed(2)+'　'+best.time.toFixed(1)+' 秒':'沿路收集金币，每枚多赚 ¥0.20')
  setMode('menu')
  history.replaceState(null,'',location.pathname+location.search+'#order-'+(current+1))
}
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
  $('action').hidden=!p.locked
  $('action').innerHTML='<kbd>E</kbd>'+(p.carry?'确认送达':'取餐装箱')
}
function start(){
  audio();play([440,659,880])
  p=shift(r);delivered=false;lastTip=-1
  setMode('play');actionInfo();hud()
  toast((matchMedia('(pointer:coarse)').matches?'按住加速':'按住 W 加速')+'，前往'+r.meta.shop,2.8)
  $('accept').blur()
}
$('accept').onclick=start
function act(){
  if(mode!=='play'||modal.open||!p.locked)return
  const result=interact(r,p)
  if(result==='picked'){
    play([494,659,988])
    toast('已取餐！左右避让路障，收集金币',2.55)
    actionInfo();hud();$('action').blur()
  }else if(result==='delivered')settle()
}
$('action').onclick=act
function hud(){
  const left=target(r,p)-p.s
  txt($('phase'),p.carry?'送餐':'取餐')
  $('phase').classList.toggle('carry',p.carry)
  txt($('target'),p.carry?r.meta.to:r.meta.shop)
  txt($('kmh'),Math.round(p.speed*3.6))
  txt($('clock').lastElementChild,clock(Math.ceil(p.remaining)))
  $('clock').classList.toggle('late',p.remaining<=10)
  txt($('remain'),metres(left))
  txt($('condition'),p.condition+'%')
  txt($('tips'),'¥'+(p.coins*.2).toFixed(1))
  const from=p.carry?r.pick:r.start
  $('fill').style.width=(100*(p.s-from)/(target(r,p)-from))+'%'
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
<p>电动车会跟随道路过弯，到站自动停车。按 <strong>E</strong> 或点击按钮取餐、送达。找金币加小费，避开橙色路障，高速撞击会洒更多餐。</p>
<p>按时送达得一星，完好度达 75% 加一星。完好度达 94%、剩余时间至少 15% 且捡到 4 枚金币，再加一星。</p>
<p>按 P 或 Esc 暂停。奖金和订单均为游戏设定，成绩只保存在本机。</p>`
function pause(help=false){
  if(mode==='loading'||modal.open||p?.result)return
  const home=mode==='menu'
  openDialog(help?'配送指南':'已暂停',help?instructions:'<p><strong>'+r.meta.food+' · '+r.meta.to+'</strong></p><p>'+r.meta.note+'</p><p>剩余 '+clock(Math.ceil(p.remaining))+'　餐品完好度 '+p.condition+'%</p>',home?'知道了':'继续配送',null,!home)
}
$('pause').onclick=()=>pause()
$('help').onclick=()=>pause(true)
$('retry').onclick=()=>{dismiss();start()}
$('menu').onclick=()=>{dismiss();select(current)}
modal.oncancel=e=>{
  e.preventDefault()
  if(p?.result){dismiss();select(current)}
  else if(!closing)dismiss()
}
function settle(){
  if(delivered)return
  delivered=true
  const z=p.result,best=read(current)
  if(z.ok&&(!best||z.stars>best.stars||z.stars===best.stars&&(z.total>best.total||z.total===best.total&&z.time<best.time)))save(current,z)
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
    const link=new URL('delivery.html#order-'+(current+1),location.href)
    const text='山间速递 · '+r.meta.route+' '+'★'.repeat(z.stars)+'\n我用 '+z.time.toFixed(1)+' 秒把'+r.meta.food+'送到了'+r.meta.to+'，完好度 '+p.condition+'%，共赚 ¥'+z.total.toFixed(2)+'。你能超过我吗？\n'+link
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
  if(e.ctrlKey||e.metaKey||e.altKey||mode==='loading')return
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
  if(document.hidden||modal.open)return
  if(mode==='menu'&&!dirty&&now-last<32)return
  if(!dirty&&now-last<16.1)return
  const dt=last?Math.min(.15,(now-last)*.001):0
  last=now;dirty=false;t+=dt
  if(mode==='play'){
    const steps=Math.ceil(dt*120)
    for(let i=0;i<steps;i++)ride(r,p,keys,dt/steps,notify)
    hud()
  }
  view.render(p,t,dt,mode==='menu')
  if(stats){stats.draws++;stats.s=p.s;stats.speed=p.speed;stats.x=p.x;stats.hits=p.hits;stats.stop=r.stop}
  if(p.result)settle()
  if(mode==='play'&&!modal.open){
    if(!measureStart)measureStart=now
    else if(now-measureStart>1030){
      if(frameCount*1000/(now-measureStart)<54)view.downscale()
      measureStart=now;frameCount=0
    }
    frameCount++
  }
}
async function boot(){
  view=await createView()
  select(Math.max(0,orders.findIndex((_,i)=>location.hash==='#order-'+(i+1))))
  requestAnimationFrame(loop)
}
boot().catch(e=>{
  console.error(e)
  $('loadtext').textContent='游戏载入失败，请检查网络和 WebGL 2 支持，刷新后重试。'
})
