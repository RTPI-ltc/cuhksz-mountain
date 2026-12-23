// A202 and B202, based on the public university panoramas. These
// interiors are lit by the same sky and lights as the outside approach.
import {pi,signs,smooth} from './site.js'
import {edge} from './envelope.js'
import {room,picture} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {shelf,screen,readingTable,lounge} from './library-fixtures.js'
import {chair} from './hall-furniture.js'
import {pot} from './sports-fixtures.js'

const white=0xf8f6ed,iron=0x605857,metal=0x88868a,black=0x222127,pianoBlack=0x17151a,
  oak=0xc28e57,pale=0xd7a568,brass=0xba9849,ivory=0xede9df,ink=0x38403e

function monitor(s,x,z,a=0,board=false){
  const f=room(s,x,z,a),{k,q}=f,c=board?metal:ink
  for(const j of signs){
    for(const t of signs){
      beam(k,q(.791*j,.326*t,.096),q(.628*j,.019,.881),.044,.046,c)
      column(f,.791*j,.326*t,.047,.006,.116,black,7)
    }
    f.post(.658*j,0,.063,.089,.548,2.115,c)
  }
  f.post(0,.038,1.958,.098,.926,2.046,c)
  f.panel([-.917,.094],[.917,.094],.99,1.998,board?white:0x212429)
  f.post(0,.074,1.476,.258,.698,.737,c)
  if(board){
    for(let j=0;j<3;j++)f.post(.153*j,.123,.118,.034,.741,.774,j===0?0xab4845:0x41597b)
    for(let j=0;j<4;j++)f.post(-.867+.124*j,.117,.071,.036,1.812,1.871,0xe4c648)
  }else{
    f.post(-.087,.093,.611,.161,.738,.856,0x9c9484)
    f.post(0,.098,.109,.024,.946,.969,0x867561)
    beam(k,q(.489,-.029,1.111),q(.946,-.266,.034),.018,.018,black)
  }
}
function curtain(s,x,z,w,h,c){
  const n=Math.round(w/.113)
  for(let j=0;j<n;j++){
    const left=x+w*(j/n-.5),r=w/n
    for(const i of [-1,1])s.panel([left+(i+1)*r*.5,z],[left+r*.5,z+.132],.052,h,
      i<0?c:(c===white?0xd4cbbd:0x443233))
  }
}

