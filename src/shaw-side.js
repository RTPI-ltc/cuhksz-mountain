// VR 158. A tiled counter and small seating alcove opposite the stair.
// The mural and screens are drawn here. No cropped photograph is used.
import {pi,signs,arc} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {room,ceiling,white,ink} from './community-rooms.js'
import {aircon,hotLine,queue} from './food-hall.js'
import {chair,mealTable,dinerSeat} from './hall-furniture.js'
import {column,beam} from './spatial.js'

const oak=0xd4ab6d,moss=0x555631,iron=0x333332
function mural(c,w,h){
  const horizon=c.createLinearGradient(0,0,0,h)
  horizon.addColorStop(0,'#a17549')
  horizon.addColorStop(1,'#e0bd78')
  c.fillStyle=horizon;c.fillRect(0,0,w,h)
  for(let j=0;j<5;j++){
    c.fillStyle=['#e0b665','#e9ca81','#b68b48','#eacf86','#ac7234'][j]
    c.beginPath();c.moveTo(0,h)
    for(let i=0;i<=20;i++)c.lineTo(w*i/20,59+36*j+19*Math.sin(i*.43-j*.74)+13*Math.cos(i*.91))
    c.lineTo(w,h);c.fill()
  }
  for(let i=0;i<7;i++){
    const x=731,y=119-i*13,a=27-i*2.3
    c.fillStyle='#ffe8a3';c.fillRect(x-a,y,a*2,13)
    c.fillStyle='#633822';c.fillRect(x-a-3,y-1,a*2+6,4);c.fillRect(x-3,y+5,6,8)
  }
  function ellipse(u,v,a,b,col){
    c.fillStyle=col;c.beginPath();c.ellipse(u,v,a,b,0,0,2*Math.PI);c.fill()
  }
  function bowl(u,v,r){
    ellipse(u+7,v+31*r,81*r,22*r,'#815637')
    ellipse(u,v,76*r,49*r,'#332320')
    ellipse(u,v-11*r,75*r,39*r,'#fff2c4')
    ellipse(u,v-12*r,61*r,30*r,'#784024')
    for(let j=0;j<6;j++)ellipse(u+33*r*Math.cos(j),v-11*r+13*r*Math.sin(j),12*r,6*r,j%2?'#cc492b':'#798543')
  }
  bowl(501,148,1);bowl(221,87,.714);bowl(334,157,.394)
  c.lineWidth=6;c.strokeStyle='#ffeab9'
  for(let j=0;j<8;j++){
    c.beginPath();c.moveTo(449+j*5,41);c.bezierCurveTo(451+j*6,85,495+j*5,100,482+j*5,144);c.stroke()
  }
  c.lineWidth=5;c.strokeStyle='#351d14'
  for(const j of signs){c.beginPath();c.moveTo(405,49+j*5);c.lineTo(600,31+j*8);c.stroke()}
  for(let j=0;j<41;j++){
    const x=43+((519*j)%898),y=188+14*Math.sin(j*3.679)
    if(x<395||x>599)ellipse(x,y,5,3,j%2?'#884321':'#633220')
  }
}
function fret(c,w,h){
  c.fillStyle='#652b1a';c.fillRect(0,0,w,h)
  c.strokeStyle='#aa5834';c.lineWidth=7
  for(let i=-h;i<=w;i+=38){
    c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.moveTo(i,h);c.lineTo(i+h,0);c.stroke()
  }
}
function box(s,x,z,a=0){
  const f=room(s,x,z,a),{post,k,q}=f,w=1.015
  post(0,0,w,.369,.015,.619,0xfbfaf5)
  post(0,0,w-.07,.297,.619,.651,0x3f3427)
  for(const j of signs){
    k.art.illustration('Shaw · crossed planter screen',160,80,fret)(
      [[-.396,.154],[.396,.154],[.396,.518],[-.396,.518]].map(([u,y])=>q(u*j,j*.191,y)))
  }
  k.indoorBed?.(f,0,0,w,.394,.656)
  for(let i=0;i<6;i++){
    const u=-.44+i*.17,v=Math.sin(i*2.731)*.071
    f.post(u,v,.173,.224,.646,.818+.06*Math.sin(7*i),0x334c32)
    for(let j=0;j<6;j++){
      const t=i+j*1.055,b=Math.cos(t),r=Math.sin(t),p=(a,c,h)=>q(u+a*b-c*r,v+a*r+b*c,h)
      k.quad(p(0,0,.746),p(.111,-.084,.896),p(.244,0,.687+.136*b),p(.111,.084,.889),
        [0x42562b,0x638440,0x436720,0x335024,0x556d27][(i+j)%5])
    }
  }
}
function chairWood(s,x,z,a){
  const f=room(s,x,z,a),{k,q}=f
  for(const i of signs)for(const j of signs)
    beam(k,q(i*.188,j*.193,.01),q(i*.149,j*.14,.459),.033,.035,oak)
  for(const i of signs){
    beam(k,q(i*.185,.181,.123),q(i*.185,-.176,.123),.03,.03,oak)
    beam(k,q(i*.137,.149,.355),q(i*.191,.192,.822),.039,.042,oak)
  }
  f.base(arc(0,0,.214,.211,0,2*pi,9),.414,.457,oak,oak,true)
  f.base(arc(0,0,.221,.209,0,2*pi,10),.454,.504,moss,moss,true)
  for(let i=0;i<5;i++){
    const at=(j,y,d)=>q(.302*Math.sin(j*.34-.85),.309*Math.cos(j*.34-.85)-.046+d,y)
    k.quad(at(i,.731,0),at(i+1,.731,0),at(i+1,.848,0),at(i,.848,0),oak)
    k.quad(at(i,.848,0),at(i+1,.848,0),at(i+1,.848,-.036),at(i,.848,-.036),0xeec48e)
    k.quad(at(i,.731,-.036),at(i+1,.731,-.036),at(i+1,.848,-.036),at(i,.848,-.036),0xc99760)
  }
  dinerSeat(s,x,z,a,'rice',.465,.783,.484)
}
function round(s,x,z,angle){
  const {post}=s
  s.k.span?.(s,'round',x,z,1.776,1.776,0)
  column(s,x,z,.076,.012,.762,iron,8)
  post(x,z,.456,.451,.014,.049,iron)
  s.base(arc(x,z,.518,.506,0,pi*2,18),.713,.781,oak,0xe3bc7c,true)
  post(x,z,.136,.107,.783,.871,0xf6c772,white)
  post(x,z,.071,.016,.877,.925,white)
  for(let i=0;i<4;i++){
    const a=i*pi*.5+angle
    chairWood(s,x-.756*Math.sin(a),z+.758*Math.cos(a),a)
  }
}
function lamps(s,x,z){
  const {post}=s
  post(x,z,.015,.016,2.147,3.419,iron)
  for(let j=0;j<3;j++){
    const y=2.051+j*.046
    column(s,x,z,.177-j*.029,y,y+.045,0xfff7df,10)
  }
  s.diffuser(x,z,2.048,.256,.257,2.52,1.853,1.19)
}
function nook(s){
  const {post,q,k}=s
  // Two long tables with a continuous cushioned seat at the far wall.
  post(-10.541,-6.532,7.241,.212,.023,3.442,0xd8ba8d)
  post(-10.54,-6.212,5.614,.423,.044,.477,0x97724d,0xc3aa88)
  post(-10.54,-6.367,5.637,.163,.348,.947,0xab8d64)
  post(-10.709,-6.374,5.054,.205,1.163,2.793,0xffeaad,white)
  k.art.illustration('Shaw · noodle mural',960,238,mural)(
    [[-13.145,1.327],[-8.259,1.327],[-8.259,2.736],[-13.145,2.736]].map(([x,y])=>q(x,-6.265,y)))
  for(let j=0;j<2;j++){
    const x=-11.854+j*2.641
    post(x,-5.555,2.452,.824,.713,.776,0xcea673,0xe5bb82)
    for(const side of signs)post(x+side*.921,-5.552,.061,.621,.028,.724,iron)
    for(let i=0;i<4;i++)chairWood(s,x-.937+i*.624,-4.93,.038*(i-2))
    lamps(s,x,-5.526)
    post(x,-5.545,.176,.112,.776,.887,0xdcbc93,white)
  }
  for(const x of [-12.588,-10.644])box(s,x,-3.893)
  box(s,-9.08,.553,pi/2)
  box(s,-6.546,-3.407,pi/2)
  mealTable(s,-9.228,1.974,[0xec6432,0x797a76,0x363638,0x363638,0x797a76],0xfffcf1,0,2)
  lamps(s,-9.238,1.998)
  // Pair of square tables at the foot of the window.
  for(const z of [-5.876,1.676]){
    const x=-5.541
    mealTable(s,x,z,[0x81878b,0xea6227,0x303638,0x81878b,0xea6227,0x38383c],0xf1ece3,0,2)
    lamps(s,x,z)
  }
}

