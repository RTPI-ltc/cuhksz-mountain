import {interiorSheets} from './interior-tours.js'
import {lakeSheets} from './lake-routes.js'
import {capsuleSheets} from './capsule-routes.js'
import {retailSheets} from './retail-routes.js'
import {sunkenSheets} from './sunken-routes.js'
import {clinicSheets} from './lower-clinic-routes.js'
import {westSheets} from './shaw-west-routes.js'
import {shawSheets} from './shaw-routes.js'
import {duanTrips} from './duan-routes.js'
import {minervaTrips} from './minerva-routes.js'
import {serviceTrips} from './service-routes.js'
import {museAClasses,museBClasses,museCClasses} from './muse-routes.js'
import {cTours} from './harmonia-tours.js'
import {along} from './pedestrian-path.js'

// The numbers are stops in the real, collision-tested walking paths. A
// sheet selects a continuous part of a path. Adjacent sheets share at
// least one landing. An elevator changes the stage without adding length.
const section=(name,caption,begin,end,from,to,source,level=0,open=false)=>({
  name,caption,begin,end,from,to,source,level,open
})
const doorAfter=i=>({door:i})
const dStair=section('D 座门厅','从平台进入 D 座，进门右转，沿内梯上楼。楼梯位置和房序依据空间推定。',0,7,'平台','楼梯口',null)
const dRoom=(n,label,route,inside)=>{
  const key='hd'+n,id='D'+n
  return [dStair,section('去 '+id,route,7,9,'二楼',id,key),
    section(label,inside,9,-1,'木门','室内',key)]
}
const hClimb=section('沿红墙上楼','沿运动角旁的楼梯上行，走到二楼栏杆的缺口。楼梯上端和房序为推定。',0,3,'红墙','平台','hmat')
const hRoom=(n,i,label,route,inside)=>{
  const key='hb'+n,id='B'+n
  return [hClimb,section('去 '+id,route,3,i,'平台',id,key),
    section(label,inside,i,-1,'木门','室内',key)]
}
const hWelcome=section('祥波 A 座','从彩旗下面的双扇玻璃门进去，保持在接待台左侧，走到后面的走廊。房间相对次序为推估。',0,4,'门前','走廊','hentry')
const hDoor=(i,left=false)=>section('去 A'+i,'向'+(left?'左':'右')+'走，找标有 A'+i+' 的木门。走近后门扇向内打开。',4,7,'走廊','A'+i,'ha'+i)
const square=section('中轴宽阶','从花篮旁过街，经过花箱，沿两段宽台阶上到连桥下。',0,7,'花篮','连桥','basket')
function sharedHall(shop,source){
  return [
    section('学勤牌坊','从书院站过斑马线，顺着学勤一侧的人行道走到牌坊。',0,12,'书院站','牌坊','collegeair'),
    section('B 栋 1F','穿过牌坊和中庭，走进 B 栋右侧电梯厅。麦当劳和乐凯撒共用这部电梯。',12,-1,'牌坊','电梯','collegeair'),
    section('餐厅 LG','在下首层出电梯，沿走廊进共用餐厅。'+(source==='diliburger'?'先到麦当劳取餐口。':'经过麦当劳，在绿色柜台前看招牌。'),0,-1,'电梯',shop,source,1)
  ]
}
const teaRoom=i=>section('太清店内','从朝向书院站的玻璃门进店，经过橱窗和高脚凳，绕到长柜台另一端。',doorAfter(i),-1,'玻璃门','取餐处','teadisplay')
const aEntry=section('进入 A 栋','从学勤中庭沿三级台阶进斜向玻璃门，顺着墙走到一楼走廊。房间位置按全景推定。',0,9,'中庭','转角','diliaentry')
const bEntry=section('进入 B 栋','从柱廊前走向黄色横幅下方的玻璃门。进门先左转，经过前台，再右转到楼梯前。',0,6,'门前','门厅','dilicolonnade')
const bStair=section('楼梯','走上二楼，右转走到长廊。楼梯和楼层连接按现有空间推估。',6,11,'门厅','二楼',null)
const cEntry=section('进入 C 栋','从穿堂内侧的玻璃门进去，在前台右转，沿着墙边走到楼梯前。',0,6,'穿堂','楼梯','diligatec')
const cStair=section('楼梯','上到二楼后向左，走到公告栏前。楼梯和走廊的接法为推定。',6,10,'一楼','公告栏',null)
const serviceEntry=section('超市侧廊','沿促销台走，经过深色石柱。从并排的两组玻璃门进去，经过消防箱，走到 Q 发屋的粉色立牌前。',0,9,'天猫超市','Q 发屋','qmarket')
const cSheets=Object.fromEntries(cTours.map(({key,id,code,door,name,route,inside})=>{
  const source=key==='hc212'?null:key
  return [key,[
    section('C 座大堂','进门后右转乘电梯，选择 '+code+'。电梯位置和房序为推定。',0,-1,'平台','电梯','hcdesk'),
    section('去 '+id,route,0,door,'电梯',id,source,1),
    section(name,inside,door,-1,'门口','室内',source,1)
  ]]
}))
const museSheets=Object.fromEntries(museAClasses.map(({key,id,door,name,route,inside})=>[key,[
  section('A 栋门厅','穿过玻璃门，沿着前台走到指示牌下。门厅、房序和走廊按现有资料推定。',0,4,'柱廊','前台',null),
  section('去 '+id,route+'。',4,door,'前台',id,null),
  section(name,inside,door,-1,'门口','室内',key)
]]))
const museUpper=Object.fromEntries(museBClasses.map(({key,id,door,name,route,inside})=>[key,[
  section('B 栋门厅','从书院站一侧进玻璃门，经过前台找到楼梯。',0,5,'门前','楼梯口','mbplaza'),
  section('折返上楼','走到半层平台，向右折返，再上到二层。楼梯位置按现有空间推定。',5,12,'一楼','二楼',null),
  ...(door>=20?[section('走向长廊','直行经过静思斋、研讨室，在自习室前转入斜向的北翼。',12,16,'楼梯口','转角','mb214')]:[]),
  section('去 '+id,route,door>=20?16:12,door,door>=20?'转角':'楼梯口',id,key),
  section(name,inside,door,-1,'门口','室内',key)
]]))
const museWing=Object.fromEntries(museCClasses.map(({key,id,door,name,route,inside})=>[key,[
  section('北广场入口','推开玻璃门，沿值班台往里走，在转角右转。入口位置按广场照片推定。',0,6,'门前','楼梯口','mbplaza'),
  section('上楼到二层','连续上两段台阶，经过平台后继续直行。楼梯和房间顺序是推断。',6,12,'一楼','二楼',null),
  section('去 '+id,'楼梯口左转，走到绿色指引牌前。'+route,12,door,'楼梯口',id,key),
  section(name,inside,door,-1,'门口','室内',key)
]]))
const serviceSheets=Object.fromEntries([...serviceTrips,...minervaTrips,...duanTrips].map(({key,from,legs,lobby})=>{
  const pages=(steps,start,level)=>steps.map(([end,name,caption,,to,source],i)=>
    section(name,caption,i?steps[i-1][0]:0,end,i?steps[i-1][4]:start,to,source,level))
  return [key,lobby?[...pages(lobby,from,0),...pages(legs,'B2 电梯',1)]:pages(legs,from,0)]
}))
const sheets={
  ...shawSheets(section),
  ...westSheets(section),
  ...sunkenSheets(section),
  ...retailSheets(section),
  ...capsuleSheets(section),
  ...lakeSheets(section),
  ...interiorSheets(section),
  ...clinicSheets(section),
  ...serviceSheets,
  ...museWing,
  ...museUpper,
  ...museSheets,
  ...cSheets,
  hd202:dRoom(202,'自习室','上完楼梯向左转，找到 D202。','从白桌旁走到临山的落地窗前。布置为推定。'),
  hd206:dRoom(206,'形体室','上完楼梯向右转，沿木扶手走过琴房和排练室，到形体室门口。','经过镜面包柱，沿把杆和绿植之间的木地板走向镜墙。'),
  hd207:dRoom(207,'乐队排练室','上楼后向右，经过两间琴房，从 D207 木门进去。','从音箱和数码钢琴中间走到电子鼓前。'),
  hd208:dRoom(208,'钢琴室','上楼后向右转，沿走廊走到第二间钢琴室。','从木门走进琴房，注意右边的谱架和红色琴罩。'),
  hd209:dRoom(209,'钢琴室','上楼向右转，在自习室隔壁找到 D209。','走到立式钢琴旁，布局参照相邻琴房推定。'),
  hb203:hRoom(203,8,'美式桌球室','走到长廊尽头，在玻璃隔墙前左转，沿内侧过道走到球杆架旁。','沿桌边往前走，转到球台短边。'),
  hb204:hRoom(204,7,'学生活动室','过窗下连廊，靠左进入内廊，再向左转到电视室门口。','绕过电视柜，朝窗边的棕色椅子走。'),
  hb205:hRoom(205,7,'静思斋','从房号牌走到十字口，向左转，找左手边 B205 的木门。','穿过门内换鞋区，迈上榻榻米。'),
  hb206:hRoom(206,8,'自习室','过房号牌后左转再右转，沿玻璃隔墙走到自习室。','进门后向左转，沿白桌中间的过道看向窗外。'),
  hb207:hRoom(207,8,'乒乓球室','过房号牌后左转再右转，绕过转角，在玻璃隔墙前找 B207。','沿着球台长边走到另一端，再向右转。'),
  hb208:hRoom(208,6,'研讨室','穿过窗前长廊，在尽头右转，从左手边进门。','沿研讨桌端部走向窗边。桌椅布置为推定。'),
  hb209:hRoom(209,6,'学生活动室','穿过窗前长廊，右转后进右手边的房间。','从红白两排桌边走向窗户。布置参照相册推定。'),
  ha104:[hWelcome,hDoor(104,true),section('白色自习桌','从两排课桌之间走到窗边。自习室内的布置参照书院相册推定。',7,-1,'木门','落地窗','ha104')],
  ha105:[hWelcome,hDoor(105),section('转角书墙','向左走过杂志架。向右转，到红色座椅围合的拼桌边。',7,-1,'木门','阅读角','ha105red')],
  ha107:[hWelcome,hDoor(107),section('沙发与茶几','向左经过蓝色和橙色坐墩，走到茶几旁。',7,-1,'木门','茶几','ha107tea')],
  ha110:[hWelcome,hDoor(110),section('毛笔架与画架','向前走，两排桌子中间的过道直通落地窗。工作室房号按手册和活动通知标为 A110。',7,-1,'木门','笔架','ha110ink')],
  haroma:[
    section('正门台阶','从路边走下宽台阶，沿着 A 座经过草坪前的立字。',0,6,'人行道','广场','harmoniagate'),
    section('沿 B 座直走','向右转，对准香波餐厅红色檐口。路的左边是 B 座，右边是运动角。',6,10,'广场','公告栏','haroma'),
    section('进香波餐厅','从黄色公告栏右侧的玻璃门进去，向左转到西餐柜台。桌椅和档口位置为推估。',10,-1,'公告栏','西餐柜台','hboard')],
  harmoniarise:[
    section('从 A 座到 B 座','出玻璃门走向广场，向左绕过立字后，沿 B 座柱廊外侧前行。',0,7,'A 座门厅','运动角','harmonia'),
    section('柱后红梯','在球场左转，从柱间走进架空层。沿墙上楼，直走到展板背面。',7,13,'运动角','上层平台','hmat'),
    section('平台与 C 座','右转绕开花槽。沿着长椅朝露台中央走，再转向红墙下的 C 座门口。平台间的转角为推定。',13,-1,'上层平台','C 座门口','harmoniac')],
  ...Object.fromEntries(['shawjiao','shawhall','shawarch'].map(key=>[key,[
    section('逸夫 B 座楼下','穿过架空层，找到餐厅指引。进入门厅后往黄色墙一侧转。',0,4,'架空层','楼梯间','shentrance'),
    section('沿扶手上二楼','在半层平台掉头。上到二楼后，从蓝色卷帘边进入侧厅。',4,12,'楼梯间','侧厅','shawcafe'),
    ...key==='shawjiao'?
      [section('侧厅小吃窗口','从圆桌旁转向花箱，沿花箱走到小吃窗口。水饺取餐位置为游戏设定。',12,-1,'圆桌','水饺窗口','shslot')]:
      [section('穿过玻璃门','找到写着逸帆风顺的门额。穿过玻璃门后经过木桌，进入主厅。',12,15,'侧厅','木桌','shglass'),
       section('白色餐桌旁','转过墙角，走向长桌旁的红色排队带。',15,17,'木桌','排队带','shawhall'),
       ...key==='shawarch'?[section('主厅尽头','沿排队带一直往前，绕过方柱到达拱形窗口。',17,-1,'排队带','拱形档口','shawarch')]:[]]
  ]])),
  ...Object.fromEntries(['lingfit','lingcardio'].map(key=>[key,[
    section('从道扬门进天井','沿挡墙走，从花池旁转进天井西端。',0,6,'道扬门','天井','lingportal'),
    section('外廊双门','沿草坪行至圆柱之间的玻璃门，门位按天井全景建模。',6,12,'天井','玻璃门','lfglass'),
    section('走进 B1','外廊到前台的门厅接法为推定。向右转两次，木门后是健身房。',12,18,'玻璃门','木门','lfdesk'),
    section('绕过紫色前台','在前台旁绕过绿植，沿着一排跑步机走。',18,25,'木门','拼色地胶','lfrun'),
    key==='lingcardio'?
      section('走向高窗','经过卧推凳，沿椭圆机一侧走向尽头的窗户。',25,-1,'拼色地胶','高窗','lingcardio'):
      section('走向镜墙','绕过酒红坐垫一侧的器械，在镜前的拉力器旁停下。',25,-1,'拼色地胶','拉力器','lingfit')]])),
  lingup:[
    section('牌楼下','面向题字穿过道扬门，沿挡墙走，过转角后右转。',0,5,'道扬门','西侧转角','lingportal'),
    section('天井草坪','从低廊旁边转入天井。沿草坪向东走，门框和灯柱在身后。',5,10,'西侧转角','看台左侧','lingwalls'),
    section('登上看台','沿玻璃栏杆和种植槽之间的石阶上行，最后几级转向宽阶中间。',10,-1,'看台左侧','空中连廊下','linglawn')],
  lingcycle:[
    section('林意廊','在道扬门前向左转，沿花池走两段台阶到上方平台。',0,15,'道扬门','平台','linggarden'),
    section('车棚一侧','走到自行车停车区，沿车棚直行至蓝色墙带一侧。',15,-1,'平台','C 栋车棚','lingbikes')],
  qsalon:[serviceEntry,
    section('Q 发屋','从立牌右边的玻璃门走进店内，绕开接待台。镜台和座椅位置为推定。',9,-1,'店门','理发椅','qinside')],
  cleaners:[serviceEntry,
    section('内街长廊','在立牌前右转。走过第一组双开门，向右转到另一条走廊。全景没有拍到中间的转弯，这段走法为推定。',9,16,'Q 发屋','双开门','qpath'),
    section('美家洁','走过双开门，朝窗前粉色立牌直走。左转进店，到黄线旁。',16,-1,'双开门','洗衣柜台','laundry')],
  c203:[cEntry,cStair,
    section('舒心室','右转到 C222 研讨室前，进左手边的舒心室，停在蓝色圆毯旁。',10,-1,'公告栏','C203','c203seat')],
  c206:[cEntry,cStair,
    section('排练室','左转，沿公告栏走到路口再右转。进排练室，绕过转角走到电子鼓前。',10,-1,'公告栏','C206','dilic206')],
  c215:[cEntry,cStair,
    section('二楼连桥','在公告栏左转。到路口后再向左，沿穿堂上方的连桥走到另一侧。',10,14,'公告栏','门口',null),
    section('学习室','进左手的黄门，绕过第一排书桌，停在两排课桌之间。',14,-1,'黄门','C215','dilic215')],
  b105:[bEntry,
    section('一楼走廊','在楼梯前右转，沿走廊经过音乐室、形体室，到尽头向右。',6,11,'楼梯','门前','dilib107'),
    section('陈列室','走进绿门，绕过长桌，走到蓝白圆形图案下的奖杯展台。',11,-1,'绿门','B105','b105cups')],
  b203:[bEntry,bStair,
    section('素描室','右转经过阶梯教室，走进 B203。从长桌前绕向画架，停在活动隔断旁。',11,-1,'楼梯口','B203','dilib203')],
  b226:[bEntry,bStair,
    section('二楼连桥','在长走廊尽头右转，经过画室、阅读室，沿连桥走到另一侧的学习室。',11,15,'楼梯口','学习室','dilib223'),
    section('学习室','穿过黄色门框，沿墙到窗边，再绕过单人桌，往小太阳墙贴旁的座位走。',15,-1,'黄门','B226','b226sun')],
  a101:[aEntry,section('活动室','在转角左转，进入展板一侧的绿门，顺着一排展板走向折叠长桌。',9,-1,'转角','A101','a101boards')],
  a106:[aEntry,section('阅读室','走廊尽头左转，从浅绿门框走到挂钟旁，沿浅木书架往里走。',9,-1,'转角','A106','a106stacks')],
  a109:[aEntry,section('斯诺克室','沿走廊经过学习室，向左走进球房，顺着叶纹墙往窗边走。',9,-1,'转角','A109','dilia109')],
  tea:[
    section('过街','沿思廷一侧走，在岔口过斑马线，朝快递柜走。',0,12,'书院站','快递柜侧','stationair',0,true),
    section('C 栋 1F','从快递柜一侧沿来恩通道走。太清在一楼，门朝书院站和快递柜。',12,doorAfter(17),'快递柜侧','太清正门','tealane'),
    teaRoom(17)
  ],
  parceltea:[
    section('快递柜','从取件窗口和柜机之间出发，往雨棚外直走，穿过车道到车位后方。',0,5,'快递柜','车位旁','parcellane',0,true),
    section('来恩通道','向左转，走在楼和车位之间。太清在来恩 C 栋一楼，门朝快递点这一侧。',5,doorAfter(12),'车位旁','太清正门','tealane'),
    teaRoom(12)
  ],
  burger:sharedHall('麦当劳','diliburger'),
  pizza:sharedHall('乐凯撒','dilipizza'),
  duanwind:[
    section('站台过街','走到候车栏带尽头，从花箱之间过斑马线，沿人行道走向西翼的黄窗。',0,8,'教职员宿舍站','西翼黄窗','duanqueue',0,true),
    section('永平内庭','从访客中心沿黄窗走，穿过 B 栋后绕过彩色球场，经过 C 栋架空层。',8,21,'西翼黄窗','大台阶','duanarcade'),
    section('大台阶','沿两道扶手之间下四段台阶，向右穿过 B1 的下沉广场。',21,doorAfter(36),'台阶上沿','餐厅门口','northstair'),
    section('餐厅 B1','穿过玻璃门，转到明档前的过道，走到南洋小筑灯箱下。',doorAfter(36),-1,'餐厅门口','南洋小筑','nanyang')
  ],
  wind:[
    section('过街','从思廷一侧往上园快递点走，沿路口转弯，第二次过街才到厚含一侧。',0,19,'书院站','厚含路口','stationair',0,true),
    section('厚含 B3','沿弧形花池走进厚含，这一层是 B3。进电梯后选 B1。',19,-1,'路口','电梯','minervacross'),
    section('广场 B1','从 B1 出电梯右转，穿过玻璃门后左转，绕过树池，走过下沉广场。',0,doorAfter(6),'电梯','餐厅门口','winddoors',1),
    section('餐厅 B1','从广场穿过玻璃门进入东南西北风，沿过道走到南洋小筑。',6,-1,'广场','南洋小筑','nanyang',1)
  ],
  muse:[
    section('思廷中庭','沿站台走到思廷正门，穿过大门走向中庭的 C 栋。',0,14,'书院站','思廷 C 栋','stationair'),
    section('海月廷 1F','沿一楼转向右侧，穿过两扇玻璃门，向左走到云贵美肴。',14,-1,'中庭','云贵美肴','musefood')
  ],
  lockers:[
    section('快递点','从思廷这一侧走到上园快递点，在第一条斑马线过街。',0,16,'书院站','快递点','stationair',0,true),
    section('北门坡道','留在快递点一侧，顺球场旁的人行道下坡。黄色外卖柜就在岗亭旁。',16,-1,'快递点','外卖柜','northlockers',0,true)
  ],
  first:[
    section('黄墙入口','面向学生中心，沿着黄砖外墙走到一楼的玻璃门。',0,doorAfter(3),'广场','学一正门','canteen'),
    section('学一 1F','进门左转，沿水吧和绿色柜台之间的通道走到餐线，再右转。',doorAfter(3),-1,'玻璃门','港岛记','canteen')
  ],
  second:[
    section('室外楼梯','从广场走向学生中心，沿左侧外梯上到二楼露台。',0,5,'广场','二楼露台','studentsteps'),
    section('学二 2F','在露台右转进尚荷轩，沿卡座旁的过道走到餐线左端。',5,-1,'露台','盖码饭','studentlanding')
  ],
  lift:[
    section('电梯 1F','在学二室外楼梯左侧进电梯厅，走入轿厢后选 2F。',0,-1,'广场','电梯','studentsteps'),
    section('露台 2F','出电梯向右，沿露台走到尚荷轩入口。',0,doorAfter(5),'电梯','学二入口','studentlanding',1),
    section('学二 2F','从二楼进门，沿卡座旁的过道走到餐线，再走到左端的盖码饭窗口。',doorAfter(5),-1,'正门','盖码饭','studentlanding',1)
  ],
  cup:[
    section('下首层','从张灵斌楼下首层进入，走两段楼梯到一楼。',0,5,'下首层','一楼','acwalk'),
    section('一楼长廊','上楼后沿一楼长廊直走，在尽头转向一瓯茶。',5,7,'楼梯口','转角','acposter'),
    section('一瓯茶','拐过走廊的转角，穿过玻璃门走到店内。',7,-1,'转角','一瓯茶','tea')
  ],
  symposium:[
    section('东侧楼梯','从教学综合楼 D 座东侧走近入口，沿台阶上二楼。',0,4,'东侧','二楼','sycorridor'),
    section('会饮 2F','上楼沿回廊转过侧墙，进门后走到木色吧台。',4,-1,'回廊','吧台','coffee')
  ],
  court:[section('庭院正门','从两顶黑伞中间进玻璃门，走过深色地垫，沿过道到斜吧台。',0,-1,'庭院','吧台','starbucks')],
  deck:[section('木廊侧门','从室外楼梯下进门，贴着隔屏绕过长桌，向左走到斜吧台。',0,-1,'木廊','吧台','rawalk')],
  pavilion:[square,
    section('后山小径','从连桥旁穿过平台，沿石阶和山径上行到红亭。',7,-1,'连桥','红亭','adminpavilion',0,true)],
  portrait:[square,
    section('楼内楼梯','穿过连桥下方的架空层，向左进楼，沿两段楼梯上行。楼梯位置为推定。',7,13,'连桥','楼梯出口','adminnorth'),
    section('屋顶平台','右转出玻璃门，走到开阔的平台上，再右转走到合影墙。',13,-1,'楼梯口','合影墙','adminyard')],
  workshop:[
    section('门厅 1F','从引导砖转角进门，往右走进电梯，选 3F。电梯位置按建筑空间推定。',0,-1,'广场','电梯','leTian'),
    section('工作间 3F','出电梯后绕过楼层牌，沿走廊向右，从玻璃门进入工作间。',0,-1,'电梯','工作台','cide',1)
  ],
  pitchroom:[
    section('门厅 1F','沿黄色引导砖进楼，左转走到楼梯前。',0,7,'广场','楼梯','leTian'),
    section('楼梯','向上走两段，经过二楼平台后再上两段到三楼。楼梯和走廊为推定布局。',7,22,'一楼','三楼','cideentry'),
    section('路演厅 3F','走到三楼廊道，向右经过电梯厅，转进摆有折叠凳的路演厅。',22,-1,'楼梯','木阶前','cidesteps')
  ],
  shawpatio:[
    section('院徽下的公告栏','从路口出发，沿着 C 座西墙走。右边先是活动栏，前方是黄色高门洞。',0,4,'路口','C 座','shawboard'),
    section('从 C 座进庭院','向右穿过整座门洞，走到天井另一侧，绕过方柱找到楼梯。',4,9,'门洞','楼梯','shawcgate'),
    section('二层平台','沿较窄的梯段直上，中间有一小段平台。梯位按建筑剖面推定。',9,13,'地面','二层','shawcourtsteps'),
    section('三层天井','在平台上向右转身，继续上到三层。从花池旁回望有退台的宿舍楼。',13,-1,'二层','庭院','shawroofwalk')],
  shawpromenade:[
    section('路口与正门','从公告栏前出发，走过花箱之间的空隙，沿铺地经过书院正门。',0,4,'路口','正门','shawentry'),
    section('逸夫 A 座外','正门在身后，沿广场走到靠近 A 座的花园转角。',4,8,'正门','花园','shawturn'),
    section('草坪边的路','沿着白色围栏往前走，留意花坛里的黄色路牌和两侧铺地的分界。',8,10,'花园','林荫道','shawmarker'),
    section('穿过树荫','台阶另一侧是下沉庭院。沿缓坡走到彩旗下面，草坪在前方。',10,-1,'林荫道','旗廊','galleryview')],
  shawball:[
    section('左场中圈','走到中圈后向右拐，避开灯杆，穿过两场之间的红色区域。',0,3,'左场','灯杆','lowercircle'),
    section('跨到另一场','走过第二片中圈，朝书院方向穿过禁区，右转到场地边线。',3,7,'灯杆','场角','lowerlights'),
    section('围网侧门','沿边线回到球场中线附近，从网下开口走出去，回头望向书院。',7,-1,'场角','侧门','lowerback')],
  tucafe:[
    section('连桥下的楼梯','朝楼梯方向走过贴有海报的柱子。排水槽沿着木廊通向咖啡店。',0,3,'连桥','楼梯旁','tustairs'),
    section('楼梯下的玻璃门','继续沿木廊走，靠右转向门口，进店后走到长桌边。木廊连接为推定。',3,8,'木廊','长桌','rawalk'),
    section('走到咖啡庭院','沿长桌绕到另一侧，推开玻璃门，走向庭院里两顶黑伞。',8,-1,'长桌','庭院','starbucks')],
  librarylawn:[
    section('从学生中心出发','朝图书馆一侧走。左手是挂着彩带的栏杆，右手是长草坪。',0,4,'旗廊','草坪','galleryview'),
    section('草坪和树池','走过石台旁边的草坪，正前方是两根颜色不同的廊柱。',4,8,'草坪','对联柱','lawnpier'),
    section('沿图书馆前行','经过紫色柱子后左转。沿格栅下的廊道往荷塘走。',8,14,'对联柱','廊角','lawnscroll'),
    section('从旗廊到水边','沿横向连廊继续走，右转穿过柱间，池塘在前面。',14,-1,'廊角','荷塘','lotus')],
  pond:[section('沿池岸','从国旗连廊走到水边后右转。睡莲在左侧，顺学生中心外墙走到黄色高门洞。',0,-1,'连廊','黄门洞','lotus')]
}
// A door is often between two waypoints. Intersect the walking segment
// with the opening on the current storey, preserving the walked length.
function distanceAt({points,lengths},stop,thresholds){
  if(Number.isInteger(stop))return lengths.at(stop)
  const i=stop.door,a=points[i],b=points[i+1]
  for(const {p,angle,width} of thresholds){
    const c=Math.cos(angle),s=Math.sin(angle)
    const normal=q=>(q[2]-p[2])*c-(q[0]-p[0])*s
    const t=normal(a)/(normal(a)-normal(b))
    if(!(t>=0&&t<=1))continue
    if(Math.abs(a[1]+(b[1]-a[1])*t-p[1])>.35)continue
    const x=a[0]+(b[0]-a[0])*t-p[0],z=a[2]+(b[2]-a[2])*t-p[2]
    if(Math.abs(x*c+z*s)<=width/2)return lengths[i]+(lengths[i+1]-lengths[i])*t
  }
  return lengths[i+1]
}

