// Links only. No campus photographs are fetched when someone opens a card.
// Each camera stores x,y,z and the yaw of the forward cube face in degrees
// clockwise from world -Z, followed by the common forward pitch and roll.
export const cards=new Map()
const host='https://campusvr.cuhk.edu.cn/assets/resource/prod/5e2i2024703/6cf25uzkcbv/'
export const cube=(id,face)=>host+id+'/imgs/mobile_'+face+'.jpg'
export const university='https://www.cuhk.edu.cn/zh-hans/page/'
export const dining=['大学餐厅名录',university+'181']
export const shops=['大学商业设施',university+'14377']
export const minerva=['厚含生活指南','https://minerva.cuhk.edu.cn/page/81']
const diligentia=['书院环境','https://diligentia.cuhk.edu.cn/page/254']
const windPhoto=['后排实景照','https://www.cuhk.edu.cn/sites/default/files/styles/crop_freeform/public/2026-08/%E4%B8%9C%E8%A5%BF%E5%8D%97%E5%8C%97%E9%A3%8E.jpg?itok=-BssyOrM']
const signPhoto=['牌坊正面照','https://diligentia.cuhk.edu.cn/sites/default/files/inline-images/WeChat%20Image_20221027104238.jpg']
const area=(keys,card,side=0)=>{
  for(const id of keys.split(' ')){
    if(cards.has(id))throw Error('Duplicate source card '+id)
    cards.set(id,{...card,side})
  }
}
function faces(pano,title,eye,tabs,note,sources=[]){
  const shots=tabs.map(([label,caption,,side],i)=>{
    // A few panoramas include the ground but omit the zenith.
    const face=side?'frblud'.indexOf(side):i
    if(face<0)throw Error('Unknown panorama side '+side)
    return {label,caption,url:cube(pano,'frblud'[face]),face}
  })
  const card={title,eye,shots,note,sources}
  tabs.forEach(([,,keys],i)=>{if(keys)area(keys,card,i)})
}
export function sheet(ids,title,note,shots,sources){
  area(ids,{title,note,shots:shots.map(([label,caption,url])=>({label,caption,url})),sources})
}

// Up and down images in the upper campus come from the same calibrated
// panorama as the four horizontal directions. These two sets omit the sky.
faces(92540878,'上园 · 学勤与书院路转盘',[-465.113888,201.238878,-104.44336,55.706889,.077,.214],[
  ['山脊','沿山脚的浅色挡墙在画面下方折向右侧。近处是宿舍屋顶，远处是龙岗的天际线。','upperridge'],
  ['湖畔','树梢后方是湖面。画面下方能看见蓝色网球场、祥波的折角和转盘。','upperlake harmoniaair'],
  ['山谷','草坡沿弯道向山谷延伸，右下方是思廷的白色楼翼。','upperbend museair'],
  ['北区','从学勤和思廷之间穿过书院路。背后是厚含、永平和高层公寓，右下是学勤 B 栋天台。','dormsky north bsky'],
  ['俯看','看转盘、斑马线和路边的两处站台。学勤 A 栋的屋顶分成几排，靠近中庭的一端留有设备区。','collegeair asky busturn roundabout crossroads','d']
],'楼顶按航拍可见的开口、设备区和深色板阵建模。山脊远处的城市和工地为简化轮廓。',[diligentia,dining])
faces(92540879,'上园 · 书院站北侧',[-535.48352,163.3964,-233.1877,-73.0061,-.1313,.1149],[
  ['厚含与永平','高台下是书院站通往厚含的步行口，沿街一层为 B3。B1 的下沉广场在楼群里面。','northfront'],
  ['北门球场','上园门在画面下边缘，山脚挡墙折向球场后方。注意两道绿色场地围网。','courtwall'],
  ['学勤屋顶','来恩上方可见一排排深色板阵，背后是 B 栋和 A 栋围合的院子。','diliair csky'],
  ['思廷一侧','近处是思廷的屋顶。越过书院的草地能看到谷地、球场和拍摄时的工地。','museabove'],
  ['俯看','从下方站台沿思廷一侧向上看。左侧树池斜穿广场，右侧是快递点和车位，画面上方的过街处通往厚含 B3。','stationair teasky museplaza servicecross servicetrees servicebay servicelane servicenorth','d']
],'太清在学勤来恩 C 栋一楼。门朝向和楼内走法来自现场反馈。航拍用于核对路口、楼顶和广场，无法直接看见电梯井。',[shops,minerva,dining])

const studentPlans=['建筑师图纸','https://www.gooood.cn/student-center-chinese-university-of-hong-kong-shenzhen-campus-by-wang-weijen-architecture.htm']

