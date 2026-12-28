// Every street approach starts outside the yellow windows. The route
// through the arcade goes outside before it enters the west reception.
const windowWalk=[1,'找到黄窗','从教职员宿舍站一侧走向两扇黄窗之间的穿堂。','从穿堂回到西翼外侧','穿堂','duanyellow']
const rooms={
  duana105:['A105 接待室','从黄色窗贴旁进门，走到蓝沙发之间。','A105 · across yellow window',2,[
    [3,'左转进门','进穿堂后立刻左转，在黄窗内侧绕过单人椅。','从玻璃门回到穿堂','接待室','dfwindow'],
    [8,'落地电视','从两把单椅前走到电视前，左手边有工作桌。','从电视旁转向黄色玻璃','电视','duanvisitor']]],
  duana104:['A104 自习室','走过接待室门口，右转到隔板书桌旁。','A104 · study table',3,[
    [4,'自习室门口','经过接待室门口，右转进入自习室。隔板桌位置按窗距估计。','从玻璃门出来，左转往黄窗走','自习室','dfwindow'],
    [6,'自习桌旁','沿长桌走向靠墙的隔板书桌。','沿长桌原路走向玻璃门','隔板桌',null]]],
  duana103:['A103 研讨室','经过自习室，进门沿长桌走向窗户。','A103 · seminar',3,[
    [4,'木墙和白板','继续沿穿堂走，经过自习室后右转进研讨室。','从白板旁回到穿堂','研讨室','dftv'],
    [7,'研讨长桌','沿长桌与白板间的通道走，左边是靠墙的小书架。','沿长桌走回玻璃门','白板','dfboard'],
    [10,'靠窗圆桌','从白板前绕到窗边，找窗旁的小圆桌。','从窗边回到长桌','圆桌','duana103']]]
}
const porch=[5,'穿过西翼','从黄窗间的穿堂穿过西翼，到内庭后左转。门位根据照片估计。','沿穿堂走向黄窗','内庭','duanyellow']
const gates=[8,'进西翼大堂','从玻璃门进大堂，沿深色地垫走到闸机前。','走出玻璃门，向右转回穿堂','玻璃门','dfred']
const desk='Duan A · west front desk'
function west(route){
  return parts=>parts.join(parts.leg('Duan A · visitor walk'),parts.leg('Duan A · turn to the west desk'),route(parts))
}
const wing=(key,title,detail,legs,path)=>({key,title,detail,view:'duanyellow',from:'西翼黄窗',code:'1F',legs,path})
export const duanTrips=[
  ...Object.entries(rooms).map(([key,[title,detail,label,n,legs]])=>wing(key,title,detail,[windowWalk,...legs],({leg,join})=>{
    const walk=[...leg('Duan A · visitor walk').slice(0,n),...leg('Duan '+label)]
    return key==='duana103'?join(walk,leg('Duan A103 · past the whiteboard').slice(1)):walk
  })),
  wing('duanadesk','西翼前台','穿过西翼，沿内庭走到 A 栋服务台。',[porch,gates,
    [10,'挂钟下的服务台','转向左前方，到圆形挂钟下的白色柜台。','从白色柜台回到地垫','前台','duanadesk']
  ],west(({leg})=>leg(desk))),
  wing('dfwest','从西翼过闸','从 A 栋玻璃门进楼，往右过闸机到 A101。',[porch,gates,
    [11,'闸机与办公室','向右穿过两排读卡器，到售货机前左转，到 A101 办公室外。','从办公室外回到闸机','A101','duanagates']
  ],west(({leg,join})=>join(leg(desk).slice(0,3),leg('Duan A · turnstiles and campus office')))),
  {key:'dfeast',title:'东翼前台',detail:'从 C 栋门廊进门，绕过闸机旁的盆栽。',view:'duanc',from:'东翼门廊',code:'1F',
    legs:[[2,'进东翼大堂','穿过有顶步廊，从人像墙旁进门，右手边是售货机。','从黄墙边的玻璃门出门','玻璃门','dfeast'],
      [5,'绕过绿植','从绿植和售货机之间左转，走到挂钟前的服务台。','绕过盆栽，转向玻璃门','前台','duanclobby']],
    path:({leg})=>leg('Duan C · forecourt to east desk')}
]
