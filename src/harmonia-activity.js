// Harmonia C. The freestanding bag and both padded walls belong to the
// historic panorama. The college later listed the room as suspended.
import {pi,signs,arc,smooth} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {randomStream} from './random.js'
import {spray} from './horticulture.js'
import {aircon} from './food-hall.js'
import {schoolDesk} from './dili-workshops.js'
import {studyChair} from './harmonia-reading.js'
import {art,tvUnit} from './harmonia-study.js'
import {threshold,roomFloor,paint,soft,greenCorner} from './harmonia-rooms.js'

const ocean=0x154b83,azure=0x68a4cf,linen=0xe8e8d9,navy=0x19335d
function wave(s,x,z,w,d,angle,c){
  const g=room(s,x,z,angle)
  // A continuous saddle-shaped seat and raised back.
  const P=smooth([[-.493,-.18],[-.368,-.395],[-.066,-.384],[.232,-.469],[.45,-.348],
    [.492,.154],[.396,.491],[.152,.21],[-.104,.37],[-.344,.386],[-.476,.182]],4,true)
  const at=(u,v=0)=>P.map(([a,b])=>[a*w*u,b*d*u+v])
  g.base(at(.92),.028,.087,0x20334a)
  g.base(at(1),.081,.417,c,0x25649b)
  g.base(at(.988),.407,.445,c,0x3b76ae)
  const back=smooth([[-.321,-.343],[-.149,-.389],[.217,-.466],[.374,-.397],
    [.338,-.221],[.184,-.276],[-.134,-.244],[-.292,-.197]],3,true)
  g.base(back.map(([u,v])=>[u*w,v*d]),.428,.832,0x113a71,0x286ea8)
}

