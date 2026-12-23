// Conference Complex II, drawn on the same axes as Li Wen Hall and the
// service lane under the lake terrace. The plan and both sections published
// by Wang Weijen Architecture provide the relative levels. VR 6 and 7
// locate the open portal and the dark brick base on opposite sides.
import {edge,metal,milk,concrete,frame,parapet,volume} from './envelope.js'
import {room,white,partition} from './community-rooms.js'
import {arc,rectCorners,signs,pi} from './site.js'
import {lights} from './sports-fixtures.js'
import {beam} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {meetingRooms} from './meeting-rooms.js'
import {meetingFoyer} from './meeting-foyer.js'

const datum=1.676,street=.203-datum
const pearl=0xe8e7e1,brown=0xa2633b,iron=0x636568,flint=0x858280
const west=681.914,east=726.45,front=-120.401,back=-153.588,shoulder=698.417
const tint=0xe7dfd2

function forecourt(s){
  const {k,post,q,patch}=s
  // The front stair occupies the west side of the second, covered path
  // above the road. No post crosses either the road or the path to the lake.
  post(735.203,-115.388,13.73,10.49,-2.197,street-.022,concrete,milk,0,true)
  patch(735.203,-115.388,13.72,10.494,'granite',street-.003)
  post(734.249,-138.218,15.741,30.735,-7.886,-.037,flint,concrete)
  patch(734.253,-138.216,15.737,30.734,'granite',-.016)
  const start=-119.259,stop=-122.905,n=9,d=(start-stop)/n
  for(let j=0;j<n;j++){
    const z=start-d*(j+.5),h=street+(j+1)*(-street-.014)/n
    post(735.923,z,11.436,d+.006,-2.036,h-.014,0xb7b0a5,milk)
    patch(735.923,z,11.435,d+.005,'granite',h)
    patch(735.923,z+d*.379,11.429,.039,0x9d8050,h+.004)
  }
  for(const x of [730.402,741.458]){
    for(let j=0;j<=3;j++){
      const z=start-.106-j*1.148,h=street-.045-j*street/3
      post(x,z,.046,.046,h,h+1.047,metal)
    }
    for(const y of [.614,1.018])beam(k,q(x,start+.13,street+y),q(x,stop-.127,y+.046),.054,.049,metal)
  }
  post(728.323,-121.663,3.796,2.45,-2.211,.036,concrete,pearl)
  post(728.364,-120.488,3.635,.217,-.042,1.047,concrete,milk)
  s.rail([730.113,-120.514],[730.113,-122.991],.011,1.027)
  const XL=742.128
  post(XL,-136.967,.273,32.948,-1.583,.946,flint,pearl)
  post(741.948,-121.077,.582,3.816,street-.083,1.007,flint,pearl)
  const wall=edge(s,[742.244,-120.42],[742.244,-153.466])
  wall.panel(0,wall.w,street,.917,'greyBrick',.045,0xaaaaa6)
  const seat=edge(s,[726.297,back],[742.15,back])
  seat.bar(0,seat.w,-8.704,.733,flint,.293,-.17)
  const north=edge(s,[742.05,-153.79],[726.47,-153.79])
  north.panel(0,north.w,-6.208,.726,'greyBrick',.061,0xb5b1a9)
  s.rail([726.422,-153.412],[741.984,-153.412],.56,.601)
  // The actual portal is close to the east end of the facade. The short
  // base on the right supports the corner above the lake-side colonnade.
  post(742.977,-127.432,1.913,14.209,street-.214,13.453,concrete,white)
  const pier=edge(s,[742.018,-134.535],[742.018,-120.349])
  pier.panel(0,pier.w,.082,12.919,'quartz',.028)
  const streetFace=edge(s,[743.953,-120.329],[743.953,-134.533])
  streetFace.panel(0,streetFace.w,street+.004,5.378,'greyBrick',.039,0xaba9ac)
  streetFace.panel(0,streetFace.w,5.388,13.587,'quartz',.038)
  const south=edge(s,[742.017,-120.305],[743.952,-120.305])
  south.panel(0,south.w,street+.012,13.449,'quartz',.029)
  for(const z of [-122.31,-127.928,-132.975]){
    post(741.941,z,.022,1.22,11.917,12.312,iron)
    for(let j=0;j<4;j++)post(741.924,z,.049,1.222,11.981+j*.092,12.001+j*.092,metal)
  }
  k.passage('Conference II · nine entrance steps',q(736.238,-112.656,street),
    q(736.238,start+.15,street),q(736.238,stop-.115,-.016),q(736.238,-150.74,-.016))
  k.flush('Conference II · approach, landings and outer pier')
}

