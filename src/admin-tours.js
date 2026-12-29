// Public rooms only. The plaza link and upper hall are inferred.
const west=id=>'Administration · '+id
const gate=west('crossing the covered entrance'),first=west('to first riser')
const stair=west('three runs around the planters'),link=west('west lobby to bridge plaza')
const doors='W201 · from landing along the front row'
const round='W201 · arc between the table and seats'
const centre='W201 · centre stair between the two banks'
const enter=[
  [2,'檐下柱廊','从西翼两根深色柱子之间穿过。','沿正门外的柱廊走向中央大道。','柱廊','adapproach'],
  [5,'玻璃门','沿条形顶棚走向西翼的玻璃正门。','穿过浅金色门框，走出大厅。','正门','adexit'],
  [7,'一楼大厅','穿过玻璃门，沿浅黄色石地面走到大厅中间。','从大厅回到入口。','大厅','adlobby']
]
const upper=[
  [2,'树池旁','面向校训墙，往左后方的玻璃扶手走。','走过大窗旁的梯脚，回到大厅。','梯脚','adstairs'],
  [5,'第一处转弯','从木扶手之间登上第一处平台。','从平台沿长梯下到一楼。','转弯','adfirst'],
  [7,'高窗下方','向右转，走上高窗前的短梯。','经过高窗下的平台，往第一段楼梯走。','高窗','adwell'],
  [10,'二楼回廊','再上一段，穿过玻璃栏杆旁的二楼平台。','从回廊沿玻璃扶手下楼。','二楼','adupper']
]
const inside=[
  [2,'W201 门内','面向会议室门牌，穿过双扇门。','穿过会议室的双扇门，回到二楼。','门内','ad201right'],
  [9,'环桌通道','绕向转椅背后，沿圆桌外缘走。','沿桌外侧回到前排，走向最近的一道门。','圆桌','ad201round'],
  [23,'中间过道','经过两圈圆桌，找到浅色桌板之间的台阶。','沿黄铜色压线走下台阶，到弧形桌板的缺口。','台阶','ad201step'],
  [28,'全景机位','上到第二排之间，转身看圆桌和前面题字。','转身朝圆桌走下前两组台阶。','二排','ad201']
]
const offset=(steps,n)=>steps.map(([i,...t])=>[i+n,...t])
const toDoor=[[doors,0,3],round,[centre,0,6]]
export const adminTours={
  group:'行政楼西翼',
  record:['https://med.cuhk.edu.cn/en/joint-med-symposium/register','行政楼西翼201冼为坚国际会议中心'],
  note:'校方全景可核对大厅与会议室。过道、门位与通向连桥的路径为模拟推定，请以现场指引为准',
  starts:{
    adapproach:['西翼正门外','1F'],adlobby:['一楼大厅','1F'],ad201door:['W201 门前','2F'],ad201:['中央台阶','2F'],adupper:['梯顶','2F']
  },
  routes:{
    adlobby:['从柱廊进西翼','对准玻璃正门，进门看四块校训匾','adapproach',[gate],enter],
    addesk:['走到接待台','从大厅走到落地窗旁的兰花前','adlobby',[west('to reception')],[
      [2,'接待台','向落地窗方向走，停在木柜台前。','离开柜台，回到大厅。','前台','addesk']
    ]],
    admotto:['到校训墙前','从接待台和楼梯之间走到两盆树前','adlobby',[west('to the motto')],[
      [2,'博文約禮','向红褐色背墙走，停在两棵树之间。','转身走向大厅中间。','校训','admotto']
    ]],
    adupper:['沿玻璃扶手上二楼','经过树池和两处平台','adlobby',[first,stair],upper],
    ad201:['从正门外走到 W201','进门上二楼，绕圆桌至观众席中间','adapproach',[
      gate,first,stair,...toDoor
    ],[...enter,...offset(upper,7),...offset(inside,17)]],
    ad201round:['从梯顶进会议室','经过门牌，绕着外圈转椅走到中间台阶','ad201door',toDoor,inside,'ad201'],
    ad201entry:['沿题字墙到侧门','从梯顶一侧的双扇门穿过前排通道','ad201door',[doors],[
      inside[0],
      [3,'题字墙','沿圆桌前走到会议中心题字下。','沿着木墙回到梯顶一侧的门前。','题字','ad201entry'],
      [5,'侧门外','继续沿木墙走，从另一道门出去。','穿过侧门，沿前排过道回到题字墙。','侧门','ad201side']
    ],'ad201side'],
    ad201back:['上到最后一排','走到三扇窄窗和双投影机下方','ad201',[[centre,5]],[
      [5,'投影机下方','沿着弧形台阶走到最后一排的空地。','从窄窗下方向圆桌走下两组台阶。','后排','ad201screen']
    ]],
    adlink:['到连桥下的平台','由二楼回廊下短梯，从侧门走到室外','adupper',[link],[
      [1,'转弯处','沿回廊走过西侧小门，走到转角。','沿回廊直走，回到二楼主楼梯口。','转弯','adpass'],
      [3,'短梯','向右转，通过短梯去往侧门。','通过短梯，朝走廊的转弯处走。','下梯'],
      [5,'侧门','穿过双扇玻璃门到室外。','从连桥下穿过侧门。','侧门','adlink'],
      [6,'连桥下','沿花坛旁的平台走到大台阶上方。','在平台朝玻璃门方向走。','平台','adlink']
    ]]
  }
}
