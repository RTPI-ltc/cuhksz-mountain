// C203, C202 and C224. Keep furniture low enough or far enough off the
// centreline to preserve the sightlines in scenes 259, 260 and 258.
import {signs,pi,arc} from './site.js'
import {beam,column} from './spatial.js'
import {room,white,ink,black,picture} from './community-rooms.js'
import {metal} from './envelope.js'
import {calligraphy} from './dili-studios.js'
import {squish} from './dili-common.js'
import {pot} from './sports-fixtures.js'

const silver=0x999d9e,gold=0xd0a34c,pearl=0xe9ecee,wood=0xba8d54
export function flowers(s,x,z,y,hue){
  column(s,x,z,.068,y,y+.112,0xf3f0df,9,.087)
  for(let j=0;j<5;j++){
    const a=j*2.4
    const u=x+.084*Math.sin(a),v=z+.044*Math.cos(a),r=y+.217+.087*Math.sin(a*.6)
    beam(s.k,s.q(x,z,y+.103),s.q(u,v,r),.009,.009,0x779050)
    squish(s,u,v,r,.098,.083,.084,j%2?hue:0xffefa4)
  }
}
function stand(s,x,z,c){
  const f=room(s,x,z)
  f.base(arc(0,0,.396,.366,0,2*pi,22),.446,.489,c,c,true)
  for(let j=0;j<3;j++){
    const a=j*pi*2/3,u=Math.sin(a),v=Math.cos(a)
    beam(s.k,f.q(u*.347,v*.337,.024),f.q(u*.221,v*.221,.449),.044,.045,wood)
  }
}
function shade(e,w){
  const x=w*.248
  e.bar(x-.666,x+.653,2.237,2.957,0xd6cdb2,.033,.186)
  e.bar(x-.692,x+.696,2.921,2.988,silver,.084,.174)
  e.bar(x-.661,x+.664,2.235,2.254,silver,.049,.187)
  for(let i=0;i<4;i++){
    const u=.116+.11*i
    e.bar(u,u+.083,.223,.334,pearl,.027,.091)
  }
}
function seascape(c,w,h){
  const g=c.createLinearGradient(0,0,0,h)
  for(const [v,p] of [[0,'#e9e9e1'],[.34,'#e5e8ea'],[.55,'#d1e3fa'],[.657,'#8fb5dd'],[.691,'#a7bccf'],[.723,'#b8d3ee'],[.947,'#e6eaef'],[1,'#efeee5']])g.addColorStop(v,p)
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let i=0;i<180;i++){
    const x=(i*13.6394%1)*w,y=(.592+.221*(i*.27991%1))*h
    c.fillStyle=i%2?'#3462bd21':'#f3f7ff48'
    c.fillRect(x,y,61+112*(i%5),1+i%3)
  }
  for(let j=0;j<4;j++){
    c.beginPath();c.moveTo(0,h*.687)
    for(let i=0;i<136;i++){
      const u=(i+.05)/136,t=.5+.22*j
      const v=.689-(.052-.01*j)*Math.pow(1-u,2)*(.912+.273*Math.cos(33*u+t)+.136*Math.cos(55*u)+.053*Math.sin(i*1.633))
      c.lineTo(u*w,h*v)
    }
    c.closePath();c.fillStyle=['#6089bc','#5b7dab','#385e97','#293d70'][j];c.fill()
  }
  c.strokeStyle='#414353';c.lineWidth=2.3
  for(const [u,v,r] of [[.24,.344,18],[.415,.466,13],[.482,.413,8],[.53,.322,12],[.579,.407,17],[.653,.369,9],[.887,.444,14]]){
    const x=u*w,y=v*h
    c.beginPath();c.moveTo(x-r,y-r*.44);c.quadraticCurveTo(x-r*.41,y-r*.401,x,y)
    c.quadraticCurveTo(x+r*.23,y-r*.519,x+r,y-r*.422);c.stroke()
  }
}
function pod(s,panes,x,z,yaw){
  const f=room(s,x,z,yaw),{k,q,post}=f
  f.base(arc(0,0,.454,.418,0,2*pi,21),.035,.103,silver)
  column(f,0,0,.085,.103,.247,ink,9,.062)
  post(0,-.253,.122,.609,.105,.18,silver)
  // Bent metal cantilever and a separate suspension chain.
  const stem=t=>q(0,-.634*Math.sin(t),1.098+.976*Math.cos(t))
  for(let j=0;j<18;j++)beam(k,stem(.006+pi*j/18),stem(.006+pi*(j+1)/18),.041,.037,silver)
  column(f,0,.001,.017,1.825,2.081,silver,7)
  const pt=(a,b)=>{
    const r=.672*Math.cos(b)
    return q(Math.sin(a)*r,-Math.cos(a)*r,1.129+.688*Math.sin(b))
  }
  // Open-front transparent half shell. The rim traces the actual opening.
  for(let i=0;i<12;i++)for(let j=0;j<10;j++){
    const a=pi*(i/12-.5),A=a+pi/12,b=pi*(j/10-.5),B=b+pi/10
    panes.push([pt(a,b),pt(A,b),pt(A,B),pt(a,B)])
  }
  for(const t of signs)for(let j=0;j<16;j++){
    const angle=t*pi/2,b=pi*(j/16-.5)
    beam(k,pt(angle,b),pt(angle,b+pi/16),.024,.029,0xc1bdaf)
  }
  squish(f,0,-.031,.594,1.058,.924,.314,0xc9cdd6)
  squish(f,0,-.274,.947,.876,.548,.716,pearl)
  squish(f,0,-.119,.796,.614,.338,.251,white)
  for(const t of signs)squish(f,.387*t,-.081,.779,.341,.656,.294,0xced2db)
}


