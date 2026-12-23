// South Wing. Valley windows are through apertures. The front reveals,
// curtains and sill bars belong to the same wall on both sides.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,volume,metal,frame,milk} from './envelope.js'
import {slab,liner,lightGrid,glassWall,finishWall,datum,ochre,pine,counterTable,tv} from './north-rooms.js'
import {beam,column} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {bay,curtain,height as H,cassette} from './minerva-fit.js'
import {piercedPlan} from './slab.js'
import {squish} from './dili-common.js'
import {chair} from './hall-furniture.js'
import {pad,shelf} from './library-fixtures.js'
import {pot} from './sports-fixtures.js'
import {mirror,bar} from './training.js'
import {retreat} from './minerva-quiet.js'
import {breakfastBar,cafeSet,cookLine,refrigerator,stripCeiling,recycling,appliances,mint} from './shared-kitchen.js'

const L=-21.129,l=-11.319,r=-5.814,R=21.129,n=-1.134,z=1.296,m=.081
const Z=9.813,D=Z-z,split=7.061,west=10.7,east=13.252
const width=split-r,azure=0x829e9e
const signsOut={bg:'#533946',fg:'#fff3db'}
function walk(s,b,glass){
  const {k,q}=s
  const mitre=[s.uv(b.p(-29.586,-.861)),s.uv(b.p(-29.586,1.696))]
  const hall=[[west,n],...mitre,[east,n]]
  piercedPlan(s,hall,[],0,'polished',.251)
  s.base(hall,H,H+.133,milk,milk,true)
  lightGrid(s,west,east,-7.319,n,H,1,2,'panel')
  for(const x of [west,east])finishWall(s,[x,-7.397],[x,n],H)
  for(const [x,X] of [[L,l],[r,R]]){
    slab(s,x,X,n,z,'polished')
    liner(s,x,X,n,z,H)
    lightGrid(s,x,X,n,z,H,Math.round((X-x)/3.041),1,'panel')
  }
  const outer=finishWall(s,[L,z],[L,n],H,ochre)
  outer.l.panel([outer.w,-.177],[0,-.177],-.118,H+.215,'basalt')
  finishWall(s,[R,n],[R,z],H)
  for(const x of [l,r]){
    const [a,b]=x< -8?[[x,n],[x,z]]:[[x,z],[x,n]]
    glassWall(s,glass,a,b,H,[[(z-n)/2,1.867,x===l?'自习室   阅览室':'A 栋     南区']],{outdoor:true})
  }
  k.passage('Minerva · A west to east across the covered passage',q(-19.431,m),q(-12.862,m),
    q(-8.573,m,-.004),q(1.453,m),q(11.976,m),q(20.151,m))
  k.passage('Minerva · link from B into A',
    b.q(-25.884,.416),b.q(-29.512,.416),q(11.976,-5.151),q(11.976,m))
  k.flush('Minerva · A corridor and mitred connection')
}

function desk(g,x,z,a=0,double=false){
  const s=room(g,x,z,a),{post}=s,C=0x9cae94
  for(const j of signs){
    post(j*.633,0,.044,.544,.062,.768,milk)
    post(j*.636,.02,.06,.588,.02,.082,metal)
    post(j*.686,-.277,.046,.885,.651,1.393,C)
  }
  post(0,0,1.374,.721,.716,.782,pine)
  post(0,-.329,1.358,.066,.624,1.407,C)
  chair(s,0,.697,0,milk,true)
  if(double){
    post(0,-.729,1.374,.717,.716,.782,pine)
    for(const j of signs){
      post(j*.633,-.729,.044,.544,.062,.768,milk)
      post(j*.633,-.729,.061,.578,.012,.084,metal)
      post(j*.686,-.492,.046,.947,.651,1.393,C)
    }
    chair(s,0,-1.385,pi,milk,true)
  }
  for(const j of signs)post(j*.39,-.202,.132,.069,.779,.793,frame)
}
function study(s,glass){
  const g=room(s,L,n),{q,post,k}=g,W=l-L,d=6.247
  bay(g,glass,W,d,W-1.559,'A','自习室',null,[],{floor:'maple'})
  for(const v of [-.614,-2.364,-3.844,-5.612]){
    post(W/2,v,W-.636,.063,H-.071,H,white,white,0,true)
    for(let i=0;i<3;i++)g.diffuser(W*(i+.5)/3,v,H-.103,2.881,.098,3.661,H-.287,.987)
  }
  cassette(g,3.257,-d*.5)
  cassette(g,7.247,-d*.5)
  for(let j=0;j<4;j++){
    const x=1.949+j*1.621
    desk(g,x,-d+.737)
    desk(g,x,-.737,pi)
  }
  for(let i=0;i<2;i++)desk(g,3.531+i*1.754,-2.754,0,true)
  desk(g,.746,-3.147,pi/2)
  pot(g,.668,-4.547,1.272)
  post(W-.468,-d+.566,.569,.487,.012,.672,white)
  post(W-.47,-d+.561,.564,.486,.671,.692,metal)
  pad(g,5.253,-2.808,.786,0x677878)
  k.passage('Minerva · A study group to reading desks',q(W-1.559,-.933),q(W-1.539,-3.043),q(6.669,-3.151))
}

