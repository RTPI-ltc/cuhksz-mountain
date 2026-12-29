import {interiorGuides,interiorBranch} from './interior-tours.js'
import {lakeGuides,lakeDirections} from './lake-routes.js'
import {capsuleGuides,capsuleDirections} from './capsule-routes.js'
import {retailGuides,retailDirections} from './retail-routes.js'
import {sunkenGuides,sunkenDirections} from './sunken-routes.js'
import {clinicGuides,clinicDirections} from './lower-clinic-routes.js'
import {westGuides,westDirections} from './shaw-west-routes.js'
import {shawGuides,shawDirections} from './shaw-routes.js'
import {duanTrips} from './duan-routes.js'
import {minervaTrips} from './minerva-routes.js'
import {serviceTrips} from './service-routes.js'
import {museAClasses,museBClasses,museCClasses} from './muse-routes.js'
import {cTours} from './harmonia-tours.js'
import {places} from './places.js'
import {orders} from './dining.js'
import {strip,flat} from './pedestrian-path.js'

// The map and the delivery orders have exactly the same doors, landings
// and counters. The approach from the bus stop replaces the rider's bay.
const stops={
  wind:['东南西北风','厚含 B3 → B1 · 南洋小筑','wind',4,'wind',3],
  tea:['太清凉茶','快递柜侧 · 来恩 C 栋','tealane',23,'tea'],
  burger:['麦当劳','学勤 B 栋右侧 → LG','diliburger',11,'gate'],
  pizza:['乐凯撒','与麦当劳共用电梯 → LG','dilipizza',12,'gate'],
  muse:['海月廷','思廷中庭 · C 栋一楼','musefood',6,'muse',3],
  lockers:['北门外卖柜','沿球场下坡 · 岗亭旁','northlockers',0,'lockers'],
  first:['学一 · 悠然居','沿黄砖墙进玻璃门','canteen',1],
  second:['学二 · 走楼梯','从外梯上二楼到尚荷轩','terrace',2],
  lift:['学二 · 乘电梯','楼梯左侧进电梯厅 → 2F','studentlift',2]
}
export const routes=Object.entries(stops).map(([key,[title,detail,image,order,via,join=0]])=>({
  key,title,detail,image,order,via,join,from:via?'书院站':'学生中心广场',view:via?'stationwind':'studentsteps'
}))
routes.splice(routes.findIndex(r=>r.key==='first'),0,{
  key:'duanwind',title:'东南西北风 · 走大台阶',detail:'穿过永平书院，走下四段大台阶到 B1',image:'northstair',
  order:4,from:'教职员宿舍站',view:'duanqueue'
},{
  key:'parceltea',title:'太清凉茶 · 从快递柜走',detail:'穿过车道，沿来恩通道找玻璃门',image:'parcellane',
  order:23,via:'parceltea',join:1,from:'上园快递柜',view:'parcellane',counterView:'tea'
})
for(const [key,title,detail,image,order,from,view] of [
  ['cup','一瓯茶','从下首层上楼，过走廊进店','tea',20,'张灵斌楼下首层','tdfront'],
  ['symposium','会饮咖啡','从东门侧阶走到二楼吧台','coffee',21,'教学综合楼东侧','dsteps'],
  ['court','星巴克 · 庭院','走过两顶黑伞，从庭院进店','starbucks',22,'科研楼 A 庭院','starbucks'],
  ['deck','星巴克 · 木廊','从楼梯下进店，绕过长桌','rawalk',22,'科研楼 A 木廊','rawalk']
])routes.push({key,title,detail,image,order,from,view,group:'下园教学与科研区'})
for(const [key,title,detail,image,from,view] of [
  ['shawpatio','东座三楼庭院','经过活动栏，穿过 C 座门洞，沿折返楼梯上楼 · 梯位推定','shawroofwalk','逸夫东座路口','shaweast'],
  ['shawpromenade','沿书院走到旗廊','经过正门和三只花箱，沿草坪走到学生中心','shawmarker','逸夫东座路口','shaweast'],
  ['shawball','下园两片篮球场','穿过两场之间的红色地带，绕过篮架从侧门出场','lowerlights','左场中圈','lowercircle'],
  ['tucafe','从连桥去星巴克','背对涂辉龙楼，顺着排水槽走过木廊，穿过咖啡店','starbucks','科研楼 A 连桥','tustairs']
])routes.push({key,title,detail,image,from,view,group:'逸夫东座与科研区',scenic:true})
for(const [key,title,detail,image,from,view] of [
  ['pavilion','行政楼红亭','花篮旁出发，穿过连桥爬山径','adminpavilion','中轴花篮','basket'],
  ['portrait','行政楼合影墙','从花篮走上平台 · 楼内楼梯推定','adminyard','中轴花篮','basket'],
  ['librarylawn','从草坪到荷塘','从旗廊过草坪，在紫色对联柱旁转弯去荷花池','lawnpier','学生中心南侧','galleryview'],
  ['pond','荷花池黄门洞','从国旗连廊沿池岸走到学生中心','pondportal','荷花池连廊','lotus']
])routes.push({key,title,detail,image,from,view,group:'沿下园中轴漫步',scenic:true})
for(const [key,title,detail,image] of [
  ['workshop','创客工作间','从红砖广场进楼，乘电梯上三楼','cide'],
  ['pitchroom','路演厅','走四段楼梯到三楼，向右进路演厅','cidesteps']
])routes.push({key,title,detail,image,from:'乐天楼广场',view:'leTian',group:'乐天楼 · 楼内路线推定',scenic:true})
for(const [key,title,detail,image] of [
  ['a101','多功能活动室 A101','上台阶进楼，在走廊转角找八块展板','dilia101'],
  ['a106','阅读室 A106','沿着一楼走廊走到底，左转找阅读室','dilia106'],
  ['a109','斯诺克室 A109','进楼后从一楼的浅绿门走到球桌旁','dilia109']
])routes.push({key,title,detail,image,from:'学勤中庭',view:'diligentiaa',group:'学勤 A 栋 · 房序推定',scenic:true})
for(const [key,title,detail,image] of [
  ['b105','陈列室 B105','进门后穿过一楼走廊，找蓝白图案下的奖杯','dilib105'],
  ['b203','素描室 B203','走楼梯上二楼，从画架旁看长案和卷轴','dilib203'],
  ['b226','学习室 B226','上二楼过连桥，走进有太阳墙贴的学习室','dilib226']
])routes.push({key,title,detail,image,from:'学勤 B 栋门前',view:'dilibentrance',group:'学勤 B 栋 · 房序推定',scenic:true})
for(const [key,title,detail,image] of [
  ['c203','舒心室 C203','上二楼找蓝毯和吊椅，隔着走廊看研讨室','dilic203'],
  ['c206','乐队排练室 C206','经过前台上楼，绕过门内转角找电子鼓','dilic206'],
  ['c215','学习室 C215','过二楼连桥，推开黄门走到两排书桌之间','dilic215']
])routes.push({key,title,detail,image,from:'学勤 C 栋穿堂',view:'dilicentry',group:'学勤 C 栋 · 房序推定',scenic:true})
for(const [key,title,detail,image] of [
  ['qsalon','Q 发屋','沿超市一侧进玻璃门，走到镜台前','qinside'],
  ['cleaners','美家洁洗衣','经过 Q 发屋到临窗柜台 · 中段推定','laundry']
])routes.push({key,title,detail,image,from:'天猫校园超市',view:'northmarket',group:'中庭广场 B1',scenic:true})
routes.push(...shawGuides,...westGuides,...sunkenGuides,...retailGuides,...clinicGuides,...capsuleGuides,...lakeGuides,...interiorGuides)
for(const [key,title,detail] of [
  ['shawjiao','逸帆风顺 · 现包水饺','上到二楼，沿侧厅花箱走到小吃窗口'],
  ['shawhall','逸帆风顺 · 主餐厅','从侧厅穿过两组玻璃门，走到白色长桌旁'],
  ['shawarch','逸帆风顺 · 拱形档口','沿红色排队带走到主厅尽头']
])routes.push({key,title,detail,image:key,from:'逸夫 B 座',view:'shawmeals',group:'逸夫食堂 · 入口与梯段推定',scenic:true})
for(const [key,title,detail,image] of [
  ['lingfit','上园健身房','从道扬门到天井，从 B1 门厅走到镜前','lingfit'],
  ['lingcardio','有氧训练区','经过紫色前台，沿跑步机走到高窗','lingcardio'],
  ['lingup','天井与连廊','穿过道扬门，沿草坪右转，走石阶上看台','linglawn'],
  ['lingcycle','C 栋车棚','在门前转向林意廊，走两段台阶到停车区','lingbikes']
])routes.push({key,title,detail,image,from:'道扬门',view:'lingportal',group:'道扬书院 · 路口连接推定',scenic:true})
routes.push(
  {key:'haroma',title:'香波餐厅',detail:'走下正门台阶，沿 B 座到香波餐厅西餐柜台',image:'harmoniafood',
    from:'祥波正门',view:'haromagate',group:'祥波书院 · 室内布局推定',scenic:true},
  {key:'harmoniarise',title:'C 座平台',detail:'穿过广场，到 B 座柱廊上红色楼梯，绕过展板去 C 座',image:'harmoniac',
    from:'祥波 A 座',view:'harrival',group:'祥波书院 · 转角位置推定',scenic:true})
