// A pair of glazed doors with individual pivots is visible in both
// 81098632 and 81098633. The single leaf in 81098634 swings further in.
// x is the axis of the clear opening, z = 0 the corridor wall centre.
import {signs} from './site.js'
import {edge,metal} from './envelope.js'
import {white} from './community-rooms.js'

const oak=0xd3ad70,light=0xeac88b,shadow=0x956733,ink=0x29272a
export function galleryDoor(s,glass,w,h,x,id,title,one=false){
  const e=edge(s,[0,0],[w,0]),{k,q,post}=s
  const half=one?.526:.642,H=one?2.236:2.254
  for(const [a,b] of [[0,x-half],[x+half,w]]){
    e.bar(a,b,-.032,h+.03,white,.144,-.072)
    e.bar(a,b,.008,.086,one?0x716961:0x201c1b,.161,-.081)
  }
  e.bar(x-half,x+half,H,h+.029,white,.144,-.072)
  for(const d of signs){
    const u=x+d*half
    post(u,0,.058,.241,.014,H+.054,light)
    post(u+d*.031,-.115,.056,.026,.016,H+.054,oak)
    post(u-d*.032,.059,.026,.045,.013,H,shadow)
  }
  post(x,0,half*2+.119,.248,H,H+.064,oak)
  post(x,0,half*2,.238,.004,.017,metal)
  for(const d of one?[-1]:signs){
    const X=x+(half-.026)*d,len=half*(one?2:1)-.027
    const angle=one?.128:.081,b=edge(s,[X,-.078],[X+d*len*Math.sin(angle),-.078-len*Math.cos(angle)])
    const a=one?.288:.207,v=one?.439:.276,lo=one?1.246:.617,hi=one?1.792:1.712
    for(const [l,r,t,T] of [[0,len,.037,lo],[0,len,hi,H-.012],[0,a,lo,hi],[v,len,lo,hi]]){
      b.bar(l,r,t,T,oak,.051,-.026)
    }
    glass.push([b.l.q(a,0,lo),b.l.q(v,0,lo),b.l.q(v,0,hi),b.l.q(a,0,hi)])
    for(const t of signs){
      for(const u of [a,v])b.l.post(u,t*.031,.014,.015,lo-.017,hi+.017,shadow)
      b.l.post(len-.092,t*.032,.039,.023,.903,1.15,metal)
      b.l.post(len-.093,t*.072,.033,.091,.979,1.003,ink)
      b.l.post(len-.151,t*.104,.159,.029,.98,1.011,metal)
      b.l.post(len-.118,t*.031,.167,.014,H-.067,H-.024,0x55483a)
      // Black and gold safety tags, and a small illustrated notice.
      b.l.post(len-.116,t*.041,.092,.008,H-.051,H-.043,0xffeab6)
      if(d===-1&&!one){
        b.l.post(.355,t*.031,.178,.012,1.755,1.875,0xeae4da)
        for(let i=0;i<3;i++)b.l.post(.301+i*.051,t*.04,.043,.011,1.77,1.84,[0x806496,0xd69866,0x6a8879][i])
      }
    }
  }
  const m=x>w*.5?x-half-.403:x+half+.414
  e.bar(m-.284,m+.284,1.389,1.676,0x342829,.034,.084)
  e.sign(m-.271,m+.271,1.404,1.663,id,title,{fg:'#fff4d8',bg:'#483429'},.125)
  k.passage('Minerva · '+id+' threshold',q(x,.814),q(x,-1.077))
  return e
}

// The opposite closed leaves are visible in all three views. No usable
// room numbers are visible. Do not infer additional public destinations.
export function closedLeaf(e,x,code=false){
  e.bar(x-.513,x+.513,.016,2.303,0xd5b581,.05,.079)
  for(const t of signs){
    const u=x+.517*t
    e.bar(u-.037,u+.037,.014,2.343,light,.094,.077)
    e.bar(u-.016-t*.037,u-.008-t*.037,.014,2.303,shadow,.069,.079)
  }
  e.bar(x-.554,x+.554,2.28,2.349,light,.099,.077)
  e.bar(x+.342,x+.476,1.059,1.09,metal,.105,.122)
  if(code){
    e.bar(x-.129,x+.129,1.793,1.914,ink,.031,.118)
    for(let i=0;i<4;i++)e.bar(x-.072+.037*i,x-.051+.037*i,1.837,1.862,light,.016,.151)
  }
}
