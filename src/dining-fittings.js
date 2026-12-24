// Service equipment shared by the campus dining rooms. The counter face
// looks in the local +z direction. Room dimensions are in metres.
import {aircon} from './food-hall.js'
import {room} from './community-rooms.js'
import {edge,frame,metal,milk} from './envelope.js'
import {beam,column} from './spatial.js'
import {signs} from './site.js'

export function slatCeiling(s,x,z,w,d,H,wood,rotate=0,pitch=.198){
  const f=room(s,x,z,rotate),{post}=f
  const rows=Math.max(1,Math.round(d/pitch))
  post(0,0,w,d,H+.131,H+.181,0x3b3631,0x777675,0,true)
  for(let i=0;i<rows;i++){
    const v=d*((i+.5)/rows-.5)
    post(0,v,w,.061,H,H+.143,wood,wood,0,true)
  }
  const nx=Math.max(1,Math.round(w/4.382)),nz=Math.max(1,Math.round(d/3.105))
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const u=w*((i+.51)/nx-.5),v=d*((j+.49)/nz-.5)
    const wide=Math.min(1.497,w/nx*.623)
    post(u,v,wide+.046,.137,H-.034,H+.018,0x8c867c,milk,0,true)
    f.diffuser(u,v,H-.053,wide,.093,4.73,H-.134,1.17)
    if(j%3===1&&i%2===1)aircon(f,u-w/nx*.436,v+.341,H-.022)
    if((j+3*i)%6===0){
      column(f,u-.84,v-.895,.084,H-.052,H+.003,0xdcdcd6,8)
      column(f,u-.84,v-.895,.037,H-.104,H-.053,frame,8,.071)
    }
  }
}
export function tapes(s,pairs,colour=0xc5ab76){
  for(const P of pairs){
    let previous
    for(const [x,z] of P){
      column(s,x,z,.17,.007,.042,0x292426,10)
      column(s,x,z,.038,.04,.923,0xa6a698,8)
      column(s,x,z,.053,.845,.965,frame,8)
      const t=s.q(x,z,.889)
      if(previous)beam(s.k,t,previous,.014,.063,colour)
      previous=t
    }
  }
}
export function terminal(s,x,z,y,scale=1){
  const e=edge(s,[x-.195*scale,z],[x+.195*scale,z])
  e.bar(.092*scale,.304*scale,y,y+.024,frame,.129,-.093)
  e.bar(.159*scale,.222*scale,y,y+.256,metal,.079,-.041)
  e.bar(0,e.w,y+.117,y+.385,frame,.065,-.039)
  e.panel(.018,e.w-.016,y+.148,y+.369,0x42888d,.033)
  for(let j=0;j<3;j++)e.panel(.041*scale,(.171+.044*j)*scale,y+.202+j*.055,y+.219+j*.055,milk,.038)
  e.panel(.297*scale,.347*scale,y+.169,y+.219,0x173b3d,.042)
}
export function dishes(s,x,z,w,h=1.018){
  const plate=[0xc8873f,0xb84f25,0x6f8736,0xe4c379,0xb05f39,0x3c723a]
  const n=Math.floor(w/.463)
  for(let j=0;j<n;j++){
    const p=x+.465*(j-(n-1)/2)
    s.post(p,z,.455,.382,h,h+.053,metal,0xdcdcd4)
    s.post(p,z,.413,.341,h+.058,h+.097,plate[j%6])
    for(let i=0;i<4;i++)s.post(p+.128*Math.cos(i*3.23),z+.075*(i-1.5),.109,.076,h+.092,h+.134,
      plate[(j+i%2)%6],plate[(j+i%2)%6],j*i*.697)
  }
}
export function capsule(s,x,v,width,low,high,face,depth=.042){
  const r=(high-low)/2,y=low+r,u=width/2-r
  s.post(x,v,width-r*2,depth,low,high,face)
  for(const m of signs){
    const at=(t,d)=>s.q(x+m*(u+r*Math.cos(t)),v+d*depth/2,y+r*Math.sin(t))
    for(let j=0;j<10;j++){
      const a=Math.PI*(j/10-.5),b=a+Math.PI*.1
      s.k.quad(at(a,-1),at(a,1),at(b,1),at(b,-1),face)
      for(const f of signs)s.k.triangle(s.q(x+u*m,v+f*depth/2,y),at(a,f),at(b,f),face)
    }
  }
}