for(const [key,title,detail] of [
  ['ha104','自习室 A104','进 A 座后往左，从白桌中间走到窗前'],
  ['ha105','阅览室 A105','从入口右转，绕过杂志架到拼桌旁'],
  ['ha107','研讨室 A107','从阅览室继续往前，到两组沙发中间'],
  ['ha110','艺术工作室 A110','走到过道东端，从画架和笔架之间往里走']
])routes.push({key,title,detail,image:key,from:'祥波 A 座正门',view:'hentry',group:'祥波 A 座 · 房序推定',scenic:true})
for(const [key,title,detail] of [
  ['hb203','美式桌球室 B203','走到长廊尽头，在玻璃隔墙前左转，沿内侧过道走到球杆架旁。'],
  ['hb204','学生活动室 B204','过窗下连廊，靠左进入内廊，再向左转到电视室门口。'],
  ['hb205','静思斋 B205','从房号牌走到十字口，向左转，找左手边 B205 的木门。'],
  ['hb206','自习室 B206','过房号牌后左转再右转，沿玻璃隔墙走到自习室。'],
  ['hb207','乒乓球室 B207','过房号牌后左转再右转，绕过转角，在玻璃隔墙前找 B207。'],
  ['hb208','研讨室 B208','穿过窗前长廊，在尽头右转，从左手边进门。'],
  ['hb209','学生活动室 B209','穿过窗前长廊，右转后进右手边的房间。']
])routes.push({key,title,detail,image:key,from:'B 座红楼梯',view:'hbsteps',group:'祥波 B 座 · 房序推定',scenic:true})
const dRooms=[
  ['hd202','自习室 D202','上完楼梯向左转，找到 D202。','从白桌旁走到临山的落地窗前。布置为推定。'],
  ['hd206','形体室 D206','上完楼梯向右转，沿木扶手走过琴房和排练室，到形体室门口。','经过镜面包柱，沿把杆和绿植之间的木地板走向镜墙。'],
  ['hd207','乐队排练室 D207','上楼后向右，经过两间琴房，从 D207 木门进去。','从音箱和数码钢琴中间走到电子鼓前。'],
  ['hd208','钢琴室 D208','上楼后向右转，沿走廊走到第二间钢琴室。','从木门走进琴房，注意右边的谱架和红色琴罩。'],
  ['hd209','钢琴室 D209','上楼向右转，在自习室隔壁找到 D209。','走到立式钢琴旁，布局参照相邻琴房推定。']
]
for(const [key,title,detail] of dRooms)
  routes.push({key,title,detail,image:key,from:'祥波 D 座门前',view:'hdfront',group:'祥波 D 座 · 房序推定',scenic:true})
for(const {key,id,name,route,code} of cTours)
  routes.push({key,title:name+' '+id,detail:'乘电梯到 '+code+'。'+route.slice(0,-1),image:key,
    from:'祥波 C 座门前',view:'hcfront',group:'祥波 C 座 · 房序推定',scenic:true})
for(const {key,id,name,route} of museAClasses)
  routes.push({key,title:name+' '+id,detail:route,image:key,from:'思廷 A 栋门前',view:'mafront',
    group:'思廷 A 栋 · 房序推定',scenic:true})
for(const {key,id,name,route} of museBClasses)
  routes.push({key,title:name===id?id:name+' '+id,detail:route,image:key,from:'思廷 B 栋门前',view:'mbfront',
    group:'思廷 B 栋 · 楼梯与房序推定',scenic:true})
for(const {key,id,name,route} of museCClasses)
  routes.push({key,title:name===id?id:name+' '+id,detail:route,image:key,from:'思廷 C 栋门前',view:'mcfront',
    group:'思廷 C 栋 · 楼梯与房序推定',scenic:true})
for(const {key,title,detail,view,from} of serviceTrips)
  routes.push({key,title,detail,image:key,from,view,group:'P 栋与公共球场 · 通道推定',scenic:true,serviceTrip:true})
for(const {key,title,detail,view,from} of minervaTrips)
  routes.push({key,title,detail,image:key,from,view,group:'厚含书院 · 连接走廊推定',scenic:true,minervaTrip:true})
for(const {key,title,detail,view,from} of duanTrips)
  routes.push({key,title,detail,image:key,from,view,group:'永平书院 · 房间和通道间距推定',scenic:true,duanTrip:true})
export const routeOf=(view,key)=>routes.find(r=>r.view===view&&r.key===key)

const north=[[4,'沿思廷这一侧走向快递点'],[6,'沿人行道走到岔口']]
const toParcel=[...north,[11,'继续直走，到第一条斑马线'],[13,'过街到上园快递点一侧'],[16,'沿路口转到人行道上']]
const parcelBack=[[5,'沿人行道回书院站'],[10,'沿思廷一侧往回走'],[12,'从快递点过街'],[15,'绕过街角，回到斑马线']]
const signs={
  parceltea:[[1,'沿雨棚下的通道走出快递点'],[5,'直走过车道，走到车位后面'],[6,'左转，沿车位后的通道往来恩走']],
  tea:[...north,[10,'在岔口过街，走向快递柜']],
  gate:[[4,'沿站台走向斑马线'],[8,'过街到学勤一侧'],[11,'沿人行道走到牌坊前']],
  wind:[...toParcel,[19,'第二次过街，往厚含 B3 走']],
  lockers:[...toParcel,[20,'留在快递点这一侧，开始下坡'],[24,'顺着球场旁的人行道下坡'],[27,'走北门岗亭旁的人行通道'],[28,'找门柱旁的黄色外卖柜']],
  muse:[[6,'沿站台走到思廷入口'],[10,'从正门进入思廷书院'],[14,'沿中庭走向 C 栋'],[17,'向右绕到餐厅玻璃门前']]
}
const back={
  parceltea:[[1,'沿雨棚走回上园快递柜'],[4,'过车道，往雨棚方向走'],[6,'在车位旁右转，走向快递柜']],
  tea:[[5,'沿思廷一侧回到书院站'],[9,'从快递柜这边过街']],
  gate:[[4,'沿站台回书院站'],[7,'从学勤一侧过街'],[10,'沿路边走到斑马线']],
  wind:[...parcelBack,[18,'过街回到快递点一侧']],
  lockers:[...parcelBack,[21,'沿坡道上行到快递点'],[25,'沿球场旁的人行道上坡'],[27,'从岗亭旁返回校内']],
  muse:[[5,'沿站台回书院站'],[9,'从思廷大门出去'],[16,'沿中庭走向思廷正门']]
}

