// Stages refer to actual passages, including the same D stair and second
// floor approach used by the coffee order. No teleport at the gate.
import {orders} from './dining.js'

const group='东大门与校门广场'
const record=['https://www.cuhk.edu.cn/zh-hans/page/4908','校园地图']
const north='East Gate · north entrance',south='East Gate · south entrance'
const name='East Gate · name from outside',lane='East Gate · sidewalk past the hedge'
const steps='East Gate · main flight'
const along=[
  [1,'转角','顺人行道朝石柱走，经过花树。','离开石柱，沿人行道走回路口的石墩。','花树','agside'],
  [3,'近门岗的入口','沿绿篱边缘走到第一对石柱正前方。','背对校名石，沿人行道向门岗方向走。','北入口','agnorthway']
]
const towards=[
  [2,'北侧石柱','从绿篱的缺口走进靠门岗的两根石柱之间。','从石柱间向外，走到人行道。','石柱','agnorthway'],
  [4,'校内斑马线','沿白线走过校内车道，到浅色石带。','从石带走回斑马线，直行至两根石柱之间。','浅色石带','agarch'],
  [6,'广场中央','在路边朝教学楼方向转弯，走到宽阶正前方。','朝门岗方向沿石带走到斑马线前。','广场','eastgate']
]
const second=[
  [2,'南侧石柱','走进靠教学综合楼的两根石柱之间。','沿校名石侧面走回人行道。','南入口','agsouthway'],
  [4,'教学楼一侧','通过校内车道，走到路边浅色石带。','过校内车道，朝校名石侧面走回石柱之间。','路边','agsouth']
]
const base=i=>[
  [i+1,'盾形铺地','沿着广场的中轴走到盾形图案上。','穿过校徽铺地，回到石柱对面的路边。','石刻','agcrest'],
  [i+2,'宽阶底部','对着迎宾横幅直走，停在第一阶前。','沿着广场的中轴走向石柱，经过校训。','阶下','agsteps']
]
const climb=[
  ...base(0),
  [5,'中间平台','往连廊方向上第一段宽阶，走到平台。','从平台下第一段宽阶，回到广场。','平台','aglanding'],
  [8,'廊下','横过平台，走完第二段宽阶，在横幅下回看。','从连廊下方走下第二段宽阶，回到中间平台。','阶上','agabove']
]
const toLawn=[
  ...climb,
  [10,'草坪东端','沿中轴穿过连廊下方，在草坪前停步。','从草坪向连廊方向走到宽阶上方。','草坪','agthreshold']
]
const start={eastgate:['东门广场','广场'],agnorthway:['校名石北侧','校门'],agsouthway:['校名石南侧','校门']}
export const gateTours=[
  {group,record,note:'按学校全景拍摄时的道路标线重建。门岗设施、路边停车和树位为推定',starts:{
    agdrive:['东门车道','校外'],agkerb:['门岗旁的石墩','人行道'],agside:['花树旁的人行道','校外'],...start
  },routes:{
    agarm:['到门岗横杆前','沿着白色箭头穿过黄色识别区','agdrive',['East Gate · identification'],[
      [1,'分向箭头','顺着白色箭头走到箭头尖端附近。','朝路外方向走回白色箭头。','箭头','agarrow'],
      [3,'识别区','穿过地上的黄色字框，走到横杆前。','背对横杆走出黄色字框。','道闸','agarm']]],
    agcross:['到斑马线前','转身看大运中心的折面屋顶','agdrive',['East Gate · behind the stop line'],[
      [2,'人行横道','背对门岗，朝马路走到白线前。','面向连廊，走回分向箭头后方。','斑马线','agcross']]],
    agbooth:['到岗亭窗前','从石墩沿人行道走到白色挑檐前','agkerb',['East Gate · guard side'],[
      [3,'岗亭窗前','沿花树和车道之间走向白色挑檐。','从窗前沿路边走回石墩旁。','白檐','agbooth']]],
    agbikes:['花树下的单车','沿石墩和树池之间的人行道走','agkerb',['East Gate · flowering verge'],[
      [2,'花树旁','沿人行道走到垃圾桶之后。','从垃圾桶外侧走回路口。','树池','agblossom'],
      [3,'停车架','往树池那边转，在停车架前停步。','离开停车架，走回人行道。','停车架','agbikes']]],
    agnorthway:['走向北侧入口','沿绿篱从路口走到靠门岗的一侧','agside',[lane],along],
    agstone:['去看东门题字','从北侧绕到金色校名正前方','agnorthway',[[name,0,4]],[
      [1,'靠近石柱','朝第一对石柱走几步。','离开石柱，走回人行道。','石柱','agnorthway'],
      [3,'斜面金字','沿着绿篱绕到外侧，朝向校名石。','沿绿篱绕回靠门岗的石柱外侧。','题字','agstone']]],
    agsouthway:['沿校名石到南入口','经过两个步行入口之间的绿篱','agside',[lane,name],[
      ...along,
      [6,'校名石正面','沿花台走到金色校名前。','绕过花台，回到靠门岗的入口外。','校名石','agstone'],
      [8,'南侧入口','沿着绿篱继续走到另一对石柱外侧。','从石柱外侧，沿绿篱走回校名石前。','南入口','agsouthway']]]
  }},
  {group,record,note:'按地面校徽、宽阶和两侧路口定位。石柱、校徽和楼梯尺寸为推定',starts:start,routes:{
    eastgate:['北侧进校到广场','从靠门岗的一侧沿斑马线进校','agnorthway',[north],towards],
    agarch:['南侧进校回看石柱','从教学楼一侧走到广场中央回望','agsouthway',[south],[
      ...second,
      [6,'回望石柱','沿路边朝礼文堂走，到了宽阶正前方回身。','朝教学楼走到南侧石柱正对的位置。','广场','agarch']]],
    agpipes:['到红色消防栓旁','从广场走到教学综合楼转角','eastgate',['East Gate · standpipes'],[
      [2,'树池边','朝教学综合楼走，走到树池前的两只红色消防栓旁。','离开树池，沿铺地走回宽阶正前方。','树池','agpipes']]],
    agwood:['看礼文堂的高洞口','从广场靠近礼文堂一侧回望连廊','eastgate',['East Gate · towards Li Wen Hall'],[
      [2,'礼文堂一侧','朝礼文堂走，靠近草地边的白色路灯。','背对礼文堂，沿石板走回广场。','路灯','agnorth'],
      [4,'木色天井','绕开第一棵树，向广场中心退几步，看连廊旁的高洞口。','朝礼文堂走，沿草地走回白色路灯前。','高洞口','agwood']]],
    agsteps:['进校到宽阶下','由北侧穿过广场的盾形铺地','agnorthway',[north,[steps,0,3]],[...towards,...base(6)]],
    agabove:['登上东门大台阶','走过盾形铺地，从连廊下回看石柱','eastgate',[[steps,0,9]],climb],
    agthreshold:['过连廊到草坪','沿中轴上两段宽阶，走向中央大道','eastgate',[[steps,0,11]],toLawn],
    agunder:['从东门回看金色百叶','穿过连廊到草坪，回身看横幅','eastgate',[steps],[
      ...toLawn,
      [11,'回望东门','走入草坪后回身看金色百叶。','从草坪走回宽阶上方的石材地面。','回望','egletter']],'egletter']
  }},
  {group,record:['https://www.cuhk.edu.cn/zh-hans/page/14377','会饮咖啡位于'],
    note:'校方商业设施页确认会饮位于教学综合楼 D 二楼。楼梯和侧廊按全景与取餐路线衔接',starts:start,routes:{
    agbar:['从东门到会饮咖啡','经过南侧石柱，沿教学综合楼 D 侧梯上二楼','agsouthway',
      [[south,0,5],'East Gate · towards Teaching D','Pickup · '+orders[20].shop],[
        ...second,
        [7,'教学楼转角','朝教学楼方向转弯，沿着浅色石带走过树池。','沿路边走回南侧石柱对面。','转角','agsouth'],
        [8,'入口','转向楼内，沿外廊走到楼梯入口前。','沿外廊走回临街转角。','入口','agsouth'],
        [11,'上二楼','走入侧廊，沿楼梯走上二楼，往会饮方向走。','沿楼梯下到一楼，走到入口外。','二楼','coffee'],
        [13,'走廊转角','绕过侧墙和走廊转角，转入咖啡厅一侧。','从吧台方向绕过侧墙，回到楼梯口。','外廊','coffee'],
        [15,'会饮吧台','从蛋糕柜和冷柜之间找到木色吧台。','从吧台退回外廊。','吧台','symposium']
      ],'symposium']
  }}
]
