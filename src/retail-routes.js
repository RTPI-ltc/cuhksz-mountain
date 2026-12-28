// Both directions and the segmented maps use the same physical stops.
// Split tours at the changes in direction that are visible from eye level.
const toLight=[
  [2,'玻璃天窗','从两间店之间往蓝色壁画方向走。','从天窗沿原路回到理发店门前。','天窗','shopcross']
]
const toBook=[
  ...toLight,
  [3,'木格栅门头','在天窗下右转，沿白色花盆走到书店前。','从书店前向左走回蓝色壁画旁。','店前','bookshop'],
  [5,'书店正门','左转穿过木色招牌下的玻璃门。','从原门出去，走到天窗下。','门内','uchiyama'],
  [8,'环形书架旁','沿入口吊灯前进，在矮柜前右转，经过环形书架。','从展台和环形书架中间穿过，回到吊灯下。','主厅','bookfront']
]
const toCoffee=[
  ...toBook,
  [10,'转角灯箱','右转，绕过小展柜，走向写着内山书店的灯箱。','从灯箱下朝主厅走，在小展柜前左转。','灯箱','booktables'],
  [11,'咖啡机','沿着灯箱走到左手边的取餐台。','沿柜台回到灯箱转角。','吧台','bookcoffee']
]
const toGbc=[
  [1,'对准店门','朝 GBC 招牌下的左侧玻璃门走。','从玻璃门走回两店之间。','店前','printshop'],
  [3,'文印店正门','穿过玻璃门，在靠墙的操作台旁放慢脚步。','沿靠墙操作台回到店外。','门内','gbcentry'],
  [5,'窗前柜台','向右绕开青色矮凳，在弧形柜台前停下。','从柜台走向靠墙操作台。','柜台','gbcdesk']
]
const toPhoto=[
  ...toGbc.slice(0,2),
  [5,'复印机','在操作台和柜台之间穿过，走到复印机前。','从复印机旁穿过矮凳和柜台之间的空隙。','后排','gbcstool'],
  [6,'自助证件照','向左走到蓝色帘子旁。机器位置为推定。','沿复印机往操作台方向走。','照相机','gbcphoto']
]
const tours={
  salonseat:['三把椅子理发座','进店沿左边的镜台走到理发椅旁',[
    [2,'发光招牌','穿过双扇玻璃门，在灯盘下停一下。','从灯盘下走回店外。','门内','salon'],
    [3,'镜台左边','向左转，在两列镜台之间停下。','向门口方向走，经过双面镜。','镜台','salonfront'],
    [4,'黑色理发椅','右转，沿理发椅之间的过道向里走。','沿过道回到镜台前端。','理发椅','salonseat']]],
  placelounge:['走进樂園','穿过理发店对面的黄色玻璃门，到休息区',[
    [1,'黄窗前','穿过走廊，走向白色花盆之间的玻璃门。','穿过走廊，回到三把椅子前面。','门外','theplace'],
    [2,'茶几旁','走过黄框门，到沙发和茶几旁。','从休息区沿原路出门。','休息区','placelounge']]],
  bookring:['内山书店主厅','从蓝色壁画前右转，进书店找木顶下的环形书架',[
    ...toBook,[9,'放射木顶','走到主厅中央，回看环形书架。','从主厅中心走向年表下的木格。','书架','bookring']]],
  bookcoffee:['去内山喝咖啡','走过环形书架，在转角灯箱下找咖啡机',toCoffee],
  bookrow:['窗边读书座','从吧台绕到阅读桌后方，沿玻璃窗走到最后一排吊灯下',[
    ...toCoffee.slice(0,-1),[12,'桌边过道','在吧台前右转，朝采光窗走。','绕过两排木桌，回到转角灯箱下。','窗前','booktables'],
    [15,'靠窗座位','沿窗边过道走到最后一排桌子前，转向木椅。','走回窗边，沿采光窗走到桌子前方。','木桌','bookrow']]],
  printshop:['天窗到文印店','从天窗下的花盆旁转进黑色通廊，在两店门前停下',[
    ...toLight,[4,'树池旁','面朝壁画向右转，经过书店门前再右转，走到树池旁。','沿树池外边走到蓝色壁画前。','树池','skylightatm'],
    [6,'黑色吊顶','绕过侧窗，在树池旁向左前方走，再右转进黑色格栅顶的通廊。','穿过深色格栅顶下的通廊，走到树池旁。','侧门','printwalk'],
    [8,'文印橱窗','经过文印店侧门，走到蓝色广告牌旁。','沿玻璃橱窗走回侧门。','店前','printshop']]],
  gbcdesk:['通条文印柜台','穿过正门，在青色矮凳旁右转到文印柜台',toGbc],
  gbcphoto:['自助证件照','进文印店，从柜台旁绕到后排的照相机前',toPhoto],
  gbcreturn:['文印店两扇门','正门进，绕过靠墙操作台，从另一扇门回到走廊',[
    ...toPhoto,[7,'后排转角','在蓝色帘子前左转，斜穿到工作台旁的侧门。','从工作台走向复印机和蓝色帘子。','工作台','gbcreturn'],
    [9,'另一扇门','从侧门走回走廊，面前是洗手间标识。','从侧门重新进店，走到工作台旁。','走廊','gbccorner']]],
  focustill:['中兴眼镜','进白色镜框招牌下的门，沿亮灯的镜柜走到收银台',[
    [3,'白色镜框','从镜框招牌下经过，穿过玻璃门。','穿过白色招牌下的玻璃门，回到通廊。','门内','focusgate'],
    [6,'中央展台','往右绕到展台与镜柜之间。','沿中央展台走回门口。','镜柜','focusisland'],
    [8,'木色背板','沿展台往里走，向左转到吊灯下的收银台。','沿原路回到镜柜前。','收银台','focustill']]],
  fmway:['从纪念品店穿到全家','经过卡中心和书店，从理发店与樂園之间穿行，沿白柱走到全家',[
    [2,'卡中心门外','在纪念品店前左转，沿着玻璃窗走到校园卡服务中心。','经过卡中心，沿玻璃窗走回浅金色门头前。','卡中心','campuscard'],
    [3,'内街转角','继续沿窗走到街角，右转进入店铺之间的通道。','出了内街向左，沿卡中心玻璃窗走。','转角','retailentry'],
    [6,'天窗下','右边是中信银行，左边是书店，沿两店之间走到蓝色壁画前。','经过蓝色壁画，从书店和中信银行之间走向下沉广场。','天窗','fmway'],
    [8,'三把椅子','朝右前方的理发店走，经过左边竖排的「樂園」招牌。','走过理发店和樂園，向斜前方的天窗走。','理发店','salon'],
    [11,'黄色侧窗','沿右侧黄窗前行，从中间柱子的右侧穿过。','沿柱子和黄色窗框直走，经过英文竖牌。','柱廊','shopreturn'],
    [15,'外梯背后','沿白墙向左转，经过黑色栏杆下的梯脚。','绕开外梯，走向白柱和室内的黄窗。','梯脚','fmbottom'],
    [19,'服务庭院','经过楼梯尽头，绕开车位和柱脚，走向庭院。','沿着庭院外墙，绕开车位和柱脚回到楼梯。','庭院','fmcorner'],
    [22,'全家门前','经过自行车和梯边的海报，向左转到绿色门头下。','从全家门前出发，往海报墙旁的外梯走。','全家','familymart']]],
  bookside:['从全家去内山取餐','从外梯旁走过理发店，在书店侧门进店，经过环形书架到咖啡吧',[
    [3,'外梯与车位','从全家门前朝海报墙走，绕到接驳车和梯脚之间。','绕过车位，经过海报墙，走回全家门前。','庭院','fmcorner'],
    [8,'梯脚外侧','循着黑色栏杆，沿楼梯外侧绕进白墙下的通道。','从白墙下走到梯脚，沿楼梯外侧去庭院。','梯脚','fmbottom'],
    [12,'内街横梁','从通道走向黄色窗框，经过柱子旁的深色地砖。','沿着黄窗走向白柱，经过低横梁。','柱廊','yellowwindow'],
    [14,'店门之间','路过左边的理发店和右边的樂園，朝蓝色壁画走。','沿两间铺子之间直行，走向黄色窗框。','理发店','theplace'],
    [16,'玻璃天窗','走到书店转角，先沿玻璃窗向前走。','经过蓝色壁画，直行到两家店之间。','天窗','shopcross'],
    [18,'书店侧窗','从银行与书店之间经过，在侧门前右转。','从店外经过银行，回到壁画前。','门前','bookside'],
    [21,'玻璃门内','穿过玻璃门，走到木色展架旁。','从展架旁的侧门出去。','门内','bookreturn'],
    [24,'绕过环形书架','右转绕过书架，再向左从红色展带下经过。','从展台与环形书架之间回到侧门。','主厅','bookring'],
    [27,'咖啡取餐台','在吧台前向右转，走过灯箱下的小展柜。','从吧台走回店内的主通道。','咖啡吧','bookcoffee']]],
  familymart:['从文印店去全家','从窄廊走到外梯下，沿海报墙走到全家门口',[
    [3,'窄廊','朝眼镜店一端走，经过两侧气窗下的玻璃墙。','沿气窗下的玻璃墙走回眼镜店外。','过道','printpass'],
    [6,'外梯下方','从窄廊走到底，进入楼梯下的空间。','从梯下沿变宽的通廊原路返回。','梯下','printpass'],
    [10,'自行车旁','右转走进楼梯和海报墙之间，经过自行车。','沿海报墙穿过自行车旁的空隙，回到梯下。','外廊','printstairs'],
    [12,'便利店门前','转向左边的绿色门头，走到玻璃门前。','从全家门口回到楼梯旁。','全家','familymart']]]
}

