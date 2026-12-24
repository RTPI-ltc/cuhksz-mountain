// OSA's list gives room numbers and equipment. The wall positions and
// allocation of individual bays are inferred, with the long side light
// coming from the vertical windows as in VR 106–111.
import {pi,signs} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {lights,pot,wall,ball,analogClock} from './sports-fixtures.js'
import {room,white,red,ink,black,ceiling,piano,percussion} from './community-rooms.js'
import {table,chair} from './hall-furniture.js'
import {shelf,readingTable,lounge,teaTable} from './library-fixtures.js'
import {column,beam} from './spatial.js'
import {mirror,bar} from './training.js'
import {billiards} from './shaw-commons.js'
import {storey,levels} from './student-plan.js'
import {yellow} from './student-courts.js'

const ochre=0xd69a4c,wine=0x681831,garnet=0x9f2d37
const west=307.459,right=334.822
const headroom=i=>levels[i+1]-levels[i]-.333
function shade(f,x,X,z,H,c=wine){
  const {q,k}=f,n=Math.ceil((X-x)/.109)
  const p=(i,h)=>q(x+i*(X-x)/n,z+.082*(i%2),h)
  for(let i=0;i<n;i++)
    k.quad(p(i,.055),p(i+1,.055),p(i+1,H),p(i,H),i%4?c:0x471b31)
  f.post((x+X)/2,z,X-x,.219,H-.133,H+.031,c)
}
function theatre(f){
  const {k}=f,H=headroom(2),x=317.948
  const s=room(f,x,-70),{post,q}=s
  const L=-6.789,R=9.522
  post((R+L)/2,-9.891,R-L,.085,.002,.008,ochre)
  s.patch((L+R)/2,-9.944,R-L,19.829,'oakDeck',.017,0xfff4d9)
  for(const u of [L,R]){
    post(u,-10.245,.183,20.34,.005,H,white)
    post(u,-10.245,.257,20.34,.005,1.46,0xdcb179)
    const side=room(s,u+(u<0?.173:-.173),0,u<0?-pi/2:pi/2)
    for(let j=0;j<4;j++){
      const v=1.377+j*4.924
      shade(side,u<0?v:-v-3.64,u<0?v+3.64:-v,0,H-.262)
    }
  }
  post(1.391,-20.06,16.583,.144,0,H,milk)
  shade(s,L,R,-19.714,H-.218)
  for(const [a,b] of [[L+.531,-.94],[.97,R-.561]]){
    post((a+b)/2,-2.397,b-a,2.8,0,.187,ochre)
    post((a+b)/2,-1.731,b-a,1.423,.187,.371,ochre)
  }
  // Narrow tablet arms, red seat blocks and the clear centre aisle.
  for(let j=0;j<10;j++){
    const v=-2.218-j*1.078,h=j===0?.391:j===1?.204:.011
    const g=room(s,0,v,0,h)
    for(const dir of signs)for(let i=0;i<(dir<0?6:9);i++){
      const u=dir*(1.22+i*.804)
      chair(g,u,0,0,j===0?0x4b6166:j===2?0xdfac39:0xb62031)
      g.post(u,.177,.509,.056,.494,.921,j===0?0x50636e:j===2?0xe3af3c:0xac1c35)
      for(const m of signs){
        const x=u+m*.254
        g.post(x,-.037,.037,.057,0,.617,black)
        g.post(x,-.091,.048,.349,.602,.634,black)
      }
    }
  }
  post(1.276,-10.093,16.466,20.071,H-.192,H-.015,0x654024,0x854224,0,true)
  for(let j=0;j<99;j++)
    post(-6.573+.162*j,-10.047,.074,20.002,H-.255,H-.19,0xca9656,0xd7a25e,0,true)
  for(const u of [-5.275,-1.769,1.807,5.431,8.2]){
    for(let j=0;j<5;j++)s.diffuser(u,-2.429-j*3.656,H-.293,.181,1.556,4.182,H-.298,.967)
    post(u,-14.663,.247,.187,H-.332,H-.22,frame)
    column(s,u,-14.701,.082,H-.457,H-.326,black,8)
  }
  for(const m of signs){
    post(m*5.23,-14.16,.194,.183,H-.433,H-.13,black)
    post(m*5.23,-14.16,.462,.398,H-1.161,H-.386,ink)
    post(m*5.23,-13.939,.386,.037,H-1.157,H-.383,black)
  }
  k.passage('Student Centre · 301 to stage',q(0,2.36),q(0,-.73),q(0,-13.09),q(0,-17.63))
  k.flush('Student Centre · 301 stage and fixed seats')
}
// Red double leaves are held open against the inside faces. Physical
// frames and a narrow safety window stay in place on both sides.
function doorway(f,p,w,H,label){
  const e=edge(f,[-w*.5,0],[w*.5,0]),{post,q}=f
  const d=.981,m=w/2
  e.bar(0,m-d,.002,H,white,.226,-.123)
  e.bar(m+d,w,.002,H,white,.226,-.123)
  e.bar(m-d,m+d,2.346,H,white,.232,-.123)
  e.bar(m-d-.057,m+d+.057,2.315,2.409,frame,.244,-.117)
  e.sign(m-1.065,m+1.065,2.556,2.935,label,'',{bg:'#943039',fg:'#fffcdf'},.141)
  for(const dir of signs){
    const x=dir*.964
    post(x,0,.119,.253,.014,2.39,frame)
    for(const [z,d,b,t] of [[-.464,.891,.032,.645],[-.464,.891,1.982,2.299],
      [-.224,.396,.643,1.982],[-.797,.225,.643,1.982]]){
      post(x,z,.069,d,b,t,garnet)
    }
    p.push([q(x,-.692,.629),q(x,-.389,.629),q(x,-.389,2.015),q(x,-.692,2.015)])
    post(x-dir*.081,-.789,.047,.12,.981,1.279,metal)
  }
  f.k.threshold(q(0,.136),f.angle,1.66)
}
function club(s,p,i,x,z,w,depth,label,finish,paint=white){
  const f=room(s,x,z,x===west?-pi/2:pi/2),{k,post,q}=f,H=headroom(i)
  doorway(f,p,w,H,label)
  for(const u of [-w/2,w/2])post(u,-depth/2,.136,depth,.002,H,paint)
  f.patch(0,-depth/2,w-.042,depth-.035,finish,.023,0xfffceb)
  ceiling(f,0,-depth/2,w-.137,depth-.094,H-.22,milk,3.271)
  k.passage('Student Centre · '+label,q(0,1.772),q(0,-1.532))
  return [f,H-.236]
}
function library(s,panes){
  const [f,H]=club(s,panes,2,west,-87.523,12.888,9.024,'阅读室','piano',0xa1c8db)
  shelf(f,[-5.976,-8.634],[-5.976,-.622],7,.538)
  shelf(f,[-5.607,-.518],[-1.427,-.518],5,.358)
  readingTable(f,-3.154,-4.829,5,pi/2)
  lounge(f,5.824,-5.632,4.16,-pi/2,0x932b45)
  lounge(f,1.636,-6.361,2.643,pi/2,0x395886)
  lounge(f,2.711,-1.011,2.816,0,0x425685)
  teaTable(f,3.737,-5.595)
  f.post(3.888,-3.381,4.449,.157,0,1.137,0xd3b580)
  pot(f,5.638,-.873,1.046)
  f.k.passage('Student Centre · reading room aisle',f.q(0,-1.478),f.q(0,-7.853))
}
function discussion(s,p){
  const [f]=club(s,p,2,west,-98.684,9.386,9.093,'304　讨论室','piano')
  readingTable(f,0,-4.845,4)
  const e=edge(f,[-4.559,-1.307],[-4.559,-7.902])
  e.bar(.855,5.644,.831,2.338,metal,.12)
  e.panel(.929,5.572,.887,2.27,0xf2f0e5,.133)
  e.bar(.82,5.677,.787,.869,milk,.193)
  for(let i=0;i<4;i++)e.bar(1.115+i*.239,1.299+i*.239,.871,.895,i%2?black:red,.048,.124)
  analogClock(e,3.274,2.973)
}
function practice(s,p){
  const [f,H]=club(s,p,2,west,-75.386,11.262,8.978,'社会实践中心','oakDeck')
  const {post,k,q}=f
  const e=edge(f,[-5.508,-1.723],[-5.508,-8.375])
  for(let i=0;i<11;i++){
    const x=i*.601
    e.bar(x,x+.042,0,2.381,white,.452)
    e.bar(x,x+.602,0,2.38,0xb9a583,.044)
    for(let j=0;j<4;j++){
      const y=.047+j*.574
      e.bar(x,x+.618,y,y+.041,white,.438)
      if((i+j)%4)e.bar(x+.111,x+.408,y+.055,y+.332, [0x4e7792,0xc47e30,0xb1312f,0xf8efe1][(i*j+j)%4],.212,.093)
    }
  }
  e.bar(0,e.w,2.337,2.382,white,.453)
  table(f,0,-4.36,0x394147,0x6595b5,pi/2,6)
  for(const side of signs)f.post(.416*side,-4.36,.27,4.125,.714,.758,0x6595b5)
  post(4.116,-4.735,.567,1.678,.072,.146,frame)
  post(4.116,-4.735,.147,.295,.131,1.991,metal)
  post(4.114,-4.735,.084,2.349,1.06,2.441,0x292930)
  const notice=edge(f,[5.269,-.168],[1.757,-.168])
  notice.bar(.014,3.48,1.023,2.349,0xc99a58,.061)
  for(let j=0;j<8;j++){
    const u=.177+j*.391
    notice.panel(u,u+.29,1.311+j%3*.209,1.741+j%3*.209,j%2?0xe4c266:white,.074)
  }
  for(const x of [3.04,3.469,3.912,4.371])for(const z of [-7.804,-7.33]){
    column(f,x,z,.131,.039,.376,white,10,.19)
    column(f,x,z,.191,.374,.641,white,10,.079)
    column(f,x,z,.08,.641,.769,white,9)
    ball(f,x,z,.806,.102,white)
  }
  k.passage('Student Centre · display shelf',q(-2.923,-1.416),q(-2.923,-7.862))
}

