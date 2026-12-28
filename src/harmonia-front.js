// Entrance under A in 185f and the later outdoor photographs. The
// door leaves are folded back into the recess to keep the passage clear.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal,milk,frame} from './envelope.js'
import {column} from './spatial.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {lights,tableTennis} from './sports-fixtures.js'
import {parkedBikes} from './bike-park.js'
import {harmoniaA} from './harmonia-a.js'
import {flowers} from './horticulture.js'

const pale=0xe3e1da,wall=0xefece4,rust=0x963f37
const zinc=0x717475,ink=0x36373b,teal=0x145065

function pennant(e,a,b,i){
  const {l}=e
  const m=(a+b)/2,y=2.961,d=.205
  const palette=[0x914331,0xd29f49,0x243353,0xc8844a,0x31314f]
  const c=palette[(i*3)%5],gold=0xe6b863
  const P=(x,h)=>l.q(x,d,h)
  l.k.quad(P(a,y),P(b,y),P(b,y+.499),P(a,y+.499),c)
  l.k.triangle(P(a,y),P(m,y-.115),P(b,y),c)
  for(const x of [a+.027,b-.046])e.panel(x,x+.018,y,y+.497,gold,d+.004)
  for(const v of [.062,.382])e.panel(a+.046,b-.044,y+v,y+v+.024,gold,d+.009)
  for(const x of [m-.085,m+.014]){
    e.panel(x,x+.05,y+.16,y+.303,gold,d+.01)
    e.panel(x-.019,x+.063,y+.243,y+.265,gold,d+.013)
  }
}
function reception(s){
  const {post,patch,q,k}=s
  const e=edge(s,[-15.901,-37.812],[16.772,-37.812]),panes=[]
  // Two shopfront-width sidelights carry the white words in the photo.
  const x=9.117,h=3.731
  const glass=(a,b,n)=>{
    const P=(u,v)=>[u-15.901,v-37.812]
    lights(s,panes,P(a,0),P(b,0),n,.376,3.558,.081,0x313539,false)
    e.bar(a,b,.877,.927,ink,.093,.023)
    e.bar(a,b,2.762,2.816,ink,.098,.036)
  }
  const fixed=(a,b,n)=>{
    e.bar(a,b,.167,.403,ink,.192,-.098)
    e.pane(a,b,.411,3.563,0xaabdc2,.039,n)
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*i/n
      e.bar(x-.034,x+.041,.393,3.586,ink,.119,.061)
    }
    for(const y of [.716,2.771])e.bar(a,b,y,y+.057,frame,.068,.092)
  }
  fixed(0,4.316,4)
  e.bar(4.352,5.891,.152,h,pale,.305,-.166)
  glass(5.947,x-.973,3)
  glass(x+.973,12.358,3)
  e.sign(6.053,8.117,.498,1.292,'LOVE','',{fg:'#efedeb',font:'900'},.15)
  e.sign(10.158,12.262,.519,1.308,'WHERE','YOU LIVE',{fg:'#f3efeb',font:'900'},.15)
  e.bar(5.896,12.372,3.546,h,wall,.228,-.086)
  for(let i=0;i<12;i++)pennant(e,6.01+.523*i,6.446+.523*i,i)
  pivot(room(s,-6.784,-37.819,pi,.318),panes)
  e.bar(12.371,12.95,.187,h,wall,.254,-.163)
  fixed(13.013,18.915,6)
  e.bar(18.961,20.638,.147,h,wall,.318,-.159)
  fixed(20.703,25.012,5)
  e.bar(25.061,26.633,.122,h,wall,.276,-.118)
  e.bar(26.677,32.615,.133,h,rust,.245,-.108)
  e.pane(27.727,31.784,1.53,2.934,0xa0bbc4,.186,5)
  // The arcade is half a shallow step above the honey-coloured paving.
  post(1.707,-36.599,39.42,4.991,-.154,.294,0x8d8782,pale)
  patch(1.714,-36.607,39.417,4.984,'ash',.313,0xdfdace)
  for(const x of [-16.972,-10.112,-3.285,3.571,10.444,17.349]){
    post(x,-34.883,.677,.736,.163,3.813,wall)
    patch(x,-34.445,.742,.136,'granite',.331,0xb5b2a8)
    if(x===-10.112||x===-3.285){
      e.l.post(x+15.901,1.512,.614,2.921,.297,3.758,pale)
    }
  }
  for(let j=0;j<4;j++){
    post(1.621,-33.951+j*.233,39.128,.236,.026,.288-.039*j,0x9e9c91,0xc5c3b7)
  }
  // The west return has a panel of college colours and an open games bay.
  const t=edge(s,[-16.911,-46.55],[-16.911,-38.074])
  t.bar(0,t.w,-.126,h,0x973a35,.259,-.196)
  t.panel(1.377,7.314,.631,3.132,0x1d6c9d,.131)
  for(let j=0;j<12;j++){
    const a=1.574+.463*j
    t.panel(a,a+.276,.694+.094*j,2.405+.043*j,j%2?0xf5b64e:0xf1eee1,.141)
  }
  t.sign(1.783,6.874,1.366,2.532,'HARMONIA','',{fg:'#fff9d3',font:'900'},.149)
  tableTennis(room(s,-14.034,-36.784,pi/2,.334),0,0,0,0x363659)
  parkedBikes(s,[-11.38,-33.204],[-11.757,-32.65],1,.169,12)
  // A low seating nook inside the doors. Join this to the main corridor.
  post(-.114,-44.175,33.068,13.193,-.297,.287,0xaba69b)
  patch(-.113,-44.223,33.081,13.227,'terrazzo',.317,0xe0d8ce)
  post(-.001,-44.211,33.647,12.914,3.57,3.764,0xedece6,whiteCap,0,true)
  post(16.636,-44.113,.286,12.791,-.214,3.575,wall)
  for(let i=0;i<4;i++){
    const x=-12.76+7.912*i,z=-40.379
    post(x,z,.783,.958,3.506,3.578,0xc7c5c0,milk)
    s.diffuser(x,z,3.498,0,0,.663,.814,1.717)
  }
  for(let i=0;i<3;i++){
    const x=-12.164+1.043*i,z=-39.171
    post(x,z,.983,.968,.323,.58,ink)
    post(x,z,1.044,1.007,.58,.801,teal)
    post(x,z+.449,1.019,.182,.711,1.265,0x215783)
  }
  post(-2.397,-41.622,4.753,1.104,.341,1.373,0xbe8d61,0xece6db)
  for(let i=0;i<23;i++)post(-4.671+i*.206,-41.064,.083,.048,.39,1.332,0xcfa476)
  post(-2.4,-41.595,4.978,1.338,1.365,1.433,0xf1e8d7)
  post(-2.189,-41.327,2.86,.217,1.424,1.556,0x776555)
  flowers(s,-2.157,-41.326,2.661,.193,1.576,21,[0x407344,0x588534,0x93ac56])
  k.passage('Harmonia · A entrance and reception',q(-6.754,-30.641,.169),q(-6.761,-34.823,.326),
    q(-6.786,-37.802,.353),q(-6.774,-40.512,.331))
  entranceGlass(k,panes,'Harmonia A · pennants, reception and open doors')
  harmoniaA(s)
  k.art.area('Harmonia')
}

