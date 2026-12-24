import {orders} from './dining.js'
import {strip,flat} from './pedestrian-path.js'

// The map and the delivery orders have exactly the same doors, landings
// and counters. The approach from the bus stop replaces the rider's bay.
const stops={
  wind:['东南西北风','厚含 B3 → B1 · 南洋小筑','wind',4,'wind',3],
  tea:['太清凉茶','快递柜侧 · 来恩 C 栋','tealane',23,'tea'],
  burger:['麦当劳','学勤 B 栋右侧 → LG','diliburger',11,'gate'],
  pizza:['乐凯撒','与麦当劳共用电梯 → LG','dilipizza',12,'gate'],
  muse:['海月廷','思廷中庭 · C 栋一楼','musefood',6,'muse',3],
  lockers:['北门外卖柜','沿球场下坡 · 岗亭旁','northlockers',0,'lockers'],
  first:['学一 · 悠然居','沿黄砖墙进玻璃门','canteen',1],
  second:['学二 · 走楼梯','从外梯上二楼到尚荷轩','terrace',2],
  lift:['学二 · 乘电梯','楼梯左侧进电梯厅 → 2F','studentlift',2]
}
export const routes=Object.entries(stops).map(([key,[title,detail,image,order,via,join=0]])=>({
  key,title,detail,image,order,via,join,from:via?'书院站':'学生中心广场',view:via?'stationwind':'studentsteps'
}))
export const routeOf=(view,key)=>routes.find(r=>r.view===view&&r.key===key)

const north=[[4,'沿思廷这一侧走向快递点'],[6,'沿人行道走到岔口']]
const toParcel=[...north,[11,'继续直走，到第一条斑马线'],[13,'过街到上园快递点一侧'],[16,'沿路口转到人行道上']]
const parcelBack=[[5,'沿人行道回书院站'],[10,'沿思廷一侧往回走'],[12,'从快递点过街'],[15,'绕过街角，回到斑马线']]
const signs={
  tea:[...north,[10,'在岔口过街，走向快递柜']],
  gate:[[4,'沿站台走向斑马线'],[8,'过街到学勤一侧'],[11,'沿人行道走到牌坊前']],
  wind:[...toParcel,[19,'第二次过街，往厚含 B3 走']],
  lockers:[...toParcel,[20,'留在快递点这一侧，开始下坡'],[24,'顺着球场旁的人行道下坡'],[27,'走北门岗亭旁的人行通道'],[28,'找门柱旁的黄色外卖柜']],
  muse:[[6,'沿站台走到思廷入口'],[10,'从正门进入思廷书院'],[14,'沿中庭走向 C 栋'],[17,'向右绕到餐厅玻璃门前']]
}
const back={
  tea:[[5,'沿思廷一侧回到书院站'],[9,'从快递柜这边过街']],
  gate:[[4,'沿站台回书院站'],[7,'从学勤一侧过街'],[10,'沿路边走到斑马线']],
  wind:[...parcelBack,[18,'过街回到快递点一侧']],
  lockers:[...parcelBack,[21,'沿坡道上行到快递点'],[25,'沿球场旁的人行道上坡'],[27,'从岗亭旁返回校内']],
  muse:[[5,'沿站台回书院站'],[9,'从思廷大门出去'],[16,'沿中庭走向思廷正门']]
}

function approach(leg,stage,{via,join}){
  const first=stage?.points[join]
  if(first&&(flat(leg.at(-1),first)>.01||Math.abs(leg.at(-1)[1]-first[1])>.01))
    throw new Error('Disconnected approach at '+via)
  const shift=leg.length-1-join
  const extend=(a,b)=>[...a,...(b||[]).filter(([i])=>i>join).map(([i,label])=>[i+shift,label])]
  return {...stage,points:[...leg,...(stage?.points.slice(join+1)||[])],
    signs:extend(signs[via],stage?.signs),back:extend(back[via],stage?.back)}
}
// The delivery rider reaches the counter to collect a bag. The first-person
// tour stops just short of that hand-off so the sign stays in frame. The
// same queue aisle remains open if the visitor wants a closer look.
function viewCounter(stage,key){
  const points=[...stage.points],a=points.at(-2),b=points.at(-1)
  const step={second:2.344,lift:2.344,tea:.93,pizza:1.857,wind:1.876,muse:1.641}[key]??1.853
  const k=Math.min(.937,step/flat(a,b))
  points[points.length-1]=b.map((x,i)=>x+(a[i]-x)*k)
  return {...stage,points}
}
export function itinerary(model,spec){
  const {order,via,key}=spec
  const shop=order?model.pickups.get(orders[order-1].shop):null
  const choices=key==='lift'?shop.alternatives:[shop]
  const branches=choices.map(path=>{
    const parts=path?[...path.stages]:[]
    if(via)parts[0]=approach(model.collegeWalks[via],parts[0],spec)
    if(shop?.handoff?.face)parts[parts.length-1]=viewCounter(parts.at(-1),key)
    const stages=[]
    for(const part of parts)stages.push(strip(part,null,stages.at(-1)?.end))
    return {stages,lift:path?.lift,total:stages.at(-1).end}
  })
  return {spec,branches,face:shop?.handoff?.face}
}
