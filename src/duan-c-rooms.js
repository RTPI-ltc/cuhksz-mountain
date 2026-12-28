// C101–C104 follow the room roster on the college site. Music, games
// and lounge use VR 281–283 for the relationship between door and windows.
import {pi,signs} from './site.js'
import {music} from './duan-music.js'
import {room,white} from './community-rooms.js'
import {edge,milk,frame,metal} from './envelope.js'
import {chair} from './hall-furniture.js'
import {pad} from './library-fixtures.js'
import {loungeRoom} from './duan-studio.js'
import {squish} from './dili-common.js'
import {games} from './duan-games.js'
import {mirror,bar} from './training.js'
import {finishWall,liner,lightGrid,woodDoor,counterTable,tv,sill,graphite,glassWall} from './north-rooms.js'

const H=3.402,cream=0xf4ece0
function drape(s,x,z,h,c,r=.238){
  for(let j=0;j<9;j++){
    const u=x+(j-4)*r*.25
    s.post(u,z+.027*(j%2),r*.269,.104,.084,h,j%2?c:c-0x0b0909)
  }
}
function dance(s,panes){
  const x=-6.368,X=1.813,z=1.225,Z=5.834
  woodDoor(s,panes,[X,z],[x,z],H,-x-2.521,'C104','舞蹈室',milk)
  const back=edge(s,[X,Z],[x,Z]),w=X-x
  const side=edge(s,[x,Z],[x,z])
  sill(side,panes,.251,2.219,.069,3.283,2)
  side.bar(.234,2.264,2.211,2.266,frame,.137,-.069)
  side.bar(.001,.25,.011,H,white,.151,-.128)
  side.bar(2.233,side.w,.003,H,white,.156,-.128)
  side.bar(.231,2.265,3.282,H,white,.177,-.093)
  side.bar(.281,2.197,.011,.093,graphite,.141,-.067)
  const east=finishWall(s,[X,z],[X,Z],H,white)
  mirror(east,.026,4.515,3.163)
  bar(east,.16,4.331)
  east.bar(.124,4.393,1.116,1.168,0xeac295,.056,.617)
  for(const u of [.306,2.316,4.259])east.bar(u-.023,u+.019,.931,1.176,metal,.052,.609)
  for(const [u,v] of [[.01,.631],[2.91,5.079],[7.32,w]]){
    back.bar(u,v,-.116,H,white,.177,-.13)
    back.l.panel([v,-.14],[u,-.14],0,H,'basalt')
  }
  for(const [u,v] of [[.631,2.91],[5.079,7.32]]){
    sill(back,panes,u,v,.082,3.357,2)
    back.bar(u,v,2.124,2.176,frame,.154,-.079)
    back.bar(u,v,.005,.087,graphite,.177,-.104)
    back.bar(u,v,3.356,H,white,.177,-.104)
    drape(s,X-(u<1?u+.064:v-.064),Z-.246,H,0x999493,.289)
  }
  tv(s,-2.191,5.697,1.824,1.178,pi)
  slabDance(s,x,X,z,Z)
  for(let i=0;i<2;i++){
    const u=-4.794+i*.714
    squish(s,u,5.096,.371,.716,.716,.714,i?0x454858:0x696981)
    for(const j of [0,1])squish(s,-5.692,4.01+i*.459,.19+j*.236,.593,.519,.331,
      [0x57595b,0xededeb,0xc78d2e,0x393c42][i+2*j])
  }
  s.post(.706,5.33,.341,.383,.025,.534,milk)
  s.k.passage('Duan C104 · bar and mirror',s.q(-2.034,.036),s.q(-2.034,z),s.q(-2.034,3.456,.013),s.q(.234,3.442,.013))
}
function slabDance(s,x,X,z,Z){
  const {post}=s
  liner(s,x,X,z,Z,H)
  s.patch((x+X)/2,(z+Z)/2,X-x-.101,Z-z-.127,'blondeOak',.013)
  for(const v of [1.88,2.981,4.076,5.151]){
    post(-2.121,v,6.851,.077,H-.046,H+.009,milk)
    s.diffuser(-2.121,v,H-.056,6.834,.049,4.834,H-.123,.728)
  }
  post(-2.272,3.486,.956,.899,H-.104,H-.035,white)
  for(let i=0;i<11;i++)post(-2.269,3.23+i*.05,.614,.027,H-.121,H-.091,metal)
}
// Three individual glazed booths are shown on the college poster.
// Their location on the south side of the C hallway is an estimate.
function boothGraphics(k){
  const field=k.art.illustration('Duan · blue waves and sunflowers',512,160,(c,w,h)=>{
    c.fillStyle='#b9e1f0';c.fillRect(0,0,w,h)
    for(let i=0;i<8;i++){
      c.fillStyle=['#3c77a8','#7bb1cf','#4e85b5'][i%3]
      c.beginPath();c.moveTo(0,h)
      for(let x=0;x<=w;x+=4)c.lineTo(x,52+11*i+23*Math.sin(.035*x+i*.124))
      c.lineTo(w,h);c.fill()
    }
    for(let j=0;j<6;j++){
      c.save();c.translate(59+76*j,j%2?79:114)
      for(let i=0;i<11;i++){
        c.rotate(pi*2/11)
        c.beginPath();c.ellipse(0,23,7,19,0,0,pi*2);c.fillStyle=i%2?'#f8be44':'#ffef90';c.fill()
      }
      c.fillStyle='#86573d';c.beginPath();c.arc(0,0,16,0,pi*2);c.fill();c.restore()
    }
  })
  const panel=k.art.illustration('Duan · career practice screen',256,384,(c,w,h)=>{
    c.fillStyle='#dae2ee';c.fillRect(0,0,w,h)
    c.fillStyle='#263554';c.textAlign='center'
    c.font='bold 23px sans-serif';c.fillText('AI 大模型',128,44);c.fillText('就业力提升平台',128,77)
    for(let j=0;j<4;j++)for(let i=0;i<2;i++){
      const x=12+119*i,y=109+58*j
      c.fillStyle='#eff4f9';c.fillRect(x,y,111,49)
      c.fillStyle=['#5286c2','#d2a656','#8363b7'][(i+2*j)%3]
      c.beginPath();c.arc(x+85,y+23,11,0,pi*2);c.fill()
      c.fillStyle='#7b8ca2';c.fillRect(x+11,y+17,48,6);c.fillRect(x+11,y+29,24,3)
    }
  })
  return {field,panel}
}
function pods(s,glass){
  const {field,panel}=boothGraphics(s.k)
  for(let i=0;i<3;i++){
    const X=12.359-i*3.454,u=X-1.727
    const label='ABC'[i]
    const e=glassWall(s,glass,[X,1.228],[X-3.447,1.228],3.193,[[1.721,1.106,'AI 互动空间  '+label]])
    const {post}=s
    for(const t of signs){
      const a=t>0?.074:2.364
      e.bar(a,a+.99,.902,1.713,0xdedcdd,.061,-.029)
      field([[a,.036],[a+.996,.036],[a+.996,.362],[a,.362]].map(([u,h])=>e.l.q(u,.041,h)))
      e.sign(a+.017,a+.954,1.032,1.174,'永平书院  Duan Family College','',{fg:'#684358'},.053)
    }
    // Letter flag is visible from the corridor. A small screen faces
    // the seated visitor. Leave the folded door and approach clear.
    e.bar(.267,.751,2.076,2.559,milk,.073,.039)
    e.sign(.28,.742,2.085,2.547,label,'',{fg:'#3e315e',bg:'#fdf9f1'},.122)
    post(X-.033,3.555,.122,4.641,-.028,H+.063,0xe8ac32)
    post(u,5.819,3.458,.133,-.041,H,cream)
    const front=edge(s,[X-3.464,5.929],[X,5.929])
    front.panel(0,front.w,.017,H,'basalt')
    front.reveal(.438,2.88,.314,3.036,.101,0x87a4b2,frame,2,.099)
    counterTable(s,u,4.93,2.19,.913,.751,0xe2c281)
    chair(s,u,4.121,pi,graphite)
    post(u,5.135,.312,.193,.756,.787,metal)
    post(u,5.154,.042,.051,.787,1.423,metal)
    post(u,5.111,.559,.063,.843,1.657,white)
    panel([[.245,.889],[-.245,.889],[-.245,1.61],[.245,1.61]].map(([x,h])=>s.q(u+x,5.069,h)))
    pad(s,u+.721,4.838,.761,0x426895)
    liner(s,X-3.426,X-.064,1.229,5.818,3.193,white)
    lightGrid(s,X-3.418,X-.061,1.274,5.666,3.19,1,2,'panel')
    s.k.passage('Duan · AI '+label,s.q(u,.041),s.q(u,1.228),s.q(u,3.129))
  }
}
export function cRooms(s,glass){
  const {post,k,q}=s
  for(const x of [-6.368,-2.113,5.112,12.357])post(x,-4.45,.087,6.633,-.054,4.143,cream)
  // Side lining is inside the structural dividing walls.
  music(s,glass)
  games(s,glass)
  loungeRoom(s,glass)
  k.flush('Duan C · upright piano, guitars, pool and lounge')
  dance(s,glass)
  pods(s,glass)
  post(-6.389,.031,.133,2.561,-.014,H+.084,white)
  liner(s,-6.39,12.38,-1.186,1.252,H)
  lightGrid(s,-6.293,12.297,-1.097,1.165,H,7,1,'panel')
  k.passage('Duan C · long gallery',q(11.128,.041),q(10.632,.041),q(7.178,.041),q(6.571,.041),q(3.724,.041),q(-.607,.041),q(-2.034,.041),q(-4.823,.041))
  k.flush('Duan C · dance studio and booth openings')
}