function banners(f,w){
  // A set of student reading banners, re-drawn with short book-related
  // phrases instead of copying the student illustrations in the album.
  const formats=['讀萬卷書','開卷有益','知行合一','學而時習','溫故知新','博文約禮','手不釋卷','書香滿園']
  const tones=['#b0c449','#4395af','#d39d63','#e77a62','#924e81','#4b88ae','#b56634','#72aaa3']
  for(let j=0;j<8;j++){
    const x=.489+j*.714,c=tones[j]
    f.bar(x-.329,x+.328,.283,2.183,j%3?0xe4e3d7:0xcae3e6,.047,.021)
    f.bar(x-.37,x+.37,2.187,2.207,0x765139,.069,.012)
    f.sign(x-.309,x+.309,.301,2.167,formats[j],'',{bg:c,fg:j%4?'#fffdf2':'#242e2d',vertical:true,serif:true},.084)
  }
}
function reading(s,glass){
  const f=room(s,l,z,pi),{k,post,q}=f,W=l-L
  const {left,right}=bay(f,glass,W,D,1.586,'A','阅览室',[3,4],
    [[.486,1.991,.648,3.273,1],[3.411,8.969,.664,3.272,4]],{floor:'polished',skin:white,tintFloor:0xf4ecde})
  for(const x of [.771,2.029,3.496,8.611])curtain(f,x,-D+.204,.731)
  pot(f,W-1.117,-D+1.047,1.076)
  cassette(f,4.453,-D*.513)
  // The shelves parallel to the reading table have a banner side and
  // a book side. Lower shelves divide the reading area at the window.
  shelf(f,[.443,-.418],[.443,-D+.841],6,.581)
  shelf(f,[W-.476,-D+.671],[W-.476,-.386],6,.59)
  banners(edge(f,[.822,-.457],[.822,-D+.914]),D-.937)
  for(const x of [2.451,W-2.651]){
    shelf(f,[x-1.193,-D+1.775],[x+1.19,-D+1.775],3,.63)
    for(const j of signs)f.post(x+.646*j,-D+1.775,.957,.546,1.119,1.223,0x78915d)
  }
  const a=W*.5,m=-3.628
  counterTable(f,a,m,1.713,4.934,.763,0xeac49e)
  for(const t of signs)for(let i=0;i<5;i++){
    const v=m-1.85+.931*i
    chair(f,a+t*1.239,v,-t*pi/2,milk,true)
    if(i===1||i===3)pad(f,a+t*.512,v,.767,i===1?0x4b7066:0x92805a)
  }
  for(let j=0;j<3;j++){
    const v=m-1.719+j*1.719
    post(a,v,.063,.074,.756,1.343,white)
    post(a,v,.142,1.56,1.296,1.37,white,white,0,true)
    f.diffuser(a,v,1.276,.098,1.45,1.198,.508,.425)
  }
  k.passage('Minerva · donated books and reading lamps',q(1.586,-1.109),q(2.19,-2.746),q(2.193,-5.542))
  k.flush('Minerva · A study and reading room')
}

