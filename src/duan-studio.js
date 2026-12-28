// C103. The windows and seating appear in both the campus panorama
// labelled 多媒体室 and the college group photo labelled 活动室.
import {pi,signs} from './site.js'
import {room,ink,white} from './community-rooms.js'
import {frame,metal} from './envelope.js'
import {column,beam,downlight} from './spatial.js'
import {tv,roundTable,counterTable} from './north-rooms.js'
import {cassette} from './minerva-fit.js'
import {leather,plant} from './duan-furniture.js'
import {shell} from './duan-acoustics.js'
import {flowers} from './dili-quiet.js'
import {squish} from './dili-common.js'

const x0=8.788,z0=-4.315,H=3.884,door=6.571
const wood=0x9e6638,canvas=0xf6ead1,pipe=0x302720
function bench(s,x,z,a){
  const {q,k,post}=room(s,x,z,a)
  for(const i of signs){
    const p=(v,y)=>q(.243*i,v,y)
    beam(k,p(-.298,.022),p(.242,.598),.022,.038,wood)
    beam(k,p(.288,.022),p(-.263,.418),.022,.039,0xbc8b51)
    beam(k,p(-.179,.501),p(.273,.533),.061,.036,0x9c743e)
    beam(k,p(.097,.316),p(.307,.819),.029,.038,wood)
    for(const v of [-.291,.291])post(.243*i,v,.045,.039,.017,.054,pipe)
    if(i===1)for(const v of [-.18,.214])beam(k,q(-.253,v,.38),q(.25,v,.38),.023,.024,wood)
  }
  k.quad(q(-.232,-.181,.408),q(.232,-.181,.408),q(.232,.19,.38),q(-.232,.19,.38),canvas)
  k.quad(q(-.25,.179,.483),q(.25,.179,.483),q(.25,.316,.804),q(-.25,.316,.804),canvas)
  for(const y of [.531,.594,.654,.717,.774]){
    const v=.174+(y-.484)*.427
    beam(k,q(-.233,v-.004,y),q(.233,v-.004,y),.008,.012,0xe1cfaa)
  }
  post(-.148,.293,.098,.019,.73,.766,0x947854)
}
function cloth(s,x,z,w,d,h){
  const {k,q}=s
  const paint=k.art.illustration('Duan · blue diamond cotton',320,320,(c,W,H)=>{
    c.fillStyle='#c4d3d7';c.fillRect(0,0,W,H)
    for(let j=0;j<12;j++)for(let i=0;i<12;i++){
      c.save();c.translate(W*i/12,H*j/12);c.rotate(pi/4)
      c.strokeStyle='#598293';c.lineWidth=2.7;c.strokeRect(-7,-7,14,14)
      c.fillStyle='#6d93a0';c.fillRect(-3,-3,6,6)
      c.restore()
    }
  })
  const p=(u,v,y=h)=>q(x+u,z+v,y)
  const a=w/2,b=d/2
  paint([p(-a,b),p(a,b),p(a,-b),p(-a,-b)],0xffffff,[[0,0],[w,0],[w,d],[0,d]])
  for(let j=0;j<4;j++){
    const r=j%2?b:a,s=j%2?a:b,n=Math.ceil(r*13)
    const corner=(i,t)=>{
      const u=r*(2*i/n-1),v=s+t*(.036+(i%2)*.017)
      return p(...k.point(0,0,u,v,j*pi/2),h-t*((j%2?.079:.199)+.024*Math.cos(i*1.7)))
    }
    for(let i=0;i<n;i++){
      paint([corner(i,1),corner(i+1,1),corner(i+1,0),corner(i,0)],i%2?0xdde3df:0xf6f2ec,
        [[i/n,0],[(i+1)/n,0],[(i+1)/n,.275],[i/n,.275]])
      if(!(j%2)){
        const [x0,y0,z0]=corner(i,1)
        for(let l=0;l<4;l++)beam(k,[x0+.018*l,y0,z0],[x0+.015*l,y0-.037,z0],.008,.008,canvas)
      }
    }
  }
}
function picnic(s,x,z){
  const {q,k,post}=s
  post(x,z,.567,1.231,.54,.587,0x775538)
  for(const i of signs){
    for(const j of signs){
      const v=z+.397*i
      beam(k,q(x+j*.246,v,.028),q(x-j*.211,v,.546),.028,.023,frame)
      bench(s,x+j*.66,z+i*.332,-j*pi*.5+.051*i)
    }
  }
  cloth(s,x,z,.596,1.243,.597)
}
function arm(s,x,z,a){
  const {q,k,post}=room(s,x,z,a)
  for(const t of signs){
    for(const j of signs)beam(k,q(.197*t,.194*j,.431),q(.239*t,.246*j,.016),.039,.031,pipe)
    beam(k,q(.196*t,.194,.425),q(.239*t,.193,.756),.039,.033,pipe)
    beam(k,q(.196*t,-.196,.411),q(.239*t,-.157,.682),.038,.033,pipe)
    post(.186*t,0,.048,.449,.396,.432,pipe)
    beam(k,q(.239*t,.193,.756),q(.239*t,-.157,.682),.048,.029,pipe)
  }
  for(let i=0;i<6;i++)post(-.181+i*.073,0,.065,.384,.43,.452,wood)
  for(let n=0;n<9;n++){
    const p=j=>q(.236*Math.cos(pi*j/9),.19+.085*Math.sin(pi*j/9),.76)
    beam(k,p(n),p(n+1),.04,.068,pipe)
  }
  post(0,.278,.138,.025,.449,.761,pipe)
}
function cafe(s,x,z){
  roundTable(s,x,z,.396,.724,wood)
  flowers(s,x,z,.731,0xeee4bf)
  for(let i=0;i<4;i++){
    const a=i*pi*.5+.055
    arm(s,x+.607*Math.cos(a),z+.624*Math.sin(a),a-pi/2)
  }
}
function fern(s){
  const {post,k,q}=room(s,.294,-1.557)
  column(s,.294,-1.557,.115,.017,.299,0xfaf0d5,14,.144)
  column(s,.294,-1.557,.122,.302,.323,0x784f30,14)
  for(let j=0;j<15;j++){
    const a=j*2.397,h=1.612-j*.063,d=.231+j*.011
    const p=(t,v,y)=>q(t*d*Math.cos(a)+v*Math.sin(a),t*d*Math.sin(a)-v*Math.cos(a),y)
    beam(k,p(.031,0,.292),p(.618,0,h),.014,.011,0x527036)
    // Broad split leaves with a low rib and a drooping tip.
    const shade=[0x407037,0x224c25,0x487d3c,0x346730,0x548229][j%5]
    const leaf=(t,x)=>{
      const len=.93+t*.181
      const w=.214*Math.sin(pi*t)**.63*(1-t*.45)
      return p(.587+t*len,w*x,h+.133*Math.sin(pi*t)-t*t*.097-.057*Math.abs(x))
    }
    for(let v=0;v<8;v++){
      const a=v/8,b=a+.125
      beam(k,leaf(a,0),leaf(b,0),.009,.007,0x879b51)
      for(const i of signs){
        const c=i<0?shade:shade+0x091306
        const o=leaf(a,i),tip=leaf(b,i)
        const split=v>=2&&v<=6
        const M=leaf(a+.0625,i*(split?.814:1))
        k.quad(leaf(a,0),o,M,leaf(a+.053,0),c)
        k.quad(leaf(a+.053,0),M,tip,leaf(b,0),c)
      }
    }
    post(.024*Math.cos(a),.039*Math.sin(a),.019,.019,.286,.61,0x537030)
  }
}

