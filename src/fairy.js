// Shenxian Lake. The OSM shoreline fixes the horizontal position. Vertical
// offsets are visual estimates from the university's aerial and eye-level
// views of the dam, lakeside entrance and walk to the belvedere.
import {site,pi,arc,smooth,between,signs,rectCorners} from './site.js'
import {origin} from './streetscape.js'
import {column,beam} from './spatial.js'
import {stair} from './teaching.js'
import {pebble} from './residences.js'
const lakeY=63.86,walk=65.03,top=70.21,offWhite=0xeeeae0,metal=0xabb3be,brown=0x6b4240

function lengths(k,P){
  const d=[0]
  for(let i=1;i<P.length;i++)d.push(d.at(-1)+k.dist(P[i-1],P[i]))
  function at(u,h=0){
    let j=1
    while(j+1<P.length&&d[j]<u)j++
    const a=P[j-1],b=P[j],l=d[j]-d[j-1]||1
    const [x,z]=between(a,b,(u-d[j-1])/l)
    return [x+(b[1]-a[1])*h/l,z-(b[0]-a[0])*h/l]
  }
  return {d,at,len:d.at(-1)}
}

function railing(s,P,h=0,w=1.1,paint=metal,hand=brown){
  const k=s.k
  for(let i=1;i<P.length;i++){
    const a=P[i-1],b=P[i],l=k.dist(a,b)
    const n=Math.max(1,Math.round(l/2.65))
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    for(let j=0;j<n;j++)s.post(...between(a,b,j/n),.079,.09,h-.19,h+w,paint,paint,yaw)
    if(i===P.length-1)s.post(...b,.079,.09,h-.19,h+w,paint)
    s.kerb(a,b,.146,h+w-.08,h+w,hand,0x966459)
    s.panel(a,b,h+.098,h+w-.16,'pickets')
    s.kerb(a,b,.062,h+.06,h+.122,paint)
    s.kerb(a,b,.073,h+w-.213,h+w-.153,paint)
  }
}