export function comfort({s,k,w,d,panes,left,right,rear,doors}){
  const q=left.l.q
  const L=d-1.281
  k.art.illustration('Diligentia · seabirds on the horizon',1024,592,seascape)(
    [q(.16,.084,.114),q(L,.084,.114),q(L,.084,2.969),q(.16,.084,2.969)])
  left.bar(L,L+.044,.01,3.02,white,.261,.032)
  shade(rear,w)
  for(const [i,z] of [-2.034,-4.55].entries()){
    pod(s,panes,.981,z,i?-1.209:-1.876)
    s.base(arc(1.845,z-.071,.428,.548,0,pi*2,20),.025,.051,0x35566a)
  }
  stand(s,.817,-3.27,0xd69e2a)
  flowers(s,.81,-3.201,.487,0xda6a8c)
  for(const [i,y] of [1.601,1.819,1.546,1.958,1.378].entries()){
    const x=1.823+.624*i
    right.bar(x-.104,x+.102,y-.176,y,white,.168,.094)
    if(i===1)pot(room(right.l,x,.154,0,y),0,0,.237)
    else flowers(right.l,x,.163,y-.078,[0x7750ad,0xdbe1e6,0x5b9440,0xdf7b70,0xacb0e8][i])
    for(const j of signs){
      const x0=x-.288,h=y+.159+Math.cos(x)*.156
      k.triangle(right.l.q(x0,.117,h),right.l.q(x0+j*.063,.142,h+.058),
        right.l.q(x0+j*.051,.138,h-.035),i%2?0x357fb1:0x283951)
    }
  }
  k.passage('Diligentia C203 · hanging seats',s.q(doors[0],-1.338),s.q(2.702,-2.118),s.q(2.747,-5.321))
}
function brush(c,w,h){
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,'#efebe2');g.addColorStop(.41,'#fffff6');g.addColorStop(1,'#fafaf6')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#645f55'
  for(let i=0;i<9;i++){
    const x=.257+.069*i
    c.beginPath();c.moveTo(x*w,h*.703)
    c.bezierCurveTo(x*w+64,h*.39,w*.788,h*.351,w*.708,h*.21)
    c.quadraticCurveTo(x*w+94,h*.614,x*w,h*.762)
    c.fillStyle=i%2?'#695b452a':'#392d243a';c.fill()
  }
  c.fillStyle='#ab4a32';c.fillRect(w*.129,h*.711,64,23)
}
export function quiet({s,k,w,d,right,rear,doors}){
  const {post,q}=s
  for(let j=0;j<3;j++){
    const x=2.149+1.057*j
    picture(right,x,1.678,.612,1.051,j===1?'Diligentia · leaves on paper':'Diligentia · ink',j===1?calligraphy:brush,.138)
  }
  shade(rear,w)
  for(const t of signs){
    const x=w*.5+.764*t
    stand(s,x,-d+.914,t>0?white:gold)
    flowers(s,x-.121,-d+.948,.489,t<0?0xf0bd2c:0x659547)
  }
  for(const t of signs)for(let j=0;j<2;j++){
    const x=w*.5+t*.865,z=-2.678-j*1.043
    post(x,z,1.713,1.033,.023,.072,0xafa283)
    s.patch(x,z,1.687,1.018,'oakDeck',.076,0xe4dabb)
    const a=x+.356*t
    s.base(arc(a,z,.381,.352,0,pi*2,22),.075,.191,0xc4ae78,0xe0c48c)
    for(let m=1;m<4;m++){
      const r=m*.086
      for(let i=0;i<14;i++){
        const p=j=>q(a+Math.cos(j*pi/7)*r,z+.906*r*Math.sin(j*pi/7),.193)
        beam(k,p(i),p(i+1),.009,.004,0xc8ad75)
      }
    }
  }
  for(const x of [.288,.868])post(x,-.52,.047,.451,.028,.473,wood)
  for(let i=0;i<3;i++)post(.574,-.52,.641,.455,.109+.181*i,.156+.181*i,0xd6ad78)
  k.passage('Diligentia C202 · straw mats',q(doors[0],-1.343),q(2.021,-4.779))
}
function recliner(s,x,z,a){
  const f=room(s,x,z,a),{post}=f
  const leather=0x402420,saddle=0x532e29,lining=0x271b19
  post(0,.019,.773,1.29,.032,.136,ink)
  post(0,0,.628,1.184,.118,.321,lining)
  squish(f,0,0,.456,.828,1.396,.473,saddle)
  squish(f,0,-.388,.909,.718,.554,.977,leather)
  squish(f,0,-.475,1.28,.631,.462,.353,saddle)
  squish(f,0,-.304,1.232,.391,.221,.312,lining)
  for(const j of signs){
    squish(f,j*.404,.081,.603,.276,1.273,.633,leather)
    squish(f,j*.382,.052,.825,.227,.903,.223,lining)
    squish(f,j*.337,-.31,1.091,.246,.491,.551,saddle)
    squish(f,j*.172,.718,.416,.379,.411,.672,leather)
    squish(f,j*.172,.801,.465,.253,.261,.474,lining)
    post(j*.171,.891,.224,.299,.104,.201,black)
    post(j*.424,.043,.057,.566,.271,.322,0x917959)
  }
  post(.509,.271,.077,.21,.83,.851,metal)
}
export function massage({s,k,w,d,left,right,doors}){
  const {q}=s
  recliner(s,w-1.016,-d+1.293,pi/2)
  recliner(s,w-.986,-2.092,pi/2+.114)
  stand(s,w-.883,-3.379,wood)
  flowers(s,w-.93,-3.391,.491,0xe74b2c)
  for(const [e,x] of [[left,2.129],[right,2.72]]){
    e.bar(x-.604,x+.604,1.433,1.569,wood,.032,.074)
    for(let j=-2;j<3;j++)e.bar(x+.23*j-.013,x+.23*j+.013,1.466,1.522,0x9f5d32,.117,.093)
    e.bar(x-.714,x+.714,1.69,1.737,wood,.208,.067)
    for(const i of signs)e.bar(x+.552*i-.018,x+.552*i+.018,1.482,1.714,wood,.147,.067)
    pot(room(e.l,x-.281,.17,0,1.741),0,0,.202)
    squish(e.l,x+.344,.15,1.873,.243,.227,.252,gold)
  }
  k.passage('Diligentia C224 · recliners',q(doors[0],-1.26),q(1.127,-1.701),q(1.113,-5.268))
}
