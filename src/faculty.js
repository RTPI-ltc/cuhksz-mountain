import {upperPlaza} from './north-levels.js'
// Residences 1–5 and the upper entrance. Four rooftop letters read
// from south-west to north-east along the road beside the wooded slope.
import {flowers} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
import {site,pi,signs,arc,rectCorners} from './site.js'
import {volume,parapet,edge,roofPlant,milk,metal,frame,concrete} from './envelope.js'
import {staffRoad,staffAxis} from './duan-axis.js'
import {duanStreet} from './duan-street.js'
import {glyph} from './lettering.js'
import {raised} from './cast-type.js'
import {dormStrip} from './shaw.js'
import {origin,asphalt,crossing} from './streetscape.js'
import {mealLockers} from './gate-lockers.js'
import {upperBank} from './gate-slope.js'
import {forecourt} from './upper-entry.js'
import {gateFrame,gateLevel,stonePortal,checkpoint} from './stone-gate.js'
import {pebble} from './residences.js'
const stone=0xd8d5c7,cream=0xe4e3dd,grey=0x8a8c8d,dark=0x464a50,purple=0x9f4173
// Residences 1 and 2 have paired hanging balconies either side of a
// narrow lift slot. In 3 and 4 one of the open bays moves to the taller
// projecting centre. Compare the south elevation in 194 and the much
// closer view in 193 with the high oblique from panorama 181.
const cotton=0xf4f4ee,iron=0x47444b,trim=0xc1beb5
function staffGlazing(e,a,b,n,bays,y=4.1,tint=0xcad8ea,N=0){
  const h=n*3.095,z=.116+N
  e.panel(a,b,y,y+h,iron,z)
  e.pane(a+.033,b-.033,y+.061,y+h-.025,tint,z+.027,bays,n)
  for(let j=0;j<n;j++){
    const H=y+j*3.095
    e.panel(a+.03,b-.03,H+.034,H+.752,'louver',z+.064,0x878585)
    e.panel(a,b,H+.754,H+.855,0x3f4043,z+.087)
    e.panel(a,b,H+2.681,H+2.754,0x49494c,z+.088)
    if(j%6===1||j%7===6){
      const u=j%3?a:b-.511
      e.panel(u,u+.489,H+.912,H+2.627,0x77808b,z+.056)
    }
  }
  for(let i=0;i<=bays;i++){
    const x=a+(b-a)*i/bays
    e.bar(x-.067,x+.071,y-.031,y+h,trim,.197,z-.045)
    if(i<bays)e.panel(x+.672,x+.739,y+.012,y+h-.022,iron,z+.099)
  }
}
function loggias(e,a,b,n,bays,y=4.1){
  const span=(b-a)/bays
  dormStrip(e,'openBay',a,b,y,y+n*3.095,bays,n,0xc2c8d8,.115)
  for(let i=0;i<=bays;i++){
    const x=a+span*i
    e.bar(x-.077,x+.077,y-.17,y+n*3.095+.09,cotton,.951,.039)
  }
  for(let j=0;j<n;j++){
    const h=y+3.095*j
    e.bar(a-.052,b+.051,h-.208,h+.144,cream,1.05,.021,0x90928d,true)
    e.panel(a+.066,b-.066,h+.134,h+.246,0xe0dbcf,1.029)
    const hue=[0x52616e,0x64717f,0x8a9196,0x647378,0x899499][(j*9+bays)%5]
    e.panel(a+.013,b-.013,h+.244,h+1.072,hue,.886)
    e.panel(a+.013,b-.013,h+1.069,h+1.143,0x3f454b,.927)
    for(let i=0;i<bays;i++){
      const x=a+span*i
      e.panel(x+span*.49,x+span*.503,h+.237,h+1.079,0x364043,.915)
      if((i*11+j*7)%8<2){
        e.panel(x+.37,x+span*.79,h+1.922,h+1.941,0x373940,.651)
        e.panel(x+.57,x+1.226,h+1.245,h+1.93,j%3?0xb0bcc6:0x7b9199,.667)
      }
    }
  }
}
function endWindows(e,n,h,short){
  const w=e.w
  e.panel(.092,w-.114,-.307,h+.065,'porcelain',.064,0xffffff)
  const x=w*.5,d=short?4.537:2.85
  e.panel(x-d,x+d,3.97,h-.33,0x55555b,.101)
  const span=short?1.51:1.211
  for(const i of signs){
    const b=x+(span+d)*.5*i
    staffGlazing(e,b-(d-span)/2,b+(d-span)/2,n,1,4.1,0xc0ceda,.019)
  }
  loggias(e,x-span,x+span,n,1)
  for(const X of [x-d,x+d])e.bar(X-.141,X+.171,3.634,h+.138,cotton,1.053,.034)
  e.bar(x-d-.417,x+d+.417,h-.531,h+.123,cotton,1.145,.013,cotton,true)
}
function wings(e,w,n,h,short,front){
  e.panel(.15,w-.15,.23,4.116,'basalt',.041)
  e.curtain(.35,3.81,1,2.153,{left:.61,right:w-.61,trim:metal,band:.19,light:1})
  const q=front?(short?1.124:4.538):1.016
  for(const side of signs){
    const a=side<0?.84:w*.5+q+.246,b=side<0?w*.5-q-.246:w-.84
    const W=(b-a)/(short?4:3)
    if(front&&short){
      staffGlazing(e,a,a+W,n,1)
      loggias(e,a+W,b-W,n,2)
      staffGlazing(e,b-W,b,n,1)
    }else if(front){
      const X=side<0?b-W:a+W
      staffGlazing(e,side<0?a:X,side<0?X:b,n,2)
      loggias(e,side<0?X:a,side<0?b:X,n,1)
    }else{
      const width=(b-a)*.274
      const X=side<0?b-width:a+width
      staffGlazing(e,side<0?a:X,side<0?X:b,n,3,4.1,0xaebaca)
      dormStrip(e,'openBay',side<0?X:a,side<0?b:X,4.1,h-.013,1,n,0xcbd7de,.123)
      for(let j=0;j<n;j++){
        const y=4.1+j*3.095
        e.panel(a,b,y-.196,y+.099,cream,.337)
      }
    }
    for(const x of [a,b])e.bar(x-.138,x+.139,3.834,h+.089,cotton,.417,.023)
  }
  e.bar(0,w,h-.528,h+.153,cotton,.96,-.019,cotton,true)
  for(const x of [.382,w-.382])e.bar(x-.391,x+.391,.09,h+.174,cotton,.418,.026)
  if(!front){
    e.panel(w*.5-q-.128,w*.5+q+.128,4,h-.52,'terrazza',.149)
    e.panel(w*.5-.447,w*.5+.447,5.42,h-.627,'louver',.206,0xa7a89f)
  }
}
function crownLetter(s,char,h){
  // The C U H K silhouettes stand diagonally on framed white light boxes.
  // The sign is legible from the valley, edge-on from the drive below.
  const f=site(s.k,[...s.p(.142,1.611),-.933],s.y(0,0)+h)
  f.post(0,0,6.873,.232,.123,6.295,0xf8f5ef)
  for(const x of [-3.35,3.35])f.post(x,0,.109,.296,.013,6.316,cotton)
  for(let j=-2;j<=2;j++){
    f.post(1.39*j,-.286,.104,.123,-.091,6.213,metal)
    if(Math.abs(j)<2)f.post(1.39*j,-.997,.23,1.72,-.063,.219,metal)
  }
  for(const y of [.273,2.216,4.314,6.092])f.post(0,-.231,6.71,.143,y,y+.113,metal)
  glyph(f,char,-2.851,.369,.417,5.751,5.467,.433,0xa84c7e,0x813868,false,.949)
}
function flats(k){
  const dots=[
    [-776.428,-243.629,25.801,13.698,-.059],[-749.795,-301.351,25.15,13.894,-.016],
    [-722.091,-365.413,30.354,10.624,-.087],[-691.759,-422.732,31.12,10.838,-.022]
  ]
  for(let j=0;j<dots.length;j++){
    const [x,z,w,d,a]=dots[j]
    const y=j===3?k.at(...k.point(x,z,0,d/2+10.374,a))+1.802:k.at(x,z)
    const s=site(k,[x,z,a],y)
    const n=j?23:22,h=4.1+n*3.095,short=j<2
    const E=volume(s,0,0,w,d,-2.3,h,'porcelain','roof',0xffffff)
    const C=volume(s,0,short?d*.5+.372:d*.5+1.936,short?2.257:9.177,short?2.127:5.73,-2.18,
      h+(short?.137:2.673),'porcelain','roof')
    wings(E[1],w,n,h,short,true)
    wings(E[3],w,n,h,short,false)
    for(const i of [0,2])endWindows(E[i],n,h,short)
    const e=C[1]
    if(short){
      e.panel(.141,e.w-.143,4.06,h-.176,0x696867,.058)
      for(let i=0;i<n;i++){
        const y=4.1+i*3.095
        e.panel(.249,1.026,y+.325,y+2.984,'louver',.084,0x888b91)
        e.pane(1.084,e.w-.227,y+.349,y+2.382,0xa7a8ba,.122)
        e.panel(.16,e.w-.116,y+.064,y+.356,cotton,.162)
      }
      e.door(e.w*.5,1.904,3.074,.12,2,.228)
    }else{
      loggias(e,.311,3.066,n,1)
      staffGlazing(e,3.124,e.w-.348,n,2,4.1,0xd0daed)
      e.pane(3.166,e.w-.388,h,h+1.838,0xc3d8eb,.15,2)
      e.panel(.284,3.101,h-.028,h+1.837,0x364353,.149)
      for(const x of [.196,e.w-.201])e.bar(x-.182,x+.171,3.68,h+2.708,cotton,.863,.035)
      e.bar(0,e.w,h+1.819,h+2.738,cotton,1.03,.018,cotton,true)
      for(const face of [C[0],C[2]]){
        const x=face===C[0]?face.w-1.3:1.31
        face.pane(x-.512,x+.512,4.32,h+1.38,0xb9c7d1,.103,1,n)
      }
      e.door(e.w/2,e.w-2.71,3.03,.12,4,.19)
    }
    if(j===3){
      // Only the fourth slab stands high over the path approaching the door.
      const b=e.l,x=e.w*.5
      b.post(x,.776,e.w+.27,1.644,-2.2,.068,0x949392,concrete)
      b.patch(x,.786,e.w+.27,1.623,'granite',.088)
      for(let i=0;i<10;i++){
        const y=.067-.168*(i+1),z=1.759+.337*i
        b.post(x,z,e.w+.26,.338,-2.411,y,0x938e88,concrete)
        b.patch(x,z+.115,e.w+.251,.061,metal,y+.017)
      }
      for(const dir of signs){
        const u=x+dir*3.401
        for(let i=0;i<=4;i++)b.post(u,1.574+.844*i,.062,.066,-.161-.42*i,1.064-.42*i,metal)
        b.panel([u,.25],[u,1.589],1.019,1.098,metal)
        b.post(u,.192,.077,.079,.06,1.091,metal)
        k.quad(b.q(u,1.574,1.024),b.q(u,4.956,-.656),b.q(u,4.956,-.581),b.q(u,1.574,1.099),metal)
      }
      k.passage('Staff Residence 4 steps',b.q(x,.64,.095),b.q(x,1.53,.092),b.q(x,4.932,-1.594),b.q(x,5.573,-1.76))
    }
    parapet(s,rectCorners(0,0,w,d),h,cream,.26,.542)
    const H=h+2.25
    s.post(0,1.62,6.41,6.11,h,H,0xc3bdb2,0xb4b5aa)
    roofPlant(s,-w*.37,-2.43,5.05,3.5,h+.41,2)
    crownLetter(s,'CUHK'[j],H)
    const g=site(k,[x,z,a])
    g.patch(0,.3,w+6.5,d+13.7,'banded',.128)
    g.patch(0,d*.5+6.73,6.23,4.83,'ash',.141)
    for(const i of signs){
      g.planter(i*w*.351,d*.5+3.74,w*.17,1.62,.34)
      g.tree(i*w*.374,d*.5+4.83,2.75,.46)
      g.light(i*4.13,d*.5+5.15,4.26)
    }
    k.flush('Staff Residence '+(j+1)+' · '+('CUHK'[j])+' and garden court')
  }
}