function dam(k,P,r){
  k.art.area('Shenxian Lake · east embankment')
  const g=site(k,origin),s=site(k,origin,top)
  const bank=smooth([P[19],P[18],P[17],[-593,309.4],...P.slice(8,17).reverse(),P[7],P[6]],4,false)
  const {at,d,len}=lengths(k,bank)
  const loc=(u,v,h=0)=>{
    const [x,z]=at(u)
    return [x+v,lakeY-.1+(top-lakeY+.1)*v/16.8+h,z]
  }
  const crest=(u,v=0)=>{const [x,z]=at(u);return [x+v+16.8,z]}
  const face=(a,b,v,w,color,h=0,key='')=>{
    const corners=[loc(a,v,h),loc(b,v,h),loc(b,w,h),loc(a,w,h)]
    if(key)k.art.put(key,corners,[[a,v],[b,v],[b,w],[a,w]].map(p=>p.map(i=>i/7.4)),color,undefined,false)
    else k.quad(...corners,color)
  }
  // Turquoise concrete, submerged band, panel joints and wave return.
  for(let i=1;i<d.length;i++){
    const a=d[i-1],b=d[i]
    face(a,b,-1,.9,0xd3b580)
    face(a,b,.9,16.8,i%7?0xf5fff7:0xe0f7ea,0,'teal')
    for(const v of [1.65,5.43,9.21,12.99,16.7])face(a,b,v,v+.043,0xc1c4ac,.04)
    const A=crest(a),B=crest(b)
    s.kerb(A,B,.58,-.22,.17,0xa8a493,0xe7e2c8)
  }
  for(let x=2;x<len-.25;x+=6.37)face(x,x+.079,.92,16.69,0xb1bfb0,.05)
  // Widths follow the oblique view from the lake. Each letter is a separate
  // vector glyph, aligned to the local tangent of the curved face.
  ;[26,45.1,64.8,84.2,103.57,122.49].forEach((u,i)=>{
    const dx=i===2?5.27:4.93
    k.art.sign([[u-dx,2.2],[u+dx,2.2],[u+dx,15.12],[u-dx,15.12]].map(([t,v])=>loc(t,v,.174)),
      'CUHKSZ'[i],'',{font:'900'})
  })
  const lane=d.map(u=>crest(u,2.54))
  s.path(lane,5.21,'ash',.052, false,0xeae1d3)
  s.path(lane,4.2,'sand',.083,false,0xf6e8cf)
  const skyline=d.map(u=>crest(u,.21))
  railing(s,skyline,.123,1.09,0x424343,0x603f34)
  const outer=d.map(u=>crest(u,4.91))
  // Cut an actual opening around the stair, by z rather than a particular
  // index on the spline. The remaining cap stays below the pedestrian.
  const start=392.068,end=396.521
  for(let j=1;j<d.length;j++){
    const p=outer[j-1],q=outer[j]
    s.panel(p,q,-8,.037,0x8c8e72)
    const cuts=[0,1,...[start,end].map(z=>(z-p[1])/(q[1]-p[1])).filter(t=>t>0&&t<1)]
    cuts.sort((a,b)=>a-b)
    for(let n=1;n<cuts.length;n++){
      const u=between(p,q,cuts[n-1]),v=between(p,q,cuts[n])
      const z=(u[1]+v[1])*.5
      if(z>start&&z<end)continue
      s.kerb(u,v,.36,-.07,.18,0xafa993,0xe6dcca)
      s.panel(u,v,.19,1.05,'chain')
      for(const t of [u,v])if(Math.min(Math.abs(t[1]-end),Math.abs(t[1]-start))<.001)
        s.post(...t,.114,.116,.062,1.19,0x384b43)
    }
  }
  for(let u=7;u<len;u+=4.6){
    const p=crest(u,4.91)
    if(p[1]<start||p[1]>end)s.post(...p,.075,.075,.09,1.18,0x3c5740)
    if((u-7)%23<.15)s.light(...crest(u,.68),3.79)
  }
  // Short head apron and small intake structure beside the last two bays.
  const A=crest(0),B=crest(0,5.15)
  s.base([A,B,[-550.1,277],[-538.5,268.7],[-539.1,263.67],[-549.4,269.4]],-6,.016,0x8b866e,0xaca990)
  const heel=crest(len,2.3)
  g.path([[-539.84,266.37],[-547.58,272.17],[-556.9,276.39],between(A,B,.5)],5.1,'sand',.365)
  g.path([heel,[-600.1,468.4],[-596,474.9],[-592,483],[-584,489.3]],4.6,'sand',.26)
  const D=site(k,[-616.49,420.6,-.118],top)
  D.post(10.3,0,23.6,2.36,-.43,-.07,0x616b72,0x979693,0,true)
  for(const i of signs){
    D.rail([-1.33,1.12*i],[21.92,1.12*i],-.21,1.36,0x545a59)
    for(let j=0;j<8;j++)beam(k,D.q(-1.23+j*2.88,1.12*i,-.33),D.q(1.65+j*2.88,1.12*i,.95),.062,.064,metal)
  }
  D.post(-2.01,0,2.37,3.52,-7.19,-.037,0x8d8f89,0xb8b5ad)
  D.post(-1.74,0,1.62,1.91,0,1.3,0x84897f)
  D.post(-1.74,0,2.03,2.12,1.3,1.47,0xf3ece0)
  // Stone steps and the cherry-red strip seen from the south meadow.
  const stairs=site(k,[-570.55,396.82,-pi+.092],59.77)
  stair(stairs,0,0,0,top-59.74,26.42,3.67,0,0xe0d5b9)
  for(let j=0;j<59;j++){
    const y=(top-59.74)*(j+1)/59
    stairs.patch((j+.5)*26.42/59,0,26.42/59,2.05,0xca6751,y+.01)
  }
  // Join the square stair head to the curved edge of the dam. A narrow
  // wedge is otherwise left over the top of the retaining wall.
  stairs.post(26.946,0,1.064,3.655,8.92,10.485,0xa49e98)
  stairs.patch(26.951,0,1.073,3.653,'sand',10.519)
  stairs.patch(26.656,0,.487,2.056,0xc86a55,10.53)
  k.passage('Shenxian Lake meadow to crest',stairs.q(-1.419,0,.127),
    stairs.q(.06,0,.181),stairs.q(26.421,0,10.493),stairs.q(29.244,0,10.52))
  const access=r(1204078492)
  g.path(access,3.17,'granite',.151)
  g.path(access,1.35,0xd5815e,.19)
  for(let u=0;u<11;u++)for(const j of signs){
    const x=-576+j*4+(u>5?(u-5)*1.93:0),z=376.2-u*5.81
    g.tree(x,z,2.4+k.random(),.26+k.random()*.51,2)
  }
  for(let i=0;i<access.length;i+=3){
    const [x,z]=access[i]
    g.light(x,z+1.88,3.65)
    g.tree(x,z-4.71,3.58,.21+k.random()*.46)
  }
  // Uphill retaining verge and downhill drainage channel at the toe.
  const verge=[[-563.9,306.4],[-575,328],[-583.01,353.57],[-586.99,371],[-591,391],[-591.22,415.9],[-588.06,441.18]]
  g.path(verge,.76,'ash',.14)
  g.path(verge,.51,0x797d74,.18)
  g.path([verge[4],[-597,397.76]],1.39,'sand',.14)
  k.flush('CUHKSZ · embankment, inspection gallery and meadow steps')
}