function dance(s,glass){
  const f=room(s,split,z,pi),{k,q}=f,W=width
  const {right,left,entry}=bay(f,glass,W,D,1.863,'A','舞蹈室',[5,3],
    [[.818,6.239,.117,3.272,4],[7.883,12.563,.118,3.272,4]],{floor:'maple',skin:white})
  mirror(right,.224,D-.457,H-.123)
  bar(right,.36,D-.572)
  mirror(left,.163,D-.422,H-.121)
  bar(left,.359,D-.513)
  for(const x of [.742,6.219,7.917,12.39])curtain(f,x,-D+.287,.664)
  cassette(f,W*.5,-D*.344);cassette(f,W*.5,-D*.67)
  tv(f,6.583,-.604,1.484,2.19,pi,true)
  for(let i=0;i<3;i++){
    const x=W-1.44,z=-D+1.437+i*.716
    squish(f,x,z,.413,.771,.758,.776,[0x6e77aa,0x8f89ac,0x6f729c][i])
  }
  for(let i=0;i<3;i++)f.post(W-2.169,-D+1.104,.699,.662,.119*i,.112+.119*i,i===1?0xba9c88:0xbec4cb)
  k.passage('Minerva · mirrored dance studio',q(1.863,-.798),q(2.101,-4.136),q(6.834,-4.222),q(11.054,-3.267))
  k.flush('Minerva · South Wing studio, windows and practice barres')
}

function kitchen(s,glass){
  const f=room(s,R,z,pi),{k,q,post}=f,W=R-split
  const {left,right,entry}=bay(f,glass,W,D,5.733,'AG','共享厨房',null,
    [[.784,6.159,.825,2.861,4],[7.885,W-.836,.819,2.854,4]],{paint:mint,skin:white})
  stripCeiling(f,.129,W-.111,-D+.174,-.164,H-.153,4)
  cookLine(f,[W-.179,-D+.581],[W-.179,-.592],H-.177,false)
  breakfastBar(f,.815,-D+2.815,-pi/2)
  refrigerator(f,.666,-1.347,-pi/2)
  recycling(f,2.132,-.559)
  cafeSet(f,4.267,-3.118,.18)
  cafeSet(f,8.91,-4.532,.45)
  appliances(f,10.483,-.628,pi,2)
  const wall=edge(f,[W-.189,-D+.137],[.14,-D+.137])
  for(const x of [2.773,9.837]){
    const X=x+.631
    wall.bar(x-1.734,x+1.736,.671,.811,white,.402,.081)
    for(let i=-2;i<3;i++){
      column(wall.l,X+i*.253,.254,.074,.824,1.135,i%2?0xe0aa42:0x78a486,8,.057)
      column(wall.l,X+i*.253,.254,.036,1.114,1.198,0xcaa862,8)
    }
  }
  post(3.11,-D+.485,4.644,.238,2.921,3.14,white)
  post(3.11,-D+.591,4.52,.072,2.951,2.979,ink)
  k.passage('Minerva · AG kitchen to sink',q(5.733,-.95),q(6.038,-2.326),q(6.113,-5.432),
    q(6.686,-6.346),q(11.71,-6.361),q(12.23,-3.636))
  k.passage('Minerva · AG bar and fridge',q(5.733,-1.02),q(2.486,-1.55),q(1.615,-1.62),q(1.972,-3.865))
  k.flush('Minerva · AG appliances, wooden counter and table groups')
}

