// North Wing lobby return. Display cases in the 生活空间 album and the
// punched screens, two curtains and calligraphy desk in 生活指南.
import {pi,signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {lounge,pad} from './library-fixtures.js'
import {splitAC} from './shared-kitchen.js'
import {squish} from './dili-common.js'
import {pot,analogClock} from './sports-fixtures.js'
import {slab,liner,glassWall,lightGrid,finishWall,tv,counterTable} from './north-rooms.js'
import {bay,displayCase,curtain,cream,ebony,height as H,cassette} from './minerva-fit.js'

const outer=-14.418,front=3.597,back=1.071,d=8.663
const amber=0xd76226,honey=0xbd7648,wood=0x845039
function keepsakes(g,glass){
  const s=room(g,-7.421,front,pi),{k,q,post}=s,W=-7.421-outer,D=3.937
  slab(s,0,W,-D,0,'polished')
  liner(s,0,W,-D,0,H)
  lightGrid(s,0,W,-D,0,H,3,1)
  glassWall(s,glass,[0,0],[W,0],H,[[2.009,1.892,'记忆驿站']])
  glassWall(s,glass,[W,-D],[.006,-D],H)
  finishWall(s,[W,-D],[W,0],H,cream)
  const side=edge(s,[.098,0],[.098,-D])
  side.bar(.061,D-.066,.031,H,0xf2e1d0,.127,-.127)
  const a=edge(s,[.081,-.27],[.081,-D+.233])
  a.bar(.061,a.w-.079,.237,2.853,amber,.093)
  a.bar(.122,a.w-.148,.293,2.799,0xf78f33,.073,.034)
  tv(a.l,1.654,.183,1.971,1.982)
  a.sign(.557,2.724,.53,1.026,'仁厚包容　敬业创新','MINERVA COLLEGE',{fg:'#fff5d5'},.137)
  const e=edge(s,[W-.224,-.097],[2.966,-.097])
  e.bar(.014,e.w-.042,.052,H,0xfdf5e7,.112,-.112)
  e.sign(.637,3.277,1.987,2.317,'欢迎第　　　　位来访人','',{fg:'#c45721'},.074)
  e.sign(1.441,2.45,1.999,2.297,'0 0 8 5 2','',{bg:'#36292c',fg:'#ec824b'},.089)
  const n=5,step=(e.w-.18)/n
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
    const x=.068+i*step,h=j<3?.383+j*.536:2.38,v=x+step-.046
    e.bar(x,v,h,h+.466,amber,.153,.012)
    e.bar(x+.03,v-.036,h+.019,h+.433,0x9f441d,.038,.133)
    e.bar(x,v,h,h+.037,milk,.333,.029)
    if((i+j)%3){
      e.bar(x+.177,v-.172,h+.041,h+.306,(i+j)%2?white:0xffbc59,.131,.184)
      e.bar(x+.244,v-.228,h+.142,h+.201,amber,.017,.316)
    }else column(e.l,(x+v)*.5,.247,.106,h+.044,h+.283,milk,8,.071)
  }
  const peg=edge(s,[W-.058,-D+.129],[W-.058,-.323])
  peg.bar(0,peg.w,.253,3.118,amber,.101,-.048)
  peg.bar(.044,peg.w-.047,.289,3.081,0xe9dbce,.064,.016)
  for(let i=0;i<18;i++)for(let j=0;j<11;j++){
    const u=.159+i*.179,h=.46+j*.22
    peg.bar(u,u+.023,h,h+.022,0x9f8072,.018,.076)
  }
  for(const h of [.774,1.281,1.713]){
    peg.bar(1.78,3.119,h,h+.039,honey,.251,.058)
    peg.bar(1.889,2.254,h+.04,h+.247,amber,.143,.102)
    peg.bar(2.379,2.918,h+.04,h+.215,milk,.127,.124)
  }
  splitAC(peg.l,2.428,.201,3.008)
  for(let i=0;i<3;i++){
    const u=.418+i*.429,c=[0xf1bf79,milk,0x544446][i]
    peg.bar(u-.184,u+.174,1.098,1.798,c,.146,.157)
    for(const j of signs)beam(k,peg.l.q(u+j*.152,.254,1.749),peg.l.q(u+j*.291,.318,1.433),.157,.115,c)
    peg.bar(u-.078,u+.081,1.423,1.563,amber,.042,.297)
  }
  column(s,5.716,-3.171,.331,0,1.028,0x5ebac3,15)
  post(5.716,-3.171,.478,.454,1.028,1.193,amber)
  for(const j of signs)post(5.716+.206*j,-3.171,.043,.436,1.159,1.546,0xafc5c9)
  post(5.716,-3.171,.463,.437,1.537,1.568,milk)
  for(const z of [-.852,-2.976]){
    post(3.992,z,5.34,.064,H-.16,H-.071,metal)
    for(let i=0;i<6;i++)column(s,1.651+i*.918,z,.071,H-.414,H-.145,white,8)
  }
  k.passage('Minerva · memory displays',q(2.009,1.263),q(2.009,-1.994),q(5.226,-1.994))
}

