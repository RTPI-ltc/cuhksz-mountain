// The Minerva street wing only occupies the eastern part of this footprint.
// The remainder is a glass return and a lower covered walk. See the two
// adjoining faces of VR 188, and the oblique views 181 and 182.
import {cinema,illuminatedBand} from './minerva-art.js'
import {raised} from './cast-type.js'
import {site,pi,signs} from './site.js'
import {edge,shell,volume} from './envelope.js'
import {beam} from './spatial.js'
import {chair} from './hall-furniture.js'
import {room} from './community-rooms.js'
import {flowerTrough} from './horticulture.js'
import {groundcover} from './border.js'

const ink=0x292731,silver=0xbcbdbd,white=0xf3f4f3
const left='明理包含',right='弘毅寬厚'
export function couplets(e,x1,x2,w,a,b,d){
  for(const [x,text] of [[x1,left],[x2,right]]){
    e.bar(x-w/2,x+w/2,a-.032,b+.041,0x6b3862,.069,d-.066)
    e.sign(x-w/2+.013,x+w/2-.013,a,b,text,'',
      {bg:'#623054',fg:'#f5dea9',serif:true,vertical:true,font:'700'},d+.028)
  }
}

export function minervaEnd(e,start,top){
  e.panel(.019,e.w-.019,start-.036,top-.084,0xf6f6f2,.064)
  for(let i=0;i<5;i++){
    const y=start+i*3.204
    e.reveal(8.116,9.092,y+.982,y+2.214,.112,white,ink,1,.113)
    e.reveal(11.274,12.763,y+.538,y+2.513,.104,white,ink,1,.108)
    e.panel(11.24,12.794,y+1.821,y+1.894,ink,.247)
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
  for(const [u,text] of [[4.913,left],[e.w-1.727,right]]){
    const a=u-1.328,b=u+1.326
    scroll([[a,5.692],[b,5.692],[b,top-.36],[a,top-.36]].map(([x,y])=>e.l.q(x,.271,y)))
    e.sign(a+.117,b-.117,6.072,top-2.365,text,'',{vertical:true,serif:true,fg:'#312d38'},.289)
  }
}

export function roofLetters(e,h0,h1,duan=false){
  const w=e.w,word=duan?'DUAN FAMILY COLLEGE':'MINERVA COLLEGE'
  const a=w*(duan?.215:.113),b=w*(duan?.758:.674),d=.263
  if(duan)e.bar(.036,e.w-.035,h0+.14,h1-.13,0xe5e6e6,.224,-.055,white,true)
  for(let i=0;i<12;i++){
    const z=a+(b-a)*i/11
    e.bar(z-.044,z+.044,h0-.43,h1-.521,0x919492,.197,-.208)
  }
  for(const h of [h0+.582,h1-.697])e.bar(a-.14,b+.14,h,h+.108,0x888a8c,d+.054,-.091)
  raised(e,word,a,b,h0+.286,h1-.326,d-.076,.206,0x294465,0x81959f)
}

// Larger rooms sit behind different glazing, without AC cages.
export function frontWindows(e,start,end){
  const n=6,d=e.w/n
  const opening=[9.88,15.376]
  e.panel(.04,e.w-.04,start-.177,end,white,.216)
  e.bar(...opening,3.413,start+.022,0xb0ada8,.267,-.035)
  for(let j=0;j<n;j++){
    const l=.82+j*d,r=(j+1)*d-.83
    e.reveal(l,r,start+.35,end-.51,.265,0xc6d0cf,ink,4,.255,j===2||j===3?0x2c2a2b:'glass')
  }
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
  const doorX=-12.436
  patch(doorX,-d*.5+.249,8.706,2.536,'basalt',.174)
  for(const j of signs){
    const x=doorX+j*3.712
    post(x,-d*.5+.741,1.685,2.044,.092,4.261,0x292832)
    const p=edge(s,[x+.849,-d*.5-.316],[x-.849,-d*.5-.316])
    p.panel(.007,1.684,.145,4.003,'basalt',.016)
    if(j===-1)p.sign(.407,1.503,1.702,2.23,'北区大堂','LOBBY OF NORTH WING',{fg:'#fff7fc',bg:'#eb8bae'},.047)
    if(j===-1){
      const q=(x,y)=>p.l.q(x,.064,y)
      k.triangle(q(.121,1.802),q(.342,1.996),q(.342,1.616),0xffcce3)
      p.panel(.301,.401,1.772,1.851,0xffc2df,.068)
    }
    flowerTrough(s,x,-d*.5-1.042,1.31,.881,.145)
  }
  const fr=edge(s,[w/2,-d*.5],[-w/2,-d*.5])
  fr.panel(.018,w-.021,3.644,4.89,'basalt',.36)
  const art=k.art.illustration('Minerva linework',1536,132,(c,width,height)=>{
    c.strokeStyle='#80818c';c.lineWidth=1.42
    for(let i=0;i<26;i++){
      const x=52+60*i,y=17+(i*311)%111
      c.beginPath();c.moveTo(x-107,133-y)
      c.lineTo(x+94,y);c.lineTo(x+51,y-84);c.stroke()
      c.beginPath();c.arc(x,y,3+i%4,0,2*pi);c.stroke()
      c.beginPath();c.arc(x+24,y-86,3,0,2*pi);c.fillStyle='#d3d3cc';c.fill()
    }
    c.strokeStyle='#e8e6e0';c.lineWidth=2.57
    c.font='400 119px sans-serif';c.textAlign='center'
    c.strokeText('M I N E R V A   C O L L E G E',width/2,height*.834,width*.986)
  })
  const x=w/2-doorX
  art([[x-8.518,3.673],[x+8.52,3.673],[x+8.52,4.851],[x-8.518,4.851]].map(([v,h])=>fr.l.q(v,.391,h)))
  for(const [x,w] of [[doorX,5.873],[doorX+7.919,6.685],[doorX-6.89,4.662]]){
    post(x,-d*.5+.227,w,2.752,3.605,3.674,0xe9e5db,silver,0,true)
    s.diffuser(x,-d*.5+.266,3.589,.102,.124,4.174,3.449,.49)
  }
  cinema(res)
  const greeting=edge(s,[-4.108,-d*.5+1.346],[-8.704,-d*.5+1.346])
  greeting.bar(0,greeting.w,-.213,3.83,white,.112,-.148)
  greeting.panel(.196,1.073,1.05,2.047,0x4b4945,.071)
  greeting.door(3.183,1.376,2.327,.136,2,.148,false)
  // The through passage is one bay around the corner from the entrance.
  // Both this wing and the lift compartment have a separate white soffit.
  const r=returnWing.s,W=returnWing.w,D=returnWing.d
  const wall=edge(r,[W/2,-D*.5],[-W/2,-D*.5])
  const z=-D*.5
  for(const [a,b] of [[-20.387,-18.927],[-15.913,-14.873],[-12.867,-11.361],[-5.811,-4.642],
    [-2.383,-1.414],[1.399,3.093]]){
    r.post((a+b)*.5,z+.522,b-a,1.433,.062,3.962,0x343338)
    wall.panel(W/2-b,W/2-a,.112,3.718,'basalt',.207)
    if(a===-12.867)southArrow(wall,W/2-(a+b)/2)
  }
  for(const [x,y] of [[-21.035,-11.32],[-5.806,-1.421]]){
    const inside=edge(r,[y,z+2.243],[x,z+2.243])
    inside.bar(.02,inside.w,.013,3.879,white,.142,-.082)
    r.post((x+y)/2,z+.943,y-x,2.603,3.573,3.692,0xe6e6e1,white,0,true)
    r.diffuser((x+y)/2,z+1.144,3.559,.164,.121,4.685,3.324,.73)
  }
  for(let j=0;j<4;j++){
    const u=-3.663,v=z+.038+(j+.5)*.363
    r.post(u,v,2.079,.364,.103,.282+j*.154,0xada9a4,0xe9e3d4)
  }
  r.post(-3.663,z+1.923,2.172,.972,.052,.741,0xafa698,0xebe4d6)
  r.post(-3.654,z+2.133,1.756,.18,.732,3.243,ink)
  r.post(-3.654,z+2.016,1.522,.137,.731,3.142,0x81868b)
  r.post(-3.654,z+1.944,.028,.041,.856,3.145,ink)
  r.patch(-8.534,0,5.637,D,'mosaic',.157)
  for(const t of signs){
    const u=-8.535+t*1.817
    for(let i=0;i<2;i++)chair(room(r,0,0,0,.158),u+t*(i-.5)*.546,6.787,0,0x783632,true)
    r.post(u,6.061,1.394,.674,.861,.922,0x60342c)
    for(const a of signs)for(const b of signs)r.post(u+a*.596,6.059+b*.273,.063,.061,.158,.883,0x4f3527)
  }
  wall.panel(15.841,41.973,3.682,4.792,'basalt',.203)
  for(let i=0;i<25;i++){
    const u=16.047+i*.912
    const q=wall.l.q
    beam(k,q(u,.233,3.876),q(u+1.262,.233,i%2?4.091:4.761),.017,.019,0xd1cec6)
    beam(k,q(u+1.262,.233,i%2?4.091:4.761),q(u+.354,.234,4.657),.021,.016,0xaaaba9)
  }
  for(let i=0;i<5;i++){
    r.diffuser(-8.476,z+2.026+3.661*i,3.75,.236,.107,5.125,3.73,.778)
    r.post(-8.476,z+2.026+3.661*i,.257,.141,3.748,3.897,white)
  }
  k.passage('Minerva · foyer to through passage',s.q(doorX,-d*.5+.706,.18),
    s.q(doorX,-d*.5-3.647,.151),r.q(-8.573,z-4.033,.129),r.q(-8.573,D*.5+.348,.136))
  k.flush('Minerva · west-facing foyer, through passage and planted piers')
}

export function frontGallery(k,s){
  const {post,patch}=s
  // Extend the gallery to the return stair. An unbroken upper wall would
  // close this physical connection to the arrival plaza.
  const glass=edge(s,[5.308,44.415],[28.881,44.415])
  glass.panel(.006,glass.w-.003,-11.49,-.127,'basalt',.114)
  glass.curtain(-9.621,-.175,2,1.381,{trim:0x5c646a,d:.186,step:2,band:.218,fins:.22})
  glass.panel(.02,glass.w-.01,-5.071,-4.693,0xb8c9ce,.406)
  post(16.871,39.356,23.822,9.503,4.736,5.235,0xb0b1af,white,0,true)
  patch(16.879,39.301,23.711,9.419,'sand',5.281)
  for(const x of [9.697,16.932,24.341])for(const z of [35.211,42.943]){
    post(x,z,.837,.886,.038,4.973,0x58575b)
    post(x,z,1.116,1.172,4.189,4.642,0x494953)
  }
  s.rail([5.19,43.89],[27.944,43.89],5.31,.96)
  s.rail([4.938,44.383],[18.434,44.383],.119,1.068)
  s.rail([28.719,44.207],[67.023,44.207],.147,1.056)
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
export function foreStair(k,s,g,base){
  const tan=site(k,base,84.91)
  // Flight one, mid-landing and a right turn up to the gallery. Check
  // the full route including the landing, not just the two individual runs.
  const w=14.26
  const apron=site(k,base,(x,z)=>85.002-Math.max(0,z-78)*.083)
  apron.patch(-3.946,85.668,w+.245,15.421,'banded',.067)
  for(let i=0;i<3;i++){
    const h=.163+1.737*i,y=h+1.737,z=78.003-i*8.02
    publicFlight(tan,-3.947,z,6.769,w,h,y,-pi/2)
    tan.post(-3.947,z-7.396,w,1.267,-.608,y-.017,0xadaca8,silver)
    tan.patch(-3.947,z-7.396,w,1.253,'banded',y+.012)
  }
  tan.post(-3.949,48.761,w,10.801,-1.319,5.359,0xadaca8,silver)
  tan.patch(-3.949,48.758,w,10.81,'banded',5.393)
  publicFlight(tan,3.195,48.773,15.764,8.449,5.381,11.585,0)
  tan.post(23.828,48.406,9.839,9.614,-.391,11.541,0xa6a49f,silver)
  tan.patch(23.839,48.374,9.812,9.593,'mosaic',11.588)
  tan.rail([19.121,53.059],[28.463,53.059],11.582,1.133,ink)
  tan.rail([28.514,53.057],[28.514,44.49],11.581,1.146,ink)
  tan.rail([-10.91,43.518],[2.983,43.518],5.415,1.016,ink)
  k.passage('Minerva · street, two turns and the gallery',
    apron.q(-3.96,92.844,.106),tan.q(-3.96,78,.166),tan.q(-3.96,54.17,5.362),
    tan.q(-3.96,48.79,5.386),tan.q(3.203,48.79,5.386),tan.q(19.085,48.79,11.585),
    tan.q(21.681,48.79,11.58),s.q(21.681,43.791,.129),s.q(40.827,43.676,.137),
    s.q(40.786,38.029,.131),s.q(40.411,19.517,.129),s.q(35.725,13.317,.143))
  for(const [x,z,w,d] of [[13.04,55.721,17.68,2.16],[32.017,46.1,5.323,3.019],[46.071,46.161,8.292,2.007]]){
    tan.post(x,z,w,d,-.163,.79,0x526434)
    tan.patch(x,z,w,d,'hedge',.823)
    groundcover(tan,x,z,w,d,.834,Math.round(w*2),.811)
  }
  k.flush('Minerva · broad return stair, street landing and hedges')
}

// North tower. The narrow chamfered core breaks the repeating window
// grid: the return has the college name, slot windows and dark shutters.
export function northCorner(k,s,wing,spine){
  const H=wing.heights[0]
  const P=[[47.86,-27.679],[47.856,-22.537],[49.092,-20.835],[53.765,-20.827],[54.378,-25.751]]
  const E=shell(s,P,3.738,H-.021,white,'roof',0xffffff,true)
  const name=E[0]
  name.sign(.416,3.314,H-15.291,H-2.189,'厚含書院','',{fg:'#20202a',vertical:true,serif:true},.14)
  for(let i=0;i<12;i++){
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
  volume(s,49.17,-22.899,1.671,1.509,.052,3.906,'basalt')
  const f=wing.first[1]
  f.panel(.022,16.363,3.764,4.803,'basalt',.137)
  const z=-spine.d/2
  const g=spine.s
  const face=edge(g,[spine.w*.5,z],[-spine.w*.5,z])
  illuminatedBand(k,face,f)
  // The north hall sign belongs on the angled return beside the glazing.
  face.panel(9.914,19.215,3.709,4.844,'basalt',.379)
  face.bar(12.861,15.486,.139,3.813,0x302d35,.976,-1.121)
  k.flush('Minerva · north entrance and narrow white corner')
}
