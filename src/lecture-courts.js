// Staggered classroom wings and three upper courtyards. The first-floor
// plinth turns around the projecting diagonal, while the glazed ends of
// the straight corridors run between the oblique bars. See VR 130 and 137.
import {site,lowerGrid,pi,signs} from './site.js'
import {edge,volume,frame,milk,concrete,metal} from './envelope.js'
import {rearGarden} from './service-gardens.js'
import {gallery} from './tc-gallery.js'
import {coffeeTable} from './campus-shops.js'
import {parkedBikes} from './bike-park.js'
import {column} from './spatial.js'
const porcelain=0xe2ded0,cream=0xe7d9be,stone=0xd3c4ab,black=0x313137,copper=0xb07652

// The bent arm of D has two approaches from the shop court. The walk
// around the aperture continues on the other side of the lower stair.
function upperD(d,s){
  const {k,post,q}=d
  const plates=[
    [[377.491,40.401],[377.566,50.98],[405.561,104.018],[410.413,103.947],
      [410.373,48.731],[400.448,48.712],[400.371,40.379]],
    [[366.116,39.371],[366.11,51.022],[377.627,51.132],[377.6,39.506]]
  ]
  for(const outline of plates){
    s.base(outline,-.554,-.066,concrete,stone,true)
    s.fill(outline,'terrazzo',.021)
  }
  // Enclose the rear undercroft. The stair glazing and doors at ground
  // level remain unobstructed beneath the freestanding frame.
  post(-.041,-8.267,62.55,.173,-5.716,-.348,0xb8aca1)
  const e=edge(d,[25.344,-8.352],[-31.216,-8.352])
  e.curtain(-5.09,-.887,1,1.348,{trim:metal,light:0,band:.507})
  for(const x of [-28.331,-20.031,-11.836,-3.554,4.636,12.539,20.71]){
    post(x,-7.915,.621,.739,-5.843,8.953,cream)
    post(x,7.322,.617,.628,.019,8.967,cream)
  }
  const w=volume(d,-3.871,2.523,35.984,8.383,.019,8.913,'quartz','roof',0xf1ebe2)
  w[1].curtain(.69,8.826,2,1.29,{trim:frame,band:.528})
  w[3].windows(.19,8.782,2,{bay:2.23,width:.547,height:.706})
  for(const i of [0,2])w[i].windows(.41,8.722,2,{bay:1.94})
  post(-.069,-.17,62.74,16.842,4.267,4.686,porcelain,milk,0,true)
  post(-.073,8.264,62.867,.206,4.326,4.776,cream)
  const screen=edge(d,[-21.164,8.459],[15.731,8.459])
  const n=103
  for(let j=0;j<n;j++){
    const x=j*screen.w/n
    screen.panel(x,x+.107,.189,9.311,j%7===1?0x986145:copper,.162)
    screen.l.panel([x,.15],[x,-.183],.188,9.308,0x8c5338)
  }
  for(const h of [.671,4.37,8.646])screen.panel(0,screen.w,h,h+.104,black,.184)
  d.rail([-30.967,8.27],[16.179,8.27],.019,1.127,frame,.693)
  d.rail([20.359,8.27],[30.808,8.27],.019,1.127,frame,.751)
  d.rail([-30.97,-6.163],[-30.97,8.254],.019,1.14,frame)
  // At the clinic the blade wall is a continuation of the full-height
  // limestone face. Seven closely spaced paired lights span the street.
  const side=edge(d,[22.427,8.47],[35.213,8.47])
  side.bar(.004,side.w,.008,9.186,stone,.239,-.219)
  side.panel(.008,side.w,.016,9.151,'quartz',.035,0xf0debf)
  for(let i=0;i<7;i++){
    const u=.839+i*1.676
    for(let j=0;j<2;j++){
      const lo=.557+3.959*j,hi=lo+2.647
      if(i===4&&j===1){
        side.reveal(u-.356,u+.356,lo,hi,.106,0x45453e,frame,1,.071,'louver')
        continue
      }
      side.reveal(u-.323,u+.323,lo,hi,.103,0xadb5bc,0x655e58,2,.066)
      for(const h of [lo+.603,hi-.648])side.panel(u-.325,u+.325,h,h+.046,frame,.139)
      side.panel(u-.02,u+.02,lo,hi,frame,.145)
    }
  }
  const end=edge(d,[35.245,8.499],[35.245,2.396])
  end.bar(.01,end.w,.019,9.101,stone,.236,-.207)
  for(const z of [1.361,3.152,4.878])end.reveal(z-.423,z+.423,.556,3.247,.093,0xadb3b4,frame,2)
  d.post(33.281,6.252,4.141,4.521,-.535,.016,concrete,milk,0,true)
  for(const x of [-27.256,-18.44,-9.223,-.273,8.813,17.746,26.267]){
    post(x,0,.284,16.344,3.949,4.327,0xc6c3bb,milk,0,true)
    d.diffuser(x,-4.478,3.876,.171,2.448,6.07,3.874,.672)
    post(x,-4.478,.178,2.462,3.876,3.988,0xfff9e2,milk,0,true)
  }
  // Leave the passages between the hall and the lower court open.
  k.passage('Teaching D · stairs and gallery',q(-27.832,-2.516,.034),q(-23.872,-2.516,.025),q(-23.872,-4.771,.031),
    q(18.22,-4.771,.024),q(18.22,3.227,.032))
  k.passage('Teaching D · courtyard to arcade',q(-23.157,-4.771,.031),q(-23.157,-10.834,.019),
    s.q(386.122,44.087,.022),s.q(386.129,37.441,.012))
  // Shadows on the external beams keep the open link legible at street level.
  for(const x of [383.881,392.068,399.905,407.769]){
    if(x===407.769){
      // The ground-floor pier is hidden in the tea preparation wall.
      // Keep its support in the lower storey and bridge the offset above.
      s.post(x,44.593,.673,.686,-5.791,-.06,cream)
      s.post(x,45.573,.673,.686,-.153,4.751,cream)
      s.post(x,45.083,.673,1.666,3.578,4.716,cream)
    }else s.post(x,44.593,.673,.686,-5.791,4.751,cream)
    s.post(x,68.534,.694,.689,-5.506,4.672,cream)
    s.post(x,50.194,.317,20.13,4.167,4.64,stone,milk,0,true)
  }
  const patio=volume(s,395.316,59.736,25.673,15.17,4.548,9.467,cream,'sedum',0xffffff,true)
  patio[3].curtain(4.99,9.129,1,1.452,{trim:metal})
  patio[2].windows(4.919,9.183,1,{bay:2.241})
}

