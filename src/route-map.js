import {museAClasses,museBClasses,museCClasses} from './muse-routes.js'
import {interiorSources} from './interior-tours.js'
import {shareURL} from './assets.js'
import {cards,sportList,newStudentGuide} from './reference-cards.js'
import {mapSection,mapSheets} from './map-sheets.js'
import {cutaway} from './map-cutaway.js'
import {itinerary,routeOf} from './walk-routes.js'

const $=id=>document.getElementById(id)
const words=(id,s)=>$(id).textContent=s

// Only link the facts in each listing. For instance, Minerva's general
// access instructions lead to 1F. Dining is in a separate entry for B1.
const gymList=['https://peu.cuhk.edu.cn/page/103','道扬书院负一楼']
const ling='https://ling.cuhk.edu.cn/page/175'
const business='https://www.cuhk.edu.cn/zh-hans/page/14377'
const dining='https://www.cuhk.edu.cn/zh-hans/page/181'
const minerva='https://minerva.cuhk.edu.cn/page/81'
const gratia=[business,'太清凉茶糖水铺位于']
const starbucks=[business,'星巴克位于下园']
const shanghe=[dining,'尚荷轩位于']
const venue='https://career.cuhk.edu.cn/en/lecture/view/id/1150'
const cide=[venue,'乐天楼三楼CIDE']
const rooms=['https://diligentia.cuhk.edu.cn/page/28','学勤书院功能房分为六大类别']
const harmonia='https://harmonia.cuhk.edu.cn/'
const harmManual='https://harmonia.cuhk.edu.cn/sites/harmonia.prod.dpsite02.cuhk.edu.cn/files/2023-08/%EF%BC%88%E5%B7%B2%E5%8E%8B%E7%BC%A9%EF%BC%89%E7%A5%A5%E6%B3%A2%E4%B9%A6%E9%99%A2%E5%85%A5%E4%BD%8F%E6%89%8B%E5%86%8C-0815_0.pdf'
const roomsC=[harmManual,'#page=15']
const museSite='https://muse.cuhk.edu.cn/page/76'
const gym=[sportList[1],'上园P栋服务中心健身房']
const clinic=['https://www.cuhk.edu.cn/zh-hans/page/486','厚含书院负二层']
const artRoom=['https://minerva.cuhk.edu.cn/page/277','艺术工作室位于C栋']
const duanSite='https://duanfamily.cuhk.edu.cn/page/'
const duanWest=[duanSite+'130','西翼（A栋&B栋）']
const duanRoom=[duanSite+'127','学习空间包含研讨室']
const duanMusic=[duanSite+'127','艺术空间包含音乐室']
const duanSocial=[duanSite+'127','社交空间涵盖桌游娱乐室']
const shawRooms='https://shaw.cuhk.edu.cn/page/36'
const shawDining=[dining,'逸帆风顺餐厅（逸夫书院）位于逸夫书院B座二楼']
const lowerClinic=[clinic[0],'下园社康站']
const familyMart=[business,'全家便利店位于下园张灵斌楼下首层']
const chairs=[business,'三把椅子理发店位于'],uchiyama=[business,'内山书店位于下园张灵斌楼下首层']
const printStudio=[business,'文印店位于下园张灵斌楼下首层']
const souvenir=['https://www.cuhk.edu.cn/zh-hans/page/4989','纪念品商店位于学校下园下沉广场']
const cardsOffice=['https://itso.cuhk.edu.cn/article/339','张灵斌楼与学生中心之间的下首层区域']
const capsule=['https://uac.cuhk.edu.cn/page/349','时空胶囊黑匣子剧场是校园首个专业艺术演出场地']
const liWen=['https://www.cuhk.edu.cn/zh-hans/article/9569','港中大（深圳）礼文堂']
const lakeDining=[dining,'望湖楼位于会议楼Ⅰ一楼']
const loftyDining=[dining,'骊轩港式茶餐厅位于会议楼Ⅰ一楼']
const records={
  ...interiorSources,
  liwenexam:liWen,liwenfold:liWen,liwenrow:liWen,liweneast:liWen,
  liwencircle:liWen,liwenbooth:liWen,liwenrail:liWen,liwenbridge:liWen,
  lakeview:lakeDining,yogurt:lakeDining,wharch:lakeDining,whhouses:lakeDining,wheast:lakeDining,lakeglass:lakeDining,
  dumpling:lakeDining,hongli:lakeDining,shunde:lakeDining,huainan:lakeDining,braised:lakeDining,
  loftybar:loftyDining,lofty:loftyDining,lxwater:loftyDining,loftysuite:['https://shaw.cuhk.edu.cn/event/1500','骊轩茶餐厅包间'],
  capsule,tslift:capsule,tsdiner:capsule,tsreturn:capsule,blackbox:capsule,tscontrol:capsule,tswall:capsule,
  fmway:familyMart,bookside:uchiyama,
  salonseat:chairs,placelounge:chairs,bookring:uchiyama,bookcoffee:uchiyama,bookrow:uchiyama,
  printshop:printStudio,gbcdesk:printStudio,gbcphoto:printStudio,gbcreturn:printStudio,
  focustill:[business,'中兴眼镜位于下园张灵斌楼下首层'],familymart:familyMart,
  giftshelf:souvenir,giftback:souvenir,cardroom:cardsOffice,citic:cardsOffice,cardself:cardsOffice,
  lgdesk:lowerClinic,lghall:lowerClinic,lgdown:lowerClinic,
  fmbento:familyMart,lgstairs:familyMart,lcpatio:lowerClinic,
  shawpool:[shawRooms,'D304'],shawblue:[shawRooms,'D305-306'],shawgroup:[shawRooms,'D305-306'],
  shawtv:[shawRooms,'D307'],shawfit:[shawRooms,'D308'],shawweights:[shawRooms,'D308'],
  shawroom:['https://shaw.cuhk.edu.cn/page/37','本科生宿舍标准为四人一间'],
  shawstage:[shawRooms,'多功能房（F301）'],shawclass:[shawRooms,'活动室（F302）'],
  shawzen:[shawRooms,'冥想室（E301）'],shawspace:[shawRooms,'逸空间（E302）'],shawdoor:[shawRooms,'D304'],
  shawband:[shawRooms,'A101a乐队排练室'],shawkeys:[shawRooms,'A101b钢琴房'],shawmusic:[shawRooms,'A101c音乐室'],
  shawdance:[shawRooms,'A102舞蹈室'],shawgame:[shawRooms,'A103趣味活动室'],shawstudy:[shawRooms,'A201共享空间'],
  shawpatio:['https://shaw.cuhk.edu.cn/page/24','修德臻善'],shawball:[sportList[1],'篮球场'],tucafe:starbucks,
  shawjiao:shawDining,shawhall:shawDining,shawarch:shawDining,
  duanb211:duanWest,duanc101:duanMusic,duanc104:duanMusic,duanc102:duanSocial,duanc103:duanSocial,duanai:duanRoom,
  duana105:duanWest,duana104:duanRoom,duana103:duanRoom,duanadesk:duanWest,dfwest:duanWest,dfeast:[duanSite+'130','东翼（C栋）'],
  minervac105:artRoom,mmartcase:artRoom,mmdesk:clinic,mmgreen:clinic,
  minervac104:['https://minerva.cuhk.edu.cn/page/240','休闲游戏室位于书院北区一层'],
  minervaretreat:['https://minerva.cuhk.edu.cn/page/268','心斋分布于A栋与C栋'],
  pgym:gym,prun:gym,basketball:[sportList[1],'3片位于上园'],
  lawfood:[business,'罗森便利店位于上园服务中心首层'],atm:[newStudentGuide[1].split('#')[0],'#page=28'],
  ...Object.fromEntries([...museAClasses,...museBClasses,...museCClasses].map(({key})=>[key,[museSite,'每栋一层有24小时物业值班前台']])),
  hc203:roomsC,hc206:roomsC,hc208:roomsC,hc209:roomsC,hc212:roomsC,
  hc207:[harmonia+'article/264','拳击室'],
  hc721:[harmonia+'page/38','学生宿舍'],hc803:[harmonia+'page/38','洗衣房'],
  a101:rooms,a106:rooms,a109:rooms,b105:rooms,b203:rooms,b226:rooms,c203:rooms,c206:rooms,c215:rooms,
  hd202:['https://harmonia.cuhk.edu.cn/page/27','自习室'],
  hd206:['https://harmonia.cuhk.edu.cn/page/27','形体室'],
  hd207:['https://harmonia.cuhk.edu.cn/page/27','乐队排练室'],
  hd208:['https://harmonia.cuhk.edu.cn/page/27','钢琴室'],
  hd209:['https://harmonia.cuhk.edu.cn/page/27','钢琴室'],
  hb203:['https://harmonia.cuhk.edu.cn/page/27','美式桌球室'],
  hb204:['https://harmonia.cuhk.edu.cn/page/27','学生活动室'],
  hb205:['https://harmonia.cuhk.edu.cn/page/27','榻榻米室'],
  hb206:['https://harmonia.cuhk.edu.cn/page/27','自习室'],
  hb207:['https://harmonia.cuhk.edu.cn/page/27','乒乓球室'],
  hb208:['https://harmonia.cuhk.edu.cn/page/27','研讨室'],
  hb209:['https://harmonia.cuhk.edu.cn/page/27','学生活动室'],
  ha104:['https://harmonia.cuhk.edu.cn/page/27','自习室'],
  ha105:['https://harmonia.cuhk.edu.cn/page/27','阅览室'],
  ha107:['https://harmonia.cuhk.edu.cn/page/27','研讨室'],
  ha110:['https://harmonia.cuhk.edu.cn/event/1262','祥波书院A110'],
  haroma:['https://harmonia.cuhk.edu.cn/event/1371','活动地点：香波餐厅'],
  harmoniarise:['https://harmonia.cuhk.edu.cn/page/795','书院小广场运动地垫'],
  lingfit:gymList,lingcardio:gymList,
  lingup:[ling,'天井草坪'],lingcycle:[ling,'林意廊'],
  cleaners:[business,'美家洁洗衣位于'],qsalon:[business,'Q发屋位于'],
  workshop:cide,pitchroom:cide,duanwind:[dining,'上园教职员宿舍站'],
  tea:gratia,parceltea:gratia,burger:[dining,'麦当劳位于上园'],pizza:[dining,'与麦当劳共用同一公共空间'],
  muse:[dining,'海月廷（思廷书院餐厅）位于'],first:[dining,'悠然居位于'],second:shanghe,lift:shanghe,
  cup:[business,'一瓯茶位于'],symposium:[business,'会饮咖啡位于'],court:starbucks,deck:starbucks
}
function showRecord(key,index){
  const link=$('mapRecord')
  const record=key==='wind'?[minerva,index===1||index===2?'经厚含书院电梯B3层':'B1下沉广场']:records[key]
  link.hidden=!record
  if(!record){link.removeAttribute('href');return}
  const [url,keyword]=record
  link.href=url+(keyword.startsWith('#')?keyword:'#:~:text='+encodeURIComponent(keyword))
  if(url.endsWith('/page/4908')||url.endsWith('/event/652')){
    const map=url.endsWith('/page/4908')
    link.querySelector('span').textContent=map?'校园地图':'启用公告'
    link.title=map?'在校方地图查看东门和沿线建筑':'大学艺术中心公布的逸夫国际会议中心启用活动'
    return
  }
  if(url==='https://med.cuhk.edu.cn/en/joint-med-symposium/register'){
    link.querySelector('span').textContent='校方会场信息'
    link.title='查看医学院公布的 W201 楼栋和房号'
    return
  }
  if(url.startsWith('https://www.gooood.cn/')){
    link.querySelector('span').textContent='建筑平面图'
    link.title='查看建筑师发布的会议楼平面和剖面'
    return
  }
  if(url.endsWith('/event/20361')){
    link.querySelector('span').textContent='校方活动地点'
    link.title='查看校方公布的会议楼Ⅱ宴会厅活动地点'
    return
  }
  if(url===liWen[0]){
    link.querySelector('span').textContent='学校活动记录'
    link.title='打开学校在礼文堂的活动报道'
    return
  }
  if(record===souvenir||record===cardsOffice){
    link.querySelector('span').textContent=record===souvenir?'大学商店介绍':'校方服务地址'
    link.title=record===souvenir?'查看下沉广场纪念品店介绍':'查看资讯科技服务处公布的校园卡中心地址'
    return
  }
  if(key==='shawroom'){
    link.querySelector('span').textContent='书院住宿环境'
    link.title='查看本科生房型与室内陈设说明'
    return
  }
  if(url===shawRooms){
    link.querySelector('span').textContent='书院功能房'
    link.title='查看逸夫书院的功能房照片和房号'
    return
  }
  if(key==='shawpatio'){
    link.querySelector('span').textContent='逸夫院训'
    link.title='打开书院网站，核对院徽上的文字'
    return
  }
  if(record===gymList){
    link.querySelector('span').textContent='健身房名录'
    link.title='查看大学体育部的楼层说明'
    return
  }
  if(url.startsWith(duanSite)){
    link.querySelector('span').textContent=url.endsWith('/127')?'书院功能房':'楼栋信息'
    link.title=url.endsWith('/127')?'查看永平书院功能空间':'查看永平书院东西翼楼栋'
    return
  }
  if(record===clinic||url.startsWith('https://minerva.cuhk.edu.cn/page/')&&url!==minerva){
    link.querySelector('span').textContent=record===clinic?'校方地址':'书院相册'
    link.title=record===clinic?'打开大学医疗服务页':'打开厚含书院功能房相册'
    return
  }
  if(url===sportList[1]||key==='atm'){
    link.querySelector('span').textContent=key==='atm'?'新生手册':'体育设施'
    link.title=key==='atm'?'打开校方 2023 年新生手册第 28 页':'新标签页打开校方体育设施名录'
    return
  }
  if(url===museSite){
    link.querySelector('span').textContent='书院设施'
    link.title='新标签页打开思廷书院设施介绍'
    return
  }
  if(url.startsWith(harmonia)){
    const label=url===harmManual?'入住手册':url.endsWith('article/264')?'书院公告':
      url.endsWith('page/38')?'宿舍相册':url.endsWith('page/27')?'功能房相册':'书院资料'
    link.querySelector('span').textContent=label
    link.title='新标签页打开祥波书院'+label
    return
  }
  link.querySelector('span').textContent=url===ling?'书院相册':url===rooms[0]?'书院功能房':url===venue?'活动地点':url===minerva?'厚含指南':'校方地址'
  link.title='新标签页打开'+(url===ling?'道扬书院户外空间':url===rooms[0]?'学勤书院功能房介绍':url===venue?'乐天楼活动通知':url===minerva?'厚含书院生活指南':url===business?'校方商业设施名录':'校方餐厅名录')
}

