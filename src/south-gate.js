// South entrance. The two guard huts, centre gate, stone monument and
// island are separate objects. VR 13 views the monument from the inside
// lane, with Teaching B to the west and Teaching A to the east.
import {site,lowerGrid,arc,pi,signs,rectCorners,smooth} from './site.js'
import {volume,milk,metal,frame} from './envelope.js'
import {hatch,crossing} from './streetscape.js'
import {column} from './spatial.js'

const white=0xf0f0ea,bronze=0x57493f

function island(s){
  const {k}=s
  const round=(u,v,w,d,r)=>{
    const x=w/2-r,z=d/2-r
    return [[x,z],[-x,z],[-x,-z],[x,-z]].flatMap(([a,b],i)=>
      arc(u+a,v+b,r,r,i*pi/2,(i+1)*pi/2,6))
  }
  const border=round(0,0,22.7,12.72,1.79)
  s.base(border,-.61,.324,0x909396)
  s.fill(border,'granite',.336)
  s.path(round(0,0,22.56,12.64,1.79),.17,0xdeddd6,.346,true)
  const bed=(w,d,z,h,color,base=0x4b6c30)=>{
    const P=round(0,z,w,d,.66)
    s.base(round(0,z,w-.042,d-.042,.64),.33,h,base)
    for(let j=0;j<P.length;j++)s.panel(P[j],P[(j+1)%P.length],.359,h,'hedge',color)
    s.fill(P,'hedge',h+.014,color)
  }
  bed(20.46,10.37,.09,.687,0xc3c8aa)
  bed(18.87,8.98,.05,.879,0xfff765)
  // The sign slopes slightly back from the top of its limestone plinth.
  const P=rectCorners(0,0,14.57,1.74),Q=rectCorners(0,0,14.22,1.08)
  for(const i of signs){
    s.post(i*7.35,0,.42,1.84,.44,1.98,0xcdc8b6)
    s.post(i*7.73,0,.41,1.99,.49,1.52,0xc9c8b6)
  }
  s.post(0,0,15.01,2.18,.62,1.18,0xb8b7ad,0xd9d5c8)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    k.art.put('porcelain',[s.q(...P[i],1.12),s.q(...P[j],1.12),s.q(...Q[j],2.91),s.q(...Q[i],2.91)],
      [[0,0],[k.dist(P[i],P[j])/6,0],[k.dist(P[i],P[j])/6,.294],[0,.294]],0xf3ebdd)
  }
  s.fill(Q,'porcelain',2.914)
  const lettering=(side,title)=>{
    for(const [rise,bump,fg] of [[-.048,.035,'#513d2a'],[.003,.085,'#956133'],[.032,.112,'#b78d4c']]){
      const p=(x,y)=>s.q(side*x,side*(.882-(y-1.12)*.18+bump),y+rise)
      k.art.sign([p(-6.57,1.52),p(6.57,1.52),p(6.57,2.437),p(-6.57,2.437)],title,'',{fg,font:'700',serif:true})
    }
  }
  lettering(1,'The Chinese University of Hong Kong, Shenzhen')
  lettering(-1,'香港中文大學（深圳）')
  for(const i of signs)for(let j=0;j<7;j++){
    s.post(1.87*(j-3),1.52*i,.44,.36,.84,.951,0x656360,0xd5cbbc)
  }
  k.flush('South entrance · sloped bilingual lettering and clipped hedges')
}

