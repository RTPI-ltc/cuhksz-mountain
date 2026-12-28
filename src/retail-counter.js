// Counter equipment is shared by the two small shops and the upper-campus
// store. The reader faces the customer, with its receipt curling over the slot.
import {handoff} from './handoff.js'
import {site} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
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
    front.sign(w*.5-.662,w*.5+.659,.499,.875,'取咖啡','PICK UP',{fg:'#faf3db'},.013)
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
