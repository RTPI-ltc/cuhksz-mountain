// The street leads to three levels. Keep the original survey segments
// reversible so walks, handovers and terrace landings agree at every turn.
import {orders} from './dining.js'
const campus=['https://www.cuhk.edu.cn/zh-hans/event/20361','会议楼Ⅱ宴会厅']
const hall=['https://www.cuhk.edu.cn/zh-hans/article/9569','港中大（深圳）礼文堂']
const group='礼文堂 · 门廊与侧街'
const street='Li Wen · street between the hall and the hedge'
const covered='Li Wen · from side doors to the covered walk'
const lake=['Conference II · from the pier to the lake',[covered,1]]
const pier='Conference II · nine entrance steps'
const corner='Conference II · behind the corner'
const note='柱距、室外高差和车道远端走向按全景推定'
const start={halldoor:['礼文堂侧街','礼堂层']}
const tree={cx2corner:['会议楼Ⅱ后街','后街']}
const fromPier={cx2arch:['高门廊前','平台']}
const dining=j=>[
  [3,'一楼餐厅指示牌','沿礼堂走到两块深色路牌，转入楼梯口。','出楼梯后转向礼堂，沿绿篱回到侧门。','西梯','hallfood'],
  [9,'折返楼梯','沿着扶手下楼，在平台上转身再下一段。','从外廊走上折返梯，绕过中墙回到指示牌。','一楼','halldim'],
  [14,'会议楼Ⅰ门厅','沿外廊走到尽头，穿过玻璃门。','从门厅出来，在外廊转向西侧楼梯。','门厅',j?'loftyentrance':'lakeview']
]
const side=[
  [1,'中间一组门','顺着绿篱往临湖端走，经过最外侧的木门。','沿侧街回到最外侧那组木门。','木门','halldoor']
]
const toWater=[
  [2,'圆柱外侧','向湖边走，绕到大圆柱外侧。','绕过圆柱，沿斜黄线回到台阶前。','圆柱','cx2soffit'],
  [5,'廊下楼梯口','沿砖柱旁的通道走，在白色花架下转向湖边。','走过柱脚和斜撑，回到浅色屋檐下。','梯口','cx2arch']
]

const venues=[3,10].map((order,j)=>({
  group,note:'下行两段楼梯，门厅衔接及餐位按照片推定',
  record:['https://www.cuhk.edu.cn/zh-hans/page/181',j?'骊轩':'望湖楼位于会议楼Ⅰ一楼'],
  starts:{halldoor:['礼文堂侧街','2F–1F']},
  routes:{[j?'halldim':'hallfood']:[
    j?'从侧门下楼到骊轩':'从侧门下楼到望湖楼',
    j?'从第四组玻璃门走到绿色点心柜台':'从第一组玻璃门走到饺饺好运',
    'halldoor',['Li Wen · to the dining stair','Pickup · '+orders[order-1].shop],[
      ...dining(j),
      ...(j?[
        [17,'第四组玻璃门','沿门厅经过前三组玻璃门，到第四组门前。','沿门厅走过前三组玻璃门。','第四组门','loftyentrance'],
        [22,'骊轩入口','进入外廊，走过骊轩的店招和两扇玻璃门。','走出骊轩，经过店招后从第四组门走回门厅。','外廊','lxouter'],
        [25,'卡座过道','在收银台旁进门，绕到卡座中间。','走过收银台，穿过门框回到外廊。','卡座','lxroomway'],
        [28,'点心柜台','沿过道直走，在绿色柜台前停下。','背对柜台沿过道回到卡座旁。','柜台','loftybar']
      ]:[
        [17,'第一组玻璃门','在门厅转入第一组门，进入望湖楼。','从第一组门回到门厅。','店门','lakeview'],
        [19,'档口通道','走过隔开座位和档口的花槽。','从花槽旁的缺口走回店门。','餐线','lakecounter'],
        [21,'饺饺好运','沿档口找到紫色的饺饺好运招牌。','离开取餐位，沿档口原路返回。','取餐位','dumpling']
      ])
    ],j?'loftybar':'dumpling']}
}))