function art(c,w,h){
  c.fillStyle='#eee9db'
  c.fillRect(0,0,w,h)
  for(let i=0;i<19;i++){
    c.fillStyle=['#789b91','#b38c52','#233c51','#dabe91','#35516a','#e4dcca','#799fa5'][i%7]
    c.beginPath()
    c.ellipse(w*(.5+.31*Math.cos(1.708*i)),h*(.5+.346*Math.sin(2.513*i)),
      .112*w,.167*h,i*.859,0,2*pi)
    c.fill()
  }
  c.lineWidth=9;c.strokeStyle='#1b2634'
  c.beginPath();c.moveTo(81,4);c.bezierCurveTo(171,422,682,-190,712,368);c.stroke()
}
function studyLight(s,u,v,a){
  const f=room(s,u,v,a)
  f.post(0,0,.201,.112,.791,.824,white)
  f.post(0,0,.033,.029,.812,1.228,white)
  f.post(0,-.099,.068,.314,1.21,1.26,white,white,0,true)
  f.diffuser(0,-.113,1.21,.064,.308,.712,.51,.171)
}
export function study(s){
  const {k}=s
  s.patch(-8.866,-4.236,18.013,7.899,'porcelain',.021,0xfffdf8)
  s.post(-8.856,-4.187,18.059,8.212,3.057,3.294,white,white,0,true)
  for(const x of [-1.22,-4.816,-8.492,-12.143,-15.792]){
    for(const z of [-1.748,-4.107,-6.683]){
      s.post(x,z,.132,1.077,3.011,3.059,0xfbf9ef,white,0,true)
      s.diffuser(x,z,3,.123,1.073,3.944,2.939,1.127)
    }
    for(const z of [-3.07,-5.151]){
      s.post(x+.444,z,.41,.51,3.029,3.068,metal,metal,0,true)
      s.patch(x+.444,z,.362,.44,'louver',3.014)
    }
  }
  // Cubby seats and task lights along the window wall.
  const strip=(a,n)=>{
    const w=1.03,b=a+n*w,c=(a+b)/2
    s.post(c,-7.687,b-a,.778,.733,.799,oak,pale,0,true)
    s.post(c,-8.053,b-a,.091,.102,1.479,oak)
    s.post(c,-7.887,b-a,.396,1.436,1.512,oak,pale,0,true)
    for(let i=0;i<=n;i++){
      const x=a+i*w
      s.post(x,-7.718,.046,.733,.012,1.433,oak)
      if(!i)continue
      const u=x-.527
      chair(s,u,-6.941,-.047+.064*Math.sin(x),ivory,true)
      s.post(u,-6.721,.346,.066,.677,.773,oak)
      s.post(u,-7.998,.189,.023,1.015,1.139,white)
      if(i%2===0)studyLight(s,u+.246,-7.797,pi)
    }
    k.span?.(s,'study bay',c,-7.406,b-a,1.482)
  }
  strip(-16.443,5)
  strip(-10.752,5)
  for(const x of [-17.137,-11.129,-5.203,-1.019])curtain(s,x,-8.131,.749,3.068,0x322125)
  for(const x of [-4.828,-11.151]){
    s.post(x,-7.969,.46,.647,.023,3.048,white)
  }
  const a=edge(s,[-17.661,-8.111],[-.291,-8.111])
  picture(a,8.043,2.141,.732,.761,'A202 · blue waves',art)
  for(const x of [-6.479,-12.737]){
    readingTable(s,x,-3.639,4)
    s.post(x,-3.639,4.191,.081,1.226,1.327,brass,0xd4b753,0,true)
    for(const j of signs)for(const i of signs){
      const u=x+1.637*i
      s.post(u,-3.639,.044,.053,.792,1.247,brass)
      if(i===j)screen(s,u,-3.639+.278*j,.795,j>0?0:pi)
      else studyLight(s,u,-3.639+.232*j,j>0?pi:0)
    }
    for(let i=0;i<4;i++){
      const u=x+(i-1.5)*1.08
      s.post(u,-3.02,.482,.129,.568,.712,ink)
      s.post(u,-2.948,.107,.028,.601,.669,white)
    }
  }
  shelf(s,[-17.49,-7.431],[-17.49,-1.021],7,.385)
  shelf(s,[-2.992,-.698],[-.456,-.698],6,.37)
  pot(s,-16.362,-.879,.986)
  monitor(s,-2.122,-7.548,.193)
  monitor(s,-.309,-2.761,pi/2,true)
  k.passage('A202 · reading tables',s.q(.233,-5.084,.018),s.q(-2.787,-5.702,.024),
    s.q(-9.579,-5.713,.023),s.q(-15.945,-5.714,.023),s.q(-15.949,-1.781,.022))
  k.passage('A202 · bookcase',s.q(-9.577,-5.714,.017),s.q(-9.577,-1.487,.016),s.q(-3.441,-1.509,.018))
  k.flush('A202 · reading tables, study bays and lamps')
}

