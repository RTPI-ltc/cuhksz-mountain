// Stair landings and the two ends of each aisle are shared with the
// physical walk mesh. The four VR rooms are on three different levels.
const c=id=>'Conference II · '+id
const banquet=c('to banquet'),aisle=c('101 main aisle')
const first=c('from entrance to main stair')
const second=[first,c('stair to 2F')]
const third=[...second,c('around landing 1'),c('stair to 3F'),c('around landing 2')]
const fourth=[...third,c('stair to 4F'),c('around landing 3'),c('turn onto upper gallery')]
const stage=c('3F to stage'),up=c('401 upper door 2')
const rear=c('401 rear cross aisle'),outside=[c('upper gallery'),0,3]
const toStair=[
  [1,'木墙旁','穿过大厅，走到折返梯的木墙旁。','沿着木墙走向大厅的玻璃门。','木墙','cx2lobby'],
  [3,'一楼梯口','向左绕到木墙背后，靠近扶手。','绕过木墙，从梯口回到大厅。','梯口']
]
const toSecond=[...toStair,
  [5,'半层平台','上第一段楼梯，走到半圆形的平台。','沿直梯下行，回到大厅。','平台'],
  [10,'二楼回廊','在平台向左折返，上楼进入回廊。','从二楼向下走，绕过弧形平台。','二楼']
]
const toThird=[...toSecond,
  [12,'二楼梯口','绕过扶手，走到另一侧的上行楼梯。','绕过扶手，走向下行楼梯。','梯口'],
  [21,'三楼走廊','沿木墙再上一层，在走廊绕到扶手另一侧。','经平台折返下楼，回到二楼梯口。','三楼']
]
const toFourth=[...toThird,
  [26,'最后一处转角','沿扶手上到半层，在平台折返。','从弧形平台下楼回到三楼。','转角'],
  [31,'四楼走廊','走完最后一段楼梯，绕到报告厅后门一侧。','从走廊转到下行梯，走到半层平台。','四楼']
]
const toBanquet=[
  [2,'101 门外','背对正门，向前走几步，左转朝宴会厅的玻璃门走。','从宴会厅门前转向大厅正门。','门外','cx2101door'],
  [4,'玻璃门内','穿过玻璃门，停在末排桌子旁。','从末排桌子旁穿过玻璃门，回到门外。','门内','cx2aglass'],
  [6,'后排过道','往左绕过末排座椅，走到朝向舞台的中间过道。','沿后排过道走到玻璃门内侧。','后排','cx2aend']
]
const around=(n,door,title,chair)=>[
  '从'+n+' 北门走到南门','绕过'+title+'，从另一道门回到走廊',door,[
    c(n+' north door'),c(n+' behind the table'),[c(n+' south door'),0,undefined,true]
  ],[
    [3,'北门','从北边的双扇门进会议室。','从北门回到走廊。','门内',door],
    [6,'校徽墙前','沿木墙走到'+title+'的椅背后方。','从椅背后面沿木墙走到北门。','桌旁',chair],
    [9,'南门内','继续绕过椅背，走到南边的木门前。','从南门往回走，留意墙上的校徽。','南门'],
    [12,'走廊','推开门，走回走廊。','经南门回到会议室里。','走廊',n==='102'?'cx2bsouth':'cx2rsouth']
  ]
]
const board=(n,door,title,chair)=>{
  const ground=n==='102',i=ground?3:10
  return ['去 '+n+' 会议室',ground?'从一楼梯口去长桌旁':'上二楼，经北门走近圆桌','cx2lobby',[
    ...(ground?[first]:second),c('west to '+n),c(n+' approach'),c(n+' north door'),[c(n+' behind the table'),0,4]
  ],[
    ...(ground?toStair:toSecond),
    [i+2,'西侧走廊','沿走廊向西走，经过楼梯间。','沿走廊往回走到楼梯间。','走廊'],
    [i+3,n+' 门外',(ground?'向左':'向右')+'转，走到会议室北门外。','沿走廊走回楼梯一侧。','北门',door],
    [i+6,'双扇木门','推开木门，沿门框走进会议室。','经木门回到走廊。','门内'],
    [i+9,title+'旁','沿校徽下的木墙走到椅背后面，转身看向窗边。','沿着木墙回到北门。','桌旁',chair]
  ]]
}
const through=[
  [2,'短梯前','沿走廊走到四道门外的台阶前。','沿走廊走回折返梯口。','短梯','cx2401entrance'],
  [7,'门前平台','下四级台阶，直走到门前。','从门前上四级台阶。','平台'],
  [10,'后排过道','穿过双扇门，走到最后一排座椅背后。','从后排过道穿过双扇门。','后排','cx2401back']
]
export const meetingTours=[{
  group:'会议楼Ⅱ',
  record:['https://www.gooood.cn/the-chinese-university-of-hong-kong-shenzhen-phase-ii-by-wang-weijen-architecture.htm','礼堂与会议中心1F平面'],
  note:'房间参考校方全景，门外走廊和梯段衔接按建筑平面推定，实际开放范围以现场为准',
  starts:{
    cx2door:['入口平台','1F'],cx2lobby:['门内大厅','1F'],cx2bdoor:['102 北门','1F'],
    cx2rdoor:['203 北门','2F'],cx2third:['三楼走廊','3F'],cx2401:['401 舞台','3F'],
    cx2fourth:['四楼走廊','4F']
  },
  routes:{
    cx2lobby:['穿过正门进大厅','从门廊下走到高木墙前','cx2door',[[c('to the landing'),2]],[
      [1,'玻璃门','沿门廊走到中央的玻璃门前。','从大厅穿过正门。','正门','cx2door'],
      [2,'门内大厅','走进大厅，沿木墙方向前行。','背对木墙走向正门。','大厅','cx2lobby']
    ]],
    cx2101:['去 101 宴会厅','从大厅进侧门，绕到两列桌椅中间','cx2lobby',[banquet,[aisle,0,4]],[
      ...toBanquet,[7,'中间过道','面对舞台，沿两列桌子之间的过道直走。','背对舞台走回后排。','会场','cx2101']
    ]],
    cx2astage:['从大厅走上宴会厅舞台','由门内经过中间过道，从侧面登台','cx2lobby',[banquet,aisle,c('101 to lectern')],[
      ...toBanquet,[8,'舞台下','沿中间过道走到舞台前。','沿中间过道直走到最后一排。','台下','cx2aboards'],
      [9,'侧阶前','沿着台口向左走到短梯前。','沿着台口回到中间过道。','短梯'],
      [13,'台口','沿短梯登台，留意台口的高差。','从台口下短梯。','台口','cx2astage'],
      [17,'讲台后方','从讲台外侧绕到后面，面向会场。','从讲台外侧绕到短梯旁。','讲台','cx2101back']
    ]],
    cx2agreen:['绕到宴会厅后场','从玻璃门走到绿色折屏旁','cx2lobby',[banquet,[aisle,0,3],c('101 green screen')],[
      ...toBanquet,[9,'折屏旁','沿着最后一排走到绿色折屏旁。','离开折屏，走回中间过道尽头。','折屏','cx2agreen']
    ]],
    cx2102:board('102','cx2bdoor','长桌','cx2102'),
    cx2bsouth:around('102','cx2bdoor','长桌','cx2bcrest'),
    cx2landing:['从大厅上二楼','绕过挑高木墙，沿弧形平台折返上楼','cx2lobby',second,toSecond],
    cx2203:board('203','cx2rdoor','圆桌','cx2203'),
    cx2rsouth:around('203','cx2rdoor','圆桌','cx2rcrest'),
    cx2third:['从大厅上三楼','经两处半圆平台，走到舞台所在层','cx2lobby',third,toThird],
    cx2fourth:['从大厅上四楼','上三层折返梯，到 401 四道后门外','cx2lobby',fourth,toFourth],
    cx2401door:['从三楼找 401 侧门','穿过走廊末端的小门厅','cx2third',[[stage,0,5]],[
      [1,'走廊尽头','沿楼梯旁的走廊向南走到尽头。','从门外沿长廊走回三楼梯口。','转角'],
      [4,'舞台侧门','从左侧入口进小门厅，走到侧门前。','从侧门前穿过小门厅回到走廊。','侧门','cx2401door']
    ]],
    cx2401:['从大厅上 401 舞台','从三楼走侧门，直达报告厅前方','cx2lobby',[...third,stage],[
      ...toThird,
      [22,'走廊尽头','沿着楼梯侧面走到长廊尽头。','从门外沿长廊走回三楼。','转角'],
      [25,'小门厅','从左边进门，在小门厅里转向舞台侧门。','穿过小门厅回到走廊。','侧门','cx2401door'],
      [27,'舞台侧面','穿过双扇门，走上木地板。','从舞台侧门回到小门厅。','门内','cx2cscreen'],
      [29,'舞台中央','沿台口走到中央，转身望向阶梯座席。','沿台口走向浅色墙一侧的门。','舞台','cx2401']
    ]],
    cx2cdesk:['走到 401 讲台后方','从台口绕到讲台一侧','cx2401',[c('401 lectern')],[
      [1,'讲台旁','面向红墙，向讲台一侧走。','离开讲台，回到舞台中央。','台侧','cx2cred'],
      [3,'讲台后方','绕过讲台，转身看向阶梯座席。','沿幕布一侧绕出讲台。','讲台','cx2cdesk']
    ]],
    cx2401up:['沿 401 西侧梯上四楼','从舞台经浅色墙一侧登上后排，出门上短梯','cx2401',[
      c('401 west aisle'),[rear,2,4],[up,0,undefined,true]
    ],[
      [1,'舞台西端','沿着台口走向浅色侧墙。','沿着台口走回舞台中央。','台侧','cx2cwhite'],
      [6,'第一段侧梯','跨上台口边缘，经过最前面两排座椅。','沿着前两排走下台口。','梯脚','cx2clip'],
      [26,'侧梯上方','沿墙边的台阶向上走。','沿浅色侧墙下楼到第二排。','上方','cx2401up'],
      [29,'后排过道','绕到最后一排，转向最近的后门。','转向浅色墙，从后排过道走到侧梯上方。','后门','cx2401back'],
      [37,'四楼走廊','穿过双扇门，上四级台阶到四楼。','下四级台阶，从后门走进报告厅。','四楼','cx2401entrance']
    ],'cx2401entrance'],
    cx2401back:['从大厅去 401 后排','连续上到四楼，经短梯进入报告厅','cx2lobby',[
      ...fourth,outside,up,[rear,3,6]
    ],[
      ...toFourth,...through.map(([i,...v])=>[i+31,...v]),
      [43,'最后一排','沿最后一排椅背走到中间，转向舞台。','沿着后排椅背走向四道门。','中间','cx2401back']
    ]],
    cx2401down:['沿 401 东侧梯下到舞台','从四楼过后门，沿红墙下楼','cx2fourth',[
      outside,up,[rear,3],[c('401 east aisle'),0,undefined,true]
    ],[
      ...through,
      [15,'红色侧墙','沿后排过道走到红墙旁的阶梯。','从红墙旁沿过道走到后门。','侧梯','cx2401down'],
      [35,'阶梯下方','沿红墙向下，走到第二排外侧。','沿红墙上楼，走到最后一排。','梯脚','cx2cred'],
      [40,'台口','经过前两排座位，从台口踏上木地板。','从台口上一级，沿前两排座位走到梯脚。','台口','cx2clip'],
      [41,'舞台中央','沿台口走回舞台中央，转向观众席。','沿台口走到红墙一侧。','舞台','cx2401']
    ],'cx2401']
  }
}]
