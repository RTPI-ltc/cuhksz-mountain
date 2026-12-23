// C101–C104 follow the room roster on the college site. Music, games
// and lounge use VR 281–283 for the relationship between door and windows.
import {pi,signs} from './site.js'
import {room,white,ink,piano} from './community-rooms.js'
import {edge,milk,frame,metal} from './envelope.js'
import {chair} from './hall-furniture.js'
import {pot,analogClock} from './sports-fixtures.js'
import {lounge,pad} from './library-fixtures.js'
import {beam,column,downlight} from './spatial.js'
import {squish} from './dili-common.js'
import {flowers} from './dili-quiet.js'
import {snookerTable} from './shaw-commons.js'
import {mirror,bar} from './training.js'
import {finishWall,liner,lightGrid,woodDoor,counterTable,roundTable,tv,pine,sill,graphite,glassWall} from './north-rooms.js'

const H=3.402,z=-1.165,Z=-7.756,cream=0xf4ece0,charcoal=0x3a3738
function drape(s,x,z,h,c,r=.238){
  for(let j=0;j<9;j++){
    const u=x+(j-4)*r*.25
    s.post(u,z+.027*(j%2),r*.269,.104,.084,h,j%2?c:c-0x0b0909)
  }
}
function trim(e,x,X,h=H){
  e.panel(x,X,.123,h-.011,'acousticOak',.056)
  e.bar(x,X,.008,.135,0x695748,.033,.013)
}
function row(s,glass,x,X,number,title,door,windows,wood=true){
  const {q,k}=s,w=X-x
  const e=woodDoor(s,glass,[x,z],[X,z],H,door-x,number,title)
  const back=edge(s,[x,Z],[X,Z]),sides=[edge(s,[x,z],[x,Z]),edge(s,[X,Z],[X,z])]
  if(wood){
    const inner=edge(s,[X,z-.082],[x,z-.082])
    trim(inner,.012,X-door-.739);trim(inner,X-door+.739,w-.012)
    for(const e of sides)trim(e,.047,e.w-.044)
  }
  function solid(a,b,h,t){
    back.bar(a,b,h,t,wood?pine:white,.181,-.148)
    if(h<.4&&t>=H&&wood)trim(back,a,b)
    back.panel(a,b,h,t,wood?pine:cream,.034)
    back.l.panel([b,-.158],[a,-.158],h,t,'basalt')
  }
  let a=0
  for(const [u,v] of windows){
    solid(a,u,-.044,H)
    solid(u,v,-.034,.109)
    solid(u,v,3.26,H)
    sill(back,glass,u,v,.109,3.271,2)
    back.bar(u,v,2.064,2.108,graphite,.152,-.076)
    a=v
  }
  solid(a,w,-.044,H)
  liner(s,x+.046,X-.046,Z+.033,z-.023,H,number==='C102'?charcoal:milk)
  s.patch((x+X)*.5,(Z+z)*.5,w-.113,z-Z-.109,wood?'officeCarpet':'porcelain',.014,wood?0xe6e4e2:0xffffff)
  k.passage('Duan '+number+' · from east gallery',q(door,.041),q(door,z),q(door,-2.427,.014))
  return {f:room(s,x,0),w,back,left:sides[0],right:sides[1],front:e}
}
function guitar(s,x,z,scale=1){
  const f=room(s,x,z),{post}=f
  squish(f,0,0,.296,.383,.127,.449,0xac602c)
  squish(f,0,-.002,.491,.294,.126,.316,0xc47733)
  post(0,.011,.057,.051,.492,1.058*scale,0x583323)
  post(0,.008,.083,.044,1.024*scale,1.166*scale,0x784529)
  column(room(f,0,0),0,.062,.025,.296,.341,0x441e10)
  squish(f,0,.059,.431,.113,.014,.104,charcoal)
  for(const i of signs){
    for(let j=0;j<3;j++)post(.045*i,.013,.043,.014,1.041+j*.041,1.058+j*.041,milk)
    beam(f.k,f.q(0,-.077,.292),f.q(.199*i,.059,.026),.024,.023,ink)
  }
  for(const i of [-1,0,1])post(.014*i,.076,.004,.004,.301,1.061,0xf5d695)
}
function picture(e,x,y,n=0){
  e.bar(x-.221,x+.221,y-.313,y+.313,ink,.068,.052)
  e.panel(x-.186,x+.186,y-.28,y+.28,milk,.126)
  const g=e.l
  const colours=[0x365c4c,0x973839,0xcb7731,0x285571]
  e.panel(x-.154,x+.147,y-.205,y+.203,colours[n%4],.133)
  for(let i=0;i<4;i++){
    const u=x-.137+i*.069
    g.post(u,.141,.045,.011,y-.177,y-.151+((n+i*7)%6)*.058,0xf8e6b4)
  }
}

