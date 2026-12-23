// Drawing and painting, based on VR 249 and 247. The little landscapes
// on the picture rail are original studies, not copies of student work.
import {signs,pi,arc} from './site.js'
import {room,white,black,picture} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {beam,column} from './spatial.js'
import {edge,metal} from './envelope.js'
import {calligraphy} from './dili-studios.js'

const timber=0xc08b51,oak=0x916436,reed=0xd09f65,charcoal=0x3a312a
const paints=[0xe49c3c,0x549667,0x4a7797,0x785272,0xae4834]
function landscape(s,x,z,y,w,h,i){
  const {q,k}=s
  const pt=(u,v,r)=>q(x+(u-.5)*w,z+r,y+v*h)
  k.quad(pt(0,0,0),pt(1,0,0),pt(1,1,0),pt(0,1,0),i%2?0xa7cdd4:0xb4cee8)
  k.triangle(pt(0,.132,.003),pt(1,.132,.003),pt(.24+.044*i,.84,.003),0x527483)
  k.triangle(pt(0,.096,.006),pt(.561,.159,.006),pt(.114,.582,.006),0x78a36a)
  k.triangle(pt(.235,.157,.007),pt(1,.147,.007),pt(.812,.759,.007),0x3f7666)
  k.quad(pt(0,.011,.01),pt(1,.012,.01),pt(1,.179,.01),pt(0,.224,.01),i%3?0xbdcd82:0xe0bc52)
  k.quad(pt(.721,.773,.01),pt(.831,.791,.01),pt(.824,.928,.01),pt(.736,.907,.01),0xffdf79)
}
function easel(s,x,z,a,mode=0){
  const f=room(s,x,z,a),{k,post,q}=f
  for(const t of signs)beam(k,q(.342*t,.171,.018),q(.131*t,-.076,1.619),.044,.044,timber)
  beam(k,q(0,-.339,.019),q(0,-.093,1.486),.049,.056,oak)
  post(0,-.052,.057,.059,1.117,1.889,timber)
  post(0,.086,.702,.145,.636,.689,reed)
  post(0,-.031,.503,.061,1.409,1.462,reed)
  post(0,.013,.088,.078,1.489,1.55,oak)
  if(!mode)return
  post(0,.073,.631,.043,.691,1.49,mode===3?0xa4815d:0xfbf8ed)
  if(mode===2)landscape(f,0,.097,.834,.534,.521,2)
  if(mode===3){
    post(0,.112,.57,.042,.734,1.451,0xceb294)
    post(0,.149,.209,.018,1.321,1.39,white)
  }else post(-.15,.103,.224,.012,1.388,1.423,0x9baba7)
}

export function schoolDesk(s,x,z,w,d,mat=0xe9cd9d,h=.765){
  const {post,k}=s
  k.span?.(s,'desk',x,z,w,d)
  post(x,z,w,d,h-.047,h,mat,mat,0,true)
  for(const j of signs){
    const X=x+j*(w/2-.097)
    post(X,z,.064,d-.131,.053,.092,metal)
    post(X,z,.069,.083,.063,h-.029,metal)
    for(const i of signs)post(X,z+i*(d/2-.108),.081,.068,.018,.064,black)
  }
  post(x,z,w-.125,.063,h-.166,h-.042,metal)
}
export function drawing({s,w,d,k,doors,left,right}){
  const {post,q}=s
  const divider=w*2/3
  // Sliding timber partition, with an opening next to the window.
  post(divider,-d/2,.118,d-.143,2.642,3.02,white)
  post(divider,-d/2,.086,d-.123,2.589,2.651,charcoal)
  for(let j=0;j<4;j++){
    const z=-.591-.873*j
    post(divider,z,.119,.875,.034,2.614,0x483628)
    post(divider,z,.137,.855,.063,2.579,0xba8950)
    for(const i of signs)post(divider+i*.084,z+.358,.058,.056,1.067,1.163,metal)
  }
  for(let j=0;j<3;j++){
    const x=.981+1.396*j
    left.bar(x-.265,x+.265,.118,2.524,charcoal,.079,.077)
    left.panel(x-.213,x+.213,.152,.874,0x966d43,.164)
    picture(left,x,1.704,.431,1.479,'Diligentia · leaves on paper',calligraphy,.177)
  }
  schoolDesk(s,2.784,-3.534,1.162,3.214,oak,.782)
  for(const side of signs)for(let i=0;i<4;i++){
    const g=room(s,2.784+side*.834,-2.446-.664*i)
    g.base(arc(0,0,.176,.176,0,pi*2,14),.412,.476,timber,oak,true)
    g.base(arc(0,0,.174,.174,0,pi*2,13),.023,.066,oak,timber)
    for(const t of signs)for(const i of signs){
      const a=g.q(i*.136,t*.096,.218)
      beam(k,g.q(i*.094,t*.077,.048),a,.041,.044,oak)
      beam(k,a,g.q(i*.09,t*.086,.442),.041,.043,oak)
    }
  }
  for(let j=0;j<3;j++){
    const z=-2.472-j*1.027
    post(2.761,z,.071,.712,1.152,1.196,charcoal)
    for(const t of signs)post(2.761,z+.291*t,.057,.065,.784,1.172,charcoal)
    for(let i=0;i<5;i++){
      const v=z-.189+i*.089,y=.894+(i%3)*.026
      column(s,2.757,v,.009,y,1.157,j%2?timber:oak,5)
      column(s,2.757,v,.003,y-.061,y,0x302926,6,.014)
    }
    column(s,2.377,z,.095,.782,.851,0x354c6c,12,.122)
    s.base(arc(2.377,z,.108,.108,0,2*pi,13),.849,.856,white)
    if(j!==1){
      column(s,3.111,z,.096,.795,.849,0x722426,10,.142)
      column(s,3.111,z,.142,.849,1.002,0xc33521,10,.141)
      column(s,3.111,z,.141,1.002,1.052,0xa12b22,10,.09)
      for(const y of [.877,.932,.987])column(s,3.111,z,.144,y,y+.009,0x9f3221,10)
      post(3.111,z,.117,.119,1.046,1.074,charcoal)
    }
  }
  s.patch(3.027,-4.798,.382,.298,0xfff8e2,.786,0xffffff,-.157)
  for(const z of [-4.717,-4.763,-4.801])s.patch(3.034,z,.172,.014,black,.789,0xffffff,-.157)
  for(const x of [.151,1.224])post(x,-5.16,.058,.394,.018,1.246,timber)
  for(let j=0;j<4;j++){
    post(.687,-5.146,1.106,.404,.129+.352*j,.167+.352*j,timber)
    if(j<3)for(let i=0;i<4;i++)post(.301+i*.249,-5.143,.176,.214,.168+.352*j,.306+.352*j,paints[(i+j)%5])
  }
  easel(s,4.843,-2.347,pi/2,3)
  easel(s,4.721,-.846,pi/2)
  easel(s,5.693,-1.192,-pi/2,1)
  easel(s,5.881,-2.829,-1.423,2)
  for(const z of [-1.335,-2.898])chair(s,6.926,z,-pi/2,0x9fa69e)
  right.bar(.518,5.166,.14,1.938,0xbf9461,.115,.071)
  for(let j=0;j<4;j++){
    const y=.156+.439*j
    right.bar(.513,5.152,y,y+.036,reed,.333,.101)
    for(let i=0;i<7;i++){
      const x=.863+.633*i
      column(right.l,x,.277,.087,y+.035,y+.149,white,7,.126)
      column(right.l,x,.277,.126,y+.149,y+.221,white,7,.078)
    }
  }
  const front=edge(s,[w,0],[0,0])
  front.bar(3.588,4.607,.035,2.327,0xe3c761,.059,.144)
  front.bar(4.423,4.541,1.037,1.106,metal,.081,.192)
  k.passage('Diligentia B203 · brush racks and sliding wall',q(doors[0],-1.279),q(1.372,-4.383))
  k.passage('Diligentia B203 · easels',q(doors[0],-1.279),q(4.156,-1.277),q(4.156,-4.547),q(6.233,-4.547))
}