function approach(leg,stage,{via,join}){
  const first=stage?.points[join]
  if(first&&(flat(leg.at(-1),first)>.01||Math.abs(leg.at(-1)[1]-first[1])>.01))
    throw new Error('Disconnected approach at '+via)
  const shift=leg.length-1-join
  const extend=(a,b)=>[...a,...(b||[]).filter(([i])=>i>join).map(([i,label])=>[i+shift,label])]
  return {...stage,points:[...leg,...(stage?.points.slice(join+1)||[])],
    signs:extend(signs[via],stage?.signs),back:extend(back[via],stage?.back)}
}
// The delivery rider reaches the counter to collect a bag. The first-person
// tour stops just short of that hand-off so the sign stays in frame. The
// same queue aisle remains open if the visitor wants a closer look.
// Frame the public sign and counter together. Measure in the service
// window's coordinate frame. The final steps are walked on the floor,
// so a visitor can keep walking right up to the service point.
function counterView(shop,key){
  if(shop?.overlook)return shop.overlook
  const desk=shop?.handoff
  if(!desk)return
  const [x,,z]=desk.face,y=desk.stand[1]
  const c=Math.cos(desk.angle),s=Math.sin(desk.angle)
  const q=(u,v)=>[x+c*u-s*v,y,z+s*u+c*v]
  if(key==='tea')return {points:[q(-.646,2.426),q(.104,2.289)],face:q(.104,.21)}
  if(key==='pizza')return {points:[q(-3.019,4.293),q(-.855,5.669),q(.293,5.644)],face:q(.388,.17)}
  if(key==='symposium')return {points:[q(-.991,4.933),q(-.418,4.685)],face:q(-1.27,.437)}
  if(key==='muse')return {points:[q(.107,2.817)],face:q(.256,0)}
  if(key==='first')return {points:[q(0,2.98)],face:q(0,0)}
}

