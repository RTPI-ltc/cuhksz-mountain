// The two 心斋 use the same rush mats and small furnishings. The window,
// clock and hanging scrolls follow the C room in VR 273 (静思斋).
import {pi,signs} from './site.js'
import {frame,milk,metal} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pot,analogClock} from './sports-fixtures.js'
import {column} from './spatial.js'
import {splitAC} from './shared-kitchen.js'
import {squish} from './dili-common.js'
import {lounge} from './library-fixtures.js'
import {flowers} from './dili-quiet.js'
import {counterTable,tv} from './north-rooms.js'
import {bay,height as H,curtain,cassette} from './minerva-fit.js'

function mats(s,w,d){
  const {k,q}=s
  const mat=k.art.illustration('Minerva · rush weave',384,384,(c,W,H)=>{
    c.fillStyle='#343842';c.fillRect(0,0,W,H)
    for(let i=0;i<96;i++){
      let y=5+i*4
      for(let j=0;j<48;j++){
        const x=6+j*8
        c.fillStyle=['#d2b165','#d9bb74','#ddba6a','#cdad5a'][(j*123+i*7+j*i)%4]
        c.fillRect(x,y,8,4)
        c.fillStyle=(i+j)%2?'#be984f':'#f3d293'
        c.fillRect(x,y+.5,7,1)
      }
    }
    c.fillStyle='#30353f';c.fillRect(W-5,0,5,H);c.fillRect(0,H-5,W,5)
    for(let i=0;i<96;i++){
      c.fillStyle='#635c4a';c.fillRect(0,4*i,4,1);c.fillRect(W-5,4*i,4,1)
    }
  })
  const nx=3,nz=4,a=(w-.158)/nx,b=(d-1.074)/nz
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const x=.079+i*a,z=-1.016-j*b
    mat([q(x,z,.024),q(x+a,z,.024),q(x+a,z-b,.024),q(x,z-b,.024)])
  }
}

function seals(e,d){
  const ochre=0x9b3926
  for(const [j,title] of ['自在','隨心','長樂'].entries()){
    const x=d*(.677-.191*j)
    e.bar(x-.21,x+.21,1.248,2.293,j===2?0xfce4db:0xefe1d4,.018,.018)
    e.sign(x-.122,x+.142,j===1?1.318:1.731,j===1?1.836:2.238,title,'',{fg:'#362c2b',vertical:true,serif:true},.062)
    const h=j===1?1.918:1.403
    e.bar(x+.128,x+.209,h,h+.126,ochre,.021,.036)
  }
}
function rattan(f,x,z){
  const w=1.306,d=.653,h=.382,{post}=f
  post(x,z,w,d,h-.076,h,0xcf9956)
  for(const j of signs){
    const u=x+j*.61
    post(u,z,.086,d,.027,h,0xc6934d)
    for(let i=0;i<14;i++)post(u,z-.306+i*.047,.091,.024,.053,h+.004,0xe2b572)
  }
  for(let i=0;i<13;i++)post(x,z-.304+i*.048,w-.066,.022,h-.007,h+.006,i%2?0xd5a465:0xe9be77)
  flowers(f,x-.483,z-.071,h+.009,0xc14120)
  const walnut=0xd39645
  for(let i=0;i<2;i++){
    const u=x+(i-.5)*.589
    column(f,u,z+.561,.249,.025,.169,walnut,16,.261)
    for(let j=0;j<4;j++)column(f,u,z+.561,.265,.057+.023*j,.064+.023*j,0xf1c680,16)
    const c=i?0xea7336:0xf8ead0
    post(u,z+.554,.481,.454,.169,.246,c)
    squish(f,u,z+.55,.227,.496,.462,.076,c)
  }
}
export function retreat(s,glass,w,d,id='C',H=3.421){
  const {post,q,k}=s,a=w/2,door=a+.217
  const green=0xd9eab8
  const {left,right,entry}=bay(s,glass,w,d,door,id,'心斋',null,[[a-.976,a+.976,.86,2.617,3]],
    {paint:green,h:H,skirting:0x6f6962})
  const z=-d+.339
  for(const j of signs)curtain(s,a+j*1.182,z,.459,2.84,0x706964)
  splitAC(s,a,-d+.186,H-.134)
  mats(s,w,d)
  seals(left,d)
  analogClock(right,d*.546,1.911,.256)
  for(let i=0;i<32;i++){
    const P=j=>right.l.q(d*.477+.314*Math.sin(pi*j/16),.036,1.866+.314*Math.cos(pi*j/16))
    k.triangle(right.l.q(d*.477,.036,1.866),P(i),P(i+1),0xfff1d5)
  }
  right.sign(d*.477-.145,d*.477+.039,1.634,2.113,'半日閒','',{fg:'#46332a',serif:true,vertical:true},.068)
  for(const v of [-1.817,-d+1.593]){
    post(a,v,.064,1.233,H-.091,H,0xf7efea,white,0,true)
    s.diffuser(a,v,H-.107,.084,1.226,4.159,H-.235,1.1)
  }
  rattan(s,a,-d+.397*d)
  squish(s,.717,-d+1.263,.397,1.133,1.203,.823,0x8a8673,1)
  post(w-.316,-2.089,.317,.581,.036,.659,white)
  post(w-.316,-2.081,.328,.569,.652,.672,metal)
  post(w-.573,-1.548,.037,.045,.037,.387,0x966e47)
  squish(s,w-.573,-1.545,.402,.279,.281,.299,0xfff9e5)
  for(const e of [right,left]){
    for(const u of [d*.162,d*.738]){
      e.bar(u-.152,u+.164,.261,.359,white,.021,.021)
      for(const h of [-.077,0,.077])e.bar(u+h,u+h+.038,.291,.322,0x8b8682,.013,.04)
    }
  }
  const x=w-.477
  post(x,-.931,.573,1.378,.014,.819,milk)
  post(x,-.931,.598,1.421,.81,.86,0x88694e)
  flowers(s,x,-.589,.865,0xda8554)
  k.passage('Minerva · '+id+' tatami room',q(door,-1.111),q(.901,-1.879),q(.873,-d*.544))
}

