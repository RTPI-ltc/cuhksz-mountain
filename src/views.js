import {places,chapters,order} from './places.js'
import {gatePoint} from './diligentia.js'
import {postUV} from './sign.js'
const street=(u,v,y,fov=47)=>[...gatePoint(u,v,y),...gatePoint(...postUV,2.13),fov,.00054]

export {chapters,order}
export const views={
 ...places,
 home:['神仙岭下','深圳 · 龙岗　/　3D 校园漫游','mountain',[1174.854,309,-218.671,548.668,59,24.566,43,0.00024]],
 pond:['图书馆水院','下园　/　图书馆临水步道','lake',[611.547,61.18,-78.963,572.297,64.37,-99.489,65,0.0005]],
 wood:['神仙湖畔','神仙湖　/　木栈道与湖心亭','lake',[-711,67.01,254.76,-742,68,261.28,54,0.0005]],
 musicpond:['水景广场','音乐学院　/　核心剧场与线谱水景','music',[-150.891,58.363,494.685,-169.637,57.462,483.359,62,0.0005]],
 lower:['下园','LOWER CAMPUS','building',[973.497,254,-301.931,572.341,62,-5.227,45,0.00026],[436,84,155]],
 lake:['神仙湖','FAIRY LAKE','lake',[-1120,234,658,-737,55,326,43,.00042],[-806,65,365]],
 upper:['上园','UPPER CAMPUS','building',[-181,325,245,-524,69,-214,42,.00043],[-526,110,-203]],
 gate:['学勤牌坊','学勤书院　/　DILIGENTIA COLLEGE','gate',[...gatePoint(-3.172,15.34,2.097),...gatePoint(-1.046,-4.714,3.748),38,.00054],gatePoint(-.143,-4.708,8.495)],
 sign:['世界路牌','学勤书院　/　通往世界的窗','post',street(-12.179,16.265,2.139,51),gatePoint(...postUV,4.36)],
 court:['学勤中庭','学勤书院　/　主院与连桥','building',[-467.52566,84.035,-188.15676,-438.97018,87.841,-184.8358,71,0.0005]],
 garden:['喷泉庭院','学勤书院　/　C 座花园','lake',[-464.5567,84.121,-222.1343,-484.2902,86.37,-235.328,71,0.0005]],
 ridge:['神仙岭','SHENXIAN RIDGE','mountain',[-175,570,725,-915,86,-386,44,.00031],[-1076,181,-324]],
 library:['大学图书馆','UNIVERSITY LIBRARY','book',[654.878,109,-103.107,546.49,70,-45.436,50,0.0005],[534,89,-86]],
 music:['音乐学院','SCHOOL OF MUSIC','music',[-80,193,828,-231,67,532,39,.00045],[-220,97,562]],
 tower:['钟楼','BELL TOWER','tower',[388.371,97,205.864,293.5,73,287.5,41,0.0005],[293,103,288]],
 track:['田径场','TRACK AND FIELD','track',[399,199,711,201,56,443,41,.00051],[177,60,478]],
 student:['学生中心','STUDENT CENTRE','building',[588,124,82,445,69,-4,38,.00056],[449,84,-3]],
 shaw:['逸夫书院','SHAW COLLEGE','building',[544.223,182,102.06,359.886,71,111.267,53,0.0005],[373,101,105]],
 research:['科研区','RESEARCH COMPLEX','building',[341,158,479,145,80,301,38,.00048],[146,129,306]],
 admin:['行政楼','ADMINISTRATION BUILDING','building',[739.001,105,-198.251,665.23,75,-176.713,62,0.0005],[668,81,-180]],
 mountain:['山体全貌','SHENXIAN RIDGE　/　地形俯瞰','mountain',[1127,2330,1050,-353,42,-152,51,.00017]]
}
const decks={
 minervaroad:['minervaroad','minervalift','minervab1','courtyard','wind'],
 minervalift:['minervaroad','minervalift','minervab1','wind','minervahall'],
 minervab1:['minervalift','minervab1','courtyard','wind','minervahall'],
 courtyard:['minervab1','courtyard','wind','northstair','northsteps'],
 northstair:['northsteps','northstair','courtyard','wind','minervab1'],
 wind:['minervab1','courtyard','wind','winddoors','nanyang'],
 winddoors:['wind','winddoors','windaisle','windphoto','windglaze'],
 windhall:['nanyang','windhall','windaisle','windseats','winddoors'],
 nanyang:['windnoodle','nanyang','windwok','windbraise','windsnack'],
 windnoodle:['windsnack','windsink','windnoodle','windcart','nanyang'],
 windwok:['nanyang','windkitchen','windwok','windbraise','windaisle'],
 windbraise:['windhall','windwok','windbraise','windaisle','windglaze'],
 windsnack:['windsnack','windsink','windnoodle','nanyang','windseats'],
 windcounter:['windnoodle','windcart','windcounter','nanyang','windkitchen'],
 windkitchen:['nanyang','windcounter','windkitchen','windwok','windbraise'],
 windsink:['windsnack','windsink','windnoodle','windcart','nanyang'],
 windcart:['windsink','windnoodle','windcart','windcounter','nanyang'],
 windaisle:['winddoors','windaisle','windbraise','windwok','nanyang'],
 windphoto:['nanyang','windphoto','windbooth','windreturn','windprivate'],
 windseats:['nanyang','windseats','windway','windbooth','windphoto'],
 windbooth:['windseats','windbooth','windphoto','windreturn','windprivate'],
 windprivate:['windbooth','windprivate','windphoto','windway','windsnack'],
 windway:['windseats','windway','windreturn','windphoto','winddoors'],
 windreturn:['windway','windreturn','windbooth','windphoto','winddoors'],
 windglaze:['winddoors','windglaze','wind','courtyard','minervab1'],
 duan:['north','duan','duanball','duanyellow','duanc'],
 duanball:['duan','duanball','duanb','duanb211','duantable'],
 duanb:['duana','duanball','duanb','duanbstair','duanb211'],
 duanb211:['duanb','duanb211door','duanb211','duancook','duanwindow'],
 duanc:['northsteps','duantable','duanc','duanclobby','duancwalk'],
 duancwalk:['duanc','duanc103','duanc102','duanc101','duanc104'],
 duantable:['duanball','duanc','duantable','duanpatio','northsteps'],
 duanwest:['duan','duanwest','duanyellow','duanboard','duanpass'],
 duanyellow:['duanwest','duanyellow','duanpass','duana105','duana104'],
 duanpass:['duanyellow','duanpass','duana104','duana103','duanawalk'],
 duana:['duanpass','duanawalk','duana','duanadesk','duanagates'],
 gate:['home','gate','gatewalk','sign','court'],
 gatewalk:['gate','diliwings','gatewalk','gateinside','court'],
 gateinside:['court','diliabench','gateinside','diliarch','diligatec'],
 diliarch:['gateinside','diliarch','dilimural','gate','gatecurve'],
 dilimural:['gate','gatewalk','dilimural','diliawire','diliblue'],
 diliblue:['gate','sign','diliblue','diliheart','dilistop'],
 diliheart:['diliawire','diliblue','diliheart','dilistop','muse'],
 diliawire:['dilimural','diliawire','diliblue','diliatop','dilistop'],
 dilistop:['diliheart','diliblue','dilistop','dilibustag','musestop'],
 dilibustag:['diliblue','dilistop','dilibustag','museplate','muse'],
 musestop:['gate','dilistop','musestop','musequeuebus','muse'],
 musequeuebus:['musestop','museplate','musequeuebus','gate','muse'],
 museplate:['musequeuebus','museplate','dilibustag','teastart','minervaroad'],
 diligatec:['gateinside','diligatec','diliwings','diliwire','diligentiac'],
 diliwire:['sign','diliwire','diliwings','gate','diligentiac'],
 diliwings:['diliwire','gate','diliwings','diligatec','gateinside'],
 gatecurve:['gate','gatecurve','sign','signlondon','diliwire'],
 diliabench:['gateinside','diliabench','diligentiaa','diliaeast','court'],
 sign:['gate','sign','signwindow','signlondon','signroad'],
 signroad:['sign','signroad','signwindow','signlondon','diligentiac'],
 signwindow:['sign','signwindow','signlondon','signsouth','signrome'],
 signlondon:['sign','signwindow','signlondon','signsouth','signrome'],
 signsouth:['sign','signwindow','signlondon','signsouth','signrome'],
 signrome:['sign','signwindow','signlondon','signsouth','signrome'],
 court:['gate','gateinside','court','diliaentry','garden'],
 garden:['court','dilicolonnade','garden','dilifountain','dilicpass'],
 diligentiac:['signroad','diligentiac','dilicentry','dilifountain','diligentiatea'],
 dilicentry:['diligentiac','dilicentry','dilicdesk','dilicstairs','dilicrooms'],
 dilicstairs:['dilicentry','dilicstairs','dilicrooms','dilic206','dilicbridge'],
 dilicrooms:['dilicrooms','dilic203','dilic222','dilic202','dilic224'],
 dilicbridge:['dilic206','dilicbridge','dilicview','dilic214','dilic215'],
 dilicwest:['dilicrooms','dilicwest','dilicstreet','tealane','diligentiatea'],
 teastart:['parcellockers','teastart','teacar','tealane','diligentiatea'],
 tealane:['teastart','tealane','teatree','teapatio','diligentiatea'],
 diligentiatea:['tealane','diligentiatea','teadisplay','teabar','teacafe'],
 teadisplay:['diligentiatea','teadisplay','teawindow','teabar','teaglass'],
 teabar:['teadisplay','teabar','teapickup','tealong','teagarden'],
 teagarden:['teabar','teagarden','teaglass','teareturn','dilifountain'],
 teareturn:['dilifountain','teareturn','teaglass','teagarden','teabar'],
 teacafe:['teaplant','teacafe','teaprints','teagallery','teabar'],
 teaprints:['teacafe','teaspot','teaprints','teagallery','teaplant'],
 teacourt:['teaplant','teacourt','teacafe','tealong','dilisunken'],
 dilibdoor:['dilibgable','dilibdoor','dilibentrance','dilistaircourt','diligentiafood'],
 diligentialg:['diligentiafood','diligentialg','diliburger','dilipizza','dilidining'],
 diligentiafood:['dilibdoor','diligentiafood','diligentialg','diliburger','dilipizza'],
 diliburger:['diligentialg','diliburger','dilipickup','dilibar','dilipizza'],
 dilipizza:['diligentialg','dilipizza','dilipass','dilicafedoor','diliburger'],
 dilidining:['diligentialg','dilichairs','dilidining','dilirear','dililane'],
 dilistaircourt:['dilibdoor','dilistaircourt','dilicafedoor','dilipizza','diligentiafood'],
 dilirear:['dilidining','dilirear','dililane','dilisunken','diliside'],
 dilisunken:['dilirear','dililane','dilisunken','diliside','dilifountain'],
 dilibentrance:['dilibentrance','diliblobby','dilibfirst','dilibstairs','diligentiafood'],
 dilibfirst:['dilibfirst','dilib108','dilib107','dilib105','dilibstairs'],
 dilibstairs:['dilibfirst','dilibstairs','dilibsecond','dilib216','dilibbridge'],
 dilibsecond:['dilibsecond','dilib203','dilib207','dilib211','dilib213'],
 dilibbridge:['dilib223','dilibbridge','dilibview','dilib225','dilib226'],
 dilicpass:['garden','dilifountain','dilicpass','teapatio','diligentiatea'],
 home:['home','axis','upper','middle','wood'],
 lower:['home','axis','pond','shaw','oldgate'],
 muse:['musestop','muse','musecanopy','musecourt','musefood'],
 musecanopy:['muse','musecanopy','musebadge','musesky','musearch'],
 musebadge:['muse','musebanner','musebadge','musecanopy','musearch'],
 musearch:['musecanopy','musearch','museletters','museyard','musecourt'],
 museletters:['musearch','museletters','musepair','museyard','musecourt'],
 musecourt:['museletters','musecourt','museseat','muselawn','musefood'],
 muselawn:['musecourt','muselawn','muserabbits','musecorner','musefood'],
 museseat:['musecourt','museseat','muserabbits','musepatha','musecrest'],
 musecrest:['musefood','musedrive','musecrest','museclimb','tennisentry'],
 musetop:['musecrest','museclimb','musetop','tennisentry','tennisline'],
 tennisentry:['musetop','tennisentry','tennisnet','tennisrest','bluetennis'],
 bluetennis:['upperball','bluetennis','tennisnet','tennisrest','musecrest'],
 musefood:['musecourt','musebench','musefood','musecase','museinside'],
 musebench:['muse','musecourt','musebench','muselane','musefood'],
 museinside:['musefood','museinside','musequeue','musetable','musesweet'],
 musequeue:['museinside','museiron','musequeue','musechao','muserice'],
 muserice:['musequeue','musechao','muserice','musemenu','musesweet'],
 musesweet:['musefood','musehall','musesweet','musechairs','muserice'],
 musetable:['museinside','museaisle','musetable','musechairs','musereturn'],
 upper:['home','gate','muse','harmonia','north'],
 middle:['home','mushigh','eighth','muslawn','musicpond'],
 eighth:['middle','eighth','musa','musb','eightlane'],
 musa:['eighth','musa','eightsf','eightstairs','eightread'],
 musb:['eighth','musb','eightbsteps','eightroom','eightpiano'],
 eightlane:['eighth','eightlane','eightgourd','eightphone','yurencourt'],
 eightbridge:['eighth','eightread','eightbridge','eightpiano','eightroom'],
 musfront:['middle','musfront','musinside','musline','yurencourt'],
 muslawn:['middle','muslawn','muslane','mushigh','musdeck'],
 mushigh:['middle','muspoolsteps','mushigh','musleaf','muslink'],
 muswest:['middle','muswest','musleaf','museaststeps','musdeck'],
 lake:['home','wood','letters','wetland','ridge'],
 mountain:['home','lower','upper','middle','ridge'],
 ridge:['home','mountain','canopyline','hiking','forest']
}
export const closeViews=['gate','sign','court','garden']
const districtViews={'下园':'lower','中园':'middle','上园':'upper','山湖':'lake'}
export function nearby(id){
  if(decks[id])return decks[id]
  if(closeViews.includes(id))return ['home',...closeViews]
  const [area,,ids]=chapters.find(([, ,ids])=>ids.includes(id))
  const start=Math.max(0,Math.min(ids.length-4,ids.indexOf(id)-1))
  return Array.from(new Set([districtViews[area],...ids.slice(start,start+4),'home'])).slice(0,5)
}

export function positionFor(id,aspect) {
  const p=views[id][3].slice()
  if(aspect<1){
    p[6]=Math.min(83,p[6]+(1-aspect)*48)
    if(id==='home')return [1158,344,-386,562,52,-24,50,.000212]
    if(id==='gate')return [...gatePoint(-2.181,18.286,2.173),...gatePoint(-.688,-4.71,3.927),63,.00054]
    if(id==='sign')return street(-13.936,16.12,1.97,63)
  }
  // Both opposing arrowheads must fit even on tall portrait phones.
  const span={signwindow:2.58,signsouth:2.82,signrome:2.68,signlondon:1.5}[id]
  if(span){
    const d=Math.hypot(p[0]-p[3],p[1]-p[4],p[2]-p[5])
    const h=span/(aspect*Math.tan(p[6]*Math.PI/360)*2)
    if(h>d)for(let i=0;i<3;i++)p[i]=p[i+3]+(p[i]-p[i+3])*h/d
  }
  return p
}
