// Each number is the last point to keep in the corridor leg. The
// return journey uses exactly the same openings as the outward trip.
export const shawTrips=[
  ['shawband','A101a','乐队排练室','从走廊尽头的双开木门进去，沿地上的线缆走到话筒架旁。','band room',7,'双开木门'],
  ['shawkeys','A101b','钢琴房','沿走廊走到第二扇木门，进屋找到两台立式钢琴。','A101b',5,'钢琴房门'],
  ['shawmusic','A101c','音乐室','走到第一扇木门后左转，找琴上搭着的酒红色盖布。','A101c',3,'音乐室门'],
  ['shawdance','A102','舞蹈室','穿过右边带红条的玻璃门，避开把杆底座，走到两面镜墙之间。','dance studio',7,'磨砂玻璃门'],
  ['shawgame','A103','趣味活动室','在右手边推开活动室的玻璃门，进门往左看桌上足球。','activities',4,'活动室门'],
  ['shawstudy','A201','共享空间','沿门厅内梯上二楼，穿过玻璃隔断，找地毯上的黄色沙发。']
]
export const shawGuides=shawTrips.map(([key,room,name,detail,leg,count,door])=>({
  key,title:name+' '+room,detail,image:key,from:'逸夫 A 座',view:'saentrance',
  group:'逸夫 A 座 · 室内连接推定',scenic:true,shawTrip:{leg,count,door,name,detail}
}))
export function shawDirections({leg,join},spec){
  const part=name=>leg('Shaw A · '+name)
  const lobby=part('from arcade')
  const {leg:end,count,door,name,detail}=spec.shawTrip
  const signs=[[1,'从 A 字旁的玻璃门进去'],[3,'走到门厅中央，左边是拼贴墙']]
  const back=[[1,'走到 A 字旁的架空层'],[3,'从拼贴墙旁走向玻璃门']]
  if(!end){
    const points=join(lobby,part('foyer to A201'),part('shared study').slice(0,2),part('A201'))
    signs.push([5,'走向前台左边的楼梯'],[7,'沿扶手上到半层'],[9,'绕到平台另一端'],[11,'上二楼，直走到楼梯口'],
      [13,'出楼梯后向左转，走向共享空间'],[14,'从双扇门进入，走到黄沙发旁'])
    back.push([5,'下到门厅，朝接待台走'],[7,'转身下到一楼'],[9,'在平台绕过扶手'],
      [11,'向下走到平台'],[13,'沿入口走回楼梯'],[14,'离开黄沙发，走出玻璃门'])
    return {points,signs,back,code:'1F–2F'}
  }
  const points=join(lobby,part('to A101 passage'),part('rehearsal wing').slice(0,count),part(end))
  const n=points.length-1,m=spec.key==='shawdance'?16:count+8
  signs.push([6,'右转，沿接待台外侧走'],[9,'推开绿色沙发旁的玻璃门'],[10,'向左转，进入 A101 走廊'],
    [m,'沿走廊找到'+door],[n,detail])
  back.push([6,'沿接待台走回门厅'],[9,'转向绿沙发，进侧门'],[10,'走到 A101 走廊外'],[m,'走回走廊的玻璃门'],[n,'从'+door+'走出'+name])
  return {points,signs,back,code:'1F'}
}
export function shawSheets(section){
  const lobby=section('A 座门厅','从 A 字旁边进入，经过左边的拼贴墙，来到接待台前。',0,3,'架空层','门厅','shawfront')
  return Object.fromEntries(shawTrips.map(([key,room,name,detail,end,count,door])=>[key,end?[
    lobby,section('接待台和玻璃门','朝绿沙发旁的侧门走。出门左转，进入 A101 走廊。',3,10,'门厅','走廊','sadesk'),
    section(room+' '+name,detail,10,-1,'走廊',name,key)
  ]:[
    lobby,section('登上半层平台','朝饮料机和闸机之间的楼梯走，在黄色墙前折返。',3,8,'门厅','折返平台','shawfront'),
    section('再上一段楼梯','沿扶手上到二楼，经过楼梯口，向左走到玻璃门前。',8,13,'折返平台','共享空间门口','saland'),
    section(room+' '+name,'经过玻璃隔断后向左看，四只小圆凳排在两张沙发前。',13,-1,'门口','黄沙发',key)
  ]]))
}
