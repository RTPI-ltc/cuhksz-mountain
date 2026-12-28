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
const viaLobby='Duan C · forecourt to east desk'
function east(key,title,detail,n,junction,last,segments,legs){
  return {key,title,detail,view:'duanc',from:'东翼门廊',code:'1F',
    legs:[[2,'穿过玻璃门','从人像墙旁的玻璃门进大堂。','穿过玻璃门回到门廊','大厅','dfeast'],
      [4,'经过闸机','进门左转，沿读卡器外侧进入功能房走廊。','沿读卡器回到东翼大堂','闸机','dfeast'],
      [4+n,'功能房过道',junction,'沿走廊回到东翼大堂',last,null],...legs],
    path:({leg,join})=>join(leg(viaLobby).slice(0,3),leg('Duan C · through card gate'),
      leg('Duan C · long gallery').slice(0,n+1),...segments.map(label=>leg('Duan '+label)))}
}
const upstairs={
  key:'duanb211',title:'B 栋公共厨房',detail:'从球场侧进 B 栋，走两段楼梯上二楼。',view:'duanb',from:'B 栋门外',code:'1F–2F',
  legs:[[4,'进 B 栋','由球场边的玻璃门进入，稍向左走到楼梯前。','从楼梯前走回玻璃门外','楼梯下','duanb'],
    [7,'上半层','上第一跑，在平台向右折返。楼梯与门厅的位置为推定。','沿楼梯回到底层','平台',null],
    [11,'到二楼','沿另一跑上楼，走出楼梯间，向左看厨房。','沿梯段下到转角平台','二楼',null],
    [14,'厨房入口','走到 B211 玻璃门，进门后贴着操作台走。','出玻璃门，回到楼梯前','玻璃门','duanwindow'],
    [18,'通过圆桌','绕过前面的圆桌，转向窗前的高桌。','沿着操作台走回厨房门','高桌','duancook'],
    [23,'小家电长桌','穿过高脚椅和圆桌之间的走道，到饮水机旁边。','经过四张高脚椅，往水槽方向走','小家电','dkwarm']],
  path:({leg,join})=>join(leg('Duan B · under the blue sign to 1F'),leg('Duan B · two flights from the courtyard'),
    leg('Duan B · landing to common kitchen'),leg('Duan B211 · kitchen to window').slice(0,6),leg('Duan B211 · under the two split units'))}
export const duanTrips=[
  upstairs,
  east('duanc101','C101 音乐室','从东翼闸机沿走廊走到钢琴旁。',7,'走到走廊尽头，找右手边的 C101。房序按组图推定。','C101',
    ['C101 · from east gallery','C101 · upright piano'],[
      [13,'进音乐室','走过带两条窄玻璃的木门，在白色收纳箱前转向钢琴。','回到双扇木门，走出音乐室','双扇门','dkreturn'],
      [16,'钢琴与红帘','经过琴凳，再走向两幅红帘之间的窗户。','贴着琴凳外侧往回走','窗边','duanc101']]),
  east('duanc102','C102 休闲游戏室','在挂钟下进门，沿球桌走到窗边。',5,'经过三间 AI 互动空间，到第二处木门前。','C102',
    ['C102 · from east gallery','C102 · cue side','C102 · between the tables'],[
      [11,'从球桌侧面进入','穿过木门，在球桌和球杆架之间转向窗边。','沿球桌回到木门','门内','duanc102rack'],
      [15,'在桌子之间','向左看绿色台面，右边是两排黑椅。','沿球杆架走向出口','球桌','duanc102'],
      [17,'窗边高桌','向窗边走到矮墙旁。','沿座椅外侧往回走','高桌','dkgreen']]),
  east('duanc103','C103 活动室','从挂画旁进门，在窗边看移动电视。',3,'过闸继续向前。经过两间隔音间，向右转进活动室。','C103',
    ['C103 · from east gallery','C103 · lounge','C103 · display'],[
      [9,'从沙发旁进去','从挂画旁的门进入，走过沙发和小圆桌。','从沙发旁走到门外','沙发','dkentry'],
      [12,'两组折叠椅','沿着桌边走向两扇窗之间的绿植。','从盆栽旁朝挂画走','绿植','duanc103'],
      [14,'活动室电视','绕过圆桌，走向蓝色桌布旁的移动电视。','从电视前转回窗边的盆栽','电视','dkmonitor']]),
  east('duanc104','C104 舞蹈室','沿走廊走到舞蹈室，看窗边练功杆。',6,'经过休闲游戏室，在对面找 C104。舞蹈室位置及门向根据组图推定。','C104',
    ['C104 · bar and mirror'],[[13,'练功杆','穿过木门走入练习区。','从练功杆旁走出舞蹈室','练习区',null]]),
  east('duanai','AI 互动空间','过闸进入第一间独立空间。',1,'进走廊后向左，面向第一间玻璃隔间。位置为推定。','隔间',
    ['· AI A'],[[7,'独立座位','沿书桌旁的通道走入隔间。','走回玻璃隔间门前','桌旁',null]]),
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