export function cReception(s){
  const {post}=s
  for(const x of [-29.8,-28.59,-27.38,-26.17,-24.96,-23.75,-22.54]){
    post(x,44.254,.005,6.749,2.847,2.858,grey)
    for(const z of [41.793,44.992,46.926])if(x<-29.7||x>-29&&x<-28||x>-26.19)
      s.diffuser(x,z,2.838,.152,.146,4.631,2.817,.708)
  }
  for(let i=1;i<6;i++)post(-26.033,40.664+i*1.14,8.639,.005,2.849,2.861,grey)
  aircon(s,-26.523,43.381,2.745)
  const e=edge(s,[-25.029,40.723],[-21.973,40.723])
  e.bar(.443,1.632,1.614,2.327,0x384255,.063)
  e.panel(.482,1.592,1.666,2.279,0x21588c,.075)
  e.sign(.524,1.533,1.792,2.134,'祥波书院','Harmonia College',{fg:'#fff7ef'},.092)
  e.panel(1.733,2.555,1.512,2.173,0xf3edee,.049)
  e.panel(1.778,2.507,1.95,2.111,0xa03f63,.065)
  for(let i=0;i<4;i++)e.panel(1.803,2.379+(i%2)*.124,1.587+i*.074,1.605+i*.074,grey,.071)
  wave(s,-23.862,41.332,2.257,1.083,.017,ocean)
  column(s,-22.92,42.04,.239,.014,.059,metal)
  column(s,-22.92,42.04,.194,.033,.58,soft,16,.085)
  column(s,-22.92,42.04,.329,.563,.618,linen,24)
  greenCorner(s,-22.366,41.272,.469)
  greenCorner(s,-29.831,41.247,.846)
  const c=room(s,-25.476,47.489)
  const counter=arc(0,0,2.073,1.834,pi,2*pi,26)
  c.base(counter,.013,.123,0x83766d)
  c.base(counter,.119,1.058,0xd6a970)
  for(let i=0;i<=32;i++){
    const a=pi+i*pi/32
    c.post(2.079*Math.cos(a),1.843*Math.sin(a),.017,.027,.151,.959,0xc69864)
  }
  c.base(arc(0,0,2.172,1.925,pi,2*pi,26),.902,.967,soft)
  c.base(arc(0,0,2.103,1.885,pi,2*pi,26),1.05,1.106,linen)
  const work=room(c,0,0,0,1.106)
  for(let i=0;i<8;i++){
    const a=3.431+i*.317
    greenCorner(work,1.644*Math.cos(a),1.55*Math.sin(a),.273+i%3*.058)
  }
  for(let j=0;j<15;j++)post(-28.873+j*.403,47.596,.395,.137,.012,2.879,0xc79964)
}
const grey=0xb9babb
function border(s){
  const rng=randomStream(239303),{k,q}=s
  // Foliage is on the outside of the barrier and follows the embankment.
  const leaf=(x,z,y,dir,length,bend)=>{
    const co=Math.cos(dir),si=Math.sin(dir)
    const color=[0x538238,0x76a441,0x4f7939,0x7ca04d][Math.floor(rng()*4)]
    const p=(u,v=0)=>q(x+co*u*length-si*v,z+si*u*length+co*v,
      y+length*(u*bend-.68*u*u)-.49*Math.abs(v))
    for(let j=0;j<6;j++){
      const u=j/6,t=(j+1)/6
      for(const m of signs){
        const w=a=>m*.158*length*Math.sin(a*pi)**.72
        k.quad(p(u),p(u,w(u)),p(t,w(t)*.945),p(t),m===1?color:0x5d8734)
      }
      beam(k,p(u),p(t),.015,.013,0xa3b558)
    }
  }
  for(const x of [-3.513,1.897]){
    for(let i=0;i<13;i++){
      const X=x+rng()*.455-.215,D=-4.798-rng()*.663,y=.281+rng()*1.361
      beam(k,q(x,-5.301,-1.058),q(X,D,y),.046,.043,0x698642,.024,.026)
      leaf(X,D,y,i*2.196,1.024+rng()*.626,.875+rng()*.837)
    }
  }
  for(let j=0;j<55;j++){
    const x=-5.939+j*.203,z=-7.289+rng()*.993,h=2.823+rng()*3.089
    beam(k,q(x,z,-1.589),q(x+rng()*.624-.32,z,h),.03,.033,0x9ba562,.014,.013)
    for(let a=0;a<4;a++)
      spray(s,x,z,h*.239*a-.127,1.195,1.884,j%3?0x638341:0x415e32,rng()*.846-.423,.221)
  }
}
function padded(s,a,b){
  const e=edge(s,a,b),cols=Math.round(e.w/1.281)||1
  e.bar(0,e.w,.092,2.29,0x406384,.041)
  e.bar(0,e.w,.012,.096,0x97bad5,.059)
  for(let i=0;i<cols;i++)for(let j=0;j<4;j++){
    const x=i*e.w/cols,X=x+e.w/cols
    e.bar(x+.006,X-.006,.096+.55*j,.636+.55*j,azure,.065)
    if(j===0&&(i+1)%3===1){
      e.panel(x+.346,x+.431,.461,.552,paint,.074)
      e.panel(x+.367,x+.402,.483,.537,metal,.078)
    }
  }
}
function standingBag(s,x,z,a=pi){
  const g=room(s,x,z,a),blue=0x1d2473,yellow=0xf4c229
  const rings=[[.017,.246],[.069,.311],[.389,.311],[.521,.157],[.558,.104],[.784,.075],
      [.801,.15],[.838,.174],[.997,.174],[1.613,.174],[1.8,.174],[1.842,.157],[1.86,.108]]
  if(a!==pi){
    // A higher stem on the bag beside the lens.
    for(let i=5;i<=8;i++)rings[i][0]+=.146
    for(let i=9;i<rings.length;i++)rings[i][0]+=.036
  }
  for(let j=1;j<rings.length;j++)
    column(g,0,0,rings[j-1][1],rings[j-1][0],rings[j][0],
      [7,8,10,11].includes(j)?yellow:[4,5,6].includes(j)?0x242633:blue,24,rings[j][1],j===rings.length-1)
  const q=(i,r)=>g.q(r*Math.cos(i*pi/12),.176,1.304+r*Math.sin(i*pi/12))
  for(let j=0;j<24;j++)g.k.quad(q(j,.102),q(j+1,.102),q(j+1,.087),q(j,.087),yellow)
  for(const i of signs)beam(g.k,g.q(i*.06,.177,1.292),g.q(-i*.047,.177,1.347),.016,.014,yellow)
}
export function boxing(s,L,R,F,B){
  const {post}=s
  padded(s,[L,B-.01],[L,F+.014])
  padded(s,[R,F+.015],[R,B-.006])
  for(const [a,b] of [[-2.819,-1.957],[-1.397,1.253]])padded(s,[b,B-.083],[a,B-.083])
  post(-1.683,B-.151,.508,.369,.021,3.186,paint)
  padded(s,[-1.431,B-.336],[-1.946,B-.336])
  for(const v of [-1.935,-1.428])post(v,B-.216,.044,.233,.081,2.283,azure)
  for(const x of [-3.799,-2.754,-1.723,-.681,.358,1.387,2.374])
    post(x,F,.082,.151,.026,3.193,0x343e4a)
  // The black safety rail sits outside the full-height windows.
  post(-.708,F-.217,6.173,.082,.934,1.013,frame)
  post(-.708,F-.218,6.173,.043,.063,.134,frame)
  for(let j=0;j<46;j++)post(-3.702+j*.133,F-.206,.026,.033,.082,.954,0x272c33)
  wave(s,-1.695,-3.077,3.382,1.47,.02,0x152b71)
  s.diffuser(.112,F+.796,2.336,0,0,5.274,2.297,1.832)
  // A second bag is close enough to the photographer to be visible in
  // the down face. The far one would be outside the lower 90° cone.
  standingBag(s,-.014,2.024)
  standingBag(s,-1.071,-.424,-pi/2+.051)
  s.patch((L+R)/2,(F+B)/2,R-L-.127,B-F-.174,0xc7dcf1,.018)
  for(let j=-1;j<=1;j++){
    const z=-.059+j*2.343,x=.229+j*2.32
    s.patch((L+R)/2,z,R-L-.128,.007,0x9fb3c4,.021)
    s.patch(x,(F+B)/2,.007,B-F-.168,0x94a6bb,.021)
    for(let i=0;i<4;i++)s.patch(x+.211,F+.764+1.746*i,.423,.006,0xacbed1,.021)
  }
  s.k.flush('Harmonia C207 · padded training space')
  border(s)
  return [[1.418,.366],[.011,.058]]
}

