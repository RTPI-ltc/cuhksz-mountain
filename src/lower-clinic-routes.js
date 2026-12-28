// Start at the real doorways. The upstairs loop uses the same treads
// and gallery in both directions, and ends on the far side of the road.
const destinations={
  lgdesk:['社康站登记台','从花箱之间过车道，从紫色门头下的右门进厅，走到登记窗前'],
  lghall:['诊室走廊','进门经过自助机，在登记台旁右转，沿绿底宣传栏走入诊室走廊'],
  lgdown:['从候诊区上外廊','从沙发旁的斜玻璃门出去，经过自行车位，绕到外梯正面上楼'],
  fmbento:['去全家取便当','过车道后沿外梯走到全家，进门沿左侧货架走到鲜食台'],
  lgstairs:['全家转角梯','从便利店外走到书店通道，朝平台上楼，右转走完第二段台阶'],
  lcpatio:['沿一楼连廊回社康站','从全家旁的外梯上楼，沿一楼长廊走到另一端，下楼梯走到社康站对面']
}
export const clinicGuides=Object.entries(destinations).map(([key,[title,detail]])=>{
  const shops=key==='lgstairs'||key==='lcpatio'
  return {key,title,detail,image:key,view:shops?'familymart':'lcpatio',from:shops?'全家门前':'社康站对面',
    group:'张灵斌楼 · 下首层与一楼',scenic:true,lowerClinic:true}
})
export function clinicDirections({leg,join},{key}){
  const reach=leg('Lower clinic · entry from street')
  const lobby=leg('Community health station · lobby')
  const walk=leg('Lower clinic · walkway to FamilyMart')
  const outside=leg('Teaching D · outer stair to gallery')
  let points,code='下首层'
  const signs=[],back=[]
  const at=(j,a,b)=>{signs.push([j,a]);back.push([j,b])}
  if(key==='lgstairs'||key==='lcpatio'){
    points=join(leg('Teaching D · arcade to stair'),leg('Teaching D · FamilyMart corner stair'))
    code='下首层–1F'
    at(2,'面向全家往左走，经过柱旁的蓝牌','沿外廊走回全家玻璃门前')
    at(4,'从梯脚前绕过去，面向第一段台阶','从梯脚绕回店门外廊')
    at(6,'登上第一段楼梯，走到半层平台','朝通道方向走下楼梯')
    at(7,'在平台右转，面前是第二段楼梯','在平台上向左转')
    at(10,'沿台阶直上，到教学楼一楼','下第一段楼梯，朝着平台走')
    if(key==='lcpatio'){
      const link=leg('Teaching D · stair to curb')
      points=join(points,leg('Teaching D · stairs and gallery'),outside.slice().reverse(),link,
        walk.slice(0,4).reverse(),reach.slice().reverse())
      code='下首层–1F–下首层'
      at(12,'右转绕过内墙，到中轴草坪一侧的长廊','从连廊尽头拐到全家一侧的楼梯')
      at(13,'沿长廊直走到另一头','沿长廊向全家一侧直走')
      at(15,'右转走到另一侧的外梯平台','从楼梯平台向内走，过门廊')
      at(17,'靠栏杆下楼，到半层平台','沿着金属栏杆上楼')
      at(20,'走完第二段楼梯，到下首层','从外梯上到半层')
      at(23,'从梯脚折回，沿车道内侧走到紫色门头前','沿着车道内侧走向全家，经过外梯')
      at(24,'走到社康站外的铁马旁','靠近玻璃门再左转')
      at(27,'穿过车道，在两盆苏铁之间停下','穿过车道往社康站门口走')
    }
  }else{
    at(3,'从两盆苏铁之间出发，过车道走向紫色门头','从铁马之间过车道，走到花箱旁')
    if(key==='fmbento'){
      points=join(reach,walk,leg('FamilyMart'))
      at(5,'在铁马前左转，沿着外梯走','经过外梯，回到紫色门头前')
      at(7,'在楼梯尽头靠右走进外廊','出了外廊沿车道内侧走')
      at(10,'沿白色管线走到全家门口','出了店门向左，沿外廊走')
      at(11,'右转，过地垫进便利店','走出玻璃门')
      at(13,'在第一排货架前靠左走到尽头','沿货架走回门口')
      at(14,'向右走到蓝色鲜食取餐牌前','沿柜台走回货架过道')
    }else{
      points=join(reach,lobby.slice(0,3))
      at(4,'从右边的玻璃门进去','从靠近自助机的玻璃门出去')
      at(5,'走过挂钟和盆栽，来到候诊大厅','向出入口走，挂钟在门旁')
      if(key==='lgdesk'){
        points=join(points,lobby.slice(2))
        at(6,'向左走到紫色登记窗前','回到自助机一侧')
      }else if(key==='lghall'){
        points=join(points,leg('Community health station · right-hand corridor'))
        at(7,'面向登记台右转，经过分类桶','左转回到自助机边')
        at(9,'沿宣传栏走入诊室走廊','沿门牌走回候诊大厅')
      }else{
        points=join(points,leg('Community health station · waiting area to bicycles'),
          leg('Teaching D · covered side entrance').slice().reverse(),outside)
        code='下首层–1F'
        at(7,'在沙发与登记台之间往前走','沿窗边沙发回到候诊大厅')
        at(9,'从斜玻璃门走向自行车位','从侧门进候诊区')
        at(12,'沿架空层穿过车位旁的过道','沿着自行车位走到玻璃门')
        at(13,'从梯脚绕到外廊','下楼以后向右拐回架空层')
        at(15,'转身上楼，到半层平台','沿扶手下到楼梯底')
        at(17,'沿金属栏杆直上，到顶层平台','从一楼外廊走到半层平台')
        at(19,'左转走进教学楼一楼','走向一楼外梯')
      }
    }
  }
  return {points,signs,back,code}
}

