// Small-scale landmarks along the pedestrian spine. VR 20 looks across
// the sunken court. VR 21 looks both ways from the student colonnade.
import {site,lowerGrid,pi,signs,arc,between} from './site.js'
import {groundcover,flax} from './border.js'
import {flowers,flowerTrough,spray} from './horticulture.js'
import {coffeeTable} from './campus-shops.js'
const steel=0x39393b,cream=0xd5d5ce
const bedV=u=>-6.34+.0124*(u-329.74)

function pickets(s,a,b,height=1.13,colour=steel,base=.133){
  const {k}=s,w=k.dist(a,b),n=Math.ceil(w/.143)
  s.kerb(a,b,.057,height+base-.056,height+base,colour,0x7a7770)
  s.kerb(a,b,.041,base+.059,base+.102,colour)
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
  const p=(u,v)=>s.q(...k.point(...a,u,0,angle),base+v)
  for(let j=0;j<=n;j++){
    const u=w*j/n
    if(j%12===0||j===n)s.post(...between(a,b,j/n),.058,.063,base-.085,height+base,colour,colour,angle)
    else k.quad(p(u-.014,.063),p(u+.014,.063),p(u+.014,height-.014),p(u-.014,height-.014),colour)
  }
}

function panelArt(s){
  // Animal-shaped garden marker and the small smoke-free placard. The
  // pictograms are drawn from scratch. The small print is illegible in VR.
  const mark=s.k.art.illustration('Garden · yellow marker',156,248,c=>{
    c.fillStyle='#eac934'
    for(const [x,y,a,b,t] of [[93,177,44,67,-.52],[70,99,44,43,.01],[45,50,23,43,-.31],[97,56,20,51,.608],[49,232,35,12,0],[136,189,19,18,0]]){
      c.beginPath();c.ellipse(x,y,a,b,t,0,2*pi);c.fill()
    }
    c.fillStyle='#fffcea';c.beginPath();c.arc(53,97,4,0,2*pi);c.fill()
  })
  const q=(u,v,y)=>s.q(u,v,y)
  mark([q(324.76,-4.59,.209),q(324.76,-4.18,.209),q(324.76,-4.18,.806),q(324.76,-4.59,.806)])
  s.post(324.735,-4.394,.029,.031,.09,.53,0xd6ac2e)
  const warning=s.k.art.illustration('Garden · smoke-free notice',292,508,c=>{
    c.fillStyle='#9b5835';c.fillRect(0,0,292,508)
    c.fillStyle='#fff8eb';c.textAlign='center'
    c.font='bold 34px sans-serif';c.fillText('本 校 园',146,65)
    c.font='bold 25px sans-serif';c.fillText('全面禁止吸烟',146,100)
    c.font='14px sans-serif';c.fillText('SMOKE-FREE CAMPUS',146,127)
    c.beginPath();c.arc(146,275,86,0,2*pi);c.fill()
    c.fillText('（含电子烟）',146,159)
    c.fillStyle='#292132'
    for(const y of [265,288]){
      c.fillRect(94,y,19,12);c.fillRect(118,y,75,12)
    }
    c.strokeStyle='#514243';c.lineWidth=3.7
    c.beginPath();c.moveTo(184,257);c.bezierCurveTo(184,239,157,249,157,219);c.stroke()
    c.lineWidth=11;c.strokeStyle='#b21e28';c.beginPath()
    c.arc(146,275,77,0,pi*2);c.moveTo(95,220);c.lineTo(198,331);c.stroke()
    c.fillStyle='#ffe1bc';c.fillRect(26,436,240,2)
    c.font='16px sans-serif';c.fillText('香港中文大学（深圳）',146,471)
    for(let j=0;j<3;j++)c.fillRect(36,381+14*j,205-22*j,3)
  })
  s.post(325.306,-10.003,.054,.69,.649,1.876,0x804128)
  for(const v of [-9.757,-10.251])s.post(325.226,v,.058,.058,.06,.884,0x75462e)
  warning([q(325.35,-9.664,.662),q(325.35,-10.342,.662),q(325.35,-10.342,1.864),q(325.35,-9.664,1.864)])
}

