// The Minerva street wing only occupies the eastern part of this footprint.
// The remainder is a glass return and a lower covered walk. See the two
// adjoining faces of VR 188, and the oblique views 181 and 182.
import {cinema,illuminatedBand,pinkDirection} from './minerva-art.js'
import {raised} from './cast-type.js'
import {site,pi,signs} from './site.js'
import {edge,concrete,shell,volume} from './envelope.js'
import {landingY,landingZ,stairX} from './north-ramp.js'
import {beam} from './spatial.js'
import {chair} from './hall-furniture.js'
import {room} from './community-rooms.js'
import {flowerTrough} from './horticulture.js'
import {storey} from './north-levels.js'
import {washLeft,washRight} from './service-bay.js'

const ink=0x292731,silver=0xbcbdbd,white=0xf3f4f3
const left='明理包含',right='弘毅寬厚'
export function couplets(e,x1,x2,w,a,b,d){
  for(const [x,text] of [[x1,left],[x2,right]]){
    e.bar(x-w/2,x+w/2,a-.032,b+.041,0x6b3862,.069,d-.066)
    e.sign(x-w/2+.013,x+w/2-.013,a,b,text,'',
      {bg:'#623054',fg:'#f5dea9',serif:true,vertical:true,font:'700'},d+.028)
  }
}

export function minervaEnd(e,start,top,step){
  e.panel(.019,e.w-.019,start-.036,top-.084,0xf6f6f2,.064)
  for(let i=0;i<4;i++){
    const y=start+i*step
    e.reveal(5.87,6.942,y+.982,y+2.214,.112,white,ink,1,.113)
    e.reveal(9.11,10.722,y+.538,y+2.513,.104,white,ink,1,.108)
    e.panel(9.091,10.74,y+1.821,y+1.894,ink,.247)
  }
  // The large scrolls on the white end wall are blue-to-apricot, with
  // bamboo beneath ink lettering. The entrance pair below is purple.
  const scroll=e.l.k.art.illustration('Minerva · south scroll paper',192,1024,(c,w,h)=>{
    const bg=c.createLinearGradient(0,0,0,h)
    bg.addColorStop(0,'#7ab1df');bg.addColorStop(.53,'#fbefce');bg.addColorStop(1,'#ffba85')
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    c.strokeStyle='#54656071';c.lineWidth=3
    for(let i=0;i<5;i++){
      c.beginPath();c.moveTo(197,h);c.quadraticCurveTo(109+i*17,820,203-i*14,540+i*53);c.stroke()
      for(let j=0;j<7;j++){
        c.fillStyle=i%2?'#556f5077':'#73786b6b'
        c.beginPath();c.ellipse(142+i*12-j*7,742+i*33+j*7,22,3.5,-.6+.17*j,0,pi*2);c.fill()
      }
    }
    c.fillStyle='#384762';c.font='bold 19px Georgia';c.textAlign='center'
    c.fillText('MINERVA',w/2,69);c.font='13px Georgia';c.fillText('COLLEGE',w/2,91)
  })
  for(const [u,text] of [[2.114,left],[e.w-2.263,right]]){
    const a=u-1.328,b=u+1.326
    scroll([[a,5.692],[b,5.692],[b,top-.36],[a,top-.36]].map(([x,y])=>e.l.q(x,.271,y)))
    e.sign(a+.117,b-.117,6.072,top-2.365,text,'',{vertical:true,serif:true,fg:'#312d38'},.289)
  }
}

export function roofLetters(e,h0,h1,duan=false){
  const w=e.w,word=duan?'DUAN FAMILY COLLEGE':'MINERVA COLLEGE'
  const a=w*(duan?.501:.072),b=w*(duan?.985:.476),d=.263
  if(duan)for(let j=0;j<3;j++)e.bar(.036,e.w-.035,h0+.217+1.25*j,h0+.314+1.25*j,0x797981,.165,-.141)
  for(let i=0;i<12;i++){
    const z=a+(b-a)*i/11
    e.bar(z-.044,z+.044,h0-.43,h1-.521,0x919492,.197,-.208)
  }
  for(const h of [h0+.582,h1-.697])e.bar(a-.14,b+.14,h,h+.108,0x888a8c,d+.054,-.091)
  raised(e,word,a,b,h0+.286,h1-.326,d-.076,.206,duan?0x292938:0x294465,duan?0x3a3b40:0x81959f)
}