export function clinicSheets(s){
  const face=s('过车道','从苏铁花箱之间过路，朝紫色门头走到两组铁马之间。',0,3,'花箱','门前','lcpatio')
  const door=s('玻璃门','从开着的门扇进大厅，挂钟和消防柜在左手边。',3,5,'门前','大厅','lgclock')
  const shop=[s('蓝色立牌','沿全家门前的走廊往左，经过蓝色立牌，绕到梯脚。',0,4,'全家','梯脚','fmcorner'),
    s('转角楼梯','沿第一段楼梯上到平台，右转后走上第二段楼梯。',4,10,'梯脚','一楼','fmlanding')]
  return {
    lgdesk:[face,door,s('登记窗','向左走到紫色条带下方的登记收费窗口。',5,-1,'大厅','登记','lgdesk')],
    lghall:[face,door,s('诊室走廊','在登记台前向右转，走过分类桶和绿色墙报。走廊深度为推定。',5,-1,'大厅','走廊','lghall')],
    lgdown:[face,door,
      s('穿过候诊区','沿窗边沙发前行，穿过尽头的斜玻璃门，走向架空层。',5,10,'大厅','侧门','lgwait'),
      s('车棚旁的通道','绕开自行车，沿架空层向前，在尽头转到楼梯底部。',10,13,'侧门','梯脚','lgbike'),
      s('社康站外梯','沿扶手上楼，经过中间的休息平台，到一楼后往左。',13,-1,'梯脚','一楼','lgup')],
    fmbento:[face,
      s('步行去全家','面向社康站左转，沿外梯外侧走，到梯脚后靠右进外廊。',3,7,'门前','外廊','lglane'),
      s('便利店入口','穿过网格窗下的外廊，沿着蓝绿店招走到玻璃门前。',7,11,'外廊','店门','fmseats'),
      s('货架后方','进门沿左手边的货架走到底，右转到鲜食取餐牌前。',11,-1,'店门','柜台','fmstore')],
    lgstairs:shop,
    lcpatio:[...shop,s('穿过教学楼','绕过内墙，沿长廊走到另一端，右转看见第二座外梯。',10,15,'一楼','外梯','lgstairs'),
      s('出楼下台阶','走过休息平台，下到单车停放区旁。',15,20,'外梯','梯脚','lgdown'),
      s('返回社康站','从梯脚沿路边走向紫色门头，在铁马旁过车道。',20,-1,'梯脚','花箱','lgbike')]
  }
}