export const retailGuides=Object.entries(tours).map(([key,[title,detail]])=>{
  if(key==='fmway'||key==='bookside')return {key,title,detail,view:key==='fmway'?'giftshop':'familymart',
    image:key,from:key==='fmway'?'纪念品店门前':'全家门前',group:'下园 · 穿过下首层',scenic:true,retailWalk:true,
    look:key==='fmway'?'familymart':'bookcoffee'}
  const print=/^(gbc|focustill|familymart)/.test(key)
  return {key,title,detail,view:print?'printshop':'salon',image:key,from:print?'文印店门前':'三把椅子门前',
    group:print?'张灵斌楼 · 文印店与眼镜店':'下首层 · 两间店与内山书店',scenic:true,retailWalk:true}
})

export function retailDirections({leg,join},{key}){
  const light=leg('Lower retail · from salon to skylight')
  let points
  if(key==='fmway'||key==='bookside'){
    const end=leg('Print walk · narrow passage toward FamilyMart').at(-1)
    const hall=[...leg('Roof light through to Teaching D').slice(0,-1),end]
    points=key==='fmway'?join(leg('Gift Shop to Campus Card Services'),leg('Campus cards to the retail arcade'),hall.slice(4))
      :join(hall.reverse(),leg('Uchiyama Books'))
  }else if(key==='salonseat')points=leg('Lower retail · toward the mirrors')
  else if(key==='placelounge')points=leg('Lower retail · across to lounge')
  else if(key.startsWith('book')){
    const front=join(light,leg('Lower retail · from skylight to book entrance'),leg('Uchiyama Books · roof light entrance'))
    if(key==='bookring')points=join(front.slice(0,9),leg('Uchiyama Books · to the centre of the hall'))
    else points=key==='bookcoffee'?front:join(front.slice(0,-1),leg('Uchiyama Books · bypass the pickup'),leg('Uchiyama Books · window tables').slice(1))
  }else if(key==='printshop')points=join(light,leg('Print walk · skylight to the blue door').slice(0,-1))
  else if(key==='familymart')points=join(leg('Print walk · to stair lane'),leg('Print walk · narrow passage toward FamilyMart'))
  else if(key==='focustill')points=join(leg('Print walk · to spectacles'),leg('Zero Focus · entrance to the frames'))
  else{
    points=join(leg('Print walk · to printing'),leg('GBC · front door to desk'))
    if(key!=='gbcdesk')points=join(points.slice(0,-1),leg('GBC · direct aisle'),leg('GBC · desk to photo booth').slice(-2))
    if(key==='gbcreturn')points=join(points,leg('GBC · photo booth to return door'))
  }
  const steps=tours[key][2]
  if(steps.at(-1)[0]!==points.length-1)throw Error('Missing stop for '+key+' '+points.length)
  return {points,code:'下首层',signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),back:steps.map(([i,,,text])=>[i,text])}
}

export function retailSheets(section){
  return Object.fromEntries(retailGuides.map(({key,from})=>{
    const steps=tours[key][2]
    return [key,steps.map(([i,name,caption,,to,source],j)=>section(name,caption,j?steps[j-1][0]:0,i,j?steps[j-1][4]:from,to,source))]
  }))
}