// One set of deck pieces accumulates texture distance along the shore.
// Timber runs across the boardwalk, even as it swings round the bay.
function deck(s,P,w,h=.1,sides=[1],stilt=true){
  const {k}=s
  const pair=P.map((p,i)=>{
    const a=P[Math.max(0,i-1)],b=P[Math.min(i+1,P.length-1)]
    const heading=Math.atan2(b[1]-a[1],b[0]-a[0])
    return signs.map(d=>k.point(...p,0,d*w/2,heading))
  })
  let u=0
  for(let i=1;i<P.length;i++){
    const [a,b]=pair[i-1],[d,c]=pair[i]
    const len=k.dist(P[i-1],P[i])
    k.art.floor('ironwood',[a,b,c,d].map(p=>s.q(...p,h)),
      [[u,0],[u,w],[u+len,w],[u+len,0]],0xffe8df,true)
    for(const [x,z] of [[a,d],[b,c]])s.panel(x,z,h-.33,h,0x55453f)
    if(stilt){
      const n=Math.ceil(len/5.26)
      for(let t=0;t<n;t++){
        for(const m of [.16,.84]){
          const p=between(between(a,d,t/n),between(b,c,t/n),m)
          s.post(...p,.24,.25,h-2.65,h-.21,0x81776c)
        }
      }
    }
    u+=len
  }
  for(const v of sides)railing(s,pair.map(c=>c[v]),h)
}

