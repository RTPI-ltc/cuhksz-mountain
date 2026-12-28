// The top landing is stop 2 of the delivery approach. The two steps
// before it are the walk from a parked scooter, outside this guide.
import {orders} from './dining.js'

const stair=[
  [6,'西侧折返梯','下第一段楼梯，在平台上转身走下第二段。','沿扶手上楼，在平台转身，回到礼文堂一侧。','梯下'],
  [11,'一楼门厅','沿低廊走到尽头，转进会议楼Ⅰ玻璃门。','从门厅侧门出去，沿低廊回到楼梯下。','门厅']
]
const foyer=[
  [4,'门楣下','从木饰面上的绿色店招下穿过玻璃门。','走出玻璃门回到外廊。','店门','lxouter'],
  [7,'收银台旁','进深色门框，经过收银台后左转。','经过收银台，从深色门框回到玻璃门前。','前台','lxcash']
]
const centre=[
  ...foyer,[9,'卡座之间','顺过道走到两张方桌之间，右转到餐厅中间。','从两张方桌之间回到过道，转向收银台。','中间','lofty']
]
const counter=[
  ...foyer,[9,'高背卡座','沿方桌和高背卡座之间的走道走向绿色柜台。','沿着高背卡座回到收银台旁。','柜台前','lxpass']
]
const tours={
  loftybar:['去骊轩取点心','沿礼文堂旁的楼梯下一层，过第四组门',[
    ...stair,
    [16,'第四组玻璃门','沿门厅走过前三组门，从第四组门进入骊轩外廊。','从第四组门回来，沿门厅走到侧门旁。','外廊','loftyentrance'],
    [19,'骊轩店门','在绿色招牌前折向玻璃门。','从玻璃门出来，回到外廊。','店门','lxouter'],
    [22,'收银台','穿过内门，走过石纹柜台，向左转。','经过收银台，走出深色门框。','前台','lxcash'],
    [25,'柜台取餐位','沿卡座旁的走道直走，到绿色方砖墙前取餐。','从柜台沿着高背卡座走回前台。','取餐位','lxpickup']],10],
  lofty:['从外廊进骊轩','从门框和收银台旁走到两张方桌之间',centre],
  lxwater:['去茶水柜','从外廊走到竖灯牌下方',[
    ...centre,
    [12,'茶水柜','从弧形卡座旁穿过，绕过桌角走向竖灯牌。','沿弧形卡座返回两桌之间。','茶水柜','lxwater']]],
  loftysuite:['从外廊到包间','从柜台旁的侧门走，包间位置按空间推定',[
    ...counter,
    [11,'侧门','到绿色柜台前左转，绕过最后一排卡座进入侧门。','通过侧门，在柜台前右转。','侧门','lxroomway'],
    [13,'包间门口','在短廊右转，走到木饰面入口。','从木饰面入口沿短廊直走，左转进侧门。','包间门口','lxroomway'],
    [15,'圆桌旁','进门后沿左侧墙走到第一张圆桌旁。','从圆桌旁回到木饰面入口。','圆桌','loftysuite']]]
}

