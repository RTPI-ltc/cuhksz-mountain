// Some panoramas look from an open room at a closed one. Keep real
// operable leaves that turn about the jamb. Openness is a function of
// position so a still, a comparison and the same point on foot agree.
import {edge} from './envelope.js'

export function swingDoor(f,id,x,z,width,turn,colour,inside=false){
  const {q,k}=f,label='Diligentia '+id
  const w=Math.abs(width),d=edge(f,[x,z],[x+width,z])
  k.flush(label+' · fixed wall and frame')
  if(inside){
    // Yellow doors have a narrow vertical vision panel. Preserve the
    // opening through the panel and the thin grey glazing bead.
    const a=w-.354,b=w-.114
    d.bar(.008,w,.036,.982,colour,.051,-.026)
    d.bar(.008,w,1.996,2.264,colour,.051,-.026)
    d.bar(.008,a,.982,1.996,colour,.051,-.026)
    d.bar(b,w,.982,1.996,colour,.051,-.026)
    for(const t of [a,b])d.bar(t-.013,t+.013,.962,2.016,0x847e66,.06,-.03)
    for(const h of [.982,1.996])d.bar(a,b,h-.012,h+.012,0x928871,.061,-.031)
  }else d.bar(.004,w,.032,2.242,colour,.073,-.038)
  d.bar(w-.123,w-.071,.811,.966,0x999998,.173,-.087)
  for(const sign of [-1,1])d.bar(w-.239,w-.068,.889,.931,0xc1bbb1,.042,sign*.079-.021)
  for(const h of [.281,1.134,2.003])d.bar(0,.042,h,h+.106,0x766f5f,.066,-.033)
  const leaf=k.flush(label+' · swinging leaf',false)
  // The fixed part, jambs and lintel remain in the walking collision
  // mesh. The moving leaf is already clear before the walker reaches it.
  leaf.renderOnly=true
  const [hx,hy,hz]=q(x,z),[cx,,cz]=q(x+width*.5,z)
  const [a,,b]=q(x+width*.5,z-1)
  const dx=a-cx,dz=b-cz,limit=turn*Math.PI/180
  const set=fraction=>{
    const yaw=limit*fraction
    if(leaf.rotation.y===yaw)return
    const c=Math.cos(yaw),s=Math.sin(yaw)
    // Keep the vertex positions in campus space for the offline analyses.
    leaf.position.set(hx-hx*c-hz*s,0,hz+hx*s-hz*c)
    leaf.rotation.y=yaw
  }
  const update=({x,y,z})=>{
    const u=x-cx,v=z-cz,h=y-hy,inward=u*dx+v*dz
    if(h<-.07||h>3.025||Math.abs(inward)>8.1||Math.abs(v*dx-u*dz)>2.993){set(0);return}
    if(inside&&inward>=0){set(1);return}
    const r=Math.max(0,Math.min(1,(2.048-Math.hypot(u,v))/.758))
    set(r*r*(3-2*r))
  }
  k.swingDoors.push({id,leaf,update,hinge:[hx,hy,hz],centre:[cx,hy,cz],limit})
  set(1)
}
