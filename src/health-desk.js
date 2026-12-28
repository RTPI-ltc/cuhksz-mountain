// Public surfaces seen from the waiting room of the upper station.
// No provider names, patient information, prices, schedules or medical
// directions are reproduced. The rows on the display are representative.
import {pi,signs} from './site.js'
import {room,ink} from './community-rooms.js'
import {edge,metal,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {squish} from './dili-common.js'

const wall=0xf4f7ed,ash=0xe6d6ac,casing=0xcab783,cream=0xf9f6e8
const plum=0x542957,black=0x201c21,H=3.409
const label={bg:'#542957',fg:'#fffaf4'}
function placard(e,x,y,name){
  e.bar(x-.15,x+.15,y-.045,y+.137,wall,.023,.01)
  e.sign(x-.145,x+.145,y+.017,y+.134,name,'',label,.037)
  for(let j=-3;j<=3;j++)e.bar(x+j*.022,x+j*.022+.011,y-.022,y-.009,0x867682,.012,.036)
}
function paper(e,x,y,w=.337,h=.451){
  e.bar(x-w/2,x+w/2,y,y+h,0xfffdf5,.027,.016)
  e.bar(x-w/2,x+w/2,y+h-.043,y+h,plum,.023,.033)
  for(let i=0;i<6;i++){
    const v=y+.043+i*(h-.118)/6
    e.bar(x-w*.413,x+w*(i%2?.289:.411),v,v+.011,0x9d9694,.012,.045)
  }
}
function screen(e,glass,a,b,y,Y,z=0){
  const p=(u,v)=>e.l.q(u,z,v)
  glass.push([p(a,y),p(b,y),p(b,Y),p(a,Y)])
}
function wallRun(e,a,b,h=H){
  e.bar(a,b,.004,h,wall,.088,-.088)
  e.bar(a,b,.052,.917,ash,.021,-.014)
  e.bar(a,b,.011,.059,black,.017,.004)
  e.bar(a,b,.91,.956,black,.014,.005)
}
function jambs(e,a,b,y=2.548){
  for(const v of [a,b])e.bar(v-.038,v+.038,0,y+.073,casing,.193,-.118)
  e.bar(a-.038,b+.038,y,y+.062,casing,.212,-.133)
  e.bar(a-.055,b+.059,y+.062,H+.044,wall,.117,-.101)
}

function lightBoard(e){
  const {q,k}=e.l
  const board=k.art.illustration('Minerva · upper clinic display',1024,292,(c,w,h)=>{
    c.fillStyle='#17171b';c.fillRect(0,0,w,h)
    c.fillStyle='#ff9487'
    c.font='600 58px "PingFang SC", sans-serif';c.textAlign='center'
    c.fillText('香港中文大学（深圳）社康站',w*.5,71,w*.949)
    c.strokeStyle='#b05f51';c.lineWidth=2
    for(let j=0;j<5;j++){
      c.beginPath();c.moveTo(39,100+42*j);c.lineTo(w-39,100+42*j);c.stroke()
    }
    for(const x of [39,267,629,788,w-39]){
      c.beginPath();c.moveTo(x,100);c.lineTo(x,268);c.stroke()
    }
    c.font='bold 27px "PingFang SC",sans-serif'
    for(const [j,title] of ['项目','挂号','药房','候诊'].entries()){
      const y=131+42*j
      c.fillText(title,149,y)
      if(!j){c.fillText('服务窗口',446,y);c.fillText('楼层',708,y);c.fillText('区域',887,y);continue}
      c.fillText(['','挂号窗口','取药窗口','候诊区'][j],448,y)
      c.fillText('B2',708,y);c.fillText('上园',886,y)
    }
    c.fillStyle='rgba(20,15,15,.38)'
    for(let i=2;i<h;i+=4)c.fillRect(0,i,w,1)
  })
  board([q(.247,.109,2.071),q(3.065,.109,2.071),q(3.065,.109,2.914),q(.247,.109,2.914)])
}

export function registration(s,glass){
  const e=edge(s,[1.776,3.039],[-1.548,3.039])
  const {k,post}=s
  e.bar(0,e.w,.017,.938,ash,.383,-.364)
  e.bar(.128,e.w-.143,0,.071,black,.286,-.235)
  e.bar(.053,e.w-.043,.905,.981,0xd7d4bd,.646,-.533)
  for(const u of [.071,e.w-.056]){
    e.bar(u-.071,u+.068,0,H+.015,wall,.43,-.287)
    e.bar(u-.071,u+.068,0,.062,black,.501,-.321)
  }
  e.bar(.128,e.w-.109,1.968,H,wall,.13,-.094)
  for(const u of [.207,3.076])e.bar(u-.034,u+.033,.967,2.007,0x544942,.194,-.115)
  e.bar(.209,3.083,1.994,2.934,black,.21,-.124)
  lightBoard(e)
  screen(e,glass,.212,3.051,1.091,2.029,.013)
  e.sign(2.077,2.7,1.575,1.87,'挂号','Registration',{fg:'#4a2147'},.03)
  e.sign(.253,.671,1.587,1.939,'微信扫码','优先',{fg:'#413645',bg:'#fafaf6'},.062)
  e.sign(.869,2.957,1.266,1.458,'急 危 重 症 优 先 诊 疗 付 费','',{fg:'#5f345e'},.051)
  for(const x of [.431,.771]){
    paper(e,x,.986,.32,.307)
    e.bar(x-.151,x+.15,1.248,1.284,0x748fa5,.011,.051)
  }
  // A real recess behind the transparent transaction window.
  post(.128,4.586,3.236,.096,.002,H,0xe4e8d6)
  post(.122,3.865,3.401,1.56,2.921,3.422,wall,wall,0,true)
  for(const x of [1.695,-1.431])post(x,3.801,.19,1.591,.015,H,wall)
  for(const x of [-.598,.833]){
    post(x,3.647,.54,.083,1.023,1.321,ink)
    post(x,3.713,.063,.145,.927,1.165,frame)
    post(x,3.96,1.397,.567,.932,.992,ash)
    post(x,4.447,.913,.055,1.119,1.854,cream)
    for(let i=-1;i<=1;i++)post(x+i*.253,4.404,.196,.038,1.313,1.649,i?0xdbd0ac:0xbaccc3)
  }
  post(.054,3.144,.167,.148,.988,1.159,0xf6fbf6)
  post(.054,3.129,.112,.133,1.151,1.203,metal)
  // Perforated timber leaf beside the dispensary.
  const a=edge(s,[-1.551,2.898],[-3.991,2.898])
  jambs(a,0,1.039,2.04)
  wallRun(a,1.076,2.461)
  placard(a,1.274,1.849,'药房')
  paper(a,1.383,1.131,.411,.566)
  post(-2.443,3.356,.055,.868,.023,2.025,0x746047)
  for(let j=0;j<12;j++)post(-2.396,3.392,.011,.719,.951+j*.075,.968+j*.075,0xbba97f)
  for(let j=0;j<11;j++)post(-2.396,3.066+j*.066,.018,.016,.93,1.866,0xa99674)
  post(-2.03,4.702,1.966,.077,.007,H,wall)
  post(-2.796,3.782,.091,1.831,.017,H,ash)
  post(-2.081,4.013,.746,.411,.047,.917,ash)
  post(-2.08,3.847,.771,.159,.911,.977,whiteStone)
  // The lit passage left of the window is the public approach.
  const b=edge(s,[1.778,4.742],[1.778,3.058])
  wallRun(b,0,b.w);placard(b,.736,2.001,'挂号处')
  for(const y of [2.173,2.245])post(2.707,2.733,.33,.062,y,y+.028,metal)
  post(2.707,2.733,.36,.074,2.195,2.306,0x1f5647)
  post(2.707,2.733,.015,.022,2.301,H,metal)
  k.flush('Minerva · registration, dispensary and display board')
}
const whiteStone=0xe6e4d6

function leftSide(s,glass){
  const {post}=s
  const e=edge(s,[-2.271,2.913],[-2.271,-4.972])
  wallRun(e,1.526,3.096)
  jambs(e,3.1,4.004)
  wallRun(e,4.007,4.301)
  jambs(e,4.298,5.973)
  wallRun(e,5.977,7.892)
  for(const [u,v] of [[3.109,4.001],[4.299,5.969]]){
    screen(e,glass,u,v,2.014,2.522,-.015)
    e.bar(u,v,1.979,2.059,0x9c927a,.105,-.057)
  }
  placard(e,2.824,2.013,'雾化室')
  placard(e,6.271,1.947,'换药室')
  paper(e,6.329,1.294,.411,.527)
  e.bar(6.546,7.461,1.015,2.326,0xaac2be,.112,.001)
  e.bar(6.551,7.454,1.958,2.012,metal,.125,.016)
  e.bar(6.931,6.982,1.006,2.336,metal,.117,.015)
  // Inner room partitions stop at the depth visible through the doors.
  // The hillside rises behind the last frosted pane. End the usable
  // room at the solid partition instead of taking the floor into the bank.
  post(-4.317,-.123,.097,5.984,.012,H,wall)
  post(-3.302,-.126,2.103,6.011,2.956,3.132,wall,wall,0,true)
  for(const v of [1.4,-.153,-1.261,-3.054])post(-3.292,v,2.07,.09,.018,H,wall)
  post(-2.381,-4.014,.109,1.987,.013,H,wall)
  for(const v of [.727,-.759,-2.133])post(-3.939,v,.471,.863,.067,.783,ash)
  post(-3.034,-.971,1.069,.081,.028,2.041,0xd6c18f)
  post(-2.614,-.884,.116,.127,.963,1.021,bronze)
  post(-3.955,-2.231,.426,1.123,.796,1.934,0x759590)
  for(const y of [1.217,1.608])post(-3.707,-2.226,.042,1.146,y,y+.051,whiteStone)
  // Side column and adjacent steel bench.
  post(-2.243,.762,.195,1.051,.013,H,ash)
  post(-2.228,.763,.216,1.079,.011,.059,ink)
  const c=edge(s,[-2.146,1.282],[-2.146,.245])
  c.bar(.206,.901,.093,1.975,0xc1ad78,.013,.005)
  c.bar(.219,.888,.106,1.958,ash,.016,.011)
  c.bar(.354,.696,1.403,1.681,0xfffbea,.017,.025)
  c.bar(.381,.668,1.584,1.653,0xb6291a,.011,.044)
  for(const u of [.387,.448,.515,.621])c.bar(u,u+.021,1.452,1.533,u>.5?0xdbbc14:ink,.009,.046)
  c.bar(.785,.872,.18,.276,frame,.019,.034)
  post(-2.081,1.359,.486,.107,.196,.259,metal)
  for(let j=0;j<2;j++){
    const v=1.689+j*.532
    post(-2.168,v,.496,.495,.446,.504,metal)
    post(-2.393,v,.073,.493,.453,.938,0x737c7b)
    for(const x of [-2.326,-2.016])post(x,v,.05,.05,.018,.459,frame)
  }
  post(-3.405,1.891,1.214,.702,.073,.557,0x8dabab)
  post(-3.395,1.602,1.211,.149,.445,.976,0xa7bbbb)
}

const bronze=0x7b694e
function broadLeaves(s,x,z,h,size=1){
  const f=room(s,x,z),{k,q}=f
  column(f,0,0,.137,.01,.223,0xf5f1dd,14,.177)
  for(let j=0;j<4;j++)column(f,0,0,.152+j*.011,.068+j*.047,.077+j*.047,0xbbb9a3,14)
  column(f,0,0,.16,.225,.239,0x564232,14)
  for(let i=0;i<25;i++){
    const a=2.4*i,u=Math.sin(a),v=Math.cos(a),w=size*(.321-.004*i)
    const y=.363+.037*i,R=.069+.036*Math.sin(1.7*i)**2
    const p=(t,d)=>q(w*t*u+d*v,w*t*v-d*u,h*(y+.132*Math.sin(t*3.46)-.025*t)-Math.abs(d)*.351)
    beam(k,q(0,0,.208),p(.196,0),.008,.011,0x386933)
    const shade=[0x264a24,0x254819,0x446636,0x295723,0x1e4214][i%5]
    for(const j of signs){
      k.triangle(p(.136,0),p(.593,R*j),p(.577,0),shade)
      k.triangle(p(.593,R*j),p(1.127,0),p(.577,0),shade+0x060805)
    }
  }
}

function rightSide(s,glass){
  const e=edge(s,[2.859,-4.979],[2.859,6.541])
  const {post}=s
  wallRun(e,0,.716)
  jambs(e,.708,2.569)
  wallRun(e,2.572,3.777)
  jambs(e,3.772,5.211)
  wallRun(e,5.208,11.524)
  for(const [a,b] of [[.718,2.568],[3.782,5.212]]){
    screen(e,glass,a,b,2.029,2.506,-.013)
    e.bar(a,b,1.983,2.069,casing,.143,-.063)
  }
  // Double doors in pale oak below a glazed transom.
  e.bar(3.794,5.177,.037,2.017,ash,.072,-.078)
  for(const u of [4.454,4.508])e.bar(u,u+.013,.016,2.022,0x938165,.033,-.008)
  for(const u of [4.371,4.596])e.bar(u-.055,u+.056,.924,.963,metal,.077,.013)
  paper(e,4.813,1.486,.259,.178)
  post(3.063,-3.351,.088,1.891,.003,H,0xc8ba8f)
  for(const i of signs)post(3.007,-3.34+i*.96,.381,.087,.004,H,wall)
  placard(e,3.383,1.748,'抢救室')
  placard(e,3.383,1.527,'胸痛抢救室')
  paper(e,2.961,1.143,.419,.611)
  paper(e,2.998,.562,.418,.532)
  e.bar(1.943,3.772,1.944,2.896,0x14171a,.128,.041)
  e.bar(1.984,3.73,1.993,2.85,0x222328,.015,.179)
  e.bar(2.866,3.242,1.752,1.925,ink,.139,.036)
  e.sign(2.871,3.231,1.77,1.907,'11 55 41','',{fg:'#ff6c5e',bg:'#221717'},.183)
  e.bar(5.297,6.371,.002,H,ash,.216,-.037)
  e.bar(5.295,6.375,.025,.084,ink,.231,-.037)
  e.bar(5.46,6.117,.093,2.074,0xbca881,.227,-.042)
  e.bar(5.478,6.094,.103,2.053,ash,.239,-.043)
  e.bar(5.666,5.967,1.575,1.778,wall,.051,.202)
  e.bar(5.719,5.948,1.649,1.707,0xbf3427,.013,.26)
  e.bar(5.737,5.857,1.838,1.916,0xbf3427,.021,.22)
  post(2.486,1.627,.291,.286,.031,.382,0xeab312)
  post(2.486,1.627,.324,.311,.364,.406,0xffc300)
  post(2.333,1.627,.011,.125,.147,.253,0x392e27)
  post(2.36,1.625,.113,.081,.028,.058,metal)
  broadLeaves(s,2.572,1.979,1.097,.859)
  broadLeaves(s,2.213,-1.883,.947)
  column(s,2.659,.708,.091,3.261,3.371,0xebeedc,12)
  column(s,2.659,.708,.055,3.224,3.269,frame,10)
}

export function clinicSides(s,glass){
  leftSide(s,glass)
  rightSide(s,glass)
}

function couches(s){
  for(const t of signs){
    const x=-1.186+t*.658,z=-2.884
    const base=0x99bdc5
    s.k.span?.(s,'bench',x,z,.681,1.947)
    for(const j of signs)for(const i of signs)s.post(x+i*.247,z+j*.846,.046,.046,.024,.199,metal)
    s.post(x,z,.679,1.94,.127,.294,0x74969f)
    s.post(x+t*.274,z,.14,1.929,.263,.666,base)
    for(const j of signs)s.post(x,z+j*.921,.679,.116,.238,.516,base)
    for(let j=-1;j<=1;j++){
      const v=z+j*.58
      s.post(x-t*.051,v,.511,.571,.284,.393,0xa8c6ce)
      const f=room(s,x+t*.135,v,t*pi/2,t*.007)
      squish(s,x-t*.004,v,.582,.294,.475,.422,0xb7d4d4)
      const p=(u,v,h)=>f.q(u,v+h*.181,h+.411)
      for(let u=0;u<4;u++)for(let b=0;b<3;b++){
        const a=-.241+.121*u,r=b*.087
        const dot=(x,y)=>p(x,-.057-.053*Math.sin(pi*y/.267)*Math.cos(x*5.91),y)
        f.k.quad(dot(a,r),dot(a+.121,r),dot(a+.121,r+.087),dot(a,r+.087),(u+b)%3?0xb3d1d5:0x9dbfc4)
      }
      s.post(x+t*.162,v,.139,.512,.398,.69,0xadc7ca)
    }
  }
  s.post(-1.185,-2.97,.386,1.465,.379,.431,0xce955a)
  for(const i of signs)s.post(-1.185,-2.97+i*.689,.347,.062,.018,.389,0xae7842)
}
function screening(s){
  const {post}=s
  // Fold-out stand and the low table by the frosted window.
  post(-1.089,-4.521,.929,.556,.684,.724,0x9e794d)
  for(const i of signs)for(const j of signs)post(-1.089+i*.383,-4.521+j*.226,.043,.042,.017,.695,casing)
  post(-1.193,-4.483,.218,.111,.736,.901,0x535a3a)
  const u=.032,z=-4.611
  post(u,z,.479,.468,.012,.053,0x838889)
  post(u,z,.416,.323,.049,.097,cream)
  post(u,z-.162,.141,.122,.061,1.863,0xb3a7c3)
  post(u,z-.041,.189,.292,1.82,1.884,metal)
  post(u,z-.079,.151,.047,.846,1.292,0xd0bbd6)
  post(u,z-.061,.136,.034,1.235,1.356,0x211c26)
  post(u,z-.041,.091,.008,1.276,1.311,0xb14540)
  post(.761,-4.298,.602,.421,.688,.744,0xe4e7e2)
  for(const i of signs)for(const j of signs)post(.761+i*.249,-4.298+j*.168,.032,.032,.006,.691,metal)
  post(.852,-4.31,.314,.265,.748,1.034,0xe0e3dd)
  // Round aperture in the bench instrument.
  const p=t=>s.q(.861+.091*Math.cos(t*pi/10),-4.168,.879+.091*Math.sin(t*pi/10))
  for(let j=0;j<20;j++)s.k.triangle(s.q(.861,-4.168,.879),p(j),p(j+1),0x46515b)
  post(.558,-4.242,.064,.063,.742,.878,0x466d93)
  post(.558,-4.231,.022,.024,.871,.904,cream)
  column(s,.717,-3.876,.052,.059,.423,metal,10)
  column(s,.717,-3.876,.193,.397,.465,0x374b87,18)
  for(let j=0;j<5;j++){
    const a=pi*2*j/5
    post(.717+.111*Math.cos(a),-3.876+.111*Math.sin(a),.226,.033,.065,.088,metal,metal,a)
    column(s,.717+.207*Math.cos(a),-3.876+.207*Math.sin(a),.027,.006,.073,frame,7)
  }
}
function marks(s){
  const {k}=s
  const outline=[[0,.088],[.031,.058],[.034,.015],[.022,-.019],[.021,-.066],[0,-.094],[-.022,-.067],[-.017,-.018],[-.033,.021],[-.032,.066]]
  for(const v of [-4.37,-2.564,-.758,1.048,2.854])s.patch(.293,v,5.103,.008,0xc9c8bd,.006)
  for(const u of [-1.447,1.61])s.patch(u,-.982,.009,7.958,0xc9c8bf,.006)
  for(const [x,z,a] of [[.583,1.218,-.028],[-.644,1.213,.093],[.101,.582,.014],[1.826,-.412,.863],[2.017,-3.845,-pi*.5],[-1.214,-1.708,1.391]]){
    for(const t of signs){
      if(z===.582&&t>0)continue
      const f=room(s,x+t*.078,z,a-t*.11)
      const P=v=>f.q(...v,.018)
      for(let j=0;j<outline.length;j++)k.triangle(P([0,0]),P(outline[j]),P(outline[(j+1)%outline.length]),0x542447)
    }
  }
  s.stripe([2.859,-.417],[1.488,-.417],.076,plum,.014)
  s.stripe([1.501,-.379],[1.501,-3.763],.074,plum,.014)
  for(let j=0;j<5;j++)for(let i=0;i<6;i++)s.patch(1.501,-.977-j*.612-i*.023,.027,.012,0xe8d5df,.016)
}
function rack(s){
  const {post,k}=s
  const {q}=room(s,-.088,-1.47)
  for(const i of signs){
    beam(k,q(1.959,-1.351+i*.411,.036),q(2.333,-1.351+i*.411,1.044),.029,.028,metal)
    beam(k,q(2.32,-1.351+i*.411,1.009),q(2.476,-1.351+i*.411,.032),.026,.025,metal)
    post(1.881,-2.821+i*.418,.077,.049,.017,.059,black)
  }
  const p=(v,h)=>q(1.973+.36*h,-1.351+v,h)
  const board=k.art.illustration('Minerva · folding sign',432,424,(c,w,h)=>{
    c.fillStyle='#512856';c.fillRect(0,0,w,h)
    c.fillStyle='#fffbf9';c.textAlign='center';c.font='bold 38px "PingFang SC",sans-serif'
    for(const [j,word] of ['胸痛患者就诊入口','胸痛救治网络'].entries()){
      for(const [i,x] of [...word].entries())c.fillText(x,131+175*j,54+i*48)
    }
    c.fillRect(211,12,2,h-24)
  })
  board([p(.403,.175),p(-.403,.175),p(-.403,.998),p(.403,.998)])
  for(const v of [-.421,.421])beam(k,p(v,.151),p(v,1.044),.028,.027,metal)
  for(const h of [.161,1.029])beam(k,p(.445,h),p(-.445,h),.023,.026,metal)
  // Black wheeled leaflet stand, four sloping trays.
  for(let j=0;j<4;j++){
    const x=2.211+j*.079,y=.117+j*.223
    post(x,-1.397,.234,.414,y,y+.021,black)
    post(x-.112,-1.397,.028,.418,y,y+.069,black)
    if(j>0)for(let i=-1;i<=1;i++)post(x-.012,-1.397+i*.116,.169,.102,y+.022,y+.076,i?0xe7d6c4:0xb5b7c9)
  }
  for(const t of signs){
    beam(k,s.q(2.132,-1.397+.204*t,.056),s.q(2.553,-1.397+.204*t,.918),.024,.024,black)
    post(2.339,-1.397+.204*t,.493,.028,.039,.079,black)
    for(const u of [2.142,2.531])column(s,u,-1.397+.204*t,.026,.009,.052,black,8)
  }
}

export function clinicFittings(s){
  couches(s);screening(s);marks(s);rack(s)
  s.k.flush('Minerva · light blue sofas, queue, scales, monitor and leaflets')
}
