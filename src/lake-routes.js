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

export const lakeGuides=Object.entries(tours).map(([key,[title,detail,,pickup]])=>({
  key,title,detail,view:pickup?'weststair':'loftyentrance',image:key,from:pickup?'礼文堂西侧梯口':'骊轩外廊',
  group:'会议楼Ⅰ · 骊轩港式茶餐厅',scenic:true,lakeWalk:true
}))

export function lakeDirections(model,{leg,join},{key}){
  const [,,steps,id]=tours[key]
  const lx=part=>leg('The Coli Lofty · '+part)
  let points
  if(id)points=model.pickups.get(orders[id-1].shop).stages[0].points.slice(2)
  else{
    const aisle=join(lx('arcade'),lx('tea counter'))
    if(key==='loftysuite')points=join(aisle.slice(0,10),lx('suite'),lx('private dining').slice(0,3))
    else{
      const first=join(aisle.slice(0,9),lx('cross aisle'))
      points=key==='lofty'?first.slice(0,10):join(first,lx('drinks'))
    }
  }
  if(steps.at(-1)[0]!==points.length-1)throw Error('Check stops for '+key+' '+points.length)
  const stage={points,code:id?'2F–1F':'1F',signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),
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