function dance(s,p){
  const [f,H]=club(s,p,3,right,-67.466,16.283,9.677,'401　形体房','oakDeck')
  const {k,q,post}=f
  const glass=edge(f,[8.003,-9.226],[8.003,-.534])
  mirror(glass,.036,glass.w-.036,2.881)
  for(const t of signs){
    const u=t*6.129
    const e=room(f,u,-9.199)
    shade(e,-.673,.632,0,H-.022,0x442134)
    post(u,-9.118,1.44,.155,1.175,1.303,0x522c39)
  }
  const rack=edge(f,[-8.001,-1.29],[-8.001,-6.304])
  for(const x of [.082,2.51,4.956]){
    for(const d of [.072,.664])rack.bar(x-.052,x+.052,.032,1.864,frame,.062,d)
  }
  for(let j=0;j<3;j++){
    const y=.155+.676*j
    rack.bar(.035,4.988,y,y+.069,ink,.741)
    for(let m=0;m<6;m++){
      const u=.45+m*.812
      if(!j){
        for(let i=0;i<4;i++)rack.bar(u-.327,u+.327,y+.07+i*.094,y+.155+i*.094,0x72385f,.525,.097)
      }else ball(rack.l,u,.368,y+.294,.228,[0x38446b,0x2c867a,0xa34060,0x665689][(m+j)%4])
    }
  }
  post(-6.932,-7.93,.647,.541,.041,.877,ink)
  column(f,-6.932,-7.93,.049,.834,1.658,black)
  post(-6.933,-7.934,.449,.337,1.604,2.21,black)
  k.passage('Student Centre · 401 to mirrors',q(0,-1.471),q(0,-5.288),q(6.779,-5.288))
  k.passage('Student Centre · terrace to 401',s.q(325.211,-85.587),s.q(333.177,-85.587),
    s.q(333.177,-67.466),s.q(right,-67.466))
}
function games(s,p){
  const [f,H]=club(s,p,3,west,-73.654,7.863,8.936,'408　休闲娱乐室','piano',0xa5acaf)
  billiards(room(f,.082,-4.904,0,.026),H-.024)
  const side=edge(f,[-3.834,-.377],[-3.834,-8.653])
  side.panel(.048,8.193,.044,H-.049,'ash',.01,0x9d9996)
  const dart=room(side.l,1.188,.054)
  for(let j=0;j<20;j++){
    const a=pi*j*.1,P=(r,b)=>dart.q(r*Math.cos(a+b),.026,1.64+r*Math.sin(a+b))
    for(const [i,r] of [.03,.123,.145,.216,.243,.269].entries()){
      const l=[0,.03,.123,.145,.216,.243][i]
      const hue=!i?0xb7332e:i%2?(j%2?0xf1daba:0x302d2b):j%2?0xb52d31:0x34624c
      dart.k.quad(P(l,0),P(r,0),P(r,pi*.1),P(l,pi*.1),hue)
    }
  }
  const {k,q}=f
  k.passage('Student Centre · 408 to cue rack',q(0,-1.471),q(-1.779,-1.471),q(-1.779,-5.39))
}
function instruments(s,p){
  const [f,H]=club(s,p,3,west,-83.94,12.266,8.973,'407　琴房','carpet',0xeee6ce)
  // Five small practice bays, two rooms with plucked strings and a
  // group of four electronic keyboards opening on a common corridor.
  const {post,k,q}=f
  for(const t of signs){
    const n=t<0?5:3,w=12.126/n,z=t<0?-7.052:-1.808
    const centre=t<0?-5.263:-3.469
    for(let j=0;j<n;j++){
      const u=-6.063+(j+.5)*w
      const l=u-w/2,r=u+w/2,a=j===1&&t>0?.888:.543
      if(j)post(l,z,.141,t<0?3.525:3.383,.006,H,0xdac5a4)
      for(const [x,X] of [[l,u-a],[u+a,r]]){
        post((x+X)/2,centre,X-x,.083,.011,1.193,0xd9b78b)
        lights(f,p,[x,centre],[X,centre],1,1.18,H-.1,.057,frame,false)
      }
      if(t<0)piano(f,u,-8.049,0,j%4?black:white)
      else if(j===0){
        for(const x of [u-1.003,u+.97]){
          piano(f,x,-.538,pi)
          piano(f,x,-2.992)
        }
      }else{
        const h=room(f,j===1?1.568:u,j===1?-1.778:-1.696,j===1?-pi/2:0)
        h.post(0,0,1.676,.569,.617,.741,0x7c4030,0xb36b42)
        for(const dir of signs)h.post(dir*.61,0,.12,.495,.023,.648,0x622d22)
        for(let n=-9;n<=9;n++){
          h.post(0,n*.026,1.626,.005,.761,.773,white)
          h.post(.185*Math.sin(n*.14)+n*.039,n*.026,.009,.022,.753,.792,0x452324)
        }
        chair(h,0,j===1?-.727:.936,j===1?pi:0,0x7b553c)
      }
    }
  }
  k.passage('Student Centre · 407 to instruments',q(0,-1.449),q(.012,-2.721),q(.012,-6.684))
}
function quiet(s,p){
  const [f]=club(s,p,3,west,-94.133,7.623,8.835,'406　舒心室','carpet')
  for(const u of signs){
    const x=u*2.022
    lounge(f,x,-6.502,1.128,pi,0x6d4a3e)
    column(f,x,-2.538,.423,.021,.318,ink)
    column(f,x,-2.538,.048,.317,1.414,black)
    ball(f,x,-2.538,1.441,.227,0xb13a3e)
  }
  const g=room(s,west,-101.139,-pi/2),e=edge(g,[-2.962,0],[2.962,0])
  e.bar(.008,e.w,.005,headroom(3),0xf7edd9,.112,-.104)
  e.bar(2.385,3.543,.02,2.316,0x946a4d,.089,.013)
  e.bar(3.34,3.472,.921,.957,metal,.138,.033)
  e.sign(1.875,4.054,2.492,2.901,'405　心理咨询室','',{bg:'#507366'},.055)
  pot(g,2.123,.81,.981)
}

