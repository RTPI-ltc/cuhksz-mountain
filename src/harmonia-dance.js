import {edge,metal} from './envelope.js'
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {mirror} from './training.js'
import {aircon} from './food-hall.js'
import {pot} from './sports-fixtures.js'
import {column,beam} from './spatial.js'
import {soft,paint,wood} from './harmonia-rooms.js'

const trim=0x764329,dark=0x29262e
export function lightsAbove(s,L,R,F,B,H,dance=false){
  const x=(L+R)/2,z=(F+B)/2,w=R-L,d=B-F
  const {post}=s
  const split=Math.max(2,Math.round(w/1.272))
  const grid=Math.round(d/1.194)
  for(let a=1;a<split;a++)post(L+a*w/split,z,.006,d,H-.004,H+.01,0xbcc1be)
  for(let b=1;b<grid;b++)post(x,F+b*d/grid,w,.006,H-.004,H+.011,0xbcc1be)
  if(dance){
    for(let i=0;i<5;i++){
      const u=L+w*(i+.5)/5
      for(const t of signs){
        const v=z+t*d*.225
        post(u,v,.591,.602,H-.023,H+.015,0xc9cbc6)
        for(let j=-1;j<=1;j++)s.diffuser(u+.174*j,v,H-.028,.134,.553,2.479,H-.052,.771)
      }
      if(i%2===0)aircon(s,u,z,H-.069)
    }
  }else{
    const n=w<4?2:3
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){
      const u=L+w*(i+.5)/n,v=F+d*(j+.5)/3
      if(i!==1||n===2){
        column(s,u,v,.091,H-.038,H+.003,soft,12)
        s.diffuser(u,v,H-.041,.121,.121,2.463,H-.063,1.096)
      }else{
        post(u,v,.522,.176,H-.04,H+.008,0xb8b7b7)
        for(let a=-1;a<=1;a++){
          column(s,u+.166*a,v,.069,H-.055,H-.038,metal,10)
          s.diffuser(u+.166*a,v,H-.059,.091,.091,1.784,H-.085,1.104)
        }
      }
    }
    const count=w<4?1:2
    for(let j=0;j<count;j++)aircon(s,L+w*(j+.5)/count,z-.224,H-.066)
    for(const t of signs){
      const u=x+t*w*.251,v=z+t*d*.332
      post(u,v,.302,.314,H-.013,H+.004,0xc9ceca)
      for(let i=-3;i<=3;i++)post(u,v+i*.039,.243,.017,H-.025,H-.014,0x595657)
    }
  }
  for(const t of signs){
    const u=x+t*w*.281,v=z+t*.754
    column(s,u,v,.054,H-.047,H-.006,0xcdccc9,11,.068)
    column(s,u,v,.011,H-.071,H-.044,0x8e4843,6)
  }
}

// Mirrors can only reflect the room once. A corner and its first
// reflection are enough to locate the original pair of return piers.
function silver(s,a,b,l,h=2.684){
  const e=edge(s,a,b),W=e.w
  mirror(e,.005,W-.005,h)
  e.bar(.003,W-.003,.013,.102,trim,.068,.161)
  e.bar(.003,W-.003,h-.02,h+.037,trim,.057,.181)
  if(l)for(const x of [0,W-.024])e.bar(x,x+.027,.1,h,trim,.049,.166)
}

function barre(s,x,z,w,a=0){
  const f=room(s,x,z,a)
  f.post(0,0,w,.065,1.016,1.081,wood)
  for(const t of signs){
    const u=(w/2-.234)*t
    column(f,u,0,.175,.013,.051,soft,16,.155)
    column(f,u,0,.024,.046,1.02,soft,8)
    column(f,u,0,.027,.751,.814,metal,7)
    f.post(u,0,.153,.068,.975,1.024,metal)
  }
}

export function dance(s,n,L,R,F,B,H){
  const {post,k,q}=s
  silver(s,[L,B-.117],[L,F+.108],true)
  silver(s,[R,F+.071],[R,B-.103],true)
  // Three stretches of mirror leave both vision panels unobstructed.
  for(const [u,v] of [[-5.474,-2.759],[-1.908,1.201],[2.448,R-.183]])
    silver(s,[v,B+.016],[u,B+.016],true)
  for(const [x,X,z,Z] of [[-2.682,-2.025,2.071,B],[-2.534,-1.864,F,-1.82]]){
    const m=(x+X)/2,mid=(z+Z)/2
    post(m,mid,X-x,Z-z,.012,H,paint)
    for(const [a,b] of [[[x,z],[X,z]],[[X,z],[X,Z]],[[X,Z],[x,Z]],[[x,Z],[x,z]]]){
      const e=edge(s,b,a)
      if(e.w<.08)continue
      e.pane(.009,e.w-.014,.079,H-.096,0xd7dfdc,.008,1,1,'studioMirror')
      e.bar(0,e.w,.017,.096,trim,.032,-.004)
      e.bar(0,e.w,H-.12,H-.049,trim,.031,-.006)
    }
  }
  barre(s,.947,F+.819,3.696)
  barre(s,-4.257,B-.637,2.133)
  barre(s,3.248,B-.667,1.551)
  barre(s,.104,B-.671,1.836)
  for(const x of [-6.267,-5.413,-4.532,-3.593,-2.946,2.847,3.568,4.331])
    pot(s,x,F+.406,.322)
  for(const i of signs){
    const u=R-.694,z=B-1.091+i*.381
    post(u,z,.693,.719,.057,.663,dark)
    post(u-.351,z,.027,.651,.093,.611,0x34333a)
    post(u-.366,z,.016,.523,.125,.507,0x1c1f24)
  }
  for(let j=0;j<4;j++){
    const c=room(s,-1.125,.942+1.738,-.088+j*.034)
    c.post(0,0,1.782,.672,.018+.055*j,.073+.055*j,0x272630)
    for(const i of signs)c.post(.762*i,0,.026,.686,.061+.055*j,.082+.055*j,0x44404d)
  }
  const g=room(s,R-.685,B-.974,-1.281)
  g.post(0,0,1.117,.089,1.927,2.605,dark)
  g.post(0,.046,1.065,.024,1.958,2.579,0x171e26)
  beam(k,q(R-.328,B-.696,H),q(R-.634,B-.947,2.393),.042,.042,metal)
  k.flush('Harmonia D206 · return mirrors and ballet bars')
  // Exercise balls appear under the rail only in the low-angle photo.
  for(let i=0;i<4;i++){
    const r=.293+.014*(i%2),x=-1.668+i*.607
    k.revolved(9,15,(j,t)=>{
      const a=j*pi/9-pi/2,d=r*Math.cos(a)
      return [q(x+d*Math.cos(t),2.824-d*Math.sin(t),r+.172+r*Math.sin(a)),
        i%3===0?0xba8774:0xeeb445]
    })
  }
  k.flush('Harmonia D206 · exercise balls').edition='Harmonia D exercise'
}
