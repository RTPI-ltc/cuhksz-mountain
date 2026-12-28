// Stage and arcade share the same ground floor. The small slope in
// the rusted portal is part of the route, with a landing at either end.
const intoHall=[
  [2,'钢板门斗','从四个白字下方走到黑色坡道前。','下坡后走出门斗，回到长廊。','坡脚','capsule'],
  [4,'隔音门','沿着金属小坡上行，穿过黑色双扇门。','从厅内穿过隔音门，沿金属小坡往下走。','门内','tsslope'],
  [7,'演出区','走过门扇后向右前方走，到演出区中央。','从中央朝斜对面的隔音门走。','厅中央','blackbox']
]
const table=[
  [1,'长桌前','朝长廊里两排木桌中间走。','绕开桌角，回到剧场入口前。','桌前','tschairs'],
  [2,'吊饰下','沿两排木凳间的走道直走。','沿着两排木凳往回走。','走道','tsdiner']
]
const stops={
  capsule:['从木平台到剧场','穿过两排车位，走到时空胶囊门外',[
    [3,'花箱之间','从正对志仁楼的木平台出发，绕开花箱走到砖地上。','走过两排花箱，回到木平台中央。','砖路','timber'],
    [6,'白柱外廊','从停车区空出的过道直走，进到白柱后面。','穿过白柱间的空隙，沿砖路走到花箱前。','廊下','tscourt'],
    [8,'剧场门前','左转沿着柱廊走过长桌，在锈红门斗前右转。','向左走过长桌，沿柱廊走到木平台对面。','入口','capsule']]],
  tslift:['到首层电梯前','绕过锈红墙角，找到一楼索引',[
    [1,'白墙一侧','面向入口左转，往白色设备门走。','从白墙一侧往长桌方向走，回到剧场正前方。','白墙','tslift'],
    [3,'首层电梯','过了锈红色墙角右转，在电梯前停下。','背对电梯走到墙角外，左转回到外廊。','电梯','tsdirectory']]],
  tsdiner:['从门斗到长桌','走到黄绿吊饰下方',table],
  tsreturn:['穿过长廊','沿着两排木桌走到自行车旁',[
    ...table,[4,'桌子尽头','走到两排长桌尽头，向右转到白柱旁。','绕回桌子末端，从两排长凳中间往前走。','柱下','tsreturn']]],
  blackbox:['走进黑匣子剧场','穿过门斗和隔音门，站到演出区中央',intoHall],
  tscontrol:['走到折叠椅前','从门外穿过平地演出区，再看窄梯和灰椅',[
    ...intoHall,[9,'收起的座椅','面向 TSC 字样左转，走到窄梯旁的灰椅前。','背对灰椅，朝浅色端墙走到厅中央。','座椅','tscontrol']]],
  tswall:['走到演出区尽头','从门外走到舞台灯下，沿长边看过去',[
    ...intoHall,[9,'端墙下','面向 TSC 字样右转，朝浅色墙边的窄门走。','从窄门旁朝看台走，回到厅中央。','端墙','tswall']]]
}

export const capsuleGuides=Object.entries(stops).map(([key,[title,detail]])=>{
  const crossing=key==='capsule'
  return {key,title,detail,view:crossing?'timber':'capsule',image:key,from:crossing?'志仁楼木平台':'剧场门前',
    group:'志仁楼 · 时空胶囊',scenic:true,capsuleWalk:true,look:key==='tslift'?'tsdirectory':key}
})

export function capsuleDirections({leg,join},{key}){
  const path=name=>leg('Time Space Capsule · '+name)
  let points
  if(key==='capsule')points=join(leg('Zhi Ren · deck centre'),leg('Zhi Ren · garden').slice(1),
    leg('Zhi Ren · garden to theatre'))
  else if(key==='tslift')points=path('towards the lift')
  else if(key==='tsdiner'||key==='tsreturn')points=path('pendant tables').slice(0,key==='tsdiner'?3:5)
  else{
    points=join(path('through the marquee'),path('to the centre'))
    if(key!=='blackbox')points=join(points,path(key==='tswall'?'stage right':'folded seats'))
  }
  const steps=stops[key][2]
  if(steps.at(-1)[0]!==points.length-1)throw Error('Missing last stop for '+key)
  return {points,code:'1F',signs:steps.map(([i,,text])=>[i,text.split('。')[0]]),back:steps.map(([i,,,text])=>[i,text])}
}

export function capsuleSheets(section){
  return Object.fromEntries(capsuleGuides.map(({key,from})=>{
    const steps=stops[key][2]
    return [key,steps.map(([i,name,caption,,to,source],j)=>
      section(name,caption,j?steps[j-1][0]:0,i,j?steps[j-1][4]:from,to,source))]
  }))
}