function art(e,x,y,w,h,j){
  const {k,q}=e.l
  const paint=k.art.illustration('C103 · hanging print '+j,224,184,(c,W,H)=>{
    c.fillStyle=['#e8d59c','#eece8d','#e4dcb4','#f3d798'][j%4];c.fillRect(0,0,W,H)
    for(let n=0;n<20;n++){
      const theta=j+2.421*n
      c.fillStyle=n%4?'#707047':'#795f39'
      c.beginPath();c.ellipse(112+(40+n*1.907)*Math.cos(theta),78+(21+n*1.663)*Math.sin(theta),21,5,theta,0,2*pi);c.fill()
      c.strokeStyle='#75563c';c.lineWidth=1.426
      c.beginPath();c.moveTo(122,154);c.lineTo(112+54*Math.cos(theta),78+41*Math.sin(theta));c.stroke()
    }
    c.fillStyle='#a7462e';c.fillRect(175,138,12,11)
  })
  e.bar(x-w/2,x+w/2,y-h/2,y+h/2,j===6?0xd4bc89:0x523520,.031,.084)
  const p=(i,a)=>q(x+i*(w/2-.046),.121,y+a*(h/2-.04))
  paint([p(-1,-1),p(1,-1),p(1,1),p(-1,1)])
}
function sofaSide(s,L){
  for(let j=0;j<3;j++)art(L,1.646+j*1.451,2.108,j===1?1.544:.573,j===1?.476:.562,j+5)
  for(const j of signs){
    const z=.034+j*.863
    leather(s,-3.053,z,-pi/2,2,0x36454b,0x61716e,.706)
    for(const t of signs)squish(s,-3.215,z+.358*t,.711,.312,.691,.391,0x4c5b58)
  }
  counterTable(s,-3.143,2.105,.581,.661,.682,0xb98c43)
  s.post(-3.087,2.106,.393,.466,.685,.993,0x514939)
  s.post(-2.88,2.05,.036,.321,.724,.95,0x1b2226)
  s.post(-2.877,2.275,.044,.079,.738,.944,white)
  s.post(-3.198,-2.623,.721,1.251,.022,1.913,0x323832)
  for(const z of [-2.28,-2.896]){
    s.post(-2.823,z,.048,.561,.067,1.86,0x1f2d38)
    s.post(-2.79,z,.041,.077,.671,.992,metal)
    for(let i=0;i<4;i++)s.post(-2.792,z,.019,.526,.198+i*.374,.231+i*.374,0x475453)
  }
  plant(s,-2.506,-2.147,.013,1.257,0xe8e0bb)
}
function tvSide(s){
  const {post,k,q}=s
  tv(s,2.947,-.866,1.451,1.517,pi/2,true)
  for(const t of signs){
    const v=t>0?1.341:-2.392
    const d=t>0?1.076:1.381
    counterTable(s,2.956,v,.651,d-.055,.73,0x9a8255)
    cloth(s,2.956,v,.71,d,.738)
    post(3.034,v,.554,d-.124,.031,.551,0x494b3f)
    for(let j=0;j<6;j++)post(2.741,v,.032,d-.211,.106+.064*j,.126+.064*j,0x333939)
  }
  for(let j=0;j<3;j++){
    const f=room(s,3.031,1.014+.328*j,pi/2)
    f.post(0,0,.291,.044,.761,1.022,j%2?0x673b2b:0x70532d)
    f.post(0,.026,.253,.014,.779,1.003,0xe4d4b6)
    f.post(0,.038,.176,.013,.81,.979,j%2?0x967949:0x72868a)
  }
  roundTable(s,2.946,.297,.292,.715,0xae935d)
  column(s,2.946,.297,.285,.118,.729,0xe6cf99,16,.24)
  flowers(s,2.946,.297,.737,0xc1a65a)
  for(let i=0;i<4;i++){
    const h=.194+i*.257
    post(2.806,2.732,.569,.568,h-.151,h+.074,0xcaad75)
    for(let j=0;j<6;j++)post(2.511,2.519+.081*j,.022,.042,h-.116,h+.024,0x68542d)
  }
  for(let i=0;i<3;i++){
    const z=-2.741+.38*i
    for(const j of signs)beam(k,q(2.768,z+j*.153,.77),q(3.114,z+j*.153,1.495),.043,.022,0xd0b172)
    for(let j=0;j<4;j++)post(2.776+j*.108,z,.046,.313,.783+.217*j,.824+.217*j,0xdbba79)
  }
  plant(s,3.091,-2.857,1.32,.417)
}
function ceiling(s){
  const {post}=s
  s.patch(-.109,-.133,7.117,6.612,'perforatedWhite',H-.018)
  for(const u of [-1.966,1.9]){
    post(u,-.448,2.494,3.467,H-.096,H-.021,0xdcd9c6,white,0,true)
    post(u,-.448,2.455,3.415,H-.102,H-.088,0xffefcb,white,0,true)
    s.diffuser(u,-.448,H-.109,2.419,3.4,5.538,H-.337,.963)
    for(const v of [-2.882,2.407])for(const i of signs)downlight(s,u+i*.513,v,H-.027,.038,2.679,H-.147,.303)
  }
  cassette(s,-.047,-.273,H-.021)
  for(let j=0;j<6;j++)post(.419+j*.046,.978,.024,.586,H-.058,H-.031,0x443e34)
  for(const u of [-3.259,3.199]){
    column(s,u,-3.108,.083,H-.147,H,white,12)
    column(s,u,-3.108,.054,H-.19,H-.136,ink,10)
  }
}
export function loungeRoom(g,panes){
  const {front,L}=shell(g,panes,5.112,12.357,'C103','活动室',door,[[.913,2.709,3.827,2.516],[4.636,6.441,3.827,2.516]],H,.101,'perforatedWhite')
  const s=room(g,x0,z0),{post,k,q}=s
  for(let i=0;i<4;i++)art(front,1.609+.603*i,1.924,.481,.721,i)
  for(const x of [-3.363,3.346]){
    post(x,2.672,.437,.816,.023,H,0xe7e2d9)
    post(x,-3.001,.47,.811,.019,H,0xe5e2d9)
  }
  picnic(s,-1.064,-2.168)
  picnic(s,1.547,-2.203)
  fern(s)
  cafe(s,-.204,1.994)
  cafe(s,1.945,1.83)
  sofaSide(s,L)
  tvSide(s)
  ceiling(s)
  k.passage('Duan C103 · lounge',g.q(door,-2.427,.014),q(-1.794,1.208,.014),q(-1.215,.281,.014),q(0,0,.014))
  k.passage('Duan C103 · display',q(0,0,.014),q(1.604,-.124,.014),q(2.021,-.76,.014))
}