function access(s){
  const {k}=s
  s.patch(0,16.61,9.1,6.11,'granite',.303)
  s.patch(0,13.34,9.47,1.24,'key',.308)
  s.patch(0,19.43,11.48,1.48,'key',.336)
  const cap=0x564b43
  for(const side of signs){
    const u=3.61*side
    const kiosk=volume(s,u,16.19,1.91,2.46,.265,3.03,bronze,bronze)
    for(const e of kiosk){
      e.panel(.083,e.w-.082,.346,1.25,'louver',.037,0xb59a86)
      e.curtain(1.308,2.796,1,.812,{left:.116,right:e.w-.116,light:0,trim:cap,band:.116})
      e.bar(0,e.w,2.84,3.05,0x9d9290,.227)
      for(const h of [3.074,3.239,3.404])e.bar(-.086,e.w+.086,h,h+.129,bronze,.123)
    }
    s.post(u,16.2,2.09,2.63,3.05,3.54,bronze)
    s.post(u,16.2,2.25,2.86,3.514,3.61,cap,metal)
    s.post(side*4.96,15.1,.43,.38,.206,1.354,frame)
    s.post(side*4.96,15.1,.417,.39,.212,.399,0xe8b444)
    s.post(side*4.96,15.1,.56,.507,1.324,1.481,0x292d30)
    // Outer barrier with hanging bars and yellow reflectors.
    for(let j=0;j<9;j++){
      const x=side*(5.42+j*.633)
      s.post(x,15.29,.056,.056,.361,1.53,metal)
      s.post(x,15.29,.069,.068,.7,1.14,j%2?white:0xe6bf52)
    }
    for(const y of [1.23,1.446])s.post(side*7.82,15.3,5.88,.085,y,y+.104,0xd5d4c6)
    s.post(side*5.71,16.53,.344,.461,.212,1.13,frame)
    s.post(side*5.71,16.53,.095,.095,.994,1.82,metal)
    s.post(side*5.71,16.49,.294,.323,1.724,1.91,0xc4c1bb)
  }
  for(let i=-14;i<=14;i++)s.post(i*.189,16.12,i%7?.044:.096,.073,.305,1.68,0x4a443e)
  for(const y of [.48,1.48])s.post(0,16.11,5.44,.114,y,y+.091,bronze)
  s.planter(0,18.28,8.83,1.04,.48,0,false)
  s.patch(0,18.28,8.68,.892,'pink',.562)
  const gap=5.45
  for(const i of signs){
    const x=14.51*i
    const house=volume(s,x,15.07,5.67,3.93,.161,3.34,'porcelain','roof')
    for(const j of [0,2,3]){
      const e=house[j]
      e.curtain(1.224,3.11,1,1.08,{left:.34,right:e.w-.34,trim:0x7b8687,light:0,band:.128})
      e.bar(.28,e.w-.28,1.112,1.23,metal,.29)
    }
    s.post(x,15.07,6.29,4.47,3.31,3.63,0xe3e2da,metal,0,true)
    s.post(x-.33,15.07,1.57,.72,3.66,3.99,milk)
    for(let j=0;j<8;j++)s.post(x-2.54+j*.73,12.41,.04,.047,.226,1.23,white)
    for(const y of [.39,1.204])s.post(x,12.41,5.26,.063,y,y+.061,white)
    for(let j=0;j<3;j++){
      const a=x+i*(4.02+j*.74)
      s.post(a,12.61,.155,.133,.141,1.11,frame)
      s.post(a,12.61,.163,.149,.773,.94,0xf4dd71)
    }
    s.patch(i*7.82,16.53,gap,6.98,'asphalt',.24,0xe4e5e7)
    crossing(s,i*7.82,19.16,5.1,2.14,pi/2,7)
    // Walking gates use a small pitched canopy beside the security office.
    const t=site(k,[...s.p(i*12.99,19.31),s.angle],s.y(0,0))
    for(const d of signs)for(const u of signs)column(t,d*1.74,u*1.48,.043,.189,2.686,metal,8)
    for(let j=0;j<4;j++){
      const P=rectCorners(0,0,3.78,3.28)
      const a=P[j],b=P[(j+1)%4]
      k.triangle(t.q(...a,2.82),t.q(...b,2.82),t.q(0,0,3.84),j%2?0xd1d9cf:0x99b1ad)
      t.panel(a,b,2.58,2.82,0xe5e5e0)
    }
  }
  k.flush('South entrance · pedestrian canopies, booths and sliding gate')
}

function approach(g,s){
  const {k}=s
  const curve=smooth([[-15.71,-5.26],[-14.3,-8.07],[-11.41,-9.49],[.45,-9.39],
    [12.27,-9.14],[15.01,-7.31],[15.41,-4.13],[15.58,3.51],[14.13,7.29],
    [11.12,9.23],[.17,9.45],[-11.42,9.33],[-14.71,7.49],[-15.93,3.88]],5)
  g.patch(0,.13,39.61,27.73,'granite',.177)
  g.patch(0,16.69,34.56,11.33,'granite',.19)
  g.path(curve,7.06,'asphalt',.218,true,0xd4d3d6)
  g.path([[-23.74,-.34],[-14.52,-.27]],6.98,'asphalt',.205)
  g.path([[14,0],[24.32,.17]],6.98,'asphalt',.206)
  g.path(curve.map(([x,z])=>[x*1.224,z*1.292]),.131,white,.276,true)
  g.stripe([-15.64,11.61],[15.11,11.61],3.33,'asphalt',.213)
  for(const i of signs){
    const u=i*15.59
    crossing(s,u,0,5.73,2.9,pi/2)
    for(let j=-3;j<=3;j++)s.patch(i*3.95+j*.54,-9.57,.276,5.68,white,.282)
    // Trees framing the walk sit beyond the vehicular turning radius.
    for(let j=0;j<7;j++){
      const x=i*(21.13+j*6.32)
      g.tree(x,9.48+j*.236,3.61+(j%3)*.45,.231+.072*j)
      if(j%2===0)g.light(x+.71*i,8.17+j*.236,5.39)
    }
    for(let j=0;j<3;j++)s.post(i*(10.21+j*1.45),-14.55,.527,.526,.095,1.03,0x59534b)
    g.stripe([i*11.83,10.57],[i*11.38,20.78],.124,white,.273)
    // Lanes are marked for the internal one-way circuit.
    const p=(a,b)=>[i*8.16+i*a,9.49*i+b]
    s.patch(...p(0,0),3.42,.151,white,.297)
    for(const t of signs)s.stripe(p(1.81,0),p(.9,.34*t),.165,white,.304)
  }
  g.patch(0,22.72,26.54,5.69,'asphalt',.205)
  hatch(g,0,22.88,26.17,4.96,0xe9b743)
  g.patch(0,23.03,47.17,7.41,'granite',.169)
  g.stripe([-.4,25.14],[-.86,43.41],6.45,'asphalt',.197)
  for(const i of signs){
    g.stripe([i*3.87,25.17],[i*3.87-.45,43.43],1.53,'granite',.186)
    g.stripe([i*3.1,25.14],[i*3.1-.42,43.41],.119,white,.227)
    g.patch(i*19,28.02,27.48,3.72,'hedge',.214)
    for(let j=0;j<6;j++)g.tree(i*(10.36+5.82*j),27.14+.29*j,2.46+j%2,.392)
  }
  k.flush('South entrance · loop, yellow hatch and pedestrian crossings',false)
}

export function southGate(k){
  k.art.area('South Gate')
  const loc=site(k),o=[...loc.p(593.77,129.14),loc.angle+.0158]
  const g=site(k,o),s=site(k,o,57.75)
  approach(g,s)
  island(s)
  access(s)
}
