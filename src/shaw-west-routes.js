// The direct climb, the court stair and the return from B all reach
// the same landing. Reuse the geometry's actual measured tread endpoints.
import {studyGuides,studyDirections,studySheets} from './shaw-study-routes.js'
const labels={
  shawdoor:['从东座去 D 座','在有盖楼梯顶过车道，绕过灯箱后上三楼','东座连廊','shawbridge'],
  shawstage:['多功能房 F301','从玫红色 D 字旁上楼，穿过后庭走到红幕前','D 字路口','shawletter'],
  shawclass:['活动室 F302','从西座庭院上三楼，沿架空层穿过 F 座到教室','西座中庭','shawwest'],
  shawzen:['冥想室 E301','从中庭登上两段外梯，沿 E 座走廊进入木地板静室','西座中庭','shawwest'],
  shawspace:['逸空间 E302','从中庭登上连桥，经 E 座玻璃门去窗边的橙色沙发','西座中庭','shawwest']
}
export const westGuides=Object.entries(labels).map(([key,[title,detail,from,view]])=>({
  key,title,detail,image:key,from,view,group:'逸夫西座 · 连廊与房间位置推定',scenic:true,shawWest:true
})).concat(studyGuides)
// [last point, outbound instruction, inbound instruction]
const rise=[
  [2,'从 D 字背后沿第一段楼梯上到半层','沿 D 字后的楼梯下楼'],
  [4,'在木格栅里面转身，绕到另一侧','在半层平台绕到另一侧'],
  [6,'顺扶手上到二楼','走下台阶到半层平台'],
  [8,'沿着 D 座黄墙走到走廊中段','沿 D 座墙面走回楼梯'],
  [10,'向左走到平台外侧，找到下一组楼梯','从楼梯口回到靠墙的走廊']]
const bend=[
  [3,'面向金色 E 字往右走，经过有彩绘的方柱','沿着柱画回到中庭'],
  [5,'上窄梯到半层，在平台向右转身','从折返平台走下窄梯'],
  [7,'绕过中间的栏杆，走到扶手另一边','走过折返平台'],
  [9,'上二层，向左转进横向走廊','下楼到转弯处'],
  [11,'走到 D 座墙边，向右沿窄廊走','沿墙回到折返梯上方'],
  [13,'向右走到平台外侧，左转上楼','沿窄廊回到黄墙旁']]
const upper=[
  [2,'上到露天梯中间的平台，继续直走','走下第二段露天梯到二层'],
  [4,'抵达三层，右手是 D 座，左手是连桥','沿露天梯下到中间平台']]
export function westDirections({leg,join},spec){
  if(spec.view==='shawdoor')return studyDirections({leg,join},spec.key)
  const west=name=>leg('Shaw West · '+name),d=west('letter to third floor'),cross=west('D overbridge to E and F')
  const signs=[],back=[]
  let points
  const add=(path,items)=>{
    const base=points?points.length-1:0
    points=points?join(points,path):path.slice()
    if(items.at(-1)[0]!==path.length-1)throw Error('Incomplete directions to '+spec.key)
    for(const [n,a,b] of items){signs.push([base+n,a]);back.push([base+n,b])}
  }
  if(spec.view==='shawbridge'){
    add(leg('Shaw link'),[[2,'上有盖楼梯，到休息平台','沿楼梯下到东座连廊'],[4,'走上第二段楼梯，来到路边','往下走到楼梯中间的平台'],
      [6,'穿过雨棚下的车道，在墙前左转','过车道，回到下行楼梯']])
    add(west('to D letter'),[[2,'沿雨棚走向前方的灯箱','沿雨棚回到路口'],[5,'走上灯箱右边的矮台阶','下矮台阶回到雨棚下']])
    add(d.slice(0,11),rise)
  }else if(spec.view==='shawletter'){
    add(west('around the bulbs'),[[2,'从灯箱右侧向灰色雨棚柱走','过路缘回到 D 字对面'],[5,'沿着路缘走上灯箱背后的矮台阶','走下矮台阶，到路缘旁']])
    add(d.slice(0,11),rise)
  }else add(west('paired terraces'),bend)
  add(d.slice(10),upper)
  if(spec.key==='shawdoor'){
    add(cross.slice(0,2).reverse(),[[1,'向右转到 D 座三楼玻璃门前','从玻璃门回到楼梯口']])
  }else{
    add(cross.slice(1),[[1,'向左沿连桥走到 E 座门前','顺连桥回到 D 座楼梯']])
    if(spec.key==='shawstage'||spec.key==='shawclass'){
      const rear=west('rear court')
      add(rear.slice(0,3),[[2,'在玻璃门外向右走到后院','沿长廊走回 E 座门前']])
      if(spec.key==='shawstage'){
        add(rear.slice(2),[[2,'右转从天井旁走向 F301 的玻璃门','从玻璃门外沿天井走向连廊']])
        add(leg('Shaw F · F301 function hall'),[[2,'穿过玻璃门进会场','出玻璃门，走到连廊上'],
          [4,'经过窗边叠椅，往会场中央走','沿会场中间走向玻璃门'],[5,'到金色气球旁看舞台','离开红幕，向会场中间走']])
      }else{
        add(west('hillside garden'),[[2,'沿着后院的栏杆，穿过整段长廊','沿栏杆走向天井']])
        add(west('E to F').slice(1),[[2,'在弯角向右，进 F 座廊门','离开 F 座，向左回到长廊']])
        add(leg('Shaw F · tower passage'),[[2,'沿走廊走到底，向右穿过玻璃门','从教室出来回到 F 座走廊']])
        add(leg('Shaw F · F302 classroom'),[[2,'进门左转，绕过第一排长桌','走回教室门口'],[4,'在讲桌前右转，走进中间的过道','沿过道走到讲桌旁']])
      }
    }else{
      const gallery=leg('Shaw E · connecting gallery')
      add(gallery.slice(0,2),[[1,'直行穿过 E 座玻璃门','从玻璃门回到连桥']])
      if(spec.key==='shawzen'){
        add(gallery.slice(1,3),[[1,'沿长廊走过逸空间，在尽头右转','沿长廊穿过逸空间门前']])
        add(leg('Shaw E · approach to E301'),[[1,'在支廊左侧找到 E301','向右转出支廊']])
        add(leg('Shaw E · quiet room'),[[2,'进入冥想室的木地面','离开冥想室'],[4,'右转，沿水墨画走到格门前','沿水墨画走回门口']])
      }else{
        add(leg('Shaw E · shared room'),[[1,'沿走廊找到右手的 E302','走回连桥旁的玻璃门'],[2,'进门直行，走到顶灯下','穿过门口回到走廊']])
        add(leg('Shaw E · E302 lounge'),[[2,'向左前方走，找到窗边的高背座椅','离开橙色高背座椅，走向门口']])
      }
    }
  }
  return {points,signs,back,code:'1F–3F'}
}

