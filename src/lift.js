// One continuous shaft in campus coordinates. In the door frame +z faces
// the lobby. Floors in the timetable are the finished tread elevations.
import * as T from 'three'
import {site,signs} from './site.js'
import {edge} from './envelope.js'
const steel=0xadb3b3,gun=0x484b4e,trim=0xd8d8cc
const glow=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})

export function passengerLift(s,u,v,yaw,id,schedule,building){
  const {k}=s
  const [x,z]=s.p(u,v),angle=s.angle+yaw,c=Math.cos(angle),sn=Math.sin(angle)
  const origin=[x,z,angle],low=s.y(u,v)
  const stops=schedule.map(([code,h,title])=>({code,y:low+h,title}))
  const f=site(k,origin,0),post=f.post
  const base=stops[0].y,top=stops.at(-1).y+2.737
  post(0,-2.574,2.99,.205,base-.41,top,gun)
  for(const i of signs){
    post(1.379*i,-1.257,.241,2.633,base-.41,top,gun)
    post(1.13*i,.034,.743,.152,base-.34,top,0x858988)
  }
  post(0,-1.28,3,2.804,top,top+.133,gun,trim,0,true)
  post(0,-1.28,3,2.804,base-.493,base-.367,gun)
  for(const [i,t] of stops.entries()){
    const {y,code}=t
    const e=edge(site(k,origin,y),[-1.5,.121],[1.5,.121])
    post(0,.042,1.573,.148,y+2.263,stops[i+1]?.y??top,0x878d91)
    post(0,.09,1.62,.328,y-.059,y+.008,0x6f7372,steel)
    for(const m of signs){
      post(m*.822,.106,.144,.2,y+.009,y+2.354,steel)
      post(m*.76,.158,.026,.124,y+.018,y+2.3,gun)
      post(m*1.188,.137,.52,.068,y,y+2.634,0x737574)
    }
    post(0,.119,1.792,.215,y+2.261,y+2.39,steel)
    e.panel(.208,2.79,2.39,2.65,0x575955,.036)
    e.sign(1.158,1.842,2.412,2.637,(i===0?'▲ ':i===stops.length-1?'▼ ':'↕ ')+code,'',
      {bg:'#1b2022',fg:'#ffd394'},.052)
    e.sign(.126,.526,1.381,1.864,code,'',{fg:'#fff7df',bg:'#2d3436'},.066)
    post(1.145,.181,.181,.038,y+.952,y+1.433,trim)
    e.panel(2.582,2.709,1.253,1.391,gun,.087)
    for(let j=0;j<2;j++){
      post(1.145,.221,.065,.028,y+1.023+j*.126,y+1.087+j*.126,0xfcf3dd)
      post(1.145,.242,.037,.012,y+1.04+j*.126,y+1.073+j*.126,0x767c7b)
    }
    k.threshold(f.q(0,.1,y),angle,1.486)
    k.passage(id+' · '+code+' lift threshold',f.q(0,1.344,y),f.q(0,-1.384,y))
  }
  k.flush(id+' · lift shaft and surrounds')
  // Only these batches move. Leave the shaft and the detector on each
  // landing in the static grid. The car has its own close-range collider.
  const part=(name,material)=>{
    const o=k.flush(id+' · '+name,false,material)
    o.renderOnly=true
    return o
  }
  function leaves(y,offset,tag){
    return signs.map(i=>{
      post(i*.388,offset,.774,.041,y+.009,y+2.276,steel)
      post(i*.019,offset,.026,.048,y+.009,y+2.271,gun)
      for(const m of signs)post(i*.517,offset+m*.023,.032,.006,y+.01,y+2.27,0xc1c8c7)
      return part(tag+(i===1?' right':' left'))
    })
  }
  for(const t of stops)t.doors=leaves(t.y,.004,t.code)
  const cabDoors=leaves(base,-.159,'cab')
  const panel=0xb9b9b3
  post(0,-1.29,2.374,2.364,base-.079,base,0x85827d,0xcfccc3)
  post(0,-1.283,2.044,1.952,base,base+.004,0x999691)
  post(0,-1.283,1.958,1.875,base+.004,base+.009,0xdbd7ce)
  post(0,-2.399,2.384,.094,base,base+2.433,0x999da0)
  for(let r=-2;r<=2;r++)post(r*.451,-2.343,.443,.052,base+.09,base+2.291,panel)
  post(0,-2.306,2.224,.04,base+.837,base+.908,0x697071)
  post(0,-2.232,2.133,.063,base+.851,base+.904,0xd3d4cf)
  for(const i of signs){
    post(1.174*i,-1.297,.071,2.306,base,base+2.435,0x9fa4a4)
    post(i*.966,-.219,.408,.065,base,base+2.412,steel)
    for(let j=0;j<5;j++)post(i*1.112,-.458-j*.416,.058,.407,base+.091,base+2.273,j===0?0x888b8a:0xbdbab6)
    post(1.032*i,-1.5,.062,1.57,base+.862,base+.92,0xe4e5dc)
    post(i*1.071,-.536,.048,.314,base+.626,base+1.976,0x54595a)
    post(i*1.04,-.536,.017,.275,base+1.686,base+1.891,0x2d3131)
    for(let r=0;r<stops.length+2;r++)for(const m of signs)
      post(i*1.032,-.536+m*.065,.027,.077,base+.921+r*.123,base+.996+r*.123,r===1?0xf5d796:0xeee9dc)
  }
  post(0,-.219,1.574,.07,base+2.264,base+2.446,0xa7aaa9)
  post(0,-1.282,2.381,2.31,base+2.347,base+2.426,0x92968e,trim,0,true)
  for(const m of signs)post(.521*m,-1.351,.741,1.567,base+2.315,base+2.34,0xfff9e6,0xfff9e6,0,true)
  const cab=part('passenger cabin',glow)
  const lift={id,building,x,z,angle,c,sn,base,stops,cab,cabDoors,
    local(X,Z){return [(X-x)*c+(Z-z)*sn,(Z-z)*c-(X-x)*sn]},
    point(n,d=-1.25,right=0){return f.q(right,d,stops[n].y)}}
  k.lifts.push(lift)
  return lift
}