function upperC(d,s){
  const {k,post}=d
  // A two-storey cut for the gallery. Set the lower wall back from the
  // exhibit so that neither its stair nor its glass corner is intersected.
  gallery(k,d)
  const rear=edge(d,[5.371,9.427],[5.371,-14.44])
  rear.bar(0,rear.w,-.046,8.979,cream,.383,-.381)
  edge(d,[5.371,-8.847],rear.b).windows(.523,8.352,2,{bay:2.571,margin:.576})
  const side=edge(d,[2.823,8.279],[-28.322,8.279])
  side.bar(.031,side.w,-.044,9.327,stone,.318,-.317)
  side.windows(.681,8.845,2,{bay:2.662,margin:.466})
  const end=volume(d,9.509,.368,8.046,18.227,-.159,8.962,cream,0xcdbfae)
  end[1].windows(.453,8.527,2,{bay:2.711})
  end[2].windows(.313,8.434,2,{bay:2.642})
  end[3].curtain(.618,8.455,2,1.37,{trim:metal})
  // The last bay under the cantilever has its own two-storey return.
  // Leave the first gallery open but close the room over the upper slab.
  const toe=volume(d,22.489,.219,18.164,16.036,4.671,9.252,cream,'roof',0xffffff,true)
  for(const j of [1,2,3])toe[j].windows(4.771,9.141,1,{bay:2.172,width:.457,height:.702})
  post(22.151,.187,18.851,16.217,4.141,4.715,concrete,milk,0,true)
  for(const u of [14.18,21.126,27.749]){
    post(u,6.988,.689,.658,-.027,4.214,cream)
    post(u,.268,.297,15.787,3.789,4.241,stone,milk,0,true)
  }
  const curtain=edge(d,[13.449,4.661],[27.836,4.661])
  curtain.bar(.002,curtain.w,.026,4.363,concrete,.228,-.227)
  curtain.curtain(.229,4.043,1,1.567,{trim:frame,band:.156})
  d.rail([13.489,7.97],[28.816,7.97],.043,1.153,frame,.69)
  // Laminate box above seating. The open gap to the west is under the
  // projecting office, with an unbroken sight line to the lawn.
  const box=volume(s,441.272,47.506,17.688,13.621,4.219,8.924,cream,concrete,0xffffff,true)
  for(const i of [0,1,2,3]){
    // The corridor has its own glazing along the north face. Expose
    // the office only towards the garden and the two open ends.
    if(i!==3)box[i].curtain(4.729,8.682,1,1.671,{trim:frame,band:.132,right:i===0?10.884:box[i].w})
    box[i].bar(0,box[i].w,4.136,4.737,milk,.198)
  }
  for(let u of [433.181,441.981,449.151])for(const z of [43.166,51.684]){
    const x=z===51.684&&u===449.151?445.441:u,v=x===445.441?48.07:z
    s.post(x,v,.688,.711,-.113,4.29,milk)
    s.post(x,v,.728,.751,.063,.263,0x9d9087)
  }
  for(let j=0;j<8;j++){
    const x=-29.727+j*4.583
    post(x,-.187,.269,15.851,8.681,9.059,0xe9e5d8,milk,0,true)
    if(x< -17.326)post(x,-12.521,.27,10.283,8.681,9.058,0xe1dfd4,milk,0,true)
  }
  post(-19.716,-10.814,15.536,12.186,9.025,9.357,cream,cream,0,true)
  post(-19.908,-.593,16.284,16.87,9.118,9.398,cream,cream,0,true)
  for(const u of [-26.743,-22.118,-17.47,-13.216]){
    post(u,-6.392,.237,21.258,8.211,8.778,porcelain,milk,0,true)
    for(const v of [-13.56,-6.77,1.475]){
      post(u+.563,v,.159,.162,8.633,9.276,metal)
      post(u+.563,v,.191,.189,8.556,8.672,milk,milk,0,true)
      d.diffuser(u+.563,v,8.553,.169,.168,6.882,8.47,.306)
    }
  }
  // Cream piers with the small white wayfinding wraps.
  for(const [x,z] of [[-22.039,-15.974],[-24.104,-4.819],[-19.942,4.322],[-13.417,-16.434]]){
    post(x,z,.787,.81,.019,9.247,cream)
    post(x,z,.806,.827,.903,2.718,0xf8f4ef)
    post(x,z,.812,.831,1.518,1.613,z< -6?0x36879b:0xaf4931)
    post(x,z,.826,.841,.014,.261,0x95867a)
    const sign=edge(d,[x-.423,z-.407],[x-.423,z+.407])
    sign.sign(.073,.716,1.724,2.052,'教学楼 C','TEACHING C',{fg:'#665753'},.018)
  }
  for(let j=0;j<2;j++){
    const u=442.883+6.513*j
    s.post(u,47.337,.249,13.311,3.789,4.336,concrete,milk,0,true)
    for(let r=0;r<6;r++)s.post(u,41.462+r*2.26,6.488,.261,3.939,4.288,porcelain,milk,0,true)
  }
  for(const u of [-23.781,-22.132]){
    post(u,-4.741,.427,3.189,.411,.478,milk)
    for(const m of signs)post(u,-4.737+m*1.469,.426,.107,.014,.429,porcelain)
  }
  // Planted edge of the courtyard outside the high side light.
  // Window strip and taller end of the wing visible through the art
  // centre's side window. The sill is hidden by the hedge in VR 130.
  const backdrop=edge(s,[480.623,40.785],[480.623,59.291])
  backdrop.bar(.117,18.337,.043,14.969,cream,.217,-.127)
  backdrop.panel(.12,18.319,.409,14.937,'quartz',.117,0xf6e3c8)
  backdrop.panel(.647,17.826,.562,2.382,0x4e4f4a,.144)
  backdrop.curtain(.583,2.367,1,1.304,{left:.696,right:17.791,d:.181,trim:frame,light:0})
  s.post(479.612,63.182,1.936,31.791,.002,.331,0x928778)
  s.patch(479.611,63.171,1.913,31.761,'hedge',.71)
  s.panel([478.619,47.322],[478.619,79.03],.062,.668,'hedge')
  s.patch(466.728,60.521,22.115,32.736,'limestone',.034)
  for(let j=0;j<4;j++){
    const x=-21.31+.628*j
    column(d,x,-19.107,.042,.026,.863,metal,7)
    column(d,x,-19.107,.174,.021,.092,metal,9,.067)
    column(d,x,-19.107,.067,.841,.931,frame,9)
  }
  for(let i=0;i<15;i++){
    const u=479.34+.447*Math.sin(i*5.675),v=48.813+2.03*i
    s.post(u,v,.766,.814,.07,.798+.088*Math.sin(i),0x4c6734)
  }
  for(let i=0;i<3;i++)coffeeTable(s,434.312,44.716+i*2.336,.372,false,.116,.018)
  k.passage('TC101 · approach from lawn',s.q(460.828,36.953,.014),s.q(454.217,49.855,.042),
    d.q(-18.621,-11.737,.037),d.q(-14.131,-11.737,.031))
}

