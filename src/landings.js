import {views} from './views.js'

// The tour also includes aerial and over-water views. Start these walks on
// a nearby public route looking at the subject. Heights are deck elevations.
const linked={
  agcrest:'agshieldfloor',
  collegeplan:'collegehatch',shawcourtair:'shawentry',
  startair:'zhixin',startairgate:'oldgate',startairclock:'towerbeds',startairroof:'timber',startairshaw:'zhixinroad',
  axiscross:'basket',axiseast:'basket',axiswest:'basketfront',
  sugarden:'sundeck',roofwalk:'skylight',
  southaxis:'southcourt',southwings:'southb',tafront:'southa',taloggia:'tabalcony',
  tbfront:'southb',tcfront:'tcstairs',tdfront:'tdstairs',rafolds:'gatewaylab',
  home:'axis',siouter:'sisteps',cx2aerial:'cx2steps',liwenroof:'liwencircle',lower:'axis',axisplan:'axis',middle:'canopy',gardenroof:'adminwalk',culture:'halldoor',
  stadium:'field',roundabout:'crossroads',faculty:'balconies',diligentia:'gate',museair:'muse',
  museplan:'musecourt',musebanner:'muse',gateyard:'uppergate',mailcourts:'mailbaseline',
  minervaoverlook:'minervadeck',minervawing:'minervadeck',
  harmoniaair:'harmoniagate',lingair:'ling',north:'minerva',upperball:'basketball',
  muslawn:'muslane',muspools:'musicpond',musvenue:'mustheatre',plaza:'musicpond',pavilion:'canopy',eighthview:'eighth',lakeside:'wetland',medical:'wetland',
  canopyline:'hiking',hillside:'foreststeps',hillpark:'lakegate',lake:'wood',upper:'gate',ridge:'hiking',
  startzone:'oldlawn',library:'pond',music:'musicgate',tower:'belltower',track:'field',student:'canteen',shaw:'shaweast',
  admin:'adminwalk',mountain:'hiking',letters:'wood',research:'gatewaylab'
}
const start={
  // VR 154 is shot from the second carpeted tier using a low tripod.
  ...Object.fromEntries(['ad201','ad201fold','ad201booth','ad201screen','ad201step','ad201top']
    .map(key=>[key,[653.471869,65.07,-164.285144]])),
  // The camera in the circular room sits over a swivel chair. Walkers
  // start behind the backrest without moving the calibrated panorama.
  ...Object.fromEntries(['cx2203','cx2rdesk','cx2rcrest','cx2rsouth','cx2rcove','cx2rmonitor','cx2rseat']
    .map(key=>[key,[653.805731,66.218,-315.963231]])),
  shawwest:[287.003436,64.54,86.957668],
  museseat:[-554.6932,82.293,-139.6555],muserabbits:[-551.98701,82.271,-140.03498],
  gatewaylab:[229.01,56,362.628,172.463,70.2,335.322],
  canopy:[-146.001,57.216,585.544],
  hiking:[-1199.338,162.125,-274.952],
  wetland:[-850.97,65.17,287.91,-860.95,66.8,272.4],gazebo:[-741.91,67.08,260.92,-716,66,252]
}
export const eye=1.655
export function landing(key,at,foot){
  const id=linked[key]||key
  const [a,b,c,tx,ty,tz]=views[id][3]
  // Elevated study areas, gallery decks and skywalks can be several
  // storeys above the terrain. Prefer the actual surface at eye height.
  let level=Math.min(b-eye,at(a,c)+8)
  if(b-eye>level&&!start[id]){
    const upper=foot.test(a,c,b-eye,.32,.52)
    if(upper!==null)level=upper
  }
  const [x,deck,z,lookX=tx,lookY=ty,lookZ=tz]=start[id]||[a,level,c]
  const y=foot.test(x,z,deck,.42,10)
  const yaw=Math.atan2(x-lookX,z-lookZ)
  const pitch=Math.max(-.26,Math.min(.2,Math.atan2(lookY-(y+eye),Math.hypot(x-lookX,z-lookZ))*.66))
  return y===null?null:{x,y,z,yaw,pitch,id}
}

// Use the authored eye-level cameras as landmarks. Sampling the collision
// grid for all views on every walk would evict the player's local tiles.
const landmarks={
  stationwind:'书院站 · 思廷侧',teastart:'快递柜前斑马线',gatereturn:'北门内侧',gatewalk:'学勤牌坊',
  dilicstreet:'来恩 C 栋连桥',teareturn:'太清 · 喷泉侧',teatree:'太清 · 树池',
  musearch:'思廷门廊',musereturngate:'思廷中庭',museeast:'海月廷 · 靠窗餐线',
  windaisle:'东南西北风 · 餐线',minervatrees:'厚含 B1 树池',musbankview:'水渠边休息平台'
}
export function walkLabels(lifts){
  const sites=[]
  for(const [id,[title,,,[x,y,z]]] of Object.entries(views)){
    if(linked[id])continue
    const [a,h,b]=start[id]||[x,y-eye,z]
    sites.push([a,h,b,landmarks[id]||title+'附近'])
  }
  for(const l of lifts)for(const stop of l.stops){
    sites.push([l.x,stop.y,l.z,l.building+' · '+stop.code])
  }
  return (p,{active,flight})=>{
    if(active){
      const {lift,index}=active
      const from=lift.stops[index].code
      return lift.building+' · '+from+(flight?' → '+flight.dst.code:'')
    }
    let best='校园漫步',distance=120**2
    for(const [x,y,z,label] of sites){
      const d=(p.x-x)**2+(p.z-z)**2
      if(d>distance)continue
      // Ignore a single step. Prefer the correct landing to a nearby shop
      // one storey away, especially where floors overlap underground.
      const score=d+Math.max(0,Math.abs(p.y-y)-.44)**2*33
      if(score<distance){distance=score;best=label}
    }
    return best
  }
}