faces(70008552,'学生中心 · 学一门前',[478.500521,61.143,7.935754,-49.509266,-.3487,.4136],[
  ['长窗','黄砖柱之间是两扇宽窗、一扇窄窗，门前的长桌垂直于墙面。','scwindows'],
  ['向荷花池','廊柱包着黄色题联，走廊另一边是遮阳格栅。沿着旗帜走可以去荷花池。','sceast'],
  ['摄影展','从长廊回望下沉广场，右侧是展架和停车处，左边是伞下的餐桌。','scflags scphotos scbenches'],
  ['玻璃门','左边有黄绿题联、方形垃圾箱。正对酒红色墙，向右是横幅下的玻璃门。','canteen scinscription studentsteps scsteps scstepside'],
  ['抬头','入口转角的三面吊旗横过头顶，可以看梁的位置与旗面的朝向。','scflagrow']
],'全景中能认出的题联按原字排版。展板、海报和横幅内容为示意，阴影随场景光照变化。',[studentPlans,dining])
faces(86404084,'悠然居 · 学一水吧',[457.789807,61.159,6.769865,-75.158766,.589,.6828],[
  ['水吧','绿色瓷砖、浅色弧面柜台和落地立牌。水吧斜着面对玻璃门，左手边有热食柜。','scdrinks'],
  ['橙椅','水吧另一端是橙色和黄色的座椅，靠天花的回风口做成一排六角形。','scorange'],
  ['朝入口','立柱上悬着深色屏幕，吊灯下是黄椅，穿过远处的门就到室外廊下。','scscreen'],
  ['黄椅','靠近门窗的一排是黄色座椅，往里走能看到红色座椅。','scyellow'],
  ['抬头','轨道灯平行于柜台，白色灯带平行于过道。两者夹角约 27°。'],
  ['地面','对照地砖的接缝，可以看出这个柜台在大厅里是斜放的。']
],'这里保留全景拍摄时的书亦烧仙草。名录只列出水吧，品牌和陈列可能已有变化。',[dining])
faces(86404085,'悠然居 · 学一餐线',[443.699096,61.132,-2.583832,-48.226866,.2722,.1704],[
  ['餐线','沿浅绿台面可以看到山东菜、江浙菜和小谷同学。窗口各挂两块图片菜单。','youranjulin sclu scjiang scbun'],
  ['回收处','左侧可以看到「港岛记」，右侧是煲仔饭柜台，过道尽头是回收处。','sccasserole sctrays scspicy scroast scoven'],
  ['红椅','红色座椅上方有大小相间的六角形吊顶，旁边是花槽和绿色座椅。','youranju'],
  ['服务台','沿着过道经过绿色座椅，到窄窗前找服务台。另一侧是自选餐线。','scaisle scservice scnoodles scbreakfast scself'],
  ['抬头','排队区的射灯和座位区的六角吊顶在这里交接。'],
  ['地面','灰色地砖标出取餐队列后方的横向通道。']
],'中间几档的顺序参考校方全景。东方宫和杨国福的店名来自名录，两端档口的准确铺位、菜品和排队栏数量仍为估算。',[dining])
faces(70011957,'尚荷轩 · 学二梯口',[460.23773,66.531,12.789189,40.417534,.2622,-.0189],[
  ['红伞','沿露台看向酒红色穿孔板，左手边是餐厅入口，右手边是红伞长桌，尽头另有软帘门。','terrace shxside shxparasol'],
  ['楼梯','从红伞和木格柜之间沿室外楼梯下到一楼，远处能望见下园长廊。','studentlanding'],
  ['西露台','从电梯厅出来可见木格柜。室外的桌椅在两栋楼翼之间，侧面朝路。','shxwest shxstore shxlift studentlift'],
  ['玻璃门','酒红屏风旁有木格柜和立式菜单，黄色墙面里嵌着一宽一窄两扇长窗。','shxdoor'],
  ['抬头','从梯口仰望，围绕天井的墙面有黄砖、浅色石材和酒红穿孔板。','shxsky scthird']
],'楼梯口、外摆与门窗按全景对齐。公开图纸未列出二层平面，平台退距、两侧进深和电梯厅位置为推定。',[studentPlans,dining])
faces(82486939,'尚荷轩 · 学二餐线',[445.938754,66.569,-7.638111,-48.095366,-.3338,-.3164],[
  ['取餐窗','从左向右可见牛肉饭、三及第、哥们铁板饭串烧。招牌底板由小三角孔组成。','shxstalls shxchicken shxbeef shxsoup shxiron'],
  ['粉面','转过柱子是粉面担当。远处的木墙上有一排屋顶形线条。','shxwall shxnoodles'],
  ['黄卡座','餐桌背后是黄色软包长椅，两端有绿植，右边的树形柱向上散开。','shanghexuan'],
  ['盖码饭','顺着黄色桌椅和排队栏之间的通道走，老长沙盖码饭在这一侧。','shxrice shxleft'],
  ['抬头','餐台前的点状射灯和桌椅区的木格栅在过道上方分开。'],
  ['地面','排队柱与桌椅之间有横向通道，直走可以到两侧的窗口。']
],'餐线以校方全景拍摄时为准。门店可能轮换，屏幕菜品和价格不作实时信息。',[dining])