function upperB(d,s){
  const {post}=d
  const room=volume(d,-18.281,.422,18.74,14.247,-.029,9.22,cream,concrete)
  for(const j of [0,1,2,3]){
    room[j].windows(.342,8.741,2,{bay:2.27,margin:1.033,dep:.169})
  }
  const b=volume(d,18.554,.127,14.429,12.6,-.033,9.87,cream,concrete)
  for(let j of [0,1,2,3])b[j].curtain(.748,8.467,2,1.76,{trim:metal,band:.649})
  post(1.034,-.54,20.537,15.542,4.313,4.789,porcelain,concrete,0,true)
  for(let j=0;j<3;j++)for(const m of signs)post(-6.686+8.162*j,6.191*m,.664,.669,-.017,4.427,cream)
  for(let j=0;j<8;j++)post(-6.684+2.149*j,0,.248,14.61,4.006,4.519,concrete,milk,0,true)
  s.planter(540.231,56.761,4.316,17.007,.386)
  s.planter(542.037,73.68,4.338,14.312,.344)
  parkedBikes(s,[546.241,62.491],[546.281,73.135],13,.039,27,[1,5,6,9])
}

function firstFloor(s,i){
  // The gardens and the entrance porches sit on a plinth, not on the
  // service road below. The outer face of each block turns at the corner.
  const {post}=s
  const a=i===1?432.213:502.146,b=i===1?480.774:552.008,z=i===1?41.217:42.146
  const w=b-a,end=i===1?100.81:101.111
  post((a+b)/2,(z+end)/2,w,end-z,-.764,-.008,concrete,stone,0,true)
  s.patch((a+b)/2,(z+end)/2,w,end-z,'terrazzo',.019)
  for(let j=0;j<6;j++){
    const x=a+w*(j+.496)/6
    for(const v of [z+.675,end-1.534])post(x,v,.694,.679,-5.881,-.116,0xb8b3ad)
  }
  // End of the gap facing the longitudinal corridor.
  const f=edge(s,[a+1.124,z+3.218],[a+1.124,z+19.146])
  f.bar(.012,f.w,.112,4.766,stone,.22,-.229)
  // At B, this is the back of the adjacent C lobby's curtain wall.
  if(i===1)f.windows(.427,4.311,1,{bay:2.517,width:.466,margin:.784})
  const p=edge(s,[b-.036,end-4],[b-.036,z+6])
  p.bar(0,p.w,-5.434,-.03,0xb6b6b1,.174,-.135)
  p.curtain(-4.865,-.394,1,1.64,{trim:frame,band:.326})
}

