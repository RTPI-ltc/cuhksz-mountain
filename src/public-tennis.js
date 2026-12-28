// Two records of the same court. VR 69984549 shows the faded surface
// and a weighted net carriage. Aerial 92540878 shows the repainted
// doubles court and white lettering. Walkers always use the newer court.
import {signs} from './site.js'
import {beam} from './spatial.js'

export const tennisX=-80.661,tennisZ=-21.443
export const tennisLength=36.451,tennisWidth=19.376
function older(s){
  const {post,q,k,patch}=s
  const R=4.788,c=0x304947
  patch(0,0,23.77,10.97,0x828698,.278)
  for(const i of signs){
    for(const v of [4.114,5.485])patch(0,i*v,23.77,.047,0xc4c2bd,.293)
    patch(11.88*i,0,.061,10.99,0xc4c2bd,.296)
    patch(6.4*i,0,.051,8.228,0xd4d3cd,.296)
  }
  patch(0,0,12.8,.049,0xe6e0dc,.294)
  for(const i of signs){
    const z=R*i
    post(0,z,.093,.092,.274,1.375,c)
    post(0,z,.941,.124,.278,.343,c)
    post(0,z+.244*i,.134,.639,.283,.374,c)
    post(0,z+.455*i,.418,.263,.278,.509,0x38504d)
    for(const j of signs){
      post(j*.427,z,.092,.161,.262,.385,0x20262b)
      beam(k,q(.427*j,z,.308),q(0,z,1.055),.033,.032,c)
    }
  }
  const top=v=>1.193+.154*(v/R)**2
  for(let j=0;j<22;j++){
    const v=R*(j/11-1),V=v+R/11
    for(let n=0;n<=15;n++){
      const y=z=>.347+(top(z)-.347)*n/15,w=n===15?.043:n===0?.014:.0047
      k.quad(q(0,v,y(v)),q(0,V,y(V)),q(0,V,y(V)-w),q(0,v,y(v)-w),n===15?0xc4c3b7:0x242929)
    }
    for(let i=0;i<7;i++){
      const p=v+i*R/77
      k.quad(q(0,p,.347),q(0,p+.0049,.347),q(0,p+.0049,top(p)),q(0,p,top(p)),0x242929)
    }
  }
  const old=k.flush('Muse tennis · earlier net')
  old.removeFromParent()
  return old.geometry
}
export function netCourt(s,q){
  const {k}=s
  k.flush('Muse tennis · perimeter',false)
  const old=older(s)
  k.art.area('Muse tennis markings',.29,'Muse tennis new')
  q.tennis(tennisLength,tennisWidth,false,0x285d99)
  for(const j of signs){
    const p=j*14.563
    k.art.sign([[p+j*.653,3.166*j],[p+j*.653,-3.166*j],[p-j*.653,-3.166*j],[p-j*.653,3.166*j]].map(v=>s.q(...v,.282)),'CUHKSZ')
  }
  k.flush('Muse tennis · double court').periodGeometry=old
  k.art.area('Upper playing fields')
}
