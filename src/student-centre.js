import {site,lowerGrid} from './site.js'
import {entranceGlass} from './teaching-halls.js'
import {floors,stairs,liftLobby,storey,elevatorX} from './student-plan.js'
import {studentSkin} from './student-skin.js'
import {studentFront,yyr,shx} from './student-front.js'

import {studentCourts} from './student-courts.js'
import {studentRooms} from './student-rooms.js'
import {studentDining} from './student-dining.js'

export function studentCentre(k){
  const s=site(k,lowerGrid,59.45),panes=[]
  k.art.area('Student Centre')
  floors(s)
  const flights=stairs(s)
  k.flush('Student Centre · gallery decks and steps')
  const lifts=liftLobby(s)
  studentSkin(s,panes)
  const film=studentFront(s,panes)
  const service=studentDining(s,panes)
  studentCourts(s,panes,flights)
  studentRooms(s,panes)
  entranceGlass(k,film,'Student Centre · flexible door film').renderOnly=true
  entranceGlass(k,panes,'Student Centre · windows and glazed doors')
  const a=storey(s,0),b=storey(s,1)
  const from=[a.q(319.237,-28.698),a.q(319.37,-37.29)]
  const lower=[...from,a.q(yyr,-42.583),a.q(yyr,-46.998),a.q(yyr,-54.996)]
  const upper=[...from, ...flights[0],b.q(shx,-49.687),b.q(shx,-55.147)]
  const transfer=lifts.map((lift,j)=>{
    const via=[...from,a.q(312.42,-38.45),a.q(312.211,-42.89),a.q(elevatorX[j],-42.89),lift.point(0)]
    const exit=[lift.point(1),b.q(elevatorX[j],-42.89),b.q(311.316,-42.89),
      b.q(311.316,-50.168),b.q(315.32,-50.168),b.q(shx,-49.687),b.q(shx,-55.147)]
    k.passage('Student Centre · plaza to lift '+(j+1),...via)
    k.passage('Student Centre · lift '+(j+1)+' to Shanghexuan',...exit)
    return {via,exit,lift}
  })
  k.passage('Student Centre · plaza to Youranju',...lower)
  k.passage('Student Centre · plaza and stairs to Shanghexuan',...upper)
  for(const [name,id] of [['学一 · 悠然居',2],['杨国福麻辣烫',6],['东方宫牛肉拉面',1]]){
    const order=service(0,id)
    k.pickups.set(name,{preview:2,face:order.face,stages:[{code:'1F',points:[...lower,...order.points],
      signs:[[1,'步行到学生中心'],[4,'从黄墙玻璃门进学一'],[7,'沿中间通道走到餐线'],[11,'到'+order.name+'取餐']],
      back:[[1,'穿过广场回到车边'],[4,'从黄墙玻璃门出门'],[10,'从餐线回到中间通道']]}]})
  }
  const order=service(1,0)
  const alternatives=transfer.map(({via,exit,lift})=>({lift,stages:[
    {code:'1F',points:via,signs:[[1,'步行到学生中心'],[3,'楼梯左边进电梯厅']],back:[[3,'出电梯厅，穿过广场']]},
    {code:'2F',points:[...exit,...order.points],signs:[[2,'出电梯向右'],[6,'走过露台进入尚荷轩'],[11,'沿通道走到餐线'],[14,'到左边老长沙盖码饭取餐']],
      back:[[4,'穿过露台回电梯厅'],[8,'从玻璃门走到露台'],[13,'回到用餐区主通道']]}
  ]})).reverse()
  k.pickups.set('学二 · 尚荷轩',{preview:2,face:order.face,alternatives,
    stairs:['1F',a.y(),'2F',b.y()],stages:[
      {code:'2F',points:[...upper,...order.points],
        signs:[[1,'步行到学生中心'],[5,'沿左侧楼梯上二楼'],[7,'上楼右转进学二'],[12,'沿通道走到餐线'],[15,'到左边老长沙盖码饭取餐']],
        back:[[1,'穿过广场走回车边'],[5,'沿台阶下到一楼'],[8,'从玻璃门出门左转'],[14,'从餐线回到主通道']]}]})
  for(let i=1;i<flights.length;i++){
    const f=storey(s,i)
    const via=i===1?[f.q(319.812,-49.893),f.q(326.839,-49.529)]:[]
    k.passage('Student Centre · landing '+(i+1),flights[i-1].at(-1),...via,flights[i][0])
  }
}
