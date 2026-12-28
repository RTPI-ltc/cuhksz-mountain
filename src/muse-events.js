// B219, panorama 228. The reflection in the end wall is the same room,
// not a second classroom. Two sets of glazed doors open onto the terrace.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {glassPair} from './passage-doors.js'
import {beam} from './spatial.js'
import {mirror} from './training.js'
import {shellChair} from './muse-workshops.js'
import {partition,snow,ivory,ink,floor,windows,sensor,vent} from './muse-common.js'

const trim=0x393a42,panel=0xc69664,bamboo=0xd9b779,almond=0xfffcf4
export function door(s,name,x,z,width,H,h=2.613){
  const e=edge(s,[x-width/2,z],[x+width/2,z])
  for(const d of [0,width])e.bar(d-.046,d+.046,-.021,h,trim,.162,-.081)
  if(h<H)e.bar(-.016,width+.016,h-.027,H+.016,trim,.184,-.09)
  glassPair(name,90,{frame:trim,warning:true})(e.l,width/2,width,h)
  s.k.threshold(s.q(x,z,.017),s.angle,width-.111)
  s.patch(x,z,width-.068,.147,'granite',.02,0x696966)
}
// Moulded seat with a narrowed waist, twin finger holes and a
// continuous cantilevered tube, as seen in 228r and in the mirror.
export function rimChair(s,x,z,a){
  const {k,q}=room(s,x,z,a)
  for(const side of signs){
    const u=.198*side
    const path=[[-.199,.021],[.193,.021],[.231,.051],[.23,.102],[.154,.353],[.119,.389],[-.153,.402]]
    for(let n=1;n<path.length;n++)
      beam(k,q(u,...path[n-1]),q(u,...path[n]),.026,.026,0x707275)
    beam(k,q(u,-.231,.025),q(u,-.179,.025),.036,.033,ink)
  }
  const strip=[[-.226,.458,.137],[-.191,.435,.226],[-.146,.422,.243],[.062,.401,.19],
    [.164,.439,.118],[.207,.495,.098],[.227,.547,.107],[.251,.609,.183],
    [.27,.654,.214],[.282,.743,.201],[.284,.769,.19],[.287,.794,.176],[.29,.81,.142],[.293,.816,.041]]
  const v=(j,u,b=0)=>{
    const [z,h,w]=strip[j]
    return q(u*w,z-.029*u*u+b*.018,h+.023*u*u*(j<5?1:0)-Math.abs(u)*.007-.014*b)
  }
  for(let j=1;j<strip.length;j++){
    for(const [l,r] of (j===11?[[-1,-.314],[-.089,.089],[.314,1]]:[[-1,0],[0,1]])){
      k.quad(v(j-1,l),v(j,l),v(j,r),v(j-1,r),almond)
      k.quad(v(j-1,l,1),v(j-1,r,1),v(j,r,1),v(j,l,1),almond)
    }
    for(const u of signs)k.quad(v(j-1,u),v(j,u),v(j,u,1),v(j-1,u,1),almond)
  }
}
function folding(s,x,z){
  const t=room(s,x,z),{q,post,k}=t
  post(0,0,2.049,1.538,.701,.759,0xc3a476,0xe6cc9a,0,true)
  post(0,0,.005,1.538,.759,.761,0xcab380)
  for(const i of signs)for(const j of signs){
    const u=i*.82,v=j*.608
    post(u,v,.038,.043,.059,.71,metal)
    post(u,.032*j,.038,1.253,.045,.076,metal)
    beam(k,q(u,v,.409),q(u-i*.329,v,.687),.022,.024,metal)
    post(u,v,.061,.086,.022,.049,ink)
  }
}
function equipment(s,x,z){
  const f=room(s,x,z,pi),{post,q,k}=f
  post(0,0,.049,.06,2.467,2.933,metal)
  post(0,0,.633,.445,2.321,2.471,0x9b9a98,ivory,0,true)
  for(const j of signs)beam(k,q(.133*j,.202,2.437),q(.431*j,.202,2.611),.019,.028,metal)
  post(.174,.219,.156,.088,2.346,2.434,ink)
  post(.174,.268,.107,.024,2.365,2.419,0x738a9c)
  for(let j=0;j<9;j++)post(-.289+.034*j,.225,.016,.021,2.349,2.449,trim)
}
function whiteboard(s,x,z){
  const a=room(s,x,z,.044),{post}=a
  for(const i of signs){
    const x=i*.861
    post(x,0,.062,.669,.069,.108,metal)
    post(x,0,.038,.049,.073,1.986,metal)
    for(const j of signs)post(x,.284*j,.044,.074,.022,.084,ink)
  }
  post(0,0,1.859,.106,.658,1.941,0x9c9ea2)
  post(0,0,1.798,.114,.691,1.908,snow)
  post(0,.084,.693,.113,.647,.682,metal)
  post(-.198,.116,.137,.033,.683,.711,ink)
}
function slats(s,L,R,F,B,H){
  const {post}=s,mid=(L+R)/2,d=B-F,w=R-L
  post(mid,(F+B)/2,w,d,H+.11,H+.212,0x29272a,ink,0,true)
  for(const i of signs)post(i<0?L+.139:R-.139,(B+F)/2,.279,d,H-.309,H+.142,panel,panel,0,true)
  for(const z of [F+.171,B-.146])post(mid,z,w,.326,H-.373,H+.119,bamboo,panel,0,true)
  for(let j=0;j<30;j++){
    const z=F+.516+j*.464
    post(mid,z,w-.349,.207,H-.099,H+.142,panel,bamboo,0,true)
    if(j%4===0||j===29){
      post(mid,z,w-.64,.162,H-.112,H-.089,ivory,ivory,0,true)
      for(const i of signs)s.diffuser(mid+i*(w-.66)/4,z,H-.116,w*.5-.332,.154,3.453,2.428,.537)
    }else if(j%6===0)vent(s,-1.05,z,H-.108,.173)
  }
  for(const u of [-.274,-3.772])for(const z of [-4.829,2.116])vent(s,u,z,H-.108,.753)
  sensor(s,-2.198,3.779,H-.111)
}
export function gathering(s,{id,L,R,F,B,m,w,H}){
  const {k,post,q}=s
  floor(s,L,R,F,B,0xffedbc,'retreatOak',H+.202)
  slats(s,L,R,F,B,H)
  const head=partition(s,L,F,R,F,panel,H)
  head.panel(.012,R-L-.012,.091,H,'acousticOak',.083,0xf6d9a1)
  head.bar(2.187,5.702,2.344,2.471,0x957e61,.196,.115)
  head.bar(2.316,5.61,.796,2.358,0xe1ded2,.035,.162)
  head.bar(2.219,5.712,.751,.799,0x958a79,.081,.158)
  for(const i of [.476,1.692,6.163])head.bar(i,i+.092,.013,2.517,0x987145,.149,.089)
  post(-1.827,F+.355,6.793,.516,.016,.494,0xa37f55,0xe2c088)
  post(-4.263,-6.352,1.349,.684,.023,.985,0xb76c38)
  post(-4.261,-6.353,1.374,.692,.973,1.034,0xc88853)
  post(-4.198,-6.374,.389,.333,1.035,1.066,ink)
  whiteboard(s,.338,-5.965)
  equipment(s,-1.908,-4.283)
  const rear=partition(s,R,B,L,B,panel,H)
  rear.panel(.009,R-L-.009,.026,H,'acousticOak',.084)
  mirror(rear,.857,R-L-1.273,2.522)
  for(const j of [0,1,2])rear.bar(.251+.153*j,.333+.153*j,1.378,1.456,ivory,.021,.09)
  rear.bar(.334,.57,1.766,2.073,0x51575a,.054,.11)
  const h=H-.318,o={sill:.085,head:h,H,rail:.934,top:0}
  windows(s,id+' north',R,F,R,B,[1.407,2.133,3.849,5.416,6.21,7.082,8.617,9.369,10.197,11.73,12.524,13.292],[],o)
  const n=-4.101,v=1.882,t=room(s,0,0,pi/2)
  const panes=[[F,n-v/2,[.618,1.954]],[n+v/2,m-w/2,[.858,2.437,3.919,5.327]],[m+w/2,B,[.503]]]
  for(const [x,X,cuts] of panes)windows(s,id+' deck',L,X,L,x,cuts,[],o)
  door(t,'Muse B219 veranda',m,-L,w,H,h)
  door(t,'Muse B219 stage',n,-L,v,H,h)
  for(const z of [F+.293,B-.384])for(const u of [L+.155,R-.155]){
    const e=edge(s,[u-.214,z],[u+.214,z])
    e.bar(0,.428,2.261,2.391,0x246545,.15,-.069)
    if(z<0)e.sign(.031,.4,2.279,2.37,'安全出口','',{fg:'#fdfde4'},.084)
  }
  for(let j=0;j<3;j++)folding(s,-1.94,-4.082+j*1.544)
  for(const i of signs)for(let j=0;j<7;j++)shellChair(s,-1.94+i*1.236,-4.546+j*.68,i>0?-pi/2:pi/2,almond)
  for(const i of signs)shellChair(s,-1.941+i*.492,-5.118,pi,almond)
  for(let j=0;j<15;j++)rimChair(s,R-.433,-4.681+j*.679,-pi/2)
  for(let j=0;j<6;j++)rimChair(s,L+.464,-2.376+j*.626,pi/2)
  k.passage('Muse · B219 glass to whiteboard',q(L-1.351,m,.017),q(L,m,.021),q(L+.942,m,.016),
    q(-1.617,2.574,.017),q(.351,1.088,.017),q(0,0,.017),q(.022,-4.422,.017))
  k.passage('Muse · B219 second door',q(L-1.348,n,.017),q(L,n,.021),q(L+.908,n,.017),
    q(-4.292,-3.628,.016),q(-4.213,1.713,.017),q(-2.363,2.737,.017),q(-1.617,2.574,.017))
}
