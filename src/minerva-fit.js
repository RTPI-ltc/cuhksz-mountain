// Fittings visible in the North and South Wing photographs. Rooms use
// the centreline of the corridor partition as z = 0. Negative z is in.
import {galleryDoor} from './minerva-thresholds.js'
import {signs} from './site.js'
import {edge,metal,milk,frame} from './envelope.js'
import {room,white} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {woodDoor,slab,liner,sill,lightGrid,pine,graphite} from './north-rooms.js'
export const height=3.421,velvet=0x642c38,cream=0xf9ebd5,ebony=0x513b32

export function curtain(s,x,z,width,H=height-.068,c=velvet,y=.073){
  const {q,k}=s,n=Math.max(5,Math.ceil(width/.046)),start=x-width*.5
  const P=(j,y)=>q(start+j*width/n,z+.061*(j%2),y)
  for(let j=0;j<n;j++){
    k.quad(P(j,y),P(j+1,y),P(j+1,H),P(j,H),j%2?c:c-0x0e0a0a)
  }
  s.post(x,z,width,.047,H-.031,H+.015,c)
}

export function windows(s,panes,w,d,H,list,opts={}){
  const e=edge(s,[0,-d],[w,-d]),{l}=e
  const solid=(x,X,y,h)=>{
    if(X-x<.001||h-y<.001)return
    e.bar(x,X,y,h,opts.windowPaint??opts.paint??white,.196,-.153)
    if(opts.wood)e.panel(x,X,y,h,'acousticOak',.049,opts.tint??0xffefdb)
    l.panel([X,-.168],[x,-.168],y,h,opts.skin??'basalt')
  }
  let t=0
  for(const [a,b,lo=.123,hi=H-.174,n=2] of list){
    solid(t,a,-.041,H+.086)
    solid(a,b,-.041,lo)
    solid(a,b,hi,H+.086)
    sill(e,panes,a,b,lo,hi,n,graphite,opts.blind)
    if(opts.roll){
      const y=opts.blindBottom??lo+(hi-lo)*.113
      const m=(b-a)/n
      for(let j=0;j<n;j++){
        const u=a+m*j,Y=y+.056*(j%3)
        e.bar(u+.031,u+m-.031,Y,hi+.014,opts.rollerColour??0xe4ded4,.024,.071)
        e.bar(u+.031,u+m-.031,Y-.015,Y+.016,0xaba49c,.036,.069)
        for(const i of signs)e.bar(u+m*.5+i*.061,u+m*.5+i*.061+.016,Y-.064,Y,metal,.021,.07)
      }
    }
    if(hi-lo>2.64)e.bar(a,b,2.18,2.227,frame,.106,-.049)
    if(lo<.531&&opts.guard!==false){
      e.bar(a,b,1.068,1.111,metal,.047,-.211)
      const N=Math.ceil((b-a)/.126)
      for(let j=0;j<N;j++){
        const x=a+(b-a)*(j+.5)/N
        e.bar(x-.009,x+.009,.02,1.092,metal,.018,-.206)
      }
    }
    t=b
  }
  solid(t,w,-.041,H+.086)
  return e
}

export function bay(s,glass,w,d,door,id,title,lights,apertures,opts={}){
  const H=opts.h??height
  slab(s,0,w,-d,0,opts.floor??'porcelain',0,opts.tintFloor??0xffffff)
  const front=opts.gallery?galleryDoor(s,glass,w,H,door,id,title,opts.single):woodDoor(s,glass,[0,0],[w,0],H,door,id,title,opts.door??pine)
  const back=windows(s,glass,w,d,H,apertures,opts)
  const left=edge(s,[.066,0],[.066,-d]),right=edge(s,[w-.066,-d],[w-.066,0])
  for(const [e,skip] of [[left,opts.leftOpen],[right,opts.rightOpen]]){
    if(skip)continue
    // Two half-partitions share a core at the party line.
    e.bar(.043,d-.026,-.012,H+.073,opts.paint??white,.066,-.066)
    e.bar(.043,d-.026,.008,.111,opts.skirting??0x786e65,.029,-.007)
    if(opts.wood)e.panel(.067,d-.051,.113,H-.01,'acousticOak',.008,opts.tint??0xffefdb)
  }
  const entry=edge(s,[w,-.078],[0,-.078])
  if(opts.wood){
    entry.panel(.059,w-door-.753,.118,H-.013,'acousticOak',.016,opts.tint??0xffefdb)
    entry.panel(w-door+.753,w-.063,.118,H-.013,'acousticOak',.016,opts.tint??0xffefdb)
  }
  liner(s,0,w,-d,0,H,opts.ceiling??white)
  if(lights)lightGrid(s,.054,w-.057,-d+.054,-.097,H,...lights)
  s.k.passage('Minerva · '+title+' from corridor',s.q(door,1.258),s.q(door,0),s.q(door,-1.228))
  return {front,entry,left,right,back,w,d,H}
}

