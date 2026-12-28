// Both entrances lead to the same point between the dessert counter and
// the staircase. The service route in pickup-routes uses the first one.
const street='Le Stelle · upper door to dining room'
const court='Le Stelle · from court steps'
const entrance=[
  [2,'临街玻璃门','穿过玻璃门，走到长凳前。','从临街玻璃门出去，回到廊下。','门厅'],
  [4,'楼梯口','向左走过海报，在尽头转向楼梯。','上到门厅右转，走过等候长凳。','梯顶','ledown'],
  [6,'玻璃屏风','沿着屏风下楼，在两处圆形墙饰前停下。','转到玻璃屏风旁的楼梯，上到临街门厅。','梯下','lestair']
]
const inside=[...entrance,[7,'小黑板旁','从盆栽和黑板旁过去，走到木格栅下。','向小黑板走去，在玻璃隔扇前转向楼梯。','格栅下','lebronze']]
const patio=[
  [1,'下首层玻璃门','从庭院穿过木平台上的玻璃门。','穿过玻璃门回到庭院。','玻璃门','lepatio'],
  [3,'两排餐位之间','沿木格栅下的过道直走，经过两边的餐桌。','沿餐桌间的过道回到门前。','过道','lecove'],
  [4,'收银机前','朝收银机走，在甜品柜的圆角旁停下。','向庭院门转身，走到两排餐桌之间。','收银机','leback']
]
export const stelleTours={
  group:'教学楼 A · 星想',
  record:['https://www.cuhk.edu.cn/zh-hans/page/181','Le Stelle 星想'],
  note:'临街门厅、楼梯上段与远端餐位按全景推定',
  starts:{
    mediterranean:['星想临街门','临街–下首层'],
    lepatio:['星想庭院门','下首层']
  },
  routes:{
    lemenu:['临街门下楼取餐','从上层门厅走下楼梯，在甜品柜前取意面','mediterranean',[street],[
      ...inside,[8,'甜品柜前','绕过柜台圆角，在玻璃冷柜前取餐。','经过收银机，回到格栅下。','取餐位','lemenu']]],
    lebronze:['从临街门到小黑板','走过等候长凳，下楼到盆栽旁','mediterranean',[[street,0,7]],entrance],
    lestair:['从临街门看楼梯','下楼后回望玻璃屏风与阶梯','mediterranean',[[street,0,8]],inside],
    lestelle:['从庭院走进星想','从下首层的另一个入口走到全景拍摄点','lepatio',[court],patio],
    leinner:['沿白桌布走到里侧','从庭院门进来，走过压花隔扇','lepatio',[court,'Le Stelle · inner aisle'],[
      ...patio,
      [5,'靠墙餐桌','在收银机前右转，过第一张白桌布餐桌。','走过餐桌，回到收银机前。','白桌布','lelinen'],
      [6,'压花隔扇','继续往里走，走到隔扇另一侧。','转身经过隔扇，沿白桌布餐桌走。','内侧','leinner']]],
    lewine:['从庭院去酒架','经过收银机，沿着甜品柜走到后排','lepatio',[court,'Le Stelle · beside the case'],[
      ...patio,[5,'沿甜品柜走','转入柜台旁的过道，经过甜品柜。','沿柜台回到收银机前。','甜品柜','lecase'],
      [6,'三层酒架','继续走到酒架正对面。','转身走到玻璃陈列柜旁。','酒架','lewine']]]
  }
}