// VR 7: the north road slopes past a level glazed service entrance.
// Carry the upper walk on a short retaining wall, then take the handrail
// down the grade to meet the lower drive without cutting into the road.
function northRamp(s){
  const {q,post,k}=s
  const u=682.196,U=700.531,v=-153.671,V=-156.348,H=-1.121
  post((u+U)/2,(v+V)/2,U-u,v-V,-3.133,H-.024,flint,pearl)
  s.patch((u+U)/2,(v+V)/2,U-u-.012,v-V,'granite',H)
  s.rail([683.518,V+.112],[U,V+.112],H,1.076,iron,1.159)
  for(let i=0;i<57;i++){
    post(683.561+i*.299,V+.112,.024,.036,H+.209,H+.883,iron)
  }
  const B=714.372,h=-3.024,n=13,y=i=>H+(h-H)*i/n
  for(let i=0;i<n;i++){
    const x=U+(B-U)*i/n,X=U+(B-U)*(i+1)/n
    const p=q(x,v,y(i)),a=q(x,V,y(i)),b=q(X,V,y(i+1)),c=q(X,v,y(i+1))
    k.art.skin('granite',[p,a,b,c],v-V,X-x,0xf1efeb)
    k.quad(a,b,q(X,V,-4.151),q(x,V,-4.151),flint)
    post(x,V+.112,.038,.038,y(i)-.042,y(i)+1.05,iron)
    for(const height of [1.031,.255,.68]){
      beam(k,q(x,V+.112,y(i)+height),q(X,V+.112,y(i+1)+height),.055,.044,iron)
    }
  }
  post(B,V+.112,.056,.052,h-.098,h+1.068,iron)
  const gate=edge(s,[691.431,-153.722],[686.284,-153.722])
  gate.bar(.002,gate.w,H,2.169,frame,.127,-.085)
  for(const j of [0,1,2,3]){
    const t=.101+1.249*j
    gate.pane(t,t+1.181,H+.017,2.116,0xccced2,.053,1,1,'portal')
    gate.bar(t+.59,t+.641,H+.731,H+1.617,metal,.105,.057)
  }
  // Window band and louvred return below the upper roof garden.
  const high=edge(s,[705.306,-153.734],[695.96,-153.734])
  high.panel(0,high.w,10.24,19.446,0x48505b,.06)
  for(const b of [10.743,15.114]){
    high.curtain(b,b+3.875,1,1.184,{d:.094,fins:.088,trim:metal})
    high.bar(0,high.w,b-.249,b+.303,concrete,.477,.032,pearl,true)
    high.bar(0,high.w,b+.262,b+.966,iron,.116,.299)
  }
  k.passage('Conference II · brick wing ramp',q(682.622,-155.016,H),
    q(700.524,-155.016,H),q(713.833,-155.016,h+.076))
  k.flush('Conference II · drive entrance and ramp')
}

