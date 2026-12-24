// Counter equipment is shared by the two small shops and the upper-campus
// store. The reader faces the customer, with its receipt curling over the slot.
import {handoff} from './handoff.js'
import {site,signs,pi,arc} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {column} from './spatial.js'
import {supplies} from './coffee-bar.js'
const top=0xf0ede5

export function register(s,x,z,h){
  s.post(x,z,.302,.253,h,h+.067,frame)
  s.post(x,z,.079,.069,h+.051,h+.313,metal)
  s.post(x,z,.414,.052,h+.221,h+.481,frame)
  const e=edge(s,[x-.194,z+.03],[x+.194,z+.03])
  e.panel(0,.388,h+.238,h+.46,0x9dd7d4,.002)
  for(let j=0;j<4;j++)e.panel(.029,.246+j*.031,h+.266+j*.046,h+.283+j*.046,0x286164,.006)
  s.post(x+.339,z+.023,.179,.237,h,h+.146,frame)
  s.post(x+.34,z+.02,.132,.016,h+.146,h+.23,milk)
  s.post(x+.34,z+.066,.132,.096,h+.218,h+.234,milk)
}

export function meals(s,x,z,h,n){
  for(let i=0;i<n;i++)for(let j=0;j<1+(i%3);j++){
    const y=h+.073*j,u=x+i*.286
    s.post(u,z,.24,.175,y,y+.051,0x483533)
    s.post(u,z,.25,.184,y+.05,y+.075,0xe1bf86)
    s.post(u-.016,z,.087,.191,y+.069,y+.079,i%2?0xca4d35:0x417558)
    s.post(u+.066,z+.031,.062,.071,y+.074,y+.08,milk)
  }
}

export function pickupCounter(s,x,z,books){
  const {post}=s,w=books?3.885:3.109,mid=x+(books?0:.21)
  const front=edge(s,[mid-w*.5,z+.392],[mid+w*.5,z+.392])
  post(mid,z,w-.047,.749,.031,1.051,books?0x75665a:0xe3e7e7)
  post(mid,z,w,.793,1.051,1.113,books?0xc79d71:milk,top)
  front.panel(.054,w-.055,.097,.154,books?0x463e34:0x087e55)
  if(books){
    const bar=site(s.k,[...s.p(mid,z+.241),s.angle],s.y(mid,z)-.089)
    supplies(bar)
    handoff(s,24,mid-.014,z+.212,1.113)
    post(mid,z,w+.237,1.258,2.381,2.913,0xede2bf,0x6e5a41,0,true)
    post(mid,z,w+.217,1.252,2.343,2.393,0x9f6742,0x8d613b,0,true)
    front.sign(-.064,w+.064,2.399,2.903,'内 山 书 店','UCHIYAMA  /  COFFEE',{fg:'#403a37',bg:'#fff7dc',serif:true},.254)
    front.sign(w*.5-.662,w*.5+.659,.499,.875,'取咖啡','PICK UP',{fg:'#faf3db'},.013)
    for(let i=0;i<5;i++)s.diffuser(mid-1.524+i*.762,z+.486,2.336,.108,.101,2.62,2.302,.841)
  }else{
    handoff(s,25,mid-.164,z+.232,1.113)
    register(s,mid-.798,z,1.114)
    meals(s,mid+.247,z+.017,1.114,5)
    front.sign(.062,w-.063,.389,.806,'全家鲜食　·　便当取餐','FamilyMart',{fg:'#f7faf2',bg:'#1566a1'},.009)
    for(let i=0;i<2;i++)post(mid+(i-.5)*1.279,z,.033,.033,2.497,3.492,frame)
    post(mid,z,2.381,.097,2.071,2.562,0x16894b)
    front.sign(w/2-1.161,w/2+1.161,2.114,2.525,'鲜 食　·　收 银','',{bg:'#158647',fg:'#faffef'},-.329)
  }
}

// VR 155. The books wrap around a column below a circular timber sunburst.
// Reuse the flat shelf atlas, mapping only one bay to each facet.
export function roundBooks(s,x,z,wrap){
  const {k,post,q}=s,n=20,wood=0xbf8454,red=0xad4b41
  const circle=(r,h)=>arc(x,z,r,r,0,2*pi,n).map(p=>q(...p,h))
  const outer=arc(x,z,1.426,1.426,0,2*pi,n).reverse()
  s.base(outer,.046,2.526,wood)
  for(const [r,lo,hi,c] of [[1.526,.039,.104,0xebcf98],[1.511,1.968,2.039,0xe2b57e],[1.507,2.629,2.69,0xeed6a1]])
    s.base(arc(x,z,r,r,0,2*pi,n),lo,hi,c,c,true)
  const A=circle(1.432,.108),B=circle(1.432,1.958)
  for(let i=0;i<n;i++){
    const j=(i+1)%n,e=edge(s,outer[i],outer[j])
    const t=(i%5)*.098+.502
    k.art.put(wrap,[A[j],A[i],B[i],B[j]],[[t,.007],[t+.096,.007],[t+.096,.997],[t,.997]],0xffffff,undefined,false)
    e.bar(0,.042,.106,2.022,wood,.076,-.03)
    e.panel(0,e.w,2.035,2.638,red,.022)
    e.panel(.039,e.w-.039,2.093,2.591,[0x654934,0x985e39,0xc48863,0x6d5745,0x31373a][i%5],.032)
    for(let v=0;v<3;v++)e.panel(.079,e.w-.092-.023*v,2.167+v*.043,2.178+v*.043,0xf0cb95,.044)
  }
  for(let i=0;i<52;i++){
    const a=i*pi/26
    post(x+1.42*Math.cos(a),z+1.42*Math.sin(a),1.773,.044,2.692,2.825,wood,0x986140,a,true)
  }
  column(s,x,z,.37,2.662,3.514,frame,14)
  for(const i of signs)s.diffuser(x+1.324*i,z,2.614,0,0,3.45,2.541,.92)
}

export function displayBooks(s,x,z){
  const colors=[0xcd7754,0x9ab5bb,0xdaaf6d,0xa25c43,0x646865,0xdccdba,0x544531,0x754033]
  s.post(x,z,2.322,.838,.044,.732,0xb27446,0xe4bb86)
  for(let i=0;i<8;i++)for(let j=0;j<2;j++){
    const u=x+(i-3.5)*.281,v=z+(j-.5)*.379
    for(let n=0;n<1+(i+j)%4;n++){
      const h=.733+n*.063
      s.post(u,v,.238,.302,h,h+.059,colors[(i*3+j)%8])
      s.post(u,v,.23,.307,h+.007,h+.052,0xf3e5c3)
      s.post(u,v-.051,.118,.031,h+.058,h+.063,0xf6eadb)
    }
  }
}