function brushes(s,x,z){
  const f=room(s,x,z,0,.78),{post,k,q}=f
  f.patch(.046,-.104,.667,.361,0xe8e1cf,.007)
  for(let i=0;i<5;i++){
    f.patch(-.183+i*.117,-.103,.063,.162,i%2?0x74675a:ink,.011,.027*i)
  }
  for(const j of signs)post(j*.322,-.137,.036,.336,.014,.047,0x936e43)
  post(.583,.182,.262,.191,.011,.068,0x434146)
  column(f,-.476,.139,.081,.009,.238,0x72543a,9)
  for(let j=0;j<8;j++)beam(k,q(-.476,.139,.157),q(-.475+Math.sin(j*2.37)*.112,.139+.114*Math.cos(j*2.37),.331+.07*(j%3)),.012,.014,0x945836)
  for(const t of signs)post(t*.286,.232,.032,.031,.019,.482,ebony)
  post(0,.232,.673,.037,.448,.489,ebony)
  for(let j=0;j<6;j++){
    const u=-.196+j*.078,h=.117+(j%3)*.024
    post(u,.232,.016,.017,h,.459,wood)
    column(f,u,.232,.004,h-.077,h,ink,6,.024)
  }
  column(f,.579,-.148,.101,.071,.221,0xe7eedc,12,.083)
  column(f,.579,-.148,.061,.214,.319,0x82977a,12,.037)
}

function studio(g,glass){
  const s=room(g,-6.006,back),{k,q,post}=s,W=7.786
  const {back:e,left}=bay(s,glass,W,d,3.961,'CG','书画室',[4,3,'panel'],
    [[5.107,6.626,.097,3.271,2]],{wood:true,tint:0xffebb9,floor:'blondeOak'})
  const gold=0xffe4ad
  for(const x of [5.172,6.473])curtain(s,x,-d+.181,.529)
  for(const x of [.217,3.776]){
    e.bar(x-.049,x+.049,.137,H,gold,.107,.044)
    s.diffuser(x,-d+.276,2.87,.048,2.76,2.622,2.179,.827)
  }
  for(let j=0;j<12;j++)post(W*.5,-d+.71+j*.63,W-.146,.143,H-.13,H,0xb78557,cream,0,true)
  for(const x of [1.159,2.923]){
    counterTable(s,x,-d+.511,1.642,.627,.802,wood)
    for(let j=0;j<5;j++){
      const u=x-.561+j*.278
      for(let m=0;m<4;m++)post(u,-d+.56,.227,.316,.804+.047*m,.842+.047*m,m===3?0x61504b:cream)
    }
  }
  tv(s,4.328,-d+.411,1.451,1.328,0,true)
  e.bar(3.978,4.695,2.267,2.971,ebony,.059,.052)
  e.bar(4.008,4.664,2.296,2.939,cream,.036,.081)
  e.sign(4.109,4.62,2.351,2.876,'厚  含','',{fg:'#534c44',serif:true},.132)
  counterTable(s,5.975,-d+.941,1.66,.85,.78,wood)
  brushes(s,5.975,-d+.941)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const x=[1.363,3.106,6.374][i],z=-5.593+1.644*j
    counterTable(s,x,z,1.526,.604,.747,wood)
    counterTable(s,x,z+.461,1.062,.373,.458,0x936043)
    if(i===2&&j===1){
      for(let m=0;m<3;m++)column(s,x-.357+m*.341,z,.078,.752,.879,m===1?cream:0x8cae90,10,.103)
      pad(s,x+.393,z,.756,0x80694e)
    }
  }
  k.passage('Minerva · CG to teaching desk',q(3.961,-.619),q(4.712,-1.759),q(4.734,-6.552),q(5.617,-6.552))
}

