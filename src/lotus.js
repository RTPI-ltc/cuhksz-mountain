// Lotus pond and the pierced wall between the Student Centre and Library.
// The moon gate and square screen can be seen from both sides (VR 19–20).
import {arc,pi,signs} from './site.js'
import {beam} from './spatial.js'
import {sapling} from './horticulture.js'

export function pondWall(a){
  const {k,q,post}=a
  const z=-102.6,D=.37,top=3.42,cream=0xe3e0d8
  const lattice=[356.65,368.45]
  const x=383.04,r=1.237,h=1.166
  const piece=(l,u,b=-.63,t=top)=>post((l+u)/2,z,u-l,D*2,b,t,cream)
  piece(350.05,lattice[0])
  piece(lattice[1],x-r)
  piece(x+r,386.49)
  piece(lattice[0],lattice[1],-.57,.57)
  piece(lattice[0],lattice[1],2.49,top)
  post(368.27,z,36.65,.86,top,top+.091,0xdedbd4)
  // Recessed alternating blocks leave small openings through to the hillside.
  for(let i=0;i<=8;i++){
    const v=.576+i*.212
    post(362.55,z,11.81,.37,v,v+.146,0xd2cfc6,cream)
    for(let j=0;j<31;j++){
      const u=lattice[0]+(j+.52)*.381
      if((i+j)%2)post(u,z,.353,.61,v-.011,v+.21,0xb1b4aa,cream)
    }
  }
  // Build the wall around the hole. The ends of the lower arc determine
  // a straight threshold at the level of the paved walk.
  const point=(u,y,v)=>q(u,z+v,y)
  for(let j=0;j<36;j++){
    const t=j*pi/36,T=(j+1)*pi/36
    for(const up of signs){
      const A=x-r*Math.cos(t),B=x-r*Math.cos(T)
      const U=h+up*r*Math.sin(t),V=h+up*r*Math.sin(T),y=up<0?-.63:top
      for(const v of signs){
        const d=D*v
        k.quad(point(A,U,d),point(B,V,d),point(B,y,d),point(A,y,d),cream)
        const trim=(t,R)=>point(x-R*Math.cos(t),h+up*R*Math.sin(t),v*(D+.014))
        k.quad(trim(t,r),trim(T,r),trim(T,r+.058),trim(t,r+.058),0xf4f0e9)
      }
      k.quad(point(A,U,-D),point(A,U,D),point(B,V,D),point(B,V,-D),0xdddad1)
    }
  }
  a.patch(383.04,-102.88,2.32,2.91,'sand',.174)
  a.patch(383.04,-100.94,2.49,1.74,'sand',.187)
  a.patch(383.04,-104.29,1.96,.213,0xabaaa4,.198)
  a.patch(372.71,-105.32,51.02,4.52,'granite',.102)
  for(const u of [387.84,394.41]){
    a.post(u,-102.37,.77,.77,.13,.79,0x633c32)
    a.patch(u,-102.37,.79,.79,'pink',.806)
    a.tree(u,-102.37,1.62,.58,3,.64)
  }
  // Planting island enclosing the crescent along the eastern bank.
  a.fill(arc(386.12,-93.43,2.51,4.62),'granite',.193)
  for(const [u,v] of [[386.12,-93.48],[385.96,-89.45],[385.11,-76.3]]){
    a.post(u,v,1.33,1.33,.174,.22,0x625a4f)
    if(v<-80)a.tree(u,v,2.48,.406,3,.195)
    for(let j=0;j<3;j++){
      const t=j*2*pi/3
      beam(k,q(u+1.07*Math.cos(t),v+1.07*Math.sin(t),.172),q(u,v,2.01),.052,.053,0x55826b)
    }
  }
  // The three small trees and free standing benches beside the shutters
  // stand on a paved apron, clear of the water's edge and the gallery.
  for(const [i,[u,v,size]] of [[382.09,-60.347,.827],[382.239,-65.318,1.132],[383.113,-69.23,.936]].entries()){
    a.patch(u,v,1.635,1.662,0x7c6550,.192)
    for(const d of [-1,1])a.patch(u+.809*d,v,.104,1.698,0x8a8881,.218)
    sapling(a,u,v,size,.222,.447+i*1.819)
    for(let j=0;j<3;j++){
      const t=j*pi*2/3+.317
      beam(k,q(u+.883*Math.cos(t),v+.882*Math.sin(t),.213),q(u+.046,v-.05,2.462),.046,.051,0x3b7967)
    }
  }
  for(const [x,z] of [[383.226,-58.402],[384.517,-66.218],[384.611,-71.823]])a.bench(x,z,pi*.467)
  k.flush('Lotus pond · moon gate, screen and planted island')
}