function podium(s){
  // The bulk below the raised floor is recessed at the service-road edge.
  const {post,patch}=s
  const width=east-west,depth=front-back,x=(east+west)/2,z=(front+back)/2
  post(x,z,width,depth,-7.824,-.026,flint,pearl)
  patch(x,z,width,depth,'granite',.002,0xfff9ef)
  const north=edge(s,[east,back],[west,back])
  north.panel(.004,width,-6.482,9.679,'greyBrick',.025,0xadaaa6)
  north.panel(8.994,width,-1.268,-.403,'greyBrick',.046,0xaaa8a3)
  north.bar(.001,width,-.24,-.14,iron,.092)
  north.bar(.001,width,9.523,9.677,pearl,.128)
  for(let j=0;j<3;j++){
    const y=-4.677+j*4.67
    if(j===0){
      north.curtain(-1.202,3.213,1,1.421,{left:26.795,right:41.716,d:.078,trim:metal})
      north.bar(26.717,41.912,3.193,3.419,milk,.612,.03,concrete,true)
    }
    for(let i=0;i<8;i++){
      const u=1.862+i*5.766
      if(j===0||j===1&&u>26.4)continue
      north.reveal(u,u+.699,y+.937,y+3.736,.136,0xcdd9e5,frame)
      north.reveal(u+.982,u+2.428,y+.937,y+3.737,.136,0xb3c2ce,frame,2)
    }
  }
  post(x,back+.176,width,.351,-.168,19.73,white)
  const high=edge(s,[east,back-.047],[west,back-.047])
  high.panel(0,width,9.671,20.919,'quartz',.064,tint)
  high.panel(3.41,27.719,12.426,15.912,'timber',.11,0xae7f64)
  high.bar(3.386,27.735,12.273,12.463,iron,.194)
  high.bar(3.386,27.735,15.91,16.109,iron,.207)
  high.pane(3.57,27.644,12.693,15.744,0xb89170,.123,14)
  for(let i=0;i<48;i++)high.bar(3.494+.509*i,3.566+.509*i,12.402,15.96,brown,.121,.12)
  // The base runs along the access drive, below the white tower.
  const end=edge(s,[west,back],[west,front])
  end.bar(0,end.w,0,19.827,white,.341,-.343)
  end.panel(0,end.w,-1.476,14.462,'greyBrick',.023,0xb8b3a9)
  end.panel(0,end.w,14.45,19.841,'quartz',.039)
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const t=1.516+i*6.457,b=j*4.81+.729
    end.reveal(t,t+.91,b,b+2.857,.131,0xd5dde2,iron)
    end.reveal(t+2.867,t+3.792,b,b+2.857,.132,0xc2cace,iron)
    end.panel(t+.967,t+2.781,b,b+2.857,'louver',.059,0x817c76)
  }
  end.windows(14.524,19.789,1,{bay:3.274,dep:.13,width:.472})
  const lower=edge(s,[east,-135.009],[east,back])
  // The interior face is white. The skin is seen across the arrival terrace.
  lower.bar(0,lower.w,-.047,13.331,white,.314,-.315)
  const side=edge(s,[east,-135.009],[east,back])
  side.panel(0,side.w,0,9.6,'greyBrick',.033,0xbcb9b8)
  side.panel(0,side.w,9.592,19.822,'quartz',.038)
  for(const m of [4.862,6.114,15.173]){
    side.reveal(m,m+.783,6.624,9.083,.136)
    side.reveal(m,m+.783,10.173,12.78,.142)
  }
  s.k.flush('Conference II · textured drive frontage and plinth')
}

