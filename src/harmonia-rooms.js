// Local room coordinates face the windows. Doorways lead into the same
// hallway used by the pedestrian probes, with no separate indoor scene.
import {edge,metal,frame} from './envelope.js'
import {lights,pot} from './sports-fixtures.js'
import {room} from './community-rooms.js'
import {swingDoor} from './passage-doors.js'
import {entranceGlass} from './teaching-halls.js'
import {aircon} from './food-hall.js'
import {pi,signs} from './site.js'
import {beam,column} from './spatial.js'

export const paint=0xeaeef1,doorOak=0x887963,soft=0xf4f0e7,slate=0x434952
export const blue=0xb3c5dc,cream=0xefe9d9,wood=0xc28d51

export function threshold(s,id,label,L,R,z,m,H,turn=-84,width=1.109,depth=6.52,nearOnly=false,limit=L,end=R,solid=null,college='Harmonia',badge=id.split(' ')[0],rise=0){
  const e=edge(s,[0,z],[1,z])
  const a=m-width*.5,b=m+width*.5
  for(const [l,r] of [[L,a],[b,R]]){
    if(r-l<.018)continue
    e.bar(l,r,-.052,H,paint,.15,-.075)
    e.panel(l,r,.006,.096,0x949ba0,.084)
    const rear=edge(s,[r,z],[l,z])
    rear.panel(0,r-l,.004,.087,0x9da4ab,.081)
  }
  const dark=0x60594f
  e.bar(a,b,2.288+rise,H,paint,.159,-.077)
  e.bar(a-.05,b+.047,2.242+rise,2.319+rise,dark,.194,-.097)
  for(const x of [a,b])e.bar(x-.04,x+.04,.004,2.283+rise,dark,.185,-.093)
  e.sign(a-.041,b+.041,2.363+rise,2.592+rise,id+'　'+label,'',{bg:'#294566',fg:'#ffedbb',font:'700'},.094)
  if(b+.346<R){
    e.panel(b+.148,b+.299,1.288,1.528,0x464847,.103)
    e.panel(b+.171,b+.275,1.382,1.495,0x9bbf9d,.115)
    e.panel(b+.177,b+.265,1.313,1.341,0x89ae65,.113)
  }
  s.patch(m,z,width-.063,.162,'granite',.009,0x8d8583)
  const left=turn>0
  swingDoor(s,college+' '+id,left?a+.046:b-.046,z-.012,(left?1:-1)*(width-.092),
    turn,solid??doorOak,nearOnly?'approach':true,badge,[limit-m,end-m,depth],solid===null,rise)
}

// Recessed metal windows. The clerestory, top rail, roller blind and
// corner pier have independent depths, visible from across the court.
export function windowWall(s,id,L,R,z,H,bays,blinds=0){
  const e=edge(s,[0,z],[1,z]),panes=[]
  const wall=(a,b,y,h)=>{
    if(b-a>.018&&h-y>.014)e.bar(a,b,y,h,paint,.226,-.11)
  }
  let x=L
  for(const [u,v,n,low=.032,top=2.915,rail=2.447] of bays){
    wall(x,u,-.027,H)
    wall(u,v,-.02,low)
    wall(u,v,top,H)
    if(Array.isArray(n)){
      const edges=[u,...n,v]
      for(let j=1;j<edges.length;j++)lights(s,panes,[edges[j-1],z],[edges[j],z],1,low,top,.078,slate,false)
    }else lights(s,panes,[u,z],[v,z],n,low,top,.065,slate,false)
    if(rail>low&&rail<top)e.bar(u,v,rail-.026,rail+.037,slate,.134,-.064)
    if(low>.064)e.bar(u-.09,v+.092,low-.081,low-.011,0xc8c7c1,.354,-.124)
    for(const t of signs)e.bar(t===1?v-.021:u-.084,t===1?v+.073:u+.02,low,top,frame,.158,-.078)
    if(blinds&&!Array.isArray(n)){
      for(let j=0;j<n;j++){
        const a=u+j*(v-u)/n,b=u+(j+1)*(v-u)/n
        e.bar(a,b,top+.002,top+.071,0xb9b6ac,.091,.136)
        e.panel(a+.012,b-.013,top-blinds+.026*(j%3),top+.028,0xdcdedc,.181)
        e.bar(a+.011,b-.011,top-blinds,top-blinds+.025,metal,.042,.16)
      }
    }
    x=v
  }
  wall(x,R,-.023,H)
  if(panes.length)entranceGlass(s.k,panes,'Harmonia '+id+' · outside glazing')
}

