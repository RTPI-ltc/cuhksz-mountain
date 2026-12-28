// Small-scale landmarks along the pedestrian spine. VR 20 looks across
// the sunken court. VR 21 looks both ways from the student colonnade.
import {site,lowerGrid,pi,signs,arc,between} from './site.js'
import {groundcover,flax} from './border.js'
import {flowers,flowerTrough,spray} from './horticulture.js'
import {slope,treeGrade} from './student-slope.js'
import {libraryLawn} from './quad-lawn.js'
import {coffeeTable} from './campus-shops.js'
const steel=0x39393b,cream=0xd5d5ce
const bedV=u=>-6.34+.0124*(u-329.74)
// Between VR 22 and the Gift Shop the walk bends gently to follow
// the wall. The wall itself and the lane below it are straight.
const walkV=u=>bedV(u)-2.502*Math.max(0,Math.min(1,(281.9-u)/34.8))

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
  // Same yellow cutout beside the other end of the avenue (22b).
  mark([q(249.799,-7.331,.463),q(249.799,-6.69,.463),q(249.799,-6.69,1.294),q(249.799,-7.331,1.294)])
  s.post(249.826,-7.022,.026,.044,.047,.691,0x838a63)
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
  slope(k)
  // Transition from the rill to a level deck over the excavated court.
  const grade=treeGrade
  const s=site(k,lowerGrid,grade)
  const {patch,post}=s
  const left=247.1,right=326.44
  const strip=(v,width,mat,h,tint)=>s.path([left,257.1,270.21,281.9,right].map(x=>[x,walkV(x)+v]),width,mat,h,false,tint)
  strip(0,3.557,'paving',.175,0xfff8eb)
  s.stripe([left,bedV(left)-.134],[right,bedV(right)-.134],8.018,'lawn',.142,0xa0b87d)
  for(const j of signs){
    strip(j*1.807,.187,'sand',.184)
    if(j===1)strip(3.03,2.221,'hedge',.161,0xd3d1b6)
    else s.stripe([269,bedV(269)-3.319],[right,bedV(right)-3.029],1.59,'hedge',.161,0xd3d1b6)
  }
  for(let j=0;j<13;j++){
    const u=323.21-j*5.969,v=walkV(u),r=k.random
    const t=j%3
    // The trees on this side of the gallery have widely spaced whorls.
    for(const i of signs){
      if(j>=10&&i<0)continue
      const x=u+(i===1?-.511:0),z=walkV(x)+i*(i<0?3.181:3.697)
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
    if(j%2===0&&j!==12){
      const x=u-2.693,v=walkV(x)+2.348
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
  k.passage('Shaw garden',s.q(244.38,-8.995,.196),s.q(247.14,-9.883,.186),s.q(281.9,bedV(281.9),.176),s.q(305,bedV(305),.176),
    s.q(322,bedV(322),.175),s.q(326.017,-6.37,.173),s.q(329.744,-6.337,.141))
  k.flush('Central Avenue · Terminalia walk, border and garden rail')
}

// Scalloped satin along the railing in the university tour. A pleat is
// two ribbons with unequal drop. Their highlights run along the folds.
function swag(s,a,b,spacing=1.36,extra=0){
  const {k}=s
  const n=Math.round(k.dist(a,b)/spacing),steps=10,dx=(b[0]-a[0])/n,dz=(b[1]-a[1])/n
  pickets(s,a,b,1.103+extra,0x928f85,.141)
  const u=dz/Math.hypot(dx,dz),v=-dx/Math.hypot(dx,dz)
  for(let j=0;j<n;j++){
    const p=(i,lo,hi,d)=>{
      const t=i/steps,h=4*t*(1-t)
      const r=.043*Math.sin(t*4*pi)+d*(1+h)
      return s.q(a[0]+(j+t)*dx+r*u,a[1]+(j+t)*dz+r*v,lo+extra-hi*h)
    }
    for(let i=0;i<steps;i++){
      const ribbon=(h,H,l,L,d,c,f)=>{
        const tone=i%4<2?f:c
        k.quad(p(i,l,L,d),p(i+1,l,L,d),p(i+1,h,H,d),p(i,h,H,d),tone)
      }
      for(const side of signs){
        ribbon(1.294,.044,1.018,.53,.086*side,0xbc914d,0xf5ce82)
        ribbon(1.292,.142,1.137,.418,.104*side,0x83244b,0xa43365)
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
export function courtEdges(k,s){
  swag(s,[341.53,-40.26],[341.53,-10.567])
  // In the frontal view five gold ties are visible. The stone sill
  // and hedge return continue past the last one.
  swag(s,[349.157,-10.3],[381.292,-10.3],1.145,.128)
  s.post(365.365,-10.284,32.647,.436,.027,.246,0xc6c2b4,0xe9e6d9)
  s.post(381.308,-10.868,.527,1.176,.053,.302,0xd3d1ca,0xf6f4eb)
  s.post(381.832,-12.233,.397,2.849,.038,.991,0x79694e)
  s.patch(381.824,-12.233,.644,2.854,'hedge',1.015,0xc3c778)
  for(let j=0;j<12;j++){
    const z=-10.902-j*.241
    spray(s,381.817,z,.628+(j%3)*.113,.681,.891,j%2?0x4d652b:0x607641,j*2.134,.28)
  }
  swag(s,[382.15,-40.62],[341.55,-40.62])
  // On the upper pavement there is a clear line through to the lawn.
  // The tables back up to the rails. Leave the upper stair landing free.
  for(let j=0;j<4;j++){
    const z=-36.72+j*7.42
    if(j>=2){
      coffeeTable(s,338.43,z,.533,true,.31,.149)
      coffeeTable(s,339.66,z+2.61,.391,false,1.308,.149)
    }
    if(j!==3){
      s.bench(388.17,z,pi/2)
      flowerTrough(s,389.74,z,2.271,.961,.076)
    }
  }
  for(const x of [349.928,352.066,354.214])flowerBox(s,x,-9.291)
  for(const z of [-38.06,-31.11,-24.14,-17.19,-10.391])flowerBox(s,340.648,z)
  libraryLawn(s)
  for(const x of [325.993,333.841,392.39,400.073])drain(s,x,-6.334,8.26)
  k.passage('Garden crossing',s.q(329.74,-6.331,.142),s.q(395.02,-6.076,.154))
}