export function routeMap(studio,walk,film,resume){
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
    film.select(spec.key,index,sheet.name,hint.back)
    showRecord(spec.key,index)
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
    const note=spec.interior?spec.note:spec.hallWalk?'考场外围排布、楼梯和看台尺寸按全景估算':spec.wanghu?'餐厅入口与部分档口位置按全景推定':spec.lakeWalk?'楼梯、门厅接续及包间位置推定':spec.capsuleWalk?'门斗进深、坡度与剧场尺寸按全景估算':spec.retailWalk?'门距、店内深处及通道接续按全景推定':spec.sunkenWalk?'门距和展柜位置按全景估算':spec.lowerClinic?(spec.key==='lghall'?'走廊深度与门位推定':spec.key==='fmbento'?'货架间距和取餐台位置推定':'楼梯尺寸与外廊接续推定')
      :spec.key==='shawroom'?'模型展示位置，楼栋和楼层未核实':spec.view==='shawdoor'?'功能房顺序、门位和隔间分配推定':spec.shawWest?'梯段长度、三层连接和门位推定':spec.shawTrip?(spec.key==='shawstudy'?'上段楼梯和共享空间位置推定':'走廊连接和房间顺序推定')
      :spec.view==='shawmeals'?(index<2?'入口与楼梯位置推定':'档口次序与间距推定')
      :spec.key==='lingfit'||spec.key==='lingcardio'?'天井至 B1 前台的接法为推定':spec.view==='lingportal'?'门前至天井的转向为推定':spec.view==='leTian'||spec.key==='portrait'?'楼内动线为推定'
      :['tea','parceltea'].includes(spec.key)&&index===2?'门朝向据现场反馈'
      :['burger','pizza'].includes(spec.key)&&index===2?'方位据现场反馈'
      :spec.duanTrip?(spec.key==='duanb211'?'厨房门位和楼梯为推定':'门距与走廊为推定')
      :spec.minervaTrip?(spec.view==='minervalift'?'B2 走廊与花池位置推定':spec.key==='minervaretreat'?'栋号和房序为推定':'门距及房序为推定')
      :spec.serviceTrip?(spec.key==='basketball'?'台阶数和网门位置为推定':'门位及接续通道为推定')
      :spec.view==='mcfront'?(spec.key==='mcstudy'?'房号未公开，楼层和位置推定':'楼梯和房序为推定')
      :spec.view==='mbfront'?(spec.key==='mbguest'?'楼层和房位为推定':'楼梯和房序为推定')
      :spec.view==='mafront'?'房序及门厅为推定'
      :spec.key==='cleaners'?'门位及中段走法为推定'
      :spec.key==='qsalon'?'室内布局为推定'
      :spec.key==='duanwind'&&index<=2?'穿行路线为推定'
      :spec.key==='wind'&&(index===2||index===3)?'电梯位置为估算'
      :pages[0].paths.length>1&&index===0?'电梯位置为估算':'距离取自模型'
    words('floorCaveat',(index?'这段':'全程')+'约 '+Math.round(sheet.distance)+' 米 · '+note)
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
    words('mapTitle',spec.key==='parceltea'?'太清凉茶':spec.title)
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
    film.close()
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