function entrance(s,panes){
  const {post,k,q}=s
  // Tall glass wall under the high bridge, with a bronze-coloured timber
  // spandrel. The small return to the left is picked out in cream tile.
  const side=edge(s,[east,-121.329],[east,-135.039])
  partition(s,panes,side.a,side.b,4.506,[[3.184,2.248],[6.862,2.247],[10.533,2.241]],false,3.209,iron)
  for(const h of [4.514])lights(s,panes,side.a,side.b,9,h,h+4.464,.108,iron,false)
  side.bar(0,side.w,8.771,19.84,brown,.236,-.197,iron,true)
  side.panel(0,side.w,8.818,18.604,'timber',.057,0xddb391)
  for(let i=0;i<=9;i++)side.bar(i*side.w/9-.021,i*side.w/9+.021,4.493,8.782,iron,.208,.031)
  for(let j=0;j<3;j++){
    const z=side.a[1]-[3.184,6.862,10.533][j]
    k.threshold(q(east,z,0),s.angle-pi/2,2.019)
    k.passage('Conference II · glass entrance',q(734.25,z,-.014),q(east,z,.003),q(722.544,z,.002))
  }
  post(east-.173,-120.869,.452,.986,-.116,13.395,pearl)
  // The lobby stays full height. Upper windows on the south wall look
  // into a shallow gallery. A glazed slot at the turn brings in side light.
  const face=edge(s,[west,front],[east,front]),w=face.w
  const slot=19.214
  for(const [a,b] of [[0,slot],[slot+1.636,w]]){
    face.bar(a,b,-.061,19.757,white,.416,-.413)
    face.panel(a,b,street+.031,20.996,'quartz',.037,tint)
  }
  face.panel(.002,15.927,street+.046,5.238,'greyBrick',.075,0xbab0a1)
  face.bar(slot,slot+1.636,17.383,20.113,pearl,.374,-.36)
  for(let j=0;j<4;j++){
    const h=.198+j*4.329
    lights(face.l,panes,[slot,.022],[slot+1.637,.022],2,h,h+3.926,.103,iron,false)
    face.bar(slot,slot+1.636,h-.351,h,pearl,.337,-.31)
  }
  face.panel(slot+1.636,slot+2.029,.13,19.721,'quartz',.051)
  face.panel(21.008,34.755,5.276,13.993,0xb6ab9c,.046)
  for(const x of [4.138,7.652,16.486,34.711,40.458]){
    for(const h of [1.581,6.671,11.644,15.718]){
      if((x===40.458&&h<15)||(x===34.711&&h>15))continue
      face.reveal(x,x+1.251,h,h+1.432,.143,0xb2c3cf,iron,2,.104)
    }
  }
  face.panel(34.523,38.281,15.173,18.673,'louver',.074,0x9a938e)
  const box=edge(s,[east,-120.357],[743.957,-120.357])
  box.bar(-7.126,box.w,13.053,13.693,pearl,1.231,-.817,white,true)
  box.bar(-7.126,box.w,13.608,19.951,0xc1c2ba,.331,-.335)
  box.curtain(13.876,18.16,2,1.304,{d:.074,trim:milk,fins:.139,band:.148,left:-.113,right:16.12})
  box.bar(-7.126,box.w,18.096,20.962,pearl,1.336,-.928)
  box.panel(-7.09,box.w,18.11,20.947,'quartz',.433)
  box.bar(16.113,box.w,13.327,18.108,pearl,1.331,-.922)
  box.panel(16.12,box.w,13.32,18.11,'quartz',.43)
  const ret=edge(s,[743.96,-120.354],[743.96,-131.034])
  ret.bar(0,ret.w,13.129,20.975,pearl,.248,-.247)
  ret.panel(0,ret.w,13.138,20.965,'quartz',.017,tint)
  ret.reveal(4.995,7.871,15.004,17.294,.178)
  k.flush('Conference II · glass threshold and recessed fourth-storey bridge')
}

