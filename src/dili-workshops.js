// Drawing and painting, based on VR 249 and 247. The little landscapes
// on the picture rail are original studies, not copies of student work.
import {signs,pi,arc} from './site.js'
import {room,white,black} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {beam,column} from './spatial.js'
import {edge,metal} from './envelope.js'
import {scroll} from './dili-studios.js'

const timber=0xc08b51,oak=0x916436,reed=0xd09f65,charcoal=0x3a312a
const paints=[0xe49c3c,0x549667,0x4a7797,0x785272,0xae4834]
function landscape(s,x,z,y,w,h,i){
  const {q,k}=s
  const pt=(u,v,r)=>q(x+(u-.5)*w,z+r,y+v*h)
  k.quad(pt(0,0,0),pt(1,0,0),pt(1,1,0),pt(0,1,0),i%2?i%3?0x85b4c4:0xe6b29e:0xb4cee8)
  k.triangle(pt(0,.132,.003),pt(1,.132,.003),pt(.16+.065*i,.806+.106*Math.sin(i*2.343),.003),0x527483)
  k.triangle(pt(0,.096,.006),pt(.561,.159,.006),pt(.114,.582+.174*Math.sin(i),.006),i%4?0x78a36a:0xa86248)
  k.triangle(pt(.235,.157,.007),pt(1,.147,.007),pt(.812,.758-.26*Math.cos(i),.007),i%4?0x3f7666:0x565684)
  k.quad(pt(0,.011,.01),pt(1,.012,.01),pt(1,.179,.01),pt(0,.224,.01),i%3?0xbdcd82:0xe0bc52)
  k.quad(pt(.721,.773,.01),pt(.831,.791,.01),pt(.824,.928,.01),pt(.736,.907,.01),0xffdf79)
}
export function easel(s,x,z,a,mode=0,scene=2){
  const f=room(s,x,z,a),{k,post,q}=f
  for(const t of signs)beam(k,q(.342*t,.171,.018),q(.131*t,-.076,1.619),.044,.044,timber)
  beam(k,q(0,-.339,.019),q(0,-.093,1.486),.049,.056,oak)
  post(0,-.052,.057,.059,1.117,1.889,timber)
  post(0,.086,.702,.145,.636,.689,reed)
  post(0,-.031,.503,.061,1.409,1.462,reed)
  post(0,.013,.088,.078,1.489,1.55,oak)
  if(!mode)return
  post(0,.073,.631,.043,.691,1.49,mode===3?0xa4815d:0xfbf8ed)
  if(mode===2)landscape(f,0,.097,.834,.534,.521,scene)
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
  // In 249f the scrolls run towards the open door. Following them in
  // 249l leads to the windows. The partition and side room are opposite.
  const divider=2.153
  post(divider,-d/2,.151,d-.143,2.642,3.02,white)
  post(divider,-d/2,.086,d-.123,2.589,2.651,charcoal)
  for(const [z,w] of [[-.511,.876],[-1.388,.877],[-2.263,.874],[-4.422,.716],[-5.143,.719]]){
    post(divider,z,.119,w,.034,2.614,0x483628)
    post(divider,z,.137,w-.017,.055,2.592,0xceaa73)
    for(const i of signs)post(divider+i*.084,z+.302,.058,.056,1.067,1.163,metal)
  }
  // Joined ceiling rails and the bottom face show a door-size opening
  // part way along the partition. One leaf is folded into the studio.
  const pivot=room(s,divider,-4.082,-.03)
  pivot.post(.457,0,.976,.072,.035,2.592,charcoal)
  pivot.post(.457,0,.921,.101,.061,2.562,0xc69b62)
  pivot.post(.273,.081,.131,.065,1.023,1.082,metal)
  for(let j=0;j<4;j++){
    const x=.812+1.216*j
    right.bar(x-.265,x+.265,.114,2.514,charcoal,.079,.077)
    right.panel(x-.216,x+.216,.166,.971,0x855738,.164)
    right.panel(x-.19,x+.19,.211,.924,0x67422e,.166)
    scroll(right,x,1.756,.422,1.368,.177,j)
    right.bar(x-.134,x+.134,.973,1.002,0xc69443,.018,.188)
  }
  const cx=5.073,y=.786
  // Three joined tables on dark tubular frames. The twelve drum stools,
  // ink dishes and hanging brushes are also visible in the college photo.
  for(let i=0;i<3;i++){
    const z=-1.791-i*1.32
    k.span?.(s,'desk',cx,z,1.169,1.317)
    post(cx,z,1.169,1.313,y-.048,y,0xc79c67,0xd6b27e,0,true)
    for(const side of signs){
      post(cx,z+side*.567,1.065,.047,.035,.078,charcoal)
      for(const j of signs)post(cx+j*.512,z+side*.567,.048,.047,.033,.761,charcoal)
    }
  }
  for(const side of signs)for(let i=0;i<6;i++){
    const g=room(s,cx+side*.865,-1.427-.661*i)
    g.base(arc(0,0,.176,.176,0,pi*2,14),.412,.476,timber,oak,true)
    g.base(arc(0,0,.174,.174,0,pi*2,13),.023,.066,oak,timber)
    for(const t of signs)for(const j of signs){
      const a=g.q(j*.136,t*.096,.218)
      beam(k,g.q(j*.094,t*.077,.048),a,.041,.044,oak)
      beam(k,a,g.q(j*.09,t*.086,.442),.041,.043,oak)
    }
  }
  for(let j=0;j<3;j++){
    const z=-1.837-j*1.225
    post(cx,z,.071,.683,1.157,1.19,charcoal)
    for(const t of signs){
      post(cx,z+.275*t,.057,.065,.784,1.217,charcoal)
      post(cx,z+.275*t,.157,.081,.784,.826,charcoal)
    }
    for(let i=0;i<6;i++){
      const v=z-.202+i*.079,h=.874+(i%3)*.026
      column(s,cx,v,.009,h,1.172,i%2?timber:oak,6)
      column(s,cx,v,.003,h-.061,h,0x302926,6,.014)
    }
    for(const t of signs){
      const x=cx+.236*t
      column(s,x,z,.087,y,.842,0x354c6c,12,.11)
      s.base(arc(x,z,.096,.096,0,2*pi,13),.841,.847,white)
      s.base(arc(x,z,.067,.067,0,2*pi,12),.847,.851,charcoal)
    }
    const t=z-.551
    column(s,cx,t,.084,.794,.858,0x722426,10,.119)
    column(s,cx,t,.119,.858,1.041,0xc33825,10,.12)
    column(s,cx,t,.119,1.041,1.093,0xa12b22,10,.084)
    for(const h of [.881,.922,.961,1.002])column(s,cx,t,.122,h,h+.009,0x9f3221,10)
    post(cx,t,.103,.092,1.084,1.123,charcoal)
  }
  s.patch(4.826,-1.374,.35,.268,0xfff8e2,.789,0xffffff,-.094)
  for(const z of [-1.33,-1.375,-1.419])s.patch(4.816,z,.164,.014,black,.793,0xffffff,-.094)
  for(const z of [-.493,-d+.51]){
    for(const j of signs)post(w-.377,z+j*.351,.518,.039,.018,1.271,oak)
    for(let j=0;j<4;j++){
      post(w-.371,z,.512,.734,.127+.352*j,.167+.352*j,oak)
      if(j<3)for(let i=0;i<3;i++)post(w-.372,z-.216+i*.209,.253,.168,.168+.352*j,.309+.027*(i%2)+.352*j,paints[(i+j)%5])
    }
  }
  easel(s,2.687,-2.207,-1.517,3)
  easel(s,2.628,-.872,-1.827)
  chair(s,3.092,-1.62,-1.271,0x9fa69e)
  // Folding leaves frame the desks and the plaster models opposite.
  for(const z of [-.982,-2.229,-4.441]){
    schoolDesk(s,1.281,z,1.167,.436,0xb9b9af)
    chair(s,.983,z-.397,pi,0x88969c)
  }
  left.bar(.29,5.287,.075,1.939,0xbf9461,.071,.071)
  for(let j=0;j<4;j++){
    const h=.134+.448*j
    left.bar(.291,5.291,h,h+.036,reed,.285,.101)
    for(let i=0;i<8;i++){
      const x=.626+.576*i
      column(left.l,x,.231,.072,h+.035,h+.162,white,7,.109)
      column(left.l,x,.231,.109,h+.162,h+.252,white,7,.074)
    }
  }
  for(let j=0;j<2;j++)easel(s,2.627+j*1.049,-5.109,j?-.311:-.791,j?3:0)
  chair(s,2.813,-4.507,2.942,0x959ba1)
  const front=edge(s,[w,0],[0,0])
  front.bar(4.108,5.127,.035,2.327,0xe3c761,.059,.144)
  front.bar(4.886,5.043,.997,1.052,metal,.081,.192)
  front.bar(2.318,3.219,1.883,2.463,reed,.051,.091)
  front.panel(2.364,3.176,1.923,2.425,0xb3483a,.146)
  for(let i=0;i<5;i++)front.panel(2.439,3.093,1.985+i*.091,1.998+i*.091,0xf6d5a1,.149)
  front.bar(2.173,2.987,.087,1.019,0xaf4030,.081,.132)
  k.passage('Diligentia B203 · brush racks and sliding wall',q(doors[0],-1.279),q(6.591,-1.628),q(6.591,-4.468))
  k.passage('Diligentia B203 · easels',q(doors[0],-.641),q(3.719,-.641),q(3.719,-1.669),
    q(3.719,-3.419),q(.995,-3.419))
}

