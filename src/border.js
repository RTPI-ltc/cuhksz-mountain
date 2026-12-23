// Rock outcrops and understory plants in gardens and along the reservoir.
// Build against the frame elevation, so specimens also sit on sloped ground.
import {spray} from './horticulture.js'
import {randomStream} from './random.js'
import {pi} from './site.js'

const seed=(x,z)=>randomStream(17+Math.abs(Math.round(1913*x+z*5211)))
export function gardenRock(s,x,z,r=1,tone=0xaca79d){
  const rng=seed(x,z),a=rng()*pi,n=9
  const foot=s.y(x,z)
  const radius=Array.from({length:n},()=>.91+rng()*.166)
  function ring(v,h,dx,dz){
    return radius.map((m,j)=>{
      const b=j*pi*2/n+a
      return s.k.lift(s.p(x+r*(dx+m*Math.cos(b)*v),z+r*(dz+m*Math.sin(b)*v*.797)),foot+r*(h+rng()*.156))
    })
  }
  const P=[ring(.855,-.471,.012,.044),ring(1,.052,-.032,.053),ring(.807,.477,.132,-.022),ring(.394,.706,.124,-.091)]
  for(let j=0;j<n;j++){
    const l=(j+1)%n
    for(let i=1;i<P.length;i++){
      const [a,b,c,d]=[P[i-1][j],P[i][j],P[i][l],P[i-1][l]]
      const t=[0x877e69,0x93897e,tone,0xb6ac98][(i*5+j*13)%4]
      s.k.triangle(a,b,c,i===1?0x787562:t)
      s.k.triangle(a,c,d,i===1?0x746f67:tone)
    }
    if(j>0&&j<n-1)s.k.triangle(P[3][0],P[3][l],P[3][j],0xbab4a6)
  }
}
export function groundcover(s,x,z,width,depth,r=.663,n=24,base=0){
  const rng=seed(x,z),colors=[0x315728,0x5a7330,0x4c782b,0x3d662e,0x477c39,0x647f39]
  for(let i=0;i<n;i++){
    const u=x+(rng()-.5)*width,v=z+(rng()-.5)*depth
    const h=r*(.51+.513*rng()),a=i*2.39
    for(let j=0;j<4;j++){
      const c=colors[Math.floor(rng()*colors.length)]
      spray(s,u,v,base+h*(j===3?.741:.389),h*1.272,h*(j===3?1:.935),c,a+j*1.103,j===3?1.391:.293)
    }
  }
}
export function flax(s,x,z,h,r=.78,tint=0x557735){
  const rng=seed(x,z)
  for(let i=0;i<16;i++){
    const a=i*2.399,f=Math.cos(a),g=Math.sin(a)
    const length=r*(.676+.4*rng()),radius=r*(.64-.034*i)
    const tip=length*(i*.036+.524),b=.049*r
    const l=s.q(x,z,h-.064)
    const left=s.q(x+radius*f*.465-b*g,z+radius*g*.465+b*f,h+tip*.739)
    const right=s.q(x+radius*f*.465+b*g,z+radius*g*.465-b*f,h+tip*.739)
    const end=s.q(x+radius*f,z+radius*g,h+tip)
    s.k.quad(l,left,end,right,i%6?tint:0x6b692e)
  }
}