const fromFoyer=[
  ...stair,
  [14,'第一组玻璃门','转进门厅靠西的第一组门，进入望湖楼。','从第一组门出去，沿门厅走回侧门。','第一组门'],
  [16,'档口通道','经过回收处，沿入口一侧走到取餐通道。','从通道口沿回收处回到第一组门前。','通道口']
]
const cross=[1,'小屋座一侧','从两排长桌之间，朝窗户走到小屋座旁。','沿着桌间横向通道回到长桌中间。','窗边','lakewindow']
const wanghu={
  lakeview:['从礼文堂走进望湖楼','经第一组门，从档口通道走到主厅的全景拍摄点',[
    ...fromFoyer,
    [17,'花槽缺口','沿档口通道前行，到饺饺好运旁边的花槽缺口。','经过档口和排队栏，走回通道口。','花槽旁','lakecounter'],
    [18,'长桌之间','穿过花槽缺口，在柱旁的长桌之间停下。','沿横向过道走回档口通道。','主厅','lakeview']]],
  yogurt:['去乐悠格取餐','从西侧楼梯下楼，经第三组门到小食区',[
    ...stair,
    [15,'第三组门','走过前两组门，转进第三组玻璃门。','从第三组门出去，沿门厅走向西侧。','第三组门'],
    [17,'小食区','沿入口一侧走到轻食柜台前的通道。','沿入口一侧走回第三组玻璃门。','过道','whlite'],
    [18,'粉色招牌','经过绿色柜台，走到粉色招牌旁。','经过绿色柜台，回到入口一侧。','店前','yogurt'],
    [19,'乐悠格','走到柜台前的交餐处。','从交餐处退回过道。','取餐位','yogurt']],15],
  wharch:['走到弧形餐线','沿桌间过道，去看圆盘吊顶下的阿莲家',[
    [2,'弧形餐线','朝圆盘吊顶走，沿两排餐桌中间的空隙来到排队带前。','从排队带沿原路回到主厅的两张长桌之间。','餐线','wharch']]],
  whhouses:['去窗边小屋座','从主厅走到坡顶灯架前',[
    cross,[2,'小屋座','沿窗前过道向前，走到中间一组小屋座旁。','沿窗边回到桌间过道口。','小屋座','whledge']]],
  wheast:['去体育馆侧门','沿着窗户，绕过岛台去玻璃门',[
    cross,[2,'岛台外侧','沿着窗前过道经过岛台，走到侧门旁。','从侧门沿窗前通道回到第一排长桌旁。','转角','whdrink'],
    [3,'侧门内','转向玻璃门，在门内停下。','从玻璃门前回到窗边走道。','侧门','wheast']]],
  lakeglass:['穿过餐厅看天鹅湖','沿档口走到临水的落地窗',[
    [1,'档口通道','穿过花槽缺口，到档口通道。','穿过花槽，走回两张长桌之间。','档口','lakecounter'],
    [2,'餐线尽头','向圆盘吊顶一侧走到餐线尽头。','沿餐线走回花槽缺口。','尽头','huainan'],
    [4,'临水用餐区','绕过餐线的转角，经过最后两排桌子。','离开临水用餐区，绕过餐线转角。','用餐区'],
    [5,'临水窗边','走近玻璃幕墙，能看见天鹅湖。','离开玻璃幕墙回到最后两排桌子旁。','窗边','lakeglass']]]
}
for(const [key,id,name] of [['dumpling',3,'饺饺好运'],['hongli',16,'红荔村'],['shunde',17,'顺德干蒸'],
  ['huainan',18,'淮南风味'],['braised',19,'鲜焖三味']]){
  wanghu[key]=['去'+name+'取餐','从西侧楼梯下楼，经第一组门到'+name,[
    ...fromFoyer,
    [17,name+'门前','沿档口一侧走到'+name+'招牌前。','沿档口通道回到靠近入口的一端。','店前',key],
    [18,'窗口取餐','从排队带中间走到取餐窗前。','穿过排队带回到档口通道。','取餐位',key]],id]
}
// The movable exam furniture is shown in the arrangement filmed in
// panorama 152. All eight guides use the same floor as the roaming rider.
const front=[
  [2,'玻璃前厅','对准左起第二组玻璃门，从平台走进前厅。','穿过玻璃门，回到台阶上方的平台。','前厅'],
  [4,'红帘厅门','保持直行，从红帘之间穿过看台下方。','从红帘之间走回玻璃前厅。','厅门','liwenback'],
  [5,'课桌间的过道','沿着宽过道走到横穿全厅的通道。','沿课桌间原路回到后看台下面。','交叉口','liwenexam']
]
const side=[
  [2,'双扇木门','从中间那组木门进去，靠近时内门会打开。','穿过两道木门回到室外。','内门','liwenhinge'],
  [4,'看台下方','沿横向过道走，经过第一排课桌。','顺着横向过道走回木门。','交叉口','liwendoors'],
  [5,'L11 与 L12','走到标有 L11 和 L12 的桌子之间，低头看座号。','沿原路退回宽过道。','L11','liwenrow']
]
const upper=[
  [2,'中间平台','沿扶手走完第一段楼梯。','沿扶手下到东侧梯口。','平台'],
  [5,'楼梯顶端','上第二段楼梯，在廊口向左转。','走下第二段楼梯。','梯顶'],
  [7,'看台转角','从栏杆旁的短廊转进看台。','绕过栏杆，穿过短廊到楼梯口。','转角','liwengallery'],
  [8,'后看台横廊','沿前排走到中间的阶梯。','从前排回到看台转角。','中间阶梯','liwenback']
]
const booth=[...upper,[9,'控制室窗前','继续沿横廊走，抬头看红色控制室。','沿着横廊回到中间阶梯。','控制室','liwenbooth']]
const rail=[...booth,[11,'西侧看台','在横廊尽头右转，沿着挂彩绸的栏杆走。','沿栏杆回到横廊，左转经过控制室。','侧看台','liwenrail']]
const hall={
  liwenexam:['从正门走到考场中央','穿过前厅，从红帘下走到全景拍摄点',[
    ...front,[6,'全景拍摄点','右转到 L11 旁，面向临湖折线窗。','回到玻璃门正对的纵向过道。','考场中央','liwenexam']]],
  liwenfold:['从正门走到临湖窗前','沿课桌间的过道一直走到最后一排之外',[
    ...front,[6,'临湖窗前','继续直走，越过最后一排课桌。','背向窗户，穿过课桌走到十字路口。','临湖窗','liwenfold']]],
  liwenrow:['从侧门找 L11','穿过两道木门，沿横向过道找到 L11',side],
  liweneast:['从西侧门横穿考场','穿过课桌和白椅之间的空隙，走到对面隔断',[
    ...side,[6,'折扇门前','保持直行，走向长排木门。','沿原路回到 L11 和 L12 之间。','隔断','liwenpanels']]],
  liwencircle:['上楼到后看台','沿楼梯和中间阶梯走到彩色座椅之间',[
    ...upper,
    [10,'中间阶梯','从座椅中间拾级而上。','沿阶梯走到第一排旁。','阶梯','liwencircle'],
    [12,'看台座席','越过横向通道，再向上走到座椅之间。','走下阶梯，经过横向通道。','座席','liwencircle']]],
  liwenbooth:['上楼看控制室','走到后看台的红色观察窗前',booth],
  liwenrail:['沿彩绸走到侧看台','绕过控制室，走到西侧看台前排',rail],
  liwenbridge:['沿看台去临窗连廊','经红色控制室和西侧看台，走到折线窗下',[
    ...rail,
    [12,'临窗转角','走到栏杆尽头，再向右转。','沿着栏杆回到西侧看台。','窗边','liwenfold'],
    [14,'临窗连廊','走进临窗连廊，回头看考场。','背向考场，左转走到转角。','连廊','liwenbridge']]]
}
const upperWalk=key=>hall[key][2][0]===upper[0]
const fromSide=key=>hall[key][2][0]===side[0]

