// Shared solid oak desks, reading lights and steam-bent chair backs.
// The hoop is one swept strip so adjoining sections do not show end caps.
import {pi,signs} from './site.js'
import {beam} from './spatial.js'
import {inside} from './library-plan.js'

const oak=0x9b6031,rim=0xbf854e,ash=0xd09e66,steel=0xb0ac9f,black=0x242428,porcelain=0xf1eee5

export function bentwood(s,x,z,a,c){
  const {k,q,post}=inside(s,x,z,0,a)
  const leg=(x,f,t)=>q(x,f,t)
  for(const j of signs){
    beam(k,leg(j*.218,-.204,.016),leg(j*.166,-.145,.442),.038,.039,rim,.057,.056)
    beam(k,leg(j*.229,.231,.016),leg(j*.185,-.064,.689),.034,.041,ash,.041,.05)
    beam(k,leg(j*.18,.148,.398),leg(j*.212,.145,.758),.035,.038,rim)
  }
  post(0,0,.446,.431,.371,.414,oak,rim)
  post(0,-.007,.437,.413,.412,.458,c,c)
  // Curved rail with a low front end on each armrest.
  const section=(i)=>{
    const t=(i/8-.5)*pi*1.36,r=Math.cos(t)
    const p=(w,h)=>q((.257+w)*Math.sin(t),(.243+w)*r,.704+.079*r+h)
    return [p(.019,.021),p(-.019,.021),p(-.019,-.021),p(.019,-.021)]
  }
  let l=section(0)
  k.quad(...l,ash)
  for(let i=1;i<=8;i++){
    const r=section(i)
    for(let j=0;j<4;j++){
      const n=(j+1)%4
      k.quad(l[j],r[j],r[n],l[n],j===0?0xe2bc8a:ash)
    }
    l=r
  }
  k.quad(...l.reverse(),ash)
  for(const j of signs)beam(k,q(0,.196,.394),q(j*.105,.23,.771),.079,.026,ash,.046,.024)
}

export function oakDesk(s,x,z,w=3.112,a=0,pairs=2,depth=1.48){
  const g=inside(s,x,z,0,a),l=w/2,d=depth/2
  const {q,k}=g
  k.span?.(g,'table',0,0,w,depth+.915)
  g.post(0,0,w,depth,.715,.768,oak,rim,0,true)
  g.patch(0,0,w,depth,'blondeOak',.772,0xedc49a)
  for(const side of signs){
    const u=side*(l-.098)
    g.post(u,0,.083,depth-.158,.602,.721,oak,rim)
    g.post(0,side*(d-.09),w-.188,.066,.646,.721,oak)
    for(const j of signs){
      g.post(u,(d-.102)*j,.139,.135,.015,.718,oak)
      g.post(u,(d-.102)*j,.142,.14,.015,.044,0x613a2a)
    }
    // Side-facing white outlet in the apron and its socket holes.
    g.post(u+side*.072,d-.114,.015,.081,.554,.639,porcelain)
    for(const t of signs)g.post(u+side*.082,d-.115+t*.015,.005,.012,.595,.614,black)
    g.patch(side*(l-.098),side*(d-.067),.162,.079,0x8aac75,.779)
    g.patch(side*(l-.101),side*(d-.063),.103,.024,0x367657,.781)
    // Aluminium pole and a slim swivel arm facing inwards.
    const ax=(l+.016)*side
    g.post(ax,0,.032,.031,.571,1.136,steel)
    g.post(ax-side*.043,0,.124,.092,.775,.793,steel)
    g.post(ax,0,.067,.073,1.097,1.163,black)
    beam(k,q(ax,0,1.139),q(ax-side*Math.min(1.121,l-.024),-.016,1.107),.045,.035,porcelain)
    g.diffuser(ax-side*l*.446,0,1.081,1.025,.04,1.432,.813,.286)
    beam(k,q(ax,0,1.1),q(ax-side*.221,0,1.036),.009,.009,black)
    beam(k,q(ax-side*.221,0,1.036),q(ax-side*.375,0,1.128),.009,.009,black)
    for(let j=0;j<pairs;j++){
      const seed=(x+.618*z)*side+j*2.49
      const seat=[0x422321,0x38282b,0x322226,0x22232a,0x897555][Math.floor(Math.abs(seed*3.786))%5]
      bentwood(g,(j-(pairs-1)*.5)*w/pairs+.049*Math.cos(seed),(d+.166+.067*Math.sin(seed))*side,
        (side>0?0:pi)+.12*Math.cos(seed*3.172),seat)
    }
  }
}