function viewCounter(stage,key,desk){
  // At the tea room the menus hang opposite the door, before the
  // side-turn to the pickup shelf. Stay inside the jamb, beside the leaf.
  const points=key==='cup'?stage.points.slice(0,-2):[...stage.points]
  const a=points.at(-2),b=points.at(-1)
  const step={second:2.344,lift:2.344,wind:2.211,cup:.478,court:.896,deck:.896}[key]??1.853
  const k=Math.min(.937,step/flat(a,b))
  const p=b.map((x,i)=>x+(a[i]-x)*k)
  // Align the last part of a viewing walk with the sign even where the
  // rider hands over the order to the side of the serving window.
  if(desk.look){
    const x=Math.cos(desk.angle),z=Math.sin(desk.angle)
    const shift=(desk.look[0]-p[0])*x+(desk.look[2]-p[2])*z
    p[0]+=shift*x;p[2]+=shift*z
  }
  points[points.length-1]=p
  return {...stage,points}
}
// The guided routes follow the same ground segments that the bidirectional
// walking tests check. Require a shared landing even where two buildings
// supply the two ends, so future modelling cannot introduce a silent jump.
function destinationWalk(model,spec){
  const points=[]
  function append(name,last=undefined){
    const p=model.walks.find(w=>w.name===name)?.points
    if(!p)throw Error('Missing walk: '+name)
    const seen=points.length>0
    if(seen&&Math.hypot(...points.at(-1).map((x,i)=>x-p[0][i]))>.013)
      throw Error('Walks do not meet at '+name)
    points.push(...p.slice(seen?1:0,last))
    return p.at(-1)
  }
  let face,signs,back
  if(spec.key==='shawpatio'){
    append('Shaw · events board')
    append('Shaw · C arch')
    append('Shaw · platform stair')
    face=places.shawroofwalk[3].slice(3,6)
    signs=[[2,'沿路沿走过院徽下方的活动栏'],[4,'顺着双白线走到黄色门洞'],[6,'向右穿过 C 座，走向天井'],
      [9,'绕开方柱，走到楼梯下面'],[11,'上第一段台阶，经过中间平台'],[13,'继续上楼到二层平台'],
      [15,'向右转身，找到另一侧的楼梯'],[17,'上楼后穿过半层平台'],[19,'走上三层，离开楼梯口'],[20,'向左走进平台庭院']]
    back=[[2,'经过活动栏回到路口'],[4,'沿 C 座外墙向院徽走'],[6,'穿过门洞，向左转'],
      [9,'下楼后绕过方柱，向门洞走'],[11,'下到地面'],[13,'向下走过半层平台'],[15,'下到二层平台，往左转身'],
      [17,'沿第二段楼梯下到二层'],[19,'走下楼梯，经过半层平台'],[20,'回到楼梯口']]
  }else if(spec.key==='shawpromenade'){
    append('Shaw · walk past the portico')
    append('Shaw garden')
    face=places.galleryview[3].slice(3,6)
    signs=[[2,'离开路口，穿过两个花箱之间'],[4,'经过木格栅旁的逸夫东座正门'],[6,'沿着建筑外墙继续往前'],
      [8,'在花箱旁走向花园转角'],[10,'沿白色围栏走过路牌'],[12,'顺着林荫道上坡'],[14,'走进旗廊，前方是中轴草坪']]
    back=[[2,'穿过花箱，回到院徽下方的路口'],[4,'经过逸夫东座正门'],[6,'沿广场走回木格栅一侧'],
      [8,'从花园转角往东座走'],[10,'沿白栏杆走向方花箱'],[12,'沿草坪向逸夫方向下坡'],[14,'从旗廊走到林荫道上']]
  }else if(spec.key==='shawball'){
    append('Shaw · basketball courts')
    face=places.lowerback[3].slice(3,6)
    signs=[[1,'往前走到左场红色中圈'],[3,'从灯杆旁走过两块场地之间的红色地带'],[4,'穿到另一片中圈'],
      [6,'沿中线朝书院方向的蓝色篮架走'],[8,'转到篮架右边，沿边线走回场地中间'],[10,'向左走出围网侧门']]
    back=[[1,'穿过中圈回到起点'],[3,'绕过灯杆走向左场'],[4,'穿过场地之间的红色地带'],
      [6,'从篮架走回中圈'],[8,'走到场角，左转到篮架前'],[10,'从侧门进场，沿边线走向书院一侧']]
  }else if(spec.key==='tucafe'){
    append('Tu · colonnade')
    append('Research A · arcade through café to coffee terrace')
    face=places.starbucks[3].slice(3,6)
    signs=[[2,'经过贴海报的方柱，右手是楼梯'],[4,'从楼梯旁直走，沿木廊继续往前'],[6,'走到星巴克入口前'],
      [8,'向右进店，走到长桌旁'],[9,'沿桌边向左绕'],[11,'穿过外侧玻璃门，到庭院看黑伞']]
    back=[[2,'从楼梯口走回空中连桥下'],[4,'沿木廊走向海报柱'],[6,'出门向左转，顺着排水槽走'],
      [8,'沿长桌走到木廊出口'],[9,'右转绕过长桌'],[11,'从庭院推门进星巴克']]
  }else if(spec.key==='librarylawn'){
    append('Library lawn · cross to the couplet')
    append('Library lawn · through to lotus pond')
    append('Lotus pond · gallery to water',2)
    face=places.lotus[3].slice(3,6)
    signs=[[2,'沿着草坪走，下沉庭院在左边'],[4,'经过花箱和石板，继续往前'],[6,'从树池旁穿过，向格栅连廊走'],
      [8,'往左靠近紫色对联柱'],[9,'过柱子后向左转'],[12,'沿连廊直走，图书馆在右边'],
      [14,'走到连廊拐角'],[17,'左转，从旗帜下走到池边'],[18,'走出柱子之间的空隙，面向荷塘']]
    back=[[2,'走回学生中心前的连廊'],[4,'沿彩带往西，经过花箱'],[6,'从树池旁走向台阶一侧'],
      [9,'从对联柱旁回到草坪'],[12,'走回紫色对联柱'],[14,'右转，沿图书馆一侧直走'],
      [17,'沿连廊往图书馆走'],[18,'离开水边，回到连廊下']]
  }else if(spec.key==='pond'){
    append('Lotus pond · gallery to water',3)
    face=append('Student Centre · pond to golden portal',-1)
    signs=[[1,'走到池边'],[2,'向右沿池岸走，睡莲在左手边'],[3,'走到学生中心墙边'],[4,'左转，沿砖墙走到高门洞']]
    back=[[0,'从水边回到连廊'],[2,'绕过池角后沿池边走'],[3,'沿学生中心往连廊走']]
  }else{
    append('Central Avenue · flower basket to Administration')
    signs=[[1,'从花篮旁走向行政楼'],[2,'沿铺地斜穿到台阶中线'],[3,'穿过花箱之间的路口'],
      [4,'登上第一段宽台阶'],[6,'从中间平台继续上楼'],[7,'直走到连桥下方']]
    back=[[1,'回到花篮旁边'],[2,'从花箱之间穿过车道'],[5,'下两段台阶回到广场'],[6,'从连桥下走回宽台阶']]
    if(spec.key==='pavilion'){
      append('Administration · across to the garden')
      append('Administration hillside pavilion')
      face=points[9]
      signs.push([8,'靠右走到连桥一侧'],[10,'穿过平台，走到后山小径'],[15,'沿台阶穿过草坡'],[18,'走进红亭，回望行政楼'])
      back.push([7,'向右回到中线'],[9,'穿过平台走回连桥'],[15,'沿石阶下山'],[17,'走出红亭'])
    }else{
      append('Administration · across to the stair')
      append('Admin sheltered stair')
      face=append('Administration · portrait wall',-1)
      signs.push([9,'向左走到室内楼梯口'],[10,'从指示牌下穿过'],[13,'沿楼梯上两段，经过中间平台'],
        [15,'右转穿过玻璃出口'],[16,'走到开阔的屋顶平台'],[18,'向右走到拼字墙前'])
      back.push([8,'从架空层走回中线'],[10,'从出口回到连桥'],[14,'沿室内楼梯下两段'],
        [15,'左转，走进玻璃入口'],[17,'背对合影墙向楼梯走'])
    }
  }
  const walk=strip({points,signs,back,...(spec.key==='shawpatio'?{code:'1F–3F'}:{})})
  return {spec,branches:[{stages:[walk],total:walk.end}],face}
}
// Start between the lockers and the parcel window. Reuse the crossing
// only up to the footway. Its last point doubles back to the rider's bay.
function fromLockers(model,stage,join){
  const path=label=>model.walks.find(w=>w.name==='Upper mail room · '+label).points
  return [path('locker bank')[1],...path('cross the lane to Lai En').slice(0,-1),stage.points[join]]
}
// Use exactly the same photographic viewpoint as the start of both walks. The
// corridor is inferred. Its vertices come directly from the collision
// tests of the building so moving the stair cannot leave the map behind.
function walkParts(model){
  const leg=label=>{
    const walk=model.walks.find(w=>w.name===label)
    if(!walk)throw new Error('Missing walk: '+label)
    return walk.points
  }
  const join=(...parts)=>parts.reduce((path,next)=>{
    if(flat(path.at(-1),next[0])>.012||Math.abs(path.at(-1)[1]-next[0][1])>.014)
      throw new Error('Disconnected walk at '+next[0])
    return [...path,...next.slice(1)]
  })
  return {leg,join}
}
function campusTrip(model,spec){
  const {key,legs,path,code,lobby}=(spec.duanTrip?duanTrips:spec.minervaTrip?minervaTrips:serviceTrips).find(t=>t.key===spec.key)
  const parts=walkParts(model),stages=[]
  function add(points,code,steps){
    if(points.length-1!==steps.at(-1)[0])throw new Error('Incomplete walk '+key+' on '+code+' '+(points.length-1))
    const signs=steps.map(([n,,text])=>[n,text.split('。')[0]])
    const back=steps.map(([n,,,text])=>[n,text])
    stages.push(strip({points,signs,back,code},null,stages.at(-1)?.end||0))
  }
  const lift=lobby?model.lifts.find(l=>l.id==='Minerva'):null
  if(lobby)add(parts.leg('Minerva · B3 hall to lift'),'B3',lobby)
  add(path(parts),code,legs)
  const sight=spec.key==='mmartcase'?places.minervac105[3].slice(0,3):null
  return {spec,sight,face:places[({duana105:'duanvisitor',dfwest:'duana101',dfeast:'duanclobby',duanb211:'dkwarm',duanc101:'dklook',duanc102:'dklane',duanc103:'dkmonitor'})[key]||key][3].slice(3,6),branches:[{stages,lift,total:stages.at(-1).end}]}
}
function museC(model,spec){
  const {leg,join}=walkParts(model)
  const {key,n,id,name,door,route,inside}=museCClasses.find(r=>r.key===spec.key)
  const from=label=>leg('Muse C · '+label)
  const points=join(from('north doors'),from('side stair'),from('gallery'),from('room '+n))
  const signs=[[2,'穿过思廷 C 栋门前的玻璃门'],[6,'经过值班台，在尽头向右转到楼梯'],
    [8,'走上第一段楼梯，经过半层平台'],[12,'继续上楼到二层，向左转'],
    [14,'沿着公告板走到绿色指引牌前'],[door-1,route],[door,'推门进入'+name],[points.length-1,inside]]
  const back=[[2,'穿过玻璃门回到北广场'],[6,'下楼后向左拐，经过值班台'],
    [8,'下完第二段台阶'],[12,'沿扶手下楼，到半层平台后直走'],
    [14,'朝楼梯走，经过墙上的公告板'],[door-1,'沿走廊回到绿色指引牌旁'],[door,'回到门外'],
    [points.length-1,'原路回到'+id+'门口']]
  const stage=strip({points,signs,back,code:'1F–2F'})
  return {spec,face:places[key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function museB(model,spec){
  const {leg,join}=walkParts(model)
  const {key,id,name,label,door,route,inside}=museBClasses.find(r=>r.key===spec.key)
  const from=label=>leg('Muse B · '+label)
  const bend=from('to B214'),gallery=from('far gallery')
  const turn=(lip,n)=>join(bend.slice(0,-1),gallery.slice(0,n),from(lip))
  const way={mb212:from('facing the stair'),mb213:from('next door'),mbguest:from('guest corridor'),
    mb214:bend,mb216:turn('B216 turn',3),mb218:turn('B218 turn',5),mb219:turn('to the terrace',6)}
  const points=join(from('lobby'),from('return stair'),way[key],leg('Muse · '+label))
  const far=door>=20,deck=key==='mb219'
  const signs=[[2,'穿过思廷 B 栋玻璃门'],[5,'经过值班台，在左侧找到上楼的台阶'],
    [8,'走上第一段楼梯，在平台向右转身'],[12,'沿着第二段楼梯上二楼'],
    ...(far?[[16,'走过 B213，沿折角进入长廊']]:[]),
    [door-1,route],[door,'穿过'+(deck?'玻璃门':'木门')+'进入'+name],[points.length-1,inside]]
  const back=[[2,'从玻璃门回到书院站一侧'],[5,'沿着值班台回到门厅'],
    [8,'走下楼梯回到一楼，向左转'],[12,'下到半层平台，在扶手边折返'],
    ...(far?[[16,'转过弯后，经过 B212 回到楼梯口']]:[]),
    [door-1,deck?'出露台后回到长廊，沿闸机旁返回':'出门沿走廊往楼梯口走'],[door,'回到门外'],
    [points.length-1,'沿原路走回'+id+'门口']]
  const stage=strip({points,signs,back,code:'1F–2F'})
  return {spec,face:places[key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function museA(model,spec){
  const {leg}=walkParts(model)
  const {key,id,name,route,inside,via,count,door,suffix}=museAClasses.find(r=>r.key===spec.key)
  const from=label=>leg('Muse A · '+label)
  const bends={art:from('to the art bays'),front:from('along the front corridor').slice(-1),
    end:from('to the counselling room')}
  const room=leg('Muse · '+id+' '+suffix)
  const points=[...from('garden doors to the main corridor'),...(via?bends[via].slice(0,count):[]),...room]
  const signs=[[2,'穿过柱廊下的玻璃门'],[4,'沿着前台走到指示牌下方'],[door-1,route],
    [door,'从 '+id+' 木门进入'+name],[points.length-1,inside]]
  const back=[[2,'从玻璃门走回中庭'],[4,'从走廊回到值班前台'],[door-1,'沿原路走回指示牌旁'],
    [door,'出门回到走廊'],[points.length-1,'从室内回到 '+id+' 门口']]
  const stage=strip({points,signs,back,code:'1F'})
  const face=places[key][3].slice(3,6)
  return {spec,face,branches:[{stages:[stage],total:stage.end}]}
}
function harmoniaA(model,spec){
  const {join,leg}=walkParts(model)
  const {key}=spec,room=key.slice(1).toUpperCase()
  const h=label=>leg('Harmonia · '+label)
  const suffix={ha104:'study aisle',ha105:'bookcases',ha107:'tea table',ha110:'centre aisle'}
  const points=join(h('A entrance and reception'),h('A lobby to rooms'),h(room+' threshold'),h(room+' '+suffix[key]))
  const turn=key==='ha104'?'左':'右'
  const signs=[[2,'穿过柱廊下的玻璃门'],[4,'从前台左手边直走到走廊'],[5,'向'+turn+'转，沿走廊找到 '+room],
    [7,'从木门走进'+spec.title.split(' ')[0]],[points.length-1,{
      ha104:'沿两排白桌中间走向窗边',ha105:'向左走过杂志架，再向右转向书墙',
      ha107:'左转，从坐墩和茶几之间走进去',ha110:'沿笔架与画架中间走过去'
    }[key]]]
  const back=[[2,'从玻璃门回到门外'],[4,'沿着前台走向玻璃门'],[5,'沿走廊走回前台一侧'],
    [7,'从 '+room+' 门口回到走廊'],[points.length-1,'绕开家具，走回入口处']]
  const stage=strip({points,signs,back,code:'1F'})
  const target={ha104:'ha104',ha105:'ha105red',ha107:'ha107',ha110:'ha110ink'}[key]
  const face=places[target][3].slice(3,6)
  return {spec,face,branches:[{stages:[stage],total:stage.end}]}
}
function harmoniaB(model,spec){
  const {join,leg}=walkParts(model),{key}=spec
  const id=key.slice(1).toUpperCase(),h=t=>leg('Harmonia · '+t)
  const hall=h(id+' threshold')
  const points=join(h('inside B to the terrace').slice(0,3),hall,h(id+' inside'))
  const at=hall.length,to=points.length-1
  const signs=[[2,'沿红墙上楼，走到二楼平台'],[3,'往前走，找左手边的栏杆缺口'],[4,'向左走进窗下连廊']]
  const back=[[2,'沿台阶下楼，回到球场旁边'],[3,'走回楼梯口'],[4,'穿过栏杆缺口，向右转']]
  if(id<'B208'){
    signs.push([5,'沿房号牌向左转'])
    if(id<'B206'){
      signs.push([6,id==='B203'?'向右转，来到玻璃隔墙前':'向左进过道，走到 '+id+' 门前'])
      if(id==='B203')signs.push([7,'向左转，走到玻璃隔墙和木门之间'])
    }else signs.push([6,'向右穿过横廊'],[7,'左转，找到 '+id+' 的门牌'])
    back.push([5,'沿房号牌走回连廊'])
  }else signs.push([5,'向右转，找'+(id==='B208'?'左':'右')+'手边的 '+id+' 门牌'])
  signs.push([at+1,'走过木门，进入'+spec.title.split(' ')[0]],[to,{
    hb203:'走到球台短边',hb204:'经过电视柜，走到沙发旁',hb205:'迈上榻榻米，到藤桌前',
    hb206:'向左走，再沿白桌之间的过道往里走',hb207:'沿球台长边往左走，再向右转',
    hb208:'从研讨桌旁走到窗边',hb209:'穿过红白两排活动桌，走向窗边'
  }[key]])
  back.push([at,'从 '+id+' 门前沿走廊回到转角'],[to,'回到 '+id+' 木门外'])
  const stage=strip({points,signs,back,code:'1F–2F'})
  return {spec,face:places[key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function harmoniaC(model,spec){
  const {join,leg}=walkParts(model)
  const {key,id,code,door,route,inside}=cTours.find(t=>t.key===spec.key)
  const lift=model.lifts.find(l=>l.id==='Harmonia C')
  const h=t=>leg('Harmonia · '+t),car=t=>leg('Harmonia C · '+t+' lift threshold')
  const lobby=strip({code:'1F',points:join(h('C entrance to lift'),car('1F')),
    signs:[[1,'朝 C 座门牌左侧的玻璃门走'],[2,'进门经过前台，右转去电梯'],[3,'进电梯，选择 '+code]],
    back:[[2,'沿前台走回玻璃门'],[4,'出电梯左转，返回门厅']]})
  const points=join([...car(code)].reverse(),h(id+' threshold'),h(id+' inside'))
  const last=strip({points,code,
    signs:[[1,'走出电梯'],[door,route],[points.length-1,inside]],
    back:[[1,'回到电梯里，选 1F'],[door,'沿过道返回电梯口'],[points.length-1,'原路走出 '+id]]},null,lobby.end)
  return {spec,face:places[key][3].slice(3,6),branches:[{stages:[lobby,last],lift,total:last.end}]}
}
function harmoniaD(model,spec){
  const {join,leg}=walkParts(model),key=spec.key
  const id=key.slice(1).toUpperCase(),h=t=>leg('Harmonia · '+t)
  const points=join(h('D court to stair'),h(id+' threshold'),h(id+' inside'))
  const [,,,last]=dRooms.find(([n])=>n===key)
  const to=points.length-1
  const signs=[[2,'朝 D 座玻璃大门走'],[3,'进门直走，转向右手边的楼梯'],
    [5,'沿楼梯走上二楼'],[7,'从扶手之间走到楼层通道'],[8,spec.detail],
    [10,'从 '+id+' 门口进去'],[to,last]]
  const back=[[2,'从玻璃门走回外面'],[3,'在楼梯下向左走'],[5,'沿内梯回到一楼'],
    [7,'沿扶手走到楼梯口'],[9,'从 '+id+' 出来回到走廊'],[to,'原路走回木门']]
  const stage=strip({points,signs,back,code:'1F–2F'})
  return {spec,face:places[key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function harmoniaWalk(model,spec){
  const {leg,join}=walkParts(model),path=which=>leg('Harmonia · '+which)
  const climb=spec.key==='harmoniarise'
  const points=climb?join([...path('A entrance and reception')].reverse(),path('A to the steps in B'),
    path('inside B to the terrace'),path('upper landing to C')):
    [...path('main road and A steps'),...join(path('via the wordmark to Haroma'),leg('Haroma · western counter'))]
  const signs=climb?[
    [3,'从玻璃门出去，穿过柱廊'],[4,'走向广场，留意右前方的立字'],[5,'向左走到主路中间'],
    [7,'向餐厅方向直走，经过立字和球场'],[9,'向左转，穿过立柱到楼梯前'],
    [11,'右转，沿红墙上楼'],[13,'走到平台，准备右转'],[14,'向右走过展板背面'],
    [16,'左转绕过长椅，直走到露台中间'],[18,'转向右手红墙下的 C 座门厅']]:
    [[2,'穿过人行道，走到宽台阶上沿'],[5,'下台阶，直走到广场上'],[6,'沿 A 座走过立字'],
     [8,'向右转，沿 B 座柱廊外侧直走'],[10,'直走到红色檐口下，找黄色公告栏旁的门'],
     [13,'从玻璃门进餐厅，走到过道'],[14,'左转到西餐柜台']]
  const back=climb?[
    [2,'从玻璃门回到 A 座内'],[4,'沿广场边缘，朝 A 座正门走'],[5,'在立字前右转'],
    [7,'经过球场，直走到 A 座前'],[9,'从柱间回到主路'],[11,'沿红墙下楼'],
    [13,'沿栏杆向楼梯走'],[14,'绕到展板背面左转'],[16,'往伞桌和展板之间走'],[17,'从门厅回到平台中央']]:
    [[2,'回到祥波正门外'],[5,'走上宽台阶'],[6,'向左转，经过立字去正门'],
     [8,'沿柱廊走向 A 座'],[11,'穿过广场，向立字方向走'],[13,'从柜台回到过道，右转出门']]
  const stage=strip({points,signs,back,code:climb?'1F–2F':'1F'})
  const face=points.at(-1).map((value,i)=>value*2-points.at(-2)[i])
  return {spec,face,branches:[{stages:[stage],total:stage.end}]}
}
function shawMeals(model,spec){
  const {join,leg}=walkParts(model)
  const side=spec.key==='shawjiao',arch=spec.key==='shawarch'
  const up=leg('Shaw dining stair')
  const line=leg('Shaw B · kitchen queue')
  const points=join(up,side?leg('Shaw B · side counter'):arch?join(line,leg('Shaw B · end counters')):line.slice(0,6))
  const signs=[[2,'穿过架空层，走入餐厅楼梯间'],[4,'靠黄色墙一侧转弯上楼'],[7,'到平台掉头，走另一段楼梯'],[10,'上到二楼，在木扶手旁转弯'],
    [13,'从蓝色卷帘旁进入侧厅'],...side?[[15,'沿花箱向小吃窗口走'],[16,'走到现包水饺取餐台']]:
    [[15,'穿过玻璃门，经过木色餐桌'],[17,'在白色长桌前转向红色排队带'],...arch?[[18,'沿队栏走向主厅尽头'],[21,'绕过柱子，走到拱形窗口']]:[]]]
  const back=[[2,'从架空层走回楼下入口'],[4,'向出口走，穿过楼梯间门口'],[7,'转弯下到黄色墙旁'],[10,'沿木扶手下到平台'],[13,'走回蓝色卷帘旁的梯口'],
    ...side?[[16,'从小吃窗口沿花箱走回侧厅']]:
    [[15,'穿过玻璃门，走回侧厅'],[17,'沿墙拐入木桌旁的过道'],...arch?[[18,'沿红色排队带往回走'],[21,'绕过柱子，向红色排队带走']]:[]]]
  const stage=strip({points,signs,back,code:'1F–2F'})
  return {spec,face:places[spec.key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function lingGym(model,spec){
  const {join,leg}=walkParts(model)
  const gym=n=>leg('Ling fitness · '+n),cardio=spec.key==='lingcardio'
  const lawn=leg('Ling · ground-level opening at the west end').slice(1).reverse()
  const points=[...leg('Ling · path through the gate'),...lawn.slice(0,-1),
    ...join(lawn.slice(-1),gym('cross from lawn'),gym('courtyard doors'),gym('beside the treadmills'),
      gym(cardio?'to the windows':'free weights'))]
  const signs=[[2,'穿过道扬门，沿着挡墙走'],[5,'绕过花池，向右转入天井'],[9,'沿草坪走，朝左边的玻璃门靠近'],
    [12,'穿过圆柱之间的双开门'],[15,'进门靠右走，绕过走廊转角'],[18,'从木门进入健身房，左边是紫色前台'],
    [21,'绕过前台盆栽，靠跑步机一侧走'],[25,'沿拼色地胶一直走'],
    [28,cardio?'经过椭圆机，从卧推凳一侧绕过':'走到卧推凳旁，左转绕过力量器械'],
    [points.length-1,cardio?'绕过划船机，走向高窗':'向前走到镜墙前的拉力器旁']]
  const back=[[3,'穿过道扬门回到入口'],[6,'在草坪尽头左转，绕过花池'],[10,'沿着草坪走到天井尽头'],
    [13,'从玻璃门走到天井外廊'],[16,'经过转角往左走到门口'],[18,'从前台旁的木门走出来'],
    [21,'绕开盆栽，经过紫色前台'],[25,'沿跑步机旁过道往前台走'],[28,cardio?'绕过长凳，往橙色地带走':'回到拼色地带，朝右转'],
    [points.length-1,cardio?'从划船机旁走向椭圆机':'沿红色器械旁的过道往回走']]
  const stage=strip({points,signs,back,code:'B1'})
  return {spec,face:places[cardio?'lfwindow':'lfcross'][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function lingWalk(model,spec){
  if(spec.key==='lingfit'||spec.key==='lingcardio')return lingGym(model,spec)
  const {leg}=walkParts(model),path=which=>leg('Ling · '+which)
  const climb=spec.key==='lingup'
  const points=climb?[
    ...path('path through the gate'),...path('ground-level opening at the west end').slice().reverse(),
    ...path('alternating stair to the east landing')
  ]:[
    ...path('left at the portal'),...path('two flights of the garden walk'),
    ...path('C bicycle shelters').slice().reverse()
  ]
  const signs=climb?[[2,'穿过道扬门，直走到挡墙尽头'],[4,'向右转，绕过花池'],[6,'从墙边转入天井'],
    [8,'穿过草坪，朝石阶左边走'],[10,'走到玻璃栏杆一侧'],[14,'沿木座左边的石阶上行'],
    [26,'继续沿绿化带向上走'],[31,'从宽台阶登上连廊']]:
    [[1,'往门前走，左转去林意廊'],[3,'转向右手边的石阶'],[8,'上第一段台阶'],
    [10,'走过平台，靠右沿窄阶上行'],[15,'上平台后转向左前方'],[19,'顺着车棚走到蓝色墙边']]
  const back=climb?[[2,'从道扬门回到门前广场'],[4,'经过花池后左转'],[7,'从天井西侧平走出去'],
    [10,'从草坪左边走向出口'],[16,'沿木座旁边的窄阶向下走'],[26,'靠右侧栏杆下石阶'],[32,'面向草坪，从宽阶右侧下楼']]:
    [[2,'在道扬门前右转，回到广场'],[7,'沿宽阶下至广场'],[10,'从中间平台走向宽阶'],
    [15,'从种植槽旁下石阶'],[19,'沿车棚退回平台']]
  const stage=strip({points,signs,back})
  const face=places[climb?'linglawn':'lingbikes'][3].slice(0,3)
  return {spec,face,branches:[{stages:[stage],total:stage.end}]}
}
function serviceWalk(model,spec){
  const {join,leg}=walkParts(model)
  const approach=join(leg('North court · glazed return beside the store'),leg('Services · shop aisle to Q Hair sign'))
  const hair=spec.key==='qsalon'
  const signs=[[3,'沿超市门前的促销台走，经过深灰色立柱'],[6,'走进玻璃门'],[9,'沿消防箱旁的过道走到 Q 发屋']]
  const back=[[3,'沿促销台回到超市门口'],[6,'穿过玻璃门回到广场'],[9,'从消防箱旁回到玻璃门']]
  let points
  if(hair){
    points=join(approach,leg('Q Hair · interior entrance and chairs').slice(0,4))
    signs.push([10,'粉红立牌右手边是店门'],[12,'穿过玻璃门，走到白色理发椅旁'])
    back.push([10,'向左回到粉红立牌旁'],[12,'从第一组玻璃门出店'])
  }else{
    points=join(approach,leg('Services · Q Hair to laundry doors'),leg('Cleaners · from corridor double doors into laundry'))
    signs.push([12,'在立牌前向右，沿着白墙直走'],[13,'穿过双开门'],[14,'右转，沿柜门走到拐角'],
      [16,'左转，走进下一组双开门'],[19,'沿灯槽往窗边走'],[21,'在粉色立牌前左转进洗衣店'])
    back.push([12,'沿着白墙往 Q 发屋走'],[13,'穿过双开门'],[14,'往左走到转角'],[16,'向右回到横廊'],
      [19,'背对窗户，沿走廊走出双开门'],[21,'从洗衣店出去，往右走'])
  }
  const stage=strip({points,code:'B1',signs,back})
  const face=places[hair?'qstyling':'washdesk'][3].slice(3,6)
  return {spec,branches:[{stages:[stage],total:stage.end}],face}
}
// The school lists the Staff Residence stop and the stair. The route
// between them is inferred from the upper court and west entry imagery.
function duanWalk(model,spec){
  const {leg,join}=walkParts(model)
  const duan=name=>leg('Duan · '+name)
  const stop=duan('stop to visitor glazing at the zebra crossing')
  const court=duan('west visitor glazing to court portal')
  const passage=duan('court portal to stair via east entrance')
  const stair=leg('North court · four flights to Staff Residence 5').slice().reverse()
  const plaza=duan('B1 court to the canteen')
  const shop=model.pickups.get(orders[spec.order-1].shop)
  // The handoff registration may have adjusted the last few centimetres
  // at the counter. Both approaches end at that same revised position.
  const length=leg('Wind · glass entrance to Nanyang counter').length
  const hall=shop.stages.at(-1).points.slice(-length)
  const walk=join(stop,court,passage,stair,plaza,hall)
  const points=viewCounter({points:walk},'wind',shop.handoff).points
  const stage=strip({points,code:'1F–B1',
    signs:[[2,'沿候车栏带走到斑马线'],[5,'从花箱之间过街，走到对面人行道上'],[6,'向左沿人行道走，留意右侧入口'],
      [8,'转向永平西翼的黄色玻璃窗'],[10,'从黄窗旁走到穿堂入口'],[12,'穿过 B 栋，进入内庭'],[14,'沿彩色球场一侧走'],
      [17,'绕过楼角，往 C 栋走'],[21,'穿过架空层，走到台阶上沿'],[31,'沿扶手下四段台阶，到达 B1'],
      [32,'向前走到广场'],[36,'向右穿过广场，走到玻璃门前'],[38,'进餐厅，在过道转弯'],[41,'沿明档走到南洋小筑']],
    back:[[1,'沿候车栏带走回站台'],[4,'沿斑马线过街'],[6,'沿人行道走回斑马线'],[8,'从黄窗旁走回路边'],
      [11,'穿过 B 栋回到黄色玻璃窗旁'],[13,'沿球场走回 B 栋'],[16,'绕过楼角回到内庭'],[20,'沿架空层回到永平中庭'],
      [30,'沿扶手上四段台阶'],[32,'走到大台阶脚下'],[36,'穿过下沉广场'],[38,'穿过玻璃门，走回广场'],[40,'沿档口走回门边']]})
  return {spec,branches:[{stages:[stage],total:stage.end}],face:shop.handoff.look,counter:shop.handoff.face}
}
function activityWalk(model,spec){
  const {join,leg}=walkParts(model)
  const a=name=>leg('Diligentia A · '+name)
  const entry=join(a('from the courtyard'),a('angled three-step entrance'),a('glass corner to activity corridor'))
  const signs=[[1,'穿过中庭，走到黄色转角前'],[4,'走上三级台阶'],[6,'穿过斜向的玻璃门'],[9,'顺着墙边的通道走到走廊']]
  const back=[[1,'穿过砖铺地回中庭'],[4,'沿台阶下到中庭'],[6,'往玻璃门外走'],[9,'从转角回到门厅']]
  let points
  if(spec.key==='a101'){
    points=join(entry,leg('Diligentia A 101 · door'),leg('Diligentia A101 · central aisle'))
    signs.push([11,'左转，找浅绿门框'],[13,'进门后往展板一侧走'],[15,'沿着展板走到长桌旁'])
    back.push([11,'从门口往右转回到走廊'],[13,'从展板旁的绿门出去'],[14,'转身往门口走'])
  }else if(spec.key==='a106'){
    points=join(entry,a('ground floor corridor'),a('turn towards A106'),leg('Diligentia A 106 · door'),leg('Diligentia A106 · bookshelves'))
    signs.push([10,'直走，经过两间活动室'],[11,'到走廊尽头左转'],[12,'向右进阅读室'],[14,'经过挂钟，走到书架旁'])
    back.push([10,'沿长走廊返回门厅'],[11,'左转，走回丁字路口'],[13,'从挂钟旁离开阅读室'])
  }else{
    const door=leg('Diligentia A 109 · door')
    points=join([...entry,door[0]],door,leg('Diligentia A109 · green table'))
    signs.push([10,'直走，经过学习室'],[11,'向左进斯诺克室'],[13,'经过叶纹墙，走到球桌旁'])
    back.push([10,'沿走廊回到门厅'],[11,'从黑板旁的门出去'],[12,'绕过球桌，往门口走'])
  }
  const stage=strip({points,code:'1F',signs,back})
  return {spec,face:places[spec.image][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function bRoomsWalk(model,spec){
  const {leg,join}=walkParts(model),b=name=>leg('Diligentia B · '+name)
  const entry=join(b('from colonnade'),b('ground-floor lobby'),b('gallery'),b('lobby to stair'))
  const room=name=>leg('Diligentia '+spec.key.toUpperCase()+' · '+name)
  const through=room('doorway').at(-1)
  const signs=[[2,'走向黄色横幅下的玻璃门'],[4,'进门左转，从前台旁经过'],[6,'向右走，穿过活动室指示牌下方']]
  const back=[[2,'沿着入口返回柱廊'],[4,'经过前台，向右走出玻璃门'],[6,'穿过指示牌下方回到门厅']]
  let points,code='1F',look=spec.image
  if(spec.key==='b105'){
    const hall=b('across the end lobby')
    points=[...entry,...b('west entry to classrooms'),...hall,through,...room('trophies').slice(1)]
    signs.push([8,'在楼梯前右转'],[9,'左转，沿走廊经过音乐室和形体室'],[11,'右转，寻找 B105 绿门'],
      [12,'左转进陈列室'],[15,'沿展格走到窗边'],[16,'顺着奖杯展台走到另一头'])
    back.push([8,'朝楼梯口走，在楼梯前左转'],[9,'沿走廊走到楼梯旁'],[11,'出门左转，走过交流室'],
      [12,'从绿门回到走廊'],[15,'绕过长桌，走向绿门'],[16,'沿窗边展台原路返回'])
    look='b105cups'
  }else{
    code='1F–2F'
    const landing=b('classroom landing')
    const upstairs=join(b('west staircase'),landing)
    signs.push([8,'走到一楼楼梯脚'],[10,'上楼梯到二楼'],[11,'右转，走到长走廊'])
    back.push([8,'往一楼门厅走'],[10,'沿楼梯回到一楼'],[11,'转向楼梯口'])
    if(spec.key==='b203'){
      const aisle=room('easels')
      points=[...entry,...upstairs.slice(0,-1),room('doorway')[0],through,...aisle.slice(1,-1)]
      signs.push([12,'右转，沿长走廊经过阶梯教室'],[13,'进右手边的黄门'],[14,'向左绕过长案'],[16,'沿画架走到隔断开口旁'])
      back.push([12,'经过阶梯教室，回到楼梯前的走廊'],[13,'从黄门走出素描室'],[14,'沿长案走到门边'],[16,'绕过鼓凳，往黄门走'])
    }else{
      points=[...entry,...upstairs,...b('upper school gallery'),room('doorway')[0],through,...room('study aisle').slice(1)]
      signs.push([12,'左转，继续走到转角'],[13,'右转，经过舞蹈室和阅读室'],[14,'沿二楼连桥走到另一侧'],
        [15,'直走，经过社团室'],[16,'左转，进入学习室'],[18,'沿墙走到窗边'],[19,'绕过单人桌，往黄门方向走'],[21,'转向太阳墙贴，沿过道走到窗边'])
      back.push([12,'向左走回楼梯口'],[13,'走过舞蹈室，在尽头左转'],[14,'过连桥，走向阅读室'],
        [15,'出门右转，直走到连桥'],[16,'走出学习室'],[18,'从窗边绕回黄色房门'],[19,'沿过道往窗边走'],[21,'离开窗边，绕过双人桌'])
    }
  }
  const stage=strip({points,code,signs,back})
  return {spec,face:places[look][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function cRoomsWalk(model,spec){
  const {leg,join}=walkParts(model),c=name=>leg('Diligentia C · '+name)
  const room=name=>leg('Diligentia '+spec.key.toUpperCase()+' · '+name)
  // Turn just short of the reception desk. The stair starts inside the
  // foyer passage. All routes leave it at the same noticeboard.
  const entry=[...join(c('from passage'),c('ground-floor lobby')).slice(0,-1),
    ...c('from foyer to stair').slice(0,-1),...join(c('stair'),c('first landing'))]
  const door=room('doorway')
  const signs=[[2,'从黄色穿堂走进玻璃门'],[3,'往前台走'],[6,'在前台右转，经过活动室指示牌'],
    [9,'沿楼梯上到二楼'],[10,'左转到公告栏旁']]
  const back=[[2,'从玻璃门回到穿堂'],[5,'经过活动室指示牌，左转向前台'],[8,'沿楼梯回到一楼'],[9,'走向下楼的台阶']]
  let points
  if(spec.key==='c203'){
    const [,aisle,window]=room('hanging seats')
    const middle=aisle.map((v,i)=>(v+window[i])/2)
    points=[...entry.slice(0,-1),...door,aisle,middle]
    signs.push([11,'在公告栏右转，往研讨室走'],[12,'左转走进舒心室'],[14,'沿蓝毯走到两张吊椅旁'])
    back.push([10,'转向楼梯口'],[11,'出门右转，往公告栏走'],[13,'从吊椅旁走出舒心室'])
  }else{
    signs.push([11,'在公告栏左转，走到横向走廊'])
    back.push([10,'沿公告栏走回楼梯口'])
    if(spec.key==='c206'){
      points=[...entry,...door,...room('drums').slice(1,-1)]
      signs.push([12,'右转，走向尽头的窗'],[13,'左转进排练室'],[15,'绕过门内的转角'],[16,'走到电子鼓前'])
      back.push([11,'向右转，走回公告栏'],[12,'从门口向右走回路口'],[15,'从鼓组旁绕过转角，走向出口'])
    }else{
      points=[...entry,...c('street bridge'),...door,...room('study tables').slice(1)]
      signs.push([13,'左转，沿连桥走到另一侧'],[14,'经过研讨室门口'],[15,'左转，走进黄色房门'],[18,'绕过第一排书桌，走到过道中间'])
      back.push([11,'从连桥右转走向公告栏'],[13,'出门右转，沿连桥走回另一侧'],[14,'穿过黄门回到走廊'],[17,'绕过书桌，走回门边'])
    }
  }
  const stage=strip({points,code:'1F–2F',signs,back})
  return {spec,face:places[spec.image][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
}
function creatorWalk(model,spec){
  const {join,leg}=walkParts(model)
  const le=name=>leg('Le Tian · '+name)
  const entry=join(le('turn at tactile strip'),le('main entry'))
  const signs=[[1,'走到井盖旁的引导砖转角'],[2,'沿引导砖向右转'],[5,'左转，从雨棚下走进乐天楼']]
  const back=[[1,'从引导砖回到广场'],[2,'沿引导砖走回左侧井盖旁'],[4,'沿走廊穿过玻璃门']]
  const hall=leg('CIDE · entrance from lift')
  if(spec.key==='pitchroom'){
    const points=join(entry,le('to stairs'),le('stair landing 0'),le('second landing'),
      le('stair landing 1'),le('third landing'),hall.slice(2,-1))
    const stage=strip({points,code:'1F–3F',
      signs:[...signs,[7,'进门左转，到楼梯口'],[14,'上两段楼梯到二楼'],[15,'经过二楼转角平台'],[22,'再上两段楼梯到三楼'],
        [25,'从楼梯口右转，沿走廊直走'],[27,'右转走进路演厅']],
      back:[...back,[7,'沿一楼门厅回到入口'],[14,'沿楼梯回到一楼'],[15,'经过二楼平台，往下走'],
        [22,'下两段楼梯到二楼'],[25,'向左沿走廊回楼梯间'],[26,'从路演厅回到走廊']]})
    return {spec,face:hall.at(-1),branches:[{stages:[stage],total:stage.end}]}
  }
  const lift=model.lifts.find(l=>l.id==='Le Tian')
  const lobby=strip({code:'1F',points:join(entry,le('to lift'),le('1F lift threshold')),
    signs:[...signs,[7,'进门后向右，走进电梯厅']],back:[...back,[6,'出电梯后左转，朝入口走']]})
  const room=leg('CIDE · workshop')
  const points=join([...le('3F lift threshold')].reverse(),hall.slice(0,4),room.slice(0,-1))
  const last=strip({points,code:'3F',
    signs:[[2,'出电梯右转，绕过楼层牌'],[5,'向右沿走廊到工作间'],[8,'从玻璃门进屋，走到工作台之间']],
    back:[[1,'走进电梯，回到一楼'],[3,'绕过楼层牌，走向电梯厅'],[5,'沿走廊直走，回电梯厅'],[7,'从左侧玻璃门出去']]},null,lobby.end)
  return {spec,face:room[3],branches:[{stages:[lobby,last],lift,total:last.end}]}
}
export function itinerary(model,spec){
  if(spec.view==='diligentiaa')return activityWalk(model,spec)
  if(spec.view==='dilicentry')return cRoomsWalk(model,spec)
  if(spec.view==='dilibentrance')return bRoomsWalk(model,spec)
  if(spec.key==='duanwind')return duanWalk(model,spec)
  if(spec.view==='hcfront')return harmoniaC(model,spec)
  if(spec.view==='hdfront')return harmoniaD(model,spec)
  if(spec.view==='hbsteps')return harmoniaB(model,spec)
  if(spec.serviceTrip||spec.minervaTrip||spec.duanTrip)return campusTrip(model,spec)
  if(spec.view==='mcfront')return museC(model,spec)
  if(spec.view==='mbfront')return museB(model,spec)
  if(spec.view==='mafront')return museA(model,spec)
  if(spec.view==='hentry')return harmoniaA(model,spec)
  if(spec.key==='haroma'||spec.key==='harmoniarise')return harmoniaWalk(model,spec)
  if(spec.lakeWalk){
    const {stage,desk}=lakeDirections(model,walkParts(model),spec)
    const walk=strip(stage)
    return {spec,branches:[{stages:[walk],total:walk.end}],counter:desk?.face,
      face:desk?.look||places[spec.key][3].slice(3,6)}
  }
  if(spec.interior){
    const branch=interiorBranch(walkParts(model),spec,model,strip)
    return {spec,face:places[spec.look||spec.key][3].slice(3,6),branches:[branch]}
  }
  if(spec.shawTrip||spec.shawWest||spec.sunkenWalk||spec.retailWalk||spec.lowerClinic||spec.capsuleWalk){
    const select=spec.capsuleWalk?capsuleDirections:spec.retailWalk?retailDirections:spec.sunkenWalk?sunkenDirections:spec.lowerClinic?clinicDirections:spec.shawWest?westDirections:shawDirections
    const stage=strip(select(walkParts(model),spec))
    return {spec,face:places[spec.look||spec.key][3].slice(3,6),branches:[{stages:[stage],total:stage.end}]}
  }
  if(spec.view==='shawmeals')return shawMeals(model,spec)
  if(spec.view==='lingportal')return lingWalk(model,spec)
  if(spec.view==='northmarket')return serviceWalk(model,spec)
  if(spec.view==='leTian')return creatorWalk(model,spec)
  if(spec.scenic)return destinationWalk(model,spec)
  const {order,via,key}=spec
  const shop=order?model.pickups.get(orders[order-1].shop):null
  const vantage=counterView(shop,spec.counterView||key)
  const choices=key==='lift'?shop.alternatives:[shop]
  const branches=choices.map(path=>{
    const parts=path?[...path.stages]:[]
    if(via){
      const leg=via==='parceltea'?fromLockers(model,parts[0],spec.join):model.collegeWalks[via]
      parts[0]=approach(leg,parts[0],spec)
    }
    if(key==='deck'||key==='court'){
      const passage=name=>model.walks.find(w=>w.name==='Research A · '+name).points
      const {points}=parts[0]
      const deck=key==='deck'
      const leg=deck?passage('arcade through café to coffee terrace').slice(0,-1)
        :[passage('coffee plaza to ITSO')[1],points[0]]
      const signs=deck?[[1,'走到楼梯下方的玻璃门'],[2,'直走进店'],[3,'右转绕过长桌'],[4,'沿隔屏走到长桌尽头'],[6,'左转去斜吧台']]:
        [[1,'从两顶黑伞之间走到玻璃门'],[2,'穿过门口的深色地垫'],[4,'沿过道去斜吧台']]
      const back=deck?[[1,'从楼梯下回木廊'],[2,'从木廊侧的玻璃门出店'],[3,'左转走到长桌另一侧'],[6,'绕过长桌和方柱']]:
        [[1,'回到庭院入口'],[2,'从黑框玻璃门出店'],[4,'回到庭院一侧的门口']]
      parts[0]={...parts[0],points:[...leg,...points.slice(deck?2:1)],signs,back}
    }
    if(vantage){
      const last=parts.at(-1)
      parts[parts.length-1]={...last,points:[...last.points.slice(0,-vantage.points.length),...vantage.points]}
    }else if(shop?.handoff?.face)parts[parts.length-1]=viewCounter(parts.at(-1),key,shop.handoff)
    const stages=[]
    for(const part of parts)stages.push(strip(part,null,stages.at(-1)?.end))
    return {stages,lift:path?.lift,total:stages.at(-1).end}
  })
  // A visitor stops far enough back to see the fascia. Keep both shop
  // pins on the serving surfaces even when the final camera moves.
  const counter=shop?.desks?.[5]?.face||shop?.handoff?.face
  return {spec,branches,face:vantage?.face||shop?.handoff?.look||counter,counter}
}
