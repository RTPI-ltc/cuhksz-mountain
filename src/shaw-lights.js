import {room} from './community-rooms.js'
import {signs} from './site.js'
import {beam} from './spatial.js'

const coal=0x211d23
export function flood(s,x,z,h,a=0,lit=false){
  const F=room(s,x,z,a,h),{post,k,q}=F
  post(0,0,.051,.124,-.153,.062,coal)
  post(0,0,.473,.077,-.177,-.122,coal)
  for(const m of signs)post(.219*m,0,.044,.071,-.448,-.139,coal)
  beam(k,q(0,-.249,-.227),q(0,.143,-.488),.386,.249,0x141219)
  beam(k,q(0,.129,-.477),q(0,.212,-.533),.299,.194,lit?0xfff7db:0x484343)
  if(lit){
    s.diffuser(x,z,h-.573,.259,.134,3.247,13.851,.468)
    s.k.art.batten(q(0,.236,-.565),.133,F.angle+Math.PI/2,1.196,lit===true?2.668:lit)
  }
}
export function batten(s,x,z,w,y,n,lit=false,a=0){
  const {post}=s
  for(const h of [y+.057,y+.329])post(x,z,w,.063,h,h+.06,coal)
  for(let j=0;j<n;j++){
    const v=x+w*((j+.5)/n-.5)
    post(v,z,.033,.061,y-.014,y+.383,coal)
    flood(s,v,z,y,a,Array.isArray(lit)?lit[j]:lit)
  }
}
