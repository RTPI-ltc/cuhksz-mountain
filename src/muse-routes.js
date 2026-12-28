// Room locations and the junctions outside them remain estimates. The
// published panoramas cover the interiors. The values in 'via' select
// points from the same survey paths the pedestrian collision tests use.
const a=[
  [106,'绘画室','work aisle','右转经过音乐室，从横廊绕到书法室旁的画室','沿着摆有画具的白桌，走到画架和画桌之间。','art',4],
  [107,'书法室','work aisle','右转经过音乐室，从横廊往两间工作室走','从置物架旁进门，沿两排习字桌往里走。','art',3],
  [109,'音乐室','keyboard to drums','右转沿走廊直走，音乐室在左侧，和熨烫间相对','从琴架和椅子之间走到架子鼓前。'],
  [113,'熨烫间','ironing aisle','右转沿走廊直走，熨烫间在右侧，和音乐室相对','沿着雨伞架经过挂烫机，往磨砂窗前走。'],
  [114,'迷你阶梯教室','tiered common room','左转往走廊深处走，找到右手边的 A114','绕过右侧隔断，沿着木台和凳子中间的过道往前。'],
  [110,'迷你影院','projection room','左转沿走廊走，经过阶梯教室后向左看','进门后绕开沙发，从豆袋间走到银幕前。','front',1],
  [111,'心理咨询洽谈室','at the red chairs','左转经过阶梯教室后向右，沿着折廊找到左侧的木门','进门后在红椅旁停下，看黄色长椅和椭圆桌。','end',3]
]
export const museAClasses=a.map(([n,name,suffix,route,inside,via,count=0])=>({
  key:'ma'+n,id:'A'+n,name,suffix,route,inside,via,count,door:6+count
}))

const b=[
  ['212','静思斋','B212 reed seats',15,'楼梯口直走，第一扇木门在右边。','沿两个圆垫之间的空隙走到靠窗高台。'],
  ['213','研讨室','B213 aisle',15,'直走经过静思斋，从右边第二扇门进去。','从桌子后面绕到过道，朝挂钟走。'],
  ['214','自习室','B214 near the high table',18,'直走过研讨室，在折角处沿斜向走廊右转。','门后向右绕过墙角，走到高桌旁边。'],
  ['216','阅读室','B216 bookshelves',20,'沿长廊经过 B214，在书桌旁右转。','进门后左转，沿书架走到两排高桌之间。'],
  ['218','桌球室','B218 baize and cues',22,'沿长廊经过阅读室，到闸机对面的木门。','绕过球桌的短边，往窗前的黄白座椅走。'],
  ['219','多功能活动室','B219 glass to whiteboard',24,'沿长廊经过闸机，穿过玻璃门去室外平台，再向右进门。','面朝白板，沿长桌和白椅之间的过道走到前面。'],
  ['guest','访客房 B','guest sitting room',17,'上楼后在楼梯口向右折返，沿着楼梯侧墙走到对门。','穿过客厅，沿着茶几和柜子中间的空隙走到窗旁。']
]
export const museBClasses=b.map(([n,name,label,door,route,inside])=>({
  key:'mb'+n,id:n==='guest'?name:'B'+n,name,label,door,route,inside
}))

const c=[
  [207,'钢琴房',17,'左转后经过研讨室，走到右手第一间钢琴房。','从琴凳旁绕到琴键与黑色高凳之间。'],
  [208,'钢琴房',17,'左转进入走廊，右手第二间钢琴房是 C208。','沿蓝白格地毯走到盖着红布的钢琴旁。'],
  [209,'舞蹈室 A',18,'沿着走廊向前，在通往露台的路口左转。','从休息区穿过两段短墙，走到镜墙前。'],
  [210,'舞蹈室 B',18,'在走廊尽头找到正对着自己的深色木门。','进门后绕过把杆的支脚，走到两面镜墙之间。'],
  [211,'游戏室',17,'左转后沿走廊走，红色告示旁边的门在左侧。','经过移动白板，走到两张黄沙发之间。'],
  [0,'研讨室 D',17,'沿绿色指引牌向左转，从紧邻指引牌的木门进去。','沿桌尾走到窗前两排黑色椅子之间。']
]
export const museCClasses=c.map(([n,name,door,route,inside])=>({
  n,key:n?'mc'+n:'mcstudy',id:n?'C'+n:name,name,door,route,inside
}))