export function mapSheets({spec,branch,counter,thresholds=[]}){
  const {stages,total}=branch
  const pages=sheets[spec.key].map(part=>{
    const stage=stages[part.level]
    const a=distanceAt(stage,part.begin,thresholds),b=distanceAt(stage,part.end,thresholds)
    const middle=stage.points.filter((p,i)=>stage.lengths[i]>a&&stage.lengths[i]<b)
    return {...part,a,b,distance:b-a,paths:[[along(stage,a),...middle,along(stage,b)]]}
  })
  if(counter&&spec.key!=='cup')pages.at(-1).target=counter
  const from=spec.from,to=spec.title.split(' · ')[0]
  const source=spec.view==='stationwind'?'stationair':pages.find(p=>p.source)?.source
  return [{name:'全程',caption:spec.detail+'。'+(stages.length>1?'虚线表示乘梯后的步行段，里程不含电梯。':'点选路段，查看门口和沿途细节。'),
    from,to,open:true,source,target:pages.at(-1).target,distance:total,paths:stages.map(s=>s.points)},...pages]
}

export function mapSection(pages,hint){
  if(hint.wrong||hint.flight)return 0
  const active=pages.findLastIndex(p=>p.level===hint.level&&p.a<=hint.at+.04&&p.b>=hint.at-.04)
  if(hint.waiting)return active
  return hint.at<.5&&!hint.back?0:Math.max(0,active)
}