function sweep(s){
  // The lakeside opening is concave in plan. Use the same arc for its
  // underside, sash, cladding, planting and the coping on the roof.
  const {post,patch,k}=s
  const fillet=arc(740.097,-140.844,10.722,9.941,pi/2,3.758,21)
  const P=[[east,front],[743.959,front],[743.959,-130.903],...fillet,
    [731.399,-153.584],[east,-153.584]]
  s.base(P,13.329,19.781,pearl,pearl,true)
  s.fill(P,'sedum',19.817,0xc3d788)
  for(let j=2;j<P.length-2;j++){
    const e=edge(s,P[j],P[j+1])
    e.panel(0,e.w,13.328,20.816,'quartz',.027)
    if(j===P.length-3){
      e.reveal(1.797,2.627,15.726,17.92,.106,0xb0b5c2,metal)
      e.reveal(3.152,4.011,15.726,17.92,.106,0xabc4d3,metal)
    }else{
      e.pane(0,e.w,14.574,17.628,0xc5d6d8,.067,j===2?3:1)
      e.bar(-.041,.041,14.514,17.627,metal,.166,.017)
      e.bar(-.011,e.w+.011,14.547,14.691,milk,.195,.014)
      e.bar(0,e.w,17.116,17.209,metal,.149,.011)
      e.panel(0,e.w,17.65,17.887,0xa69e91,.068)
    }
    e.bar(-.036,e.w+.034,19.687,20.892,pearl,.209,-.201)
    e.bar(-.036,e.w+.034,20.892,20.997,milk,.269,-.222)
  }
  s.panel(P.at(-2),P.at(-1),13.328,20.816,'quartz')
  s.kerb(P.at(-2),P.at(-1),.281,19.709,20.819,pearl)
  // A long narrow light well separates the roof garden from the tower.
  post(712.416,-136.981,28.134,33.223,19.318,19.773,white,concrete,0,true)
  patch(712.413,-136.979,28.107,33.188,'sedum',19.812,0xc6de9d)
  for(const [a,b] of [[[shoulder,front],[east,front]],[[east,back],[shoulder,back]]]){
    s.kerb(a,b,.252,19.705,20.932,pearl)
    s.kerb(a,b,.348,20.921,21.006,pearl,milk)
  }
  const axis=-137.174
  patch(708.685,axis,20.709,4.589,'ash',19.836)
  for(const v of signs)for(let i=0;i<6;i++){
    const x=698.765+3.817*i,z=axis+v*1.867
    post(x,z,.222,.219,19.809,22.437,pearl)
    if(i===5)continue
    post(x+1.906,z,3.852,.191,22.372,22.62,white)
    for(let j=0;j<5;j++)post(x+j*.762,z-.912*v,.108,2.173,22.524,22.676,milk)
  }
  for(const [x,z,w,d] of [[706.416,-146.377,12.067,7.896],[724.27,-125.577,6.662,4.34]]){
    post(x,z,w,d,19.821,20.083,concrete)
    patch(x,z,w-.317,d-.296,'glass',20.1,0xa2b3c4)
    for(let j=0;j<=5;j++)post(x+w*(j*.2-.5),z,.097,d,20.068,20.194,milk)
    for(const v of [-.5,0,.5])post(x,z+v*d,w,.115,20.067,20.195,milk)
  }
  k.flush('Conference II · curved window and planted terrace')
}