function rearPlinth(s,i,x,z){
  const {post}=s
  const lo=i===2?-2.412:-5.604,cut=i===0?4.291:0,w=i===2?17.472:17.794-cut
  // The first four metres of D meet the inclined clinic frontage.
  const a=x-20.148+cut,end=z+9.212,b=a+w
  // Recesses, the projecting stair tower and the thin slot windows are
  // visible along the south service road. Keep the rear door legible.
  const e=edge(s,[a,end],[b,end])
  e.bar(.011,w,lo,4.11,stone,.292,-.284)
  e.curtain(lo+.54,3.91,2,1.538,{trim:frame,band:1.174})
  if(i===1)e.door(3.483,3.014,3.013,-5.31,2,.25,false)
  const f=edge(s,[a,z-9.197],[a,end])
  if(i!==0){
    f.bar(.08,f.w-.06,lo,4.195,cream,.174,-.163)
    f.windows(lo+.319,4.051,i===2?1:2,{bay:2.73})
  }
  for(const u of [a+1.162,a+8.341,b-.729,x+18.947]){
    post(u,end-1.324,.739,.813,lo,4.838,concrete)
  }
  post(a+.497*w,end-8.317,w,16.379,-.531,-.012,cream,porcelain,0,true)
  // The intersection with D is oblique. A full return at ground
  // level would run across the public waiting room of the clinic.
  const p=edge(s,[b,z-9.13],[a,z-9.13])
  const sill=i?lo:-.473
  p.bar(.023,p.w-.019,sill,4.353,stone,.299,-.287)
  p.curtain(sill+.745,3.619,i?2:1,1.434,{trim:metal,band:.691})
  const v=i===2?551.846:i===1?480.756:410.311
  post(v+10.977,z-32.128,21.916,44.744,lo,-.47,0xc3bcaa)
}

export function lectureCourt(k,i,diagonal,x,z){
  const s=site(k,lowerGrid,59.661),d=site(k,[...diagonal.p(0,0),diagonal.angle],59.661)
  k.art.area('Teaching courts')
  if(i)firstFloor(s,i)
  if(!i)upperD(d,s)
  else if(i===1)upperC(d,s)
  else upperB(d,s)
  rearPlinth(s,i,x,z)
  rearGarden(s,i)
  k.flush(['Teaching D · screen over shop gallery','Teaching C · courtyard and colonnade','Teaching B · garden hall'][i])
}