// From the stair and the upper paving the same facade shows 15 slab
// edges. The fifteenth is the cap below the two roof screens. The rails
// alternate half a bay. The depth of the returns is an estimate.
function fifth(k){
  const s=site(k,[-602.291857,-415.619857,.0105],upperPlaza)
  const w=28.482,d=15.36,n=15,dy=3.0164,first=7.685,h=first+14*dy+.293
  const E=volume(s,0,0,w,d,4.204,h,'porcelain','roof',0xffffff,true)
  const lobby=volume(s,-.281,-.922,w-1.234,d-1.93,-2.93,4.224,'basalt')
  const f=lobby[1]
  f.curtain(.168,4.164,1,1.4,{left:6.127,trim:0x3f4042,light:0,band:.13,
    openings:[f.doorCut(8.981,4.41,2.896,.122)]})
  f.door(8.981,4.41,2.896,.122,4,.287,false)
  f.bar(1.987,6.705,.022,4.19,0xf2f2ef,.352,-.033)
  f.panel(3.731,4.342,1.371,1.879,'basalt',.363)
  for(const x of [6.151,11.851,17.51,25.152])
    f.bar(x-.466,x+.47,.045,4.173,0xeee9e5,.443,-.016)
  for(const [u,v] of [[6.667,6.739],[11.25,11.324]])f.bar(u,v,1.144,2.734,0xba8d55,.093,.383)
  const e=E[1],W=w/4
  for(let j=-1;j<n;j++){
    const y=first+j*dy
    if(j<n-1){
      dormStrip(e,'openBay',.06,w-.06,y,y+dy,8,1,0xe2e4e4,.095)
      for(let i=0;i<4;i++){
        const x=W*(i+.5)
        e.panel(x-.684,x+.684,y,y+dy,'louver',.235,0xb0b0a7)
        for(const dir of signs)e.bar(x+.715*dir-.054,x+.715*dir+.054,y,y+dy,cream,.355,.024)
        if(i>0){
          const X=W*i,r=.883
          // Frosted fin with a rounded top edge at the shared balcony.
          e.l.panel([X,.259],[X,1.237],y+.039,y+dy-.199,0xd2e2e4)
          e.l.panel([X,1.237],[X,2.12],y+.039,y+dy-.199-r,0xbad1d6)
          for(let a=0;a<7;a++){
            const arc=i=>e.l.q(X,1.237+r*Math.cos(i*pi/14),y+dy-.199-r+r*Math.sin(i*pi/14))
            k.triangle(e.l.q(X,1.237,y+dy-.199-r),arc(a),arc(a+1),0xbad1d6)
          }
        }
      }
    }
    if(j<0)continue
    const wave=t=>Math.asin(.923*Math.cos(t*8*pi+j*pi))/1.176
    const depth=t=>1.581+.539*wave(t)
    const q=e.l.q,pt=(t,a,r=0)=>q(t*w,depth(t)+r,y+a),cap=j===n-1
    for(let i=0;i<96;i++){
      const u=i/96,v=(i+1)/96
      const hue=wave(u)>.38?0xa6c2c8:wave(u)<-.38?0x425968:0x678290
      const row=(lo,hi,c,r=0)=>k.quad(pt(u,lo,r),pt(v,lo,r),pt(v,hi,r),pt(u,hi,r),c)
      row(-.271,.27,0xfdfefe)
      for(const a of [-.271,.27])k.quad(q(u*w,0,y+a),pt(u,a),pt(v,a),q(v*w,0,y+a),a<0?0xecebea:0xabb1b9)
      if(cap)continue
      row(.268,.321,0xceced4,-.033)
      row(.321,1.165,hue,-.037)
      row(1.164,1.233,0xfdfaf9,-.012)
      if(i%3===0)k.quad(pt(u,.266,-.018),pt(u+.0016,.266,-.018),pt(u+.0016,1.17,-.018),pt(u,1.17,-.018),0xf8f8f7)
    }
    for(const [x,t] of [[0,0],[w,1]]){
      e.l.panel([x,.01],[x,depth(t)],y-.271,y+.271,0xfdfefe)
      if(!cap){
        e.l.panel([x,.01],[x,depth(t)],y+.265,y+1.165,0x67808d)
        e.l.panel([x,.01],[x,depth(t)],y+1.165,y+1.234,milk)
      }
    }
  }
  for(const j of [0,2,3])E[j].windows(first-dy+.135,h-.391,n,{bay:3.67,margin:1.51,dep:.211,width:j===3?.45:.317,height:.442,relief:false})
  parapet(s,rectCorners(0,0,w,d),h,concrete,.241,1.153)
  // Fins change direction every bay. Their slotted pattern belongs
  // to the roof of this building and is legible across both colleges.
  const top=volume(s,0,0,w-.167,d-.116,h+1.063,h+5.844,'waveScreen','roof')
  const vent=volume(s,.566,-2.768,10.232,7.48,h+5.842,h+9.74,'waveScreen','roof')
  for(const t of [top,vent]){
    for(const side of t){
      const lower=t===top?h+1.061:h+5.84,roof=t===top?h+5.849:h+9.759
      for(const y of [lower,roof])side.bar(0,side.w,y-.044,y+.06,0xe3e4e1,.119,-.034)
      for(let j=0;j<Math.round(side.w/4.119);j++){
        const x=.05+(side.w-.099)*j/Math.round(side.w/4.119)
        side.bar(x-.049,x+.049,lower,roof,0xf1f1ed,.119,-.035)
      }
    }
  }
  // The black return stops just before the width of the lobby.
  const canopy=volume(s,4.853,7.691,39.092,5.326,4.094,6.284,'walkStone','walkStone',0xffffff,true)
  canopy[1].panel(.01,8.819,4.082,6.286,'courtStone',.087)
  for(const [i,u] of [-14.037,-7.467,.964,7.029,10.218,16.192,23.654].entries()){
    volume(s,u,9.547,i===1?1.37:.839,1.531,-1.93,4.235,i<2?'courtStone':'walkStone')
    s.diffuser(u+1.846,8.241,4.087,.13,.141,4.487,3.994,.37)
  }
  s.rail([-14.544,10.117],[24.291,10.117],6.329,1.095,0xd1d2d4,2.047)
  s.post(19.288,7.753,9.834,4.364,6.28,6.395,0x76795f)
  s.patch(19.288,7.753,9.795,4.313,'sprig',6.416)
  k.flush('Staff Residence 5 · alternating wave balconies')
}
function facultyWalk(k){
  const g=site(k,origin)
  // South-west entry: vehicular forecourt, curving hedge and shuttle shelter.
  const s=site(k,staffAxis)
  asphalt(g,staffRoad,8.41,.216,'edge',true)
  g.patch(-629,-410,28.74,8.89,'asphalt',.165,0xf0ecee,-.06)
  duanStreet(k,s)
}