export function meeting(s,L,R,F,B){
  schoolDesk(s,-.1,.016,4.664,1.367,linen)
  tvUnit(s,R-.369,.168,pi/2,1.552)
  for(const i of signs)for(let j=-2;j<=2;j++){
    const x=j*.823
    studyChair(s,x,.989*i,i>0?0:pi,0x374558)
    s.post(x,.372*i,.089,.12,.766,.772,0x735347)
  }
  for(let j=-1;j<=1;j++)greenCorner(room(s,j*1.615,0,0,.768),0,0,j?.201:.344)
  const e=edge(s,[R-.062,B-.081],[L+.123,B-.081])
  for(let i=0;i<4;i++)art(e,1.134+i*1.193,1.733,.966,.681,.063)
  return [[-3.068,.052],[-3.053,-1.852],[-.427,-2.021]]
}
function tableSet(s,x,z,w,d,color,turn=false){
  const g=room(s,x,z,turn?pi/2:0)
  schoolDesk(g,0,0,w,d,color)
  for(const t of signs)for(const i of w<1.3?[0]:signs)
    studyChair(g,i*w*.241,(d*.5+.151)*t,t===1?0:pi,color)
  greenCorner(room(g,0,0,0,.769),0,0,.178)
}
// The college album includes a red-and-white room with memorabilia
// in an open black cabinet. Its assignment to C206 is an inference.
export function club(s,L,R,F,B){
  const ruby=0xca3635
  for(const i of signs){
    tableSet(s,1.564*i,-1.23,1.481,.829,ruby)
    tableSet(s,i*1.55,1.331,1.559,.807,soft)
    schoolDesk(s,i*1.643,F+.345,3.251,.373,0x323938)
  }
  const g=room(s,R-.359,-1.095,pi/2),{post}=g
  for(const x of [-.932,-.002,.932])post(x,.038,.041,.517,.024,2.144,frame)
  for(let j=0;j<5;j++){
    const y=.088+j*.507
    post(0,0,1.913,.492,y,y+.042,0x343033)
    for(const i of signs)if((j+i)%3===0)post(i*.458,-.214,.876,.041,y+.047,y+.495,0x52545a)
    else if(j<4){
      for(let t=-1;t<=1;t++){
        const x=i*.425+t*.225
        column(g,x,-.101,.068,y+.044,y+.186,t?0xd4a754:linen,10,.085)
        column(g,x,-.104,.042,y+.191,y+.268,t?linen:metal)
      }
    }
  }
  const e=edge(s,[R-.981,B-.081],[L+.069,B-.081])
  for(let i=0;i<5;i++)art(e,1.223+i*.813,1.757,.574,.443)
  return [[3.074,.157],[.136,.093],[.014,-1.039]]
}
export function study(s,L,R,F,B,n){
  for(const i of signs)for(const t of signs){
    const x=1.828*i,z=1.615*t
    schoolDesk(s,x,z,2.226,1.022,soft)
    for(const j of signs)for(const m of signs)
      studyChair(s,x+.558*j,z+.819*m,m>0?0:pi,n===209?0x85a947:(t===i?0x9cb75e:0xe29248))
    const g=room(s,x,z,0,.772)
    if(i*t===1)greenCorner(g,0,0,.231)
    for(let j=0;j<4;j++)g.post(-.771+j*.453,0,.123,.066,.004,.047,metal)
    if(n===209)s.post(x,z,2.201,.072,.773,1.191,0xf2efde)
  }
  const e=edge(s,[R-.022,F+.121],[R-.022,B-.169])
  for(let j=0;j<4;j++)art(e,1.089+j*1.34,1.895,.93,.622,.079)
  for(const j of signs){
    const x=1.745*j,g=room(s,x,.094,0,2.457)
    g.post(0,0,1.169,.193,.013,.074,0x637264)
    for(const i of signs)g.post(i*.503,0,.012,.013,.069,.746,metal)
    for(let k=-2;k<=2;k++)greenCorner(g,k*.206,0,.165)
  }
  return [[n===209?-3.633:3.554,.098],[.066,.086]]
}

