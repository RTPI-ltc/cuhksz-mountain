// Public furniture seen on both sides of the inner court. The stools
// move with the seating cluster. Wall openings and gate lines vary by wing.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {frame,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {leather,plant} from './duan-furniture.js'
import {squish} from './dili-common.js'

export function lamp(s,x,z,H,on=true){
  column(s,x,z,.491,H-.136,H-.014,0xb7b3a9,22,.469,true)
  column(s,x,z,.453,H-.155,H-.129,on?0xfffef4:0xd8bf92,24,.463,true)
  if(on){
    const rim=Array.from({length:22},(_,i)=>s.q(x+.458*Math.cos(pi*i/11),z+.458*Math.sin(pi*i/11),H-.158))
    s.k.fixture(s.q(x,z,H-.154),rim,3.573,H-.354,.884)
  }
}
export function airReturn(s,x,z,H,a=0){
  const f=room(s,x,z,a)
  f.post(0,0,.391,1.004,H-.036,H-.012,0x554e3e,milk,0,true)
  for(let j=0;j<7;j++)f.post(-.185+j*.062,0,.011,1.027,H-.049,H-.03,0xd0bf9d,milk,0,true)
}
export function palm(s,x,z,size=1){
  const {q,k}=s
  column(s,x,z,.181*size,.013,.429*size,0xf2f0e6,14,.232*size)
  for(let i=0;i<6;i++)column(s,x,z,(.197+i*.008)*size,(.083+.062*i)*size,(.104+.062*i)*size,milk,14)
  column(s,x,z,.202*size,.422*size,.447*size,0x563c2a,14)
  for(let i=0;i<15;i++){
    const a=i*2.4,g=.642-i*.022,h=1.261+.346*Math.sin(i*2.1)
    const p=(t,v,d=0)=>q(x+(v*Math.cos(a)+g*t*Math.sin(a))*size,
      z+(v*Math.sin(a)-g*t*Math.cos(a))*size,(.431+(h-.431)*Math.sin(t*2.026)**.814+d)*size)
    const hue=[0x526c2d,0x426027,0x2d511a,0x536034,0x296540][i%5]
    for(let j=0;j<6;j++){
      const t=j/6,n=t+1/6
      k.quad(p(t,-.011),p(n,-.012),p(n,.011),p(t,.012),hue)
      if(j<2)continue
      for(const d of signs){
        const q1=p(t+.268,.118*d,-.19)
        k.triangle(p(t,0),p(t+.152,.049*d,.003),q1,hue+0x0d0c04)
        k.triangle(p(t+.152,.049*d,.003),p(t+.132,.013*d,.001),q1,hue)
      }
    }
  }
}
function textile(s,x,z){
  const {k,q}=s
  const print=k.art.illustration('Duan · red woven cloth',448,448,(c,w,h)=>{
    c.fillStyle='#e5c495';c.fillRect(0,0,w,h)
    for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
      c.save();c.translate(i*56,j*56);c.rotate(pi/4)
      for(const [size,t] of [[19,'#623236'],[17,'#edd1af'],[14,'#8b3735'],[9,'#ece3ce'],[6,'#5e373a']]){
        c.fillStyle=t;c.fillRect(-size,-size,2*size,2*size)
      }
      for(let v=0;v<4;v++){
        c.rotate(pi/2);c.fillStyle='#644144';c.fillRect(-2,22,4,12)
      }
      c.restore()
    }
  })
  // Pleats fall from the square tea table.
  const top=.613
  const p=(u,v,y)=>q(x+u,z+v,y)
  s.post(x,z,1.241,.669,.191,.583,0x754837)
  print([p(-.642,.36,top),p(.642,.36,top),p(.642,-.36,top),p(-.642,-.36,top)],0xffffff,[[0,0],[1,0],[1,.567],[0,.567]])
  for(let i=0;i<4;i++){
    const n=i%2?10:18,r=i%2?.36:.641,a=i%2?.641:.36
    const T=(j,l)=>{
      const u=r*(2*j/n-1),v=a+l*(.034+(j%2)*.038),y=l?.192-.103*(u/r)**6:top
      return p(...k.point(0,0,u,v,i*pi*.5),y)
    }
    for(let j=0;j<n;j++)print([T(j,1),T(j+1,1),T(j+1,0),T(j,0)],i%2?0xe3e3e3:0xf7f4f4,
      [[j/18,0],[(j+1)/18,0],[(j+1)/18,.428],[j/18,.428]])
  }
  for(const i of signs)for(const j of signs)s.post(x+i*.538,z+j*.292,.046,.042,.021,.596,frame)
  column(s,x-.195,z,.095,.623,.833,0xd3b987,12,.072)
  for(let j=0;j<7;j++){
    const a=j*2.4,u=x-.201+.127*Math.sin(a),v=z+.122*Math.cos(a),y=.894+j*.021
    beam(k,p(-.191,0,.807),q(u,v,y),.013,.011,0x496836)
    squish(s,u,v,y,.157,.154,.114,0xf6ad0d)
    squish(s,u,v-.034,y+.033,.082,.112,.094,0x4a3822)
  }
  for(let i=0;i<4;i++)s.post(x+.243,z+.018,.239,.181,.616+i*.026,.641+i*.026,i%2?0xfff0cb:0x92392f)
}

