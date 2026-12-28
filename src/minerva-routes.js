// All joins here are shared by both the walk and the floor cutaways.
// The last two walks reuse the very same geometry at B2 and in C104.
const fromNorth=[
  [5,'穿过北区大堂','沿院名和花池走到北区门前，进门穿过闸机。','沿闸机旁的通道走回北区门前','闸机','minervanorth'],
  [8,'向右进 C 栋','过闸机后右转，沿两栋楼之间的走廊经过转角。房序按照片推定。','在转角走入大堂，向左找闸机','转角',null]
]
function upstairs(key,title,detail,room,legs){
  return {key,title,detail,view:'minervanorth',from:'北区门前',code:'1F',legs:[...fromNorth,...legs],
    path:({leg,join})=>join(leg('Minerva · approach to C rooms'),leg('Minerva · approach to C '+room))}
}
const artLeg=[13,'陈列架前','从双扇门进入，绕开长桌旁边的白椅，面向演示屏。','从绿桌旁转回木门','演示屏','minervac105']
const walkIn=[
  [2,'进电梯','在 B3 电梯厅走进轿厢，选 B2 社康站。去东南西北风请选 B1。','走出电梯回到厚含 B3 入口','电梯','minervacross']
]
const waitLegs=[
  [4,'出电梯','沿墙面箭头走入通道。校方确认社康站在 B2，门厅和接续路线为推定。','回电梯间，乘电梯到 B3','社康站','mmhealthhall'],
  [8,'挂号窗口','沿墙裙经过盆栽，右转看红字电子屏和挂号窗口。','从窗边绕回走廊','挂号窗','mmdesk']
]
const viaDesk=[
  [9,'候诊区','转身，朝窗边的测量仪走。','穿过候诊区，沿地面的脚印走向挂号窗','候诊区','mmclinic'],
  [14,'门外的花池','沿紫色线经过资料架，穿过玻璃门再左转。花池外的进深按视线估计。','从花池旁的玻璃门走回室内','花池','mmgreen']
]
function basement(key,title,detail,yard=false){
  return {key,title,detail,view:'minervalift',from:'厚含 B3',code:'B2',lobby:walkIn,
    legs:yard?[...waitLegs,...viaDesk]:waitLegs,
    path:({leg,join})=>{
      const desk=join(leg('Minerva · lift out into B2'),leg('Minerva · B2 through to registration'))
      return yard?join(desk,leg('Minerva · from desk through waiting room'),leg('Minerva · clinic exit and light court')):desk
    }}
}
export const minervaTrips=[
  upstairs('minervac105','艺术工作室 C105','穿过北区大堂，走到绿桌与陈列架之间','gallery',[
    [10,'走向 C105','在 C104 门外稍往前走，看走廊另一侧的 C105 门牌。','走出工作室，经过 C104 返回转角','C105','mmartdoor'],
    artLeg
  ]),
  upstairs('minervac104','休闲游戏室 C104','右转走过带窄窗的双扇木门，去看飞镖机','games',[
    [9,'找游戏室','往前走，在右手边找 C104。两扇门上各有一道竖向玻璃窗。','从游戏室左转走向转角','C104','minervaacross'],
    [12,'飞镖机旁','从木柜旁走进游戏室，经过桌边来到飞镖垫左侧。','经过木柜和盆栽走回门口','飞镖垫','minervac104']
  ]),
  upstairs('minervaretreat','心斋 · 静思斋','从北区门前走到 C 栋走廊末端，房间所在楼栋为推定','heart',[
    [11,'经过两间功能房','经过游戏室和艺术工作室，往右边的心斋走。全景没有标明具体楼栋。','沿着 C 栋的长廊原路走回转角','心斋','mmquietdoor'],
    [14,'走到席面旁','进门经过花瓶，抬头看前面的空调和窗户。','从榻榻米边走回木门','窗前','minervaretreat']
  ]),
  {
    key:'mmartcase',title:'隔着走廊看对门',detail:'从 C104 走进 C105，经过两扇错开的门',view:'minervaacross',from:'C104 室内',code:'1F',
    legs:[
      [2,'离开 C104','穿过游戏室的木门，门外偏右能看见艺术工作室。','走回游戏室，经过左手边的盆栽','走廊','minervaacross'],
      [3,'走向 C105','沿走廊往右走两米多，再向左转进 C105。','出门向右找 C104','C105','mmartdoor'],
      [6,'桌边的作品架','进门后沿着白椅走到陈列柜前。','绕过椅子，走回 C105 门口','木格架','mmartcase']
    ],path:({leg})=>leg('Minerva · between the offset doors')
  },
  basement('mmdesk','社康站挂号窗','从厚含 B3 乘电梯至 B2，沿走廊进候诊区'),
  basement('mmgreen','候诊厅外的花池','从 B3 上到 B2，经过挂号窗，穿过候诊区的玻璃门',true)
]
