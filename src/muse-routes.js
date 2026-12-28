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
