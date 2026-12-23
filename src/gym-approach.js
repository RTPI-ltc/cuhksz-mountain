// Court in front of the sports hall, looking to the clock tower. Tour 33
// shows two separate white shelters, a bank of shrubs and folding boards.
import {site,pi,signs,between} from './site.js'
import {beam,column} from './spatial.js'
import {groundcover} from './border.js'
import {sapling} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
import {frame,milk,metal,concrete} from './envelope.js'

function noStanding(g,x,z,a){
  const s=site(g.k,[...g.p(x,z),g.angle+a],g.y(x,z)+.184)
  const {k,post,q}=s
  for(const m of signs){
    const f=(u,t,h=0)=>q(u,m*(.219-.16*t)+m*h,.114+t*.611)
    beam(k,f(-.416,1),f(.416,1),.031,.028,metal)
    beam(k,f(-.41,0),f(.41,0),.029,.029,metal)
    for(const n of signs)beam(k,q(.391*n,m*.254,.006),q(n*.391,0,.764),.048,.042,concrete)
    k.quad(f(-.371,0),f(.371,0),f(.371,1),f(-.371,1),0xddd9cd)
    k.art.illustration('Sports hall · folding parking boards',192,180,(d,w,h)=>{
      d.fillStyle='#edebe1';d.fillRect(0,0,w,h)
      d.font='bold 86px Arial';d.textAlign='center';d.fillStyle='#485364'
      d.fillText('P',w/2,h*.636)
      d.lineWidth=10;d.strokeStyle='#a53a36'
      d.beginPath();d.arc(96,83,58,0,2*pi);d.stroke()
      d.beginPath();d.moveTo(55,40);d.lineTo(139,125);d.stroke()
      d.fillStyle='#423e42';d.font='bold 23px "PingFang SC",sans-serif';d.fillText('禁止停车',96,170)
    })([f(-.34*m,.054,.016),f(.34*m,.054,.016),f(.34*m,.949,.016),f(-.34*m,.949,.016)])
  }
}

function arcade(g,P,h,length,width,both){
  const {k,post}=g
  let previous
  for(let j=1;j<P.length;j++){
    const a=P[j-1],b=P[j]
    const yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const step=Math.max(1,Math.round(k.dist(a,b)/length))
    for(let t=j>1?1:0;t<=step;t++){
      const m=between(a,b,t/step)
      const H=g.y(...m)+h
      const loc=(dx,dz)=>k.point(...m,dx,dz,yaw)
      const p=(dx,dz,y)=>k.lift(g.p(...loc(dx,dz)),H+y)
      for(const n of both?signs:[-1]){
        const q=loc(0,n*width*.39)
        post(...q,.201,.21,-.379,H-g.y(...q)+.147,milk,milk,yaw)
        post(...q,.263,.276,.116,.306,concrete,metal,yaw)
      }
      beam(k,p(0,-width*.51,.021),p(0,width*.51,.021),.215,.218,milk)
      if(previous){
        for(const side of signs){
          const z=side*width/2
          beam(k,p(0,z,.105),previous(0,z,.105),.161,.258,milk)
        }
        const r=width*.49
        k.quad(p(0,-r,.182),p(0,r,.182),previous(0,r,.182),previous(0,-r,.182),0xd1dfdf)
        for(const n of [-1,0,1])beam(k,p(0,n*r*.61,.128),previous(0,n*r*.61,.128),.062,.107,0xc7c6c4)
      }
      previous=p
    }
  }
}