function hallWalk({leg,join},key){
  const route=name=>leg('Li Wen · '+name)
  if(upperWalk(key)){
    const aisle=join(route('east balcony stair'),route('upper landing'),route('to central seating'))
    if(key==='liwencircle')return join(aisle,route('to rear seats'))
    const window=join(aisle,route('to projection window'))
    if(key==='liwenbooth')return window
    const side=join(window,route('to side railing'))
    return key==='liwenrail'?side:join(side,route('to front gallery'))
  }
  const aisle=route(fromSide(key)?'from west doors':'from front doors')
  if(key==='liwenfold')return join(aisle,route('to lake windows'))
  const centre=join(aisle,route('to L11'))
  return key==='liweneast'?join(centre,route('to east panels')):centre
}
Object.assign(tours,wanghu,hall)

export const lakeGuides=Object.entries(tours).map(([key,[title,detail,,pickup]])=>{
  if(key in hall)return {key,title,detail,view:upperWalk(key)?'liwensteps':fromSide(key)?'liwenwest':'liwenfront',
    image:key,from:upperWalk(key)?'东侧内梯':fromSide(key)?'礼文堂西侧门':'台阶上方',
    group:'礼文堂 · 考场与看台',scenic:true,lakeWalk:true,hallWalk:true}
  const diningHall=key in wanghu,upper=pickup||key==='lakeview'
  return {
    key,title,detail,view:upper?'weststair':diningHall?'lakeview':'loftyentrance',image:key,
    from:upper?'礼文堂西侧梯口':diningHall?'望湖楼主厅':'骊轩外廊',
    group:diningHall?'会议楼Ⅰ · 望湖楼':'会议楼Ⅰ · 骊轩港式茶餐厅',scenic:true,lakeWalk:true,wanghu:diningHall
  }
})

export function lakeDirections(model,{leg,join},{key}){
  const [,,steps,id]=tours[key]
  const lx=part=>leg('The Coli Lofty · '+part)
  let points
  if(key in hall)points=hallWalk({leg,join},key)
  else if(id)points=model.pickups.get(orders[id-1].shop).stages[0].points.slice(2)
  else if(key in wanghu){
    const route=part=>leg('Lakeview · '+part)
    const cross=route('main cross aisle')
    if(key==='lakeview'){
      const first=model.pickups.get(orders[2].shop).stages[0].points.slice(2,-2)
      points=join(first,cross.slice(0,3))
    }else if(key==='wharch')points=route('centre aisle')
    else if(key==='whhouses')points=join(cross.slice(2,4),route('window seats'))
    else if(key==='wheast')points=cross.slice(2)
    else points=join(cross.slice(1,3).reverse(),route('lakeside tables'))
  }else{
    const aisle=join(lx('arcade'),lx('tea counter'))
    if(key==='loftysuite')points=join(aisle.slice(0,10),lx('suite'),lx('private dining').slice(0,3))
    else{
      const first=join(aisle.slice(0,9),lx('cross aisle'))
      points=key==='lofty'?first.slice(0,10):join(first,lx('drinks'))
    }
  }
  if(steps.at(-1)[0]!==points.length-1)throw Error('Check stops for '+key+' '+points.length)
  const stage={points,code:key in hall?(upperWalk(key)?'礼堂–看台':'礼堂'):id||key==='lakeview'?'2F–1F':'1F',signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),
    back:steps.map(([i,,,text])=>[i,text])}
  return {stage,desk:id?model.pickups.get(orders[id-1].shop).handoff:null}
}

export function lakeSheets(section){
  return Object.fromEntries(lakeGuides.map(({key,from})=>{
    const steps=tours[key][2]
    return [key,steps.map(([i,name,caption,,to,source],j)=>
      section(name,caption,j?steps[j-1][0]:0,i,j?steps[j-1][4]:from,to,source||null))]
  }))
}
