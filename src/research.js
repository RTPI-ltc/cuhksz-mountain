// Research complex beside the stadium. The two superstructures follow the
// separate OSM parts, on an independent grid. The pale horizontal courses,
// V-shaped amber shades, fluted glass prow and planted podium are visible
// together in public tour 0, 2, 32 and 33. Heights and sections estimated.
import {site,signs,pi,arc} from './site.js'
import {edge,shell,roofPlant,parapet,milk,concrete,frame,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {raised} from './cast-type.js'
import {clippedTree,sapling} from './horticulture.js'
import {groundcover} from './border.js'
import {grandstand} from './grandstand.js'
import {gym} from './gym.js'

export const westIds=new Set([330000559,544022521,1280428955])
const survey=[147,315,-.3778],deck=65.24
const stone=0xe6cdad,shadow=0x755739,copper=0xc07b38,amber=0xe89c37,ink=0x343740
const east=[[-43.85,-44.08],[-43.96,-18.12],[29.54,-17.55],[29.41,2.42],
  [30.37,13.47],[35.10,24.61],[47.86,18.53],[45.02,11.46],[42.32,2.53],[42.32,-43.76]]
const west=[[-32.86,-4.92],[-33.03,17.17],[11.86,17.34],[16.75,18.87],[19.67,21.82],
  [21.62,25.45],[29.24,39.51],[40.02,33.56],east[5],east[4],east[3],[29.43,-4.66]]

function curtain(e,h,H,n,deep=true,d=.141){
  const {w}=e,cols=Math.max(1,Math.round(w/1.08))
  const dx=w/cols,dy=(H-h)/n
  // One two-colour projecting fin between each pair of mullions. The
  // darker glass panel sits slightly inside the surrounding metal blades.
  const g=deep?0x667da4:0x8393a3
  for(let j=0;j<n;j++){
    const y=h+dy*j
    e.pane(0,w,y,y+dy,g,d,cols)
    e.panel(0,w,y+dy-.53,y+dy-.08,0x384553,d+.038)
    e.bar(0,w,y-.05,y+.105,0x878d93,.365,d-.025,metal,true)
    e.panel(0,w,y+.432,y+.525,0x313e4f,d+.042)
  }
  for(let i=0;i<=cols;i++){
    const x=dx*i,core=deep&&w>11&&i>cols*.353&&i<cols*.694
    const b=core?.147:deep?.491:.293
    e.bar(x-.045,x+.039,h-.09,H+.15,core?ink:0x757b7b,b,d-.04)
    if(!core)e.panel(x-.05,x+.054,h-.082,H+.153,0xb3b0a1,d+b-.025)
  }
}

// The folded aluminium fins are triangular in plan. The orange returns
// sit below the deep window, while a neutral sun blade divides its height.
// Together with the blank end of the service core they give the field
// elevation a very different profile from the side facing the hill.
function lanterns(e,n,rows,b,h,a,B){
  const {q,k}=e.l
  const w=(B-a)/n,dy=(h-b)/rows
  const white=0xf0e7db,yellow=0xeea040,bright=0xffb84d
  for(let i=0;i<n;i++){
    const l=a+i*w,r=l+w,m=l+.568*w
    // Left return is oblique. In the farther view its ochre face is
    // visible from the field and disappears from the opposite end.
    const u=1.883,x=l+w*.208,d=.222
    for(let j=0;j<rows;j++){
      const y=b+j*dy,hi=y+dy
      const top=j===rows-1
      const z=.162
      e.panel(l+.015,r-.021,y+.023,hi-.041,0x978874,.116)
      e.pane(m,r-.111,y+.141,hi-.116,0x8c99b4,z,1)
      // The return is a single recessed window behind the folded fin.
      // The ochre spandrels finish below and above the opening.
      e.panel(l+.042,m-.034,y+.119,y+.519,0x76634f,z+.019)
      e.panel(l+.042,m-.034,hi-.817,hi-.129,0x584739,z+.019)
      e.pane(l+.117,m-.053,y+.519,hi-.817,0x8194a1,z+.044)
      e.panel(l+.147,m-.053,y+dy*.484,y+dy*.493,ink,z+.072)
      e.bar(m-.049,m+.044,y+.021,hi-.076,0x554841,.286,z-.025)
      e.panel(m+.031,r-.037,y+.151,y+.563,0x51484b,z+.044)
      for(const t of [y+dy*.488]){
        k.quad(q(x-.037,u,t),q(r,d,t),q(r,z,t),q(l,z,t),0x92857b)
        k.quad(q(x-.037,u,t),q(r,d,t),q(r,d,t+.044),q(x-.037,u,t+.044),0x796856)
        k.quad(q(l,z,t+.036),q(r,z,t+.036),q(r,d,t+.036),q(x,u,t+.036),0xb9ae9e)
      }
      // Underside is visible from the podium. Keep the folded edge
      // quite sharp even in motion and mark the two panel joints.
      const lo=y+.011
      k.quad(q(l,d,lo),q(x,u,lo),q(r,d,lo),q(r,.119,lo),j%2?0xe79a36:yellow)
      k.quad(q(x,u,lo),q(r,d,lo),q(r,d,lo+.092),q(x,u,lo+.092),bright)
      k.quad(q(l,z,lo+.093),q(r,z,lo+.093),q(r,d,lo+.093),q(x,u,lo+.093),0xf0c172)
      k.quad(q(l,z,lo),q(l,d,lo),q(r,d,lo),q(r,z,lo),yellow)
      for(const t of [.355,.671]){
        const x1=x+(r-x)*t,v=u-(u-d)*t
        k.quad(q(x1,d,lo-.007),q(x1+.012,d,lo-.007),q(x1+.012,v-.007,lo-.007),q(x1,v,lo-.007),0xb3742a)
      }
      const p=(t,h,o=0)=>q(l+(x-l)*t+o,d+(u-d)*t,h)
      k.quad(p(0,y),p(1,y),p(1,hi),p(0,hi),yellow)
      k.quad(p(1,y,.081),p(0,y,.081),p(0,hi,.081),p(1,hi,.081),white)
      k.quad(p(1,y),p(1,y,.081),p(1,hi,.081),p(1,hi),white)
      for(const Y of [y+.065,y+dy*.524]){
        k.quad(p(0,Y,-.009),p(1,Y,-.009),p(1,Y+.023,-.009),p(0,Y+.023,-.009),0xc27e2d)
      }
      if(top){
        k.quad(q(l,d,hi),q(r,z,hi),q(r,d,hi),q(x,u,hi),milk)
        k.quad(q(x,u,hi-.06),q(r,d,hi-.06),q(r,d,hi),q(x,u,hi),0xede4cf)
      }
    }
  }
}
// Thin horizontal return louvers wrap around the turn at the glass prow.
function sunScreen(e,l,r,y,h){
  const n=Math.max(1,Math.round((r-l)/1.416))
  e.panel(l,r,y,y+h,'louver',.133,0xc9af8e)
  for(let j=0;j<n;j++){
    const x=l+(r-l)*j/n
    if(j%3===1)e.pane(x,x+.71,y+.055,y+h-.053,0x69737e,.148)
    e.bar(x-.031,x+.032,y,y+h,0xb99971,.269,.128)
  }
  for(let i=0;i<11;i++){
    const b=y+h*(i+.31)/11
    e.panel(l,r,b,b+.038,0xe7c8a3,.391)
    e.l.k.quad(e.l.q(l,.213,b),e.l.q(r,.213,b),e.l.q(r,.396,b-.015),e.l.q(l,.396,b-.015),0xc39e6b)
  }
}

function ribbon(e,rows,b,h,curved=false){
  const {w}=e
  const count=Math.max(1,Math.round((w-1.4)/3.412))
  const dx=(w-1.19)/count
  const r=(h-b)/rows
  for(let j=0;j<rows;j++){
    const y=b+(j+.25)*r
    for(let i=0;i<count;i++){
      const x=.561+i*dx
      if(curved||i===0||i>=count-2){
        e.panel(x,x+dx,y,y+r*.53,'louver',.106,0xdbbf9c)
        e.bar(x,x+.099,y,y+r*.53,0x997d5a,.226,.062)
      }else{
        e.pane(x,x+dx,y,y+r*.53,0x7c8d90,.131)
        e.panel(x+dx*.74,x+dx*.74+.071,y,y+r*.53,0x494740,.149)
        e.bar(x,x+dx*.346,y,y+r*.53,i%3===0?0xeaa124:0xdf8c27,.25,.084)
      }
    }
    for(const q of [y-.074,y+r*.53])e.bar(.51,w-.58,q,q+.091,0xbca582,.34,.062,stone,true)
  }
}

function crown(s,high,y){
  const {k,post}=s
  const z=high?-31.37:6.417
  roofPlant(s,-6.165,z,13.318,7.311,y+.043,5)
  if(!high){
    post(-27.726,3.09,8.833,11.77,y,y+4.386,0xeeeadf)
    edge(s,[-32.144,-2.84],[-32.144,9.02]).panel(.92,9.976,y+.736,y+3.495,'screen',.118,0xd5d2d0)
    return
  }
  post(-33.819,z,16.376,23.341,y-.093,y+3.557,0xe9e6dc,milk)
  post(20.237,z+.119,13.391,18.628,y-.014,y+1.89,0xc8c4b5,concrete)
  post(21.518,z-3.161,18.936,7.612,y+1.888,y+2.799,0x939591)
  for(let j=0;j<19;j++)post(12.58+j*.986,z-3.161,.316,7.71,y+2.798,y+3.211,0xd6d1be)
  for(const u of [-36.398,-31.34]){
    post(u,z,4.262,2.613,y+3.553,y+3.779,0x9fa3a3,0x676a70)
    for(let i=-2;i<=2;i++)post(u+i*.829,z,.087,2.613,y+3.772,y+3.893,concrete)
  }
  // Roof letters face the athletics side. From the clock tower the
  // back of the light frame is visible behind the plant enclosure.
  const e=edge(s,[-42.513,-18.421],[-11.714,-18.179])
  const f=e.l
  for(let i=0;i<=19;i++){
    const x=.211+1.599*i
    f.post(x,.021,.08,.079,y+.227,y+3.221,metal)
    beam(k,f.q(x,.021,y+3.082),f.q(x,-1.91,y+.066),.078,.067,metal)
  }
  for(const t of [.893,2.44])e.bar(.021,30.63,y+t,y+t+.085,0x818486,.084)
  raised(e,'香港中文大學（深圳）',.279,30.161,y+.47,y+3.497,.111,.142,0x772f5e,0x583258)
}

function towerEnd(e,H,short){
  // Slit windows on the service stairs, away from the laboratory bays.
  for(let j=0;j<(short?8:12);j++){
    const y=(short?8.963:7.042)+j*(short?3.937:4.156)
    if(short){
      e.pane(6.269,10.044,y+.59,y+1.678,0x6e7374,.084,3)
      e.panel(6.253,10.067,y+.588,y+.718,0x464349,.137)
      for(let i=1;i<3;i++)e.panel(6.246+i*1.271,6.319+i*1.271,y+.587,y+1.697,frame,.156)
      e.panel(18.811,20.185,y+.274,y+2.442,'louver',.114,0xb39c7b)
    }else{
      e.pane(6.931,e.w-.686,y+.503,y+2.387,0x7a868d,.129,9)
      for(let i=0;i<8;i++){
        const x=7.271+i*2.237
        e.panel(x,x+.079,y+.467,y+2.387,0x474648,.165)
      }
      sunScreen(e,4.576,7.028,y+.48,1.917)
      e.panel(7.02,e.w-.669,y+2.339,y+2.472,0xc6a881,.178)
    }
  }
}
function clockElevation(E,H){
  // This elevation is read as ten uninterrupted bands from above the
  // valley. The amber blades are tall, narrow and almost flush.
  const e=E[8],step=4.266
  for(let j=0;j<10;j++){
    const y=8.939+step*j,h=1.822
    // The lower bank of screens meets the glass prow at the corner.
    // At the first level the prow already forms the glazing of these bays.
    if(j>0)for(const id of [6,7])sunScreen(E[id],.038,E[id].w-.042,y,h)
    sunScreen(e,.031,6.668,y,h)
    sunScreen(e,35.589,40.941,y,h)
    e.pane(6.671,35.641,y,y+h,0x627882,.144,12)
    for(let i=0;i<8;i++){
      const x=6.674+i*3.621
      e.bar(x,x+.962,y,y+h,0xe59b27,.198,.119)
      e.panel(x+1.933,x+2.01,y,y+h,0x443f3b,.219)
      e.panel(x+.97,x+3.656,y+.049,y+.164,0x364549,.195)
    }
    e.bar(0,40.921,y-.072,y+.011,0xc0a178,.274,.043,stone)
  }
  e.bar(42.742,e.w,6.772,40.947,frame,.267,.115)
  e.pane(42.77,e.w,6.844,40.82,0x708492,.419,2,9)
  for(const y of [43.723,47.911])e.pane(42.56,e.w-.062,y,y+2.138,0x677c86,.176,2)
  sunScreen(e,6.75,35.824,H-5.11,4.633)
}

function towers(s){
  const {k}=s
  for(const high of [true,false]){
    const P=high?east:west,H=high?58.74:41.74,N=high?12:8
    const E=shell(s,P,6.621,H,'ribbonStone','roof',high?0xfff4e4:0xfffbf5,true)
    if(high){
      clockElevation(E,H)
      towerEnd(E[0],H,false)
      for(const j of [2,3,4])E[j].panel(.01,E[j].w-.01,6.681,H-.27,'quartz',.055)
      curtain(E[5],12.827,H-.346,10)
      // The long upper gallery faces its twin across a planted court.
      const e=E[1]
      e.panel(.012,e.w-.016,6.659,H-.071,'porcelain',.061,0xeae8eb)
      for(let j=0;j<11;j++){
        const y=7.673+j*4.229
        e.pane(.328,14.145,y+.146,y+2.353,0x8193a4,.118,5)
        for(const x of [15.076,17.971])e.pane(x,x+.711,y+.585,y+1.498,0x8f9a9d,.114)
      }
      curtain(edge(s,[-22.58,-17.922],[29.526,-17.518]),7.015,52.793,11,false)
      for(let j=0;j<4;j++)ribbon(edge(s,[42.32-21.5*j,-43.767-.08*j],[20.82-21.5*j,-43.844-.08*j]),N,7.039,H-1.27)
    }else{
      towerEnd(E[0],H,true)
      const e=E[1]
      lanterns(e,9,N,8.962,H-1.085,9.21,e.w-.087)
      for(let j=0;j<N;j++){
        const y=9.537+j*3.959
        e.pane(1.778,9.183,y,y+1.897,0x949799,.164,4)
        e.panel(1.779,3.915,y,y+1.907,'louver',.209,0xbba783)
        e.panel(4.342,4.437,y,y+1.909,0x675747,.211)
        for(const i of [2,3])sunScreen(E[i],.022,E[i].w-.022,y,1.901)
      }
      for(const j of [4,5])E[j].panel(0,E[j].w,6.683,H-.167,'ribbonStone',.048)
      curtain(E[6],6.722,H-.176,N)
      curtain(E[11],7.133,H-1.153,N,false)
    }
    parapet(s,P,H,high?0xe0c49e:milk,.26,.581)
    crown(s,high,H)
    k.flush(high?'Research complex · long ochre bands and fluted glass':'Research complex · folded shades and curved tower')
  }
}

// A low, pale cantilever crosses the entrance facing the sports hall.
// Its outer portion turns over the covered stair to the upper terrace.
function streetWing(g,s){
  const {post,q,k}=s
  const annexe=[[-47.382,-49.197],[-47.382,49.853],[26.34,49.853],[27.55,46.686],
    [47.031,46.686],[47.031,33.996],[49.128,31.14],[49.128,-49.197]]
  const W=shell(s,annexe,-12.86,0,'terrazza','sedum',0xe0d9d4)
  W[1].curtain(-6.781,-1.571,1,1.821,{left:9.572,right:64.291,d:.104,trim:frame,band:.423})
  // The open arcade has three facets. Its floor steps down to the street.
  post(33.611,45.269,29.983,8.143,-4.692,.015,0xb1aca2,0xb9bbb7,0,true)
  const e=edge(s,[18.66,49.352],[48.606,49.352])
  e.panel(.017,29.913,-4.702,-.014,'ashBrick',.05,0xa9a5a9)
  e.bar(19.73,25.378,-1.972,-.79,0x333335,.138)
  for(let t=0;t<5;t++)e.panel(19.921+t*1.038,20.907+t*1.038,-1.932,-.843,'louver',.171,0x44464c)
  const entry=edge(s,[27.573,46.809],[47.038,46.809])
  entry.curtain(-8.712,-4.879,1,1.335,{left:.133,right:10.503,d:.07,trim:frame,light:0,
    openings:[entry.doorCut(4.882,5.384,3.388,-8.691)]})
  entry.door(4.882,5.384,3.388,-8.691,4,.245,false)
  entry.bar(11.298,18.1,-8.234,-6.599,0x343634,.226)
  for(let j=0;j<6;j++){
    const x=11.434+1.109*j
    entry.panel(x,x+1.019,-8.121,-6.712,[0x797877,0x86b094,0xb27663,0xe0bd61,0x516371,0xd7d7ce][j],.255)
    for(let l=0;l<4;l++)entry.panel(x+.122,x+.79-l*.031,-7.93+l*.186,-7.892+l*.186,0xeae7dd,.272)
  }
  const wing=[[[31.711,53.774],[49.861,53.774]],[[49.861,53.774],[50.368,51.849]],
    [[50.368,51.849],[63.515,50.11]]]
  for(const [a,b] of wing){
    const e=edge(s,a,b)
    e.bar(0,e.w,-5.206,-2.014,stone,5.821,-5.821,milk,true)
    e.panel(.012,e.w-.004,-5.184,-2.322,'quartz',.052,0xffe7ca)
    for(let i=0;i<7;i++)e.panel(.013,e.w-.012,-5.184+i*.44,-5.158+i*.44,0xbfaa96,.067)
  }
  for(const x of [31.913,39.712,46.124]){
    post(x,51.231,.481,.52,-10.826,-5.177,milk)
    s.diffuser(x+1.769,51.285,-5.249,.168,.139,3.148,2.679,.394)
  }
  // The recess below the white lintel is open all the way to the steps.
  g.patch(7.798,52.989,118.154,11.139,'granite',.186)
  g.patch(43.509,46.052,46.362,7.807,'granite',.173)
  post(56.25,51.81,17.583,5.251,-5.46,-5.122,milk,milk,0,true)
  for(const u of [47.693,56.442,64.808]){
    post(u,53.758,.333,.345,-10.858,-5.415,0xe3ded7)
    post(u,51.753,.326,5.392,-5.56,-5.386,concrete,milk,0,true)
  }
  // A stair cut into the bank, under the shelter. The uphill end of
  // this approach meets the garden rather than entering the lower wall.
  // Flush stair nosing at the exposed edge of the canopy.
  const x=55.967,z=48.641,y=-8.163
  const step=.137,w=8.416,n=6
  for(let j=0;j<n;j++){
    const t=y+step*(j+1)
    post(x,z-(j+.5)*.36,w,.366,-10.284,t,0x64605b,0x97948c)
    post(x,z-j*.36,w,.023,t-.012,t+.018,concrete)
  }
  post(x,43.734,w,5.506,-10.328,y+n*step,0x9a9a8d,concrete)
  for(const m of signs){
    const u=x+(w*.5+.139)*m
    post(u,45.71,.361,6.991,-10.392,-5.097,concrete)
    beam(k,q(u,z,y+1.112),q(u,z-.36*n,y+.994+n*step),.063,.081,metal)
    post(u,44.867,.194,8.857,-5.139,-2.403,0xa59c8e)
  }
  g.patch(x,39.019,w,4.128,'granite',.182)
  k.passage('Research complex · side stair',g.q(x,52.013,.206),s.q(x,48.545,y+.15),s.q(x,46.549,y+n*step),s.q(x,41.062,y+n*step),g.q(x,40.329,.207))
  // Planting beside the strip windows on the approach from the track.
  for(let i=0;i<10;i++){
    const u=-43.683+i*6.442
    g.planter(u,56.961,5.819,2.139,.43)
    g.tree(u,56.967,1.907,.157+i%5*.131,2,.533)
  }
  for(let j=0;j<8;j++){
    const x=-43.21+j*9.044
    post(x,52.171,.362,.369,-10.938,-4.902,0xf0efeb)
  }
  post(-10.893,52.17,71.813,3.657,-5.763,-5.284,concrete,concrete,0,true)
  for(let j=0;j<6;j++){
    const x=-41.947+8.919*j
    post(x,52.41,.356,5.319,-5.613,-5.099,milk)
  }
  s.rail([-46.948,49.237],[18.184,49.237],.031,1.14,frame,1.306)
  s.rail([18.117,48.846],[47.897,48.846],.037,1.138,frame,1.31)
  hillStair(s,g)
  s.rail([48.531,-47.915],[48.531,19.865],.031,1.153,frame,1.28)
  s.rail([48.531,22.664],[48.531,47.973],.031,1.153,frame,1.28)
  s.rail([-46.917,-46.086],[-46.917,48.991],.046,1.141,frame,1.31)
  s.rail([-34.412,-48.716],[48.791,-48.716],.058,1.144,frame,1.31)
  k.flush('Research complex · sheltered street and lower entrance')
}

// East side of the podium. The upper stair turns at the service drive
// and comes out behind the prow. Match both the sloping pavement and
// the absolute upper slab. Number and spacing of the risers are estimated.
function hillStair(s,g){
  const {k,q,post}=s,x=51.073,w=3.448
  const z=39.108,low=g.y(x,z)+.156-deck,high=.123,n=15
  const dz=.303,landing=1.424,step=(high-low)/(3*n)
  let a=z,b=low
  g.patch(x,39.899,w+.489,1.771,'granite',.201)
  const P=[g.q(x,40.067,.202),q(x,z,low)]
  for(let j=0;j<3;j++){
    const t=a-n*dz,h=b+n*step
    for(let i=0;i<n;i++){
      const Z=a-(i+.5)*dz,H=b+step*(i+1)
      post(x,Z,w,dz+.006,-9.682,H,0x98958f,0xd0cdc4)
      post(x,Z+.091,w,.035,H+.002,H+.012,0xa19a83)
    }
    for(const d of signs){
      const u=x+d*(w/2+.113)
      const r=(v,y)=>q(u,v,y)
      for(const y of [.016,.169,.986]){
        const d=y===.169?.031:y===.986?.066:.211
        beam(k,r(a,b+y),r(t,h+y),d,d,y>.08?frame:concrete)
      }
      for(let i=0;i<=n;i+=3)post(u,a-i*dz,.05,.05,b+i*step-.054,b+i*step+1,frame)
      k.quad(r(a,-9.689),r(t,-9.689),r(t,h+.116),r(a,b+.116),concrete)
    }
    P.push(q(x,t,h))
    if(j<2){
      post(x,t-landing/2,w+.354,landing+.018,-9.79,h,0x989897,concrete)
      for(const d of signs){
        const u=x+d*(w/2+.113)
        s.rail([u,t],[u,t-landing],h,1,frame,1.57)
      }
      a=t-landing;b=h;P.push(q(x,a,b))
    }else{
      const y=t-2.827
      post(50.677,t-1.403,4.653,2.833,-9.074,h-.024,0x9a9892)
      s.patch(50.673,t-1.403,4.654,2.847,'granite',h+.004)
      s.rail([48.462,y],[52.901,y],h,1.047,frame,1.302)
      s.rail([52.901,t],[52.901,y],h,1.047,frame,1.182)
      P.push(q(x,t-1.344,h),q(46.122,t-1.344,.103))
    }
  }
  s.patch(45.871,21.225,5.137,2.628,'granite',.134)
  P.push(q(43.192,21.261,.12))
  k.passage('Research complex · hillside to garden',...P)
}

function podium(s,g){
  const {k,post,patch,q}=s
  // The fluted ribbons are tied by a low transparent box at the prow.
  const eastFoot=shell(s,east,.123,6.657,ink,concrete)
  for(const i of [0,1,9])curtain(eastFoot[i],.211,6.582,1,false)
  const G=shell(s,[[-33.024,-4.901],[-33.073,17.139],[2.289,17.279],[2.302,12.365],
    [28.401,12.533],[29.416,-4.716]],.053,6.67,frame,concrete)
  for(const i of [0,1,2,3,5])G[i].curtain(.224,6.53,2,1.51,{d:.15,fins:.087,trim:ink,light:0,band:.071,
    openings:i===3?[G[3].doorCut(6.822,4.678,3.114,.119)]:[]})
  G[3].door(6.822,4.678,3.114,.119,4,.321,false)
  G[3].panel(4.238,9.421,3.412,4.046,0x963631,.331)
  G[3].bar(4.247,9.375,4.034,4.176,frame,.304,.089)
  for(const x of [5.498,12.828])clippedTree(s,x,13.764,1.041,.12)
  for(const [x,z,r] of [[13.92,19.161,.46],[20.37,20.518,.508],[23.12,25.14,.504],[4.918,16.079,.286]]){
    column(s,x,z,r,.076,6.732,milk,14)
    column(s,x,z,r+.035,.068,.312,metal,14)
  }
  // Framed shadow behind the young trees. VR 32 shows a narrow red
  // header at the inner door, dark recess and a row of downlights.
  G[3].panel(4.512,9.168,3.514,3.692,0x5e2622,.354)
  for(let i=0;i<5;i++)s.diffuser(5.856+3.154*i,16.528,6.263,.153,.144,4.685,5.945,.723)
  // Wide soffit above the recessed entrance.
  s.base([[2.126,12.524],[2.126,17.361],[11.892,17.499],[16.751,18.902],
    [19.653,21.998],[22.584,28.227],[28.303,22.136],[28.302,12.516]],6.334,6.689,milk,concrete,true)
  const wedge=[west[5],west[6],[52.654,27.633],[47.162,17.52],[42.285,2.416],[29.606,2.401]]
  const prow=shell(s,wedge,3.614,12.899,0x445567,'granite',0xffffff,true)
  for(const i of [0,1,2,3])curtain(prow[i],3.684,12.867,2,false)
  s.base([[40.123,33.538],[52.684,27.638],[47.851,18.518],[35.111,24.598]],12.826,12.961,0x8b8e95,milk)
  for(const x of [-41.527,-37.466,-34.164])post(x,-8.613,.577,.588,.012,6.833,concrete)
  const link=[[-42.267,-18.089],[-42.267,-4.371],[29.838,-4.411],[29.838,-17.746]]
  s.base(link,5.66,6.638,concrete,0x6e7359,true)
  s.fill(link,'sedum',6.665)
  s.rail([-42.294,-17.997],[-42.294,-4.463],6.658,1.191,frame,1.219)
  // The upper terrace is also accessible from the service road. Build the
  // steps and their return landing to the same absolute elevation as the deck.
  const stair=-39.321
  const t=g.y(stair,-54.62)+.219-deck
  const n=Math.max(2,Math.ceil((.121-t)/.168))
  const d=4.06/n,h=(.121-t)/n
  g.patch(stair,-55.097,7.345,2.566,'granite',.19)
  for(let i=0;i<n;i++){
    const z=-54.621+d*(i+.5),y=t+h*(i+1)
    post(stair,z,6.74,d+.004,-5.184,y,concrete,milk)
    post(stair,z-d*.43,6.711,.043,y-.017,y+.011,metal)
  }
  post(stair,-49.856,6.739,1.418,-4.228,.123,concrete,milk)
  for(const m of signs){
    const x=stair+3.396*m
    beam(k,q(x,-54.68,t+1.104),q(x,-50.57,1.233),.065,.073,metal)
    for(let i=0;i<=6;i++)post(x,-54.616+.68*i,.058,.058,t+i*n*h/6-.324,t+i*n*h/6+1.11,metal)
  }
  k.passage('Research complex · north steps',g.q(stair,-55.946,.197),q(stair,-54.578,t+h),q(stair,-50.632,.125),q(stair,-46.178,.124))
  k.flush('Research complex · planted bridge and glass entrance')
}

function terrace(s){
  const {k,q,post,patch}=s
  patch(-1.3,.447,89.818,99.133,'granite',.108)
  patch(-44.969,0,4.523,99.275,'granite',.12)
  patch(-12.073,30.724,68.289,7.804,'terrazzo',.128,0xdac5ab)
  s.fill([[-3.97,18.317],[1.24,18.051],[1.039,26.365],[14.862,28.387],[20.718,26.893],
    [17.618,17.107],[11.529,16.312],[4.807,15.41]],'lawn',.159)
  const blocks=[[-26.187,14.113],[-12.613,8.251],[-4.21,3.239],[2.013,3.37]]
  for(const [x,w] of blocks){
    const depth=x<-6?5.917:6.153,Z=x<-6?21.878:21.691
    post(x,Z,w,depth,-.036,.626,concrete,0xccc8c2)
    patch(x,Z,w-.241,depth-.211,'hedge',.647)
    groundcover(s,x,Z,w-.372,depth-.648,.699,Math.round(w*4.261),.752)
    if(x>-8){
      sapling(s,x,Z+.631,.963,.65,x)
      for(const sign of signs)beam(k,q(x,Z+.631,1.893),q(x+.622*sign,Z+1.537,.668),.051,.042,0x3e966c)
    }
  }
  // Green bamboo tripods around the saplings (rear entrance, tour 32).
  for(const [i,x] of [-31.72,-19.62,-9.81,5.761,10.003,13.783,16.381].entries()){
    const z=i<3?25.134:22.34+1.267*(i%2)
    sapling(s,x,z,i<3?1.165:1.108+.085*Math.sin(i),.161,x)
    for(let a=0;a<3;a++){
      const v=a*pi*2/3+i
      beam(k,q(x,z,1.706),q(x+.923*Math.cos(v),z+.923*Math.sin(v),.148),.062,.064,0x298778)
    }
  }
  for(let j=0;j<3;j++){
    const x=-29.936+19.044*j
    post(x,41.411,15.82,4.102,.049,3.51,0x786353,metal)
    const e=edge(s,[x+7.914,39.355],[x-7.914,39.355])
    e.panel(.114,e.w-.134,.47,3.359,'louver',.092,0x967c68)
    for(let i=0;i<6;i++)e.bar(i*3.105,i*3.105+.209,.364,3.491,0x6f5c50,.177,.039)
    post(x,41.486,16.081,4.39,3.513,3.692,0x654a3b,0x7e6d5b)
    s.bench(x+6.824,35.812,pi,false)
  }
  for(let i=0;i<11;i++){
    const x=-41.611+6.027*i
    const z=36.891+(i%2)*1.147
    post(x,z,3.622,3.052,.127,.667,0xb6aaa0,0xdbc8b0)
    patch(x,z,3.372,2.813,'hedge',.693)
    groundcover(s,x,z,3.21,2.641,.702,16,.549)
    sapling(s,x,z,1.227+.077*(i%3),.722,x)
    for(const side of signs)beam(k,q(x,z,2.675),q(x+.972*side,z-.473,.678),.051,.053,0x71624b)
    if(i%3===2){
      const u=x-2.461
      for(let d=0;d<3;d++)post(u-.138+.134*d,36.981,.058,.105,.112,4.857,0x554a44)
      post(u,36.739,.102,.548,4.779,4.888,frame)
      post(u,36.494,.124,.156,3.361,4.818,0x645d53)
      post(u,36.482,.131,.161,3.499,4.162,0xfffce1)
    }
  }
  for(let i=0;i<16;i++){
    const x=-43.151+5.419*i
    sapling(s,x,46.941,.895+.187*Math.sin(i),.581,x)
    s.planter(x,47.336,4.897,1.731,.522)
  }
  k.passage('Research complex · garden and rear door',q(-44.831,30.243,.137),q(18.137,30.391,.143),q(17.994,16.716,.125),q(9.267,14.898,.125))
  k.passage('Research complex · west walk',q(-44.99,-45.416,.148),q(-44.933,30.734,.151))
  k.flush('Research complex · roof garden, planted screens and deck')
}

export function westCampus(k){
  const s=site(k,survey,deck),g=site(k,survey)
  k.art.area('Research and sports')
  streetWing(g,s)
  podium(s,g)
  terrace(s)
  towers(s)
  grandstand(k)
  gym(k)
}
