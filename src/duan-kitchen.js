// VR 86404081. The college room directory shows an earlier layout.
// In this panorama the bar is in front of both windows. The fridge
// is on the wall opposite them, to the left of the door when viewed
// from inside. All measurements below are relative to the camera.
import {pi,signs} from './site.js'
import {edge,metal,milk,frame} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {chair} from './hall-furniture.js'
import {analogClock} from './sports-fixtures.js'
import {glassPair} from './passage-doors.js'
import {slab,liner,finishWall,glassWall,sill,graphite,roundTable} from './north-rooms.js'
import {mint,cookLine,refrigerator,splitAC} from './shared-kitchen.js'
import {squish} from './dili-common.js'

const x0=2.159,z0=-4.963,H=2.899,Z=3.311,reveal=-2.391
const honey=0xcf863a,yellow=0xffbd0e,grey=0xc3c5ae,oak=0x986840
const doorX=-2.37,lining=.041,acGap=.081

function counterSeat(s,x,z,c,a){
  const f=room(s,x,z,a),{q,k,post}=f
  for(const t of signs)for(const j of signs){
    beam(k,q(t*.132,j*.102,.652),q(t*.189,j*.174,.016),.03,.035,0xaf7936,.034,.038)
    column(f,t*.189,j*.174,.023,.013,.034,frame,6)
  }
  for(const j of signs){
    post(0,.143*j,.334,.017,.271,.29,graphite)
    post(.158*j,0,.013,.289,.262,.277,graphite)
  }
  // Rounded one-piece shell with a curved low back.
  squish(f,0,0,.687,.456,.453,.096,c)
  for(let i=0;i<12;i++){
    const p=(n,h)=>{
      const u=n/6-1,g=u*u
      return q(u*(.218-.045*h),.168+.051*h-.125*g,.682+h*(.287-.079*g))
    }
    k.quad(p(i,0),p(i+1,0),p(i+1,1),p(i,1),c)
    beam(k,p(i,1),p(i+1,1),.019,.015,c)
  }
}
function bar(s){
  const g=room(s,.118,-1.552),{post}=g
  post(0,.015,2.437,.818,.981,1.038,honey)
  g.patch(0,.015,2.439,.821,'blondeOak',1.042,0xffdda6)
  post(0,-.298,2.39,.07,.023,.987,oak)
  for(const t of signs)post(t*1.141,.016,.066,.791,.019,.987,oak)
  for(const [x,c,a] of [[-.771,yellow,0],[-.124,yellow,-.042],[.433,grey,-.211],[.942,grey,.195]])
    counterSeat(g,x,.641,c,a)
}
function prepTable(s,x,z,a,w,d=.695){
  const f=room(s,x,z,a),{q,k,post}=f
  post(0,0,w,d,.757,.798,0xf1ba5e)
  f.patch(0,0,w-.008,d-.005,'blondeOak',.804,0xffd993)
  for(const i of signs)for(const t of signs){
    const u=(w*.5-.136)*i
    post(u,t*.248,.037,.038,.019,.762,graphite)
    beam(k,q(u,t*.248,.54),q(u-i*.16,t*.248,.764),.019,.028,frame)
  }
  return f
}
function deviceRow(s,X){
  // Folding tables carry a black dispenser, a bread maker, several
  // cookers, a compact blender and a light-coloured press at the end.
  const f=room(s,X-.402,-2.28,pi/2),{post}=f
  for(const x of [.679,2.044,3.398])prepTable(f,x,0,0,1.359)
  post(.304,-.048,.519,.503,.811,1.669,ink)
  post(.304,.217,.481,.031,1.412,1.647,0x292326)
  post(.304,.244,.487,.051,1.386,1.418,metal)
  post(.304,.226,.388,.03,.993,1.364,frame)
  for(const i of signs){
    post(.304+i*.082,.288,.049,.107,1.294,1.361,metal)
    post(.304+i*.083,.25,.066,.025,1.514,1.557,i>0?0x41608c:0xc7452a)
  }
  post(.839,.031,.468,.437,.81,1.151,0x242728)
  post(.839,.021,.417,.406,1.15,1.212,metal)
  post(.84,.242,.348,.027,.874,1.079,frame)
  for(const [u,c,r,h] of [[1.319,0xb1a078,.144,1.148],[1.782,white,.18,1.086],[2.223,metal,.173,1.054],[2.583,0x414641,.154,.98]]){
    column(f,u,0,r*.92,.809,.853,frame,12)
    column(f,u,0,r,.846,h,c,14,r*.885)
    column(f,u,0,r*.973,h,h+.044,ink,14)
    column(f,u,0,.048,h+.043,h+.093,ink,9)
    post(u,r,.113,.041,.871,.936,graphite)
    for(const t of signs)post(u+t*r,.016,.069,.117,h-.039,h+.014,frame)
  }
  column(f,2.95,-.11,.103,.805,.94,ink,12)
  column(f,2.95,-.11,.073,.938,1.243,0xc6c9bf,10,.126)
  column(f,2.95,-.11,.123,1.243,1.274,ink,10)
  post(3.387,.042,.433,.454,.811,.852,graphite)
  post(3.776,.057,.556,.479,.82,.966,white)
  post(3.776,.085,.508,.39,.973,1.112,0xb1a688)
  post(3.776,.009,.51,.308,1.112,1.26,white)
  post(3.776,.297,.516,.041,.904,.936,metal)
  for(const x of [1.194,2.92,3.929]){
    post(x,-.39,.174,.023,1.426,1.503,white)
    for(const a of signs)post(x+a*.038,-.375,.009,.01,1.451,1.472,graphite)
  }
}
function seating(s){
  for(const [x,z,twist] of [[-.974,1.189,-.394],[1.392,1.213,.215]]){
    roundTable(s,x,z,.612,.751,0xfffaea)
    for(let j=0;j<4;j++){
      const a=j*pi/2+twist
      chair(s,x+.762*Math.cos(a),z+.756*Math.sin(a),a-pi/2,j%2?milk:yellow)
    }
  }
}
function windowPair(s,glass,step,x,X,z){
  const {q,k}=s
  const e=edge(s,[x,z],[X,z])
  // Keep a full-height outer wall between dormitory bays. The deep
  // jambs meet this face and a second, inset line of mint plaster.
  for(let j=0;j<2;j++){
    const m=step*(j+.5),a=m-1.129,b=m+1.129
    const inner=(j?1.136:-1.873)-x,l=inner-.773,r=inner+.773
    const depth=reveal-z
    for(const [L,R,y,h] of [[j*step,a,-.045,3.976],[b,(j+1)*step,-.045,3.976],[a,b,-.034,.502],[a,b,2.412,3.976]]){
      e.bar(L,R,y,h,white,.152,-.018)
    }
    for(const [L,R,y,h] of [[j*step,l,-.03,H+.04],[r,(j+1)*step,-.03,H+.04],[l,r,-.02,.756],[l,r,2.367,H+.04]]){
      e.bar(L,R,y,h,mint,.118,depth-.118)
    }
    for(const [u,t] of [[a,l],[b,r]]){
      const p=(d,v,h)=>e.l.q(d,v,h)
      k.quad(p(u,.034,.506),p(t,depth,.756),p(t,depth,2.367),p(u,.034,2.412),0xbcd5a9)
      e.bar(u-.059,u+.059,.329,2.563,0x355dc2,.452,-.412)
    }
    for(const [y,h] of [[.504,.756],[2.409,2.367]])
      k.quad(e.l.q(a,.03,y),e.l.q(b,.03,y),e.l.q(r,depth,h),e.l.q(l,depth,h),h<1?milk:mint)
    sill(e,glass,a,b,.501,2.411,3)
    for(const y of [1.245,1.741,2.168])e.bar(a,b,y,y+.049,frame,.092,-.044)
    for(let i=1;i<13;i++)e.bar(a+(b-a)*i/13-.012,a+(b-a)*i/13+.012,.553,1.248,graphite,.039,.045)
    for(const y of [.416,2.448])e.bar(a-.06,b+.06,y-.085,y+.08,white,.496,-.477)
    e.bar(a-.028,b+.028,.158,.35,0x355dc2,.394,-.431)
    e.bar(a-.028,b+.028,2.492,2.647,0x355dc2,.394,-.431)
    const u=inner+x-.018
    const top=H-acGap
    splitAC(s,u,reveal+.135,top)
    const pipe=[[u+.629,top-.259],[u+1.057,top-.336],[u+1.117,top-.438],[u+1.169,top-.553]]
    for(let i=1;i<pipe.length;i++){
      const p=([v,h])=>q(v,reveal+.061,h)
      beam(k,p(pipe[i-1]),p(pipe[i]),.039,.046,0xdfdbc4)
    }
  }
}


