// Residences 1–5 and the upper entrance. Four rooftop letters read
// from south-west to north-east along the road beside the wooded slope.
import {flowers} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
import {site,pi,signs,arc,rectCorners} from './site.js'
import {volume,parapet,edge,roofPlant,milk,metal,frame,concrete} from './envelope.js'
import {duanStreet} from './duan-street.js'
import {glyph} from './lettering.js'
import {dormStrip} from './shaw.js'
import {origin,asphalt,crossing} from './streetscape.js'
import {forecourt} from './upper-entry.js'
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
    [-780.9,-250.67,25.83,14.2,-.039],[-754.6,-311.4,24.89,14.22,-.026],
    [-726.73,-374.1,29.9,11.25,.01],[-695.5,-428.83,30.97,11.22,-.032]
  ]
  for(let j=0;j<dots.length;j++){
    const [x,z,w,d,a]=dots[j],y=k.at(x,z),s=site(k,[x,z,a],y)
    const n=22,h=4.1+n*3.095,short=j<2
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

// A rounded sawtooth plan alternates direction at every storey.
// The face is open behind the glass parapet.
function fifth(k){
  const s=site(k,[-601.59,-422.52,-.029],96.37)
  const w=30.27,d=16.34,h=53.48
  const E=volume(s,0,0,w,d,4.33,h,'porcelain','roof',0xffffff,true)
  const lobby=volume(s,0,-1.2,w-2.83,d-2.36,-2.93,4.38,'basalt')
  lobby[1].curtain(.18,4.2,1,1.93,{left:3.49,trim:metal,light:0,band:.16,
    openings:[lobby[1].doorCut(7.747,4.805,3.193,.122)]})
  lobby[1].door(7.747,4.805,3.193,.122,4,.287,false)
  lobby[1].bar(.084,3.49,.02,4.062,0xf2f2ef,.357,-.033)
  lobby[1].panel(1.755,2.517,1.361,1.997,'basalt',.363)
  for(const x of [4.383,10.914,16.21,20.525,26.078])
    lobby[1].bar(x-.373,x+.373,.045,4.13,0xf6f6f4,.416,-.018)
  const e=E[1],n=14,dy=(h-4.64)/n,W=w/4
  for(let j=0;j<n;j++){
    const y=4.61+j*dy
    dormStrip(e,'openBay',.06,w-.06,y,y+dy,8,1,0xe7ecf0,.095)
    for(let i=0;i<4;i++){
      const x=W*(i+.45)
      e.panel(x-.66,x+.66,y,y+dy,'louver',.235,0xbdbec0)
      e.bar(x-.76,x-.672,y,y+dy,cream,.44,.024)
    }
    const q=e.l.q
    // Shallow radii soften a folded edge. Each row steps half a bay
    // to leave the side screens in shade below the next projecting slab.
    const wave=t=>Math.asin(.958*Math.cos(t*8*pi+(j+.182)*pi))/1.28
    const f=t=>2.273+1.412*wave(t)
    for(let i=0;i<64;i++){
      const u=i/64,v=(i+1)/64
      const pt=(t,h,s=0)=>q(t*w,f(t)+s,h+y)
      const hue=wave(u)>.3?0x7298a6:wave(u)<-.35?0x3c515e:0x4c6d79
      for(const [lo,hi,c,r] of [[-.387,.214,0xfdfefe,0],[.213,.252,0xd5dddf,-.089],
        [.251,1.125,hue,-.112],[1.126,1.198,0xfbfcfc,-.092]]){
        k.quad(pt(u,lo,r),pt(v,lo,r),pt(v,hi,r),pt(u,hi,r),c)
      }
      for(const a of [-.385,.21])k.quad(q(u*w,0,y+a),pt(u,a),pt(v,a),q(v*w,0,y+a),a<0?0xf3f4f5:0xadb3b8)
      if(i%2===0)k.quad(pt(u,.146,-.076),pt(u+.002,.146,-.076),pt(u+.002,1.151,-.076),pt(u,1.151,-.076),0xf6f6f4)
    }
    for(const [x,t] of [[0,0],[w,1]]){
      e.l.panel([x,.01],[x,f(t)],y-.387,y+.218,0xfdfefe)
      e.l.panel([x,.01],[x,f(t)],y+.212,y+1.162,0x587b83)
    }
  }
  for(const j of [0,2,3])E[j].windows(4.78,h-.31,n,{bay:3.83,margin:1.49,dep:.211,width:j===3?.47:.32,height:.43,relief:false})
  parapet(s,rectCorners(0,0,w,d),h,concrete,.241,1.68)
  e.panel(0,w,h-.17,h+1.77,'screen',.05,0xe7eaed)
  roofPlant(s,0,-2.69,14.92,4.57,h+.96,4)
  const canopy=volume(s,5.457,9.25,43.16,5.72,3.732,5.927,'granite','granite',0xffffff,true)
  canopy[1].panel(.01,8.092,3.72,5.939,'basalt',.087)
  for(const [i,u] of [-15.461,-8.518,-.193,8.872,15.301,19.516,26.37].entries()){
    volume(s,u,11.41,i===1?1.125:.817,1.376,-1.93,3.95,i<2?'basalt':'granite')
    s.diffuser(u+1.87,9.74,3.724,.136,.143,4.422,3.116,.37)
  }
  s.rail([-15.69,11.83],[26.779,11.83],5.957,1.106,0xcbcfd2,2.103)
  s.post(17.496,8.256,16.813,4.378,5.954,6.122,0x796e62)
  s.patch(17.496,8.256,16.727,4.332,'sprig',6.162)
  k.flush('Staff Residence 5 · alternating wave balconies')
}
function facultyWalk(k){
  const g=site(k,origin)
  // South-west entry: vehicular forecourt, curving hedge and shuttle shelter.
  const s=site(k,[-700.21,-299.49,-1.243])
  asphalt(g,[[-733.16,-210.06],[-732.95,-213.973],[-732.5,-217],[-720,-254],[-704.2,-298.58],[-674,-387],[-638,-408]],8.41,.216,'edge',true)
  g.patch(-629,-410,28.74,8.89,'asphalt',.165,0xf0ecee,-.06)
  duanStreet(k,s)
}

// The stone gateway stands across the drive west of the turning loop.
// The centre span is taller and its lintel is recessed on both faces.
function upperGate(k){
  const loc=[-476.37,-337.58,-2.157]
  const s=site(k,loc,85.13),g=site(k,loc)
  const stone=0xbab7b0,trim=0xcac6bc
  forecourt(g)
  k.art.area('Upper Gate · stone gateway')
  for(const j of signs){
    for(const [x,h] of [[5.68,9.42],[11.44,7.73]]){
      s.post(x*j,0,1.016,1.19,-.43,h,stone,trim)
      s.post(x*j,0,1.12,1.35,-.24,.51,trim)
      s.post(x*j,0,.93,1.074,h,h+.17,stone)
      for(const v of signs){
        s.post(x*j,v*.684,.81,.42,h-1.84,h-.863,stone)
        s.post(x*j,v*.909,.83,.119,h-1.39,h-.28,trim)
        s.panel([x*j-.493,v*.601],[x*j+.491,v*.601],5.28,5.306,0x8e8b86)
      }
    }
    s.post(j*8.58,0,5.69,.87,5.11,6.26,stone,trim,0,true)
    for(const y of [5.14,6.08])s.post(j*8.58,0,5.72,1.039,y,y+.168,trim)
  }
  s.post(0,0,10.73,.848,5.08,8.04,stone,stone,0,true)
  for(const y of [5.06,7.055,7.96])s.post(0,0,10.81,1.01,y,y+.263,trim)
  for(const y of [5.37,7.342])s.post(0,0,10.76,.94,y,y+.538,0xb5b3ab)
  for(const v of signs){
    for(let i=-3;i<4;i++)s.panel([i*1.41-.01,.518*v],[i*1.41+.01,.518*v],7.09,8.18,0x8a8880)
    s.sign([-4.04*v,.457*v],[4.04*v,.457*v],5.93,7.024,'禮　約　文　博','',{fg:'#544f4f',serif:true,font:'500'})
  }
  // The guard booth and the raised barrier arms flank the median.
  const a=site(k,[...g.p(0,-16.45),g.angle],g.y(0,-16.45))
  a.post(0,0,2.17,8.92,-.41,.437,0x888a88,stone)
  const C=volume(a,0,0,1.83,4.01,.445,3.43,'basalt','zinc')
  for(const e of C)e.curtain(1.31,3.19,1,1.07,{trim:metal,light:0,band:.12})
  a.post(0,0,2.26,4.51,3.43,3.68,dark)
  for(const j of signs){
    a.post(.78*j,3.06*j,.48,.58,.42,1.43,0xefb348,metal)
    a.post(j*1.12,3.06*j,.101,.134,1.14,4.46,milk)
    for(let i=1;i<6;i++)a.post(j*1.12,3.06*j,.119,.155,1.031+i*.56,1.223+i*.56,0xc73e35)
    a.post(.74*j,3.85*j,.155,.154,.43,2.02,dark)
    a.post(.74*j,3.85*j,.432,.238,1.72,2.19,dark)
  }
  crossing(g,.04,6.24,10.04,3.59,pi/2)
  for(let j=0;j<6;j++){
    const z=-8.58-j*3.48
    g.post(-7.41,z,.29,3.41,-.43,2.67,0xd5be82)
    g.panel([-7.24,z+1.64],[-7.24,z-1.65],.724,2.28,0xf6e8cc)
    g.panel([-7.23,z+1.63],[-7.23,z-1.64],1.959,2.24,0xc98a41)
    g.panel([-7.222,z+1.37],[-7.222,z+.34],.923,1.81,j%2?0xcaa678:0xd0cc93)
    for(let i=0;i<6;i++)g.panel([-7.222,z+.12],[-7.222,z-1.24],.964+.141*i,.994+.141*i,0x967d5a)
  }
  // The name tablet and the scooter strip face out across the junction.
  // Their long edges follow the toe of the grassy bank, not the building.
  const lawn=site(k,[...g.p(14.943,6.182),g.angle+.687],85.13)
  lawn.patch(.032,.683,9.269,1.422,'granite',.132)
  lawn.post(.093,-.611,8.91,1.211,-1.112,2.86,stone,trim)
  lawn.sign([-4.064,.027],[4.23,.027],.65,2.456,'香港中文大学（深圳）','The Chinese University of Hong Kong, Shenzhen',{fg:'#826532',serif:true})
  for(let i=0;i<4;i++){
    lawn.planter(2.202*i-3.158,.628,2.231,1.025,.283)
    flowers(lawn,2.197*i-3.14,.593,2.23,.934,.779,14)
  }
  for(const [u,v,r] of [[14.51,-2.93,2.12],[17.68,1.789,2.17],[23.12,5.26,2.36],[28.21,8.443,1.783],
    [33.76,12.33,2.13],[47.31,24.7,3.871],[35.951,29.078,4.094]]){
    g.tree(u,v,r,.577,3)
  }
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
