// The 102 batten ceiling follows the long axis of the table. The
// circular conference room has two plaster rings with concealed light.
import {edge,frame,metal,milk} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pi,signs} from './site.js'
import {column} from './spatial.js'

function slats(s,r,d,H){
  const {post,k,q}=s
  post(0,0,2*r+.22,2*d+.286,H+.069,H+.281,ink,ink,0,true)
  const n=88
  for(let j=0;j<n;j++){
    const z=((j+.5)/n-.5)*d*2
    const tint=j%5?0xc98742:0xb97533
    post(0,z,2*r,.046,H-.011,H+.082,tint,tint,0,true)
  }
  for(let j=-2;j<=2;j++){
    const x=1.934*j-.521
    for(let i=-4;i<=4;i++){
      const z=.647*i+.017
      if((j+i)%2&&j!==0||j===2&&i===4)continue
      const w=1.058
      post(x,z,w+.047,.071,H-.046,H+.032,0x986230,milk,0,true)
      const h=H-.063
      post(x,z,w,.054,h+.01,H-.041,milk,milk,0,true)
      s.diffuser(x,z,h,w,.043,2.038,2.714,.821)
      k.art.batten(q(x,z,h-.018),w,s.angle+pi/2,.516,.628)
    }
  }
  for(const [x,z] of [[-3.611,1.725],[-3.614,-1.724],[3.757,-2.174],[2.148,2.672]]){
    post(x,z,1.114,.419,H-.041,H+.048,0x806449)
    post(x,z,1.024,.335,H-.066,H-.032,ink,ink,0,true)
    for(let i=-12;i<=12;i++)post(x+i*.042,z,.015,.34,H-.084,H-.033,metal,milk,0,true)
    for(const a of [-.167,0,.167])post(x,z+a,1.061,.021,H-.088,H-.027,0xd7b372,white,0,true)
  }
  for(const m of signs)for(const x of [-2.32,1.263]){
    const z=m*(d-.29)
    column(s,x,z,.078,H-.04,H+.046,frame,9)
    s.diffuser(x,z,H-.052,.091,.094,1.643,2.875,1.449)
  }
}

function rings(s,r,d,H){
  const {q,post,k}=s
  // The edges of the two floating discs leave a narrow white annulus
  // in the recessed ceiling. The strips are emissive, including in VR.
  // Recess the two ends at the doors as well as the side walls.
  // A full rectangle here protrudes into the corridor above the signs.
  const cut=4.049
  post((cut-r)/2,0,r+cut,2*d+.029,H+.012,H+.269,0xefd5ac,white,0,true)
  post((cut+r)/2,0,r-cut,6.697,H+.012,H+.269,0xefd5ac,white,0,true)
  for(const [j,R] of [2.138,4.632].entries()){
    const bottom=H-(j?.064:.025),n=96,inner=1-(j?.094:.108)/R,outer=1+.067/R
    const p=(index,t,h)=>q(R*t*Math.cos(index*2*pi/n),R*t*Math.sin(index*2*pi/n),h)
    for(let i=0;i<n;i++){
      const u=p(i,inner,bottom),v=p(i+1,inner,bottom)
      k.quad(u,v,p(i+1,inner,H+.039),p(i,inner,H+.039),0xf6e6d1)
      const A=p(i,outer,bottom+.002),B=p(i+1,outer,bottom+.002)
      const w=outer+.098/R
      k.quad(A,B,p(i+1,w,H+.011),p(i,w,H+.011),0xfff4e9)
      k.fixture(p(i,1,bottom),[u,v,B,A],0,0,0)
    }
  }
  for(let j=0;j<20;j++){
    const a=j*pi/10,x=3.708*Math.cos(a),z=4.031*Math.sin(a)
    column(s,x,z,.048,H-.009,H+.033,0xc49463,9)
    s.diffuser(x,z,H-.016,.052,.052,2.281,2.815,1.126)
    k.art.batten(q(x,z,H-.042),.046,s.angle,.74,.992)
  }
  for(const m of signs)for(const x of [-3.471,-1.846,-.322,1.293,3.033]){
    const z=m*(d-.238)
    column(s,x,z,.053,H-.011,H+.049,0xc89b71,9)
    s.diffuser(x,z,H-.022,.058,.058,1.174,2.677,1.401)
  }
  for(const m of signs)for(const x of [-1.414,1.427]){
    s.diffuser(x,.641*m,H-.021,.054,.054,2.433,2.852,.86)
    k.art.batten(q(x,.641*m,H-.041),.052,s.angle,.773,1.505)
  }
}

function projector(s,x,z,h,a){
  const f=room(s,x,z,a,h),{post}=f
  post(0,0,.039,.062,-.278,.011,metal)
  post(0,.019,.198,.158,-.308,-.261,ink)
  post(0,0,.407,.281,-.417,-.31,white,white,0,true)
  const e=edge(f,[-.205,-.141],[.205,-.141])
  post(0,-.14,.387,.018,-.433,-.315,0x1a1b29)
  post(.046,-.153,.102,.023,-.405,-.319,0x494456)
  post(.046,-.171,.076,.024,-.394,-.327,0x171929)
  post(.056,-.189,.021,.013,-.351,-.331,0x8d97af)
  for(let j=0;j<8;j++)e.bar(.028+.018*j,.034+.018*j,-.399,-.321,0x484744,.021,-.027)
}

export function boardCeiling(s,r,d,H,round){
  if(round)rings(s,r,d,H)
  else slats(s,r,d,H)
  if(round)projector(s,.985,-.034,H+.201,pi/2)
  else projector(s,1.396,-.357,H-.014,pi/2)
}