faces(92540950,'来恩 · 太清凉茶',[-465.4715,83.913,-256.61987,-.857],[
  ['临窗座位','浅色圆桌、编织靠背和玻璃窗前的吊轨。展板上的图片取自本模型。','teacafe teaspot teaprints teaposter teaplant teacourt teaglass'],
  ['玻璃门','长窗旁的玻璃双门，门外有树池。留意木饰柱和竖向挂画。','teastart teacar tealane teatree teapatio diligentiatea teaentrance teadisplay teawindow tearoof'],
  ['高脚凳','长窗沿墙布置高脚凳，转角柜台在右侧，走到远端可见庭院斜门。','tealong teagarden teareturn'],
  ['取餐处','柜台转角的货架、木格栅和暖白色台面。后墙的展示架与长窗相对。','teabar teapickup teagallery']
],'校方确认来恩在学勤 C 栋一楼。门朝书院站和快递柜一侧来自实走反馈。外摆与斜门位置为估算。',[shops,diligentia])
faces(82486949,'学勤 B 栋 · 下首层',[-420.07103,79.785,-207.51518,-79.05577],[
  ['乐凯撒','绿色柜台、木色门头、右手边的侧门和靠墙高桌。','dilipizza dilipass dilicafedoor dilistaircourt diliside'],
  ['公共餐区','柱边海报、木色纹理的桌子和靠窗座位。透过玻璃可见室外平台。','dilidining dilibar dilichairs'],
  ['后门','落地玻璃后是下沉广场。门边有长桌，对面是麦当劳的侧墙。','dilidecal dilirear dililane dilisunken'],
  ['麦当劳','黑色格栅顶、取餐红牌和两排桌子。沿餐厅向右走可到乐凯撒。','diliburger dilipickup dilileed diligentialg diligentiafood dilibdoor']
],'两家店同在 B 栋下首层。按实走反馈，从 B 栋右侧的同一部电梯下楼。室外梯和侧门的具体衔接为推定。',[dining,diligentia])
faces(86404086,'永平 B1 · 东南西北风',[-627.00646,93.315,-326.60149,-26.313875,1.003,1.316],[
  ['明档','尝碰面和南洋小筑在同一面墙上。两块灯箱下方有推车、菜单屏和排队柱。','wind winddoors nanyang windnoodle windcounter windkitchen windcart'],
  ['玻璃档口','后厨门右侧的两个玻璃窗口、队列尽头的窗贴和餐区的竖向隔片。靠窗窗口暂以卤味称呼。','windhall windwok windbraise windaisle windglaze'],
  ['就餐区','近处是两张拼桌。看柱上的回收箭头、吊灯和卡座上方的金属栏杆。后排照片从相反方向拍摄。','windseats windbooth windphoto windway windreturn windprivate'],
  ['轻食窗','圆角长窗和洗手池之间留有夹角，水槽上方有一块屏幕。画面为本模型生成的示意。','windsnack windsink']
],'从书院站进厚含 B3，乘梯上 B1 再走过下沉广场。轻食与卤味用的是品类名称。包间布置暂按公共区配色推定。',[windPhoto,minerva,dining])
faces(69983711,'上园北门 · 书院路',[-462.65033,74.8775,-347.18313,-122.329896,-2.4319,-.3684],[
  ['面向校内','门楣上有四个字。左边是黄色外卖柜，路中间是岗亭，右边可见厚含书院。','uppergate gateincised northlockers lockerlane gatebooth gatereturn gateyard'],
  ['校名石','沿坡脚停放的两轮车，石牌后方有围栏。过街线在信号灯和花岛之间。','gatestone gatebikes gatezebra'],
  ['路口花岛','草地退到两排花丛之间。远处的两株树后面是沿路信号灯。','gateflowers'],
  ['外卖柜一侧','走到外卖柜旁的过街线，树冠下有一条步道。','gateside']
],'外卖柜和快递点是两处设施。柜门图案为自绘，门楼和岗亭尺寸按校方航拍、地面全景估计。',[minerva,['新生手册 · 外卖柜','https://osa.cuhk.edu.cn/sites/osa/files/attachments/2023-09/2023%E6%96%B0%E7%94%9F%E6%89%8B%E5%86%8C%E4%B8%AD%E6%96%87%E7%89%8828M%281%29%281%29-Jimmy.pdf#page=28'],['门楼航拍',cube(92540879,'r')]])
sheet('minervabank minervawing minervadeck minervaoverlook','厚含 · 临街露台',
  '楼翼比露台边缘靠里一段。栏杆、柱脚、门窗和露台与挡墙的高差按照片推定。',[
    ['近处楼翼','从空中可见露台转角、花池和退台窗洞，右下角是上园门。',cube(92540879,'r')],
    ['下坡路','从斜上方看厚含、沿路的挡墙，以及快递点旁的球场。',cube(92540878,'l')],
    ['坡脚','从门口仰看校名石、草坡和书院山墙。',cube(69983711,'r')]
  ],[minerva])
sheet('mailcourts mailtennis mailbasket mailbaseline','球场与上园快递点',
  '球场类型依照照片中的球网与篮板。入口宽度、地面标线和场外台阶按比例估计。',[
    ['双球场','快递点后方是沿网球场的树带，右下角有篮球场的红色禁区和白色弧线。',cube(92540879,'d')],
    ['北门一端','画面下方能看到篮架和两道围网，斑马线在上园门外侧。',cube(92540879,'r')]
  ],[['上园全景',cube(92540878,'l')]])