function audio(s,glass){
  const W=6.579,D=5.723,{k,post,q}=s
  const {right,entry}=bay(s,glass,W,D,3.756,'C 1F','影音空间',null,[[.726,2.371],[3.958,5.324]],{floor:'officeCarpet',tintFloor:0xfff8ed})
  for(const x of [1.559,4.646])curtain(s,x,-D+.248,1.889)
  // A second closed door is visible through the art studio. Avoid
  // assigning it a room number without a clear sign in the photograph.
  post(5.449,.083,1.237,.048,.026,2.431,0xe8c78d)
  post(5.974,.142,.058,.117,.959,1.247,metal)
  for(let i=0;i<9;i++)post(3.286,-.473-.59*i,6.351,.015,H-.013,H+.011,0xbeb9a9)
  post(2.934,-D*.46,3.536,2.17,H-.069,H,0xfffbf3,white,0,true)
  for(const i of signs)s.diffuser(2.917+i*1.011,-D*.46,H-.094,1.977,1.801,4.415,H-.139,1.288)
  cassette(s,5.26,-2.318)
  const stage=[[W-.084,-4.625],[W-.084,-1.192]]
  for(let i=0;i<=12;i++){
    const t=pi*i/12
    stage.push([W-.437-1.015*Math.sin(t),-2.91+1.716*Math.cos(t)])
  }
  s.base(stage,0,.196,0xd8b287,0xefd69f)
  right.bar(1.181,4.568,1.109,2.581,ink,.084,.012)
  right.bar(1.21,4.541,1.136,2.554,0xa8a3a4,.036,.077)
  right.bar(1.221,4.354,.262,.354,ink,.172,.138)
  for(const j of signs){
    for(const x of [.464,W-.527])post(x,-D*.5+j*2.284,.372,.337,2.139,2.773,ink)
    post(W-1.724,-D*.5+.141,.062,.068,2.918,H,metal)
  }
  post(W-1.71,-D*.5+.147,.539,.384,2.827,3.012,white,milk,0,true)
  post(W-1.444,-D*.5+.147,.043,.129,2.862,2.983,ink)
  post(W-.558,-.582,.466,.691,.061,1.359,ink)
  for(let i=0;i<6;i++){
    post(W-.796,-.59,.027,.582,.211+i*.182,.309+i*.182,frame)
    post(W-.818,-.432,.027,.088,.245+i*.182,.277+i*.182,i%2?0x576bd1:0x74b9d9)
  }
  tv(s,W-.681,-D+.738,1.156,1.079,pi/2,true)
  lounge(s,.677,-2.537,2.443,pi/2,0xc9b9a6)
  pot(s,.642,-.571,.916)
  pot(s,.688,-D+.812,1.167)
  for(const j of signs)post(3.218+.527*j,-D+.544,.532,.491,.059,.458,j>0?milk:0xdf372a)
  for(const [x,z] of [[1.971,-3.684],[2.115,-2.144],[3.21,-3.062],[4.081,-4.019],[4.17,-1.993]]){
    squish(s,x,z,.31,1.098,1.079,.678,0xb5a792,1)
  }
  counterTable(s,1.839,-.513,1.788,.67,.753,white)
  for(const j of signs){
    column(s,1.566+.124*j,-.51,.037,.782,1.024,frame)
    squish(s,1.566+.124*j,-.51,1.053,.1,.101,.117,ink)
  }
  k.passage('Minerva · microphone table',q(3.756,-.227),q(3.719,-.997),q(2.106,-1.314))
  k.flush('Minerva · C1 screening and music')
}

export function quietRooms(s,glass){
  audio(room(s,10.622,0,pi),glass)
  retreat(room(s,15.682,0,pi),glass,5.06,5.723)
  s.k.flush('Minerva · the retreat in C')
}
