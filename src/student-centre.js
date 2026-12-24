import {site,lowerGrid} from './site.js'
import {entranceGlass} from './teaching-halls.js'
import {floors,stairs,liftLobby,storey,elevatorX} from './student-plan.js'
import {studentSkin} from './student-skin.js'
import {studentFront,yyr,shx} from './student-front.js'

import {studentCourts} from './student-courts.js'
import {studentRooms} from './student-rooms.js'
import {studentDining} from './student-dining.js'

import {studentArcade} from './student-arcade.js'
import {studentIslands,studentLines} from './student-menu.js'
import {orders} from './dining.js'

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
  studentArcade(k)
  studentRooms(s,panes)
  entranceGlass(k,film,'Student Centre · flexible door film').renderOnly=true
  entranceGlass(k,panes,'Student Centre · windows and glazed doors')
  const a=storey(s,0),b=storey(s,1)
  const from=[a.q(319.237,-28.698),a.q(319.37,-36.388)]
  const lower=[...from,a.q(yyr,-42.583),a.q(yyr,-46.998),a.q(yyr,-54.996)]
  const upper=[...from, ...flights[0],b.q(shx,-56.807),b.q(shx,-61.522)]
  const transfer=lifts.map((lift,j)=>{
    const via=[...from,a.q(312.748,-36.383),a.q(312.42,-38.45),a.q(312.211,-42.89),a.q(elevatorX[j],-42.89),lift.point(0)]
    const exit=[lift.point(1),b.q(elevatorX[j],-42.89),b.q(311.316,-42.89),
      b.q(311.316,-56.783),b.q(315.32,-56.783),b.q(shx,-56.807),b.q(shx,-61.522)]
    k.passage('Student Centre · plaza to lift '+(j+1),...via)
    k.passage('Student Centre · lift '+(j+1)+' to Shanghexuan',...exit)
    return {via,exit,lift}
  })
  k.passage('Student Centre · plaza to Youranju',...lower)
  k.passage('Student Centre · plaza and stairs to Shanghexuan',...upper)
  const lobby=[[1,'步行到学生中心']]
  const door=[...lobby,[4,'从黄墙玻璃门进学一'],[7,'进门左转，靠近水吧']]
  const leave=[[1,'穿过广场回到车边'],[4,'从黄墙玻璃门出门'],[7,'从水吧旁回到主通道']]
  const register=(id,definition)=>k.pickups.set(orders[id-1].shop,{preview:2,...definition})
  for(const [j,[id,name]] of studentLines[0].entries()){
    const points=[...lower,...service.line(0,j)]
    const last=points.length-1
    const turn=j<5?'左转':j===5?'直走':'右转'
    const title=id===1?'港岛记烧腊':name
    register(id,{stages:[{code:'1F',points,
      signs:[...door,[last-3,'沿两座绿色柜台间的通道走到餐线'],[last-2,turn+'到'+title+'一侧'],[last,'到'+title+'取餐']],
      back:[...leave,[last-1,'从餐线回到中间通道']]}]})
  }
  // Both islands are on the way in. Stop at the customer-facing edge
  // instead of taking the courier all the way to the rear serving wall.
  for(const [i,[id,name]] of studentIslands.entries()){
    const points=[...lower,...service.islands[i]]
    const last=points.length-1
    register(id,{stages:[{code:'1F',points,
      signs:[...door,[last-1,i?'沿主通道到红椅旁，向右转':'左前方，绕到水吧立牌左侧'],
        [last,'到'+name+(i?'取煲仔饭':'取饮品')]],
      back:[...leave,[last,i?'从红椅旁走回水吧':'从立牌旁回到入口']]}]})
  }
  for(const [j,[id,name]] of studentLines[1].entries()){
    const line=service.line(1,j)
    const atCounter=(entry,signs,back)=>{
      const points=[...entry,...line],last=points.length-1
      return {code:'2F',points,
        signs:[...signs,[last-3,'沿卡座旁的过道走到餐线'],[last-2,j?'向右沿餐线找'+name:'直走到左端的盖码饭窗口'],
          [last,'到'+name+'取餐']],
        back:[...back,[last-1,'从餐线回到用餐区主通道']]}
    }
    const alternatives=transfer.map(({via,exit,lift})=>({lift,stages:[
      {code:'1F',points:via,signs:[...lobby,[4,'楼梯左边进电梯厅']],back:[[4,'出电梯厅，穿过广场']]},
      atCounter(exit,[[2,'出电梯向右'],[6,'走过露台进入尚荷轩']],
        [[4,'穿过露台回电梯厅'],[8,'从玻璃门走到露台']])
    ]})).reverse()
    register(id,{alternatives,stairs:['1F',a.y(),'2F',b.y()],stages:[
      atCounter(upper,[...lobby,[5,'沿左侧楼梯上二楼'],[7,'上楼右转进学二']],
        [[1,'穿过广场走回车边'],[5,'沿台阶下到一楼'],[8,'从玻璃门出门左转']])
    ]})
  }
  for(let i=1;i<flights.length;i++){
    const f=storey(s,i)
    const via=i===1?[f.q(319.812,-56.691),f.q(326.839,-56.827)]:
      i===3?[f.q(328.852,-77.875),f.q(316.809,-77.875),f.q(316.809,-76.225),f.q(314.614,-76.225)]:[]
    k.passage('Student Centre · landing '+(i+1),flights[i-1].at(-1),...via,flights[i][0])
  }
}
