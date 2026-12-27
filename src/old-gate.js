// Original Longxiang Avenue entrance. The four stone pylons mark the older
// route to the Clock Tower. University tour 290, checked against 26–31.
import {site,lowerGrid,arc,signs,pi} from './site.js'
import {edge,volume,frame,milk,metal,concrete} from './envelope.js'
import {column,beam} from './spatial.js'
import {parkedBikes} from './bike-park.js'
import {hatch} from './streetscape.js'
import {flowerTrough} from './horticulture.js'

export function oldGate(k){
  const s=site(k)
  const g=site(k,[...s.p(14.07,138.12),lowerGrid[2]+.061])
  const p=site(k,[...g.p(0,0),g.angle],52.73)
  const silver=0xd9d4d3,coal=0x34323b
  g.patch(0,5.31,58,18.92,'granite',.136,0xf4eff5)
  g.patch(-.05,18.422,79.3,8.103,'asphalt',.149)
  g.patch(-.096,9.7,8.87,22.67,'asphalt',.172)
  g.fill([[-4.49,9.44],[-4.99,13.397],[-7.53,15.445],[7.49,15.445],[5.32,13.88],[4.28,10.23]],'asphalt',.178)
  hatch(g,.941,21.695,22.96,4.018,0xc4a465,-.047)
  g.patch(.13,27.673,10.33,13.913,'asphalt',.169)
  for(const j of signs){
    for(let i=0;i<2;i++){
      const x=j*(5.15+i*3.614),h=9.431
      p.post(x,0,.786,1.106,-.693,h,0xbcbab9,silver)
      for(const dir of signs){
        p.panel([x-.384,dir*.559],[x+.384,dir*.559],.124,h-.028,'porcelain',0xe2e0e5)
        p.post(x+.297*dir,0,.043,1.157,.123,h+.015,0xd8d7d7)
        p.post(x+.393*dir,-.092,.013,.027,.167,h,0x817f82)
        p.post(x,.481*dir,.829,.147,h-.076,h+.049,metal)
        const face=Array.from({length:16},(_,a)=>a*pi/8)
        for(const [r,d,tint] of [[.166,.569,0x4f5260],[.131,.576,0x9dabb8]]){
          k.disc(face.map(t=>p.q(x+dir*(d-.167),r*Math.cos(t),h-1.772+r*Math.sin(t))),tint)
        }
      }
      for(let l=0;l<7;l++)p.post(x,0,.795,1.127,.382+l*1.337,.397+l*1.337,0x8f8e94)
      p.post(x,.187,.317,2.969,h-2.39,h-1.602,0xc8c7cb,milk,0,true)
      p.post(x,.013,.856,1.169,.021,.148,0xb8b6b6)
    }
    // Tapered blocks immediately in front of each pair, then three short,
    // round stone bollards at the edge of the footway.
    for(let i=0;i<3;i++){
      const x=j*(5.129+i*1.796)
      beam(k,g.q(x,1.374,.093),g.q(x,1.374,.864),.451,.481,0xc9c5c7,.329,.356)
    }
    for(const z of [4.31,6.081,7.845]){
      column(g,j*4.938,z,.19,-.209,.591,0xaaa8aa,14)
      column(g,j*4.938,z,.195,.457,.485,0x858283,14)
      column(g,j*4.938,z,.194,.55,.617,0xc4c2c3,14,.166)
    }
    const bent=[[4.434,-2.416],...arc(8.791,9.674,4.357,4.712,pi,.5*pi,11),[39,14.386]]
    for(let i=1;i<bent.length;i++){
      const pt=([x,z])=>[j*x,z]
      g.kerb(pt(bent[i-1]),pt(bent[i]),.254,.046,.325,0xa8a3a0,0xd2c8c3)
    }
    g.fill([[4.542,-2.65],[4.542,9.63],...bent.slice(2).map(([x,z])=>[x+.084,z-.093]),[39,-2.65]].map(([u,v])=>[u*j,v]),'granite',.29,0xe4e1ec)
    g.patch(9.689*j,.841,10.393,4.398,'redPavers',.304,0xcabcc4)
    g.patch(7.19*j,.7,4.42,.32,'tactile',.326,0xfff5e8,pi/2)
    g.patch(16.413*j,6.62,18.672,.332,'granite',.305,0xb8b0b2)
    g.patch(7.211*j,4.791,.341,3.966,'granite',.306,0xb6b0ae)
    for(let i=0;i<4;i++)g.patch((6.8+i*.237)*j,10.413,.202,.691,'grill',.314,0x535866)
  }
  // Offset and slight skew measured independently of the pillar line.
  for(let j=-4;j<=4;j++){
    const x=-.333+j*.9534,z=7.412-j*.05487
    g.patch(x+.004,z+.068,.383,5.732,0xc0bcc1,.226,0xffffff,-.0575)
  }

  // Bilingual school name recessed in stone, west of the vehicle opening.
  const m=site(k,[...g.p(-20.559,-3.118),g.angle-.157],52.746)
  m.post(0,.061,16.165,1.125,-.973,3.481,0xb4a6a2,0xeeeae7)
  m.panel([-7.874,.648],[7.87,.648],.843,3.456,'quartz',0xf6f2f2)
  const name=edge(m,[-7.874,.649],[7.87,.649])
  name.sign(.437,15.213,1.421,3.218,'香港中文大學（深圳）','The Chinese University of Hong Kong, Shenzhen',
     {fg:'#35323a',font:'700',serif:true},.028)
  m.post(0,1.11,17.602,2.921,.137,.801,concrete)
  for(let j=-2;j<=2;j++)m.post(j*3.017,1.348,.269,1.424,.675,1.327,0xbeb6b4,milk)
  m.patch(0,1.188,17.436,2.723,'hedge',.817)
  for(let i=-3;i<=3;i++)flowerTrough(m,2.51*i,2.707,2.26,.681,.064)
  for(let i=0;i<8;i++){
    const x=-16.79-i*5.414
    g.tree(x,-9.192+i*.313,3.38+i%3*.548,.187+i*.074)
    if(i>2)g.tree(x+.426,2.331+i*.181,3.913,.224)
  }
  avenueLights(g)
  parkedBikes(g,[16.58,8.147],[16.14,17.8],12,.317,42,[4])
  parkedBikes(g,[18.881,7.757],[18.389,17.287],11,.296,13,[5,8])
  g.patch(17.88,16.512,6.739,4.411,'granite',.281,0xdcd6dc)
  k.flush('Parked scooters · Longxiang')
  // Booth, shade tent, digital screen and retractable barrier. The central
  // gap stays open in the playable map.
  const G=volume(p,5.919,-12.53,3.01,4.058,-.713,3.487,'basalt','roof')
  for(const e of G)e.curtain(1.242,3.265,1,1.011,{trim:frame,fins:.113,d:.042})
  p.post(5.919,-12.53,3.314,4.552,3.429,3.761,coal,metal,0,true)
  const x=6.841,z=-7.697
  for(const i of signs)for(const j of signs)p.post(x+i*1.945,z+1.79*j,.061,.07,.081,2.971,metal)
  const cloth=[[x-2.101,z-1.94],[x-2.101,z+1.94],[x+2.102,z+1.94],[x+2.102,z-1.94]]
  for(let i=0;i<4;i++){
    const a=cloth[i],b=cloth[(i+1)%4]
    k.triangle(p.q(...a,2.97),p.q(...b,2.97),p.q(x,z,3.965),milk)
    p.panel(a,b,2.727,2.976,0xe5e6e7)
  }
  p.post(6.844,-7.72,3.714,.81,-.28,1.073,0x56626f,concrete)
  for(const i of signs){
    p.post(i*3.712,-11.632,.572,.516,-.64,1.42,0xb19a5d,coal)
    const count=k.ride?2:17
    for(let j=0;j<count;j++){
      const a=(3.531-j*.2)*i
      p.post(a,-11.653,.073,.156,.323,1.26,metal)
      p.post(a,-11.652,.086,.175,.939,1.079,j%2?0xa54438:milk)
    }
    p.post(-5.628+i*.61,-4.736,.115,.151,-.239,2.247,frame)
  }
  p.post(-5.628,-4.704,1.999,.135,1.485,2.731,0x3e5267)
  p.sign([-6.491,-4.623],[-4.776,-4.623],1.62,2.61,'入校指引','VISITORS',{bg:'#566783',fg:'#f1f3ed'})
  k.flush('Old Gate · pillars and security checkpoint')
}

