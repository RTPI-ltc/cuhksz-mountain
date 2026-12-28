// Walkers begin in the same square of paving as VR 132. The two
// approaches to the fan table are distinct on both plan and return.
const offers={
  giftshelf:['折扇展台','从纪念品店玻璃门进去，沿收银台一侧绕过圆窗，到折扇展台前'],
  giftback:['从展架回望圆窗','从右边进店，沿衣帽架转到后墙木格，从展台另一侧看向圆窗'],
  cardroom:['校园卡服务中心','在纪念品店门口左转，进白底校名牌下的玻璃门，走到紫色办卡台前'],
  citic:['中信银行窗口','进入校园卡中心，在紫色隔板旁右转，经过填单台，走到红凳前'],
  cardself:['自助服务区','从纪念品店走进共用大厅，沿长凳和填单台之间的过道走到文宣传架旁']
}
export const sunkenGuides=Object.entries(offers).map(([key,[title,detail]])=>({
  key,title,detail,image:key,view:'giftshop',from:'纪念品店门前',scenic:true,sunkenWalk:true,
  group:'下园 · 下沉广场的商店与服务大厅'
}))

export function sunkenDirections({leg,join},{key}){
  const signs=[],back=[]
  const step=(i,a,b)=>{signs.push([i,a]);back.push([i,b])}
  let points
  if(key.startsWith('gift')){
    const reach=leg('Gift shop · arcade to circular window')
    const aisle=leg('Gift shop · two sides of the screen')
    const end=leg('Gift shop · fan table')
    const left=key==='giftshelf'
    points=join(reach,left?aisle.slice(0,3):aisle.slice(2).reverse(),end)
    step(1,'朝门头下的两扇玻璃门直走','出门回到廊下的灰色方砖')
    step(3,'进店，走到圆窗前','经过圆窗走向玻璃门')
    if(left){
      step(4,'向左走到收银台和木竖条之间','从收银台边回到圆窗前')
      step(5,'右转绕过木竖条，面前是衣架','沿衣架一侧走回前厅')
    }else{
      step(4,'向右走，绕到屏风另一边','绕过屏风回到小木桌前')
      step(5,'左转沿衣帽架向店内走','沿帽子架走到前厅')
      step(6,'经过展台上的盆栽，在木格前转弯','从木格前拐向衣帽架')
      step(7,'沿后墙走到紫色靠垫附近','从靠垫旁沿着后墙走')
      step(8,'向左折回，回望圆窗','朝紫色靠垫和后墙走')
    }
    step(points.length-1,'靠近展台，停在展开的折扇旁','向衣架一侧走')
  }else{
    const street=leg('Gift Shop to Campus Card Services')
    const entry=leg('Campus cards · both sides of writing island')
    const foyer=leg('Campus cards · shared lobby')
    let tail
    if(key==='cardroom')tail=entry.slice(2)
    else if(key==='citic')tail=foyer
    else tail=join(foyer.slice(0,3),leg('CITIC · service desk and waiting'))
    points=join(street,entry.slice(0,3),tail)
    step(1,'走近纪念品店，在门外左转','在浅金色门头前转回廊下')
    step(2,'沿着玻璃窗，走到白底校名牌下','出门右转，朝浅金色格栅走')
    step(4,'右转，穿过双开玻璃门进入大厅','从紫色座椅旁走出大厅')
    if(key==='cardroom'){
      step(5,'往左沿紫色隔板前行','沿落地窗回到玻璃门旁')
      step(6,'在圆椅前停下','从办卡柜台走向窗边')
    }else{
      step(5,'进门右转，经过紫色座椅','沿紫色隔板走向玻璃门')
      step(6,'在红色背景板前左转，走到两区交界处','经过红色背景板，转向入口')
      if(key==='citic'){
        step(7,'经过填单台，朝银行窗口直走','从窗口沿着填单台外侧走')
        step(8,'在地面黄线和红色圆椅旁停下','沿地面黄线向右走')
      }else{
        step(7,'右转，走进长凳和填单台之间的过道','沿填单台回到两区交界处')
        step(10,'经过红色立柜，走到侧面落地窗前','从落地窗前沿长凳走')
        step(11,'向右转到自助机前','从自助机前走向落地窗')
      }
    }
  }
  return {points,signs,back,code:'下首层'}
}

export function sunkenSheets(s){
  const door=s('浅金色门头','向玻璃门走近，进门后看到小木桌和圆窗。',0,3,'门前','圆窗','giftshop')
  const lane=s('商店旁的玻璃门','向纪念品店走两步，在门外左转，沿着橱窗走到校园卡中心。',0,2,'廊下','门口','giftcross')
  const open=s('共用入口','白底校名牌下面的双开门通往共用大厅。',2,4,'门口','大厅','campuscard')
  const lobby=s('紫色座椅','进门右转，在红色背景板旁拐向银行窗口。',4,6,'大厅','等候区','cardfest')
  return {
    giftshelf:[door,s('收银台一侧','左转后沿衣架前行，在折扇展台前停下。',3,-1,'圆窗','展台','giftshirts')],
    giftback:[door,s('衣帽架一侧','进门右转，经过木竖条和展台侧面，在后墙木格前左转。',3,6,'圆窗','木格','giftstock'),
      s('回望圆窗','沿后墙往左走，从展台另一侧回望圆窗。',6,-1,'木格','展台','giftback')],
    cardroom:[lane,open,s('办卡柜台','沿着窗子和紫色隔板走到圆椅旁。',4,-1,'大厅','办卡区','cardroom')],
    citic:[lane,open,lobby,s('银行窗口','沿填单台外缘向里走，到红凳前。',6,-1,'等候区','窗口','cardchairs')],
    cardself:[lane,open,lobby,s('等候长凳','沿灰色长凳前方通道直走，经过红色立柜。',6,10,'等候区','玻璃窗','cardwait'),
      s('自助机','转向侧边文宣架，停在自助机前。',10,-1,'玻璃窗','自助机','cardself')]
  }
}