export function sportsStreet(s){
  const {k}=s
  const g=site(k,[147,315,-.3778])
  g.patch(46.468,71.517,88.69,8.566,'granite',.144)
  g.patch(79.684,54.861,34.821,8.811,'granite',.163)
  s.fill([[-115.58,-11.055],[-105.06,-8.694],[-60.623,12.823],[-89.82,15.888],[-99.301,29.161],
    [-108.871,13.644],[-112.949,-6.073]],'granite',.171)
  const turn=[97.086,54.149],u=g.uv(s.p(-43.628,4.981)),v=g.uv(s.p(-24.944,7.459))
  arcade(g,[[65.195,55.013],turn,u,v],3.555,6.48,2.936,false)
  arcade(g,[[69.613,69.966],[89.343,69.966]],3.569,6.481,3.093,true)
  s.path([[-59.08,.715],[-43.654,4.96],[-23.931,7.478]],4.371,'granite',.175)
  // Retaining wall behind the upper shelter.
  const A=[65.419,52.506],B=[96.331,51.099]
  for(let i=0;i<9;i++){
    const a=between(A,B,i/9),b=between(A,B,(i+1)/9)
    g.kerb([a[0],a[1]-1.361],[b[0],b[1]-1.361],2.716,-.533,2.538,0x74716a)
    g.kerb(a,b,.64,-.433,2.673,0x9a988e)
    g.kerb(a,b,.751,2.641,2.791,concrete)
    g.tree(...between(a,b,.419).map((v,j)=>v-(j?5.61:0)),3.351+.5*Math.cos(i),.114+.074*i)
    const m=between(a,b,.5)
    if(i<7)g.tree(m[0]+.673,m[1]-8.625,4.922+.476*Math.cos(2*i),.851-.062*i)
    groundcover(g,m[0],m[1]-.936,3.411,1.001,1.531,12,2.427)
    groundcover(g,m[0],m[1]+.308,3.34,.512,.674,7,2.228)
    groundcover(g,m[0],m[1]+.556,3.522,.474,.783,9,.13)
  }
  for(const [x,z,d] of [[11.824,67.487,-1],[35.774,67.347,-1],[80.632,67.636,-1],[78.456,57.41,1],[25.378,57.517,1]]){
    column(g,x,z,.078,.104,6.728,frame,9,.056)
    column(g,x,z,.134,.114,.775,frame,9)
    let prev
    for(const [u,y] of [[0,6.701],[.157,7.054],[.531,7.283],[1.284,7.419],[1.668,7.619]]){
      const p=g.q(x,z+u*d,y)
      if(prev)beam(k,prev,p,.084,.083,frame)
      prev=p
    }
    g.post(x,z+1.817*d,.227,.62,7.537,7.668,frame,frame,0,true)
  }
  for(const x of [11.716,16.889,27.117,31.191,39.896,43.78,46.143,49.816,50.912,69.49])
    if(g.clear(x,67.818,.249))noStanding(g,x,67.869,pi+.294*Math.sin(x))
  for(let i=0;i<3;i++)sapling(s,-77.134-i*4.862,13.015,1.001,.164,i)
  parkedBikes(s,[-105.957,13.072],[-110.772,11.974],6,.201,6)
  parkedBikes(s,[-105.946,15.211],[-112.691,14.23],8,.198,14,[3])
  k.passage('Sports hall · covered stop',g.q(70.103,69.941,.19),g.q(88.43,69.913,.194))
  k.flush('Sports street · rain shelters and terrace walk')
}

export function eventBoard(g){
  const P=[[-113.46,-11.93],[-109.564,-10.753],[-111.7,1.791],[-113.6,1.111]]
  g.fill(P,0x9a9a8f,.262)
  for(let i=0;i<P.length;i++)g.kerb(P[i],P[(i+1)%P.length],.147,.062,.291,0xaba99f)
  g.fill([[-113.29,-11.69],[-109.764,-10.631],[-111.834,1.472],[-113.392,.939]],'hedge',.313,0xd9d194)
  const left=[-112.7,-3.809],right=[-110.608,-10.469]
  const yaw=Math.atan2(right[1]-left[1],right[0]-left[0])
  const s=site(g.k,[...g.p(...left),g.angle+yaw],g.y(...left))
  const w=g.k.dist(left,right)
  s.post(w*.5,0,w,.283,.286,3.337,0x582d4a)
  const paint=g.k.art.illustration('Sports plaza · annual sports festival',768,334,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,w,h)
    sky.addColorStop(0,'#243964');sky.addColorStop(.52,'#753168');sky.addColorStop(1,'#bf284d')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    c.fillStyle='#e87e56'
    c.beginPath();c.moveTo(0,53);c.lineTo(217,0);c.lineTo(0,0);c.fill()
    c.fillStyle='#812758'
    c.beginPath();c.moveTo(0,289);c.bezierCurveTo(284,175,449,402,768,199);c.lineTo(w,h);c.lineTo(0,h);c.fill()
    for(let i=0;i<4;i++){
      c.lineWidth=i===0?9:3;c.strokeStyle=['#79ccda','#f8ce75','#fa805a','#efd771'][i]
      c.beginPath();c.moveTo(0,295+i*8);c.bezierCurveTo(200,153+i*8,474,450+i*7,789,177+i*13);c.stroke()
    }
    c.lineCap='round';c.lineJoin='round'
    for(const [color,p,d] of [
      ['#e4b843',[[127,99],[100,183],[52,199]],13],['#facf8b',[[105,177],[145,193],[180,241]],15],
      ['#ed8051',[[137,92],[103,161]],28],['#fff1cf',[[71,151],[93,101],[136,96],[156,136],[195,105]],11]
    ]){
      c.beginPath();for(const [x,y] of p)c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=d;c.stroke()
    }
    c.fillStyle='#ffda95';c.beginPath();c.arc(157,68,17,0,pi*2);c.fill()
    c.fillStyle='#f9f1ee';c.font='bold 29px "PingFang SC",sans-serif'
    c.fillText('香港中文大学（深圳）',241,81)
    c.font='bold 54px "PingFang SC",sans-serif';c.fillText('学生田径运动会',237,156)
    c.font='bold 19px Arial';c.fillText('CUHK-SHENZHEN   /   ATHLETICS MEET',241,196)
  })
  for(const j of signs){
    const q=(i,h)=>s.q(w*(.5+i*j*.496),j*.157,h)
    paint([q(-1,.321),q(1,.321),q(1,3.308),q(-1,3.308)])
  }
}