faces(69984771,'厚含与上园快递点',[-570.82488,84.919,-264.68173,-40.777875,-.02,-.75],[
  ['厚含入口','路口正对灰白色铺地。花带右边是厚含 B3 入口，再往右是宽台阶。','minervaroad northstreet minervasplit minervaslope minervagarden minervasecond minervadoor minervajunction'],
  ['上园北门方向','绿色挡墙在左侧。右侧草坡上是紫色快递点，街角有一根弧形路灯。','minervasteps minervatype minervaside gatebank parcelcurve parcelback parcelroad'],
  ['书院站方向','左侧导览牌和蓝色过街标志靠近转角。往远处走到书院站。','minervacross parcelmap stationwind'],
  ['车库一侧','黄色网格线后面有一道人行横道。停车场闸机与 B3 人行入口之间是坡地花带。','minervatunnel minervaisland']
],'地面和航拍照片拍摄时间不同。卷轴用书院近照的杏蓝配色，台阶与路面按航拍绘制。街角导览图由模型重绘。',[minerva,['路口航拍',cube(92540879,'d')],['厚含生活空间','https://minerva.cuhk.edu.cn/page/275']])
sheet('parcel parcellane parceldesk parcellockers parcelroof','上园快递服务点',
  '手册把上园收发室标在学勤旁、水泵房南侧。全景能看到屋顶、紫色侧墙和草坡。柜机数量、收发架与窗口位置为估算。',[
    ['屋顶和街角','浅色长屋顶在较大的灰屋顶西侧，转角有两条斑马线。',cube(92540879,'d')],
    ['街边外墙','全景右边能看到紫色侧墙、格栅窗、浅色屋顶和树下的坡地。',cube(69984771,'r')]
  ],[['入住手册 · 第 37 页','https://harmonia.cuhk.edu.cn/sites/harmonia.prod.dpsite02.cuhk.edu.cn/files/2023-08/%EF%BC%88%E5%B7%B2%E5%8E%8B%E7%BC%A9%EF%BC%89%E7%A5%A5%E6%B3%A2%E4%B9%A6%E9%99%A2%E5%85%A5%E4%BD%8F%E6%89%8B%E5%86%8C-0815_0.pdf#page=37'],shops])
sheet('minervalift minervab1 minervahall minervawayout minervatrees minervabend courtyard northsteps northstair','厚含与永平 · 高差',
  '指南能核实书院站接 B3、餐厅在 B1。电梯位置、层间距及过道转折为估算。',[
    ['中庭广场','从 B3 进厚含，乘梯到 B1 后穿过广场。左边的大台阶通往教职员宿舍站一侧。',cube(69984774,'f')],
    ['沿街店面','站在广场中间看沿街建筑。黑色石材、白色挑檐与树池可作为方向参照。',cube(69984774,'r')]
  ],[minerva,dining])
sheet('sign signwindow signlondon signsouth signrome','通往世界的窗',
  '路牌位于学勤正门左侧，夹在两只木花槽之间。巴黎的尾数不清，伦敦为计算值。带 ≈ 的数字均为近似值。',[
    ['沿街看','朝 C 栋看，蓝色立柱在右侧。留意顶端的窗、双面箭头和两只花槽。',cube(69984247,'f')],
    ['正对牌坊','对照牌坊、路牌与宿舍外墙的相对位置。拍摄年份不同，陈设有变化。',signPhoto[1]]
  ],[diligentia])