export function gardenWalk(k){
  const ground=site(k)
  // Transition from the rill to a level deck over the excavated court.
  const grade=(u,v)=>Math.max(ground.y(u,v),59.45+.0147*Math.min(0,u-322))
  const s=site(k,lowerGrid,grade)
  const {patch,post}=s
  const left=239.79,right=326.44
  const strip=(v,width,mat,h,tint)=>s.stripe([left,bedV(left)+v],[right,bedV(right)+v],width,mat,h,tint)
  strip(0,3.557,'paving',.175,0xfff8eb)
  strip(-.255,8.86,'lawn',.142,0x98ab68)
  for(const j of signs){
    strip(j*1.807,.187,'sand',.184)
    strip(j*3.03,2.221,'hedge',.161,0xd3d1b6)
  }
  // Closed end on the lower side of the ramp.
  for(const v of [-4.68,4.159]){
    for(let x=298;x<326;x+=2){
      s.panel([x,bedV(x)+v],[x+2,bedV(x+2)+v],-2.27,.143,0x878272)
    }
  }
  for(let j=0;j<14;j++){
    const u=323.21-j*5.969,v=bedV(u),r=k.random
    const t=j%3
    // The trees on this side of the gallery have widely spaced whorls.
    for(const i of signs){
      const x=u+(i===1?-.511:0),z=bedV(x)+i*(i<0?3.181:3.697)
      s.tree(x,z,2.493+r()*.589,.1+.067*j,4,.146)
      for(let m=0;m<3;m++){
        const a=2.0944*m+.31,dx=Math.cos(a),dz=Math.sin(a)
        k.quad(s.q(x+dx*.88,z+dz*.88,.17),s.q(x+dx*.88+.047,z+dz*.88+.04,.17),
          s.q(x+dx*.079+.042,z+dz*.079+.041,1.74),s.q(x+dx*.079,z+dz*.079,1.74),0x376a4e)
      }
      const q=z-i*.47
      groundcover(s,x-1.51,q,5.651,1.21,.753,24,.127)
      for(let m=0;m<4;m++){
        const d=x+.051-1.34*m
        if(m%2===0)flax(s,d,q-.214*i,.187,.531+.27*r(),0x73864d)
        else flowers(s,d,q+.069,1.161,.81,.536,13,t===0?[0xefe7dd,0xd7dad6,0xfefbf1]:undefined)
      }
    }
    if(j%2===0){
      const x=u-2.693,v=bedV(x)+2.348
      post(x,v,.121,.141,.063,4.086,steel)
      post(x,v,.211,.214,.115,.59,0x77736f)
      post(x,v-.073,.168,.273,3.916,4.353,0x41444d)
      post(x,v-.167,.129,.146,3.837,3.927,0xffefd3)
    }
    if(j%3===0)groundcover(s,u-.441,v+5.092,4.133,1.789,1.887,22,.056)
  }
  pickets(s,[249.32,bedV(249.32)-4.18],[325.72,bedV(325.72)-4.18],1.248)
  panelArt(s)
  // Keep the promenades continuous at the stormwater grilles.
  k.passage('Shaw garden',s.q(240.24,bedV(240.24),.174),s.q(305,bedV(305),.176),
    s.q(322,bedV(322),.175),s.q(326.017,-6.37,.173),s.q(329.744,-6.337,.141))
  k.flush('Central Avenue · Terminalia walk, border and garden rail')
}