function gallery(s,p,i){
  const f=storey(s,i),H=headroom(i),{k,q,post}=f
  // The upper strip of closely spaced activity-room entrances sits
  // above the double-height opening towards the library.
  if(i>=4){
    for(let j=0;j<3;j++){
      const x=316.94+j*6.967
      const g=room(f,x,-50.036,pi)
      doorway(g,p,6.971,H,['活动室','研讨室','活动室'][j])
      g.post(-3.441,-3.963,.143,7.813,0,H,white)
      table(g,0,-3.389,0x604637,0xb9895c,0,4)
      g.diffuser(0,-3.186,H-.062,1.83,.433,4.877,H-.115,.87)
    }
    for(const x of [312.493,330.486])
      post(x,-56.138,.223,1.761,H-.046,H-.017,white,white,0,true)
    if(i===5){
      for(const x of [313.637,320.977,328.321])f.diffuser(x,-73.314,H-.16,1.359,.583,5.394,H-.204,.883)
      k.passage('Student Centre · top bridge',q(309.366,-73.124),q(332.967,-73.124))
    }
    for(const [z,Z,n] of [[-69.602,-76.986,2],[-83.618,-93.966,3],[-93.982,-104.396,3]]){
      yellow(f,p,[307.408,Z],[307.408,z],H,n,0)
      post(302.966,z,8.956,.119,0,H,0xe5dfd2)
      for(let j=0;j<2;j++)table(f,302.748,(z+Z)/2+(j-.5)*3.264,0x8e4e41,0xbd945f,0,4)
    }
    // Large side opening. Line the reveal with yellow, set well back.
    yellow(f,p,[334.965,-59.112],[334.965,-76.491],H,6,3)
    yellow(f,p,[334.965,-84.041],[334.965,-104.414],H,6,3)
    for(const v of [-59.172,-76.507,-83.995,-94.14])
      post(i===5?337.879:339.83,v,i===5?5.939:9.86,.259,0,H,white)
    for(const z of [-62.07,-70.77,-87.84,-100.121]){
      const x=i===5?338.281:339.462
      const v=i===5&&z===-70.77?-72.451:z
      readingTable(f,x,v,4)
      f.diffuser(x,v,H-.092,2.038,.45,5.486,H-.144,.83)
    }
  }else{
    yellow(f,p,[307.331,-69.064],[307.331,-61.772],H,3,1)
    if(i===2){
      yellow(f,p,[310.812,-89.722],[334.639,-89.722],H,7,3)
      for(const x of [314.98,322.773,330.372]){
        table(f,x,-96.64,0x8f5544,0xad8548,0,4)
        post(x+3.686,-97.747,.168,15.784,.012,H,white)
      }
    }else{
      yellow(f,p,[311.077,-90.094],[331.282,-90.094],H,6,1)
      for(const x of [314.692,322.612,328.397])table(f,x,-87.882,0xc58f4a,0xffdb95,0,3)
    }
  }
  for(const z of [-55.311,-71.831,-88.101,-98.151]){
    const x=309.577
    f.diffuser(x,z,H-.069,.324,1.439,4.958,H-.206,.749)
  }
  k.flush('Student Centre · gallery '+(i+1))
}
export function studentRooms(s,p){
  const {k}=s,a=storey(s,2),b=storey(s,3)
  k.art.area('Student Centre · clubs',0.25)
  for(let j=2;j<=5;j++)gallery(s,p,j)
  theatre(a)
  practice(a,p)
  library(a,p)
  discussion(a,p)
  k.passage('Student Centre · third-floor gallery to 304',a.q(310.111,-60.971),a.q(310.112,-62.632),a.q(309.283,-98.684),a.q(west,-98.684))
  k.flush('Student Centre · reading and discussion')
  dance(b,p)
  games(b,p)
  instruments(b,p)
  quiet(b,p)
  k.passage('Student Centre · fourth-floor gallery',b.q(309.283,-72.12),b.q(309.283,-101.672))
  k.flush('Student Centre · studios and music rooms')
}