export function painting({s,k,w,d,doors,left}){
  const {q,post}=s
  const drawer=edge(s,[w,0],[0,0])
  drawer.bar(2.884,3.882,.033,2.33,0xf1d15e,.071,.141)
  drawer.bar(3.678,3.827,1.081,1.14,metal,.136,.214)
  for(let j=0;j<3;j++)drawer.bar(1.939,2.877,.981+.408*j,1.035+.408*j,reed,.31,.124)
  const cart=room(s,1.198,-.704)
  for(const t of signs)for(const i of signs){
    cart.post(t*.324,i*.193,.03,.03,.057,.768,metal)
    cart.post(t*.324,i*.193,.083,.061,.023,.094,black)
  }
  for(let j=0;j<3;j++){
    const y=.093+.303*j
    cart.post(0,0,.717,.475,y,y+.053,0xacb9bf)
    for(let i=0;i<5;i++){
      const x=-.237+i*.112
      cart.post(x,0,.092,.295,y+.052,y+.088,paints[(i+j)%5])
      cart.post(x,.084,.091,.073,y+.087,y+.096,white)
    }
  }
  // Perforated pinboard, aprons, then a long rail with postcard studies.
  left.bar(.644,1.991,.849,2.204,0xd6c5af,.067,.072)
  for(let j=0;j<10;j++)left.bar(.761+j*.119,.78+j*.119,.883,2.168,0xf0ddbf,.017,.139)
  for(const x of [1.338,1.716]){
    left.bar(x-.137,x+.137,.974,1.701,0x373742,.044,.164)
    left.bar(x-.132,x+.132,1.119,1.282,0x606268,.025,.218)
    for(const i of signs)left.bar(x+.099*i-.018,x+.099*i+.017,1.686,1.906,black,.025,.171)
  }
  left.bar(2.036,6.481,2.043,2.093,reed,.187,.073)
  for(let j=0;j<11;j++){
    const x=2.221+j*.39
    left.bar(x-.16,x+.16,2.096,2.341,white,.03,.116)
    landscape(left.l,x,.155,2.111,.302,.213,j)
  }
  for(let j=0;j<2;j++){
    schoolDesk(s,1.771,-2.552-1.884*j,.751,1.856,0xf0e2c6)
    for(const t of signs)chair(s,1.096,-2.552-1.884*j+.521*t,pi/2,j?0x92a5af:0xdc9150)
  }
  for(const [i,z] of [-1.857,-3.144,-4.401,-5.739].entries())easel(s,3.476,z,pi/2-.193,[1,0,1,0][i])
  easel(s,.443,-5.947,-1.769,2)
  k.passage('Diligentia B221 · easel aisle',q(doors[0],-1.269),q(2.672,-1.551),q(2.672,-5.995),q(1.345,-5.995))
}