// Scalloped satin along the railing in the university tour. A pleat is
// two ribbons with unequal drop. Their highlights run along the folds.
function swag(s,a,b){
  const {k}=s
  const n=Math.round(k.dist(a,b)/1.36),steps=10,dx=(b[0]-a[0])/n,dz=(b[1]-a[1])/n
  pickets(s,a,b,1.103,0x585456,.141)
  const u=dz/Math.hypot(dx,dz),v=-dx/Math.hypot(dx,dz)
  for(let j=0;j<n;j++){
    const p=(i,lo,hi,d)=>{
      const t=i/steps,h=4*t*(1-t)
      const r=.037*Math.sin(t*4*pi)+d*(1+h)
      return s.q(a[0]+(j+t)*dx+r*u,a[1]+(j+t)*dz+r*v,lo-hi*h)
    }
    for(let i=0;i<steps;i++){
      const ribbon=(h,H,l,L,d,c,f)=>{
        const tone=i%5===1?f:c
        k.quad(p(i,l,L,d),p(i+1,l,L,d),p(i+1,h,H,d),p(i,h,H,d),tone)
      }
      for(const side of signs){
        ribbon(1.294,.044,1.018,.53,.086*side,0xc3994e,0xedce8b)
        ribbon(1.292,.142,1.137,.418,.104*side,0x772248,0x992e52)
        ribbon(1.172,.409,1.117,.422,.114*side,0x52173f,0x792348)
      }
    }
  }
}
function drain(s,u,v,width){
  const n=Math.ceil(width/.486)
  s.patch(u,v,.668,width,'sand',.174,0xf5f3ed)
  for(let i=0;i<n;i++){
    const z=v+width*((i+.5)/n-.5)
    s.patch(u-.01,z,.312,.057,0x343135,.186)
    s.patch(u,z,.578,.01,0x6b6565,.182)
  }
}
function flowerBox(s,x,z){
  const {post,k}=s
  flowerTrough(s,x,z,.861,.85,.104)
  for(const j of signs)post(x+j*.182,z,.055,.06,.623,1.568,0x644432)
  for(let i=0;i<9;i++){
    const h=1.76-.109*i
    const a=i*2.399,u=x+.47*Math.cos(a),v=z+.417*Math.sin(a)
    spray(s,u,v,h,.78,.66,i%2?0x429638:0x60863f,a+1,.34)
    flowers(s,u,v,.64,.511,h+.037,8)
  }
}
export function courtEdges(k,s,lo){
  swag(s,[341.53,-40.26],[341.53,-10.567])
  swag(s,[346.78,-10.3],[382.04,-10.3])
  swag(s,[382.15,-40.62],[341.55,-40.62])
  // On the upper pavement there is a clear line through to the lawn.
  // The tables back up to the rails. Leave the upper stair landing free.
  for(let j=0;j<4;j++){
    const z=-36.72+j*7.42
    coffeeTable(s,338.43,z,.533,true,.31,.149)
    coffeeTable(s,339.66,z+2.61,.391,false,1.308,.149)
    if(j!==3){
      s.bench(388.17,z,pi/2)
      flowerTrough(s,389.74,z,2.271,.961,.076)
    }
  }
  for(const x of [348.08,350.59,353.91])flowerBox(s,x,-9.291)
  for(const z of [-38.06,-31.11,-24.14,-17.19,-10.391])flowerBox(s,340.648,z)
  for(const x of [349.67,358.04,366.74]){
    lo.tree(x,-27.55,2.56,.413,3,.125)
    lo.patch(x,-27.55,1.5,1.51,'hedge',.168)
  }
  // South side of the quadrangle. Tile pads form two staggered lines
  // in the grass before the paved crosswalk under the flags.
  s.patch(363.61,.146,59.872,10.224,'lawn',.157,0xd2e18f)
  s.patch(363.34,-6.48,60.26,3.385,'granite',.159,0xfaf4e8)
  for(let i=0;i<14;i++)for(let j=0;j<2;j++){
    const x=(i%2?338.327:334.948)+j*27.81
    const z=-4.551+Math.floor(i/2)*.622
    s.patch(x,z,.451,.416,'sand',.172)
  }
  for(const x of [336.638,364.448]){
    s.patch(x,-2.512,2.774,4.116,'granite',.166)
  }
  for(const x of [342,351.85,363.72,375.63,386.18]){
    s.tree(x,-1.131,3.28,.532,3,.109)
    for(let t=0;t<3;t++){
      const u=Math.sin(t*2.094),v=Math.cos(t*2.094)
      k.quad(s.q(x+u*1.59,v*1.59-1.131,.166),s.q(x+u*1.59+.068,v*1.59-1.094,.166),
        s.q(x+u*.155+.068,v*.155-1.094,2.368),s.q(x+u*.155,v*.155-1.131,2.368),0x385a45)
    }
  }
  for(const x of [325.993,333.841,392.39,400.073])drain(s,x,-6.334,8.26)
  k.passage('Garden crossing',s.q(329.74,-6.331,.142),s.q(395.02,-6.076,.154))
  k.passage('Garden stair',s.q(344.015,-7.31,.123),s.q(344.015,-10.53,.15),
    lo.q(344.015,-21.392,.223),lo.q(344.015,-24.96,.074),lo.q(369.68,-24.96,.147),
    lo.q(371.22,-24.96,.204),s.q(382.176,-24.96,.083),s.q(385.433,-24.96,.103))
}