function washer(g,x,z,a){
  const f=room(g,x,z,a),{k,q,post}=f
  post(0,0,.764,.741,.243,1.164,0xa49d92)
  post(0,.012,.778,.761,1.144,1.208,0xcfcbc0)
  post(0,.382,.674,.038,1.012,1.131,frame)
  post(-.186,.409,.196,.029,1.042,1.099,0xcaccbd)
  post(.206,.407,.129,.031,1.059,1.111,0x313743)
  const arc=(i,r,d)=>q(r*Math.cos(pi*i/11),d,.688+r*Math.sin(pi*i/11))
  for(let i=0;i<22;i++){
    k.quad(arc(i,.309,.38),arc(i+1,.309,.38),arc(i+1,.276,.422),arc(i,.276,.422),0x505458)
    k.quad(arc(i,.278,.419),arc(i+1,.278,.419),arc(i+1,.24,.443),arc(i,.24,.443),ink)
    k.triangle(arc(i,.241,.444),arc(i+1,.241,.444),q(0,.449,.687),i<7?0x434a50:0x333538)
  }
}
function laundry(s,glass){
  const f=room(s,r,n),{k,q,post}=f,W=10.461,d=6.281
  const {entry}=bay(f,glass,W,d,8.948,'A','公共洗衣房',[4,2,'panel'],
    [[4.451,7.061,.956,2.739,3]],{floor:'polished',tintFloor:0xccc5b9,skin:white})
  for(const t of signs){
    const z=t>0?-d+.853:-.854,w=t>0?9.743:7.892
    post(.103+w/2,z,w,1.485,.014,.281,0x88877d,0xb7b1a0)
    post(.123+w/2,z+.718*t,w,.041,.239,.292,metal)
    for(let i=0;i<7;i++)washer(f,.969+i*1.049,z,t===1?0:pi)
    if(t===1)for(let i=0;i<3;i++){
      const x=7.994+i*.629
      post(x,z,.477,.42,.286,.349,white)
      post(x,z,.062,.073,.334,1.56,metal)
      post(x,z,.377,.276,1.215,1.627,white)
      post(x,z+.152,.298,.036,1.329,1.599,milk)
      beam(k,q(x-.138,z+.037,1.442),q(x-.176,z+.139,.402),.022,.023,white)
    }
  }
  for(let i=0;i<4;i++){
    const z=-1.32-i*1.197
    post(W/2,z,W-.117,.284,3.043,3.247,i%2?metal:0xb3afab,metal,0,true)
    for(let j=0;j<9;j++)post(.612+1.13*j,z,.029,.347,3.011,3.311,frame)
  }
  for(let i=0;i<3;i++)post(W/2,-3.241+i*.179,W-.101,.083,2.873,2.949,i===0?0x973a21:milk)
  k.passage('Minerva · A laundry',q(8.948,-.878),q(8.948,-3.178),q(1.604,-3.117))
  k.flush('Minerva · common laundry and exposed ducts')
}

function rest(s,glass){
  const f=room(s,4.647,n),{post,q}=f,W=west-4.647,D=6.213
  slab(f,0,W,-D,0,'porcelain')
  liner(f,0,W,-D,0,H,0xdfdfd6)
  lightGrid(f,.18,W-.14,-D+.131,-.157,H,3,2,'strip')
  finishWall(f,[0,0],[0,-D],H)
  glassWall(f,glass,[0,-D],[W,-D],H)
  for(const x of [1.567,4.341]){
    const z=-3.782
    counterTable(f,x,z,1.414,.824,.741,0xde7e29)
    for(const i of signs)for(const j of signs)chair(f,x+i*.36,z+j*.782,j>0?0:pi,0xef8c29)
  }
  pot(f,.751,-D+.741,1.199)
  f.k.passage('Minerva · A common space',q(W/2,1.215),q(W/2,-5.344))
  const w=5.074
  retreat(room(s,east,n),glass,w,6.182,'A')
  const end=volume(s,(east+w+R)/2,-4.209,R-east-w,6.144,-.039,H+.162,'basalt')
  end[1].panel(.006,end[1].w-.005,0,H,0xfaf3e5,.056)
  end[1].sign(.352,2.286,1.273,1.869,'A   南区','SOUTH WING',signsOut,.092)
  s.k.flush('Minerva · South Wing common room and tatami')
}
export function minervaA(a,b,g){
  const s=room(a.s,0,0,0,datum),{k}=s,glass=[]
  k.art.area('Minerva · A hall',.771)
  walk(s,b.s,glass)
  study(s,glass)
  reading(s,glass)
  dance(s,glass)
  kitchen(s,glass)
  laundry(s,glass)
  rest(s,glass)
  // The lift opens into the sheltered gallery west of A. Stay outside
  // the railing on the open side of the portico, then turn into the gap.
  k.passage('Minerva · upper lift gallery to A across the passage',
    g.q(21.681,40.376,.146),g.q(26.375,40.338,.124),g.q(26.516,43.026,.124),
    s.q(-19.568,10.661,-.037),s.q(-8.547,10.676,-.037),s.q(-8.547,.081,-.004))
  entranceGlass(k,glass,'Minerva · shared valley windows and A entrances')
  k.art.area('Northern residences')
}