function returns(s){
  const {post}=s
  // At the side window the belts turn twice. Leave the inner end of
  // the run free so players can queue and can walk around the fridge.
  for(const v of [.107,-.873,-1.914])queue(s,[[-18.141,v],[-19.471,v],[-20.851,v]])
  for(let i=0;i<2;i++){
    const x=-20.924,z=.268+i*.629
    post(x,z,.846,.621,.006,2.038,0xa4aaab)
    post(x+.424,z,.062,.608,.279,1.703,0xbcc3bc)
    post(x+.476,z-.22,.043,.04,.801,1.447,frame)
    post(x+.462,z,.033,.551,1.793,1.941,ink)
    post(x+.487,z,.048,.132,1.876,1.904,0xc94c2b)
  }
  post(-21.489,.902,.112,2.369,.037,2.791,0x155c68)
  const r=edge(s,[-16.319,2.854],[-21.713,2.854])
  r.bar(0,r.w,.005,3.397,white,.251,-.18)
  r.bar(0,r.w,.015,.113,frame,.039,.063)
  r.bar(.977,2.893,.014,2.247,ink,.039,.072)
  r.bar(1.025,2.84,.09,2.193,0x505655,.04,.119)
  r.sign(1.61,2.314,2.29,2.478,'安全出口','',{bg:'#226836',fg:'#e3ffc9'},.107)
  for(const u of [1.211,2.817,3.907])for(const j of [.433,1.403])
    r.l.post(u,j,.066,.062,.023,.923,metal)
  for(const y of [.129,.916])r.l.post(2.548,.928,2.714,1.014,y,y+.065,metal,0xc0c1b8)
  for(let i=0;i<5;i++)r.l.post(1.962,.887,.572,.522,.977+i*.042,1.029+i*.042,0x848484)
  for(const x of [-19.297,-16.916]){
    post(x,-3.398,.583,.607,.014,.862,0x64432f)
    post(x,-3.371,.618,.656,.864,.917,metal,0xd3cebb)
    post(x,-3.085,.491,.043,.118,.746,ink)
  }
}
export function sideHall(s,p){
  const {post,q,k}=s
  ceiling(s,-13.034,-2.328,17.277,11.086,3.379,0xe7ecee,3.723)
  for(const x of [-19.784,-13.581,-7.253])aircon(s,x,-2.738,3.329)
  for(const [x,label,id] of [[-19.782,'秦味坊',0],[-15.977,'秦味小站',5]]){
    hotLine(s,x,-3.954,0,label,3.806,3.315,'tile',p,null,id)
    // Terracotta tile joints. Match the cabinet returns at the corner.
    for(let j=0;j<4;j++)for(let i=0;i<13;i++){
      const col=[0xba744b,0xc98a5a,0xb87247,0xcb8754,0xbf784d][(i*47+j*23)%5]
      post(x+(i-6)*.291,-3.757,.285,.03,.058+j*.212,.262+j*.212,col)
    }
    post(x,-3.727,3.807,.048,.911,.937,0xffefbb)
    post(x,-3.724,3.803,.049,.962,1.008,white)
    const u=x+(id?1.418:-1.406)
    post(u,-3.679,.476,.129,2.033,2.459,ink)
    post(u,-3.591,.435,.046,2.064,2.431,0x0d1015)
  }
  post(-14.258,-4.872,.383,1.892,.009,.971,0xbf7849,white)
  post(-14.278,-4.868,.417,1.892,.926,.994,white)
  const d=edge(s,[-17.35,-3.634],[-15.182,-3.634])
  d.bar(.074,.936,1.724,1.938,0x8d673f,.062,.024)
  d.sign(.109,.912,1.745,1.926,'现包水饺','',{fg:'#80361b',bg:'#fff2c6'},.101)
  returns(s)
  nook(s)
  round(s,-12.206,1.331,.628)
  // Rotate the four seats clear of the WC return without moving
  // either of the table centres visible in VR 158b.
  round(s,-14.035,1.379,1.247)
  k.passage('Shaw B · side counter',q(-7.752,.283,.01),q(-7.749,-.955,.013),
    q(-13.478,-.893,.017),q(-15.969,-.919,.014),q(-15.977,-2.966,.012))
}
