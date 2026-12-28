// Movable furniture in the exam setup of university panorama 152.
// Only the local grid around the tripod can be surveyed. The outer places
// continue the same intervals, stopping short of the circulation aisles.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
import {fittings} from './fittings-batch.js'

const plastic=0xe2e3ea,trim=0xbcbcc2,tube=0x636765,iron=0x333537,shoe=0x1f1922
const columns=[765.96,767.213,768.489,769.721,770.919,772.183,773.45,774.661,
  775.879,778.39,779.702,781.024,782.208,783.464,784.701,785.91,
  787.153,788.435,789.711,790.932,792.173,793.398,794.663,795.957]
const rows=[-104.15,-102.765,-101.399,-99.939,-98.582,-97.203,-95.812,-94.248,
  -92.843,-91.541,-90.158,-88.808,-87.531,-86.167,-84.739,-83.167,-81.732,
  -80.315,-78.95,-77.54,-76.18,-74.83]
// Individual desk centres and small rotations measured from the corners
// visible on the floor face and four horizontal faces. Keep the side path.
const places={
  K11:[779.671,-90.129,-.0091],K12:[779.709,-88.818,-.0107],
  L10:[781.092,-91.531,.0457],L11:[781.011,-90.153,.0059],
  L12:[780.971,-88.772,-.006],L13:[780.947,-87.468,.0263],
  M10:[782.272,-91.57,-.0012],M11:[782.131,-90.146,.0491],
  M12:[782.103,-88.844,.0097],N11:[783.373,-90.112,.125],N12:[783.368,-88.876,-.0282]
}
const label=(i,j)=>String.fromCharCode(65+i)+(j+1)
function labels(k){
  const w=columns.length,h=rows.length
  const put=k.art.illustration('Li Wen · place labels',w*56,h*32,c=>{
    c.fillStyle='#fffefb'
    c.fillRect(0,0,56*w,32*h)
    c.fillStyle='#211b29'
    c.font='bold 21px Arial'
    c.textAlign='center'
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)c.fillText(label(i,j),i*56+28,j*32+23)
  })
  return ({q},i,j)=>{
    const x=(j<11?-1:1)*.231,l=(i+.016)/w,r=(i+.984)/w,t=1-(j+.033)/h,b=1-(j+.967)/h
    put([q(x-.051,-.127,.743),q(x+.051,-.127,.743),
      q(x+.051,-.183,.743),q(x-.051,-.183,.743)],0xffffff,[[l,b],[r,b],[r,t],[l,t]])
  }
}
// Rounded moulded lip round the seat. The centre remains a physical
// object for walking and export. Only this repeated trim is instanced.
function shell({q,k}){
  const around=(width,depth,r,y,lift)=>{
    const loop=[]
    for(let corner=0;corner<4;corner++){
      const l=corner===0||corner===3?1:-1,m=corner<2?1:-1
      for(let j=0;j<4;j++){
        const a=(corner+j/3)*pi/2
        const x=l*(width/2-r)+r*Math.cos(a),z=m*(depth/2-r)+r*Math.sin(a)
        loop.push(q(x,.564+z,y+lift*((x/.211)**2+.84*(Math.max(0,z)/.2)**2)))
      }
    }
    return loop
  }
  const base=around(.398,.375,.063,.423,.013)
  const rim=around(.424,.391,.076,.453,.018)
  const bowl=around(.339,.3,.069,.45,0)
  for(let j=0;j<rim.length;j++){
    const i=(j+1)%rim.length
    k.quad(base[i],base[j],rim[j],rim[i],0xc5c7cc)
    k.quad(rim[i],rim[j],bowl[j],bowl[i],j%4===3?0xd6d7dc:plastic)
    k.quad(base[j],base[i],bowl[i],bowl[j],0xb5b8bc)
  }
}
function studyPlace(s){
  const {k,post,q}=s
  // Pierced steel end plates and the two bent tubular feet of each T.
  post(0,-.119,.524,.026,.571,.705,iron)
  post(0,.107,.516,.029,.646,.706,tube)
  for(const m of signs){
    const x=m*.251
    post(x,0,.024,.354,.592,.709,0x818481)
    for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
      const z=.036*i,y=.617+j*.032
      const a=(d,h)=>q(x+.013*m,z+d,y+h)
      k.quad(a(-.007,0),a(0,-.007),a(.007,0),a(0,.007),iron)
    }
    for(const n of signs){
      const z=.018*n
      post(x,z,.023,.027,.126,.625,tube)
      for(const y of [.126,.612]){
        const h=y<.2?-1:1
        beam(k,q(x,z,y),q(x,z+.022*n,y+h*.048),.024,.026,tube)
        beam(k,q(x,z+.022*n,y+h*.048),q(x,z+.066*n,y+h*.069),.024,.026,tube)
      }
      post(x,.145*n,.024,.133,.043,.07,tube)
      post(x,.204*n,.033,.046,.024,.064,shoe)
    }
  }
  // Shallow pencil tray near the front edge.
  post(0,-.188,.524,.014,.74,.743,trim)
  post(0,-.197,.529,.005,.74,.746,plastic)
  // The white shell curves back and wraps round a rectangular opening.
  shell(s)
  const low=.418,z0=.569
  for(const i of signs){
    for(const m of signs){
      const x=i*.216,z=z0+m*.226
      beam(k,q(x,z,.044),q(i*.189,z0+m*.127,low-.052),.021,.023,tube)
      beam(k,q(i*.189,z0+m*.127,low-.052),q(i*.169,z0+m*.087,low),.022,.026,tube)
      post(x,z,.03,.032,.023,.046,shoe)
    }
    beam(k,q(i*.186,.681,.454),q(i*.19,.717,.511),.029,.042,plastic)
    beam(k,q(i*.19,.717,.511),q(i*.194,.83,.774),.033,.038,plastic)
    post(i*.176,z0,.022,.268,.389,.416,tube)
  }
  const rear=(i,h)=>q(.051*i,.757+.311*(h-low)-.00301*i*i,h)
  for(let i=-4;i<4;i++){
    const j=i+1
    const a=.804-.00175*i*i,b=.804-.00175*j*j
    k.quad(rear(i,.567),rear(j,.567),rear(j,b),rear(i,a),plastic)
    k.quad(rear(i,.43),rear(j,.43),rear(j,.491),rear(i,.491),plastic)
    beam(k,rear(i,a),rear(j,b),.021,.022,plastic)
    beam(k,rear(i,.567),rear(j,.567),.019,.013,0xc4c4ca)
  }
  for(let i=-2;i<=2;i++){
    const z=z0+.077+.013*i,d=.022+.002*i*i
    k.quad(q(-d,z,.453),q(d,z,.453),q(d,z+.006,.453),q(-d,z+.006,.453),0x582055)
  }
}

