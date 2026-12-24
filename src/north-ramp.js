// Match two street panoramas and the two aerial views. The paved fan
// meets the kerb on an oblique line. The stair datum and road datum
// differ across the width of the fan, especially at its east corner.
import {site,arc} from './site.js'
import {flax,groundcover} from './border.js'
import {flowers} from './horticulture.js'
import {beam,column} from './spatial.js'
import {b3Level} from './north-lift.js'
export const landingY=84.164
export const landingZ=74.383
export const stairX=-8.584
export const kerb=x=>85.054-.292*x
const grey=0x8a8782
const clip=x=>Math.max(0,Math.min(1,x))
const lerp=(a,b,t)=>a+(b-a)*t
const fade=t=>t*t*(3-2*t)
export const leftBank=[[50,-17.241],[54,-18.724],[65,-22.972],[77,-27.31],[86,-30.94],[95.151,-34.596]]
function wallX(z){
  const left=leftBank
  const i=Math.max(1,left.findIndex(p=>p[0]>=z))
  const [a,x]=left[i-1],[b,u]=left[i]
  return z>95.151?left.at(-1)[1]:lerp(x,u,(z-a)/(b-a))
}
function pavedFan(k,g,grid){
  const height=(x,z)=>{
    const h=lerp(b3Level,landingY,fade(clip((x+16.274)/7.535)))
    const end=g.y(x,kerb(x))+.219
    const t=clip((z-50)/(kerb(x)-50))
    const stair=clip((z-landingZ)/(kerb(x)-landingZ))
    const weight=fade(clip((x+14.804)/6.214))
    const y=lerp(h,end,lerp(t,stair,weight))
    return Math.max(y,g.y(x,z)+.183)
  }
  const path=site(k,grid,height)
  // Vary both the width and the slope. Give each row real triangles so
  // the final metre lies flush with the road and the first riser.
  const row=(z,n)=>{
    return Array.from({length:n+1},(_,j)=>{
      const t=j/n,x=lerp(wallX(z),stairX,t)
      return [x,z]
    })
  }
  const detail=(P,Q)=>{
    for(let j=1;j<P.length;j++){
      const uv=[P[j-1],Q[j-1],Q[j],P[j]]
      k.art.floor('banded',uv.map(p=>path.q(...p)),uv,0xf1eced,true)
    }
  }
  let prev
  for(let i=0;i<=16;i++){
    const z=lerp(49.682,landingZ,i/16)
    const r=row(z,12)
    if(prev)detail(prev,r)
    prev=r
  }
  const start=prev.map(p=>p[0])
  for(let i=1;i<=9;i++)start.push(lerp(stairX,5.318,i/9))
  const from=start.map(x=>[x,landingZ])
  let last=from
  for(let i=1;i<=16;i++){
    const t=i/16
    const u=lerp(landingZ,95.147,t)
    const next=from.map(([a],j)=>{
      const x=j<=12?lerp(wallX(u),stairX,j/12):a
      return [x,lerp(landingZ,kerb(x),t)]
    })
    detail(last,next)
    last=next
  }
  for(let j=1;j<last.length;j++){
    const a=last[j-1],b=last[j]
    k.quad(path.q(...a),path.q(...b),path.q(...b,-.277),path.q(...a,-.277),0xadaba4)
  }
  for(const x of [-30,-19,-12.3,-5.6,1.79]){
    const u=kerb(x)
    path.patch(x,u-1.17,.341,1.197,'grill',.023,0xb0adb1,-.284)
  }
  k.flush('Minerva · sloping banded pavement, bus stop to B3')
  return path
}
function verge(path,g,grid){
  const k=g.k
  // Crescent-shaped bed nestles against the wall below the handrail.
  const outline=arc(-8.598,58.91,5.027,7.379,Math.PI/2,Math.PI*1.5,19)
  const row=site(k,grid,84.183)
  row.base(outline,-.647,.176,grey,0xcdc8c1)
  row.fill(outline,'hedge',.196,0x6c8c3c)
  for(let i=1;i<outline.length;i++){
    const a=outline[i-1],b=outline[i]
    row.panel(a,b,-.18,.172,'terrazza',0xefe2c9)
    row.stripe(a,b,.156,0xcdc5bc,.211)
  }
  for(let j=0;j<6;j++){
    const z=53.316+2.173*j
    groundcover(row,-10.323,z,2.439,2.262,.469,11,.209)
    if(j===1||j===4)groundcover(row,-11.599,z,1.982,1.863,.783,12,.214)
  }
  for(const [x,z,h] of [[-10.115,55.563,1.809],[-10.001,59.324,1.38],[-11.532,57.152,1.059]]){
    const radius=.79*h
    groundcover(row,x,z,radius,radius,h,16,.262)
    if(h>1.5)flowers(row,x,z,radius,.8,.921,9,[0xb0c658,0xbada72])
  }
  for(const z of [60.018,61.348,63.419])flax(row,-11.481,z,.27,.63)
  // Silver streetlight and the black baluster wall are separate.
  const u=-21.233,v=kerb(u)-.457
  column(path,u,v,.073,-.191,5.774,0xa2a4a9,10,.05)
  column(path,u,v,.172,-.086,.195,0x83858c,9,.086)
  const l=site(k,[...g.p(u,v),g.angle-.284],path.y(u,v))
  const arm=j=>l.q(0,.019*j*j,5.761+.14*j-.009*j*j)
  for(let j=0;j<8;j++)beam(k,arm(j),arm(j+1),.059,.064,0x838686)
  l.post(0,1.424,.264,.627,6.287,6.379,0x343538)
  l.post(0,1.447,.224,.543,6.271,6.288,0xeae5d4)
  k.flush('Minerva · hedge crescent, silver light and granite kerb')
}
export function forecourt(k,g,grid){
  const path=pavedFan(k,g,grid)
  verge(path,g,grid)
  return path
}
