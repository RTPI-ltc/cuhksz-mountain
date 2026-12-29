// The two approaches are vertically separate. The underpass stays at
// road level while the main route goes up the first flight onto the bridge.
const group='东门草坪与逸夫入口桥'
const map=['https://www.cuhk.edu.cn/zh-hans/page/4908','校园地图']
const opening=['https://uac.cuhk.edu.cn/event/652','逸夫国际会议中心大礼堂及音乐厅']
const cover='East lawn · inspection cover'
const climb='East lawn · gallery stairs'
const outside='East lawn · to the gallery'
const crossing='East lawn · crossing'
const bridge='Shaw centre · bridge steps'
const into='Shaw centre · from the bridge into the lobby'
const west='Shaw centre · glass and travertine'
const east='Shaw centre · towards the trees'
const toBridge=[
  [1,'树池之间','走到两列深色边线之间的铺石路上。','沿铺石路回到草坪中央。','石径','egpath'],
  [3,'石阶下方','沿石径走过两排树池，穿过车道，停在石阶前。','从石阶下穿过车道，沿两道深色边线回到树池旁。','阶下','sisteps']
]
const up=[
  [2,'桥头石阶','从两边扶手之间上桥。','下桥后沿石阶走回车道边。','桥头','sisteps'],
  [3,'玻璃护栏','沿桥面走到行政楼两条长幅正对的位置。','沿桥面向草坪走，回到石阶上方。','桥中','conference']
]
const stair=[
  [1,'草坪边缘','走到草坪外沿，左侧是有支架的树。','面向逸夫正门，走回草坪。','草坪边','egcourt'],
  [3,'直梯下方','面朝外廊往右走，绕过圆柱和展板，再左转到梯脚。','离开梯脚，从圆柱右侧出外廊，到草坪边。','梯脚','egflight']
]
const stairs=[
  [1,'第一阶','从扶手之间走近第一阶。','沿廊下走到梯脚前的空地。','梯脚','egflight'],
  [4,'二楼平台','顺着白色栏板登上直梯。','从玻璃栏杆之间走下通廊的直梯。','二楼','egdeck']
]

export const greenTours=[
  {group,record:map,note:'树池尺寸、展板内容和外梯上方的通廊按全景推定',starts:{
    egcourt:['东门前草坪','草坪侧'],egflight:['教学楼廊下','地面–二楼'],
    egwest:['草坪中央','中央大道'],egspan:['草坪中央','连廊侧']
  },routes:{
    egpole:['走到灯柱下','沿检修盖走到花树旁','egwest',[cover],[
      [1,'排水格栅','朝中央大道走，停在格栅前。','从格栅旁回到草坪中央。','格栅','egsod'],
      [2,'检修盖','走过格栅，看左前方的浅色方盖。','从检修盖旁走回格栅。','方盖','egcover'],
      [3,'草坪转角','向右转，走到灯柱和石凳前。','背离灯柱，走向检修盖。','灯柱','egpole']]],
    egletter:['草坪看连廊','朝横幅走到靠近东门的一端','egspan',['East lawn · to the gold screen'],[
      [1,'草皮格栅','从排水格栅旁走过。','经过排水格栅，回到草坪中央。','格栅','eggrating'],
      [2,'连廊下方','沿草坪长边向金色遮阳板走。','背向空中连廊，沿着草坪走。','连廊','egspan']]],
    egboard:['圆柱下看布告','从草坪走到直梯下的三块布告栏','egcourt',['East lawn · notices'],[
      stair[0],[2,'布告栏','靠着树池右侧走到柱下。','从布告栏前走到草坪边。','展板','egboard']]],
    egflight:['找教学楼外梯','从草坪绕过圆柱和展板','egcourt',[outside],stair],
    egdeck:['廊下上二楼','从草坪走完廊下直梯，到二楼平台回头看','egcourt',[outside,[climb,0,5]],[
      ...stair,[7,'玻璃栏杆','顺着直梯上楼，走到两排玻璃栏杆尽头。','沿那道直梯下到外廊。','二楼','egdeck']]],
    egturn:['从格栅看草坪','上楼后沿着栏杆转到格栅内侧','egflight',[climb],[
      ...stairs,[5,'格栅内侧','到平台后再向前走两步，转向草坪。','面向草坪时向左转，走回直梯上口。','格栅','egturn']]]
  }},
  {group,record:opening,note:'桥面的错缝石材、扶手和开幕演出长幅按全景重建。桥下道路衔接为推定',starts:{
    egbeds:['东门前草坪','草坪–桥面'],sisteps:['逸夫石阶下','桥面'],
    conference:['入口桥中央','桥面'],siunder:['礼文堂侧的缓坡','下层']
  },routes:{
    sisteps:['从草坪到石阶','沿铺石路穿过两排树池','egbeds',[crossing],toBridge],
    conference:['走上入口桥','从草坪走到桥面中央看正门','egbeds',[crossing,[bridge,0,4]],[
      ...toBridge,...up.map(([i,...detail])=>[i+3,...detail])]],
    sidoor:['走到逸夫正门','上桥后在尽头左转，再右转到玻璃门前','sisteps',[bridge,[into,0,3]],[
      ...up,[4,'排水沟','越过两道排水沟，走上宽平台。','朝草坪走，越过排水沟回到桥中段。','平台','sigrid'],
      [6,'门厅入口','往校名方向走，再沿平台左转到玻璃门前。','沿平台右行，转向草坪一侧的桥头。','正门','sidoor']]],
    sibanner:['走近开幕竖幅','走上桥面，靠近山水图样的长幅','sisteps',[[bridge,0,4],'Shaw centre · entrance banner'],[
      ...up,[4,'开幕竖幅','朝右前方的蓝色长幅走。','回到桥中段两边栏杆之间。','竖幅','sibanner']]],
    siglass:['隔桥看行政楼','上桥后靠左，看双联和玻璃墙','sisteps',[[bridge,0,4],west],[
      ...up,[4,'高墙一侧','靠近左手边较高的栏板，面向行政楼。','离开高栏板，回到桥的中线。','长幅','siscroll']]],
    sipeak:['隔桥看礼文堂','沿入口桥走到树冠旁，抬头看四道窄窗','sisteps',[[bridge,0,4],east],[
      ...up,[4,'低墙一侧','走到右手边的玻璃栏杆前。','离开低墙，回到桥面正中。','树冠','sibough']]],
    siunderpass:['从桥底穿过','沿下层缓坡从入口桥下方经过','siunder',[['Shaw centre · under the deck',0,10,true]],[
      [4,'缓坡','沿着车道下坡，前方是桥旁的树。','离开桥下，沿着缓坡往礼文堂方向走。','坡下','siunder'],
      [8,'桥底','经过树池，走到桥底横梁前。','从横梁下往树池方向走。','梁下','siunderpass'],
      [9,'另一侧','从两排桥墩之间穿过，看左侧的玻璃墙。','沿着车道回到桥下。','桥外','siunderpass']]]
  }}
]