const whiteCap=0xe5e2d9
function passage(s){
  const {k,post,patch}=s
  // Low flat canopy to the east. A string of bird lights hangs beside it.
  post(15.114,-19.184,4.201,30.866,3.218,3.754,0x414142,0x65686b,0,true)
  patch(15.122,-19.19,4.203,30.845,'roof',3.771)
  patch(15.132,-19.198,4.505,31.055,'granite',.183,0xddd7ce)
  for(let j=0;j<6;j++){
    const z=-32.426+5.46*j
    post(13.28,z,.211,.295,.138,3.287,frame)
    post(13.282,z,.29,.376,.176,.451,zinc)
    if(j===0||j===5)continue
    const x=16.886
    column(s,x,z,.034,.103,1.431,metal,8)
    for(const t of signs){
      const a=s.q(x,z,1.409),b=s.q(x+.066,z+.411*t,1.531),c=s.q(x-.141,z+.259*t,1.497)
      k.triangle(a,b,c,0xf7f4e8)
      k.triangle(c,b,a,0xfff1c5)
    }
    column(s,x,z,.128,1.354,1.466,milk,8,.069)
  }
  for(const z of [-34.063,-4.651])post(15.122,z,4.276,.316,3.059,3.376,frame,frame,0,true)
  for(let i=0;i<8;i++)post(17.179,-32.086+3.641*i,.121,.133,.16,3.289,metal)
  for(let j=0;j<6;j++)s.bench(19.115,-30.114+4.363*j,-pi/2)
  const land=[[-16.778,-4.362],[-16.917,-13.783],[-5.803,-13.658],[-5.995,-4.371]]
  s.fill(land,'lawn',.192,0xa8c083)
  k.flush('Harmonia · canopy and gulls')
}
export function harmoniaFront(s){
  reception(s)
  passage(s)
}