// The top level has a double-width open bay directly below the name.
export function cornerBalcony(e,b,y,h,lo=1,hi=3){
  const a=b*lo+.232,B=b*hi-.23,s=y+.49,t=y+h-.297
  e.panel(a,B,s,t,0x2b3037,.044)
  for(let j=0;j<6;j++){
    const u=a+j*(B-a)/6
    e.pane(u+.081,u+(B-a)/6-.069,s+.063,t-.075,j===2?0x666059:0x484c56,.084)
  }
  for(const x of [a,B]){
    e.bar(x-.088,x+.091,s-.107,t+.171,white,1.039,.075,silver,true)
  }
  e.bar(a-.103,B+.103,s-.111,s+.137,white,1.132,.07,silver,true)
  e.bar(a-.104,B+.104,t-.029,t+.249,white,1.132,.07,silver,true)
  e.bar(a,B,s+1.052,s+1.123,silver,.078,1.034)
  e.panel(a,B,s+.161,s+.944,'louver',1.024,0xa9acb0)
  for(let i=0;i<=9;i++){
    const x=a+.03+(B-a-.06)*i/9
    e.bar(x-.024,x+.024,s+.164,s+1.104,silver,.041,1.05)
  }
}

// Larger rooms sit behind different glazing, without AC cages.
export function frontWindows(s,x,z){
  // At the street the bands of large windows are a storey apart. The
  // second band uses the real A-room windows and the opening onto the
  // terrace. Keep the parapet low enough to see through from the rooms.
  const e=edge(s,[x,z],[67.756,z]),D=7.538
  e.panel(.014,e.w-.013,-15.143,-storey-.018,'basalt',.208)
  const bayStart=washLeft-x,bayEnd=washRight-x
  for(const [a,b] of [[.012,bayStart],[bayEnd,e.w-.012]])
    e.panel(a,b,-storey-.07,-.013,'porcelain',.221,0xfafaf8)
  e.panel(bayStart,bayEnd,-storey+3.356,-.013,'porcelain',.221,0xfafaf8)
  e.panel(bayStart,bayEnd,-storey-.087,-storey+.155,'porcelain',.221,0xfafaf8)
  e.bar(.009,e.w-.008,-.265,.113,white,.271,.101)
  e.bar(.012,e.w-.017,-storey-.363,-storey+.087,0xadadab,.401,.098)
  for(let j=0;j<6;j++){
    if(j===3){
      // The laundry window and its operable doorway are built on B1.
      e.panel(bayStart,bayEnd,-storey-2.418,-storey-1.098,'louver',.287,0x61676e)
      continue
    }
    const l=j===4?bayEnd+1.241:D*j+.872,r=j===2?bayStart-1.267:(j+1)*D-1.081
    const a=-storey+.562,b=-1.076
    e.panel(l-.157,r+.171,a-.108,b+.128,0x46494b,.232)
    for(let i=0;i<4;i++){
      const u=l+(r-l)*i/4,U=u+(r-l)/4
      e.pane(u+.033,U-.036,a+.017,b-.77,i%2?0x566973:0x52656c,.258)
      e.pane(u+.032,U-.029,b-.716,b,0x6f787d,.264)
      e.bar(u-.043,u+.037,a,b,0x383d3f,.126,.21)
    }
    e.bar(l-.193,r+.229,a-.193,a-.124,0xb5bab9,.382,.134)
    e.panel(l,r,-storey-2.418,-storey-1.098,'louver',.287,0x61676e)
  }
  // Full height glazing above the end of the valley gallery. The
  // white cheek joins the west wall to the cantilevered dormitory.
  const bay=edge(s,[x,44.193],[25.465,44.193])
  bay.bar(0,.638,.025,4.728,white,.32,-.188)
  bay.bar(4.964,5.378,.018,4.767,white,.287,-.134)
  bay.bar(.461,5.053,3.801,4.771,white,.38,-.201)
  bay.bar(.448,4.989,.082,.653,white,.197,-.151)
  bay.curtain(.629,3.813,1,1.091,{left:.616,right:5.041,trim:ink,band:.2,light:0,d:.085})
  bay.panel(.602,5.052,3.094,3.186,ink,.171)
  e.bar(.013,e.w-.017,3.52,4.792,white,.226,-.152)
  e.bar(.012,e.w-.024,4.709,5.307,white,.413,-.187)
  e.bar(.013,e.w-.029,4.671,4.715,0xafb0ad,.371,-.125)
  // A narrow gallery keeps the route from the elevator to the open
  // passage clear of every chair and the glass cheek.
  s.post(46.237,45.133,43.221,1.996,-.312,.095,0xcececa,white,0,true)
  s.patch(46.236,45.131,43.213,1.994,'northPavers',.129)
  s.rail([28.584,46.073],[67.767,46.073],.148,1.047)
  s.rail([67.757,46.072],[67.757,44.178],.138,1.047)
}