function instrument(s,x,z,a){
  const f=room(s,x,z,a),{k,q}=f
  const bow=smooth([[-.748,.043],[-.753,-1.129],[-.716,-1.97],[-.387,-2.136],[-.071,-2.087],
    [.18,-1.787],[.316,-1.152],[.673,-.785],[.776,-.442],[.772,.052]],4,false)
  f.base(bow,.713,.909,pianoBlack,black,true)
  f.base(bow,.91,.959,0x36302e,0x312c2c)
  f.post(.009,.168,1.521,.294,.647,.715,pianoBlack,black)
  f.post(.012,.053,1.453,.041,.727,.777,0x87413a)
  for(let i=0;i<52;i++){
    const x=(i-25.5)*.0269
    f.post(x,.177,.0258,.223,.707,.738,ivory,white)
    if(i<51&&![1,4].includes(i%7))f.post(x+.0133,.143,.014,.143,.734,.771,black,pianoBlack)
  }
  for(const j of signs)f.post(j*.735,.175,.071,.312,.651,.797,pianoBlack)
  for(const [u,v] of [[-.646,-.194],[.624,-.188],[-.332,-1.822]]){
    column(f,u,v,.056,.022,.099,brass,9)
    column(f,u,v,.039,.096,.741,black,9,.069)
    column(f,u,v,.081,.586,.717,pianoBlack)
  }
  for(const i of signs)beam(k,q(i*.082,-.087,.674),q(i*.06,.044,.128),.029,.049,black)
  f.post(0,.047,.283,.127,.079,.161,black)
  for(let i=-1;i<=1;i++)f.post(.051*i,.162,.032,.177,.047,.095,brass)
  f.post(.04,.784,.853,.384,.437,.535,pianoBlack,black)
  for(const j of signs)for(const m of signs)f.post(.042+j*.354,.782+m*.147,.072,.059,.023,.449,black)
  k.span?.(s,'piano',...k.point(x,z,0,-.518,a),1.497,3.044,a)
}
function flowers(c,w,h){
  c.fillStyle='#0c4073';c.fillRect(0,0,w,h)
  // Original floral canvas. The photo establishes its size and palette.
  for(let i=0;i<215;i++){
    const a=i*19.331,x=w*(.5+.477*Math.sin(i*17.378)),z=h*(.5+.495*Math.cos(i*35.622))
    for(let j=0;j<6;j++){
      const t=a+j*1.047,r=h*(.027+.011*Math.sin(i*.342))
      c.fillStyle=i%4===1||z<.2*h||x/w+z/h>1.31?['#c44321','#e94d24','#be3914','#fa7d29'][j%4]:
        ['#e9c341','#ffdb5d','#84ad4c','#d4bc26','#ffeca2','#8eba66'][j]
      c.beginPath();c.ellipse(x+r*Math.cos(t),z+r*Math.sin(t),1.5*r,r*.561,t,0,pi*2);c.fill()
    }
  }
}
function rug(s){
  const floor=smooth([[-10.41,3.78],[-9.386,2.268],[-7.715,1.773],[-6.028,2.688],[-5.758,3.633],
    [-4.585,4.592],[-3.732,6.279],[-4.856,8.055],[-9.554,7.913],[-10.392,6.828]],6)
  const center=[-7.348,5.592]
  s.fill(floor,'carpet',.042,0xffeece)
  for(let j=0;j<22;j++){
    const f=.934-.043*j
    s.path(floor.map(([x,z])=>[x*f+center[0]*(1-f),z*f+center[1]*(1-f)]),.019,0x795b43,.047,true)
  }
}
function fireplace(s){
  const t=room(s,-1.517,.697)
  t.post(0,.035,1.559,.526,.029,.127,ink,black)
  t.post(0,-.022,1.356,.371,.112,.956,0x513d31)
  t.panel([-.421,.167],[.421,.167],.129,.84,ink)
  for(const i of signs){
    t.post(i*.567,.026,.291,.429,.122,1.284,0x78503a,oak)
    t.post(i*.531,.255,.088,.052,.149,.954,0xae7348)
  }
  t.post(0,.054,1.336,.432,.942,1.359,0x804833)
  t.post(0,.052,1.396,.464,1.345,1.399,0x7c422e,0x9f6140)
  for(let i=0;i<4;i++){
    const r=.069+.009*i,x=-.263+i*.203
    column(t,x,0,r,1.398,1.398+r,0x8f2723,8,r*.746)
    column(t,x,0,r*.612,1.398+r,1.399+2*r,0x87262a,8,r*.119)
  }
  t.post(-1.376,.021,1.056,.421,.014,.112,oak,pale)
  t.post(-1.375,-.066,.961,.232,.111,1.375,pale)
  for(let i=0;i<14;i++){
    const x=i/14-.5,y=Math.sqrt(Math.max(0,.251-x*x))
    t.post(-1.376+x,-.065,.075,.232,1.348,1.361+y,pale)
  }
  for(let i=0;i<4;i++)t.post(-1.379,.068,.954,.16,.165+i*.354,.21+i*.354,oak)
}

