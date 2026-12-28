// The same surveyed doorway and stair axes are used in the walk audits,
// the map and the delivery guide. The kerb varies with the departure road
// so onCampus supplies that first point when the scooter is parked.
import {site,lowerGrid} from './site.js'
import {museFrame} from './streetscape.js'
import {orders} from './dining.js'
import {lunaEye,lunaStops} from './muse-menu.js'

export function pickupRoutes(model,k){
  const paths=new Map(model.walks.map(w=>[w.name,w.points]))
  const walk=id=>{
    if(!paths.has(id))throw new Error('Missing campus passage '+id)
    return paths.get(id)
  }
  const q=site(k,lowerGrid,0).q,m=site(k,museFrame,0).q
  function add(n,preview,points,signs,back,stairs){
    const {shop,floor}=orders[n-1]
    if(k.pickups.has(shop))throw new Error('Duplicate counter '+shop)
    k.passage('Pickup · '+shop,...points)
    k.pickups.set(shop,{preview,stairs,stages:[{code:floor,points,signs,back}]})
  }

  // The assembly hall sits over the dining rooms. Both the active
  // entrance and the guidance follow the lower route to Conference I.
  const west=walk('Li Wen · west stair')
  const foyer=walk('Li Wen · 1F foyer')
  const toThird=[...west,...foyer.slice(0,2),...walk('Li Wen · side hall to third set of doors')]
  const floor=['2F',59.903,'1F',54.23]
  const down=[[2,'从礼文堂西侧走到楼梯口'],[8,'沿折返楼梯下到一楼'],[11,'沿下层走廊走到玻璃门'],[13,'进入会议楼Ⅰ门厅']]
  const up=[[2,'回到电动车旁'],[7,'沿折返楼梯上到二楼'],[11,'出门，沿下层走廊走到楼梯'],[14,'从门厅西侧出门']]
  for(const n of [3,16,17,18,19]){
    const lane=walk('Lakeview · window '+n)
    const name=n===3?'饺饺好运':orders[n-1].shop
    add(n,2,[...west,...foyer,q(758.703,-68.069,54.23),...lane],
      [...down,[16,'从第一组门进入望湖楼'],[18,'走到档口一侧的通道'],[19,'沿档口走到'+name],[20,'到'+name+'取餐']],
      [...up,[16,'穿过第一组门回到门厅'],[18,'沿档口回到入口'],[20,'走出取餐区']],floor)
  }
  add(15,2,[...toThird,...walk('Lakeview · yogurt counter')],
    [...down,[15,'沿门厅走到第三组门'],[18,'进望湖楼，到小食区'],[20,'沿过道走到粉色招牌前'],[21,'到乐悠格取餐']],
    [...up,[16,'沿门厅返回西侧'],[18,'穿过第三组门回到门厅'],[21,'回到小食区外侧过道']],
    floor)

  add(10,2,[...toThird.slice(0,16),q(783.399,-57.746,54.23),q(783.399,-63.164,54.23),q(783.399,-66.13,54.23),
    ...walk('The Coli Lofty · tea counter')],
    [...down,[16,'沿门厅走到第四组门'],[18,'穿过玻璃门，到骊轩一侧'],[21,'穿过骊轩玻璃门'],[23,'从收银台旁的门框进去'],[24,'经过卡座后左转'],[26,'沿两排桌椅之间的走道直走'],[27,'到绿色柜台取点心']],
    [...up,[16,'沿门厅走回西侧'],[18,'从第四组门回到门厅'],[21,'穿过玻璃门回到外廊'],[23,'从收银台旁走出内门'],[24,'在卡座尽头右转'],[27,'沿两排桌椅回到入口一侧']],
    floor)

  // Beneath the B block, then up both flights to the opening beside
  // the blue header. The pickup is on the near side of the glass hall.
  add(5,3,[q(187.44,-85.67,58.75),q(198.836,-85.604,58.75),
    ...walk('Shaw dining stair'),...walk('Shaw B · side counter').slice(1)],
    [[2,'沿雨棚到 B 座楼下'],[5,'穿过架空层，进楼梯间'],[8,'上半层，在黄色墙前转弯'],[12,'再上一段楼梯到二楼'],[15,'从蓝色卷帘旁进侧厅'],[18,'沿花箱走到现包水饺窗口']],
    [[2,'沿廊下回到停车处'],[5,'走出楼梯间，穿过架空层'],[8,'下到一楼，往出口走'],[12,'下半层，在平台转弯'],[15,'走到蓝色卷帘旁的楼梯'],[18,'经过花箱，走回侧厅']],
    ['1F',58.73,'2F',63.08])
  const hallWalk=walk('Luna · door to the main cross aisle')
  for(const [n,name,,,x] of lunaStops){
    const sweet=n===34
    const floor=hallWalk[0][1]-.009
    const at=(x,z)=>m(-20.74+lunaEye[0]+x,-32.83+lunaEye[1]+z,floor)
    // Use the actual opening in the B podium (Muse B, u=13.74).
    const points=[m(13.914,-64.361,82.28),m(20.592,-54.333,82.28),m(12.297,-39.873,82.28),m(9.16,-32.28,82.22),m(-.22,-26.113,82.296),
      m(-20.74,-26.113,82.296),...hallWalk.slice(0,sweet?3:4),
      at(x,sweet?4.327:-3.74),at(x,sweet?5.01:-6.71)]
    const end=points.length-1
    const turn=sweet?'进门左转，到绿色拱门前':(x<8.874?'沿过道向左转，找':'沿过道向右转，找')+name
    add(n,6,points,
      [[0,'沿斜向树列走到思廷北广场东侧'],[1,'走到思廷 B 栋架空通道'],[3,'穿过楼下，沿中庭向右转'],[5,'沿排水沟走到玻璃门前'],[7,'穿过两扇玻璃门'],[end-1,turn],[end,'到'+name+'取餐']],
      [[0,'沿北广场东侧走回路边'],[2,'穿过 B 栋架空通道回到广场'],[3,'往 B 栋通道方向走'],[5,'出门向右沿中庭走'],[7,'沿主通道走到玻璃门'],[end,'离开柜台，回到主通道']])
  }

  add(7,8,[...walk('Harmonia · main road and A steps'),...walk('Harmonia · via the wordmark to Haroma'),
    ...walk('Haroma · western counter').slice(1)],
    [[3,'从祥波正门走到台阶'],[5,'沿台阶下到 A 座前'],[7,'经过 HARMONIA 字牌'],[10,'沿 B 座走到红墙前'],[12,'进香波餐厅'],[14,'到西餐窗口取披萨']],
    [[3,'沿台阶回到主路'],[5,'从 A 座前走回台阶'],[7,'沿字牌一侧回到广场'],[10,'沿广场返回'],[14,'从红墙玻璃门离店']])

  add(8,2,[[-212.389,56.539,411.363],...walk('MUS Canteen · east to noodle counter')],
    [[1,'沿育人楼临路一侧走到入口'],[3,'从玻璃门走进食堂'],[4,'沿横向过道走到木格栅下'],[5,'右转到潮味粉面档口']],
    [[1,'出门沿路边返回停车处'],[3,'从育人楼玻璃门出门'],[4,'左转回到临路的门'],[5,'走回桌椅之间的主过道']])

  add(9,1,[q(649.04,123.324,57.92),...walk('Le Stelle · upper door to dining room')],
    [[1,'走向教学楼 A 临街一面'],[3,'从星想玻璃门进去'],[5,'经过海报，走到楼梯口'],[6,'沿玻璃屏风下楼'],[9,'在甜品柜前取餐']],
    [[1,'穿过廊下回到路边'],[3,'从星想临街一侧出门'],[5,'从楼梯上到门厅'],[9,'转到屏风旁的楼梯']],
    ['临街',58.031,'下首层',55.08])

  // Teaching D is a different building from the Teaching Complex.
  // The street is one full floor below the tea room, at the same grade
  // as the covered bookshop and convenience store.
  add(20,2,[q(413.58,123.02,54.12),...walk('Teaching D · front to service court').slice(1).reverse(),
    q(421.2,39.14,59.66),...walk('Cup of Tea')],
    [[1,'进张灵斌楼下首层'],[5,'沿楼梯上到一楼'],[7,'穿过一楼长廊'],[9,'走到一瓯茶玻璃门内'],[10,'到奶盖茶取餐台']],
    [[1,'从楼下回到路边'],[4,'沿原楼梯下到下首层'],[7,'穿过一楼长廊到楼梯口'],[10,'从玻璃门离店']],
    ['下首层',54.36,'1F',59.66])
  add(21,2,[q(799.61,38.2,54.43),...walk('Teaching Complex D north entry').slice(0,-2),
    ...walk('Symposium coffee counter').slice(1)],
    [[1,'走到教学综合楼 D 座入口'],[4,'上楼到二楼回廊'],[6,'绕过侧墙去会饮咖啡'],[8,'到木色吧台取餐']],
    [[1,'出门走向东门一侧'],[3,'沿楼梯下到一楼'],[5,'绕到二楼楼梯口'],[8,'离开咖啡吧，沿回廊返回']],
    ['1F',54.69,'2F',58.65])
  add(22,1,[walk('Research A · arcade through café to coffee terrace').at(-1),
    ...walk('Research A · coffee counter')],
    [[1,'从科研楼 A 庭院进店'],[3,'到咖啡机旁取餐']],
    [[0,'穿过庭院回到停车处'],[3,'从庭院一侧出门']])
  const court=q(390.10,112.69,54.42)
  const yard=[court,q(376.71,87.199,54.37),q(379.77159,83.82812,54.36),q(368.82,62.61,54.35)]
  const arc=walk('Roof light through to Teaching D').slice(1,-1).reverse()
  const books=[...yard,...arc,...walk('Uchiyama Books')]
  const last=books.length-1
  add(24,last-9,books,
    [[3,'经过全家外的服务庭院'],[6,'绕到外梯左侧'],[11,'穿过横梁下的通道，沿黄色窗框向前'],[15,'经过三把椅子和樂園，走到天窗下'],[last-9,'循木格栅招牌找内山书店侧门'],
     [last-7,'从玻璃侧门进书店'],[last-5,'在环形书架前右转，走到书架另一侧'],
     [last-3,'从展台和环形书架之间穿过'],[last-1,'沿发光吊牌走向咖啡吧台'],[last,'到咖啡机旁取餐']],
    [[3,'穿过服务庭院返回停车处'],[6,'从梯脚外侧绕到全家门前'],[11,'穿过柱廊，沿左侧走向外梯'],[15,'从理发店门口直走'],[last-9,'沿书店侧窗走回天窗下'],
     [last-7,'走出书店的玻璃侧门'],[last-6,'沿侧窗去门口'],[last-4,'绕过环形书架'],
     [last-2,'从书桌旁左转'],[last,'朝收银台方向回到主厅']])
  add(25,5,[...yard,...walk('FamilyMart')],
    [[1,'沿下首层庭院前行'],[3,'走到外梯旁的全家门前'],[5,'走进全家便利店'],[6,'沿左侧货架通道走到尽头'],[8,'右转到鲜食柜台取便当']],
    [[1,'沿庭院回到路边'],[3,'沿门廊回到庭院'],[6,'从玻璃门离开便利店'],[8,'沿左侧货架通道返回店门']])
  add(26,4,walk('Lawson · street to hot food'),
    [[1,'在上园路下车，走向思廷北广场'],[3,'沿 P 栋玻璃外廊走过 ATM'],[5,'右转进罗森的玻璃门'],
      [7,'沿座位区左侧进入货架通道'],[9,'到左侧鲜食柜台取餐']],
    [[2,'走回上园路停车处'],[4,'沿外廊经过 ATM'],[6,'走出罗森，左转往上园路'],
      [8,'从货架通道走回就餐区'],[9,'离开鲜食柜台']])
  const sandwich=walk('Student quadrangle · west to Subway')
  add(27,4,sandwich,[
      [2,'从学生中心门前走向连廊'],[4,'沿林荫道走到下沉广场楼梯口'],[8,'从西侧楼梯下到木板地'],
      [12,'沿木板地走向赛百味'],[16,'从左边玻璃门进店'],[18,'右转到收银台旁取餐']],
    [[2,'走回学生中心门前停车处'],[4,'从梯口右侧沿连廊回广场'],[8,'沿西侧楼梯上一楼'],
      [12,'经过木板地回到楼梯口'],[16,'从玻璃门回到广场'],[18,'沿柜台回到入口']],
    ['1F',59.562,'下首层',54.456])

  for(const {index,shop} of orders){
    const venue=k.pickups.get(shop)
    if(venue.desks)continue
    const counter=k.handovers.get(index+1)
    if(!counter)throw Error('No service point for '+shop)
    const {stand,turn}=counter
    venue.handoff=counter
    for(const path of [venue,...(venue.alternatives||[])]){
      const stage=path.stages.at(-1),approach=stage.points
      stand[1]=approach.at(-1)[1]
      const aisle=turn?approach:approach.slice(0,-1)
      stage.points=[...aisle,stand]
    }
    const [from,to]=venue.stages.at(-1).points.slice(-2)
    k.passage('Service · '+shop,from,to)
  }
}