function television(g,glass){
  const s=room(g,1.78,back),{k,q,post}=s,W=8.781
  const {entry}=bay(s,glass,W,d,2.194,'C','电视房',[3,4,'panel'],
    [[1.037,2.926],[5.872,7.746]],{wood:true,floor:'officeCarpet',ceiling:0x50382d})
  for(const x of [1.97,6.807])curtain(s,x,-d+.203,2.107)
  displayCase(s,4.378,-d+.454,3.004,5,4,0,{step:.411})
  tv(s,.561,-4.719,1.34,2.711,pi* .5*-1,true)
  cassette(s,3.062,-3.597)
  lounge(s,W-.764,-5.753,3.139,-pi/2,0xbf8f63)
  const r=room(s,W-1.141,-2.324,-pi/2),dark=0x503930
  r.post(0,0,1.052,1.492,.064,.452,ebony)
  for(const j of signs){
    squish(r,.448*j,0,.588,.197,1.445,.521,0x805b4d)
    squish(r,.171*j,-.665,.371,.307,.396,.357,dark)
  }
  squish(r,0,.446,.845,.849,.446,1.216,dark)
  squish(r,0,.317,1.212,.607,.325,.457,0x825544)
  squish(r,0,-.236,.568,.816,.638,.237,dark)
  const e=edge(s,[W-.093,-d],[W-.093,0])
  for(let i=0;i<13;i++){
    const x=1.255+i*.325,y=1.684+.485*Math.sin(i*2.3)
    e.bar(x-.14,x+.139,y-.117,y+.132,i%2?ebony:white,.057,.041)
    e.bar(x-.109,x+.104,y-.092,y+.112,i%3?0xd4b692:ink,.026,.094)
  }
  for(let i=0;i<6;i++){
    const t=i*.358+.821
    entry.bar(t,t+.318,1.114,1.558,0xe1a098,.046)
  }
  analogClock(e,3.341,2.519,.193)
  k.passage('Minerva · television and armchair',q(2.194,-.911),q(2.127,-3.223),q(5.917,-4.697))
}
export function northReturn(s,glass){
  keepsakes(s,glass)
  studio(s,glass)
  television(s,glass)
  const {k,q}=s
  const W=-6.006-outer
  const f=room(s,outer,back),D=5.824
  slab(f,0,W,-D,0,'polished')
  liner(f,0,W,-D,0,H)
  lightGrid(f,0,W,-D,0,H,4,2)
  const end=finishWall(f,[0,0],[0,-D],H)
  end.l.panel([end.w,-.161],[0,-.161],0,H,'basalt')
  finishWall(f,[W,-D],[W,0],H)
  glassWall(f,glass,[0,-D],[W,-D],H)
  lounge(f,1.461,-4.66,2.519,pi,0x9893b6)
  lounge(f,W-1.558,-4.66,2.519,pi,0x9893b6)
  pot(f,W-.699,-1.102,1.161)
  k.passage('Minerva · north end window',f.q(4.099,1.263),f.q(4.099,-4.486))
  k.flush('Minerva · memory display, CG and television')
}
