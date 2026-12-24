// Public sidewalks and planted dividers around the East and South gates.
// The two directions are independently mapped. Follow their true median,
// including the bend near the old entrance, keeping the turn pockets open.
import {site,pi,signs,between,smooth} from './site.js'
import {signal} from './upper-entry.js'
import {beam,column} from './spatial.js'
import {museFrame,origin,harmoniaFrame} from './streetscape.js'

const stripe=0xe8e7da,iron=0x61686b
function zebra(s,u,v,w,span,yaw=0){
  const n=Math.floor(span/.819)
  const f=site(s.k,[...s.p(u,v),s.angle+yaw])
  for(let i=0;i<n;i++)f.patch(0,(i+.5-n/2)*span/n,w,.407,stripe,.235)
}

function treeStrip(s,P,width,trees=true){
  const {k}=s
  s.path(P,width+.46,'granite',.167,false,0xe6e2d6)
  s.path(P,width,'hedge',.214)
  let left=4
  for(let j=1;j<P.length;j++){
    const a=P[j-1],b=P[j],len=k.dist(a,b)
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const steps=Math.ceil(len/3.66),dx=len/steps
    for(let i=0;i<steps;i++){
      const m=between(a,b,(i+.5)/steps)
      s.post(...m,dx+.09,width-.24,-.33,.876,0x426131,i%5?0x567237:0x637c40,yaw)
      for(const h of signs){
        const p=k.point(...m,-dx*.5,h*(width/2+.128),yaw)
        const q=k.point(...m,dx*.5,h*(width/2+.128),yaw)
        s.panel(p,q,.023,.218,0xaca89b)
      }
    }
    for(;left<len;left+=8.42){
      const m=between(a,b,left/len)
      if(trees)s.tree(...m,2.67+k.random()*1.41,.135+.62*k.random(),k.random()<.16?3:2)
    }
    left-=len
  }
}

function lamp(s,u,v,yaw=0){
  const g=site(s.k,[...s.p(u,v),s.angle+yaw],s.y(u,v))
  column(g,0,0,.152,.019,9.37,iron,7,.076)
  column(g,0,0,.223,-.276,.789,0x616366,8)
  for(const j of signs){
    beam(s.k,g.q(0,0,8.23),g.q(j*2.173,0,9.11),.085,.091,iron)
    beam(s.k,g.q(0,0,9.191),g.q(j*2.173,0,9.11),.097,.081,iron)
    g.post(j*2.393,0,1.02,.413,8.94,9.21,0x858480)
    g.post(j*2.46,0,.714,.373,8.91,8.996,0xf5f3df,0x858480,0,true)
  }
}