function roof(s,x,X){
  const {post}=s,d=Z-reveal,w=X-x,z=(Z+reveal)/2
  liner(s,x,X,reveal-.072,Z,H)
  const p=(a,b)=>s.q(a,b,H-.014)
  s.k.art.skin('perforatedWhite',[p(x,Z),p(x,reveal),p(X,reveal),p(X,Z)],d,w,0xe3eed9)
  for(const u of [-2.691,-.216,2.255]){
    post(u,z,.159,d,H-.034,H-.011,0x4f5045,ink,0,true)
    for(const v of [-1.747,-.282,1.103,2.574]){
      column(s,u,v,.041,H-.047,H-.032,0xfffef6,9,.046,true)
      s.diffuser(u,v,H-.052,.062,.063,3.149,H-.159,.576)
    }
  }
  for(const [u,v] of [[.287,-.289],[.274,1.097],[.286,-1.729],[2.986,-2.286]]){
    column(s,u,v,.062,H-.074,H,white,11,.083,true)
    column(s,u,v,.049,H-.101,H-.062,u>2?graphite:0xddd7c5,11,.052,true)
  }
}

function doorway(s,glass,x,X){
  const entry=glassPair('Duan B211',96,{frame:milk,handle:[.943,1.498],bars:metal,radius:2.073})
  const a=glassWall(s,glass,[x,Z],[-1.454,Z],H,[[doorX-x,1.574,'B211  公共厨房',entry]],{height:2.319,outdoor:true,frame:milk})
  a.bar(.007,a.w,2.356,H,mint,.052,-.132)
  a.bar(.018,.689,.083,2.317,0xbac8ac,.036,-.062)
  const e=finishWall(s,[X,Z],[-1.454,Z],H,mint)
  for(let j=0;j<2;j++){
    const u=X+1.093,y=1.862+.193*j
    e.bar(u-.174,u+.174,y,y+.131,graphite,.049,.004)
    e.bar(u-.144,u+.144,y+.059,y+.075,0xc2c2aa,.019,.055)
  }
  e.bar(X-.068,X+.094,1.257,1.536,white,.041,.017)
  e.bar(X-.025,X+.047,1.391,1.469,0xb8ae9c,.02,.059)
  analogClock(e,X-1.31,1.88,.137)
  prepTable(s,.352,Z-.392,pi,1.454)
  refrigerator(s,2.759,Z-.403,pi)
  s.post(1.759,2.949,.511,.581,.016,.406,0x559a9a)
  s.post(1.759,2.949,.561,.619,.409,.477,milk)
  s.post(1.759,2.886,.308,.178,.479,.487,0xb5b890)
}
function deepHall(s,x,X){
  // Depth of the intervening landing is inferred. Preserve the
  // continuous walk to the second flight and the outside doorway.
  const v=.167-z0
  const f=finishWall(s,[X,Z],[X,v],H,milk)
  finishWall(s,[x,v],[x,Z],H,milk)
  liner(s,x,X,Z,v,H)
  f.bar(.263,1.102,.123,2.033,0xb3afa2,.046,.058)
  for(const u of [-2.369,.022,2.359]){
    s.post(u,4.329,.148,.639,H-.041,H,white,white,0,true)
    s.diffuser(u,4.329,H-.049,.131,.639,3.116,H-.176,.924)
  }
}
export function kitchen(g,D,glass){
  const s=room(g,x0,z0),{k,post}=s,{q}=g
  const step=D.w/13,x=-step*.5-x0,X=step*1.5-x0,z=-D.d/2-z0
  slab(s,x,X,z+.046,.167-z0,'windStone',.001,0xfff9ee)
  windowPair(s,glass,step,x,X,z)
  finishWall(s,[x,Z],[x,z+.067],H,mint)
  finishWall(s,[X,z+.087],[X,Z],H,mint)
  // The uninterrupted band above the small appliances is wall, not a bulkhead.
  post(X-lining/2,.461,lining,5.676,-.014,H,mint)
  post(X-lining,.461,.039,5.676,.004,.101,0x8f826d)
  roof(s,x,X)
  doorway(s,glass,x,X)
  deepHall(s,x,X)
  cookLine(s,[x+.048,3.12],[x+.048,-1.925],2.595,true,.904)
  const wood=edge(s,[x+.048,3.12],[x+.048,-1.925])
  wood.panel(3.776,4.994,2.554,H,'acousticOak',.301,0xe6c3a7)
  wood.bar(3.768,5,2.55,H,oak,.276,.019)
  // Return of the white partition, just inside the kitchen door.
  post(-2.736,2.628,.055,.049,.021,2.183,milk)
  post(-3.282,2.628,1.151,.049,2.162,2.216,milk)
  const p=s.q
  glass.push([p(-3.281,2.628,.071),p(-2.737,2.628,.071),p(-2.737,2.628,2.171),p(-3.281,2.628,2.171)])
  post(-3.021,2.628,.555,.058,.011,.069,milk)
  bar(s)
  deviceRow(s,X-lining)
  seating(s)
  k.passage('Duan B211 · kitchen to window',q(-.211,1.268),q(-.211,Z+z0),p(-2.349,2.174),p(-2.669,1.636),p(-2.706,.379),p(-2.156,-.271),p(-1.722,-1.407),p(-1.572,-1.995))
  k.passage('Duan B211 · under the two split units',p(-2.156,-.271),p(-1.116,-.213),p(0,-.078),p(1.684,-.22),p(2.058,-.513),p(2.214,-1.496))
}
