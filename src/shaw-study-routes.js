// A single hall brings the player from the real outside stair across
// the third-floor threshold. No teleport at the glass doors. The sample
// room is an exhibit up a separate return stair, not an assigned address.
const rooms={
  shawpool:['D304','台球室','沿玻璃长廊走到尽头附近，进门绕到球桌短边'],
  shawblue:['D305','蓝椅讨论区','走到小组学习室的第二个入口，沿玻璃隔断进入蓝椅旁的过道'],
  shawgroup:['D306','小组学习室','走到小组学习室的第一个入口，穿过玻璃小间之间的走道'],
  shawtv:['D307','电视房','进楼后向前走，穿过玻璃门，在黑沙发旁向右拐'],
  shawfit:['D308','健身房','在走廊上右转，从登记桌旁进门，走向窗边的跑步机'],
  shawweights:['D308','力量区','穿过健身房前厅，绕过登记桌，走上黑色地垫'],
  shawroom:['','本科生样板房','在公共走廊左转，再沿折返梯上到模型展示层']
}
export const studyGuides=Object.entries(rooms).map(([key,[number,name,detail]])=>({
  key,title:number?name+' '+number:name,detail,image:key,from:'D 座外廊',view:'shawdoor',
  group:'逸夫 D 座 · 房间顺序和样板房位置推定',scenic:true,shawWest:true
}))

export function studyDirections({leg,join},key){
  const path=name=>leg('Shaw D · '+name)
  const via=path('upper gallery'),[number]=rooms[key],stairs=key==='shawroom'
  const interior=path(stairs?'exhibit stair':number)
  const signs=[],back=[]
  let points=key==='shawtv'?[...via.slice(0,-1),interior[0]]:[...via,interior[0]]
  function at(i,out,inn){signs.push([i,out]);back.push([i,inn])}
  at(2,'穿过 D 座玻璃门，走进门厅','穿过玻璃门，回到三楼外廊')
  at(3,'向前走到横向走廊','沿着门厅向外走')
  const n=points.length-1
  if(n===4)at(4,stairs?'向左走到楼梯口':number==='D308'?'右转，沿走廊走到右手的 D308':'向右转，沿玻璃长廊走到左手的 '+number,
    stairs?'沿走廊向右走到门厅':'沿着走廊回到门厅')
  points=join(points,interior)
  if(stairs){
    points=join(points,path('residence exhibit'))
    at(6,'向左登上第一段楼梯','沿第一段楼梯走回三楼')
    at(9,'上平台后向左折返，走到另一侧','在平台向右折返')
    at(11,'走上第二段楼梯，来到样板房展示层','走下楼梯到半层平台')
    at(12,'右转，走到浅绿色门框前','回到下行楼梯口')
    at(14,'从敞开的门走进样板房','从浅绿色门框走回楼道')
    at(15,'向左绕过入口柜，走到中间的过道','向左绕过靠门的柜子')
    at(17,'沿两列床架之间走到靠窗的书桌','沿床架走回门口')
  }else if(key==='shawpool'){
    at(n+2,'向左进 D304，在球桌旁停一下','走出 D304 回到长廊')
    at(n+3,'向右走到挂钟下方','沿球桌长边走到门前')
    at(n+4,'向左转，绕到球桌短边看向球杆架','从球桌短边走向玻璃门一侧')
  }else if(number==='D308'){
    at(n+2,'向右进 D308，从登记桌旁经过','经过登记桌，出门回到长廊')
    at(n+3,'直行到跑步机前方','从跑步机前走向登记桌')
    if(key==='shawweights'){
      points=join(points,[points.at(-1),...path('weight area')])
      at(n+4,'向左转，走过墙上的挂钟，踏上黑色地垫','从黑色地垫走回跑步机前')
      at(n+5,'沿训练椅和器械之间走向镜面','沿着过道走向地垫边沿')
    }
  }else if(key==='shawtv'){
    at(n+2,'直行，穿过 D307 的玻璃门','从电视房走回长廊')
    at(n+3,'在沙发前右转，走向书架','向右拐到电视房门口')
    at(n+5,'沿书架往里走，在黑色沙发背后回望电视','沿着书架往玻璃门走')
  }else{
    at(n+2,'向左进门，走到玻璃隔断中间','从玻璃隔断之间走回长廊')
    if(key==='shawgroup'){
      at(n+4,'在浅灰椅子旁向右，转入隔间','从隔间出来回到过道')
      at(n+5,'朝白桌走到隔间中央','向玻璃隔扇走两步')
    }
  }
  if(signs.at(-1)[0]!==points.length-1)throw Error('Incomplete directions to '+key)
  return {points,signs,back,code:stairs?'3F–4F':'3F'}
}
export function studySheets(s){
  const lobby=s('D 座三层门厅','从外廊穿过玻璃门，沿着公告栏走到横向走廊。',0,3,'外廊','走廊','shawdoor')
  const hall=(title,about,key)=>s(title,about,3,6,'走廊','玻璃门',key)
  const gym=hall('D308 登记桌','右转沿玻璃长廊走，健身房在右手边，进门能看到登记桌。','shawdesk')
  return {
    shawpool:[lobby,hall('D304 玻璃门','右转，沿走廊经过两处讨论区，向左进入台球室。','shawpass'),
      s('挂钟与球桌','进门后右转，绕到球桌的短边。球杆架在对面，椅子在右边窗下。',6,-1,'入口','球桌','shawpool')],
    shawblue:[lobby,s('小组学习室','沿走廊找到第二处小组学习室入口，向左经过蓝色椅子旁的玻璃隔断。',3,-1,'走廊','蓝椅','shawblue')],
    shawgroup:[lobby,hall('小组学习室','沿长廊找到第一处讨论区入口，向左进门，左侧是绿色座椅。','shawgreen'),
      s('灰椅讨论区','在靠窗一排隔间前右转，从隔断之间走到白色小桌旁。',6,-1,'过道','白桌','shawgroup')],
    shawtv:[lobby,s('漂流书架','直行进电视房。在黑色沙发前右转，贴着书架往里走，回头看电视和挂钟。',3,-1,'走廊','书架','shawbooks')],
    shawfit:[lobby,gym,s('跑步机','向前走，浅色布帘下是跑步机，左边的开间通向力量区。',6,-1,'入口','跑步机','shawfit')],
    shawweights:[lobby,gym,s('黑色地垫','到达跑步机前左转，在挂钟下穿过开口，沿中间的过道走向镜面。',6,-1,'入口','杠铃架','shawweights')],
    shawroom:[lobby,s('模型展示楼梯','在门厅左转，沿第一段楼梯上到平台，向左折返。',3,9,'走廊','半层','shawexhibit'),
      s('展示层','沿第二段台阶上楼。右转走到带浅绿色窄边的房间入口。',9,12,'半层','门口','shawroomdoor'),
      s('本科生样板房','穿过门口后向左绕过收纳柜，沿床架之间的通道走到靠窗书桌。展陈位置为推定。',12,-1,'门口','窗边','shawroom')]
  }
}