export function services(s,L,R,z,Z,H,mode='long'){
  const {post,k,q}=s,w=R-L,d=Z-z,x=(L+R)/2,v=(z+Z)/2
  const drop=H-.459
  const rod=(x,z,h,X,Z,H,r=.022,c=0xd5d8d9)=>beam(k,q(x,z,h),q(X,Z,H),r,r,c)
  const strip=(x,z,length,a=0,t=drop-.108)=>{
    const l=room(s,x,z,a)
    for(const j of signs)l.post(j*length*.374,0,.011,.011,t+.034,H,metal)
    l.post(0,0,length,.091,t,t+.056,0xa2abae)
    l.diffuser(0,0,t-.006,length-.037,.084,3.876,t-.021,.91)
  }
  const duct=(x,z,w,d,y=drop+.12)=>{
    post(x,z,w,d,y,y+.251,0xb9c3c8,0xbfc6c9,0,true)
    const long=w>d,n=Math.ceil(Math.max(w,d)/1.22)
    for(let i=0;i<n;i++){
      const u=(i+.5)/n-.5,X=x+(long?u*w:0),Z=z+(long?0:u*d)
      post(X,Z,long?.036:w+.018,long?d+.017:.036,y-.015,y+.268,0x899298,metal,0,true)
      for(const j of signs)post(X+(long?0:j*(w+.038)/2),Z+(long?j*(d+.036)/2:0),.016,.016,y-.01,H,0x88524d)
    }
  }
  const cold=(u,V)=>{
    post(u,V,.876,.873,drop+.041,H-.307,0xbfc4c5,soft,0,true)
    for(const i of signs)for(const j of signs)post(u+i*.399,V+j*.387,.016,.017,drop+.077,H,frame)
    aircon(s,u,V,drop)
  }
  post(x,v,.348,d,H-.27,H,paint,paint,0,true)
  post(x,z+.703,w,.391,H-.326,H,paint,paint,0,true)
  for(const t of signs){
    const X=x+t*(w*.5-.268)
    rod(X,z,H-.317,X,Z,H-.317,.036,t===1?0x914741:paint)
    rod(L,v+t*d*.346,H-.279,R,v+t*d*.346,H-.279,.027,t===1?0x8f4743:0xd9dcdb)
    for(let i=1;i<6;i++){
      const V=z+i*d/6
      post(X,V,.067,.062,H-.371,H-.288,0xeae7e4)
      post(X,V,.017,.025,H-.322,H,metal)
    }
    const u=x+t*w*.253
    for(const j of signs)strip(u,v+j*d*.282,1.406,pi/2)
  }
  if(mode==='library'){
    duct(x+.734,v,.387,d)
    duct(x+.406,v+.831,w-.812,.397)
    duct(x-.994,z+1.326,w*.341,.478)
    cold(x+2.137,v+.747)
    cold(x-2.557,v+.796)
    strip(x,v-1.977,2.117,0,drop-.053)
    strip(x+1.807,v+.214,1.176,pi/2,drop-.167)
  }else{
    duct(x,v-.488,w,.394)
    duct(x+.418,v,.403,d)
    cold(x+w*.326,v-.489)
    cold(x-w*.324,v-.535)
  }
  for(const t of signs){
    column(s,x+t*.946,v+.103,.081,H-.122,H-.034,0xdfe0de,9,.087)
    column(s,x+t*.946,v+.103,.024,H-.161,H-.119,0xb55842,6,.035)
  }
}

export function roomFloor(s,L,R,z,Z,H,color=blue){
  s.patch((L+R)/2,(z+Z)/2,R-L,Z-z,'harmoniaVinyl',.013,color)
  s.post((L+R)/2,(z+Z)/2,R-L,Z-z,H,H+.072,paint,paint,0,true)
}

// Upholstery with rounded seams modelled as rings of the cushion itself.
export function bolster(s,x,z,w,d,y,h,c,pinch=0){
  const curve=t=>Math.sign(t)*Math.abs(t)**.34
  s.k.revolved(6,12,(i,a)=>{
    const f=(i/6-.5)*pi,r=curve(Math.cos(f))*.5
    return [s.q(x+w*r*curve(Math.cos(a)),z-d*r*curve(Math.sin(a))+pinch*Math.sin(f),y+h*.5*curve(Math.sin(f))),c]
  })
}

export function couch(s,x,z,length,a,c,pillows=0){
  const g=room(s,x,z,a),{post}=g
  const n=Math.max(2,Math.round(length/.792)),span=(length-.232)/n
  for(const i of signs){
    for(const j of signs)post((length*.5-.106)*i,j*.298,.058,.059,.018,.192,0x795944)
    bolster(g,(length*.5-.063)*i,0,.162,.822,.438,.377,c)
  }
  post(0,0,length,.836,.154,.315,c)
  post(0,.374,length,.137,.28,.743,c)
  for(let i=0;i<n;i++){
    const u=span*(i+.5-n/2)
    bolster(g,u,-.079,span-.01,.68,.381,.164,c)
    bolster(g,u,.266,span-.007,.23,.64,.507,c,.068)
    if(pillows&&i%2===0){
      const f=room(g,u+.097,-.011,-.185)
      bolster(f,0,0,.437,.143,.672,.433,pillows,.048)
    }
  }
}

export function greenCorner(s,x,z,scale=.678){
  pot(s,x,z,scale)
  for(let j=0;j<10;j++){
    const t=j*2.399,h=scale*(.8+.7*Math.cos(j*.279)),c=0x376442
    const f=room(s,x,z,t),{q,k}=f
    const y=scale*.514
    beam(k,q(0,0,y),q(.246*scale,0,y+h),.018,.018,0x64884f)
    for(const i of signs)k.triangle(q(.16*scale,0,y+h*.835),q(.433*scale,i*.131*scale,y+h),q(.632*scale,0,y+h*.883),c)
  }
}