function music(s,panes){
  const {f,w,left,right}=row(s,panes,-6.368,-2.113,'C101','音乐室',-4.823,[[1.056,3.143]])
  const {post}=f
  const wine=0x8c3821
  for(const a of [.982,3.231])drape(f,a,-7.521,H,wine,.257)
  for(const x of [1.085,3.067])post(x,-7.376,.144,.035,1.218,1.369,0xd39a45)
  piano(f,.399,-3.849,-pi/2,0x201f25)
  post(.39,-3.849,.663,1.581,1.245,1.295,0x282a50)
  post(.707,-3.857,.036,1.458,1.159,1.269,0x2b3357)
  post(.736,-3.857,.027,1.471,1.143,1.174,0xceb987)
  analogClock(left,2.658,2.53,.188)
  for(let j=0;j<4;j++)picture(left,4.131+j*.601,2.076,j)
  guitar(f,.453,-5.168)
  guitar(f,.441,-5.714)
  post(.491,-6.276,.379,.506,.026,.534,ink)
  post(.693,-6.271,.033,.428,.083,.409,0x636568)
  for(const l of [1,2,3])chair(f,w-.44,-1.476-l*.578,pi/2,graphite)
  roundTable(f,w-.76,-6.098,.466,.991,0x473626)
  for(const i of signs){
    const v=-6.092+.801*i
    column(f,w-.707,v,.041,.095,.636,graphite)
    column(f,w-.707,v,.273,.636,.708,white)
    column(f,w-.707,v,.249,.039,.072,ink)
    post(w-.708,v+.182*i,.388,.08,.686,1.048,milk)
  }
  post(3.907,-4.631,.367,.393,.027,.491,white)
  for(const u of [.733,3.534]){
    post(u,-4.438,.158,6.192,H-.035,H,graphite)
    for(let j=0;j<4;j++)downlight(f,u,-2.316-j*1.404,H-.035,.064,2.43,3.181,.59)
  }
  for(const v of [-3.138,-5.743])downlight(f,1.944,v,H,.596,3.76,H-.221,1.1)
  right.bar(4.325,4.502,1.129,1.316,milk,.046,.059)
  s.k.passage('Duan C101 · upright piano',f.q(1.545,-2.448,.014),f.q(1.804,-3.884,.014),f.q(2.12,-6.267,.014))
}

function games(s,panes){
  const {f,back,right,left,w}=row(s,panes,-2.113,5.112,'C102','休闲游戏室',-.979,[[2.061,3.698]])
  const {post}=f
  snookerTable(room(f,3.246,-4.639,pi/2,.018))
  back.bar(1.983,3.732,2.445,3.266,white,.072,.113)
  back.bar(2.018,3.717,2.423,2.474,metal,.066,.199)
  roundTable(f,1.276,-6.737,.532,.975,0x573d26)
  for(const i of signs)chair(f,1.268+.779*i,-6.684,-pi/2*i,milk)
  post(.683,-4.488,.875,.893,.025,.889,0xb79468)
  post(.697,-4.479,.816,.826,.876,.925,pine)
  // A wall of cubbies, hand chalk, cue rack, and three match prints.
  for(let j=0;j<=9;j++)post(w-.306,-6.997+.577*j,.454,.038,.028,2.661,0x93633d)
  for(let j=0;j<=5;j++)post(w-.31,-4.406,.456,5.266,.026+.514*j,.067+.514*j,0xb6854e)
  for(let j=0;j<12;j++){
    const x=w-.344,v=-6.741+(j*7%9)*.577,b=.069+((j*11)%5)*.514
    if(j%2)post(x,v,.208,.18,b,b+.314,0x3e3e39)
    else squish(f,x,v,b+.145,.286,.293,.273,j%4?0xd99957:0xe1ccb1)
  }
  for(let i=0;i<3;i++)picture(left,2.191+i*1.242,2.179,i+1)
  counterTable(f,5.124,-2.092,2.813,.789,.766,pine)
  for(let i=0;i<3;i++)chair(f,4.164+.913*i,-2.782,pi,charcoal)
  post(2.948,-1.442,1.022,.277,.031,.201,0x79532c)
  for(let i=0;i<6;i++)column(f,2.619+i*.13,-1.401,.019,.146,1.556+i*.021,i%2?0xa47846:ink,6,.009)
  const inner=edge(f,[w,-1.276],[0,-1.276])
  analogClock(inner,4.843,2.471,.166)
  for(const j of signs){
    post(3.594,-4.463+j*3.013,w-.309,.218,3.187,H,0xefc98b)
    post(3.594+j*3.401,-4.465,.223,6.239,3.187,H,0xefc98b)
    f.diffuser(3.581,-4.464+j*3.029,3.17,w-.349,.068,4.986,3.161,.824)
    f.diffuser(3.594+j*3.403,-4.462,3.17,.064,6.128,4.882,3.164,.77)
  }
  for(let j=0;j<4;j++)for(const v of [-3.391,-5.584])downlight(f,1.217+j*1.596,v,H,.062,3.49,3.159,.57)
  s.k.passage('Duan C102 · cue side',f.q(1.134,-2.455,.014),f.q(2.376,-3.11,.014))
}

