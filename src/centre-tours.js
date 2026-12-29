// Walking instructions use the same surveyed landings as the mesh.
// The public plan predates the performance fit-out, so the wayfinding
// descriptions refer to this reconstruction and its operable doors.
const c=id=>'Shaw centre · '+id,h=id=>'Shaw house · '+id,m=id=>'Shaw music · '+id
const group='逸夫国际会议中心'
const note='按校方全景和早期平面复原，装修后的门禁、通行方向和楼梯连接以现场为准'
const opening=['https://uac.cuhk.edu.cn/event/652','逸夫国际会议中心启用活动']
const desk=c('desk'),cross=c('across to the west stair'),stairs=c('west glass stair')
const west=[[desk,0,2],cross],upper=h('upper return'),towards=h('towards the apron')
const reach=[[desk,0,4],c('west of the desk'),h('middle sound lock')]
const east=c('towards the east stair'),music=m('through the sound lock'),back=m('short upper stair')
const off=[[east,1],c('east stair'),back],middle=h('cross aisle'),front=m('west to the stage')
const westStart=[
  [1,'前厅中央','背对正门，沿木墙方向走到两组侧门之间。','向正门方向走回前厅中央。','转弯','sifoyer'],
  [2,'西梯下方','左转走到第二组玻璃门旁的楼梯起点。','离开西梯，向前厅中间走。','西梯','siweststeps']
]
const lobbyRoute=[
  [3,'接待台前','从前厅一直朝木墙上的校徽走。','背对校徽，向正门走。','接待台','sidesk'],
  [6,'接待台左侧','从接待台左边的深色门穿过去。','穿过深色门，走到接待台前。','双扇门','sidoors'],
  [10,'池座中段','沿短廊直走，过第二道门，到池座的横过道。','穿过横过道尽头的门，沿短廊回到前厅。','横过道','sicross']
]
const soundLock=[
  [3,'梯下入口','向东侧楼梯走，从石栏板下的深色门进去。','穿过东梯下的门，走回前厅中央。','深色门','simlink'],
  [6,'门内短梯','穿过门厅，沿扶手上六级台阶。','穿过池座后面的门，下六级台阶。','平台'],
  [9,'池座后方','在平台右转，穿过池座后门。','沿白色座椅走到后门，出门左转。','池座']
]
const upperStair=[
  [2,'东梯起点','面向石栏板，向右走到第一阶。','从第一阶转身，走回挑高的前厅。','东梯','sieaststeps'],
  [6,'楼上平台','沿楼梯朝正门方向上楼，中间的平段不用转弯。','朝接待台方向下楼，经过半层平台。','上层','sieast'],
  [10,'楼座门厅','向右绕回楼梯后方，穿过深色门。','穿过门厅，转向前厅东梯。','后厅'],
  [13,'上层横廊','沿短梯上行，停在通向楼座的门前。','从楼座门口下短梯，回到小门厅。','短梯']
]
export const centreTours=[
  {group,record:opening,note,starts:{
    sidoor:['桥头转角','1F'],sifoyer:['前厅中央','1F'],siwest:['前厅中央','1F'],sieast:['前厅中央','1F'],
    sigarden:['西侧平台','1F']
  },routes:{
    sifoyer:['推门进逸夫前厅','从入口桥左转后的平台直走，正前方是校徽','sidoor',[[c('from the bridge into the lobby'),2]],[
      [1,'玻璃正门','通过立体字下面的玻璃门。','向桥面方向穿过玻璃门。','正门','sidoor'],
      [2,'挑高前厅','直走到两排高柱后方，右手边能看到东梯。','回到挑高前厅正门内侧。','前厅','sifoyer']]],
    sidesk:['走近木墙和校徽','从前厅中间直走，再靠右到接待台前','sifoyer',[desk],[
      [2,'石墙与楼梯','沿前厅中线向前，经过朝向相反的两座楼梯。','沿中线走回正门一侧。','梯间','sifoyer'],
      [5,'接待台','向右靠近接待台，抬头看盾徽下方的丝带。','离开台面，转向两座楼梯之间。','校徽','sidesk']]],
    sigarden:['从侧门看草坡','经过西侧盆栽，从玻璃门走到长凳前','siwest',[c('first side door')],[
      [2,'玻璃门前','走到第一道侧门前，门边有深绿色的盆栽。','离开侧门走回前厅中央。','侧门','siwest'],
      [4,'长凳前方','穿过玻璃门，走到细灯杆和草坡前。','穿过玻璃门，回到前厅。','草坡','sigarden']]],
    sitwin:['两道玻璃侧门','沿室外平台走到第二组门，再回到西梯旁','sigarden',[c('return under the west stair')],[
      [1,'第二道侧门','沿外墙走到第二组玻璃门前。','沿着外墙回到第一组门旁。','侧门','sitwin'],
      [3,'回到西梯','穿过第二组门，眼前就是西梯。','从西梯旁的门走到室外平台。','梯脚','siweststeps']],'siweststeps'],
    siweststeps:['寻找前厅西梯','背对正门沿左侧玻璃门走','siwest',west,westStart],
    sirise:['从前厅登上西梯','沿玻璃扶手上楼，回望前厅','siwest',[...west,stairs],[
      ...westStart,
      [5,'半层平台','沿玻璃扶手上第一段楼梯，穿过短平台。','沿玻璃扶手下楼，回到西侧门旁。','半层','siweststeps'],
      [7,'西梯顶端','继续直走上第二段楼梯，转身看前厅。','向正门方向下楼，回到半层。','梯顶','sirise']]],
    silower:['走下玻璃侧厅','从东梯和电梯之间的空隙下楼','sieast',[c('to the sunken glass hall')],[
      [3,'栏板下的开口','朝东梯走，穿过深色门右侧的开口。','从玻璃厅上来后，穿过栏板下的开口。','下行入口','simlow'],
      [5,'中间平台','沿玻璃围栏下楼，经过平台。','经过平台，走上第二段台阶。','平台','sieast'],
      [8,'玻璃侧厅','继续下楼，向右走到落地窗前。','离开玻璃窗，走上第一段台阶。','玻璃厅','silower']]]
  }},
  {group,record:['https://uac.cuhk.edu.cn/page/422','大学艺术中心 · 大礼堂'],note,starts:{
    sifoyer:['前厅中央','池座'],sidesk:['接待台','池座'],sicross:['横过道','池座'],
    siweststeps:['西梯下方','1F–楼座'],sirise:['西梯顶端','楼座']
  },routes:{
    sicross:['走进大礼堂池座','从接待台左侧连续穿过两道门','sifoyer',reach,lobbyRoute],
    siauditorium:['走上大礼堂舞台','穿过池座中部，沿过道到第一排，再上台','sifoyer',
      [...reach,[middle,0,3],towards,[h('near stage steps'),0,5]],[
      ...lobbyRoute,
      [12,'横过道','从侧排走到中央座区前的纵向过道。','沿横过道走到前厅一侧的门边。','转角','sicross'],
      [16,'前排短梯','朝舞台直走，在第一排前左转，走到短梯前。','从短梯前走回纵向过道，背向舞台回到横过道。','第一排','sichairs'],
      [20,'大礼堂舞台','上短梯后沿白线走向舞台中央。','沿白线走向靠近前厅的侧墙，下短梯。','舞台','siauditorium']]],
    sisouth:['从接待台到台侧','走接待台右侧门，绕过侧排和斜墙','sidesk',
      [[desk,4,6,true],c('east of the desk'),h('front sound lock'),h('aisle to the foyer'),[h('near stage steps'),0,5]],[
      [4,'木墙右侧','沿柜台右端走，到木墙右侧的深色门前。','沿柜台绕回接待台正面。','木门','sidesk'],
      [7,'靠近舞台的门','直穿短廊，到舞台旁边的侧排。','从侧排的门穿过短廊回到木墙。','侧排','sisouth'],
      [10,'前排转角','沿斜墙绕到前排和舞台之间的短梯。','从第一排沿斜墙走到侧门。','短梯','silip'],
      [14,'台口白线','上台后沿台口的白线走向中央。','沿白线回到前厅一侧的短梯，下台。','台口','sisouth']]],
    sibeyond:['到大礼堂最后一排','从横过道右转，沿窄道上行','sicross',[[middle,0,3],[h('stalls south'),0,-1]],[
      [2,'向后转','沿横过道走到第一条纵向过道，转向后排。','走回横过道，转向前厅一侧的门。','过道','sicross'],
      [12,'最后一排','沿着逐级抬高的过道走到最后一排，回看舞台。','面向舞台走下台阶，到横过道。','池座末排','sibeyond']]],
    sirear:['从西梯顶找楼座后门','走过转角短梯，从后门进入楼座','sirise',[upper],[
      [3,'上层转角','直走到后面的窄廊，左转到短梯前。','沿窄廊走回前厅西梯。','短梯'],
      [6,'内侧双扇门','上短梯，在平台向右穿门。','从双扇门出来左转，下短梯。','内门'],
      [9,'后方平台','沿墙上楼，走到楼座后门旁。','从楼座外的平台走下后方楼梯。','楼座后方'],
      [12,'楼座后门','向右穿门，在最后一排旁转身看舞台。','从最后一排穿门，回到楼梯平台。','后排','sirear']]],
    sihigh:['登上大礼堂楼座','从西梯起步，经过后排，再下到前排栏杆','siweststeps',
      [stairs,upper,h('balcony south'),[h('behind the rail'),0,2]],[
      [5,'前厅西梯','朝木墙方向沿玻璃扶手上楼，两段楼梯方向相同。','走下两段楼梯，回到前厅西侧门。','西梯顶','sirise'],
      [10,'楼上转角','在窄廊左转，走上短梯，再向右转。','左转下短梯，沿窄廊走回前厅。','内门'],
      [14,'后楼梯','穿过内门，走上墙边的后楼梯。','沿墙下楼，穿过内门。','后楼梯'],
      [18,'楼座后排','右转穿过楼座后门，从最后一排走到纵向过道。','穿过最后一排旁的门，回到后楼梯。','后排','sirear'],
      [25,'楼座中段','面向舞台，沿靠前厅一侧的台阶往下走。','沿台阶继续向上，走到最后一排。','中段','sirear'],
      [32,'楼座前排','走下剩下的台阶，向右到护栏中间。','离开栏杆中间，沿楼座过道上台阶。','前排','sihigh']]]
  }},
  {group,record:['https://uac.cuhk.edu.cn/page/421','大学艺术中心 · 音乐厅'],note,starts:{
    sieast:['前厅中央','1F'],sieaststeps:['东梯下方','1F–楼座'],simdoor:['池座门外','池座']
  },routes:{
    simdoor:['走进音乐厅池座','从东梯下面穿门，经短梯到后排','sieast',[music],soundLock],
    siconcert:['到音乐厅舞台','从前厅穿过东梯下的门，再沿座席走到舞台','sieast',
      [music,m('west stalls'),[front,0,5]],[
      ...soundLock,
      [13,'白色座席','面向舞台，从两块白色座席之间下行。','背对舞台，走到池座后门。','中排','simseats'],
      [18,'第一排','走到第一排和舞台之间的横过道。','沿舞台旁的过道走上池座台阶。','第一排','simnum'],
      [22,'音乐厅舞台','转向侧门一边的台阶，登台后走到中央。','向侧门一侧走，沿短梯下到第一排。','舞台','siconcert']]],
    simstage:['穿过音乐厅侧门','从前厅木墙右侧的侧廊走到舞台','sieaststeps',[[east,1],m('wing door'),[front,1,5]],[
      [3,'前厅侧门','从东梯脚下绕到朝向接待台的门。','离开侧廊，回到东梯脚下。','侧门','simfront'],
      [5,'木墙中的门','穿过短廊，走过弯折木墙里的双扇门。','从木墙里的门出去，走回前厅。','木墙','simpro'],
      [7,'台侧短梯','穿门后绕过舞台折角，走到短梯边。','离开短梯，走到木墙侧门。','短梯','simpro'],
      [10,'盾徽方向','上台走到中央，面向木墙抬头。','从中央走向侧门一边，下短梯。','舞台','simstage']]],
    simcorridor:['从东梯上楼','经东梯和侧门，到音乐厅上层横廊','sieaststeps',off,upperStair],
    simrail:['走到音乐厅楼座前排','走东梯上楼，从后门下到栏杆旁','sieaststeps',
      [...off,m('west balcony'),[m('above the lights'),0,2]],[
      ...upperStair,
      [14,'楼座后门','在短梯顶端转身，穿过靠前厅一侧的门。','穿过最后一排后方的门。','后排','simupper'],
      [20,'楼座前排','沿着白椅之间的过道下楼，再到栏杆中间。','向栏杆一侧走，上台阶回到楼座后门。','前排','simrail']]],
    simupper:['乘电梯去音乐厅楼座','在东梯旁乘电梯至二楼，出门后仍有一段短梯','sieast',[c('lift in the recess')],[
      [2,'电梯凹口','从前厅往东梯方向走，再向右走到电梯前。','离开电梯凹口，向左走回前厅。','电梯前','silift'],
      [4,'进入电梯','走入电梯，选择 2F。','离开轿厢，回到电梯凹口。','轿厢','silift']
    ],'simupper',{lift:'Shaw Centre',code:'2F',from:'二楼电梯',path:[c('upper lift landing'),back,[m('west balcony'),0,2]],steps:[
      [3,'上层平台','出电梯后右转，沿平台走到东梯上方。','从平台走进电梯，选择 1F。','东梯上方','silift'],
      [8,'楼座门厅','绕过楼梯口，穿过后方的门。','穿过门厅，绕回电梯平台。','楼座门厅'],
      [11,'门内短梯','上短梯，转向白色座席一侧的门。','从横廊走下短梯。','短梯顶'],
      [12,'楼座后排','穿门走到最后一排，从上方向下看舞台。','从最后一排回到门厅。','楼座','simupper']
    ]}]
  }}
]