function belvedere(k){
  k.art.area('Lake · rotunda')
  const s=site(k,[-741.91,260.92,-.35],walk)
  const apron=[[-10,-3.99],[-10,1.8],[-7.1,5.29],[7.2,5.29],[10,1.8],[10,-5.8],[4,-8.56],[-5,-8.56]]
  s.base(apron,-1.64,1.8,0xc3bdb5,0xd8d1c1)
  s.fill(apron,'sand',1.835)
  s.path(apron,.38,'ash',1.86,true)
  railing(s,apron.slice(1,5),1.825,1.06,offWhite)
  for(const i of signs){
    stair(s,i*13.14,-1.14,.085,1.74,3.14,3.09,i===1?pi:0)
    s.post(i*8.43,1.15,2.77,.43,1.87,2.31,offWhite)
    s.post(i*8.43,-3.65,2.77,.43,1.87,2.31,offWhite)
    s.kerb([i*9.91,-4.17],[i*4.54,-7.77],.37,1.86,2.33,offWhite)
    s.post(i*6.78,3.42,1.49,.46,1.87,2.46,offWhite)
    s.post(i*6.78,3.42,1.93,.68,2.43,2.58,0xa08276)
  }
  for(let j=0;j<11;j++){
    s.post(0,-12+(j+.5)*.346,8.1,.352,-.19,.11+(j+1)*.158,0xb9b9b5,0xd4d2c6)
  }
  const rim=arc(0,0,3.77,3.77,0,2*pi,32)
  s.base(rim,1.825,2.02,offWhite)
  s.fill(arc(0,0,2.98,2.98),'granite',2.05)
  s.path(arc(0,0,2.39,2.39),.19,0x9b8c79,2.07,true)
  for(let j=0;j<10;j++){
    const u=(j+.5)*2*pi/10,x=3.15*Math.cos(u),z=3.15*Math.sin(u)
    s.post(x,z,.73,.71,2.01,2.67,offWhite,offWhite,u)
    column(s,x,z,.309,2.66,2.83,offWhite,12,.211)
    column(s,x,z,.207,2.82,5.91,0xf7f4e8,12,.182)
    column(s,x,z,.182,5.9,6.11,offWhite,12,.37)
    s.post(x,z,.76,.73,6.03,6.22,offWhite,offWhite,u)
  }
  for(const [r,b,t,c] of [[3.72,6.15,6.34,0xece7d9],[3.55,6.33,6.79,0xd2cdbf],
      [3.81,6.78,6.91,offWhite],[3.33,6.9,7.29,0x807f83],[3.21,7.27,7.38,0x464752]]){
    s.base(arc(0,0,r,r,0,2*pi,32),b,t,c,c,true)
  }
  const pt=(i,j,d=0)=>{
    const a=i*2*pi/24,b=j*pi/16,r=(3.17+d)*Math.cos(b)
    return s.q(r*Math.cos(a),r*Math.sin(a),7.33+Math.sin(b)*(2.21+d))
  }
  for(let i=0;i<24;i++)for(let j=0;j<8;j++){
    const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1)
    if(j===7)k.triangle(a,b,c,0x747479)
    else k.quad(a,b,c,d,i%2?0x777e86:0x646e7a)
    if(i%2===0)beam(k,pt(i,j,.034),pt(i,j+1,.034),.079,.078,0x33343c)
    if(j===3||j===6)beam(k,pt(i,j,.025),pt(i+1,j,.025),.052,.055,0x4a494c)
  }
  column(s,0,0,.211,9.42,9.66,0x37383f,8,.12)
  column(s,0,0,.074,9.61,10.17,0x444650,8,.031)
  k.flush('Shenxian Lake · colonnaded rotunda and terrace')
}

function shadeHouse(k){
  const s=site(k,[-873.64,337.78,-.57],walk)
  s.post(0,0,19.34,8.4,-.47,.23,0x77675a)
  s.patch(0,0,19.34,8.4,'deck',.245)
  deck(s,[[-3.84,-6.31],[-3.84,-4.16]],3.1,.25,[])
  railing(s,[[9.64,-4.16],[9.64,4.16],[-9.64,4.16],[-9.64,-4.16]],.253)
  for(let i=-9;i<10;i+=4.5)for(const d of signs)s.post(i,d*3.45,.4,.43,-2.1,-.34,0x8a8882)
  for(const i of signs)for(const j of signs){
    const x=-4+2.9*i,z=2.84*j
    s.post(x,z,.38,.38,.23,3.4,0x573c31)
    s.post(x,z,.55,.52,.23,.87,0xb9b6aa)
    s.post(x,z,.7,.7,3.08,3.57,0x7c5545)
    s.post(-4,j*2.85,6.89,.44,3.42,3.69,0x724733)
  }
  for(const x of [2.54,6.26]){
    const b=site(k,[...s.p(x,2.96),s.angle+pi],walk+.24)
    b.bench(0,0);b.bench(0,5.69,pi)
  }
  const roof=rectCorners(-4,0,8.57,8.44)
  for(let i=0;i<4;i++){
    const a=roof[i],b=roof[(i+1)%4]
    k.triangle(s.q(...a,3.68),s.q(...b,3.68),s.q(-4,0,5.69),i%2?0x43454c:0x51545a)
    beam(k,s.q(...a,3.72),s.q(-4,0,5.74),.24,.19,0x3f434e)
    s.kerb(a,b,.16,3.49,3.73,0x3c4046)
  }
  k.flush('Lakeside reading shelter')
}