// The stone gateway stands across the drive west of the turning loop.
// The centre span is taller and its lintel is recessed on both faces.
function upperGate(k){
  const s=site(k,gateFrame,gateLevel),g=site(k,gateFrame)
  const stone=0xbab7b0,trim=0xcac6bc
  forecourt(g)
  checkpoint(g)
  stonePortal(k)
  crossing(g,11.448,25.36,10.97,3.541,-.396,13)
  crossing(g,-12.521,24.676,7.46,3.273,.139,9)
  mealLockers(g)
  // The name tablet and the scooter strip face out across the junction.
  // Their long edges follow the toe of the grassy bank, not the building.
  const lawn=site(k,[...g.p(15.858,4.019),g.angle+.094],gateLevel)
  lawn.patch(0,.197,7.476,1.458,'granite',.146)
  lawn.post(0,-.52,6.934,1.041,-1.112,2.955,stone,trim)
  lawn.post(0,-.534,7.105,1.182,-1.113,.522,0x9e9a95,trim)
  lawn.panel([-3.467,.006],[3.467,.006],1.559,1.574,0x948e87)
  const tablet=edge(lawn,[-3.461,.012],[3.461,.012])
  const name='香港中文大学（深圳）'
  for(let i=0;i<name.length;i++){
    const start=.429+.629*i
    raised(tablet,name[i],start,start+(i===6||i===9?.293:.528),i===2?1.593:1.829,
      2.435,.004,.064,0x986c29,0x5e4221,600)
  }
  raised(tablet,'The Chinese University of Hong Kong, Shenzhen',.414,6.579,.887,1.233,
    .014,.046,0x946929,0x66491c,600)
  for(let i=0;i<5;i++){
    const x=1.481*i-2.962
    lawn.post(x,.344,1.494,.798,-.539,.461,0x88857d,0x829041)
    flowers(lawn,x,.299,1.681,1.074,.672,16,[0x53652a,0x809040,0x68743a,0x6f8137])
  }
  upperBank(g)
  for(const [u,v,r] of [[35.91,24.714,4.1],[36.201,29.738,4.83],[37.543,34.89,4.44]])
    g.tree(u,v,r,.479,2)
  const sidewalk=[[7.03,6.092],[9.491,5.936],[17.63,14.57],[21.401,19.232],[24.641,26.26],
    [26.493,31.421],[20.43,33.091],[17.759,25.034],[14.444,18.211],[8.69,11.92],[6.303,9.668]]
  s.patch(14.988,11.969,13.418,2.697,'granite',.126,0xffffff,.831)
  g.fill(sidewalk,'granite',.268)
  g.path([[10.13,7.566],[19.736,18.207],[22.79,24.142],[24.17,28.491]],2.551,'ash',.286)
  for(const [a,b] of [[[10.93,6.569],[20.829,17.501]],[[20.829,17.501],[23.96,23.7]],[[23.96,23.7],[25.44,28.512]]]){
    g.kerb(a,b,.264,.11,.472,concrete,milk)
    const n=Math.round(k.dist(a,b)/1.2)
    for(let j=0;j<n;j++){
      const u=a[0]+(b[0]-a[0])*(j+.5)/n+.56,v=a[1]+(b[1]-a[1])*(j+.5)/n-.54
      flowers(g,u,v,1.79,1.47,.609,17,[0x597e35,0x92ac50,0x96a840,0x627736])
    }
  }
  parkedBikes(g,[10.612,8.136],[19.271,17.681],16,.287,6,[8])
  parkedBikes(g,[20.132,19.162],[22.451,23.464],7,.288,32,[3])
  parkedBikes(g,[23.187,25.412],[23.93,28.192],4,.288,10)
  for(let j=0;j<5;j++)g.post(17.769+j*.582,20.913+j*1.24,.302,.312,.16,.801,0xb9b6b1,milk,.89)
  const mast=site(k,[...g.p(28.811,22.297),g.angle],g.y(28.811,22.297))
  mast.base(arc(0,0,.44,.44,0,pi*2,10),-.51,17.1,0xc2a038)
  for(let j=0;j<3;j++){
    const h=13.36+1.75*j
    mast.base(arc(0,0,1.12,1.12,0,pi*2,12),h,h+.185,metal)
    for(let i=0;i<4;i++){
      mast.post(.82*Math.cos(i*pi/2),.82*Math.sin(i*pi/2),.23,.18,h+.08,h+1.36,concrete)
    }
  }
  mast.post(0,0,.098,.081,16.9,20.19,metal)
  k.flush('Upper campus · stone portal and staffed entry')
}
export function faculty(k){
  k.art.area('Faculty residences')
  flats(k)
  fifth(k)
  facultyWalk(k)
  upperGate(k)
}
