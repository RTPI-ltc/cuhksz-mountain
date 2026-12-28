// Interior partitions common to the B1 passages in VR 275 and 278.
import {edge,milk,metal} from './envelope.js'
import {signs} from './site.js'
import {column} from './spatial.js'
import {liner} from './north-rooms.js'
export const plaster=0xeeeae1,trim=0x272326,doorGray=0x888582
export function lining(s,a,b,H=2.898){
  const e=edge(s,a,b)
  e.bar(0,e.w,-.044,H,plaster,.118,-.118)
  e.bar(0,e.w,-.004,.117,trim,.033,-.013)
  return e
}
export function interior(s,x,X,z,Z,H,shift=[0,0]){
  s.post((x+X)/2,(z+Z)/2,X-x,Z-z,-.278,-.014,0xbcb9ae)
  const p=[[x,z],[x,Z],[X,Z],[X,z]]
  s.k.region?.(s,p,[],0)
  s.k.art.floor('serviceFloor',p.map(p=>s.q(...p)),p.map(([u,v])=>[u-shift[0],v-shift[1]]),0xffffff,true)
  liner(s,x,X,z,Z,H,0xf4f1eb)
}
export function light(s,x,z,h,size=.057,strength=.36){
  column(s,x,z,size+.014,h-.016,h+.012,0x918f8b,10,size+.008,true)
  column(s,x,z,size,h-.024,h-.013,0xfff8df,10,size,true)
  s.diffuser(x,z,h-.033,size*1.56,size*1.56,3.964,h-.156,strength)
}
export function signOut(s,x,z,h){
  s.post(x,z,.531,.072,h-.227,h-.015,0xe0ddcc)
  const e=edge(s,[x-.243,z+.044],[x+.243,z+.044])
  e.sign(.013,.47,h-.204,h-.026,'← 安全出口','EXIT',{bg:'#367843',fg:'#f2ffe2'},.005)
}
// Doors in the shared walk stay against their returns, clear of the
// central opening on both the way in and the way out.
export function pair(s,a,b,H=2.892,top=2.34,towards=1){
  const e=edge(s,a,b),{w,l}=e
  e.bar(-.08,w+.08,top,H,plaster,.164,-.126,plaster,true)
  for(const i of signs){
    const x=i<0?0:w,d=(.5*w-.073)*towards
    l.post(x,0,.109,.171,-.027,top,0x85847c)
    l.post(x-i*.085,d/2,.058,Math.abs(d),.062,top-.044,doorGray)
    l.post(x-i*.142,d*.877,.124,.134,.907,.998,trim)
    l.post(x-i*.18,d*.816,.045,.21,.96,1.008,metal)
    l.post(x-i*.092,.161*towards,.095,.424,top-.177,top-.103,metal)
  }
  e.bar(0,w,top-.061,top+.038,0x737270,.197,-.122)
  signOut(l,w/2,.013,top+.421)
  return e
}
export function closed(s,a,b,H=2.896,w=1.091){
  const e=edge(s,a,b),m=e.w*.5,c=0x928e88
  e.bar(0,e.w,-.017,.001,trim,.027,-.011)
  for(const i of signs){
    const x=m+i*w*.5
    e.bar(x-.033,x+.033,.009,2.281,doorGray,.11,-.042)
  }
  e.bar(m-w/2,m+w/2,.019,2.246,c,.053,.001)
  e.bar(m-w/2-.035,m+w/2+.035,2.244,2.306,doorGray,.117,-.018)
  e.bar(m-w*.44,m-w*.394,.801,1.022,trim,.026,.064)
  e.bar(m-w*.436,m-w*.27,.966,1.008,0x28262a,.068,.062)
  e.bar(m-w*.421,m-w*.39,.902,.935,0xbca25e,.033,.074)
  e.bar(m-w*.418,m-w*.193,2.133,2.207,metal,.044,.057)
}
export function switches(s,x,v,y){
  s.post(x,v,.105,.04,y,y+.113,0x3a312e)
  s.post(x,v+.023,.076,.013,y+.022,y+.095,milk)
  for(let i=-1;i<=1;i++)s.post(x+i*.021,v+.035,.009,.012,y+.051,y+.081,trim)
}