// The opposite arrow is visible on the south passage pier, behind
// the blue model in the college's photograph DSC00499.
function southArrow(e,m){
  const p=e.l
  const badge=p.k.art.illustration('Minerva · South Wing arrow',640,368,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,h)
    g.addColorStop(0,'#ffb269');g.addColorStop(.416,'#cf4287');g.addColorStop(1,'#302591')
    c.beginPath();c.moveTo(7,109);c.lineTo(188,4);c.lineTo(184,60)
    c.bezierCurveTo(403,63,554,141,635,255)
    c.lineTo(477,360);c.bezierCurveTo(399,255,310,222,186,222)
    c.lineTo(182,275);c.closePath();c.fillStyle=g;c.fill()
    c.lineWidth=13;c.strokeStyle=g;c.stroke()
    c.lineWidth=4;c.strokeStyle='#fff1ef';c.stroke()
    c.save();c.translate(380,176);c.rotate(.327)
    c.textAlign='center';c.fillStyle='#fff7f1';c.font='bold 66px sans-serif'
    c.fillText('南区大堂',-12,12,278);c.font='bold 17px sans-serif'
    c.fillText('Lobby of South Wing',-11,44,244);c.restore()
    c.beginPath();c.arc(143,121,37,0,2*pi);c.stroke()
    c.font='bold 58px sans-serif';c.fillStyle='#fffaf9';c.fillText('←',114,137)
  })
  badge([[m-.51,1.542],[m+.51,1.542],[m+.51,2.123],[m-.51,2.123]].map(([x,y])=>p.q(x,.236,y)))
}
export function northLogoEntrance(k,res,returnWing){
  const s=res.s,w=res.w,d=res.d,{post,patch}=s
  // Portal leaves and the two purple scrolls are part of the inhabited
  // lobby in minerva-b.js. Keep the stone frame in the street elevation.
  const doorX=-12.245,z0=-d*.5
  patch(doorX,z0+.249,8.706,2.536,'basalt',.174)
  const fr=edge(s,[w/2,z0],[-w/2,z0])
  // The lenticular returns are not equally spaced. Beyond the south
  // doors the next two piers are just one narrow sidelight apart.
  for(const [x,W,P] of [[8.638,2.14,1],[-.202,2.144,0],[-8.173,2.01,0],[-16.253,1.972,-1],[-20.126,1.878,0]]){
    const depth=x< -6?1.695:2.427
    const front=z0-.353
    post(x,front+depth/2,W-.008,depth,.084,4.757,0x2b2932)
    const p=edge(s,[x+W/2,front],[x-W/2,front])
    p.panel(0,W,.105,4.664,'courtStone',.016,0xefefff)
    for(const sign of signs){
      const u=x+sign*W/2
      s.panel([u+sign*.013,front],[u+sign*.013,front+depth],.094,4.62,'courtStone',0xd6d5e3)
    }
    for(let j=0;j<=5;j++)p.bar(0,W,.478+j*.824,.49+j*.824,0x24242e,.012,.018)
    p.bar(W*.5-.008,W*.5+.008,.1,4.64,0x252431,.012,.018)
    if(P)pinkDirection(p,W/2-.211,P===-1)
    flowerTrough(s,x+(x===-8.173?.318:0),front-.438,1.249,.736,.149,
      {colors:[0xee7482,0xc65b61,0xbb3044,0xffb4a0],density:41})
  }
  // The slim white brow sits under the lights over each open bay, not
  // across the fronts of the flanking granite piers.
  fr.bar(.014,w-.014,4.593,5.927,0x383940,2.144,-1.789,silver,true)
  fr.panel(.018,w-.021,4.599,5.938,'basalt',.36)
  illuminatedBand(k,fr,w/2-1.548,w/2+21.235,4.623,5.997,.397,'title')
  for(const [a,b] of [[-23.376,-21.052],[-19.193,-17.233],[-15.288,-9.146],[-7.183,-1.258],[.863,7.587],[9.694,14.921]]){
    const x=(a+b)/2,W=b-a
    post(x,z0+.614,W,2.866,4.543,4.621,0xd6d8dc,white,0,true)
    post(x,z0-.835,W,.065,4.514,4.624,white)
    for(let j=1;j<Math.floor(W/1.134);j++)post(a+j*W/Math.floor(W/1.134),z0+.611,.021,2.851,4.533,4.549,0x929094)
    for(const p of signs){
      const u=x+W*p*.289
      post(u,z0-.242,.159,.162,4.529,4.563,0xfef8df,white,0,true)
      s.diffuser(u,z0-.242,4.514,.119,.127,3.127,3.816,.254)
    }
  }
  // Smoky clerestory behind the brow, above the actual double doors.
  const header=edge(s,[-7.541,-7.939],[-17.304,-7.939])
  header.bar(.012,header.w-.015,3.518,4.166,0x313239,.221,-.229)
  header.bar(.012,header.w-.015,4.158,4.567,0xa19c92,.276,-.07,0x948f85,true)
  for(let i=0;i<8;i++){
    const a=header.w*i/8
    header.panel(a+.013,a+header.w/8-.012,3.528,4.14,i%3?0x393944:0x363843,.023)
  }
  header.bar(.006,header.w-.012,3.504,3.564,0x23202a,.061,.004)
  cinema(res)
  const greeting=edge(s,[-1.215,z0+1.884],[-7.601,z0+1.884])
  greeting.bar(0,greeting.w,-.213,4.561,white,.112,-.148)
  greeting.panel(1.147,2.194,.997,2.432,0x313439,.071)
  greeting.bar(4.027,5.613,.092,3.275,0x868584,.24,-.127)
  greeting.panel(4.139,5.61,.153,3.218,0x41413d,.125)
  greeting.bar(5.528,6.286,.148,2.321,ink,.113,.011)
  for(const i of [0,1])greeting.panel(5.554+.349*i,5.889+.349*i,.169,2.287,i?0x888987:0x939392,.14)
  greeting.bar(6.318,6.366,1.027,1.178,0x49454b,.095,.086)
  post(-4.186,z0+1.954,5.843,.503,3.809,4.233,0xbdbbb5,white,0,true)
  post(-4.617,z0+1.144,.111,.099,3.975,4.547,0x9e9c9a)
  // The through passage is one bay around the corner from the entrance.
  // Both this wing and the lift compartment have a separate white soffit.
  const r=returnWing.s,W=returnWing.w,D=returnWing.d
  const wall=edge(r,[W/2,-D*.5],[-W/2,-D*.5])
  const z=-D*.5
  for(const [a,b] of [[-20.387,-18.927],[-15.913,-14.873],[-12.592,-11.321],[-5.811,-4.754],
    [-2.237,-1.414],[1.399,3.093]]){
    r.post((a+b)*.5,z+.522,b-a,1.433,.062,4.023,0x343338)
    wall.panel(W/2-b,W/2-a,.112,3.937,'courtStone',.207)
    if(a===-12.592)southArrow(wall,W/2-(a+b)/2)
  }
  for(const u of [-11.971,-5.235])flowerTrough(r,u,z-.513,1.002,.592,.147)
  for(const [x,y] of [[-21.035,-11.32],[-5.806,-1.421]]){
    const inside=edge(r,[y,z+2.266],[x,z+2.266])
    inside.bar(.02,inside.w,.013,4.124,white,.142,-.082)
    r.post((x+y)/2,z+1.121,y-x,3.412,3.858,4.235,0xe6e6e1,white,0,true)
    r.diffuser((x+y)/2,z+1.144,3.854,.164,.121,4.685,3.324,.73)
  }
  // Set the dark return slightly behind the side of the step. The small
  // window below the high light is a recessed grille with stone reveals.
  const recess=edge(r,[1.437,z+.204],[-2.229,z+.204])
  recess.bar(0,3.666,.064,3.982,0x303038,.11,-.081)
  recess.panel(.002,3.664,.101,3.936,'courtStone',.035)
  for(const [x,X,h,H] of [[1.264,2.579,.839,1.482],[1.269,2.572,2.789,3.97]]){
    recess.panel(x,X,h,H,0x171922,.057)
    for(let i=0;i<9;i++)recess.bar(x+i*.147,x+.034+i*.147,h,H,0x2d2c32,.047,.065)
    for(const v of [h,H])recess.bar(x-.036,X+.046,v-.033,v+.024,0x444149,.107,.047)
  }
  // Five treads, narrow return at the top and a stainless handrail.
  for(let j=0;j<5;j++){
    const u=-3.489,v=z+.084+(j+.5)*.313
    r.post(u,v,2.435,.315,.085,.293+j*.154,0xaea7a2,0xd4cbc6)
    r.post(u,v-.143,2.401,.029,.283+j*.154,.304+j*.154,0x675f5d)
  }
  r.post(-3.489,z+1.907,2.438,.573,.052,.909,0xafa698,0xe6ddd4)
  const hand=(v,h)=>r.q(-4.508,z+v,h)
  for(let i=0;i<=5;i++){
    const v=.13+i*.313,y=.259+.154*i
    beam(k,hand(v,y-.064),hand(v,y+.973),.033,.037,0x898587)
  }
  for(const y of [.411,.663,.972]){
    const w=y>.9?.053:.021
    beam(k,hand(.062,y+.224),hand(1.672,y+1.019),w,w,0xa6a2a2)
    beam(k,hand(1.672,y+1.019),hand(2.111,y+1.019),w,w,0xb8b7b5)
  }
  const top=edge(r,[-2.338,z+2.131],[-4.673,z+2.131])
  top.bar(.046,2.24,.827,3.717,0xece7e3,.113,-.114)
  top.bar(.119,.897,.913,3.083,0x8b8681,.063,.012)
  top.panel(.155,.864,.94,3.025,0xb9b5ac,.086)
  top.bar(.756,.84,1.847,1.896,0x493f42,.089,.091)
  top.sign(.34,.72,2.425,2.564,'A','',{fg:'#fefffb',bg:'#706e72'},.122)
  r.patch(-8.534,0,5.637,D,'mosaic',.157)
  // The table group sits within the light at the far end. Retain the
  // clear centreline both here and across the A corridor.
  for(const [u,v] of [[-10.169,3.704],[-6.805,4.945]]){
    const p=room(r,u,v,0,.16)
    for(const t of signs){
      for(const dir of signs)chair(p,t*.289,dir*.648,dir>0?0:pi,0x58413c,true)
    }
    p.post(0,0,1.286,.693,.689,.749,0x4c3936,0x74554d)
    for(const a of signs)for(const b of signs)p.post(a*.536,b*.273,.039,.043,0,.693,0x403739)
  }
  // Paired housekeeping bin and red bag tucked against the right pier.
  for(const [x,v,c] of [[-10.92,z+.428,0x272e3b],[-10.556,z-.069,0xd33923]]){
    for(const t of signs){
      r.post(x+t*.21,v,.064,.345,.137,.206,0x34323a)
      r.post(x+t*.223,v,.031,.04,.197,1.203,0x83807c)
    }
    r.post(x,v,.39,.348,.218,.783,c)
    r.post(x,v,.421,.377,.739,.908,c)
    r.post(x,v,.459,.414,.905,.947,0x3e3d42)
    r.post(x,v,.479,.045,1.189,1.225,0x27262b)
  }
  wall.bar(15.841,41.973,3.942,5.251,0x383940,1.172,-.99,white,true)
  wall.panel(15.841,41.973,3.926,5.272,'basalt',.203)
  illuminatedBand(k,wall,15.876,41.922,3.94,5.232,.238,'current')
  for(const [a,b] of [[-15.102,-12.68],[-11.327,-5.833],[-4.736,-2.22]]){
    r.post((a+b)/2,z+.239,b-a,1.525,3.88,3.982,white,white,0,true)
  }
  r.post(-8.53,-.083,5.556,D-.079,3.799,3.921,0xece9e4,white,0,true)
  for(let i=0;i<5;i++){
    const v=z+2.026+3.661*i
    r.diffuser(-8.476,v,3.746,.236,.107,5.125,3.73,.778)
    r.post(-8.476,v,.257,.141,3.748,3.817,0x948f89,white,0,true)
    for(const j of signs){
      r.post(-8.522+j*1.58,v,.145,.138,3.756,3.823,0x908f8c,white,0,true)
    }
    r.post(-8.514,v-1.621,5.462,.033,3.786,3.809,0xc1bebb)
  }
  k.passage('Minerva · foyer to through passage',s.q(doorX,-d*.5+.706,.18),
    s.q(doorX,-d*.5-3.647,.151),r.q(-8.573,z-4.033,.129),r.q(-8.573,D*.5+.348,.136))
  k.flush('Minerva · west-facing foyer, through passage and planted piers')
}

