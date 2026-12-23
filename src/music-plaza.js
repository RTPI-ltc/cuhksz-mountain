import {parkedBikes} from './bike-park.js'
import {site,arc,pi,signs,between,smooth} from './site.js'
import {edge,volume,frame,milk,concrete} from './envelope.js'
import {column} from './spatial.js'
import {origin,crossing,asphalt} from './streetscape.js'
import {musicLevel} from './music-halls.js'
import {courtFrame} from './music-canopy.js'
import {waterCourt} from './music-water.js'

const red=0x985547,trim=0xf1efe3,oak=0x926346
export const musicRoad=[[-103,594],[-199,658],[-215,663],[-228,654],[-289,549],[-300,529],[-310,528],[-324,531],
  [-357,548],[-382,547],[-410,539],[-420,528],[-422,468],[-419,454],[-405,406],[-400,397],[-391,389],
  [-380,389.8],[-354.32,382.684],[-336.582,374.268],[-317.679,361.662],[-301.169,347.707],[-291.248,343.416],[-277.154,345.143],[-251.631,352.849],[-240.337,358.884],[-226.183,373.649],[-192,423]]
function monument(s,x,z,a,reverse=false){
  const f=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const h=u=>3.91-.272*Math.sin(.48*u)-.217*Math.sin(1.37+.72*u)
  const base=u=>.91+.296*Math.cos(.54*u)
  const w=15.26
  for(let i=0;i<30;i++){
    const A=w*(i/30-.5),B=A+w/30
    for(const t of signs){
      const d=.34*t
      const Q=(u,y)=>f.q(u,d,y)
      s.k.quad(Q(A,.06),Q(B,.06),Q(B,base(B)),Q(A,base(A)),red)
      s.k.quad(Q(A,base(A)),Q(B,base(B)),Q(B,h(B)),Q(A,h(A)),trim)
    }
    s.k.quad(f.q(A,-.34,h(A)),f.q(B,-.34,h(B)),f.q(B,.34,h(B)),f.q(A,.34,h(A)),milk)
  }
  for(const i of signs){
    const u=w*.5*i
    f.panel([u,-.34],[u,.34],.007,h(u),trim)
    f.sign([-6.66*i,.377*i],[4.47*i,.377*i],1.36,3.52,'School of Music','The Chinese University of Hong Kong, Shenzhen',
      {fg:'#20283a',serif:true,font:'800'})
    const Q=(u,y)=>f.q(u*i,.391*i,y)
    s.k.quad(Q(5.54,1.89),Q(6.75,1.89),Q(6.75,3.26),Q(5.54,3.26),0xba985a)
    s.k.triangle(Q(5.54,1.89),Q(6.75,1.89),Q(6.155,1.622),0x724066)
    f.sign([5.57*i,.41*i],[6.73*i,.41*i],1.96,3.19,'中大','深圳',{fg:'#f4e6bb',serif:true})
  }
  f.post(.32,0,w+2.05,1.98,-.46,.571,0x777475,0x889c4f)
  for(const v of signs){
    f.post(.32,.626*v,w+1.91,.516,.537,.882,forest)
    f.patch(.32,.626*v,w+1.92,.512,'bouquet',.891,0xd69886)
  }
}
const forest=0x456339
function grassSprays(f,x,z,w,h){
  const k=f.k
  // Paired planes for the open plumes on top of the clipped, dark border.
  for(let i=0;i<13;i++){
    const t=i*2.378,r=w*Math.sqrt((i+.5)/13),a=x+Math.cos(t)*r,b=z+Math.sin(t)*r
    const e=Math.cos(1.43*t),d=Math.sin(1.43*t)
    k.triangle(f.q(a-.074*d,b+.074*e,.73),f.q(a+.074*d,b-.074*e,.73),
      f.q(a+.277*e,b+.277*d,h+.143*Math.sin(t*1.27)),i%2?0x977460:0x7c6855)
  }
}
function south(k){
  const s=site(k,courtFrame,musicLevel)
  const belt=[[-40,95],[-15,42],[-8,-32],[22,-32],[47,44],[49,88],[41,94]]
  s.fill(belt,'piano',.142)
  s.patch(4.29,57.2,58.45,72.83,'piano',.154)
  s.patch(49.46,68.71,20.59,39.41,'piano',.168)
  // Drainage slots and strips of darker granite cross the rectangular tiles.
  for(const u of [-22,-10,2,14,26,38])s.patch(u,70.56,.164,43.32,0x737276,.183)
  for(const v of [31.22,48.92,83.5,92.32])s.patch(7.68,v,v===31.22?36:55,.217,'slate',.185)
  for(let i=0;i<22;i++){
    const u=i*2.61-20.77
    for(let j=0;j<11;j++)if((i*5+j*13)%7===0)s.patch(u,49.92+j*3.82,2.03,1.28,0x868788,.171)
  }
  s.fill(smooth([[-17.5,51],[-18.71,62],[-20.63,73.36],[-24.74,68.19],[-19.41,54]],4),'ash',.181)
  for(const [x,z,r] of [[-.42,66.16,1],[-1.78,24.2,.47]]){
    const p=[[-5.41,-8.82],[-6.06,-5.02],[-5.94,2.62],[-4.83,5.51],[-2.41,6.99],[5.41,9.26],
      [5.86,6.39],[5.63,-1.44],[3.94,-4.51]].map(([a,b])=>[x+r*a,z+r*b])
    const P=smooth(p,4)
    s.base(P,.128,.52,0xd3d1cb,0xf6f5eb)
    s.fill(P,'lawn',.54)
    const inset=P.map(q=>between([x,z],q,.918))
    s.base(inset,.53,.841,0x4e792f)
    s.fill(inset,'hedge',.856,0xc7d17e)
    const floral=P.map(q=>between([x,z],q,.613))
    s.base(floral,.84,.917,0x745343)
    s.fill(floral,'hedge',.926,0xd27968)
    for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++){
      const u=x+r*(.94*j+.332*i),v=z+r*1.03*i
      grassSprays(s,u,v,.55*r,1.43+Math.cos(j)*.135)
    }
  }
  // In-ground luminaires under the canopy and two low planters.
  for(const i of [-1,1]){
    for(let j=0;j<8;j++)s.base(arc(i*(5.76+.87*j),-.49+j*6,.25,.25,0,2*pi,10),.141,.192,0x555554,0xfff6e4)
    s.bench(i*13.14,70.44,pi*i/2,false)
    s.bench(i*13.14,73.26,pi*i/2,false)
  }
  const bed=site(k,[...s.p(47.37,79.79),s.angle+.207],musicLevel)
  const b=smooth([[-17.74,1.88],[-14,-8],[2,-11.16],[14.33,-2.66],[15,2.42],[1.65,4.19],[-14.12,3.72]],3)
  bed.base(b,-.95,.362,concrete,trim)
  bed.fill(b,'lawn',.39)
  monument(bed,-2.81,1.75,.014)
  for(const j of [-10.8,7.31,13.04])bed.tree(j,-4.05,3.75,.421)
  // The rectangular red notice cabinet stands to the left of the wall.
  bed.post(-12.49,1.65,2.48,.391,.325,3.25,red)
  bed.panel([-13.31,1.89],[-11.68,1.89],.94,2.99,milk)
  for(let i=0;i<5;i++)bed.panel([-13.21,1.919],[-11.81+(i%2)*.31,1.919],2.42-.25*i,2.48-.25*i,0x948780)
  for(let i=0;i<5;i++)s.tree(59.07-i*1.88,69.35-i*5.86,3.04,.25+.119*i)
  for(let i=0;i<11;i++){
    const u=-92.17+i*5.89
    s.tree(u,91.47,2.94,.42,3)
    if(i%3===0)s.light(u,89.45,5.1)
  }
  s.patch(-52.61,89.56,83.06,7.67,'granite',.147)
  k.flush('South gate · stone wave, planters and patterned music plaza')
}

