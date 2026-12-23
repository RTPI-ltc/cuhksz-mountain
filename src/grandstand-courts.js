// Top floor. Compare station 84 with the more recent photos in the
// university sports guide which include the coloured numbered wall pads.
import {site,pi,signs} from './site.js'
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {chair,roundDining} from './hall-furniture.js'
import {column,beam} from './spatial.js'
import {ink,cream,entry,wall,analogClock,pot} from './sports-fixtures.js'
import {lockers} from './grandstand-foyer.js'

const teal=0x255354,steel=0x446162,blue=0x2363bc,duct=0xb9c1bb,lemon=0xf8d454
const z=-8.28,Z=11.584,middle=(z+Z)*.5

function court(s,x,v,number){
  const {q,k,post,patch}=s
  function line(u,w,d,l){patch(x+u,v+w,d,l,0xfcfcf2,.072)}
  for(const j of signs){
    for(const r of [3.03,2.57])line(j*r,0,.04,13.4)
    for(const r of [1.999,5.922,6.68])line(0,j*r,6.1,.04)
    line(0,j*4.346,.04,4.681)
    const b=x+j*3.094
    post(b+j*.252,v,.641,.279,.069,.167,blue)
    for(const t of signs)post(b+j*.414,v+.102*t,.118,.042,.048,.137,ink)
    column(s,b,v,.032,.119,1.597,blue,8)
    for(const y of [.713,1.349])column(s,b,v,.034,y,y+.039,milk,7)
    const label=edge(s,[b-.145,v+.031],[b+.146,v+.031])
    label.sign(0,.29,1.359,1.566,String(number).padStart(2,'0'),'',{bg:'#255799'},.024)
  }
  // Subtly sagging net with a white selvedge. The two sides meet at the
  // same centre height, leaving the polished floor visible through it.
  const pt=(u,h)=>q(x+u,v,h-.026*(1-(u/3.09)**2))
  for(let j=0;j<=83;j++){
    const u=-3.089+j*6.178/83
    k.quad(pt(u,.851),pt(u+.008,.851),pt(u+.008,1.582),pt(u,1.582),frame)
  }
  for(let j=0;j<=13;j++){
    const h=.85+j*.0549,t=j===13?.051:.007
    for(let i=0;i<4;i++){
      const u=-3.091+i*1.5455,U=u+1.5455
      k.quad(pt(u,h),pt(U,h),pt(U,h+t),pt(u,h+t),j===13?milk:frame)
    }
  }
}
function ceiling(s,x,X,width,rows){
  const {k,q,post}=s
  const w=X-x,h=6.623,M=(x+X)*.5
  post(M,middle,w+.47,Z-z+.251,h,h+.123,teal,concrete,0,true)
  for(let i=0;i<=rows;i++){
    const u=x+i*width
    post(u,middle,.207,Z-z,5.957,h+.01,steel,steel,0,true)
    post(u,middle,.348,Z-z,5.871,6.013,teal,teal,0,true)
    if(i>0&&i<rows){
      if(i%2===0||rows===2){
        post(u,middle,.734,.918,.017,6.21,steel)
        for(let j=0;j<3;j++)post(u,middle,.812,.981,.077+j*.957,1.006+j*.957,0x737069)
      }
    }
    if(i===rows)continue
    for(let j=1;j<6;j++)post(u+j*width/6,middle,.073,Z-z,6.48,h+.027,0x476767,steel,0,true)
    for(const v of [z+2.113,middle-2.203,middle+2.187,Z-2.211]){
      for(const c of [-1,1]){
        const a=u+width*(.5+.337*c)
        column(s,a,v,.024,5.741,6.613,metal,6)
        column(s,a,v,.25,5.555,5.764,frame,10,.113)
        post(a,v,.35,.346,5.477,5.582,metal,milk,0,true)
        s.diffuser(a,v,5.469,.339,.339,5.681,5.438,1.361)
      }
    }
  }
  for(let j=0;j<12;j++){
    const v=z+(j+.5)*(Z-z)/12
    post(M,v,w,.061,6.432,6.646,steel,steel,0,true)
  }
  for(const v of [z+.635,middle,Z-.635]){
    const c=v===middle
    post(M,v,w-.12,c?.993:.495,5.024,5.538,duct,duct,0,true)
    for(let u=x+1;u<X;u+=1.526)post(u,v,.057,c?1.004:.514,4.994,5.569,0x83929b,metal,0,true)
    post(M,v-.861,w,.061,5.974,6.042,0xa93431,0xa93431,0,true)
  }
}
function benches(s,x,v,n,a){
  for(let i=0;i<n;i++)chair(s,x+i*.473,v,a,i%3?0x3b424e:0x556375)
  s.post(x+(n-1)*.2365,v,n*.463,.064,.336,.406,frame)
}