export function frontGallery(k,s){
  const {post,patch}=s
  // Extend the gallery to the return stair. An unbroken upper wall would
  // close this physical connection to the arrival plaza.
  const glass=edge(s,[5.308,44.415],[20.068,44.415])
  glass.panel(.006,glass.w-.003,-11.49,-storey+.445,'basalt',.114)
  // Cut through above the sill for the B1 service corridor.
  glass.curtain(-9.621,-.175,2,1.381,{trim:0x525257,d:.186,step:2,band:.218,fins:.22,
    openings:[[.958,11.316,-storey+.364,-2.146]]})
  glass.panel(.02,.944,-5.071,-4.693,0xb8c9ce,.406)
  glass.panel(11.332,glass.w-.01,-5.071,-4.693,0xb8c9ce,.406)
  post(16.871,39.356,23.822,9.503,4.736,5.235,0xb0b1af,white,0,true)
  patch(16.879,39.301,23.711,9.419,'sand',5.281)
  for(const x of [9.697,16.932,24.341])for(const z of [35.211,42.943]){
    post(x,z,.837,.886,.038,4.973,0x58575b)
    post(x,z,1.116,1.172,4.189,4.642,0x494953)
  }
  s.rail([5.19,43.89],[27.944,43.89],5.31,.96)
  s.rail([4.938,44.383],[18.434,44.383],.119,1.068)
  k.flush('Minerva · glass corner and open-sided upper walk')
}
function publicFlight(s,x,z,length,w,h,t,yaw){
  const f=site(s.k,[...s.p(x,z),s.angle+yaw],s.y(x,z))
  const n=Math.ceil((t-h)/.173),step=(t-h)/n,dx=length/n
  const {k}=s
  for(let i=0;i<n;i++){
    const y=h+(i+1)*step
    f.post((i+.5)*dx,0,dx+.006,w,-1.68,y-.016,0xa7a69f,silver)
    f.patch((i+.5)*dx,0,dx,w,'granite',y)
    f.patch((i+.104)*dx,0,.049,w-.014,0xe9e7e2,y+.018)
  }
  for(const side of signs){
    const v=side*(w*.5-.056)
    const g=(u,offset)=>f.q(u,v,h+(t-h)*u/length+offset)
    for(const y of [.237,.617,1.058])beam(k,g(0,y),g(length,y),.073,.068,y===1.058?0x805043:0x393a3c)
    for(let i=0;i<length/.173;i++){
      const p=i*.173
      beam(k,g(p,-.165),g(p,1.068),.028,.029,0x303139)
    }
  }
}
// Basalt retaining face and the flat handrail between flights.
function cheek(t,z,end,h,y,landing=false){
  const {k}=t,x=stairX
  const skin=[t.q(x-.021,z,-1.09),t.q(x-.021,end,-1.09),
    t.q(x-.021,end,y+.129),t.q(x-.021,z,h+.129)]
  k.art.skin('basalt',skin,z-end,1.249+(h+y)*.5,0xa9adb5)
  for(const [offset,width,color] of [[.146,.242,0x47494b],[.203,.268,0x37373b]]){
    beam(k,t.q(x+.052,z,h+offset),t.q(x+.052,end,y+offset),width,.074,color)
  }
  if(!landing)return
  for(const a of [x+.056,5.262]){
    for(const u of [.237,.617,1.058]){
      beam(k,t.q(a,z,h+u),t.q(a,end,y+u),.073,.068,u===1.058?0x805043:0x393a3c)
    }
    for(let d=.041;d<z-end;d+=.173)t.post(a,z-d,.028,.029,h-.031,h+1.026,0x303139)
  }
}
export function foreStair(k,s,l,path,base){
  // The bands of wider seating narrow towards the foot of the steps.
  // A clear strip at the left rail continues to the landing at the letters.
  const t=site(k,base,landingY)
  const rise=l.y(0,0)+.108-landingY
  const start=landingZ,run=6.363,stride=7.645
  const width=13.902,x=stairX+width/2
  const stair=[]
  for(let i=0;i<3;i++){
    const h=rise*i/3,y=rise*(i+1)/3,z=start-i*stride
    publicFlight(t,x,z,run,width,h,y,-pi/2)
    const gap=stride-run
    cheek(t,z,z-run,h,y)
    cheek(t,z-run,z-stride,y,y,true)
    t.post(x,z-run-gap/2,width,gap,-.91,y-.017,0xaaa9a3,silver)
    t.patch(x,z-run-gap/2,width,gap+.005,'banded',y+.011)
    stair.push(t.q(-7.342,z+.279,h))
    for(let j=0;j<5;j++){
      const wide=1.052+i*3.362+j*.564
      const u=stairX+1.988+wide/2,v=z-(j+.5)*run/5
      const H=h+(j+1)*(y-h)/5
      t.post(u,v,wide,run/5-.015,H-(y-h)/5-.06,H+.044,0xb5a997,0xc6bdaf)
      if(j!==1&&i!==0)t.patch(u,v,wide-.019,run/5-.019,'ash',H+.065,0xd6cabc)
      t.patch(u,v+.557,wide-.049,.059,0xe7dbb6,H+.072)
    }
  }
  const top=start-3*stride
  cheek(t,top,50.281,rise,rise,true)
  t.post(x,(top+50.211)/2,width,top-50.211,-.941,rise-.038,0x787577,0xb4b0ab)
  t.patch(x,(top+50.211)/2,width,top-50.205,'banded',rise+.013)
  const colors=[0xc24a31,0xda8d23,0xa89d3d,0x5799a3,0xcf6249,0x4e9f96,0xc78b36]
  const e=edge(l,[-6.506,51.188],[4.881,51.188])
  e.bar(.013,11.264,.078,.262,0x737676,.648,-1.062,concrete)
  e.panel(.082,11.144,.264,.696,'hedge',-.772)
  for(const [j,ch] of Array.from('MINERVA').entries()){
    const u=[.231,2.124,2.881,4.574,6.153,7.854,9.527][j]
    const w=[1.711,.482,1.494,1.343,1.482,1.519,1.538][j]
    raised(e,ch,u,u+w,.254,1.677,.002,.573,colors[j],colors[j],900)
  }
  // At this split the external stair turns east and clears the west
  // return of the glass lobby on the way to the 1F covered walk.
  const step=site(k,base,l.y(0,0))
  const end=s.y(0,0)-l.y(0,0)+.138
  publicFlight(step,5.327,49.217,13.632,6.766,.114,end,0)
  step.post(23.837,48.291,9.804,9.175,-7.749,end-.047,0xb9b7b2,silver)
  step.patch(23.837,48.299,9.801,9.167,'mosaic',end)
  step.rail([19.08,52.867],[28.563,52.867],end,1.132,ink)
  step.rail([28.553,52.89],[28.553,46.081],end,1.132,ink)
  step.post(21.677,45.271,5.063,3.752,-3.021,end-.179,0xa3a4a8)
  k.passage('Minerva · street stair past the letters, then turn to the gallery',
    path.q(-7.342,85.912),path.q(-7.342,78.233),...stair,t.q(-7.342,51.846,rise),l.q(-7.342,48.483,.108),
    l.q(5.286,48.491,.109),s.q(19.112,48.49,.137),s.q(21.681,48.49,.137),
    s.q(21.681,45.139,.129),s.q(38.103,45.162,.137),
    s.q(38.069,38.029,.131),s.q(38.071,19.517,.129),s.q(35.725,13.317,.143))
  // Return wall with planted strips, visible below the orange wing.
  const ledge=rise+end-.108
  const ret=edge(t,[28.814,53.041],[28.814,44.411])
  ret.panel(.031,8.589,.027,ledge-.06,'terrazza',.041)
  ret.panel(.16,8.433,2.029,ledge-1.413,'hedge',.099)
  for(let i=0;i<7;i++){
    const u=.97+1.12*i
    ret.panel(u-.067,u+.132,1.584,ledge-1.136,'louver',.166)
  }
  t.panel([18.951,52.964],[28.764,52.964],-.148,ledge,'terrazza')
  t.panel([19.379,53.04],[28.441,53.04],1.061,ledge-.606,'hedge')
  t.post(12.135,48.625,13.614,8.081,-.137,rise-.061,0x9b9995)
  for(let j=0;j<27;j++){
    const u=5.327+j*13.632/27
    t.panel([u,52.722],[u+.506,52.722],.087,rise+(end-.114)*(j+1)/27,'terrazza',0xf6f6ed)
  }
  k.flush('Minerva · stepped seating, multicolour letters and upper turn')
}