export function loungeGroup(s,x,z,a,west=false){
  const f=room(s,x,z,a)
  const u=west?.393:.039
  const blue=0x1b304c,gold=0xf29b1b,red=0x962333
  leather(f,(west?.381:-.381)+u,1.076,0,2,gold,0xffb442)
  leather(f,(west?-.814:.814)+u,1.076,0,1,0x232428,0x413e3d)
  leather(f,west?1.559:1.548,-.178,pi/2,1,red,0xc24f56)
  leather(f,west?-1.695:-1.596,.052,-pi/2,1,blue,0x21446a)
  textile(f,0,.054)
  const spots=west?[[-.934,-1.069,blue,0x334e79],[-.361,-1.081,gold,0xf9b333],[.332,-.861,0x3f6751,0x47775a],[.873,-.779,red,0xb94c54]]:
    [[-.797,-.735,blue,0x314864],[-.181,-.835,0x2d5b49,0x46745d],[.469,-.856,red,0xb54143],[1.041,-.754,gold,0xffc446]]
  for(const [u,v,c,C] of spots){
    column(f,u,v,.239,.014,.262,c,14,.241)
    column(f,u,v,.246,.224,.277,0xcd9f63,16)
    column(f,u,v,.241,.277,.429,c,18,.228)
    squish(f,u,v,.424,.463,.464,.097,C)
  }
  if(west){
    column(f,-.894,.632,.118,.017,.344,0x4498af,12,.17)
    column(f,-.894,.632,.143,.34,.35,0x285b6e,12)
  }else plant(f,-1.422,.966,.026,.781)
}
export function floorReader(s,x,z,a=0,reverse=false){
  const f=room(s,x,z,a),{post}=f
  const satin=0xa1a099
  post(0,0,.236,1.424,.031,1.045,satin,0xdad4be)
  for(const j of signs){
    column(f,0,j*.712,.118,.034,1.049,satin,14)
    post(.118*j,0,.014,1.413,.057,.987,j===1?0xbcbcb8:0x8a8a83)
    post(.119*j,0,.013,1.407,.981,1.016,0x73766d)
  }
  post(0,.013,.166,1.419,1.046,1.067,0x292a2c)
  post(0,.544,.169,.197,1.066,1.079,0x2c735d)
  const reader=room(f,0,0,reverse?pi:0)
  column(reader,0,.444,.023,1.043,1.236,frame,8)
  reader.post(0,.437,.196,.059,1.166,1.44,0x1f282a)
  reader.post(0,.386,.15,.022,1.207,1.414,0xb1d1dc)
  reader.post(0,.473,.15,.022,1.207,1.414,0xc8dced)
  reader.post(0,.489,.144,.011,1.349,1.405,0x4690ad)
  post(0,-.545,.148,.185,1.068,1.086,0x2b756b)
}
export function endPanel(s,glass,x,z,a,length=1.49){
  const f=room(s,x,z,a),{post,q}=f
  for(const j of signs)post(0,j*length/2,.048,.045,.019,.923,metal)
  post(0,0,.051,length,.014,.094,metal)
  glass.push([q(0,-length/2,.072),q(0,length/2,.072),q(0,length/2,.918),q(0,-length/2,.918)])
  post(0,0,.058,.071,.639,.71,frame)
}
