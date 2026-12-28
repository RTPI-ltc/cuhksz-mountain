// Shared details visible in the Duan reception and classrooms.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {frame,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'

const brass=0xbe9555,oak=0xae6834,hide=0x262526
const ring=[[-.454,-.5],[-.5,-.414],[-.5,.414],[-.454,.5],[.454,.5],[.5,.414],[.5,-.414],[.454,-.5]]
function pad(f,x,z,w,d,y,Y,c,top=c,lean=0){
  const box=(h,k)=>ring.map(([u,v])=>f.q(x+k*w*u,z+d*k*v+lean*(h-y),h))
  const r=Math.min(.043,(Y-y)*.251)
  const bottom=box(y,.913),a=box(y+r,1),b=box(Y-r,1),p=box(Y,.934)
  for(let j=0;j<8;j++){
    const n=(j+1)%8
    for(const [lo,hi,C] of [[bottom,a,c],[a,b,c],[b,p,top]])f.k.quad(lo[j],lo[n],hi[n],hi[j],C)
  }
  f.k.disc(p,top)
}
export function leather(s,x,z,a=0,n=1,c=0x417d99,lit=0x558fa9,step=.662){
  const f=room(s,x,z,a),w=n*step+.272
  f.k.span?.(f,'bench',0,0,w,.913)
  for(const j of signs)for(const t of signs)column(f,j*(w*.5-.086),t*.367,.024,.015,.138,metal,7)
  pad(f,0,0,w,.92,.106,.286,c)
  for(const j of signs)pad(f,(w*.5-.077)*j,.002,.154,.89,.226,.626,c,lit)
  for(let j=0;j<n;j++){
    const u=(step-.001)*(j-(n-1)/2)
    pad(f,u,-.086,step-.02,.687,.276,.452,c,lit)
    pad(f,u,.247,step-.013,.212,.444,.893,c,lit,.19)
  }
}
export function roundBrass(s,x,z,r,y){
  column(s,x,z,r*.641,.014,.048,brass,20,r*.553)
  column(s,x,z,.057,.047,.107,brass,12,.037)
  column(s,x,z,.037,.107,y-.042,brass,10)
  column(s,x,z,r*.976,y-.062,y-.044,0xae7443,28,r)
  column(s,x,z,r,y-.044,y,0xdca45d,28,r*.988)
  column(s,x,z,r*.985,y,y+.008,0xe9c17e,28)
}
export function plant(s,x,z,y,size,clay=milk,leaves=false){
  const r=size,h=.296*r,{q,k}=s
  if(!leaves){
    column(s,x,z,.114*r,y,y+h,clay,12,.179*r)
    column(s,x,z,.179*r,y+h-.017,y+h+.021,clay,12,.184*r)
    column(s,x,z,.157*r,y+h+.019,y+h+.027,0x53432b,12)
  }else beam(k,q(x,z,y-.167),q(x,z,y+h),.021,.021,0x4d5c2e)
  for(let j=0;j<24;j++){
    const angle=2.396*j,u=Math.sin(angle),v=Math.cos(angle),a=.248+.034*(j%3)
    const Y=.328+j*.031,W=.065+(j%4)*.012
    const p=(l,w,t)=>q(x+r*(u*a*l-v*w),z+r*(v*a*l+u*w),y+r*(Y+t))
    const end=p(.42,0,-.003)
    beam(k,q(x,z,y+h),end,.008*r,.008*r,0x5b703e)
    const color=[0x356123,0x446823,0x2c511e,0x406831,0x557731][j%5]
    for(const i of signs){
      const side=p(.723,W*i,.041)
      k.triangle(end,p(.721,0,.087),side,color)
      k.triangle(p(.721,0,.087),p(1,0,j%2?.013:-.049),side,color+0x0c0c06)
    }
  }
}
export function horseshoe(s,x,z,a=0){
  const f=room(s,x,z,a),{q,k}=f
  for(const i of signs)for(const j of signs){
    beam(k,q(.243*i,.237*j,.018),q(.211*i,.209*j,.436),.037,.036,oak)
  }
  f.post(0,0,.49,.456,.402,.448,oak)
  pad(f,0,-.019,.466,.41,.444,.498,hide,0x343334)
  const p=(i,y)=>q(.296*Math.sin(i*.205),.312*Math.cos(i*.205)-.055,y)
  for(let i=-9;i<9;i++){
    beam(k,p(i,.788),p(i+1,.788),.039,.043,0xbc7b43)
    if(i===-2||i===-1||i===0||i===1)k.quad(p(i,.461),p(i+1,.461),p(i+1,.776),p(i,.776),oak)
  }
  for(const j of signs)for(const i of [3,8])beam(k,q(j*.211,i===3?.213:-.181,.428),p(i*j,.791),.033,.035,oak)
}
export function operator(s,x,z,a){
  const f=room(s,x,z,a),{post,q,k}=f
  column(f,0,0,.044,.071,.435,metal,10)
  for(let j=0;j<5;j++){
    const b=j*1.257,u=.288*Math.sin(b),v=.288*Math.cos(b)
    beam(k,q(0,0,.128),q(u,v,.063),.042,.038,frame)
    column(f,u,v,.038,.016,.069,hide,7)
  }
  pad(f,0,0,.469,.446,.394,.481,hide)
  pad(f,0,.181,.437,.072,.473,.884,0x28282b,hide,.247)
  for(const j of signs){
    post(.232*j,.073,.028,.052,.425,.636,frame)
    post(.232*j,.023,.063,.281,.616,.655,hide)
  }
}
