// Storey-local joinery shared by the two north colleges. Open doors are
// modelled by their jambs and parked leaves. Glass stays transparent.
import {signs,rectCorners} from './site.js'
import {room,partition,white,ink} from './community-rooms.js'
import {edge,metal,frame} from './envelope.js'
import {column,downlight} from './spatial.js'
import {lights} from './sports-fixtures.js'

export const datum=.161,ochre=0xeeb63f,pine=0xe9c792,graphite=0x232831
export function slab(s,x,X,z,Z,finish='foyerMarble',y=0,tint=0xffffff){
  const w=X-x,d=Z-z,u=(X+x)/2,v=(Z+z)/2
  s.k.region?.(s,rectCorners(u,v,w,d),[],y)
  s.post(u,v,w,d,y-.253,y-.014,0xbeb6a7)
  s.patch(u,v,w,d,finish,y,tint)
}
export function liner(s,x,X,z,Z,h,c=white){
  s.post((x+X)/2,(z+Z)/2,X-x,Z-z,h,h+.154,c,c,0,true)
}
export function lightGrid(s,x,X,z,Z,h,n,m,type='disc'){
  const round=type==='disc',bar=type==='strip'
  const W=round?.851:bar?.139:.613,D=round?.851:bar?1.148:.661
  const hue=0xfffbed
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const u=x+(X-x)*(i+.5)/n,v=z+(Z-z)*(j+.5)/m
    if(round){
      downlight(s,u,v,h,.434,Math.min(4.31,1.45*Math.max((X-x)/n,(Z-z)/m)),h-.124,1.067)
    }else{
      s.post(u,v,W+.057,D+.051,h-.044,h+.018,frame)
      s.post(u,v,W,D,h-.057,h-.036,hue,white,0,true)
      s.diffuser(u,v,h-.114,W,D,Math.min(4.31,1.45*Math.max((X-x)/n,(Z-z)/m)),h-.115,.816)
    }
  }
}
// Thin ash and oak acoustic walls with a skirting board, horizontal joint
// or full-height gold panels. Axis from a to b faces the public room.
export function finishWall(s,a,b,h,c=white,opts={}){
  const e=edge(s,a,b),t=opts.t??.123
  e.bar(0,e.w,-.064,h+.088,c,t,-t)
  e.bar(.009,e.w-.009,.003,.101,opts.base??(c===ochre?0x9c7848:0x9f9588),.022,-.008)
  if(c===ochre){
    for(let i=1;i<=3;i++)e.bar(0,e.w,i*.838,i*.838+.008,0xb88436,.007,-.003)
    const n=Math.ceil(e.w/1.57)
    for(let i=1;i<n;i++)e.bar(e.w*i/n-.004,e.w*i/n+.004,.064,h,0xca9639,.007,-.004)
  }
  if(opts.wood){
    // One repeated finish, with continuous grain across narrow sections.
    e.panel(.008,e.w-.008,.11,h-.007,'acousticOak',.004,opts.tint??0xfff2df)
  }
  return e
}
export function sill(e,glass,u,v,lo,hi,n=2,m=graphite,blind=false){
  lights(e.l,glass,[u,0],[v,0],n,lo,hi,.066,m,false)
  if(blind){
    const h=hi-.861
    for(let i=0;i<n;i++){
      const a=u+(v-u)*i/n,b=u+(v-u)*(i+1)/n
      e.bar(a+.052,b-.052,h+.158*(i%2),hi,0xf2e6c5,.025,-.108)
      e.bar(a+.052,b-.052,h+.158*(i%2)-.019,h+.158*(i%2)+.021,0x958670,.046,-.115)
    }
  }
}
// a,b lie on the outside face of the wall. Centre units are measured
// from a. Do not fill the threshold in the room or on the paving.
export function glassWall(s,glass,a,b,h,doors=[],options={}){
  const e=partition(s,glass,a,b,h,doors.map(([u,w,,leaves])=>[u,w,'',leaves]),false,options.height??2.546,options.frame??graphite)
  for(const [m,w,id] of doors){
    if(options.outdoor)s.k.threshold(e.l.q(m,0,.008),e.l.angle,w-.213)
    if(id){
      const r=Math.min(.978,w*.51),H=options.height??2.546
      e.bar(m-r-.021,m+r+.021,H+.054,H+.387,graphite,.124,-.061)
      e.sign(m-r,m+r,H+.069,H+.372,id,'',{bg:'#353640',fg:'#fff4d7'},.078)
    }
  }
  return e
}
export function woodDoor(s,glass,a,b,h,x,id,title,c=pine){
  const e=edge(s,a,b),{l}=e
  const u=x-.706,v=x+.706,H=2.427
  for(const [p,P] of [[0,u],[v,e.w]]){
    if(P<=p)continue
    e.bar(p,P,-.066,h+.057,white,.144,-.072)
    e.bar(p,P,.01,.116,0xada396,.168,-.084)
  }
  e.bar(u,v,H,h+.057,white,.144,-.072)
  for(const t of [u,v])e.bar(t-.046,t+.046,0,H+.054,c,.217,-.109)
  e.bar(u,v,H,H+.072,c,.224,-.112)
  e.bar(u,v,.004,.018,metal,.183,-.092)
  for(const t of signs){
    const X=x+t*.691
    for(const [p,P,y,Y] of [[0,.656,.032,.931],[0,.656,1.978,H],[.012,.303,.929,1.981],[.47,.654,.929,1.981]]){
      l.post(X,-(p+P)/2,.059,P-p,y,Y,c)
    }
    glass.push([l.q(X,-.31,.92),l.q(X,-.47,.92),l.q(X,-.47,2),l.q(X,-.31,2)])
    for(const j of signs)l.post(X+j*.081,-.577,.023,.032,.838,1.267,metal)
    for(const y of [.843,1.239])l.post(X,-.577,.163,.026,y,y+.027,frame)
  }
  const p=x>e.w*.5?u-.444:v+.444
  e.bar(p-.303,p+.303,1.41,1.75,graphite,.053,.068)
  e.sign(p-.287,p+.287,1.421,1.739,id,title,{fg:'#fff6da',bg:'#57452d'},.133)
  e.bar(x-.793,x+.793,2.547,2.888,ink,.078,.054)
  e.sign(x-.776,x+.776,2.558,2.877,id+'   '+title,'',{fg:'#faf3dc',bg:'#544636'},.143)
  l.k.passage(id+' · '+title,l.q(x,.872),l.q(x,-.999))
  return e
}
export function tv(s,x,z,y,w,angle=0,mobile=false,label=''){
  const f=room(s,x,z,angle),{post}=f,h=w*9/16
  post(0,0,w+.078,.078,y-h/2-.041,y+h/2+.041,0x201f22)
  f.panel([-w/2,.044],[w/2,.044],y-h/2,y+h/2,0x182532)
  if(label)f.sign([-w*.351,.045],[w*.351,.045],y-.092,y+.157,label,'',{fg:'#ffd882'})
  if(mobile)for(const i of signs){
    const X=i*w*.31
    post(X,-.077,.044,.057,.094,y+h*.311,ink)
    post(X,-.028,.084,.672,.061,.102,graphite)
    for(const j of signs)post(X,.243*j-.019,.061,.084,0,.077,frame)
  }
}
export function counterTable(s,x,z,w,d,h=.747,top=0xd6a36d){
  s.post(x,z,w,d,h-.057,h,top,top,0,true)
  for(const i of signs)for(const j of signs)s.post(x+i*(w*.5-.092),z+j*(d*.5-.078),.057,.063,.018,h-.025,0x5d4433)
}
export function roundTable(s,x,z,r=.472,h=.606,c=0xecca84){
  column(s,x,z,r*.57,.021,.063,frame,10)
  column(s,x,z,.047,.043,h-.014,metal,8)
  column(s,x,z,r,h-.047,h,c,16)
}