function clampProjection([x,z],[a,b],[c,d]){
  const u=c-a,v=d-b
  return Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)))
}

function marsh(k,r){
  k.art.area('Wetland · inland pools')
  const s=site(k,origin,63.97),g=site(k,origin)
  const pond=smooth([[-894,309],[-884,296],[-854,276],[-833,260],[-799,238],
    [-787,228],[-772,222],[-762,220],[-754,225],[-741,228],[-750,236],
    [-768,237],[-793,246],[-818,262],[-840,275],[-865,293]],4)
  const pool=smooth([[-692,244],[-684,224],[-668,211],[-662,203],
    [-652,199],[-649,205],[-659,218],[-673,225]],4)
  s.fill(pond,'lagoon',.12,0xcad594)
  s.fill(pool,'lagoon',.12,0x96c6a9)
  for(const p of [pond,pool])for(let i=0;i<p.length;i+=2){
    const [x,z]=p[i]
    for(let t=0;t<9;t++){
      const j=x+2.23*k.random()-1.05,l=z+2.47*k.random()-1.2
      const h=.46+.96*k.random()
      const shade=t%3?0x769041:0x8e9556
      k.triangle(s.q(j,l,-.1),s.q(j+.16,l+.1,-.1),s.q(j+.27,l+.17,h),shade)
      k.triangle(s.q(j,l,-.1),s.q(j+.14,l-.18,-.1),s.q(j-.1,l+.04,h*.88),shade)
    }
  }
  const walkA=r(1493919268),walkB=r(1493919269),walkC=r(1493919267)
  for(const path of [walkA,walkB])if(path.length>1){
    const points=smooth(path,3,false)
    g.path(points,2.64,'granite',.205)
    g.path(points,2.16,'sand',.249)
  }
  const C=[-850.97,287.91],D=walkC.at(-1)
  const B=site(k,origin,(x,z)=>64.81+1.34*Math.sin(pi*clampProjection([x,z],C,D)))
  const P=Array.from({length:11},(_,i)=>between(C,D,i/10))
  k.passage('Wetland arch',...P.map(p=>B.q(...p,.36)))
  B.path(P,3.22,'sand',.36)
  const yaw=Math.atan2(D[1]-C[1],D[0]-C[0])
  for(const i of signs){
    const L=P.map(p=>k.point(...p,0,i*1.52,yaw))
    for(let t=1;t<L.length;t++){
      const a=L[t-1],b=L[t]
      B.kerb(a,b,.19,-.22,.43,0xdbd7c9)
      B.kerb(a,b,.143,1.32,1.43,offWhite)
      B.post(...a,.192,.206,.36,1.51,offWhite)
      for(let j=1;j<6;j++)B.panel(between(a,b,j/6),between(a,b,j/6+.031),.4,1.32,offWhite)
    }
  }
  g.path(smooth([walkA.at(-1),C,[-846.2,291.4],[-843.1,296.6],[-839.22,300]],3,false),2.56,'sand',.251)
  g.path(smooth([D,[-862.8,255.8],[-860,247.4],[-853,235.1]],3,false),2.3,'granite',.185)
  for(let j=0;j<61;j++){
    const x=-893+142*k.random(),z=289.4-(x+880)*.58-12.7-k.random()*12
    if(g.y(x,z)>64.31&&Math.abs(x+861)>4)g.tree(x,z,2.61+k.random()*2.1,k.random()*.85)
  }
  k.flush('Shenxian Lake · wetland, arch bridge and reeds')
}