// A compact studio on the opposite wall. Only the room's listed use
// and number are known. Props and backdrop are a plausible arrangement.
export function photography(hall){
  const s=room(hall,-23.557,55.754,pi/2),{k,post}=s,B=1.724
  k.art.area('Harmonia C212 · photography',.709)
  roomFloor(s,-3.625,3.648,-1.609,B,2.993,0xd5d6cf)
  threshold(s,'C212','摄影室',-3.625,3.648,B,-2.647,3.322,84,1.119,3.384)
  k.threshold(s.q(-2.647,B,.019),s.angle,1.016)
  post(0,-1.594,7.352,.117,.012,3.302,0x504f50)
  for(const u of [-2.164,-.028,2.509])s.diffuser(u,.031,2.971,.367,.343,3.564,2.946,1.22)
  schoolDesk(s,-2.401,-.937,1.821,.809,0x69696e)
  studyChair(s,-2.228,-.358,0,0x414041)
  post(-2.395,-1.145,.324,.167,.77,.796,metal)
  post(-2.395,-1.143,.073,.064,.794,.99,metal)
  post(-2.391,-1.149,.814,.049,.918,1.415,frame)
  post(-2.391,-1.115,.792,.023,.936,1.384,0x121c2f)
  for(const i of signs){
    const z=i*1.161
    column(s,2.945,z,.025,.047,2.546,frame,8)
    const g=room(s,.849,z,-i*.585)
    for(let j=0;j<3;j++)beam(k,g.q(0,0,.552),g.q(.371*Math.sin(j*2.094),.371*Math.cos(j*2.094),.032),.031,.028,frame)
    g.post(0,0,.037,.034,.132,1.961,frame)
    g.post(0,0,.38,.407,1.729,2.131,frame)
    g.post(.184,0,.211,.661,1.611,2.248,0x242328)
    g.post(.297,0,.037,.61,1.639,2.227,linen)
  }
  post(2.982,0,.081,2.426,2.502,2.581,frame)
  post(2.914,0,.023,2.175,.016,2.481,soft)
  s.patch(2.26,0,1.326,2.177,soft,.024)
  k.passage('Harmonia · C212 threshold',hall.q(-26.54,41.969,.009),hall.q(-26.73,42.237,.008),
    hall.q(-26.73,53.107,.009),s.q(-2.647,B,.022),s.q(-2.647,.859,.014))
  k.passage('Harmonia · C212 inside',s.q(-2.647,.859,.014),s.q(-1.239,.793,.013),s.q(-.784,.032,.014))
  k.flush('Harmonia C212 · backdrop and diffusers')
}