function meetingGroup(s,x,z){
  for(const j of signs){
    s.post(x+.627*j,z,1.237,1.748,.722,.802,ivory,white,0,true)
    for(const a of signs)for(const b of signs)s.post(x+.627*j+a*.463,z+b*.661,.048,.053,.023,.747,metal)
    for(const d of signs){
      const f=room(s,x+1.538*j,z+d*.462,-j*pi*.5)
      chair(f,0,0,0,black)
      f.post(0,.223,.45,.06,.739,.966,black)
      for(const t of signs){
        f.post(.264*t,-.013,.045,.271,.624,.69,black)
        f.post(.258*t,.051,.037,.042,.427,.632,metal)
      }
      chair(s,x+d*.581,z+1.157*j,j>0?0:pi,black)
    }
  }
  s.k.span?.(s,'folding tables',x,z,3.79,2.889)
}
function overhead(s){
  s.post(.075,4.35,21.086,7.937,3.122,3.295,white,white,0,true)
  s.post(.073,4.406,18.976,5.172,3.008,3.153,0x3a3230,ink,0,true)
  for(const m of signs){
    s.post(.076,4.406+m*2.581,18.927,.047,2.984,3.08,0xffedbe,white,0,true)
    for(let i=0;i<9;i++){
      const x=-9.134+2.303*i,z=4.402+3.036*m
      column(s,x,z,.073,3.05,3.13,white,8)
      s.patch(x,z,.121,.123,0xffefbc,3.039)
      s.diffuser(x,z,3.024,.179,.179,3.93,3.083,.938)
    }
  }
  for(let i=0;i<6;i++){
    const x=i*3.293-8.164
    s.post(x,4.403,.083,5.127,2.961,3.094,0xfff3cf,white,0,true)
    s.diffuser(x,4.401,2.949,.086,5.121,4.102,2.834,1.379)
    for(const j of signs){
      s.post(x+.432,4.417+j*1.622,.424,.463,2.995,3.04,ink)
      s.patch(x+.432,4.417+j*1.622,.356,.406,'louver',2.986,0x615851)
    }
  }
}
export function musicRoom(s){
  const {k}=s
  s.patch(.03,4.374,20.991,7.756,'quartz',.025,0xfffef9)
  overhead(s)
  for(let i=0;i<6;i++){
    const x=-8.571+3.439*i
    curtain(s,x-1.071,8.056,1.278,3.097,white)
    curtain(s,x+.902,8.056,1.086,3.097,white)
    curtain(s,x+.142,7.9,.682,3.112,0x2c1b25)
  }
  fireplace(s)
  lounge(s,.829,1.03,2.379,pi,0x44493b)
  s.post(1.363,1.073,.431,.184,.401,.791,0xdfcdb3,ivory,.23)
  s.post(.226,1.044,.417,.195,.417,.796,0xcbab48,ivory,-.174)
  rug(s)
  instrument(s,-7.121,6.003,-pi*.392)
  const west=edge(s,[-10.471,8.037],[-10.471,.668])
  picture(west,3.664,1.623,2.112,2.287,'B202 · flower garden',flowers,.115)
  west.bar(2.118,5.362,2.819,2.929,iron,.322,.042)
  for(const j of signs){
    west.bar(3.69+j*2.42-.104,3.69+j*2.42+.105,1.869,2.614,black,.239,.022)
    pot(s,-9.441,4.516+2.711*j,1.124)
  }
  column(s,-8.064,7.436,.024,.054,1.721,metal,7)
  column(s,-8.064,7.436,.176,1.704,1.849,white,10,.326)
  for(const x of [-.116,4.233])meetingGroup(s,x,4.311)
  monitor(s,-.734,7.268,pi+.065)
  monitor(s,3.951,1.125,-.044,true)
  lounge(s,7.439,1.194,3.062,pi,0x373432)
  lounge(s,7.291,7.38,2.941,0,ink)
  const east=edge(s,[10.63,.513],[10.63,8.203])
  picture(east,3.786,1.702,2.067,2.122,'B202 · leaves',art,.079)
  for(const j of signs){
    const z=4.342+j*1.103
    s.post(9.405,z,.887,.751,.068,.491,0x9b6c4e,0xe7b59e)
    s.post(9.648,z,.234,.786,.422,1.28,0xe0af9b)
    for(const v of signs)s.post(9.405,z+v*.372,.867,.107,.469,.75,0xc4785e)
    pot(s,8.989,4.343+2.068*j,.712)
  }
  s.post(9.424,4.346,.832,1.117,.065,.611,white)
  k.passage('B202 · piano and tables',s.q(-4.075,.345,.026),s.q(-4.075,4.284,.041),s.q(-5.422,4.681,.049),
    s.q(-5.109,6.102,.049),s.q(-3.396,6.493,.053))
  k.passage('B202 · centre aisle',s.q(-4.075,4.282,.04),s.q(-2.63,2.241,.029),s.q(2.047,2.238,.03),
    s.q(2.06,6.343,.026),s.q(6.711,6.236,.034),s.q(7.631,4.226,.034))
  k.flush('B202 · grand piano, fireplace, folding tables and lounge')
}