function waterlily(c){
  const gradient=c.createRadialGradient(71,68,4,71,68,72)
  gradient.addColorStop(0,'#849a74');gradient.addColorStop(.59,'#93a16e');gradient.addColorStop(1,'#55714c')
  c.beginPath();c.moveTo(58,67)
  for(let i=0;i<70;i++){
    const t=i*.085,r=55.45+1.51*Math.sin(i*4.31)+3.21*Math.cos(i*.39)
    c.lineTo(64+Math.cos(t)*r,64+Math.sin(t)*r)
  }
  c.closePath();c.fillStyle=gradient;c.fill()
  c.strokeStyle='#c1c3a3';c.lineWidth=1.12;c.stroke()
  for(let j=0;j<21;j++){
    const t=j*.28,r=51
    c.beginPath();c.moveTo(61,64)
    c.quadraticCurveTo(64+25*Math.cos(t+.17),64+25*Math.sin(t+.17),64+Math.cos(t)*r,64+Math.sin(t)*r)
    c.strokeStyle=j%2?'#465f4257':'#c0c68087';c.lineWidth=1;c.stroke()
  }
}

export function waterlilies(s,seed,pond,rim){
  const {k,q}=s
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  k.art.illustration('Water lilies',128,128,waterlily)
  const shades=[0x92b385,0xa4bba1,0x82979e,0x89af82,0xc4c6aa,0x7b917d]
  function bloom(x,z,y,r){
    const height=y+.12+.31*rng()
    k.quad(q(x-.016,z,y),q(x+.016,z,y),q(x+.022,z+.028,height),q(x-.016,z+.028,height),0x5e673e)
    for(let j=0;j<14;j++){
      const t=j*2.39,scale=j<8?1:.57
      const p=(d,w,h)=>q(x+Math.cos(t)*r*d*scale+Math.sin(t)*w,z+.021+Math.sin(t)*r*d*scale-Math.cos(t)*w,height+r*h)
      const A=p(.06,0,0),B=p(.61,.046,.292),C=p(1,0,j<8?.47:1.03),D=p(.61,-.046,.292)
      k.triangle(A,B,D,j<8?0x9d3363:0xf2afd0)
      k.triangle(C,D,B,j<8?0xe15a98:0xf2abb3)
    }
    s.fill(arc(x,z+.021,.059,.059,0,pi*2,7),0xe3be49,height+.064)
  }
  // Rooted colonies spread outwards, with narrow channels between them.
  // Reject whole discs at the edge rather than clipping them on the paving.
  const inside=(x,z,r)=>{
    let wet=false
    for(let i=0;i<pond.length;i++){
      const [a,b]=pond[i],[u,v]=pond[(i+1)%pond.length]
      if((z>b)!==(z>v)&&x<(u-a)*(z-b)/(v-b)+a)wet=!wet
      const dx=u-a,dz=v-b,t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
      if((x-a-dx*t)**2+(z-b-dz*t)**2<(r+rim*.52)**2)return false
    }
    return wet
  }
  const uv=[[0,0],[1,0],[1,1],[0,1]]
  function leaf(x,z,r){
    if(!inside(x,z,r))return false
    const h=.118+rng()*.026,angle=rng()*pi*2
    const t=.913+.134*rng(),slope=.004+.009*rng()
    const P=(i,j)=>q(...k.point(x,z,i*r,j*r*t,angle),h+slope*i)
    k.art.put('Water lilies',[P(-1,1),P(1,1),P(1,-1),P(-1,-1)],uv,shades[Math.floor(rng()*6)],undefined,false)
    return true
  }
  for(let j=0;j<166;j++){
    const u=352.87+rng()*30.368,v=-57.18-rng()*43.821
    if((u-373.446)**2/22+(v+68)**2/14<1)continue
    const R=1.261+rng()*2.027
    const count=Math.round(R*R*7.7)
    for(let i=0;i<count;i++){
      const a=i*2.397+j*.73,Ri=Math.sqrt((i+.24*rng())/count)*R
      const x=u+Ri*Math.cos(a)+rng()*.14,z=v+Ri*Math.sin(a)+rng()*.141
      if(leaf(x,z,.144+rng()*.221)&&i===2&&rng()<.388)bloom(x,z,.127,.075+.088*rng())
    }
  }
  // Smaller pads just beyond the lip, with several raised pink blooms.
  for(const [x,z,r] of [[369.762,-57.75,.121],[370.153,-57.61,.112],[369.92,-57.92,.086],
    [371.587,-59.554,.082],[370.97,-61.119,.092],[366.116,-59.131,.083],[372.887,-60.618,.094]]){
    for(let i=0;i<46;i++){
      const a=i*2.396,rad=.123*Math.sqrt(i)
      leaf(x+rad*Math.cos(a),z+rad*Math.sin(a),.103+.108*rng())
    }
    bloom(x,z,.132,r)
  }
  k.flush('Lotus pond · lilies, open flowers and buds',false)
}
