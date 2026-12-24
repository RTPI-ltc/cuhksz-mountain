import {views,nearby,chapters} from './views.js'
import {thumbnails} from './tour-sheets.js'

const revisions=typeof __CAMPUS_THUMBS__==='undefined'?{}:__CAMPUS_THUMBS__
const names={home:'校园全景',gate:'学勤牌坊',sign:'世界路牌',lake:'神仙湖',middle:'中园'}
const short={home:'全景',gate:'学勤牌坊',garden:'喷泉庭院',teachingD:'综合楼',harmoniaterrace:'祥波露台',gatewaylab:'双塔',
  student:'学生中心',minervacart:'咖啡车',eastgate:'东门',wind:'东南西北风',library:'图书馆',gardenroof:'行政楼顶'}
function reveal(p){
  p.style.backgroundImage='url("'+p.dataset.sheet+'")'
}
const previews=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    previews.unobserve(target)
    reveal(target)
  }
},{rootMargin:'320px'})
export function poster(id,lazy=false){
  const {sheet:{cols,rows,file,keys},x,y}=thumbnails.get(id)
  const p=document.createElement('span')
  p.className='poster'
  p.setAttribute('aria-hidden','true')
  p.dataset.sheet='media/tour/'+file+'?n='+keys.length+(revisions[file]?'&v='+revisions[file]:'')
  p.style.backgroundSize=cols*100+'% '+rows*100+'%'
  p.style.backgroundPosition=x*100/Math.max(1,cols-1)+'% '+y*100/Math.max(1,rows-1)+'%'
  if(lazy&&previews)previews.observe(p)
  else reveal(p)
  return p
}
const aliases={
  home:'校园全景 CUHK Shenzhen 香港中文大学深圳',gate:'学勤書院 书院入口',sign:'距离路牌 世界里程牌 伦敦 巴黎 签到 London Paris 通往世界的窗',
  garden:'学勤书院 喷泉',court:'学勤书院 中庭 连桥',tower:'钟楼 启动区',wood:'木栈道 神仙湖',music:'音乐学院',
  pond:'大学图书馆 水院',track:'田径场 操场',shaw:'逸夫书院',student:'学生中心 学一 学二'
}
function simplify(s){
  const map={書:'书',學:'学',樓:'楼',門:'门',樂:'乐',圖:'图',園:'园',館:'馆',軸:'轴',廣:'广',體:'体',飯:'饭',廳:'厅',臺:'台',揚:'扬',風:'风',黃:'黄',鳳:'凤',儀:'仪',儷:'俪',誠:'诚',賢:'贤',連:'连',橋:'桥',鐘:'钟',舊:'旧',師:'师',藝:'艺',實:'实',驗:'验',棟:'栋',場:'场',藥:'药',東:'东',遠:'远',業:'业'}
  return s.toLowerCase().normalize('NFKC').replace(/[\s·/()（）\-]/g,'').replace(/[\u3400-\u9fff]/g,c=>map[c]||c)
}

export function directory(visit,icon){
  const $=id=>document.getElementById(id)
  const entries=[],groups=[],filters=[]
  let area='全部',current='home'
  function button(parent,label,action){
    const b=document.createElement('button')
    b.type='button';b.setAttribute('aria-label',label)
    b.onclick=action;parent.append(b)
    return b
  }
  for(const name of ['全部','下园','上园','中园','山湖']){
    const b=button($('areas'),name,()=>{area=name;filter()})
    b.textContent=name
    filters.push(b)
  }
  for(const [region,group,ids] of chapters){
    const parent=document.createElement('section')
    parent.className='chapter'
    const heading=document.createElement('h3'),list=document.createElement('div')
    heading.textContent=group
    const tag=document.createElement('small')
    tag.textContent=region
    heading.prepend(tag)
    parent.append(heading,list)
    $('directory').append(parent)
    groups.push([parent,list])
    for(const id of ids){
      const [title,caption,symbol,,,terms]=views[id]
      const label=names[id]||title
      const b=button(list,label,()=>visit(id))
      b.append(poster(id,true))
      b.dataset.place=id
      const line=document.createElement('span')
      line.className='place-label'
      line.innerHTML='<i>'+icon(symbol)+'</i>'+label
      b.append(line)
      b.title=caption
      const key=simplify([label,caption,region,group,id,terms,aliases[id]].filter(Boolean).join(' '))
      entries.push({b,region,key})
    }
  }
  function filter(){
    const query=$('query').value.trim()
    const words=query.split(/\s+/).map(simplify).filter(Boolean)
    let count=0
    for(const b of filters)b.setAttribute('aria-pressed',b.textContent===area)
    for(const {b,key,region} of entries){
      b.hidden=(area!=='全部'&&region!==area)||words.some(word=>!key.includes(word))
      if(!b.hidden)count++
      b.setAttribute('aria-current',b.dataset.place===current?'location':'false')
    }
    for(const [parent,list] of groups)parent.hidden=!list.querySelector('button:not([hidden])')
    $('empty').hidden=count>0
    $('matches').textContent=count+' 个视角'
    $('directory').scrollTop=0
  }
  function reset(){
    area='全部';$('query').value=''
    filter()
  }
  $('query').oninput=()=>{
    if($('query').value)area='全部'
    filter()
  }
  $('query').onkeydown=e=>{
    if(e.isComposing)return
    const first=$('directory').querySelector('button:not([hidden])')
    if(e.key==='Enter')first?.click()
    if(e.key==='ArrowDown')first?.focus()
  }
  $('clearFilter').onclick=()=>{reset();$('query').focus()}
  const tray=$('destinations')
  function select(id){
    current=id
    tray.replaceChildren()
    for(const key of nearby(id)){
      const name=names[key]||views[key][0]
      const b=button(tray,name,()=>visit(key))
      b.className='thumb';b.title=name;b.dataset.place=key
      b.setAttribute('aria-pressed',key===id)
      const label=document.createElement('span')
      label.className='thumb-name'
      label.textContent=short[key]||name
      b.append(poster(key),label)
    }
  }
  const start=location.hash.slice(1)
  select(Object.hasOwn(views,start)?start:current)
  return {select,reset}
}