const lunaSources=[dining,['英文名录',university.replace('zh-hans','en')+'181']]
faces(69984549,'思廷西侧 · 公共网球场',[-626.24914,88.858,-122.81818,64.3196,0,0],[
  ['思廷 C 栋','从边线看上去，左侧是浅色山墙和两幅竖联，正前方是通向餐厅的台阶。','bluetennis tennisline tennisreverse'],
  ['球网','看网前的中带、两侧网柱，还有远处的书院宿舍。','tennisnet'],
  ['休息席','场边的弧顶雨棚和木条长凳在边网旁边。','tennisrest tenniswalk'],
  ['北侧','沿边线能看到另一端的灯杆和篮球场方向。','tennisentry']
],'网球场高于思廷中庭。高程取自台阶相对关系，西侧步道衔接和围网开口为估算。',[['球场规则','https://www.itftennis.com/media/7221/2026-rules-of-tennis-english.pdf#page=5']])
const collegeBus=['校巴站名','https://polysz.cuhk.edu.cn/en/page/6187']
faces(69984401,'思廷门楼与学勤 A 栋',[-488.692287,83.8,-150.4304,60.542213,-0.577536,-0.458933],[
  ['学勤红心','蓝色立字后有一块「我在学勤很想你」路牌。远处 A 栋的细线字在百叶窗之间。','diliblue diliheart diliawire diliatop'],
  ['学勤侧','白色弯顶下是书院站。斑马线一侧有树篱，另一侧是思廷 A 栋的双幅楹联。','dilistop dilibustag'],
  ['思廷正门','两侧低廊连着 A、B 栋。抬头看黑色挑檐和两盏红灯笼，白色立字在门楼后方。','muse musecanopy musesky musearch musebadge musebanner museletters musepair'],
  ['沿街向北','穿过斑马线看思廷一侧的站台。左侧玻璃上方是成排错开的百叶。','musequeuebus museplate']
],'采用全景拍摄时的布置。蓝牌下沿、站牌时刻表与门柱春联的小字未照录。A 栋楹联同时参考书院报道。',[collegeBus,['思廷楹联','https://polysz.cuhk.edu.cn/zh-hans/node/4623']])
faces(69984403,'思廷书院 · 中庭',[-554.820482,83.806,-139.528301,-85.555957,-0.409888,0.902725],[
  ['C 栋转角','斜路中间有排水沟，抬头能看到 C 栋的双层凹阳台。远处台阶通往网球场。','musecourt museseat musecorner musecrest musestair museclimb musetop'],
  ['草坪与车道','石凳旁有两只小白兔。顺着斜路走，过窄车道就是海月廷门前的铺砖地面。','muselawn museyard musebside museplan'],
  ['回望门楼','左边是 B 栋，右边是 A 栋。两只彩兔和白色立字背对草坪，近处还有一群小兔。','muserabbits musereturngate'],
  ['A 栋尽头','沿木面石凳往前，绿篱另一端可以看到 A 栋外楼梯。','musepatha museaside museasidewest']
],'两张航拍与地面全景共同定位。路宽、草坪边界、盆栽、楼层高度与西端外梯衔接仍是估算值。',[['思廷设施','https://muse.cuhk.edu.cn/page/76'],['思廷院徽','https://muse.cuhk.edu.cn/page/14']])
faces(33712848,'海月廷 · 思廷 C 栋门前',[-576.75568,83.765,-156.76052,-26.1204,.16,.001],[
  ['正门','从长椅前看正门。左边是餐厅名牌，右边是展柜，黑色门框延伸到顶。','musefood museinside musecase museplacard'],
  ['沿窗看','白色楼板下有一排落地窗，地面的排水沟延伸到楼角。','muselane museposts musebox'],
  ['树下坐凳','回头看草坪，木面坐凳在两棵树之间。','musebench'],
  ['另一端','从门口望向室外台阶。对照墙面颜色和地砖的方向。','musepath musewest musedrive']
],'名录确认思廷 C 栋一楼。门前距离、台阶级数与高差按照片估算。柜内物品和公示栏文字为示意。',[...lunaSources,['思廷院徽','https://muse.cuhk.edu.cn/page/14']])
faces(82486950,'海月廷 · 餐厅内',[-590.68341,83.776,-165.32305,63.9826,-.246,.134],[
  ['长桌','两排拼色座椅之间是过道，右侧花槽一直延伸到绿墙前。','museaisle musehall'],
  ['甜品','看绿色拱窗、墙上的屏幕和花槽转角。','musesweet'],
  ['圆桌','过了花槽就是红椅区，靠窗能看见室外。','musetable musechairs musereturn'],
  ['餐线','从左往右能辨出简式料理、潮味和云贵美肴。留意隔离带、绿色立柱和海报架。','musequeue muserice musechao museiron museroast musebasket musebread musepancake musesteak musebaked musenight musemenu museeast']
],'烧腊招牌参考柱旁海报。笼仔面、面包、煎饼、扒餐、焗饭和宵夜见校方名录，窗口位置、次序与示例菜品为推定。',lunaSources)

faces(69984247,'学勤书院 · 门前',[-499.35962,83.763,-178.03166,-35.99577,-.959,.26],[
  ['沿街路牌','两只木花箱夹着蓝色里程牌。看路边的方灯柱、弯曲黄线和排水口。','signroad gatecurve'],
  ['正对牌坊','楹联在内侧两根柱上，蓝色院训在 C 栋，另一块红色竖幅挂在 A 栋架空层。','gate gatewalk diliwire diliwings diligentiac'],
  ['沿 A 栋','从弯道往右看，墙脚的帆船在架空层里面，沿街方向通往书院站学勤侧。','dilimural diligentia'],
  ['对面站台','过马路是书院站的思廷侧。对照白色顶棚、站牌和背后的外墙。','musestop']
],'以门前和主院两个全景相互校正。立柱间距、里程牌与路缘距离是估算值。楹联、花木和标语采用全景拍摄时的布置。',[signPhoto,['学勤院训','https://diligentia.cuhk.edu.cn/page/22']])
faces(69984246,'学勤书院 · 主院',[-452.81127,83.76,-185.22452,173.19423,-.426,.754],[
  ['连桥','穿过黄色墙面之间的通道，抬头能看见三道连桥。右侧沿玻璃窗是树篱与长椅。','diliabench diliaeast'],
  ['回望牌坊','从中庭望向门外。左手是 A 栋架空层和壁画，右手是 C 栋底层的玻璃窗。','gateinside diligatec diliarch courtwalk'],
  ['高架花园','白色柱廊横跨两座庭院。沿红砖路穿过柱廊，另一侧就是喷泉庭院。','court dilicolonnade garden dilifountain'],
  ['A 栋转角','树池在主院边缘，台阶上方的玻璃门与黄色转角相连。','diligentiaa diliaentry']
],'照片可以核对两翼的开口、路面分带和相对方位。柱廊净高、内院尺度、绿篱和座椅的位置由照片估算。',[diligentia])

