const {list,order,chapters,routes,sections}=record
const $=s=>document.getElementById(s)
const plate=$('catalog'),lightbox=$('lightbox')
const base='https://rtpi-ltc.github.io/cuhksz-mountain/'
const pad=n=>String(n).padStart(2,'0')
const create=(tag,text)=>{
  const el=document.createElement(tag)
  if(text)el.textContent=text
  return el
}
const src=id=>'data:image/webp;base64,'+$('pic-'+id).textContent
const link=(target,label,url)=>{
  const el=create('a',label+' ↗')
  el.href=url;el.target='_blank';el.rel='noopener noreferrer'
  target.append(el)
}
const region=$('region'),collection=$('collection'),query=$('query')
const chapterIndex=chapters.map(([area,title,keys],i)=>({
  id:'c'+i,label:area,title,keys,description:area+' · '+keys.length+' 个模型视角。用方向键或滑动大图走访这一组地点。',routes:routes.filter(r=>keys.includes(r.view)).map(r=>r.key)
}))
const records=[...sections,...chapterIndex]
const viewLink=id=>base+'#'+id
let group=null,current='',chosen=-1,messageTimer
const adjust=(strip,el)=>{
  if(!el)return
  const rect=el.getBoundingClientRect(),parent=strip.getBoundingClientRect()
  if(rect.left<parent.left+2||rect.right>parent.right-2)
    strip.scrollLeft+=rect.left-parent.left-(parent.width-rect.width)/2
}
const lazy=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    const img=entry.target
    img.src=src(img.dataset.photo)
    lazy.unobserve(img)
  }
},{rootMargin:'180px 220px'})
const tile=(key,i)=>{
  const el=create('button'),img=create('img'),label=create('span')
  el.type='button';el.className='tile';el.dataset.view=key;el.title=list[key].label
  img.alt='';img.dataset.photo=key
  if(i!=null)label.append(create('i',pad(i+1)))
  label.append(list[key].title)
  el.append(img,label);lazy.observe(img)
  return el
}
function clear(el){
  for(const img of el.querySelectorAll('img'))lazy.unobserve(img)
  el.replaceChildren()
}
function changeGroup(s){
  group=s
  const i=sections.indexOf(group)
  $('sectionNumber').textContent=i<0?'校园图集　 /　 '+group.label:'校园实机图集　 /　 '+pad(i+1)
  $('title').textContent=s.title
  $('description').textContent=s.description
  $('routes').replaceChildren()
  for(const key of group.routes){
    const r=routes.find(route=>route.key===key)
    link($('routes'),group.routes.length===1?'跟走这条路线':r.title,viewLink(r.view)+'/walk/'+key)
  }
  const tabs=$('tabs')
  for(const tab of tabs.children){
    if(tab.dataset.key===group.id)tab.setAttribute('aria-current','true')
    else tab.removeAttribute('aria-current')
  }
  adjust(tabs,tabs.querySelector('[aria-current]'))
  $('caption').textContent=(i<0?'同一地点':'沿途视角')+'　/　'+s.keys.length
  const strip=$('strip')
  clear(strip)
  for(const [j,key] of s.keys.entries())strip.append(tile(key,j))
  strip.scrollLeft=0
}
function show(id,key){
  const next=records.find(g=>g.id===id)||sections[0]
  if(next!==group)changeGroup(next)
  current=group.keys.includes(key)?key:group.keys[0]
  chosen=group.keys.indexOf(current)
  const entry=list[current],ref=entry.reference
  const img=$('mainPhoto')
  const caption=entry.title+' · '+entry.label
  img.src=src(current);img.alt=caption
  $('place').textContent=entry.title
  $('where').textContent=entry.label.replaceAll('　/　',' · ')
  $('where').title=entry.label
  $('count').textContent=pad(chosen+1)+' / '+pad(group.keys.length)
  if(lightbox.open)detail()
  const strip=$('strip'),focus=strip.children[chosen]
  strip.querySelector('[aria-current]')?.removeAttribute('aria-current')
  focus.setAttribute('aria-current','true')
  adjust(strip,focus)
  $('refs').replaceChildren()
  $('message').textContent=''
  if(ref){
    $('observation').textContent='实景参考 · '+ref.name
    $('note').textContent=ref.details||ref.caption
    link($('refs'),'模型对照',viewLink(current)+'/compare/'+ref.side)
    link($('refs'),'校方原图',ref.photo)
    if(ref.source)link($('refs'),ref.source[0],ref.source[1])
  }else{
    $('observation').textContent='所在区域 · '+chapters[entry.chapter][1]
    $('note').textContent=entry.label+'。这一视角为模型渲染，暂未关联特定原图。'
    link($('refs'),'学校全景','https://campusvr.cuhk.edu.cn/')
    link($('refs'),'建模记录','https://github.com/RTPI-ltc/cuhksz-mountain#readme')
  }
  $('open').href=viewLink(current)
  document.title=entry.title+' · 神仙岭下 · 校园实机图集'
  const hash='#'+group.id+'/'+current
  if(location.hash!==hash)history.replaceState(null,'',hash)
}
const move=step=>show(group.id,group.keys[(chosen+step+group.keys.length)%group.keys.length])
const detail=()=>{
  $('detailPhoto').src=$('mainPhoto').src
  $('detailPhoto').alt=$('mainPhoto').alt
  $('detailTitle').textContent=list[current].title+'　'+pad(chosen+1)+' / '+pad(group.keys.length)
}
const zoom=()=>{
  if(lightbox.open){lightbox.close();return}
  detail();lightbox.showModal()
}
$('zoom').onclick=zoom
const layer=$('layers'),menu=$('tourName'),sheets=record.pages
let levelIndex=0
function viewPage(index){
  const pages=sheets.filter(p=>p.key===menu.value)
  levelIndex=(index+pages.length)%pages.length
  const page=pages[levelIndex]
  $('routePhoto').src=src(page.file)
  $('routePhoto').alt=page.title+'分层路线图'
  $('layerCaption').textContent=page.title
  $('layerDirections').textContent=page.caption
  $('layerNote').textContent=page.note
  $('floorTabs').replaceChildren(...pages.map(({name},i)=>{
    const button=create('button',name)
    button.setAttribute('aria-pressed',i===levelIndex)
    button.onclick=()=>viewPage(i)
    return button
  }))
  const links=$('layerOut')
  links.replaceChildren()
  link(links,'三维路线',base+page.hash)
  if(page.ref)link(links,'附近实景',base+page.ref)
}
if(sheets.length){
  $('allFloors').hidden=false
  for(const route of routes){
    if(!sheets.some(p=>p.key===route.key))continue
    menu.add(new Option(route.title,route.key))
  }
  $('allFloors').onclick=()=>{
    menu.value=group.routes[0]||'tea'
    viewPage(0)
    layer.showModal()
    layer.scrollTop=0
  }
  menu.onchange=()=>viewPage(0)
}
for(const dialog of [plate,lightbox,layer]){
  dialog.querySelector('.close').onclick=()=>dialog.close()
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
}
for(const button of document.querySelectorAll('[data-step]'))button.onclick=()=>move(Number(button.dataset.step))
for(const target of [$('detailPhoto'),$('zoom')]){
  let start=null,suppress=0
  target.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
  target.addEventListener('touchend',e=>{
    if(!start)return
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
    start=null
    if(Math.abs(dx)<50||Math.abs(dy)>Math.abs(dx)*.55)return
    suppress=Date.now()+350;move(dx>0?-1:1)
  },{passive:true})
  target.addEventListener('click',e=>{if(Date.now()<suppress)e.stopImmediatePropagation()},true)
}
for(const s of sections){
  const button=create('button',s.label)
  button.dataset.key=s.id;button.onclick=()=>show(s.id)
  $('tabs').append(button)
}
$('strip').onclick=e=>{
  const tile=e.target.closest('[data-view]')
  if(tile)show(group.id,tile.dataset.view)
}
$('copy').onclick=async()=>{
  const text=viewLink(current)
  clearTimeout(messageTimer)
  try{
    await navigator.clipboard.writeText(text)
    $('message').textContent='已复制「'+list[current].title+'」的网址'
  }catch{
    const field=create('input')
    field.readOnly=true;field.value=text;field.setAttribute('aria-label','视角网址')
    $('message').replaceChildren(field);field.select()
  }
  messageTimer=setTimeout(()=>$('message').textContent='',6000)
}
const option=(text,value)=>new Option(text,value)
region.add(option('全校',''))
for(const name of new Set(chapters.map(c=>c[0])))region.add(option(name,name))
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/[\s·—/-]/g,'')
const index=order.map(key=>{
  const v=list[key],c=chapters[v.chapter]
  return [key,c[0],v.chapter,norm([key,v.title,v.label,v.keywords,c[0],c[1],v.reference?.name].join(' '))]
})
function populate(){
  const terms=query.value.trim().split(/\s+/).map(norm).filter(Boolean)
  const results=$('results')
  clear(results)
  for(const [key,area,chapter,text] of index){
    if(region.value&&region.value!==area)continue
    if(collection.value&&collection.value!==String(chapter))continue
    if($('reference').checked&&!list[key].reference)continue
    if(!terms.every(term=>text.includes(term)))continue
    results.append(tile(key))
  }
  results.scrollTop=0
  $('matches').textContent=results.children.length+' 处'
  if(!results.children.length)results.append(create('p','没有找到相关地点。试试「快递柜」「B3」或「学二」。'))
}
region.onchange=()=>{
  collection.replaceChildren(option('全部地点',''))
  chapters.forEach(([area,title],i)=>{
    if(!region.value||region.value===area)collection.add(option(title,String(i)))
  })
  populate()
}
query.placeholder='搜索 '+order.length+' 个视角，如「书院站」或「太清」'
$('reference').onchange=collection.onchange=query.oninput=populate
$('search').onclick=()=>{
  region.value='';$('reference').checked=false;query.value=''
  plate.showModal()
  region.onchange();query.focus()
}
plate.addEventListener('close',()=>{if(!plate.open)clear($('results'))})
$('results').onclick=e=>{
  const key=e.target.closest('[data-view]')?.dataset.view
  if(key){plate.close();show('c'+list[key].chapter,key)}
}
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return
  if(plate.open){
    if(e.target===query&&e.key==='Enter'){
      // Closing the dialog restores focus to the trigger button. Consume
      // Enter here so Chrome won't click that button a second time.
      e.preventDefault()
      $('results').querySelector('button')?.click()
    }
    return
  }
  if(layer.open){
    if(e.code==='KeyM'&&!e.repeat)layer.close()
    else if(e.target!==menu&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      viewPage(levelIndex+(e.key==='ArrowLeft'?-1:1))
    }
    return
  }
  if(e.code==='KeyM'&&!lightbox.open&&!e.repeat&&sheets.length)$('allFloors').click()
  else if(e.key==='ArrowLeft')move(-1)
  else if(e.key==='ArrowRight')move(1)
  else if(e.key==='Home')show(group.id)
  else if(e.key==='End')show(group.id,group.keys.at(-1))
  else if(e.key.toLowerCase()==='f')zoom()
  else if(e.key==='/'&&!lightbox.open)$('search').click()
  else return
  e.preventDefault()
})
const load=()=>show(...location.hash.slice(1).split('/'))
window.addEventListener('hashchange',load)
load()
