// This is the exam layout photographed in university panorama 152. The
// tables are movable, with a continuous path to the three side openings.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
import {fittings} from './fittings-batch.js'

const plastic=0xeeeae2,trim=0xc4c2b8,tube=0x939690,iron=0x605c58,shoe=0x282429
function studyPlace(s){
  const {k,post,q}=s
  // Pressed steel modesty panel and twin pedestal feet.
  post(0,-.087,.714,.239,.576,.716,0x949186)
  post(0,-.089,.754,.022,.568,.607,trim)
  for(const m of signs){
    const x=m*.325
    for(const n of signs){
      const z=.056*n
      post(x,z,.029,.034,.109,.696,tube)
      beam(k,q(x,z,.121),q(x,z+.067*n,.048),.031,.031,tube)
      post(x,z+.141*n,.029,.158,.032,.068,tube)
      post(x,z+.229*n,.039,.039,.024,.058,shoe)
    }
    for(let i=-2;i<=2;i++){
      const z=-.084+.036*i
      for(let j=0;j<2;j++)post(m*.36,z,.008,.012,.615+j*.039,.627+j*.039,iron)
    }
  }
  // Grey moulded seat. The slot beneath the backrest is open.
  const low=.418
  for(const i of signs){
    for(const m of signs){
      const x=i*.203,z=.654+m*.225
      beam(k,q(x,z,.038),q(x,.654+m*.091,low),.029,.032,tube)
      post(x,z,.033,.036,.018,.052,shoe)
    }
    beam(k,q(i*.207,.807,low),q(i*.213,.908,.774),.042,.053,plastic)
    post(i*.21,.657,.022,.278,.387,.422,tube)
  }
  // Variable depth across the back produces the shallow curved shell.
  const rear=(i,h)=>q(.056*i,.809+.29*(h-low)-.00256*i*i,h)
  for(let i=-4;i<4;i++){
    const j=i+1
    const a=.794-.0018*i*i,b=.794-.0018*j*j
    k.quad(rear(i,.582),rear(j,.582),rear(j,b),rear(i,a),plastic)
    k.quad(rear(i,.442),rear(j,.442),rear(j,.503),rear(i,.503),plastic)
    beam(k,rear(i,a),rear(j,b),.034,.027,plastic)
  }
  post(0,-.184,.588,.011,.75,.755,trim)
  post(.292,-.109,.103,.049,.752,.757,0xfffdf5)
  for(let i=0;i<3;i++)post(.261+.025*i,-.108,.013,.029,.757,.759,0x7a7168)
}

export function examRoom(f){
  const {k,q}=f,desks=[]
  f.patch(776.867,-90.063,41.78,48.921,'examFelt',.024)
  // Keep the chairs out of the cross-aisles and both balcony columns.
  const columns=[759.561,761.489,763.411,766.64,768.566,770.492,772.418,
    775.211,777.137,779.063,783.065,784.991,786.917,788.843,791.657,793.583,795.509]
  const rows=[-71.288,-72.823,-74.358,-75.893,-77.428,-78.963,-80.498,-82.033,
    -85.451,-86.99,-88.414,-90.821,-92.316,-93.811,
    -96.299,-97.834,-99.369,-100.904,-102.439,-103.974,-105.509,-107.044,-108.579,-110.114,-111.649]
  for(const x of columns)for(const z of rows){
    if(Math.abs(z+73.93)<1.643&&(Math.abs(x-761.956)<1.696||Math.abs(x-790.11)<1.644))continue
    const s=room(f,x,z,-pi/2)
    // Walkable furniture uses its actual geometry in both play modes.
    s.post(0,0,.794,.483,.702,.751,0xb6b4aa,0xdedbd2,0,true)
    s.post(0,.646,.449,.398,.404,.448,0xc2beb6,plastic,0,true)
    k.span?.(s,'exam table',0,.29,.79,1.14)
    desks.push([s,0,0,0])
  }
  fittings(k,'Li Wen · moulded chairs and steel desk fittings',desks,studyPlace)
  for(const z of [-95.03,-89.48,-83.93])
    k.passage('Li Wen · cross aisle',q(758.531,z,.023),q(781.48,z,.023),q(797.263,z,.023))
  for(const x of [758.531,765.386,781.48,797.263])
    k.passage('Li Wen · exam aisle',q(x,-69.526,.02),q(x,-113.143,.026))
  k.passage('Li Wen · lake light',q(758.531,-113.143,.02),q(781.48,-113.143,.02),q(797.263,-113.143))
}