function north(k){
  const g=site(k,origin),s=site(k,origin,musicLevel)
  const area=smooth([[-187.56,441.65],[-170.35,444.58],[-150.16,451.49],[-142.27,454.8],
    [-141.53,459.79],[-149.86,472.16],[-143.7,481.68],[-145.5,490.5],[-140.1,496.44],
    [-120.13,504.68],[-104.5,518.61],[-114.84,519.65],[-155.37,503.41],[-179.62,503.35],
    [-202.59,493.09],[-197.21,474.64]],4)
  s.fill(area,'piazza',.189)
  s.fill([[-203.4,446.2],[-192.41,437.33],[-184.5,442.11],[-185.22,449.82],[-191.11,473.92],
    [-180.37,493.27],[-204.61,495.73]],'piazza',.193)
  s.patch(-209.13,495,36.64,15.82,'piano',.149)
  g.path([[-189.73,437.62],[-169.72,443.59],[-148.19,450.7],[-142.91,454.09],[-140.46,459.9]],2.47,'sand',.204)
  g.path([[-213.43,474.35],[-182.93,487.64],[-150.44,499.85],[-109.41,517.31]],9.8,'piazza',.201)
  g.path([[-144.24,501.38],[-119.41,512.17],[-112.72,519.61],[-109.08,535.87],[-101.92,565.37],[-103.13,582.47]],6.33,'piano',.226)
  for(const [a,b,r] of [[-137.223,476.725,3.128],[-137.35,487.71,3.17],[-145,447.27,2.67],
    [-154.8,444.5,3.26],[-164.53,441.41,2.46],[-173.31,439.63,2.61],[-191.35,498.6,2.46]])g.tree(a,b,r,.478)
  waterCourt(s)
}

