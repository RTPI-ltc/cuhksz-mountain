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
  e.bar(.045,w-.043,1.986,2.279,white,.398,.056,white,true)
  // The blind covers the high opening, beside the wall-mounted unit.
  for(let j=0;j<6;j++){
    const a=j/6,b=(j+1)/6
    const point=t=>e.l.q(w*.793+.373*t,.272,2.43-.174*Math.sin(Math.PI*t))
    beam(e.l.k,point(a),point(b),.022,.021,0xb5ac9d)
  }
  e.bar(w-.431,w-.331,2.328,2.47,white,.043,.102)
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
  const L=d-.283
  k.art.illustration('Diligentia · seabirds on the horizon',1024,592,seascape)(
    [q(.16,.084,.114),q(L,.084,.114),q(L,.084,2.969),q(.16,.084,2.969)])
  left.bar(L,L+.044,.01,3.02,white,.261,.032)
  shade(rear,w)
  for(const [i,z] of [-2.066,-5.024].entries()){
    pod(s,panes,1.081,z,i?-1.258:-1.921)
    s.base(arc(1.922,z-.017,.391,.472,0,pi*2,20),.025,.051,0x35566a)
  }
  stand(s,.471,-3.569,0xe9ba28)
  flowers(s,.478,-3.574,.488,0xc47b9a)
  for(const x of [3.075,3.739,3.891,4.317]){
    left.bar(x-.074,x+.074,.016,.306,white,.028,.091)
    left.bar(x-.015,x+.015,.269,.446,0xdbd6bf,.026,.119)
  }
  for(const [i,[t,y]] of [[-4.066,1.596],[-3.42,1.753],[-2.895,2.052],[-2.491,1.527],[-1.021,1.807]].entries()){
    const x=d+t
    right.bar(x-.104,x+.102,y-.176,y,white,.168,.094)
    const h=y+.157
    for(const j of signs)beam(k,right.l.q(x+j*.093,.165,y-.041),right.l.q(x,.116,h),.009,.009,0xa59468)
    if(i===1)pot(room(right.l,x,.154,0,y),0,0,.214)
    else flowers(right.l,x,.163,y-.084,[0x7750ad,0xdbe1e6,0xe68387,0x76975e,0xe2b446][i])
    for(const j of signs){
      const x0=x-.218,h=y+.114+Math.cos(x)*.134
      k.triangle(right.l.q(x0,.117,h),right.l.q(x0+j*.063,.142,h+.058),
        right.l.q(x0+j*.051,.138,h-.035),i%2?0x357fb1:0x283951)
    }
  }
  k.passage('Diligentia C203 · hanging seats',s.q(doors[0],-1.338),s.q(2.446,-2.118),s.q(2.432,-5.334))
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
    const x=2.47+.986*j
    picture(right,x,1.854,.618,1.124,j===1?'Diligentia · leaves on paper':'Diligentia · ink',j===1?calligraphy:brush,.138)
  }
  shade(rear,w)
  for(const t of signs){
    const x=w*.5+.652*t
    stand(s,x,-d+.914,t>0?white:gold)
    flowers(s,x-.121,-d+.948,.489,t<0?0xf0bd2c:0x659547)
  }
  for(const t of signs)for(let j=0;j<2;j++){
    const x=w*.5+t*.797,z=-2.631-j*1.614
    post(x,z,1.583,1.595,.023,.061,0xafa283)
    s.patch(x,z,1.567,1.575,'libraryFelt',.064,0xe4dabb)
    const a=x+.424*t
    s.base(arc(a,z,.381,.352,0,pi*2,22),.075,.191,0xc4ae78,0xe0c48c)
    for(let m=1;m<4;m++){
      const r=m*.086
      for(let i=0;i<14;i++){
        const p=j=>q(a+Math.cos(j*pi/7)*r,z+.906*r*Math.sin(j*pi/7),.193)
        beam(k,p(i),p(i+1),.009,.004,0xc8ad75)
      }
    }
  }
  for(const x of [.354,.829])post(x,-.52,.047,.451,.028,.473,wood)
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
  // Stitched side bands, head roll and a small angled hand control.
  for(const i of signs){
    const p=(z,y)=>f.q(i*.533,z,y)
    beam(s.k,p(-.456,.736),p(.143,.643),.028,.041,0xc3bda3)
    beam(s.k,p(.143,.643),p(.534,.493),.028,.041,0xc3bda3)
    squish(f,i*.189,.804,.314,.307,.426,.229,ink)
  }
  squish(f,0,-.378,1.447,.537,.353,.206,leather)
  post(.501,.291,.081,.205,.835,.878,0x292524)
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)post(.487+.029*j,.223+i*.032,.015,.021,.879,.886,i===0?0xae4438:silver)
}
export function massage({s,k,w,d,left,right,doors}){
  const {q}=s
  recliner(s,2.505,-d+1.309,pi/2-.271)
  recliner(s,2.477,-2.173,pi/2+.133)
  stand(s,w-.921,-3.438,wood)
  flowers(s,w-.916,-3.443,.491,0xe74b2c)
  // Both sets of peg rails are on the same wall. The high short
  // shelf and the arched blue frame are at opposite ends in VR 261.
  const f=left.l
  for(const [x,length,h,n] of [[1.638,.467,2.123,2],[2.502,1.076,1.759,6],[3.636,.766,1.936,4]]){
    const a=x-length/2,b=x+length/2
    left.bar(a,b,h-.226,h-.131,wood,.033,.074)
    for(let j=0;j<n;j++)left.bar(a+(j+.5)*length/n-.016,a+(j+.5)*length/n+.016,h-.207,h-.174,0xb18447,.106,.099)
    left.bar(a-.045,b+.048,h-.043,h,wood,.204,.069)
    for(const i of [a,b])left.bar(i-.021,i+.019,h-.222,h,wood,.145,.066)
  }
  pot(room(f,1.63,.163,0,2.123),0,0,.199)
  pot(room(f,2.219,.175,0,1.759),0,0,.197)
  squish(f,2.832,.153,1.872,.205,.196,.204,gold)
  for(const i of signs){
    const x=3.641+i*.157
    squish(f,x,.197,2.048,.116,.109,.137,0xe4b797)
    squish(f,x,.197,2.111,.135,.126,.057,0x543830)
    squish(f,x,.21,1.971,.098,.122,.089,i===1?0xbf4146:0x76a7bb)
    for(const j of signs){
      squish(f,x+.021*j,.244,2.047,.012,.014,.015,black)
      f.post(x+.024*j,.282,.018,.044,1.811,1.962,0xe9e2d6)
    }
  }
  const cyan=0x648e90,u=4.927
  left.bar(u-.159,u+.159,1.603,2.074,0x36505b,.036,.09)
  for(let i=-2;i<=2;i++)left.bar(u+.079*i-.008,u+.079*i+.008,1.583,2.22-i*i*.031,cyan,.065,.128)
  for(let i=0;i<5;i++)left.bar(u-.17,u+.17,1.579+.12*i,1.597+.12*i,cyan,.061,.129)
  const point=j=>f.q(u+.164*Math.cos(j*pi/14),.16,2.069+.157*Math.sin(j*pi/14))
  for(let j=0;j<14;j++){
    k.triangle(f.q(u,.109,2.069),point(j),point(j+1),0x374b50)
    beam(k,point(j),point(j+1),.017,.019,cyan)
  }
  right.bar(.621,1.041,.214,.365,white,.061,.079)
  const pt=(x,y)=>right.l.q(x,.141,y)
  for(let j=0;j<8;j++)beam(k,pt(.733+.093*j,.316-.031*j),pt(.826+.093*j,.285-.031*j),.013,.011,black)
  k.passage('Diligentia C224 · recliners',q(doors[0],-1.276),q(.911,-1.462),q(.911,-5.238))
}