export function examRoom(f){
  const {k,q}=f,desks=[],tag=labels(k)
  k.art.sheen('examFelt',16.5,0xffffff,0)
  f.patch(776.867,-90.063,41.78,48.921,'examFelt',.024)
  for(const [i,u] of columns.entries())for(const [j,v] of rows.entries()){
    const [x,z,a]=places[label(i,j)]??[u,v,.029*Math.sin(i*17.12+j*37.92)]
    const s=room(f,x,z,-pi/2+a)
    s.post(0,0,.602,.429,.705,.741,0xafadb0,0xe0dbd9,0,true)
    s.post(0,.564,.338,.299,.416,.45,0xb9bac0,0xd7d8e0,0,true)
    k.span?.(s,'exam table',0,.26,.61,1.019)
    tag(s,i,j)
    k.art.contact(s,0,.116,.748,.646,0,.634)
    k.art.contact(s,0,.604,.544,.486,0,.681)
    desks.push([s,0,0,0])
  }
  fittings(k,'Li Wen · moulded chairs and steel desk fittings',desks,studyPlace)
  for(const z of [-95.03,-89.48,-83.93])
    k.passage('Li Wen · cross aisle',q(758.531,z,.023),q(777.385,z,.023),q(797.263,z,.023))
  for(const x of [758.531,765.386,777.385,797.263])
    k.passage('Li Wen · exam aisle',q(x,-69.526,.02),q(x,-113.143,.026))
  k.passage('Li Wen · lake light',q(758.531,-113.143,.02),q(777.385,-113.143,.02),q(797.263,-113.143))
}