// North tower. The narrow chamfered core breaks the repeating window
// grid: the return has the college name, slot windows and dark shutters.
export function northCorner(k,s,wing,spine){
  const H=wing.heights[0]
  const P=[[48.823,-22.124],[48.814,-18.173],[49.955,-16.293],[54.418,-16.257],[55.477,-24.351]]
  const E=shell(s,P,3.738,H-.021,white,'roof',0xffffff,true)
  const name=E[0]
  name.sign(.741,3.661,H-10.391,H-1.051,'厚含書院','',{fg:'#20202a',vertical:true,serif:true},.14)
  for(let i=0;i<9;i++){
    const h=4.74+3.223*i
    E[2].reveal(.368,1.29,h+1.01,h+1.931,.171,0x929ca4,ink,1,.088)
    E[2].reveal(2.907,4.319,h+.781,h+2.352,.143,0x96a3b0,ink,2,.094)
  }
  for(let i=0;i<3;i++){
    const e=E[i]
    e.panel(.009,e.w-.01,3.647,4.79,'basalt',.085)
    e.panel(.004,e.w-.003,H-.126,H+3.471,'screen',.025)
    e.bar(0,e.w,H+3.438,H+3.612,0xadb2b4,.171,-.113)
  }
  volume(s,49.728,-20.453,1.271,1.409,.052,3.906,'basalt')
  const f=wing.first[1]
  f.panel(.022,16.363,3.764,4.803,'basalt',.137)
  const z=-spine.d/2
  const g=spine.s
  const face=edge(g,[spine.w*.5,z],[-spine.w*.5,z])
  illuminatedBand(k,face,9.786,spine.w/2-1.575,4.623,5.997,.407,'whale')
  illuminatedBand(k,f,.053,16.173,3.782,4.805,.207,'arches')
  // The north hall sign belongs on the angled return beside the glazing.
  face.panel(9.914,19.215,3.706,4.614,'basalt',.379)
  face.bar(12.861,15.486,.139,3.813,0x302d35,.976,-1.121)
  k.flush('Minerva · north entrance and narrow white corner')
}