faces(82486955,'会饮 · 教学综合楼 D 二楼',[838.338601,60.239,-261.157392,130.527934,-0.3801,-0.9578],[
  ['木招牌','会饮的七盏灯排在木招牌下。左端是蛋糕柜，右端是双门冷柜，三块黑板菜单挂在红砖上。','coffee symposium sycake syboards sybrew'],
  ['冷柜','从右侧望向通道口，冷柜旁是浅色墙面。另一边的黑色公告栏与吧台之间留出一条宽走廊。','syfridge sycorridor'],
  ['公告栏','白墙上横贯整条走廊的黑色展板映出吧台的灯光，海报靠近一端。','sywall'],
  ['圆牌','从另一端进入休息区，留意突出墙面的圆牌、绿色吊饰、两段圆弧座与中央盆栽。','syside syseat sybench'],
  ['梁底','深梁之间有明装管线，水平方向的管子穿过前后几格。'],
  ['地砖','浅色方砖铺到柜台前，纵横两方向的砖缝都延伸到通道另一端。']
],'校方名录确认会饮在经管学院办公室对面。尺寸和走廊尽端为估算，海报与菜单另绘。公告栏用本模型的倒影。',[shops])

const teaProject=['学生创业项目','https://tencentlab.cuhk.edu.cn/zh-hans/page/8373']
faces(70006043,'一瓯茶 · 木廊入口',[592.108921,61.165,6.319782,131.341434,-0.2964,0.3679],[
  ['正门','木招牌下的玻璃门只开半边，圆灯箱装在另一侧。门边摆着两块落地展板。','tea acstairs'],
  ['周年橱窗','从玻璃门往右是周年海报、深色圆桌和木椅。能从远端看到招牌的英文部分。','acposter acdeck'],
  ['回望外梯','外梯旁摆着方形花箱，竖向木格栅后面是树和草坪。','acwalk'],
  ['教学楼 D','面向另一侧，沿橱窗和展板走到教学楼门厅。'],
  ['格栅','木廊外沿的格栅、主梁和横向管线。'],
  ['木地板','店外铺的是长条木板，门内换成浅色方砖。']
],'校方两份介绍都把店址写在张灵斌楼一楼楼梯旁。全景中的周年展板按画面另绘，店内看向窗外保留透光效果。',[shops,teaProject])
faces(33712839,'一瓯茶 · 店内',[594.960195,61.213,9.450786,131.582834,0.0991,0.0705],[
  ['点单屏','圆角木吧台上方，左屏展示芒果饮品，右屏是三栏菜单。屏幕映着木廊和玻璃门。柜后是茶桶、吊柜和收纳格。','acregister teamilk'],
  ['沿窗座','取餐口沿吧台向前延伸，另一边是玻璃窗、小桌、吊灯和尽头的高脚凳。','acseat'],
  ['回望正门','隔着黑色门框能看到外面的木地板、楼梯、花箱和格栅。','acglass'],
  ['侧门','垃圾箱旁还有一组玻璃门，墙上是浅色电箱和管线。','acside achall'],
  ['灯轨','吊灯与金属线管裸露在天花板下。'],
  ['砖缝','能从木吧台的弧形转角看出柜台与入口之间的通道宽度。']
],'侧门在照片中可见。它通往教学楼 D 门厅是按平面关系推定的。海报、茶饮和菜单只还原拍摄时可见的布局。',[shops,teaProject])

