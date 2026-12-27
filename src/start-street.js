// The flag court and bell garden share a gently splayed pair of drives.
// The direction of each one comes from the stripes on the aerial (VR 2).
import {site,signs,pi,lowerGrid,between} from './site.js'
import {column,beam} from './spatial.js'
import {flowers} from './horticulture.js'
const steel=0x545766,chalk=0xf0ece6,granite=0xb4afaa,brass=0xdfbd7a
const south=x=>18.762+.0127*x,north=x=>-12.852+.0341*x
export const stopLine=x=>north(x)-5.61

// Fabric garlands in the old gate, clock garden and flag-court photograph.
// Gravity acts between the pegs. The binding and two layers hang a little
// farther from the wall, sharing the same anchor with the supporting cord.
export function festoon(s,A,B,count,h,H=h,drop=.412){
  const {k}=s
  for(let i=0;i<=count;i++){
    const base=between(A,B,i/count),height=h+(H-h)*i/count
    s.post(...base,.04,.04,height-.913,height+.03,0x695538)
    if(i===count)continue
    for(let j=0;j<9;j++){
      const l=j/9,r=(j+1)/9
      const q=(t,row,edge)=>{
        const [u,v]=between(A,B,(t+i)/count)
        const fall=Math.sin(Math.PI*t)
        const y=height+(H-h)*t/count-(drop+.026*row)*fall-.082*row-edge*(.061+.081*fall)
        return s.q(u+.058*fall,v+.052*fall,y)
      }
      for(const [row,c] of [0x8c265b,0xf6e1c4,0xc68c3e].entries()){
        k.quad(q(l,row,0),q(r,row,0),q(r,row,1),q(l,row,1),c)
      }
    }
  }
}

function lamp(g,x,z,dir){
  const {k,q}=g
  column(g,x,z,.128,.04,.53,0x717074,8)
  column(g,x,z,.082,.191,7.145,steel,10,.057)
  let from
  for(const [d,y] of [[0,7.14],[.05,7.389],[.186,7.561],[.396,7.718],[1.612,8.142]]){
    const p=q(x,z+d*dir,y)
    if(from)beam(k,p,from,.087,.089,steel)
    from=p
  }
  beam(k,from,q(x,z+2.145*dir,8.28),.233,.123,steel,.168,.086)
  beam(k,q(x,z+1.655*dir,8.071),q(x,z+2.089*dir,8.196),.169,.038,0xe4e3da)
}

function stripes(g,x,z,yaw,n,width=.413,pitch=.879,len=7.858,h=.264){
  const bend=site(g.k,[...g.p(x,z),g.angle+yaw])
  for(let i=0;i<n;i++)bend.patch(0,(i-(n-1)/2)*pitch,len,width,chalk,h)
}

// The old-gate crossing is on the mouth of the side street. It does not
// cut straight across the through lanes, as the guideline on the map did.
function southDrive(g){
  const k=g.k
  const points=[[-6.91,16.581],[2.542,17.682],[19.657,south(19.657)],[91.615,south(91.615)],[117.439,south(117.439)],[135.669,26.577]]
  g.path(points,8.122,'asphalt',.213)
  g.fill([[6.39,21.38],[31.649,21.98],[24.91,28.199],[23.429,31.492],[15.19,31.96],[13.39,28.12]],'asphalt',.207)
  function edge(a,b,dir){
    const P=[a,b].map(x=>[x,south(x)+3.973*dir])
    g.stripe(...P,.13,chalk,.236)
    const walk=P.map(([x,z])=>[x,z+dir*1.88])
    g.stripe(...walk,3.65,'buff',.22,0xf1e8df)
    const U=P.map(([x,z])=>[x,z+dir*.291])
    g.kerb(...U,.329,.107,.332,granite,0xd3d0cb)
    g.stripe(...U,.236,'granite',.339)
  }
  for(let j=0;j<points.length-1;j++){
    const a=points[j],b=points[j+1],n=Math.max(1,Math.round(k.dist(a,b)/6.775))
    for(let i=0;i<n;i++){
      const p=between(a,b,(i+.196)/n),q=between(a,b,(i+.632)/n)
      g.stripe(p,q,.133,brass,.241)
    }
  }
  edge(1.515,117.441,-1)
  edge(30.473,117.448,1)
  edge(1.515,9.273,1)
  stripes(g,19.361,25.284,pi/2+.131,22,.383,.963,3.716)
  stripes(g,82.276,south(82.276),.055,9,.478,.844,4.28)
  g.patch(87.24,south(87.24)+1.969,.193,3.847,chalk,.26,0xffffff,.053)
  g.patch(77.672,south(77.672)+1.967,.244,3.817,chalk,.26,0xffffff,.047)
  for(const [x,s] of [[13.239,-1],[33.921,-1],[46.72,1],[69.783,-1],[87.071,-1],[107.31,1]])
    lamp(g,x,south(x)+s*4.944,-s)
  for(const [x,z] of [[18.715,28.313],[20.238,15.542],[86.77,20.14]]){
    const h=g.y(x,z)
    const f=site(k,[...g.p(x,z),g.angle],h)
    column(f,0,0,.391,.207,.251,0xacabae,18)
    column(f,0,0,.343,.241,.256,0x535460,18)
    f.patch(0,0,.361,.213,'grill',.26)
  }
  // A low forked direction board and curved corners where the old gate
  // walk joins the two shaded rows along the sports-hall road.
  for(const side of signs){
    const x=20.51+side*5.471
    g.kerb([x-.97,45.691],[x-.17,30.717],.371,.017,.411,0xaaaba5)
    g.kerb([x-.163,30.717],[x+side*1.213,27.818],.364,.034,.409,0x98928d)
    g.kerb([x+side*1.213,27.818],[x+side*4.917,26.496],.339,.109,.407,0x98928d)
    for(let i=0;i<4;i++){
      const z=30.341+4.315*i,u=x+side*1.825-.273*i
      g.tree(u,z,3.512+.331*i,.143+.059*i)
      g.post(u,z,2.922,4.291,.069,.536,0x505d2b)
      g.patch(u,z,3.023,4.297,'hedge',.568,0x99af74)
    }
  }
  g.post(8.952,23.481,.109,.113,.197,2.887,steel)
  for(const side of signs)g.post(8.969,23.481+.439*side,.093,.857,2.083,2.427,brass)
  k.flush('Start-up avenue · old-gate intersection and flag crossing')
}