// The greenway cuts across the head of a narrow inlet. Its two junctions
// are nearly a metre apart in height. Keep water below a continuous causeway
// and join the lower timber walk without sending it through the guardrail.
function causeway(k,west,join){
  const P=[west[0],between(...west,.19),between(...west,.83),
    ...smooth([between(...west,.921),west[1],[-1023.2,412.44],[-1016,411.31],join],3,false)]
  const road=lengths(k,P)
  const stops=P.map((a,i)=>{
    const b=P[i===0?0:i-1],c=P[Math.min(P.length-1,i+1)]
    const f=Math.atan2(c[1]-b[1],c[0]-b[0])
    const v=road.d[i],D=road.len
    const y=64.145+.79*Math.min(1,v/14)-.227*Math.max(0,1-(D-v)/6.34)
    const to=(offset,h=0)=>{
      const p=k.point(...a,0,offset,f)
      return k.lift(p,i===P.length-1?k.at(...p)+.294+h:y+h)
    }
    return {a,v,to,f}
  })
  for(let i=1;i<stops.length;i++){
    const {a,v,to}=stops[i],prev=stops[i-1],d=k.dist(prev.a,a)
    const strip=(l,r,h,paint)=>{
      const p=[prev.to(l,h),prev.to(r,h),to(r,h),to(l,h)]
      if(typeof paint==='string')k.art.floor(paint,p,[[l,prev.v],[r,prev.v],[r,v],[l,v]],0xa1cbfb,true)
      else k.quad(...p,paint)
    }
    strip(-2.32,2.32,0,'asphalt')
    for(const j of signs){
      strip(j*2.07,j*2.173,.015,0xe2d4b6)
      strip(j*2.32,j*2.76,-.016,0xa4a299)
      const p=prev.to(j*2.76,-.016),q=to(j*2.76,-.016)
      const A=prev.to(j*4.63,-2.07),B=to(j*4.63,-2.07)
      k.art.skin('ash',[p,q,B,A],d,2.42,0x8a8c77)
      if(i===1||i===stops.length-1||j>0&&a[0]>-1023.5&&a[0]<-1014)continue
      beam(k,p,q,.29,.273,0x858686)
      const n=Math.max(1,Math.round(d/2.36))
      for(let l=0;l<=n;l++){
        const post=between(p,q,l/n)
        beam(k,post,[post[0],post[1]+1.04,post[2]],.082,.086,0x554e46)
      }
      for(const h of [.41,.729,1.008])
        beam(k,prev.to(j*2.76,h),to(j*2.76,h),.076,.082,0x675c4f)
    }
    if(v>8&&d>4.62){
      const n=Math.round(d/4.3)
      for(let l=0;l<n;l++){
        const a=between(prev.to(0,.019),to(0,.019),l/n)
        const b=between(prev.to(0,.019),to(0,.019),(l+.54)/n)
        beam(k,a,b,.087,.021,0xece8d1)
      }
    }
  }
  // A short timber landing at the western end of the promenade.
  const L=site(k,[-1019.04,417.88,0],(x,z)=>65.131+.069*z)
  L.patch(0,-1.837,3.51,4.324,'ironwood',.006)
  for(const j of signs)L.panel([j*1.755,-3.987],[j*1.755,.29],-.327,.008,brown)
  k.passage('Dayun Greenway · inlet',...stops.map(n=>n.to(0)))
  k.passage('Dayun Greenway · landing',L.q(.032,-.1),L.q(.032,-5.97))
}