export function westSheets(s){
  const garden=[
    s('柱画和两座金字','从 E 座入口向右走，经过彩绘立柱和红色消防管，找到靠花坛的窄梯。',0,3,'中庭','梯口','shawwest'),
    s('折返梯','上半层，在平台向右转身，沿另一边的扶手登上二层。',3,9,'一层','二层','shawstairs'),
    s('临院平台','先沿廊走到黄墙旁，向右绕过楼梯下方，再折到上行梯脚。',9,13,'二层','梯脚','shawlanding'),
    s('露天梯和连桥','向上穿过半层平台。楼梯尽头向左走，沿着两侧的栏杆到 E 座门口。',13,18,'梯脚','三楼','shawe')]
  const entry=i=>[
    s('D 字背后的楼梯','在半层绕过中间的扶手，向右转身上到二层。',i,i+7,'灯箱','二层','shawporch'),
    s('黄墙旁的外廊','沿楼面直走，走到平台中间左转，面向更高处的露天梯。',i+7,i+10,'二层','露天梯','shawlanding')]
  return {
    ...studySheets(s),
    shawdoor:[
      s('连廊下的台阶','从东座沿雨棚上到车道旁，过路后在灰墙前左转。',0,6,'东座','西座','shawbridge'),
      s('雨棚转角','从花箱和楼体之间走过，沿右侧矮台阶走到 D 字背后。',6,11,'西座','灯箱','shawcanopy'),
      ...entry(11),s('D 座三层','从中间的露天梯上去，向右转到 D 座玻璃门口。',21,-1,'露天梯','三层','shawdoor')],
    shawstage:[
      s('从路口过车道','向玫红色大字右手边走，从雨棚柱旁的矮台阶登上台面。',0,5,'路口','灯箱','shawletter'),
      ...entry(5),
      s('两段露天梯','沿扶手上到第三层。向左转走向 E 座的玻璃门。',15,20,'露天梯','连桥','shawe'),
      s('绕过天井','在玻璃门前右转，直走后再右转，进入后院临山一侧。',20,24,'连桥','F301','shawrear'),
      s('穿过会场','从玻璃门进去，经过临窗叠椅和灯架，走到红色舞台前。',24,-1,'玻璃门','舞台','shawstage')],
    shawclass:[...garden,
      s('后庭长廊','从 E 座门前右转，沿后庭走廊向西走到尽头。',18,22,'连桥','后庭','shawrear'),
      s('走进 F 座','右转穿入塔楼，走到走廊深处，通过侧门。',22,26,'后庭','教室门','shawcourtairwest'),
      s('F302 活动室','沿着最前排书桌的外侧走，找到两列座位之间的过道。',26,-1,'教室门','活动室','shawclass')],
    shawzen:[...garden,
      s('E 座的内走廊','穿过玻璃门，走到廊道西头，右转进入支廊。',18,21,'连桥','E301','shawe'),
      s('木地板与格门','从左边的小门进入，向右沿水墨墙走向格门，脚边是浅色木地板。',21,-1,'门口','冥想室','shawzen')],
    shawspace:[...garden,
      s('穿过 E 座门厅','进门直走，在走廊中间右转，走过玻璃隔扇。',18,21,'连桥','E302','shawe'),
      s('橙色高背座椅','从长方形顶灯下走过，找窗边木墙和灰色小茶几。',21,-1,'门口','逸空间','shawspace')]
  }
}
