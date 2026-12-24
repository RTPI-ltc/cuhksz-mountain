// North court, VR 182, 190–192. Horizontal positions derived separately
// at the upper and lower paving datums. The broad stair faces the wave
// balconies of Staff Residence 5. Landing and rail dimensions are estimated.
import {signs,pi,smooth} from './site.js'
import {edge,volume,metal,concrete,frame,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {beam} from './spatial.js'
import {groundcover} from './border.js'

const dark=0x38373f,ink=0x2d2a2d,porcelain=0xe4e4df,granite=0xc6c5c5,warm=0xb96e4d
const x0=10.112,z0=5.561,wide=8.456,top=4.736,end=-12.287
const L=x0-wide/2,R=x0+wide/2

function mainStair(l){
  const {k,q,post,patch}=l
  const total=33,base=.114,rise=(top-base)/total
  const run=.376,landing=(z0-end-run*total)/3
  let first=0,z=z0
  const soffit=z=>z< -5.779?2.831:-.735
  const rail=(x,a,b,t,h)=>{
    beam(k,q(x,a,t+.96),q(x,b,h+.96),.108,.089,0x804338)
    beam(k,q(x,a,t+.894),q(x,b,h+.894),.054,.051,0x343236)
    const n=Math.max(1,Math.round((a-b)/1.028))
    for(let i=0;i<=n;i++){
      const u=(i+.07)/(n+.132),y=t+(h-t)*u
      post(x,a+(b-a)*u,.034,.041,y-.071,y+.932,0x545155)
    }
  }
  const steps=[q(10.036,7.951,base)]
  l.post(x0,-8.153,wide+.53,4.611,2.741,2.841,0xe6e5df,milk,0,true)
  for(const x of [7.813,10.211,12.761])l.diffuser(x,-7.861,2.728,.192,.151,4.88,2.621,.75)
  for(const count of [9,8,8,8]){
    const start=base+rise*first,h=start+rise*count,v=z-run*count
    for(let j=0;j<count;j++){
      const H=start+(j+1)*rise,u=z-(j+.5)*run
      post(x0,u,wide,run+.003,soffit(u),H-.016,0xdadbd9,granite,0,u< -5.779)
      patch(x0,u,wide,run,'limestone',H)
      patch(x0,u+run*.364,wide-.018,.044,0xf7f4e9,H+.012)
      patch(x0,u+run*.219,wide-.015,.019,0x80776a,H+.009)
    }
    const last=first+count===total
    steps.push(q(x0,z-.019,start+rise),q(x0,v+.024,h))
    if(!last){
      post(x0,v-landing/2,wide,landing+.005,soffit(v-landing/2),h-.017,concrete,granite,0,v< -5.7)
      patch(x0,v-landing/2,wide,landing,'limestone',h)
    }
    for(const m of signs){
      const r=x0+m*1.473
      rail(r,z-.014,v+.017,start+.084,h+.028)
      if(!last)rail(r,v,v-landing,h+.018,h+.018)
      const x=x0+m*(wide*.5+.138)
      post(x,(v+z)*.5,.339,z-v+.003,soffit(v+.01),start+.833,dark,ink,0,true)
      beam(k,q(x,z,start+.921),q(x,v,h+.921),.336,.207,ink)
      const a=x-m*.172
      k.quad(q(a,z,start+.67),q(a,v,start+.67),q(a,v,h+.926),q(a,z,start+.926),dark)
      const b=x+m*.172
      k.quad(q(b,z,start+.618),q(b,v,start+.618),q(b,v,h+.913),q(b,z,start+.913),dark)
      if(!last)post(x,v-landing*.5,.351,landing+.017,soffit(v-landing*.5),h+1.012,dark,ink,0,true)
    }
    first+=count
    z=v-landing
  }
  steps.push(q(x0,end-2.281,top))
  k.passage('North court · four flights to Staff Residence 5',...steps)
  // Rails above the retaining walls at the top of the stair.
  for(const m of signs){
    const x=x0+m*(wide*.5+.217)
    post(x,end-.42,.411,1.173,top-.357,top+1.153,ink)
  }
}

function planter(s,P,trees,b=.116){
  const poly=smooth(P,4),o=s.k.mid(P)
  const offset=t=>poly.map(([x,z])=>[x+(o[0]-x)*t,z+(o[1]-z)*t])
  s.base(poly,b-.073,b+.512,0x984a33,warm)
  s.base(offset(.101),b+.503,b+.677,0xa35942)
  const bed=offset(.106)
  if(s.k.indoorBed){
    // The cropped shrubs stand inside the raised teak rim, including
    // where the terrace runs over the market. Record their actual extent
    // and exact top elevation, separately from grade-level planting.
    const span=i=>{
      const v=bed.map(p=>p[i]),a=Math.min(...v),b=Math.max(...v)
      return [(a+b)/2,b-a+.001]
    }
    const [x,w]=span(0),[z,d]=span(1)
    s.k.indoorBed(s,x,z,w,d,b+.699)
  }
  s.fill(bed,'hedge',b+.699,0xd1db86)
  s.fill(poly,'timber',b+.519,0xf8deca)
  // Closely spaced teak uprights trace the full curve at hand height.
  for(let i=0;i<poly.length;i++){
    const p=poly[i],q=poly[(i+1)%poly.length]
    const n=Math.ceil(s.k.dist(p,q)/.147),parallel=Math.atan2(q[1]-p[1],q[0]-p[0])
    for(let j=0;j<n;j++){
      const mix=(a,b)=>a+(b-a)*(j+.5)/n
      s.post(mix(p[0],q[0]),mix(p[1],q[1]),.016,.021,b+.033,b+.494,0x733a27,0x8c452f,parallel)
    }
    const x=p[0]*.79+o[0]*.21,z=p[1]*.79+o[1]*.21
    groundcover(s,x,z,.577,.538,.598,7,b+.701)
    const u=(x+q[0]*.79+o[0]*.21)/2,v=(z+q[1]*.79+o[1]*.21)/2
    groundcover(s,u,v,.644,.626,.55,6,b+.688)
    if(i%2===0)groundcover(s,x*.753+o[0]*.247,z*.753+o[1]*.247,.956,.957,.664,8,b+.689)
  }
  for(const [i,[x,z,size]] of trees.entries()){
    s.tree(x,z,size,.453+i*.111,5,b+.676)
    if(size>2.417)for(let j=0;j<3;j++){
      const a=j*pi*2/3+.251
      beam(s.k,s.q(x+.837*Math.sin(a),z+.837*Math.cos(a),b+.584),s.q(x,z,b+2.621),.047,.047,0x67523c)
    }
  }
}

function lamp(s,x,z,y=.112){
  s.post(x,z,.146,.125,y-.011,y+3.978,0x858385)
  for(const m of signs){
    s.post(x+.098*m,z,.041,.083,y+.788,y+3.76,milk)
    s.post(x,z+.085*m,.097,.046,y+2.781,y+3.679,0xf7fbfc)
  }
  s.post(x,z,.232,.228,y+3.785,y+4.074,0x86898b)
  s.post(x,z,.23,.236,y-.021,y+.185,0x565352)
}

export function courtPlanting(s,l){
  // Raised planters flare round the foot of each stair cheek.
  planter(l,[[-6.821,-5.781],[4.792,-5.956],[5.26,4.47],[2.171,4.338],[-1.138,2.84],
    [-4.746,2.794],[-9.012,3.127],[-12.718,1.241],[-13.093,-4.331]],[[-3.261,.987,2.49],[-11.24,-.296,1.832]])
  planter(l,[[14.932,-5.675],[25.945,-5.693],[27.524,-3.155],[26.104,.459],[21.336,1.043],
    [17.484,3.614],[14.97,4.678]],[[17.936,-1.122,2.788],[23.927,-2.574,2.079]])
  planter(l,[[19.911,16.977],[23.307,12.417],[25.528,8.382],[25.66,6.339],[29.116,4.995],
    [29.23,13.721],[26.149,16.94]],[[26.98,8.628,2.451],[23.656,15.007,2.182]])
  planter(l,[[-31.568,-5.721],[-31.286,10.713],[-28.986,8.717],[-27.979,-1.125],[-29.166,-4.842]],
    [[-29.706,1.133,2.584],[-29.654,6.61,1.966]])
  planter(l,[[15.181,23.436],[20.468,20.978],[26.496,20.531],[27.998,23.105],[22.914,23.649],
    [18.937,24.351]],[[18.344,23.176,2.242],[23.734,22.035,1.625]])
  planter(l,[[6.291,31.984],[6.842,29.929],[8.331,29.164],[10.848,29.202],[11.558,31.778]],
    [[8.97,30.381,1.382]])
  planter(l,[[-32.052,29.678],[-29.013,25.806],[-25.376,24.119],[-20.617,25.669],[-18.029,30.266],
    [-22.83,31.313],[-30.91,31.367]],[[-26.682,27.682,2.528],[-21.019,28.552,1.615]])
  for(const [x,z] of [[-2.444,3.366],[16.787,3.327],[24.071,12.901],[-27.232,3.294],
    [20.143,22.176],[24.692,-4.13],[-25.66,24.746]])lamp(l,x,z)
  // On the upper level, a long, low timber seat flows into the planted
  // edge along the void. There is a clear approach from the north lobby.
  planter(s,[[16.913,-22.054],[20.148,-22.833],[25.313,-20.806],[30.493,-17.571],[32.438,-13.598],
    [33.428,-9.981],[35.113,-5.082],[39.436,-4.013],[39.521,-1.357],[36.587,.079],
    [34.657,2.583],[31.693,2.091],
    [31.441,-6.756],[25.933,-6.027],[16.056,-9.38],[15.687,-16.677]],
    [[18.641,-19.263,2.639],[22.233,-17.449,1.788],[27.233,-11.181,2.478],[32.194,-6.556,2.412],[37.037,-2.132,1.965]])
  lamp(s,32.336,3.109,.147)
  lamp(s,25.269,-17.84,.732)
  lamp(s,19.912,-24.399,.145)
  lamp(s,32.745,-1.816,.799)
}

function facade(l,a,b,options={}){
  const e=edge(l,a,b),w=e.w
  // The upper dark stone parapet, narrow white fascia and shaded
  // glazing under it are continuous around both sides of the courtyard.
  e.panel(.029,w-.04,.03,4.728,'basalt',.034)
  if(w>2.1)e.curtain(.179,3.013,1,1.462,{left:.074,right:w-.061,d:.134,trim:frame,band:.207,light:0,
    openings:options.openings})
  e.bar(.019,w-.018,3.081,3.668,porcelain,2.155,-.034,milk,true)
  if(options.recess){
    e.bar(.012,w-.011,3.624,4.682,ink,2.16,-.023,0xbeb9b7,true)
    e.l.patch(w*.5,1.121,w-.05,2.323,'mosaic',4.734)
    e.bar(.012,w-.011,4.681,5.926,ink,.324,1.817,dark,true)
    e.panel(.02,w-.02,4.746,5.918,'basalt',1.797)
  }else if(options.above){
    // The return under A supports its study room. Stop the parapet
    // at the room outline instead of punching up through the desks.
    const [a,b]=options.above
    e.bar(.012,w-.011,3.624,4.519,ink,2.16,-.023,dark,true)
    e.bar(a,b,4.508,5.926,ink,2.16,-.023,dark)
    e.panel(a,b,3.657,5.923,'basalt',2.163)
    if(a>.019)e.panel(.02,a,3.657,4.504,'basalt',2.163)
    if(b<w-.019)e.panel(b,w-.02,3.657,4.504,'basalt',2.163)
  }else e.bar(.012,w-.011,3.624,5.926,ink,2.16,-.023,dark,true)
  if(!options.above)e.panel(.02,w-.02,3.657,5.923,'basalt',2.163)
  e.panel(.032,w-.03,3.087,3.621,'porcelain',2.142)
  if(!options.open){
    const n=Math.ceil(w/7.5)
    for(let i=0;i<=n;i++){
      const x=.29+(w-.58)*i/n
      e.bar(x-.204,x+.205,.017,3.169,0x615d5d,.512,1.554)
      e.l.diffuser(x,1.242,3.064,.168,.171,4.751,3.032,.35)
    }
  }
  return e
}
export function plazaDeck(k,s,l,wells=[]){
  // Independent perimeter coordinates avoid filling the light court
  // with a single slab. Edge of the upper walk is a full floor higher.
  const west=[[-130.84,15.84],[-70.4,43.13],[-35.817,43.13],
    [-35.817,33.06],[-67.42,33.06],[-67.42,9.52],[-35.817,9.52],[-35.817,-10.347],[-67.72,-44.83],[-114.863,-1.288]]
  const east=[[31.901,-10.287],[31.901,26.687],[13.899,26.687],[13.899,34.106],[4.089,34.106],
    [4.089,44.27],[67.19,44.27],[70.373,41.972],[70.38,36.178],[85.888,43.576],[93.769,27.43],[96.006,26.403],[95.83,16.88],[95.93,-14.79],
    [102.25,-22.12],[102.7,-47.38],[36.74,-56],[-5.29,-57.69],[-5.29,-10.287]]
  const back=[[-35.817,-10.347],[-5.29,-10.287],[-5.29,-58.223],[-52.01,-41.46],[-67.72,-44.83]]
  const notch=13.586
  for(const P of [west,east,back]){
    // Clip a rectangular notch in the rear ledge at the head of the flight.
    if(P===east)P.push([L-.26,-10.287],[L-.26,-notch],[R+.26,-notch],[R+.26,-10.287],
      [16.116,-10.287],[16.116,-20.394],[30.276,-20.394],[30.276,-10.287])
    if(P===east&&wells.length){
      const holes=wells.map(r=>r.map(s.uv))
      // A solid upper block would bridge the return stair in C and
      // obstruct the daylight well outside CB105.
      s.base(P,-22.441,-6.315,ink,ink)
      for(let i=0;i<P.length;i++)s.panel(P[i],P[(i+1)%P.length],-6.327,-.582,ink)
      piercedPlan({...s,landscaped:true},P,holes,.124,'mosaic',.712,ink)
    }else{
      s.base(P,-14.368,0,ink,0xb4b0ae)
      s.fill(P,'mosaic',.124)
    }
  }
  s.patch(-81.5,11,22.72,25.8,'mosaic',.132)
  l.post(-1.936,11.193,67.787,45.969,-7.16,-.071,0x797a77)
  l.patch(-1.936,11.193,67.782,45.956,'banded',.09)
  l.post(x0,-10.479,wide+.596,6.313,-5.15,.036,0x6c6c6b)
  // Public room behind the western glazing. The short returns retain
  // their solid backs. The long centre span has a genuine threshold.
  facade(l,[-35.763,34.081],[-35.763,33.041],{open:true,recess:true})
  facade(l,[-35.763,9.542],[-35.763,-10.271],{open:true,recess:true})
  facade(l,[-35.744,-10.267],[L-.412,-10.267])
  facade(l,[31.872,-10.218],[31.872,26.632],{open:true,above:[.012,35.471]})
  facade(l,[31.864,26.642],[13.881,26.642],{above:[4.339,17.969]})
  facade(l,[13.88,26.671],[13.88,34.047],{open:true,openings:[[1.47,5.607,.173,2.693]]})
  // Grass roof inside the lower corner of the orange residence. The
  // elevated promenade is protected on both sides of the opening.
  for(const [x,z,w,d] of [[20.743,30.45,13.635,7.14],[-35.759,35.447,41.212,1.784],[-7.463,35.447,8.488,1.784]]){
    s.post(x,z,w,d,.125,.281,0x66574c)
    s.patch(x,z,w-.086,d-.08,'sedum',.308)
  }
  mainStair(l)
  const strip=edge(l,[13.722,34.028],[-4.085,34.028])
  strip.bar(0,strip.w,.016,3.652,0x737779,.268,-.243)
  strip.curtain(.152,3.193,1,1.539,{trim:frame,light:0,d:.065})
  strip.panel(.033,strip.w-.03,3.232,4.717,'basalt',.114)
  strip.bar(.01,strip.w,3.181,3.714,milk,1.306,-.211,milk,true)
  strip.bar(.01,strip.w,3.711,5.661,dark,1.321,-.203,ink,true)
  strip.panel(.012,strip.w-.01,3.731,5.665,'basalt',1.132)
  for(let j=0;j<3;j++){
    const u=1.123+j*6.479
    strip.bar(u-.312,u+.309,.09,3.21,0x474850,.786,.305)
    strip.panel(u-.314,u+.312,.114,3.215,'basalt',1.106)
  }
  for(let i=0;i<8;i++)strip.l.diffuser(.751+i*2.237,.519,3.158,.172,.166,3.779,3.098,.47)
  const fascia=edge(s,[-4.091,34.133],[-35.618,34.133])
  fascia.bar(.03,fascia.w,-.731,1.163,ink,.597,-.328)
  fascia.panel(.079,fascia.w,-.673,1.172,'basalt',.293)
  const hat=edge(s,[27.546,34.607],[-67.717,34.607])
  hat.bar(.098,hat.w-.109,4.389,5.363,ink,.503,-.361,ink,true)
  hat.panel(.102,hat.w-.11,4.388,5.373,'basalt',.164)
  s.rail([-67.637,34.792],[27.612,34.792],5.392,.976,metal,2.124)
  const turn=edge(s,[27.546,26.627],[13.841,26.627])
  turn.bar(.017,turn.w,.329,1.285,0x31313a,.294,-.265)
  turn.panel(.029,turn.w,.316,1.317,'basalt',.05)
  s.rail([14.093,26.833],[14.093,34.107],1.216,.907,metal,1.855)
  volume(s,13.605,30.471,.628,7.834,1.138,4.917,'basalt',ink,0xffffff,true)
  volume(s,13.636,27.015,.721,.777,.115,4.719,'basalt')
  s.post(20.499,30.48,14.299,7.932,4.703,5.324,0x69686b,0xb0b3b2,0,true)
  s.patch(20.499,30.481,14.284,7.907,'sedum',5.353)
  s.rail([13.621,26.794],[27.666,26.794],5.361,1.039)
  s.rail([13.621,26.794],[13.621,34.491],5.36,1.039)
  // North wing seen from the head of the stair; low floral strip at the entrance.
  s.post(x0,-12.961,wide+.034,1.35,-.61,.107,concrete)
  s.patch(x0,-12.961,wide+.1,1.367,'mosaic',.13)
  k.passage('Minerva · north edge of the light court',
    s.q(x0,-14.147,.14),s.q(11.71,-24.57,.141),s.q(14.471,-31.063,.141))
  k.passage('North court · arcade to the foot of the stair',
    l.q(-27.723,16.934,.099),l.q(-8.33,13.71,.095),l.q(x0,14.642,.1),l.q(x0,7.759,.097))
}