export function musicPlaza(k){
  k.art.area('Music plazas')
  south(k)
  north(k)
  arrival(k)
}

function arrival(k){
  const g=site(k,origin),s=site(k,origin,musicLevel)
  const x=-184.7,z=427.81
  const r=site(k,[x,z,0],musicLevel)
  g.path(smooth(musicRoad,4,false),9.18,'sand',.141)
  asphalt(g,smooth(musicRoad,3,false),7.06,.184,'dash',false)
  const drive=smooth([[-177,430],[-161,430.43],[-143.9,434.82],[-133.57,441.09],[-128.59,449.42],
    [-124.63,478.76],[-121.24,495.55],[-117.62,503.5],[-106.13,512.72],[-98.71,524.48],[-91.36,548.51],
    [-84.07,571.32],[-85.18,578.31],[-93.31,588.35],[-103,594]],3,false)
  asphalt(g,drive,7.2,.217,'edge',false)
  g.path([[-180.77,395.56],[-179.6,404.67],[-183,420.38]],12.24,'asphalt',.222)
  asphalt(g,[[-86.59,577.63],[-76.42,580.76],[-66.83,583.26],[-58.13,591.28],[-51.71,605.35]],7.41,.203,'dash',false)
  g.path(arc(x,z,8.13,8.13,0,2*pi,40),10.24,'asphalt',.238,true)
  g.path(arc(x,z,4.01,4.01,0,2*pi,40),.133,0xdbb462,.268,true)
  for(let i=0;i<9;i++)r.path(arc(0,0,7.8,7.8,i*pi*2/9,(i+.54)*pi*2/9,5),.129,0xefbb44,.282)
  r.base(arc(0,0,3.51,3.51),-.58,.477,0xcac6b9)
  r.base(arc(0,0,3.23,3.23),.446,.89,forest)
  r.fill(arc(0,0,3.23,3.23),'hedge',.911)
  r.tree(.12,.45,2.65,.618,3)
  for(const [u,v,a] of [[-181.5,414.19,1.78],[-193.32,414.31,.886],[-170.56,430.14,.072],[-119.15,502.84,1.086],[-85.14,572.65,1.34]])crossing(g,u,v,7.11,2.442,a)
  // Short red, rounded guard houses are set off the asphalt apron.
  const outer=[[-336.3,355.9],[-316.9,338.4],[-308.6,331.2],[-301.5,326.1],[-292.3,323.3],
    [-282.6,323.3],[-241.8,335.5],[-234.1,340.1],[-225.4,346.4],[-217.9,356],[-198.1,382.1],
    [-190.2,389.8],[-181.7,395.8],[-177.5,397.3],[-172,399.3],[-159.6,399.9],[-97.8,398.4],
    [-82.4,397.6],[-68.2,395.2],[-55.1,390.5],[-21,375]]
  g.path(outer,16.86,'sand',.109)
  asphalt(g,outer,9.78,.216,'edge')
  g.patch(-180.76,400,15.17,10.57,'asphalt',.235,0xffffff,.261)
  g.patch(-179.68,405.41,18.86,7.63,'asphalt',.242,0xffffff,.268)
  const gate=site(k,[-179.68,406.73,-2.877],musicLevel)
  gate.patch(0,1.23,18.62,9.35,'asphalt',.247)
  for(const j of signs){
    const x=j*13.04
    gate.patch(x,-1.87,10.41,7.22,'granite',.274)
    const walls=volume(gate,x,-.41,6.08,3.08,-.341,3.36,0xc57966,0xbe6754)
    for(const e of walls){
      e.curtain(1.06,3.03,1,1.029,{left:.16,right:e.w-.16,trim:0x514341,band:.087,
        openings:e===walls[1]?[e.doorCut(4.97,1.87,2.52,.266)]:[]})
      e.bar(0,e.w,.335,.84,milk,.187)
    }
    walls[1].door(4.97,1.87,2.52,.266,2,.283,false)
    walls[1].l.patch(4.97,.919,2.706,1.816,'granite',.265)
    gate.base(arc(x,0,5.026,2.87,0,2*pi,28),3.39,3.707,0xb46550)
    gate.base(arc(x,0,4.947,2.78,0,2*pi,28),3.18,3.411,0xb26f5d)
    gate.post(j*1.44,0,1.68,5.16,.03,.47,0xc9c7c3)
    gate.post(j*1.89,-.38*j,.56,.49,.472,1.497,0xe39c47)
    gate.post(j*1.99,-.38*j,.12,.12,1.351,4.147,trim)
    for(let i=1;i<5;i++)gate.post(j*1.99,-.38*j,.129,.139,1.421+.542*i,1.636+.542*i,0xc04642)
    gate.post(2.39*j,1.25*j,.12,.168,.28,2.38,frame)
    gate.post(2.39*j,1.25*j,.421,.364,2.02,2.42,frame)
    for(let i=0;i<3;i++)column(gate,j*(7.21+.802*i),1.65,.133,.19,.992,milk,9)
    gate.planter(x+4.54*j,-4.51,11.3,2.32,.483)
  }
  const verge=site(k,[-179.68,406.73,-2.877])
  const foot=[[10.114,1.1],[18.12,-1.72],[21.47,.191],[25.498,2.221],[35.974,8.93],
    [33.161,16.18],[20.154,8.813],[16.029,6.657],[10.139,5.94]]
  verge.fill(foot,'granite',.309)
  verge.path([[18.769,3.534],[22.858,5.627],[26.196,7.439],[33.376,11.732]],2.757,'ash',.334,false,0x8c8586)
  verge.kerb([18.367,1.604],[24.51,4.795],.192,.16,.449,concrete)
  verge.kerb([24.51,4.795],[34.62,10.813],.192,.16,.449,concrete)
  for(let j=0;j<5;j++)column(verge,17.853+j*.938,5.738+j*.476,.139,.256,.89,milk,9,.107)
  parkedBikes(verge,[19.208,3.779],[26.01,7.301],9,.335,4,[2,5])
  parkedBikes(verge,[27.518,8.22],[32.822,11.45],8,.335,25,[1,3,7])
  for(const j of [0,1,2,3]){
    const x=23.56+j*3.806,z=2.664+j*2.272
    verge.tree(x,z,2.768,.544)
    verge.patch(x,z,2.313,1.821,'hedge',.321,0xf3dfc3,.527)
  }
  gate.post(19.63,-.93,1.842,.95,-.14,8.86,0xae6345)
  const F=edge(gate,[18.71,-.44],[20.53,-.44])
  k.quad(gate.q(18.721,-.374,2.153),gate.q(20.501,-.374,3.31),
    gate.q(20.501,-.374,8.748),gate.q(18.721,-.374,8.748),0xf4eee2)
  F.sign(.453,1.53,3.35,8.44,'音乐学院','',{vertical:true,fg:'#27304e',serif:true},.121)
  for(let i=0;i<4;i++)gate.planter(18.758+i*1.136,.19+i*.453,1.18,1.22,.463,.393)
  gate.post(12.017,3.14,.083,.083,.21,2.51,0x543e38)
  for(let i=0;i<8;i++){
    const p=j=>gate.q(12.017+1.84*Math.cos(j*pi/4),3.14+1.84*Math.sin(j*pi/4),2.19)
    k.triangle(p(i),p(i+1),gate.q(12.017,3.14,2.691),i%2?0x9e2431:0xd44749)
  }
  gate.post(12.017,3.23,1.96,.84,.81,.891,frame)
  for(const j of signs)gate.post(12.017+j*.846,3.11,.062,.65,.26,.87,frame)
  monument(s,-151.23,411.93,pi)
  g.patch(-145.5,406.65,40.57,4.41,'redPavers',.182)
  for(let j=0;j<6;j++){
    const x=-155.8+j*13.9
    if(Math.min(Math.abs(x+108),Math.abs(x+36))>9.5)g.tree(x,407.13,2.87,.553)
    g.light(x+4.52,404.71,6.47)
  }
  for(let j=3;j<6;j++)g.tree(-197.4-4.72*j,395.14-6.11*j,3.46,.7)
  k.flush('School of Music · entry gates and turning island')
}
