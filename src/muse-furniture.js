// The long tables use bent, sled-base chairs in several colours. The
// round tables across the aisle have a different wraparound shell.
import {table} from './hall-furniture.js'
import {signs,pi} from './site.js'
import {beam} from './spatial.js'
import {spray} from './horticulture.js'
const tube=0x9d9e9e,feet=0x363736,red=0xbd3529,leaf=0x83a636
const white=0xf2f3ef,coal=0x141722,navy=0x0a2361,orange=0xe58526,blue=0x213d94
const palette=[navy,white,coal,orange,blue,coal,red,leaf,white,navy,coal,orange]

function sled(s,x,z,a,c){
  const {k}=s
  const p=(u,v,h)=>s.q(...k.point(x,z,u,v,a),h)
  for(const j of signs){
    const leg=[[.203,.192,.029],[.196,-.168,.029],[.193,-.204,.059],[.159,.095,.387],[.146,.149,.436]]
    for(let i=1;i<leg.length;i++){
      const point=([u,v,h])=>p(j*u,v,h)
      beam(k,point(leg[i-1]),point(leg[i]),.025,.025,tube)
    }
    beam(k,p(j*.203,.166,.03),p(j*.203,.207,.03),.027,.033,feet)
  }
  beam(k,p(-.197,-.172,.029),p(.197,-.172,.029),.026,.03,tube)
  beam(k,p(-.161,.14,.43),p(.161,.14,.43),.037,.038,feet)
  beam(k,p(-.191,-.164,.435),p(.191,-.164,.435),.026,.033,feet)
  // Slightly dished seat flaring into the shoulder, two finger slots
  // below the rolled lip. Keep each rim vertical in a close side view.
  const sections=[[-.212,.448,.191,.014],[-.176,.456,.218,.018],[.087,.427,.202,.035],
    [.154,.451,.159,.047],[.197,.518,.132,.04],[.228,.657,.171,.04],
    [.258,.739,.206,.027],[.269,.814,.203,.019],[.271,.851,.179,.012],[.27,.871,.137,.009]]
  const slice=(i,t)=>{
    const [v,h,r,b]=sections[i],seat=i<4
    return p(t*r,v-(seat?0:b*t*t),h+(seat?b*t*t:-.019*t*t))
  }
  for(let i=1;i<sections.length;i++){
    for(let j=0;j<4;j++){
      const a=j*.5-1,b=a+.5
      k.quad(slice(i-1,a),slice(i-1,b),slice(i,b),slice(i,a),c)
    }
    for(const j of signs){
      const lip=t=>{const [v,h,r,b]=sections[t]
        return p(j*r,v-(t<4?0:b)+.011,h+(t<4?b:-.019)-.013)}
      k.quad(slice(i-1,j),lip(i-1),lip(i),slice(i,j),c)
    }
  }
  const point=(u,y,q)=>p(u,.261+q*.009,y)
  for(const j of signs)for(const q of signs){
    const u=.026*j
    for(let i=0;i<7;i++){
      const pt=i=>point(u+.022*Math.cos(i*2*pi/7),.819+.013*Math.sin(i*2*pi/7),q)
      k.triangle(point(u,.819,q),pt(i),pt(i+1),q===1?0xb3a481:0x393635)
    }
  }
}
export function rowTable(s,x,z,i,pale){
  const colours=Array.from({length:6},(_,j)=>palette[(2*i+3*j+(z>0?7:3))%12])
  if(i===0&&z<0)colours.splice(0,6,red,navy,coal,white,navy,blue,coal)
  if(i===0&&z>0)colours.splice(0,6,coal,navy,coal,white,coal,coal,coal)
  if(i===1)colours.splice(0,6,...(z<0?[white,coal,white,orange,leaf,coal]:[coal,coal,blue,blue,white,coal]))
  table(s,x,z,colours,pale?white:0xcfa86b,pi/2,3,'rice',x<10?sled:undefined,i?undefined:z<0?.862:.723)
  if(!pale)s.patch(x,z,.812,2.189,'maple',.781)
  for(const j of signs){
    s.post(x,z+j*.854,.451,.35,.021,.046,0x414140)
  }
  if(i<2&&Math.abs(Math.floor(x+z))%3!==1){
    const v=z+(i?.633:-.618)
    s.post(x,v,.17,.115,.778,.879,0xe7bf76,0xf0d2a2)
    s.post(x,v,.128,.021,.879,.903,0xfffef4)
  }
}
export function greens(s,w){
  for(let i=0;i<w*6;i++){
    const x=-w*.5+.09+i*.164
    for(const j of signs){
      const a=i*.787+.763*j,height=1.114+.058*Math.sin(a*2.357)
      spray(s,x,j*.153,height,.333,.245,i%2?0x46953e:0x336824,a,j*.759)
      if(w<3||i%2===0)spray(s,x+.077,j*.172,height+.051,.262,.292,0x37873e,a+1.134,.041)
    }
  }
}
