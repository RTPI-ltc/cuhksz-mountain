// Two open-sided campus shuttles and the green covered one opposite
// the arcade in VR 138. The court level is below the surrounding roads.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {beam} from './spatial.js'
const ivory=0xf0efe8,charcoal=0x2c2e2e,alloy=0xabada7
function cart(s,x,z,angle,covered=false){
  const f=room(s,x,z,angle,.017)
  const {post,k,q}=f
  const hue=covered?0x81a35f:ivory
  const a=covered?3.437:2.616,w=covered?1.018:.867
  const H=covered?2.414:2.067
  const rail=(p,v,d=.043,c=alloy)=>beam(k,q(...p),q(...v),d,d,c)
  post(0,0,2*a-.126,w*2-.068,.238,.418,charcoal)
  post(0,0,2*a,w*2,.343,.558,hue,0x484b49)
  post(0,0,2*a-.039,w*2,.512,.684,hue)
  post(-.028,0,2*a-.047,w*2+.027,H-.096,H,hue)
  post(-a+.069,0,.113,w*2,.499,1.044,hue)
  post(a-.363,0,.713,2*w-.039,.639,1.111,hue)
  post(a-.324,0,.627,2*w-.111,1.071,1.217,charcoal)
  for(const i of signs){
    const end=i*(a+.013)
    post(end,0,.064,1.586,.286,.373,charcoal)
    post(end,0,.073,.407,.454,.614,0x455747)
    for(const j of signs){
      const u=i*(a-.813),v=w*j
      post(end,v*.711,.082,.212,.743,.849,i>0?0xf7efd1:0xae4036)
      const P=(t,r,h)=>q(u+r*Math.cos(t*pi/7),v+j*h,.298+r*Math.sin(t*pi/7))
      for(let t=0;t<14;t++){
        k.quad(P(t,.295,-.167),P(t+1,.295,-.167),P(t+1,.295,.042),P(t,.295,.042),charcoal)
        k.quad(P(t,.295,.042),P(t+1,.295,.042),P(t+1,.182,.042),P(t,.182,.042),0x1a1a1d)
        k.triangle(P(0,0,.057),P(t,.181,.042),P(t+1,.181,.042),t%2?ivory:alloy)
      }
    }
  }
  for(const i of signs){
    const v=i*(w-.037)
    rail([a-.044,v,1.076],[a-.54,v,H-.049],.087,hue)
    for(let j=0;j<=4;j++){
      const u=-a+.081+j*(2*a-.938)/4
      rail([u,v,.569],[u,v,H-.042],.045,covered?hue:alloy)
      if(j<4){
        const t=u+(2*a-.938)/4
        rail([u,v,1.046],[t,v,1.046],.035)
        if(covered){
          post((t+u)/2,v,t-u-.039,.038,.629,1.144,hue)
          post((t+u)/2,v,t-u-.038,.021,1.144,H-.066,0x343938)
          f.panel([u+.047,v+i*.024],[t-.061,v+i*.024],1.274,H-.132,0x454e52)
        }
      }
    }
    if(!covered)rail([-a+.027,v,1.074],[-a+.23,v,H-.121],.047)
  }
  post(a-.814,0,.082,w*2-.154,1.092,H-.067,0x576567)
  for(let j=0;j<4;j++){
    const u=-a+.357+j*(2*a-1.666)/3
    post(u,0,.421,w*2-.242,.577,.869,hue,0x807668)
    post(u-.209,0,.088,w*2-.226,.867,1.228,0x8d8170)
  }
}
export function serviceShuttles(s,d){
  const paint=0xf4f1e5
  for(let i=0;i<4;i++)d.patch(-24.044-2.651*i,11.592,.075,1.478,paint,.027)
  d.patch(-28.024,12.338,8.041,.086,paint,.028)
  cart(s,359.887,56.623,-pi/2-.044)
  cart(s,349.364,58.213,-pi/2-.016)
  cart(s,359.36,75.621,-pi/2,true)
  s.patch(349.666,80.786,9.512,15.497,'lawn',.035,0xe4e99f)
  s.tree(357.139,79.636,2.496,.496,4,.037)
  s.k.flush('Laboratory court · service shuttles')
}