function arterial(k,s,r){
  k.art.area('Longxiang and Longfei · intersection')
  const row=id=>r(id).map(s.uv)
  const along=(P,x)=>{
    let a=P[0]
    for(const b of P.slice(1)){
      if(x>=Math.min(a[0],b[0])&&x<=Math.max(a[0],b[0]))return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
      a=b
    }
    return a[1]
  }
  const nw=row(1125597092),se=row(1125695391)
  const centre=x=>(along(nw,x)+along(se,x))*.5
  for(const [l,h,w] of [[-173,-134,2.4],[-116,-21,2.49],[31,59,2.71],[78,112,2.13],
    [125,178,2.47],[183,341,1.84],[347,563,2.18],[608,826,2.67]]){
    const P=Array.from({length:Math.ceil((h-l)/10)+1},(_,j)=>{
      const u=l+(h-l)*j/Math.ceil((h-l)/10)
      return [u,centre(u)]
    })
    treeStrip(s,P,w)
    for(let x=l+6;x<h;x+=38.11)lamp(s,x,centre(x),pi/2)
  }
  treeStrip(s,[[861,222],[861,247],[862,297]],2.16)
  treeStrip(s,[[860.98,154],[860.54,104],[859.9,49],[859.51,14]],2.23)
  treeStrip(s,[[858.54,-35],[858.04,-105],[858.86,-146],[861.81,-206]],2.37)
  for(const v of [-173,-127,-66,22,68,116,146,239,287])
    lamp(s,v<-80?859.24:860.69,v)
  // Hollow centre of a divided intersection and four protected crossings.
  s.patch(861.4,190.16,45.77,47.44,'asphalt',.186,0xeeeef1)
  for(const j of signs){
    const x=861.61+j*20.92,z=189.97+j*24.11
    zebra(s,x,190.1,4.31,38.22)
    zebra(s,861.72,z,4.34,30.68,pi/2)
    s.patch(x+j*3.37,190.16-11.04*j,.312,12.84,stripe,.243)
    s.patch(861.61+8.59*j,z+j*3.31,9.62,.314,stripe,.244)
    signal(s,861.55+j*16.74,190.32+j*25.76,j>0?pi:0,12.21,true)
    signal(s,861.61-23.44*j,190.03+20.72*j,j>0?1.5*pi:pi*.5,13.96,false)
  }
  // Two marked approach crossings in the reverse view of the East Gate.
  zebra(s,849.51,-19.76,4.36,12.58,pi/2)
  zebra(s,832.9,-20.26,3.92,12.64)
  s.patch(829.41,-17.17,.24,5.99,stripe,.231)
  s.patch(828.59,15.41,15.63,5.73,'granite',.131)
  s.path([[817.21,-12.94],[825.81,-12.94],[834.2,-11.57],[837.18,-5.13]],
    3.45,'granite',.195)
  for(let j=0;j<10;j++){
    const v=-9.41+j*1.924
    column(s,832.71,v,.142,.04,.893,0xb3b3af,8,.102)
  }
  s.patch(825.71,-6.38,19.51,13.92,'granite',.211)
  s.patch(833.41,-47.91,5.18,34.81,'granite',.201)
  // The main gates have a wider apron than the cycle path.
  s.path([[571.62,156.26],[585.43,156.68],[600,157.23],[613.42,156.84]],6.77,'granite',.114)
  zebra(s,592.99,159.94,6.81,8.61,pi/2)
  s.patch(591.58,165.27,3.24,.276,stripe,.237)
  s.patch(13.37,165.02,8.44,.27,stripe,.237)
  k.flush('Longxiang and Longfei · signals, lighting and planted medians')
}

function collegeWalks(k,r){
  k.art.area('Upper · sidewalks')
  const s=site(k,museFrame),g=site(k,origin),h=site(k,harmoniaFrame)
  // West side of the blue tennis court. The sharp turn in the old way
  // now lies inside the fence. Take the walk round the outside of it.
  const path=(f,P,w=2.14,d=.19)=>{
    f.path(P,w+.41,'granite',d-.032)
    f.path(P,w,'paving',d, false,0xeee7df)
  }
  path(s,[[-70.43,50.97],[-76,52.27],[-86.39,53.13],[-91.42,51.03],[-94.78,45.52],
    [-96.12,29.46],[-97.64,13.67],[-102.89,2.29],[-104.59,-8.4],
    [-104.5,-31.71],[-109.17,-46.37],[-119.42,-49.08],[-127.44,-51.02]])
  path(s,[[-31.29,34.6],[-32.48,40.49],[-36.04,42.24],[-64.37,42.19],
    [-68.43,43.83],[-70.23,47.88],[-69.93,52.75],[-67.12,54.22]],2.04,.192)
  // Stop at the Minerva steps. The old line continues through the
  // planted median and the parking ramp.
  path(g,r(1280431233).slice(1,3))
  path(g,r(1280431232).slice(0,-1),2.16,.181)
  path(g,r(1280428958),2.13,.176)
  path(h,smooth([[-48,-61],[-42.19,-46.27],[-38.4,-42.09],[-35.91,-37.4],
    [-37.3,-32.39],[-37.84,-29.12],[-36.89,-25.69]],2,false),2.39,.194)
  k.flush('Upper · college walks')
}

export function boulevards(k,roads){
  const points=new Map(roads.map(o=>[o.osmId,o.pts]))
  const r=id=>points.get(id)
  arterial(k,site(k),r)
  collegeWalks(k,r)
}