function avenueLights(g){
  const {k}=g
  for(const [x,z,h,j] of [[14.254,19.377,12.846,1],[-11.804,15.078,8.15,-1],[21.524,19.883,8.567,1],[-32.291,18.893,8.33,-1]]){
    column(g,x,z,.124,-.15,h,0x868c97,10,.063,true)
    column(g,x,z,.21,-.061,.431,0x939295,8,.167)
    const pt=(u,v,t)=>g.q(x+u,z+v,t)
    beam(k,pt(0,0,h-.641),pt(0,.601,h-.257),.125,.119,metal)
    beam(k,pt(0,.601,h-.257),pt(0,2.916,h-.121),.092,.098,metal)
    g.post(x,z+3.25,.283,.818,h-.221,h-.038,frame,metal,0,true)
    if(j===1){
      for(const side of signs){
        for(const y of [3.12,5.564])g.post(x,z+.313*side,.062,.652,y,y+.048,metal)
        g.panel([x,z+.077*side],[x,z+.594*side],3.164,5.567,0x64b9e4)
        for(let i=0;i<3;i++)for(let j=0;j<2;j++){
          const t=z+(.247+j*.146)*side,y=5.13-i*.167-j*.058
          g.panel([x-.012,t-.05],[x-.012,t+.05],y,y+.107,0xe0f1fe)
        }
      }
    }
  }
  // The rows on the pavement stop on either side of the vehicle entrance.
  for(const side of signs)for(let i=0;i<6;i++){
    const x=side*(19.729+i*7.313)
    const z=(side===1?10.987:7.97)+Math.cos(i*3.43)*.906
    g.tree(x,z,(i===0?3.781:4.118)+.441*Math.sin(i),.132+.041*(i%4))
    g.patch(x,z,1.964,1.928,'ash',.306)
    g.patch(x,z,1.514,1.467,'hedge',.314,0x768f47)
  }
  g.rail([-106,69.13],[102,55.304],.18,1.43,0xaaa8a7,4.07)
  for(let i=-10;i<=10;i++){
    const x=i*10.032,z=67.43-x*.066
    g.kerb([x-4.76,z+.313],[x+4.76,z-.313],.36,.01,2.337,0xcbc8ca)
    g.post(x-4.844,z+.317,.322,.623,-.154,2.484,metal)
  }
  k.flush('Longxiang · paving, traffic lamps and frontage')
}