// Cut-out backs on the folding chairs in C103, C104 and C105. The same
// moulded frame has dark and ivory versions in different photographs.
export function meetingChair(s,x,z,a=0,c=0xf4f0e9){
  const f=room(s,x,z,a),{q,k,post}=f
  for(const j of signs){
    for(const t of signs)beam(k,q(.209*j,.228*t,.018),q(.214*j,-.134*t,.484),.026,.031,metal)
    post(.236*j,.007,.032,.343,.613,.653,c)
    post(.236*j,.154,.033,.053,.414,.647,metal)
  }
  post(0,.013,.471,.433,.397,.474,0xa9acac)
  post(0,.223,.482,.046,.477,.557,c)
  post(0,.264,.476,.045,.799,.861,c)
  for(let i=0;i<7;i++){
    const u=(i-3)*.072
    const p=(x,y)=>q(x,.218+.046*(y-.511)/.331,y)
    for(const j of signs){
      const v=u+.047*j
      k.quad(p(u-.016,.534),p(u+.017,.534),p(v+.018,.816),p(v-.013,.816),c)
    }
  }
}

export function displayCase(s,x,z,length,rows=4,cols=5,yaw=0,opts={}){
  const f=room(s,x,z,yaw),{post,q}=f,W=length/cols,t=opts.step??.389
  const wood=opts.wood??0xe4bc81,H=rows*t+.089,y=opts.base??.092
  post(0,0,length,.413,opts.foot??.014,y,wood)
  post(0,-.19,length,.044,y,y+H,opts.back??0xd6aa72)
  for(let i=0;i<=cols;i++)post(-length*.5+i*W,0,.038,.418,y,y+H,wood)
  for(let j=0;j<=rows;j++)post(0,0,length,.428,y+.027+t*j,y+.064+t*j,wood)
  if(opts.bare)return f
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    const u=-length*.5+(i+.5)*W,v=y+.065+j*t,n=(i*7+j*11+5)%13
    const hue=[0xab6840,0x425c72,0x73854c,0xa23538,0xeadfc1][n%5]
    if(n<3){
      column(f,u,.052,.075,v,v+.087,hue,8,.094)
      column(f,u,.052,.089,v+.084,v+.149,hue,8,.047)
      column(f,u,.052,.045,v+.144,v+.192,hue,8,.052)
    }else if(n<5){
      post(u,.044,.238,.096,v,v+.207,ebony)
      post(u,.098,.207,.013,v+.019,v+.189,white)
      post(u,.114,.161,.014,v+.042,v+.168,hue)
    }else if(n<8||opts.full){
      for(let m=-2;m<=2;m++){
        const a=u+.048*m
        post(a,.022,.046,.207,v,v+.191+(m+3)%3*.034,m%2?hue:milk)
        post(a,.128,.037,.013,v+.044,v+.052,0xecc68a)
      }
    }
  }
  return f
}

export function cassette(s,x,z,h=height){
  s.post(x,z,.897,.897,h-.061,h+.016,0xd6d2c8,milk,0,true)
  s.post(x,z,.738,.741,h-.069,h-.053,0x665e53,milk,0,true)
  s.post(x,z,.547,.544,h-.073,h-.056,0xc6bdb0,milk,0,true)
  for(let j=0;j<7;j++)s.post(x,z+(j-3)*.064,.489,.024,h-.079,h-.061,0xe2dcd2,milk,0,true)
}