function tower(s){
  const {post,patch,k}=s
  const w=shoulder-west,depth=front-back,m=(shoulder+west)/2,z=(front+back)/2
  // Roof garden overlooks the glazed hall on the inner side. The upper
  // floors cantilever over a cut-out at the north end of the high wing.
  post(m,z,w,depth,19.376,19.836,pearl,pearl,0,true)
  patch(m,z,w-.027,depth-.037,'sedum',19.864)
  const slot=edge(s,[shoulder,front],[shoulder,back])
  slot.bar(0,18.494,19.65,24.744,pearl,11.823,-11.784,pearl,true)
  slot.bar(18.392,depth,19.627,24.736,pearl,9.241,-11.787,concrete,true)
  slot.panel(0,18.484,19.763,24.776,'quartz',.061,tint)
  slot.curtain(19.895,23.619,1,1.727,{left:18.681,right:32.735,d:-2.401,fins:.174})
  slot.bar(18.414,depth,23.625,24.737,pearl,2.721,-2.711,white,true)
  slot.bar(0,depth,19.626,24.798,pearl,4.991,-w,pearl,true)
  const lo=24.61,top=41.397,cap=44.97
  const P=rectCorners(m,z,w,depth)
  const a=volume(s,m,z,w,depth,lo,top,'quartz','sedum',0xfffbf6,true)
  parapet(s,P,top,pearl,.348,cap-top)
  for(const e of a){
    e.panel(0,e.w,top-.013,cap,'quartz',.189,tint)
    e.bar(-.051,e.w+.059,cap-.024,cap+.09,milk,.457,-.225)
  }
  // White grid of recessed double lights and a deep, slightly offset fin
  // beside each reveal. The short ends have three tall vertical slots.
  for(const e of [a[0],a[2]]){
    for(let j=0;j<4;j++)for(let i=0;i<8;i++){
      const x=2.011+i*3.834+(j===2?.335:0),h=lo+4.2*j+.539
      e.reveal(x,x+1.726,h,h+2.596,.28,0xbacbdc,iron,2)
      e.bar(x+.279,x+.445,h-.076,h+2.69,pearl,.474,.035)
      e.panel(x+.514,x+1.726,h+1.873,h+1.94,metal,.239)
      if((j+i)%3!==1)e.panel(x+.496,x+1.695,h+2.032,h+2.532,0xd6d3c6,.101)
      e.bar(x-.167,x+1.857,h-.061,h+.019,pearl,.412)
    }
    for(const y of [28.803,33.006,37.197])e.panel(.02,e.w-.02,y-.048,y+.038,0xbab4ab,.079)
  }
  for(const e of [a[1],a[3]]){
    e.panel(0,e.w,19.714,24.826,'quartz',.064)
    const A=e===a[1]?7.421:2.693
    for(let i=0;i<3;i++)for(let j=0;j<5;j++){
      const x=A+2.127*i,h=(j?lo+(j-1)*4.2:19.95)+.565
      e.reveal(x,x+(i===2?.649:1.247),h,h+2.972,.192,0xa8bcc9,frame,i===2?1:2,.106)
    }
  }
  volume(s,686.945,-125.853,6.077,7.564,41.414,44.834,'quartz','roof')
  post(691.713,-148.716,8.139,4.244,41.407,41.611,concrete)
  for(let j=0;j<7;j++){
    post(691.711,-150.575+j*.58,7.976,.466,41.603,41.743,0x909da5)
    patch(691.711,-150.575+j*.58,7.95,.431,'louver',41.749)
  }
  k.flush('Conference II · stone tower, window fins and deep north reveal')
}

function link(s,panes){
  const {k,post,patch}=s
  // Abut the two opaque end walls. The old span buried its end bays
  // inside the stage box. Only the two long faces have daylight.
  const stop=-111.461,span=stop-front,mid=(front+stop)*.5
  post(709.601,mid,7.531,span+.127,8.98,9.563,concrete,milk,0,true)
  patch(709.604,mid,7.504,span+.032,'ash',9.583)
  post(709.604,mid,7.573,span+.116,13.313,13.815,pearl,pearl,0,true)
  patch(709.605,mid,7.546,span+.044,'sedum',13.83)
  for(const m of signs){
    const x=709.601+3.726*m
    lights(s,panes,[x,front],[x,stop],6,9.656,13.425,.121,metal)
    post(x,mid,.196,span+.054,9.165,9.927,pearl)
    for(let i=0;i<5;i++)post(x,front+.408+i*(span-.816)/4,.318,.123,9.881,13.47,milk)
  }
  k.flush('Conference II · glazed link over the rear lane')
}

export function meetingComplex(base){
  const {k}=base,s=room(base,0,0,0,datum),panes=[]
  k.flush('Cultural precinct · promenade and gardens')
  k.art.area('Conference II · eastern portico, roof and tower')
  forecourt(s)
  podium(s)
  northRamp(s)
  entrance(s,panes)
  sweep(s)
  tower(s)
  link(s,panes)
  k.art.area('Conference II · public rooms, walls and galleries')
  meetingFoyer(s,panes)
  meetingRooms(s,panes)
  k.flush('Conference II · interiors')
  entranceGlass(k,panes,'Conference II · entry doors and interior glazing')
  k.art.area('Li Wen Hall · Swan Lake and Conference Building I')
}