export const courtTours=[
  {group,note,record:hall,starts:start,routes:{
    hallniche:['走到对面的绿篱缺口','近看玻璃幕墙和白色竖向格栅','halldoor',['Shaw centre · hedge opening'],[
      [1,'绿篱缺口','穿过侧街，走到左右两排扶手中间。','走出绿篱的缺口，回到木门前。','格栅','hallniche']]],
    hallpair:['走进礼文堂考场','经过门廊，在成排白椅间找到 L11','halldoor',[
      [street,1,3],'Li Wen · across to the central door','Li Wen · from west doors','Li Wen · to L11'],[
      ...side,[2,'门廊','朝中间一组木门走。','离开木门，横穿门廊回到侧街。','门廊','hallpair'],
      [5,'穿过看台','穿过会打开的内门，从看台下进入考场。','穿过看台下的过道和两道门。','厅内','liwenhinge'],
      [7,'两张课桌','沿横向过道走到 L11 和 L12 之间。','从两张课桌之间走回看台下。','课桌','liwenrow']
    ],'liwenrow']
  }},
  ...venues,
  {group,note,record:campus,starts:start,routes:{
    cx2arch:['沿侧街到会议楼Ⅱ','走过礼堂木门，顺着绿篱找到九级台阶','halldoor',[
      [street,1],'Li Wen · to the nine steps'],[
      ...side,[2,'木格栅尽头','继续走过第三组木门。','沿礼堂走到第二组木门。','格栅','hallwalk'],
      [4,'砖柱前','穿过铺石广场，走到铜色砖柱前的黄线旁。','离开台阶，沿绿篱走回侧街。','台阶','cx2arch']]]
  }},
  {group:'会议楼Ⅱ · 高门廊与天鹅湖',note,record:campus,starts:fromPier,routes:{
    cx2door:['上九级台阶进大厅','登上平台，穿过木饰面下的玻璃门','cx2arch',[
      'Conference II · to the first tread',[pier,0,3],'Conference II · to the landing'],[
      [2,'台阶下','转向宽台阶，直走到第一阶前。','走下最后一阶，回到砖柱前。','台阶','cx2arch'],
      [3,'平台','沿扶手上九级台阶。','沿扶手走下九级台阶。','平台','cx2stairs'],
      [5,'木饰面下','在平台上左转，走向玻璃幕墙。','从玻璃门前回到平台中央。','入口','cx2stairs'],
      [7,'大厅','从中间的玻璃门进入会议楼Ⅱ大厅。','经中间的玻璃门走回平台。','大厅','cx2stairs']
    ],'cx2lobby'],
    swanroof:['从门廊去天鹅湖上廊','经过楼梯口，平走到观景平台','cx2arch',[...lake,'Conference II · lake parapet'],[
      ...toWater,[7,'临水栏板','绕过梯口，沿湖面一侧直走到花架尽头。','沿花架走回楼梯口。','栏板','cx2arch']]],
    swancourt:['从上廊下到湖边','沿白色花架下的长梯下行两段','cx2arch',[...lake,'Conference II · stair below the colonnade'],[
      ...toWater,[8,'休息平台','走下第一段直梯，在中间平台稍停。','走上第一段台阶回到上廊。','平台','cx2arch'],
      [10,'临湖架空层','继续向下，走到临湖架空层。','转身，沿楼梯上到休息平台。','架空层','cx2arch']]],
    cx2lane:['绕会议楼Ⅱ走到后街','从逸夫后侧穿过开敞的石板路，转向深灰砖墙','cx2arch',[
      'Conference II · between the two buildings',[corner,0,undefined,true]],[
      [2,'逸夫后侧','从两栋楼之间穿过去，中途可以抬头看天空。','沿两楼之间的石板路回到台阶前。','侧街','cx2lane'],
      [5,'楼角','沿砖墙走下坡，到楼角向右转。','从后街左转，沿石板路上坡。','楼角','cx2stairs'],
      [8,'挡墙旁','从低矮的挡墙和深灰砖墙之间经过。','沿挡墙回到楼角。','挡墙','cx2tree'],
      [10,'后街','绕过种树的分流岛，在玻璃坡道前停下。','向着分流岛走，沿楼侧回到挡墙。','后街','cx2corner']
    ],'cx2corner']
  }},
  {group:'会议楼Ⅱ · 后街',note,record:campus,starts:tree,routes:{
    cx2ramp:['上后街坡道','沿玻璃墙走到坡顶，回望来路','cx2corner',[
      'Conference II · rear fork to the ramp',['Conference II · brick wing ramp',0,2]],[
      [2,'消火栓旁','经过消火栓，转到金属栏杆内侧。','从栏杆内侧走出坡道，绕过消火栓。','路沿','cx2corner'],
      [4,'玻璃门外','沿玻璃门外的平台走到下坡之前。','沿平台走到坡道入口。','坡道','cx2ramp']]],
    cx2tree:['看看分流岛','走到山坡和挡墙之间的树池旁','cx2corner',['Conference II · tree island'],[
      [2,'树池','走向白线里的弧形树池。','绕回树池外侧，走回街口。','树池','cx2tree']]],
    cx2boom:['从后街看道闸','沿围栏走到红白道闸旁','cx2corner',['Conference II · bronze reader'],[
      [1,'道闸','面向围栏旁的读卡器，走到道闸前。','从道闸走回街口。','读卡器','cx2boom']]],
    cx2bars:['走到围栏边','经过井盖和三条减速线','cx2corner',['Conference II · fence by the centre line'],[
      [1,'减速线','走过井盖，靠近三道减速线。','从减速线旁经过井盖，回到街口。','井盖','cx2lid'],
      [2,'花格围栏','沿白线走到黑色花格围栏前。','背向山坡，回到减速线旁。','铁栏','cx2bars']]]
  }}
]