function boardwalk(k,P,r){
  k.art.area('Shenxian Lake · north promenade')
  const s=site(k,origin,walk),g=site(k,origin)
  const one=[[-582.15,265.52],[-593.45,266.96],[-635.63,262.92],[-683.19,257.87],[-716.9,254.41],[-722.52,254.47],[-729.13,256.14]]
  const two=[[-754.95,264.47],[-765,268.63],[-780.7,276.44],[-797.7,286.19],
    [-831.23,305.44],[-855.8,319.87],[-877.13,333.46],[-889.17,341.43],
    [-912.67,359.54],[-929.81,373.68],[-962.21,393.27],[-1000.29,415.96],[-1010.47,419.57],[-1019.04,417.88]]
  deck(s,one,3.48,.097,[0])
  deck(s,two,3.41,.099,[0])
  for(const line of [one,two])k.passage('Boardwalk',...line.map(p=>k.lift(p,walk+.08)))
  // Connect the elevated gazebo stairs to both ends of the lower wood walk.
  for(const d of signs){
    const c=site(k,[-741.91,260.92,-.35],walk)
    c.patch(d*13.66,-1.14,1.66,3.46,'ironwood',.105)
  }
  const track=[[-587.7,256.27],[-599.16,256.98],[-622.41,254.42],[-665.1,250.53],[-694.98,247.35],
    [-716.72,245.13],[-727.86,245.13],[-739.2,247.22],[-754.82,252.45],[-768.53,258.09],
    [-794.7,272.85],[-832.4,295.39],[-864.63,313.56],[-883.21,325.65],[-900.13,338.64],
    [-921.12,355.28],[-958.21,379.52],[-1008.4,410.2]]
  const path=smooth(track,2,false),row=lengths(k,path)
  g.path(path,5.21,'granite',.2)
  g.path(path,4.64,'asphalt',.25,false,0x93c9ff)
  g.path(path,4.32,0xa0b8d0,.269)
  g.path(path,4.12,'asphalt',.294,false,0x93c4ff)
  for(let t=5;t<row.len-4;t+=7.6){
    const [x,z]=row.at(t,4.06)
    if(Math.abs(x+743)>10){
      if(t%38<6)g.light(x,z,4.39,0,0x515d61)
      else g.tree(x,z,2.67+1.5*k.random(),.29+k.random()*.45,t%5<1?3:2)
    }
    const A=row.at(t,-5.74-k.random()*1.26)
    if(Math.abs(A[0]+741)>5)g.tree(...A,3.17+1.95*k.random(),.26+.37*k.random())
    if(t%22<5)g.light(...row.at(t,-2.89),4.81)
  }
  for(const p of [one,two])for(let j=1;j<p.length;j++){
    const a=p[j-1],b=p[j],n=Math.ceil(k.dist(a,b)/4.84)
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    if(j===7&&p===two)continue
    for(let i=0;i<n;i++){
      const v=k.point(...between(a,b,(i+.5)/n),0,2.49,yaw)
      const h=walk+.12-g.y(...v)
      g.post(...v,k.dist(a,b)/n,1.06,-.15,h+.41,0x566636,0x617d3a,yaw)
      site(k,origin,walk).patch(...v,k.dist(a,b)/n,1.12,'hedge',.55,0xd7eda4,yaw)
    }
  }
  // Shaded loops on both sides of the water and deck cutouts at the bends.
  const south=r(330064307)
  g.path(smooth(south,3,false),4.88,'sand',.19)
  g.path(smooth(south,3,false),4.21,'asphalt',.23,false,0xb6cee5)
  const west=r(839257602)
  causeway(k,west,path.at(-1))
  for(const p of [P.slice(66).concat(P.slice(0,3)),P.slice(57,64),P.slice(50,56)]){
    const back=p.map(([x,z])=>[x,z+1.76])
    deck(s,back,3.45,.095,[0])
    const m=back[Math.floor(back.length/2)]
    g.path([m,[m[0],m[1]+14]],2.7,'granite',.211)
  }
  for(let i=5;i<south.length-3;i++){
    const a=south[i]
    if(i%2===0)g.light(a[0],a[1]+3.3,3.67)
    g.tree(a[0],a[1]+5.7,3.74+k.random()*.89,.28+k.random()*.41)
  }
  // Group shrubs and small trees along the uphill back of the paths.
  for(let j=0;j<140;j++){
    const u=row.len*(.042+.91*k.random()),[x,z]=row.at(u,-8.79-k.random()*7.6)
    if(g.y(x,z)<64.57||Math.abs(x+743)<6)continue
    if(j%3===0)g.tree(x,z,2.75+k.random()*1.77,k.random()*.75,2)
    else pebble(g,x,z,.28,1.58+k.random()*.72,1.67,1+k.random()*.4,j%4?0x445d29:0x566d37,-.01,.19,7)
  }
  k.flush('Lake · timber promenades, greenway, handrails and tree belts')
}