faces(70006042,'星巴克 · 木廊一侧',[521.737642,60.514,72.653935,130.923034,-0.122,-0.6883],[
  ['梯下入口','外梯横跨店面，圆形标志挂在梁下。玻璃门口有折叠立牌，右边停着电动车。','rawalk raemblem raglass'],
  ['木廊','浅色立柱托着格栅，排水槽贴着栏杆，长条木板一直铺到木廊尽头。','radrain'],
  ['栏杆外','从有竖杆的深色护栏望向草木和外侧通道。','raverge'],
  ['转角','沿另一侧走到连廊转角，右手边可以通往庭院。'],
  ['楼梯','抬头看格栅、楼梯底面和梁格。'],
  ['排水槽','镂空金属盖板沿着木廊延伸。']
],'校方名录确认店址在科研楼 A 首层。模型用原创杯叶图案代替商标图像，柱面海报和门前电动车为示意。',[shops])
faces(33712834,'星巴克 · 两个入口之间',[536.504381,60.578,83.715923,-138.046866,0.0229,0.6541],[
  ['斜吧台','蛋糕柜、点单区和咖啡机沿同一条斜线排列。靠右是方柱，天花下是百叶回风口。','espresso rabrew racake'],
  ['长桌','黄铜色隔屏夹着共享长桌，桌边有两盏小灯和矮圆桌，远处是木廊一侧的入口。','ratable ralamp'],
  ['庭院门','黑框门内有地垫，门扇上方是白色风幕机。玻璃窗外可以看到遮阳伞。','rareturn'],
  ['杯具','两排独立陈列柜中间有过道，尽头是一排靠窗座椅。','ramugs'],
  ['轨道灯','从梁底延伸到窗边的射灯、金属管线和明装灯轨。'],
  ['地面','浅色长砖与玻璃窗对齐，吧台斜着切过砖缝。']
],'斜吧台的角度由两张相邻全景画面的踢脚线估算。菜单、杯具和包装按原有色块及陈列方式绘制。',[shops])
faces(70009399,'星巴克 · 科研楼 A 庭院',[546.723863,60.622,73.152449,-138.999066,-0.2526,0.5123],[
  ['庭院正门','两顶黑伞、两个方花箱之间是通往玻璃门的过道。圆形标志右侧有一排英文立体字。','starbucks racafedoor'],
  ['连廊','架空层通向木廊，沿门厅外侧走能看到廊柱和排水槽。','raoutdoor'],
  ['对面楼翼','庭院从浅色楼翼一侧围合，底层的窗带和上方连续横窗宽度不同。'],
  ['露天桌椅','从店门口沿科研楼 A 的长立面望去，伞下是桌椅和低矮花箱。','raumbrella'],
  ['开口','上方能看到围合庭院的两栋楼和开敞的天空。'],
  ['铺装','庭院的短砖、店内的长砖和木廊各有不同的铺设方向。']
],'两侧全景和同一个店内机位互相对照。开门角度、庭院宽度与花箱位置按照片估算，周围楼翼保留概略体量。',[shops])

// The list runs along the public avenue and through the back portal of
// Administration. Scenes 11 and 20 also look directly down at the path.
const avenuePlans=['设计团队讲解','https://www.archiposition.com/items/20211120090540']
const dedication=['大学十周年','https://10.cuhk.edu.cn/torch-passed']

faces(92540875,'下园 · 十字广场上空',[697.020836,96.878,-151.223752,-48.267066,-0.393,-0.352],[
  ['行政楼','楼顶有草地和种植槽。两翼夹着宽台阶，上方的连桥横跨通道。','admin gardenroof'],
  ['向东','两侧的连廊和树池把视线引向东门。靠右是教学楼 A 的悬挑体量。','axiseast'],
  ['向南','旗台后的小路和树阵沿着另一条轴线延伸。'],
  ['向西','花篮、长草坪和更远处的钟楼在一条视线上。','axiswest axisplan'],
  ['垂直俯视','先找花篮、四个角灯和旗台，再看围绕石台的深色回纹。','axiscross','d']
],'相机在花篮上方。中轴、建筑转角和花篮按实景估算，校外天际线只作远景。',[avenuePlans])

faces(70008852,'中央大道 · 花篮西南侧',[694.876617,61.004,-142.992312,-49.191066,-0.443,-0.0803],[
  ['行政楼','花箱外是车道，过车道再上宽阶。两侧有条幅和深色柱廊。','basketfront adminwalk'],
  ['花篮','篮底是圆形花坛，方台分为三级，四角有白色菱格灯。','basket boulevard'],
  ['旗台','一排旗杆共用长石座，沿石座前的排水槽看向教学区。','axisflags'],
  ['向钟楼','广场接上树荫下的步道，近处有花箱和灯杆。','axis'],
  ['上空','从花篮向上看，右边是教学楼 A，背后能看到旗杆。'],
  ['地砖','方石台两端各有两道回纹，长边各有一道。']
],'花篮和条幅按全景拍摄时的布置重建，未必全年陈列。校徽用原创羽饰代替，部分题字采用短句。',[dedication,avenuePlans])

faces(70040625,'行政楼 · 后山小径',[637.669725,66.867,-205.912958,88.576334,-0.2835,0.6644],[
  ['回看连桥','从黄线台阶向下看，前方的小径和平台在玻璃门边会合。','adminlanding adminway'],
  ['向中轴','连桥下能看到花篮，右侧是架空层和外廊玻璃。'],
  ['红亭','最后一段石阶上方是平路。路在亭子左边转弯，亭前有矮灯。','admintea adminpavilion'],
  ['草坡','草坡上的石头、花丛与支护树木在小径右侧。'],
  ['踏步','看黄线和中间的短平台，能辨认连续几段台阶。',null,'d']
],'路径根据连桥、石阶与亭子的相对位置推算。山坡起伏、石头和植物的个体位置是近似的。',[avenuePlans])

faces(70040613,'行政楼 · 四楼后门',[616.153333,73.951,-180.232502,86.867434,0.1936,0.1559],[
  ['玻璃转角','入口旁是深色矮墙、转角玻璃窗和上方的浅色楼体。','adminnorth'],
  ['观景台','沿石材铺装走到三级矮阶，最外边是一道玻璃栏杆。','adminlookout'],
  ['种植槽','平台往山一侧有花槽和木色挡板。'],
  ['合影墙','白色小方块拼成一面墙，心形和校名缩写集中在一端。','adminyard adminmosaic'],
  ['抬头','上层办公楼挑出玻璃墙，能看到横向窗带。'],
  ['石材接缝','平台上的深色窄条在入口外转折。']
],'校方全景将这里标为行政楼四楼后门。室内过渡楼梯和上层转弯位置为步行模拟推定。',[avenuePlans])

