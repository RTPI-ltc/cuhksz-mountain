// C101 – C103. Inner door reveals, two independent leaves with slim
// vision strips and the control panels seen beside the doors.
import {signs} from './site.js'
import {white,ink} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {sill,graphite} from './north-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {hinge} from './passage-doors.js'

const threshold=-1.165,rear=-7.756,timber=0xd9ae76
function pair(s,u,w,h,id){
  const {k}=s
  k.flush('Duan '+id+' · fixed jambs')
  for(const j of signs){
    const name='Duan '+id+(j<0?' L':' R')
    const x=u+j*(w/2-.041),m=u+j*.008,a=m+.216*j
    const e=edge(s,[Math.min(x,m),threshold],[Math.max(x,m),threshold])
    const p=a-Math.min(x,m)
    for(const [l,r,b,t] of [[0,e.w,.039,.573],[0,e.w,1.797,h-.039],[0,p-.031,.573,1.797],[p+.031,e.w,.573,1.797]]){
      e.bar(l,r,b,t,timber,.063,-.032)
      // Keep the grain on the pivoting leaf, outside the static wall batch.
      for(let u=l+.029;u<r-.01;u+=.064)e.bar(u,u+.009,b,t,0xd4a66f,.068,-.034)
    }
    for(const r of [p-.039,p+.039])e.bar(r-.009,r+.009,.562,1.806,metal,.076,-.038)
    s.post(x,threshold,.012,.072,.039,h-.039,0xb39063)
    s.post(m,threshold,.014,.073,.034,h-.039,0xaa7f51)
    for(const i of signs){
      s.post(m+j*.107,threshold+i*.077,.041,.093,1.019,1.082,metal)
      s.post(m+j*.149,threshold+i*.128,.157,.027,1.028,1.059,ink)
    }
    const leaf=k.flush(name+' · oak leaf',false)
    const p0=(x,y)=>s.q(x,threshold,y)
    const glass=entranceGlass(k,[[p0(a-.032,.572),p0(a+.032,.572),p0(a+.032,1.797),p0(a-.032,1.797)]],name+' · vertical glass')
    hinge(s,name,x,threshold,m-x,-j*91,false,leaf,glass,u,null,null,1.918)
  }
}

function controls(e,u,inset,b=u){
  const {post}=e.l,y=b!==u?2.055:1.775
  post(b,inset+.03,.343,.064,y-.112,y+.111,0xf4f2d9)
  for(let i=0;i<3;i++)post(b,inset+.064,.279,.016,y-.083+.052*i,y-.037+.052*i,frame)
  for(let i=0;i<5;i++){
    const v=u-.304+i*.187
    post(v,inset+.034,.141,.032,1.293,1.42,i===2?0x668678:milk)
    post(v,inset+.054,.092,.021,1.341,1.393,i===2?0x40584d:white)
  }
}
export function lining(e,a,b,h,finish='perforatedBirch',d=.059){
  if(b-a<.02)return
  if(finish==='cove'){
    // Keep the surface in the standard birch batch. The narrow white
    // lip faces inward so the lamp is visible from below the canopy.
    const dark=0xc39169,honey=0xfac083,hot=0xfff8db
    for(const [lo,hi,tint] of [[.068,h-.912,[honey,honey,dark,dark]],
      [h-.912,h-.448,[dark,dark,0xfacf90,0xfacf90]],
      [h-.448,h-.232,[0xfacf90,0xfacf90,hot,hot]]])
      e.panel(a,b,lo,hi,'perforatedBirch',d,tint)
    const point=(x,y)=>e.l.q(x,d,y)
    e.l.k.fixture(null,[point(a,h-.232),point(b,h-.232),point(b,h),point(a,h)],0,0,0)
  }else e.panel(a,b,.068,h-.003,finish,d,0xfff9ee)
  e.bar(a,b,.016,.078,0x796756,.029,d-.019)
}
export function shell(s,panes,x,X,id,title,door,windows,h,inset=.216,finish='perforatedBirch'){
  const {q,k,post}=s
  const wall=finish==='perforatedWhite'?0xe3dfd1:timber
  const w=X-x,width=id==='C101'?1.557:1.421
  const H=id==='C102'?2.315:2.398
  const exterior=edge(s,[x,threshold],[X,threshold]),U=door-x
  const front=edge(s,[X,threshold],[x,threshold])
  const back=edge(s,[x,rear],[X,rear])
  const L=edge(s,[x,threshold],[x,rear]),R=edge(s,[X,rear],[X,threshold])
  for(const [a,b] of [[0,U-width/2],[U+width/2,w]]){
    exterior.bar(a,b,-.049,h+.069,wall,inset,-inset)
    exterior.panel(a,b,.017,h,'porcelain',.012)
    exterior.bar(a,b,.012,.121,0x9b968b,.033,.014)
    lining(front,w-b,w-a,h,finish,inset+.019)
  }
  exterior.bar(U-width/2,U+width/2,H,h+.068,wall,inset,-inset)
  front.panel(w-U-width/2,w-U+width/2,H,h,id==='C102'?'perforatedBirch':finish,inset+.022)
  front.bar(w-U-width/2,w-U+width/2,H-.035,H+.078,0xd7c194,inset+.017,-.013)
  for(const dir of signs)post(door+dir*(width/2-.007),threshold-.042,.049,.148,.009,H+.022,0xb79360)
  post(door,threshold-.065,.467,.081,H-.077,H,metal)
  const j=U>w*.5?-1:1,plaque=U+j*(width/2+.421)
  exterior.bar(plaque-.328,plaque+.328,1.386,1.773,graphite,.041,.023)
  exterior.sign(plaque-.306,plaque+.306,1.403,1.754,id,title,{fg:'#fff6da',bg:'#57452d'},.076)
  controls(front,w-U-j*(width/2+.794),inset+.025,id==='C102'?2.247:undefined)
  s.k.threshold(q(door,threshold,.015),s.angle,width-.147)
  pair(s,door,width,H,id)
  let u=0
  for(const [a,b,top,rail,y=.068] of windows){
    if(a>u+.018){
      back.bar(u,a,-.042,h+.115,wall,.175,-.143)
      back.l.panel([a,-.152],[u,-.152],.014,h,'basalt')
      lining(back,u,a,h,finish)
    }
    back.bar(a,b,-.046,y,wall,.176,-.145)
    back.bar(a,b,top,h+.127,wall,.176,-.145)
    if(top<h-.06)back.l.panel([b,-.151],[a,-.151],top,h,'basalt')
    sill(back,panes,a,b,y,top,2)
    back.bar(a,b,rail-.035,rail+.035,graphite,.126,-.054)
    u=b
  }
  if(w-u>.015){
    back.bar(u,w,-.039,h+.112,wall,.175,-.144)
    back.l.panel([w,-.153],[u,-.153],.018,h,'basalt')
    lining(back,u,w,h,finish)
  }
  for(const e of [L,R])lining(e,.006,e.w-.006,h,finish,.059)
  post((x+X)*.5,(threshold+rear)*.5,w-.021,threshold-rear+.05,h,h+.124,white,white,0,true)
  s.patch((x+X)*.5,(threshold+rear)*.5,w-.093,threshold-rear-.012,id==='C103'?'porcelain':'mediaCarpet',.014,id==='C103'?0xfff9ed:0xf1f3ff)
  k.passage('Duan '+id+' · from east gallery',q(door,.041),q(door,threshold),q(door,-2.427,.014))
  return {back,front,L,R}
}