function lakeGate(k,r){
  k.art.area('Lake · east entry')
  const g=site(k,origin),s=site(k,[-571.6,260.9,-.08],65.21)
  const apron=[[-21,-5.9],[-13,-8.8],[-3,-9.97],[11,-9.97],[15,-5.3],
    [12,6.7],[5.1,11.1],[-8.4,11.1],[-13.9,7.19],[-21,5.42]]
  s.base(apron,-2.48,.02,0x8c8c85,0xbcb8b1)
  s.fill(apron,'granite',.046)
  for(const side of signs){
    const lo=side===1?-1.34:pi*.52
    const t=side===1?5.7:-5.8
    const curve=arc(-1,side*17.94,16.57,12.51,lo-.95,lo+.7,26)
    const pts=curve.filter(([x,z])=>Math.abs(x)<10.6&&Math.abs(z)<9.29)
    if(pts.length>1){
      for(let j=0;j<3;j++)s.path(pts,2.46-j*.74,'granite',.204+.151*j)
      s.post(-1,t+side*1.85,16.47,3.2,-.33,.443,0xb4b1ac)
      s.patch(-1,t+side*1.85,16.53,3.42,'granite',.477)
      s.post(-1,t+side*3.87,17.89,.84,.09,1.05,0xaaa9a5,0xd3d0ca)
      s.post(-1,t+side*3.87,17.64,.64,1.05,1.51,0x566a3c,0x87a953)
    }
    for(const a of [-6.6,3.55]){
      s.post(a,t,2.5,2.64,-.06,.72,0x9c9b99,0xd8d6cc)
      s.patch(a,t,1.98,2.04,'hedge',.75)
      s.tree(a,t,3.07+k.random()*1.43,.29,2,.66)
    }
    s.light(7.22,t,4.7)
    s.light(-12,side*4.71,4.27)
  }
  pebble(s,1.6,10.38,.57,1.24,.82,2.35,0x90724f,-.21,.24,9)
  for(let j=0;j<7;j++)pebble(s,-14.53+j*1.02,-7.77,.05,.77,.55,.34+k.random()*.43,0x7d7467,-.4)
  // Wide approach from the higher greenway.
  // Planted wing walls tying the low plaza to the higher road.
  for(const i of signs){
    for(let j=0;j<5;j++){
      const u=12.58+j*2.63,t=.61+j*.92
      s.post(u,i*6.35,2.68,1.76,-.55,t,0x9f9b8e)
      s.post(u,i*6.35,2.68,1.76,t,t+.48,0x425c32,0x668241)
      if(j%2===1)s.tree(u,i*6.35,2.44,.37,3,t+.42)
    }
  }
  stair(s,11.24,0,.064,4.76,13.24,11.16,0,0x9c9b98)
  const right=site(k,[-548.01,258.9,-.08],70.01)
  right.post(3.48,0,6.98,14.24,-1.71,0,0xb8b4a8)
  right.patch(3.48,0,6.98,14.24,'granite',.04)
  for(let j=0;j<6;j++)right.post(6.46,-4.76+j*1.87,.18,.18,-.23,.82,metal)
  const north=r(1202271541).slice(0,10)
  g.path(north,5.33,'granite',.284)
  g.path(north,4.79,'asphalt',.32,false,0xc2cdcb)
  g.path(r(1300219506),3.86,'asphalt',.178,false,0xc5dbf1)
  g.path(r(839257601).slice(-7),3.81,'granite',.251)
  for(let x=-636;x<-551;x+=6.7){
    g.tree(x,244.6+k.random()*4.08,3.82,k.random()*.86)
    if(x<-591)g.tree(x,239.4,3.7+k.random()*2.11,k.random())
  }
  k.flush('Shenxian Lake · east entry, granite terraces and approach')
}

export function fairy(k,P,roads){
  const r=id=>roads.find(p=>p.osmId===id)?.pts??[]
  k.art.area('Shenxian Lake')
  site(k,origin,lakeY).fill(P,'lagoon',0)
  dam(k,P,r)
  boardwalk(k,P,r)
  marsh(k,r)
  belvedere(k)
  shadeHouse(k)
  lakeGate(k,r)
}