function loungeRoom(s,panes){
  const {f,w,left,right}=row(s,panes,5.112,12.357,'C103','活动室',10.521,
    [[.491,2.395],[4.196,6.558]],false)
  const {post}=f
  const green=0x326448,blue=0x495d63
  // Light fabric on the two folding picnic tables by the windows.
  for(const x of [1.791,5.546]){
    counterTable(f,x,-6.225,.86,2.077,.697,0x956842)
    post(x,-6.226,.963,2.194,.683,.714,0xe5e8db)
    for(const i of signs){
      post(x+i*.482,-6.227,.021,2.216,.206,.709,0xbec8c1)
      for(let j=0;j<6;j++)post(x+i*.497,-7.147+j*.372,.021,.037,.211,.698,0xb0bab4)
      for(const j of signs){
        const u=x+i*.952,v=-6.194+j*.538
        chair(f,u,v,-pi/2*i,0xffedce,true)
        post(u+i*.246,v,.094,.432,.553,.71,0xe6cfaa)
      }
    }
  }
  pot(f,3.292,-6.846,1.648)
  pot(f,.571,-4.712,.98)
  pot(f,4.48,-1.728,1.254)
  tv(f,w-.499,-3.991,1.534,1.453,pi/2,true)
  lounge(f,.623,-2.36,1.452,pi/2,blue)
  lounge(f,.623,-3.885,1.473,pi/2,blue)
  roundTable(f,3.133,-2.839,.474,.721,0xac6a48)
  for(let j=0;j<3;j++){
    const a=2*pi*j/3
    chair(f,3.122+.849*Math.cos(a),-2.85+.863*Math.sin(a),a-pi/2,0x43352e,true)
  }
  flowers(f,3.167,-2.903,.724,0xe2bd6f)
  post(w-.557,-1.881,.791,1.029,.015,1.913,graphite)
  post(w-.957,-1.942,.046,.029,1.122,1.586,metal)
  const inner=edge(f,[w,-1.263],[0,-1.263])
  for(let j=0;j<4;j++)picture(inner,2.994+j*.788,2.108,j)
  for(let j=0;j<3;j++)picture(left,1.363+j*.964,2.216,j)
  right.bar(2.74,5.019,.683,.737,green,.147,.019)
  for(let j=0;j<6;j++)post(w/2,-2.187-j*.896,w-.139,.018,H-.035,H+.017,0xb1b3b3)
  for(const x of [1.928,5.176]){
    post(x,-4.562,2.367,2.917,H-.067,H,0xe0dbcc)
    f.diffuser(x,-4.56,H-.086,2.299,2.852,5.964,3.242,1.291)
  }
  s.k.passage('Duan C103 · lounge',f.q(5.409,-2.422,.014),f.q(4.79,-4.399,.014),f.q(3.708,-4.482,.014))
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
  for(const x of [-6.368,-2.113,5.112,12.357])post(x,-4.45,.087,6.633,-.054,H+.098,cream)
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
  k.passage('Duan C · long gallery',q(14.776,.041),q(10.557,.041),q(-.91,.041),q(-4.823,.041))
  k.flush('Duan C · dance studio and booth openings')
}