export function painting({s,k,w,d,doors,left}){
  const {q,post}=s
  const drawer=edge(s,[w,0],[0,0])
  // The second yellow door is on the *return*, not in line with the
  // corridor door. It is modelled closed, the space behind it is unknown.
  post(w-.826,-1.052,1.655,2.106,.012,3.061,white)
  const notch=edge(s,[w-1.654,-2.105],[w-1.654,0])
  notch.bar(.213,1.338,.021,2.332,0xf4c653,.113,.012)
  notch.bar(.284,1.267,.045,2.269,0xf4d671,.063,.131)
  notch.bar(1.069,1.219,1.016,1.082,metal,.113,.203)
  for(let j=0;j<4;j++)drawer.bar(3.318,4.216,.813+.395*j,.851+.395*j,reed,.317,.124)
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const u=3.471+i*.191,h=.852+j*.396
    column(drawer.l,u,.266,.063,h,h+.103+(i+j)%3*.032,paints[(i+j)%5],9,.057)
    column(drawer.l,u,.266,.064,h+.095+(i+j)%3*.032,h+.123+(i+j)%3*.032,white,8)
  }
  const cart=room(s,.864,-.812,pi/2)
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
  left.bar(.731,1.953,.774,2.247,0xe4ceb2,.067,.072)
  for(let j=0;j<23;j++)for(let i=0;i<23;i++){
    const x=.767+j*.052,h=.793+.063*i
    left.panel(x,x+.011,h,h+.014,0xa98352,.142)
  }
  left.sign(1.138,1.773,1.978,2.197,'A R T','',{fg:'#cf8424'},.147)
  for(const x of [.838,1.021])for(const y of [.962,1.283,1.572]){
    left.bar(x-.077,x+.077,y,y+.118,white,.103,.147)
    for(let j=0;j<3;j++)left.bar(x-.043+j*.034,x-.028+j*.034,y+.116,y+.212+.038*j,paints[j],.026,.196)
  }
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
  // White tables stop in front of the tripod. The orange chairs face
  // the small easels along the picture rail, with room to pass on the right.
  for(let j=0;j<2;j++)schoolDesk(s,2.015,-4.673-j*1.272,.733,1.257,0xfcf9eb)
  for(let i=0;i<3;i++){
    const z=-3.102-i*1.346
    easel(s,.434,z,-pi/2+.113,2,i*3+1)
    chair(s,1.181,z,-pi/2,0xe88932)
  }
  for(const [i,z] of [-2.771,-3.983,-5.174,-6.087].entries())easel(s,4.043,z,pi/2-.171,i===1?1:0)
  edge(s,[w,-d],[w,0]).bar(3.201,4.547,1.788,1.848,reed,.214,.087)
  post(1.299,-2.136,.026,2.112,.022,.043,white)
  post(1.301,-3.023,.107,.109,.033,.069,0xe6e1d8)
  k.passage('Diligentia B221 · easel aisle',q(doors[0],-1.269),q(2.048,-2.678),q(3.012,-2.935),q(3.012,-5.995))
}