function towerGarden(s){
  // Separately stepped planting beds beside the rising staircase.
  const body=0xcbc7c0
  for(let i=0;i<4;i++){
    const z=9.226-2.567*i,y=.76+.568*i
    s.post(28.308,z,29.25,2.654,-.231,y,body)
    s.panel([13.69,z+1.333],[42.86,z+1.333],.116,y,'porcelain',0xf3f2f0)
    s.post(28.308,z,29.26,2.598,y,y+.336,0x52702b)
    s.patch(28.308,z,29.288,2.62,'hedge',y+.349,0xc3d292)
    for(const x of [16.419,26.016,37.322])if((i+Math.floor(x))%3===0){
      s.tree(x,z,3.161+.274*i,.189+i*.132,2,y+.03)
      for(const dir of signs)
        beam(s.k,s.q(x,z,2.521+y),s.q(x+1.165*dir,z+.64,y+.148),.069,.073,0x936f4c)
    }
  }
  for(let i=0;i<15;i++){
    const y=.23+.152*i,z=10.385-.369*i
    s.post(12.714,z,2.106,.374,-.144,y,granite,0xeeeae5)
    s.post(11.629,z,.194,.395,-.176,y+.322,0xb6b3ac)
  }
  s.post(12.713,3.794,2.106,2.631,-.176,2.359,granite,0xeeeae7)
  // The garden steps continue to the east, away from the base of the tower.
  festoon(s,[11.58,10.413],[11.58,5.082],5,1.198,3.319,.193)
  s.kerb([13.791,10.64],[43.006,10.64],.196,.097,.772,0xdedbd5)
  s.kerb([18.813,10.77],[21.25,10.77],.095,.133,.689,0x86837f)
  s.k.passage('Bell garden steps',s.q(12.755,12.382,.216),s.q(12.755,5.312,2.301),s.q(12.755,3.874,2.36))
}

function lawn(g){
  // Recessed brick seats in the long edge, flowers and festival swags.
  g.patch(77.394,3.681,53.064,17.313,'lawn',.148,0xeae3ba,.04)
  const f=site(g.k,[...g.p(77.364,-4.315),g.angle+.039])
  for(let j=-3;j<=3;j++){
    const x=j*7.311
    f.post(x,0,7.324,.968,.11,1.078,0xb8ada1)
    f.panel([x-3.645,.493],[x+3.645,.493],.196,1.077,'quartz',0xcac1bc)
    f.post(x,.409,5.163,.912,.312,.403,0x924738)
    f.post(x,0,7.338,1.019,1.063,1.136,0xb6ae9d)
    f.patch(x,0,7.292,.857,'hedge',1.173,0xb2c95f)
    flowers(f,x,.117,7.22,.721,1.203,22)
  }
  festoon(f,[-25.353,-.412],[25.312,-.412],30,1.912,1.912,.258)
  for(const [x,z] of [[52,-2.27],[65,-5.633],[72.62,-5.581],[89.593,-4.966],[98,-4.61]])g.tree(x,z,2.567,.372)
}

export function startStreet(k){
  const s=site(k,lowerGrid,56.4),g=site(k)
  southDrive(g)
  const P=[[-7,-18.392],[17,north(17)],[128,north(128)],[135.469,-13.61]]
  g.path(P,8.031,'asphalt',.184)
  for(const j of signs){
    const L=P.map(([x,z])=>[x,z+j*3.816])
    g.path(L,.14,chalk,.202)
  }
  for(let j=0;j<16;j++){
    const x=18+j*7.032
    g.patch(x,north(x),2.837,.125,brass,.209,0xffffff,.034)
  }
  g.stripe([16,stopLine(16)],[127.61,stopLine(127.61)],3.719,'asphalt',.19,0xdadddf)
  g.stripe([16,stopLine(16)-3.441],[127.61,stopLine(127.61)-3.441],3.193,'redPavers',.19)
  g.stripe([16,stopLine(16)-3.234],[127.61,stopLine(127.61)-3.234],.289,0xdeb365,.213)
  for(const x of [15.976,29.517,52.813,63.103,76.224,90.117,103.71,116.891,127.613]){
    g.patch(x,stopLine(x),.123,3.573,chalk,.223,0xffffff,.034)
  }
  for(const x of [27.41,55.903,86.783,111.301])lamp(g,x,north(x)+4.372,-1)
  stripes(g,60.87,north(60.87),.035,9,.447,.879,4.117)
  lawn(g)
  towerGarden(s)
  k.flush('Bell garden · flower terrace, approach steps and shuttle bays')
}