faces(70040614,'图书馆旁道路 · 行政楼坡脚',[599.54847,61.532,-149.955835,-50.404066,-0.132,-0.393],[
  ['朝山','黄虚线往山边延伸，尽头是彩绘斜墙。','libraryroad'],
  ['禁鸣牌','红圈禁鸣牌在坡脚，石缘在车道入口向内弯。'],
  ['停车位','树后依次是停车位、紫色竖幅、路灯和车道分隔岛。','librarybend'],
  ['图书馆侧','过人行道到草坡，有一条横穿树阵的小路。']
],'对照路口形状、车辆与步行道。车位数量、车身颜色和远处景物为近似。',[avenuePlans])

faces(70010815,'中央大道 · 图书馆水院',[604.908058,61.15,-72.285183,-46.249366,0.5695,0.7922],[
  ['水院','水面沿图书馆的折角展开，池唇与路面间有排水沟。','pond poolwalk libcorner'],
  ['行政楼方向','水院外侧是步道，远处能看见行政楼西翼和花箱。'],
  ['草坪','从水边望向支撑树木的金属杆和对面的教学楼。','liblawn'],
  ['西侧步道','中轴和池岸在两排楼之间并行向西延伸。','poolart']
],'水面折角和步道依据全景和总图估算。现场树木、雕塑和陈设的细节存在差异。',[avenuePlans])

faces(70010816,'中央大道 · 草坪',[602.099831,61.16,-46.311084,159.759034,0.4275,0.2],[
  ['教学区','教学楼上部的玻璃与下方的木色遮阳格栅分成两层。'],
  ['西侧连廊','草地的西端能看到连廊和图书馆的斜角。','lawnwest'],
  ['图书馆','横过北侧步道便是水院。树木的支撑杆立在草里。'],
  ['东向','顺着草坪朝花篮广场看，两边的铺装与中轴平行。','lawneast']
],'拍摄点在草坪中。开阔处可供定位的建筑角点较少，取景位置与树列间距为估计。',[avenuePlans])

faces(70009400,'沿山路 · 彩绘墙中段',[496.80141,61.29,-106.333906,-33.344066,-1.31,-0.092],[
  ['画中梯','自行车图案与彩虹字母之间有一段窄梯，墙顶是一排开花灌木。','muralsteps mural'],
  ['车道拐角','沿挡墙向东走，可以看到小雨棚和弯臂路灯。'],
  ['图书馆背面','面向车道的是低层灰色墙体，入口有一小段台阶。'],
  ['西段','彩绘墙顺着山脚延伸，浅色路缘旁有连续的排水沟。']
],'图案重新绘制，保留色带、字母与窄梯。车道、坡顶植被和建筑背面仍为近似。',[avenuePlans])

faces(70009401,'沿山路 · 月洞门外',[459.89542,61.234,-69.500789,-50.238066,-0.314,0.228],[
  ['草坡','挡墙的端头斜切入草坡，坡顶是山林。'],
  ['沿墙','上坡一侧是彩绘，靠楼一侧是步道和弯臂灯。','muralroad'],
  ['月洞门','池后白墙上开了圆洞，可以望到对岸的连廊。','moonwalk moon'],
  ['向西','山脚道路往西延伸，右侧是草坡。']
],'用墙端、路沿和月洞门估计道路位置。树形、门外停车和花盆都按全景概括。',[studentPlans])

faces(70009397,'荷花池 · 旗帜连廊',[498.129903,61.21,-27.396686,-69.595466,0.3258,0.0334],[
  ['学生中心','池塘对岸是白色漏窗和月洞门。左边的灰砖墙有黄色高门洞、内凹平台和红色穿孔板。','lotus lily pondportal'],
  ['图书馆','池岸向内收，树旁摆着长椅。远端是图书馆的高格栅。'],
  ['向下沉广场','从柱廊往下沉庭院看，花边栏杆从两根柱子间穿过。','pondlink'],
  ['国旗连廊','梁下有成对悬挂的旗帜，靠水面一侧留出步行道。'],
  ['岸边','长条砖与靠水一侧的石缘颜色不同。',null,'d']
],'黄门洞位置也参照建筑师的一层平面图。门后空间、上层退台、睡莲数量与局部旗帜为估计。',[studentPlans,avenuePlans])

faces(70040610,'学生中心 · 中轴路口',[507.079987,61.348,35.998448,134.688234,0.0824,-0.0218],[
  ['教学楼','从两面近旗下向教学楼走，前一对廊柱上是浅色图文。','flagwalk gallery'],
  ['林荫道','这边有树阵、黄色消防栓和金属围栏。','treeaxis'],
  ['学生中心','路口迎面两根柱子都是浅色，右柱转角内侧是紫底金字。','columnverse galleryflags'],
  ['向东','沿中央大道望向长草坪与教学区。','galleryview']
],'从连廊十字路口分别看四个方向。柱面图文重新绘制，远处旗帜和不易识别的文字有所简化。',[studentPlans])