function walls(s,x,X,n,start,practice){
  const {post}=s,dy=X-x
  const back=edge(s,[x,z],[X,z]),face=edge(s,[X,Z],[x,Z])
  const short=edge(s,[x,Z],[x,z]),right=edge(s,[X,z],[X,Z])
  wall(s,[x,z],[X,z],.273,0,6.705,teal)
  wall(s,[x,Z],[X,Z],.267,0,6.705,teal)
  wall(s,[X,z],[X,Z],.283,0,6.69,teal)
  for(const f of [back,face,right]){
    const c=practice?0xc7d6dc:lemon
    f.bar(0,f.w,.024,2.792,c,.102,.132)
    f.bar(0,f.w,.034,.143,frame,.091,.198)
    f.bar(0,f.w,2.793,2.964,metal,.199,.087)
    f.bar(0,f.w,2.975,3.066,0xb94b2a,.055,.189)
    for(let i=0;i<f.w-1;i+=9.191){
      if(f===right&&i>5.06&&i<15.21)continue
      f.bar(i+.027,i+.492,2.79,5.046,duct,.557,.127)
      f.panel(i+.033,i+.48,2.862,3.694,'louver',.691,0x8b9d99)
      f.bar(i+.511,i+.582,.046,2.978,0xad3b2d,.071,.242)
      f.bar(i+.583,i+.962,1.051,1.343,0x747473,.09,.239)
      f.bar(i+.626,i+.757,1.129,1.252,frame,.042,.339)
    }
  }
  for(const f of [back,face]){
    const w=dy/n
    for(let j=0;j<n;j++){
      const a=(j+.5)*w
      const num=start+(f===back?j:n-j-1)
      // Individual lane numbers read in the same direction from both ends.
      f.sign(a-1.741,a+1.742,.843,2.527,String(num),'',{bg:practice?'#bfd0d6':'#efd056',fg:'#fffdf4'},.252)
      f.bar(a-.214,a+.199,2.599,2.934,ink,.262,.165)
      if(j>0&&!practice&&j%3===0){
        for(let i=0;i<24;i++)f.bar(w*j-1.713+i*.143,w*j-1.53+i*.143,.097,5.004,
          i%2?0x2e5158:0x3a4e53,.117,.652+Math.sin(i*2.66)*.125)
      }
    }
  }
  const label=practice?'体育运动室':'羽毛球馆'
  entry(s,[x,Z],[x,z],16.641,2.213,6.692,label,-1,teal,2.491)
  short.bar(.137,15.443,.027,2.866,practice?milk:lemon,.102,.132)
  short.bar(17.836,19.866,.027,2.866,practice?milk:lemon,.102,.132)
  short.bar(15.463,17.82,2.517,2.744,0x318765,.069,.119)
  right.sign(5.32,14.537,3.692,4.524,practice?'Sports Room':'Badminton Gym','',
    {fg:'#f9f9f9',bg:'#275253'},.181)
  for(let j=0;j<n;j++)benches(s,x+j*dy/n+1.191,Z-.803,5,.046)
  post(x+.86,-.536,1.179,4.042,.081,.985,ink)
  post(x+.86,-.536,1.206,4.115,.941,1.028,0xb1ac9e,milk)
  post(x+.71,-2.03,.161,.617,1.021,1.449,frame)
  analogClock(short,10.112,2.456,.272)
  const path=practice?'Combined Sports Hall · practice courts':'Combined Sports Hall · badminton hall'
  s.k.passage(path,s.q(x-1.823,Z-16.641),s.q(x+2.318,Z-16.641),s.q(x+2.311,-.927))
}
function hall(s,x,X,n,first){
  const small=n===2
  const a=(X+x)/2,w=X-x
  s.patch(a,middle,w,Z-z,'teal',.041,0x8ff6d5)
  walls(s,x,X,n,first,small)
  ceiling(s,x,X,w/n,n)
  for(let i=0;i<n;i++)court(s,x+w*(i+.5)/n,middle,i+first)
  s.k.flush(small?'Combined Sports Hall · practice courts':'Combined Sports Hall · six badminton courts')
}
function lobby(s,panes){
  const {k,post,q}=s
  // Match the footprint of the upper slab, including the stair slot.
  // Coincident UVs make the granular tile grid continue around its returns.
  for(const [a,b,v,V] of [[-17.102,4.372,-14.529,-11.943],[-17.102,114.666,-11.943,-8.397],
    [-17.102,-13.723,-8.397,6.67],[-13.723,-10.408,-8.397,-3.746],[-10.408,11.189,-8.397,6.67],
    [-17.102,11.189,6.67,11.77],[66.481,74.275,-8.399,11.77],[96.111,113.209,-8.394,11.772],
    [-17.102,113.219,11.77,16.756]]){
    s.patch((a+b)*.5,(v+V)*.5,b-a,V-v,'granite',.027,0xf5efe5)
  }
  for(const x of [-7.932,-4.478,1.787,6.229]){
    roundDining(s,x,8.77,0x436574,-.019)
    if(x!==1.787)pot(s,x,11.106)
  }
  for(const x of [4.988,69.344]){
    post(x,-.393,1.448,6.083,.029,6.181,0x9a927e)
    post(x,-.39,1.489,6.112,.011,.144,frame)
    post(x,-.39,1.53,6.174,3.761,4.08,metal)
    // Match the orange-brown split panels on the exposed circulation core.
    for(const d of signs){
      const p=(z,h)=>q(x+.768*d,z,h)
      const A=p(-3.392,.119),B=p(2.632,.119),C=p(2.632,3.742),D=p(-3.392,3.742)
      const M=p(-.377,1.993)
      for(const [a,b,c] of [[A,B,0x975335],[B,C,0xf0993e],[C,D,0x7d3d20],[D,A,0xd97a2c]])k.triangle(a,b,M,c)
    }
    lockers(s,x,-3.816,7,pi)
  }
  for(let i=0;i<37;i++){
    const x=-16.665+i*.563
    post(x,-1.574,.072,25.609,4.337,4.539,0xcfb48e,milk,0,true)
  }
  for(const x of [-14.97,-7.845,1.486,7.933])for(const v of [-8.185,-.906,6.029]){
    s.diffuser(x,v,4.321,.477,.411,5.12,4.211,.938)
  }
  for(let i=0;i<25;i++){
    const x=7.452+i*4.23
    s.diffuser(x,-10.039,4.34,.614,.293,4.927,4.286,1.01)
  }
  post(58.164,-10.039,107.526,3.834,4.42,4.659,metal,metal,0,true)
  post(104.259,.027,15.88,22.601,4.412,4.614,metal,metal,0,true)
  post(68.803,1.549,7.859,20.01,4.524,4.731,metal,metal,0,true)
  for(const [x,w] of [[-13.78,2.711],[1.122,3.51],[8.797,3.521],[70.287,4.87]]){
    post(x,13.992,w,.872,.048,.506,0xc88c4f,0xdda761)
    post(x,14.38,w,.22,.447,1.062,wood)
  }
  const notice=edge(s,[14.959,-8.461],[11.345,-8.461])
  notice.bar(0,notice.w,.012,4.221,ink,.19,-.182)
  notice.panel(0,notice.w,.072,4.139,'ironwood',.02)
  notice.sign(.29,3.372,1.238,2.642,'3F   场 地 索 引','羽毛球馆  ·  体育运动室',{bg:'#52495a',fg:'#fcf7f3'},.077)
  k.passage('Combined Sports Hall · court reception',q(-12.066,-3.81),q(-12.061,-5.244),q(9.641,-5.08))
  k.passage('Combined Sports Hall · court corridor',q(8.064,-5.074),q(8.064,-9.955),
    q(72.129,-9.956),q(72.143,-5.048))
  k.flush('Combined Sports Hall · third floor lobby')
}
const wood=0x93765a
export function sportsCourts(g,panes){
  const s=site(g.k,[...g.p(0,0),g.angle],g.y(0,0)+10.357)
  s.k.art.area('Combined Sports Hall · upper hall',0.14)
  hall(s,11.317,66.364,6,3)
  hall(s,74.426,96.023,2,9)
  lobby(s,panes)
}
