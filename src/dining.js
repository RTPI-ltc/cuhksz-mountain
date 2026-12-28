// Real campus venues and floor labels. Menus, codes and doorstep locations
// are illustrative gameplay details. See docs/dining.md for the source list.
import {lunaLinks,lunaOrders} from './muse-menu.js'
import {studentLinks,studentOrders} from './student-menu.js'
const buildings={
 student:'学生中心',shaw:'逸夫书院 B',conference:'会议楼Ⅰ',teaching:'教学楼 A',
 td:'张灵斌楼',txd:'教学综合楼 D',research:'科研楼 A',
 music:'育人楼',muse:'思廷书院 C',harmonia:'祥波书院 C',wind:'永平下沉广场',
 diligentia:'学勤书院 B',dc:'学勤书院 C',service:'服务中心'
}
export const regions={lower:'下园',middle:'中园',upper:'上园'}
const area=site=>site==='music'?'middle':['muse','harmonia','wind','diligentia','dc','service'].includes(site)?'upper':'lower'
export const destinations=[
 ['library','大学图书馆','馆外','lower'],['shaw','逸夫书院','东座','lower'],
 ['gate','学勤书院','牌坊旁','upper'],['muse','思廷书院','正门旁','upper'],
 ['harmonia','祥波书院','C 栋','upper'],['ling','道扬书院','书院路口','upper'],
 ['minerva','厚含书院','大台阶旁','upper'],['duan','永平书院','书院路边','upper'],
 ['eighth','第八书院','路口','middle'],['musicHall','音乐学院','音乐厅旁','middle'],
 ['student','学生中心','荷花池侧','lower'],['conference','礼文堂','会议楼Ⅰ','lower'],
 ['txd','教学综合楼','D 座','lower'],['td','张灵斌楼','楼下','lower'],
 ['admin','行政楼','楼外','lower'],['bell','钟楼','广场旁','lower'],
 ['research','科研楼','A 栋','lower'],['science','科研综合楼','西侧','lower'],['field','田径场','西门旁','lower'],
 ['teaching','教学楼 A','新南门旁','lower'],['zhixin','知新楼','楼外','lower'],
 ['service','上园服务中心','楼外','upper'],['sports','综合运动馆','馆外','lower']
].map(([id,to,spot,zone])=>({id,to,spot,zone,region:regions[zone],bay:({muse:'museGate',harmonia:'harmoniaC'})[id]||id}))
export const groups=['大众餐厅','特色餐厅','连锁快餐','食堂档口','咖啡与茶饮','便利店鲜食']
// A photograph can establish the stall at the time of the visit. It
// cannot confirm who occupies a numbered slot today. Offer provenance
// in the chooser and on direct challenge URLs alike.
const inferred=new Set([2,13,14,15,16,17,18,19,35,36,37,38,39,40,41,44,49])
const panorama=new Set([1,4,6,28,29,30,31,32,33,34,42,43,45,46,47,48,50,51,52,53,54])
const provenance=id=>id===27?'2024 旧址':inferred.has(id)?'铺位推定':panorama.has(id)?'全景时期':''
// Stable menu order preserves the first three public challenge destinations.
export const orders=[
 ['学一 · 悠然居','student','1F','粤式烧腊饭',0,'library',0,'canteen',0xab392f,'学生中心一楼 美食广场 港岛记 广东烧腊'],
 ['学二 · 尚荷轩','student','2F','老长沙盖码饭',0,'shaw',0,'canteen',0x994223,'学生中心二楼 湘赣'],
 ['望湖楼','conference','1F','手工水饺',5,'gate',0,'canteen',0x27625d,'礼文堂 饺饺好运'],
 ['东南西北风','wind','B1','东南亚炒饭',0,'muse',0,'canteen',0x287567,'东西南北风餐厅 厚含书院 书院站 B3 永平书院 负一层 南洋小筑'],
 ['逸帆风顺','shaw','2F','现包水饺',5,'admin',0,'canteen',0x875121,'逸夫书院'],
 ['海月廷','muse','1F','云贵米线',2,'harmonia',0,'canteen',0x916128,'思廷书院 书院站 云贵美肴 云贵风味米线 Luna Marina'],
 ['香波餐厅','harmonia','1F','意式披萨',4,'minerva',0,'western',0x314549,'祥波书院 香波 Haroma Cafeteria'],
 ['音乐学院食堂','music','1F','潮味汤粉',2,'musicHall',0,'canteen',0x554077,'中园 第八书院'],
 ['星想·地中海餐厅','teaching','下首层','意大利面',7,'conference',1,'western',0x683733,'Le Stelle 星想 TA'],
 ['骊轩港式茶餐厅','conference','1F','港式点心',5,'td',1,'dim',0x195745,'礼文堂'],
 ['麦当劳','diligentia','下首层','鸡腿汉堡',3,'ling',2,'fast',0x362b29,'学勤书院 麦当劳 McDonalds'],
 ['乐凯撒','diligentia','下首层','烤鸡披萨',4,'duan',2,'fast',0x50423c,'学勤书院 乐凯撒比萨 La Cesar'],
 ['杨国福麻辣烫','student','1F','麻辣烫',2,'zhixin',3,'counter',0x285643,'学一 悠然居'],
 ['东方宫牛肉拉面','student','1F','牛肉拉面',2,'sports',3,'counter',0x166d61,'学一 悠然居'],
 ['乐悠格','conference','1F','酸奶杯',1,'library',3,'tea',0x7b4676,'望湖楼 礼文堂'],
 ['红荔村','conference','1F','鲜虾肠粉',8,'txd',3,'counter',0x962827,'望湖楼 礼文堂'],
 ['顺德干蒸','conference','1F','顺德干蒸',5,'teaching',3,'dim',0xad5a2b,'望湖楼 礼文堂'],
 ['淮南风味','conference','1F','淮南牛肉汤',2,'student',3,'counter',0x8d4523,'望湖楼 礼文堂'],
 ['鲜焖三味','conference','1F','鲜焖鸡饭',0,'admin',3,'counter',0xa2382b,'望湖楼 礼文堂'],
 ['一瓯茶','td','1F','奶盖茶',1,'bell',4,'tea',0x175947,'张灵斌楼 TD'],
 ['会饮咖啡','txd','2F','热拿铁',6,'teaching',4,'cafe',0x574434,'教学综合楼 TxD'],
 ['星巴克','research','1F','冰美式',6,'eighth',4,'cafe',0x08523f,'科研楼 RA Starbucks'],
 ['太清凉茶糖水铺','dc','1F','招牌凉茶',1,'service',4,'tea',0x803a27,'学勤书院 来恩 快递柜 书院站'],
 ['内山书店','td','下首层','手冲咖啡',6,'field',4,'cafe',0x593e2a,'张灵斌楼 TD'],
 ['全家便利店','td','下首层','鲜食便当',0,'shaw',5,'store',0x17669e,'张灵斌楼 TD 全家'],
 ['罗森便利店','service','1F','热食便当',0,'gate',5,'store',0x195191,'上园 罗森'],
 ['赛百味 · 2024','student','下首层','香烤鸡胸三明治',9,'bell',2,'fast',0x186244,'SUBWAY 赛百味 2024 中庭下沉广场 日落音乐会 三明治 回忆'],
 ['尝碰面','wind','B1','汤粉面',2,'harmonia',3,'counter',0x834328,'东南西北风 永平 厚含 粉面 书院站'],
 ['粤味轩','wind','B1','粤式小炒',0,'gate',3,'counter',0x27755e,'东南西北风 永平 厚含 小炒 书院站'],
 ['卤味档口','wind','B1','卤水拼饭',0,'library',3,'counter',0x66412c,'东南西北风 永平 厚含 卤味 窗边 书院站'],
 ['轻食档口','wind','B1','轻食沙拉',1,'ling',3,'counter',0x436e52,'东南西北风 永平 厚含 轻食 LIGHT SNACKS 书院站'],
 ...lunaOrders,
 ...studentOrders
].map(([shop,site,floor,food,art,dest,category,kind,tint,alias],index)=>{
 const building=buildings[site],zone=area(site)
 return {shop,site,floor,food,art,dest,category,kind,tint,alias,index,building,zone,region:regions[zone],
   provenance:provenance(index+1),
   from:building+' '+floor,code:String(100+(203+index*137)%900)}
})
// Public order numbers are stable even when the camera catalogue changes.
const mapStops={
  ...lunaLinks,
  ...studentLinks,
  1:['canteen','student','youranju','studentsteps','youranjulin','scwindows','scflags','scinscription','scroast','scservice','scaisle','sctrays','scyellow','scorange','scscreen'],
  2:['terrace','studentlanding','studentlift','shxside','shanghexuan','shxrice','shxstalls','shxdoor','scsteps','scstepside','shxparasol','shxwest','shxstore','shxsky','shxlift','shxwall','shxleft'],3:['lakeview','lakecounter','dumpling','lakeline','lakeseat','lakewindow','lakeglass',
    'whtable','whbench','whfir','whcrown','whmeat','whother','whply','wharch','whcloud','whdrink','whhouses','whledge','wheast','whslats','whstone','meetings','weststair','foodentry','foodfoyer'],
  4:['wind','windhall','nanyang','windphoto','winddoors','windaisle','windcounter','windkitchen','windcart','windseats','windbooth','windreturn','windway','windprivate','windglaze','minervaroad','minervalift','minervab1','minervahall'],
  5:['shawmeals','shawsteps','shawhall','shawfood','shawjiao','shawarch','shawseats','shawcafe','shglass','shslot','shtray','shbowl','shcash','shnoodle','shturn','shwood','shentrance','shqueue'],
  6:['musefood','museinside','muserice','musetable','muse','muselane','musepath','musecase','museposts','museplacard','musebox','musewest','musecrest','musestair','museclimb','musetop','musebench','musequeue','musechairs','museaisle','musehall','museeast','musemenu','musereturn'],7:['harmoniafood','hboard','haroma','haromagate','haromahall','haromafood'],8:['musfront','yuren','yurencourt','musinside','musline','musnoodles'],9:['mediterranean','lepatio','lestair','lestelle','lemenu','lefront','ledown','leback','lecase','lelight','lecurve','lebronze','lescreen','lelinen','lewine','leinner','leturn','lecove'],10:['lofty','loftyentrance','loftybar','loftyart','loftysuite',
    'lxouter','lxdoor','lxcash','lxfront','lxside','lxbooth','lxwater','lxpass','lxpickup','lxdim','lxlights','lxfloor','lxinside','lxroomway','lxsuite'],
  11:['diliburger','diligentiafood','diligentialg','dilipickup','dilileed','dilibar','dilidecal','dilichairs','dilirear','dilicafedoor'],
  12:['dilipizza','dilipass','dilidining','dilistaircourt'],
  13:['scspicy'],14:['scnoodles'],15:['yogurt','whlite'],16:['hongli'],17:['shunde'],18:['huainan'],19:['braised'],
  20:['tea','acstairs','acposter','acdeck','acwalk','acregister','teamilk','acseat','acglass','acside','achall'],21:['coffee','symposium','sycake','syboards','sybrew','syfridge','sycorridor','sywall','syside','syseat','sybench'],22:['starbucks','racafedoor','raumbrella','raoutdoor','rawalk','raemblem','radrain','raverge','raglass','espresso','rabrew','racake','ratable','ralamp','rareturn','ramugs'],23:['diligentiatea','tealane','teapatio','teadisplay','teabar','teacourt','teacafe','teawindow','teapickup','tealong','teagallery','teaspot','teaprints','teaglass','teagarden','teaplant','teaentrance','teaposter','teareturn'],
  24:['uchiyama','bookring','bookcoffee','bookshop','bookfront','bookside','bookposters','bookwindows','booktables','bookribs','bookhistory','bookceiling','booktower','bookrow','bookreturn','bookbench'],25:['familymart','fmstore','fmway','fmseats','fmcard','fmgallery','fmbento','fmcorner','fmbottom','fmlanding','lgstairs','fmlab'],26:['lawson','lawseat','lawhall','lawcold','lawoven','lawtill','lawfood'],
  27:['subway','subcounter','subtables','subentry','substeps','sundeck'],
  28:['windnoodle'],29:['windwok'],30:['windbraise'],31:['windsnack','windsink']
}
export const pickupView=index=>mapStops[index+1]?.[0]
export const pickupOrder=id=>orders.find(o=>mapStops[o.index+1]?.includes(id))
