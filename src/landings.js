import {views} from './views.js'

// The tour also includes aerial and over-water views. Start these walks on
// a nearby public route looking at the subject. Heights are deck elevations.
const linked={
  home:'axis',lower:'axis',axisplan:'axis',middle:'canopy',gardenroof:'adminwalk',culture:'halldoor',
  stadium:'field',roundabout:'crossroads',faculty:'balconies',diligentia:'gate',museair:'muse',
  harmoniaair:'harmoniagate',lingair:'ling',north:'minerva',upperball:'basketball',
  plaza:'musicpond',pavilion:'canopy',eighthview:'eighth',lakeside:'wetland',medical:'wetland',
  canopyline:'hiking',hillside:'foreststeps',hillpark:'lakegate',lake:'wood',upper:'gate',ridge:'hiking',
  startzone:'oldlawn',library:'pond',music:'musicgate',tower:'belltower',track:'field',student:'canteen',shaw:'shaweast',
  admin:'adminwalk',mountain:'hiking',letters:'wood',research:'gatewaylab'
}
const start={
  gatewaylab:[229.01,56,362.628,172.463,70.2,335.322],
  canopy:[-146.001,57.216,585.544],musicbridge:[-191.517,56.655,468.998,-216.6,64.53,501.2],
  garden:[-476.058,82.36,-214.17],hiking:[-1199.338,162.125,-274.952],zhiren:[344.675,56.569,198.02],
  shawbridge:[337.674,58.737,89.197],ra:[511.083,58.902,100.35,524,61,111],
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
