// A pair of blue table-tennis tables and the music mural. The college
// photograph looks past black chairs to a planter. VR 191 shows those
// seats by the stair. The allocation of the last two bays is estimated.
import {signs,pi} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {column} from './spatial.js'
import {tableTennis,pot} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {woodPlanter} from './campus-shops.js'
import {groundcover} from './border.js'
import {flowers} from './dili-quiet.js'

function musicWall(c,w,h){
  c.scale(w/810,h/360)
  c.fillStyle='#f8f5e8';c.fillRect(0,0,810,360)
  c.fillStyle='#ffbf00'
  c.beginPath()
  c.moveTo(0,0)
  c.bezierCurveTo(260,120,560,-80,710,109)
  c.bezierCurveTo(755,160,848,200,810,315)
  c.lineTo(810,360);c.lineTo(0,360);c.fill()
  const curve=x=>174+54*Math.sin((x-286)/64)
  c.strokeStyle='#ce4628';c.lineWidth=10
  for(let d=-20;d<=20;d+=10){
    c.beginPath()
    for(let x=290;x<813;x++)c.lineTo(x,curve(x)+d)
    c.stroke()
  }
  const note=(x,y,r,tone)=>{
    c.save();c.translate(x,y);c.rotate(.18)
    c.fillStyle=tone;c.scale(r,r)
    c.beginPath();c.ellipse(0,0,12,8,-.35,0,pi*2);c.fill()
    c.fillRect(8,-56,4,56)
    c.beginPath();c.moveTo(10,-56);c.lineTo(30,-40)
    c.quadraticCurveTo(39,-26,19,-14);c.quadraticCurveTo(29,-30,10,-31);c.fill()
    c.restore()
  }
  for(let i=0;i<18;i++)note(318+i*28,curve(318+i*28)+4,.411,i%3?'#263454':'#faf8e0')
  note(49,231,.73,'#484042')
  note(91,121,.55,'#29283c')
  note(383,297,.62,'#28273b')
  note(618,131,1.61,'#20223c')
  for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++)if(i*i+j*j<56){
    c.fillStyle=['#1e2551','#963b42','#31507b','#6e5298','#38758a','#f7ad6e'][(124+i*5+j*11)%6]
    c.fillRect(521+i*10,206+j*10,9,9)
  }
  c.fillStyle='#483332';c.font='italic 26px Georgia, serif'
  c.fillText('Love and Companionship',135,68,316)
  c.font='italic 18px Georgia, serif';c.fillText('Duan Family College',231,94)
}
function terraceWall(s){
  const e=edge(s,[.01,-2.493],[9.456,-2.493]),{l}=e
  e.bar(.014,e.w,-.114,3.68,white,.167,-.149)
  e.bar(.016,e.w,.009,.101,0x5b5149,.068,.014)
  const art=s.k.art.illustration('Duan · music notes on yellow wall',960,448,musicWall)
  // Fit the mural to the wall, then add the two pairs of flush leaves.
  art([[0,.101],[6.019,.101],[6.019,3.502],[0,3.502]].map(([u,h])=>l.q(u,.036,h)))
  e.panel(6.03,e.w,.102,3.435,'hedge',.049,0x81ac54)
  for(const x of [2.222,6.618]){
    for(const t of signs){
      const u=x+t*.316
      e.bar(u-.312,u+.312,.02,2.247,0xe5bd85,.064,.055)
      e.bar(x+t*.109-.015,x+t*.109+.015,.883,1.56,0x564941,.029,.126)
      e.bar(u-.308,u-.036,2.105,2.198,metal,.121,.135)
    }
  }
  for(let i=0;i<10;i++){
    const v=.396+.288*i
    groundcover(l,8.222,.08,2.123,.18,.481,8,v)
  }
  for(let i=0;i<6;i++){
    const u=.861+i*1.528
    l.post(u,.152,.087,.078,3.132,3.629,metal)
    l.post(u,.176,.127,.139,3.079,3.24,0x514d48)
    l.diffuser(u,.162,3.061,.09,.097,2.849,2.938,.527)
  }
}
function loungeSet(s,x,z,angle){
  const f=room(s,x,z,angle),c=0x353331
  column(f,0,0,.273,.078,.143,c)
  column(f,0,0,.042,.13,.738,c)
  f.post(0,0,.779,.74,.722,.779,c)
  for(let j=0;j<7;j++)f.post(-.321+.107*j,0,.097,.709,.775,.793,0xa08060)
  for(const t of signs)chair(f,.702*t,0,-t*pi/2,c)
  if(x<8)flowers(f,.014,0,.798,0xc87e83)
}
export function terraceTables(g,right,z){
  const s=room(g,right-9.557,z,0,.145),{k,q,post}=s
  terraceWall(s)
  for(const u of [1.479,4.221]){
    tableTennis(room(s,u,1.387),0,0,null,0x185eae)
    for(const i of signs)post(u+.631*i,1.39,.039,2.732,.681,.727,0x7291ac)
  }
  s.patch(7.321,1.376,4.116,6.954,'sedum',.021,0x9ab67b)
  for(const u of [6.451,8.567])for(const v of [-.726,1.531,3.649])loungeSet(s,u,v,.038*u-.208)
  woodPlanter(s,1.29,7.287,1.767,.674,.001)
  pot(s,9.029,-1.858,1.294)
  k.passage('Duan · shaded seating by north stair',q(11.991,5.485),q(2.56,5.495),q(2.844,4.331),q(2.831,.671),q(2.832,-1.171),q(5.113,-1.17))
  k.passage('Duan · east desk to table tennis',q(-2.567,5.534),q(3.167,5.534),q(3.163,5.487))
}

// From the yellow court a second piece of the music wall is visible
// behind two dark piers (VR 287). It stops at the opening to the bikes.
export function courtMusicWall(s){
  const e=edge(s,[-18.611,5.884],[-10.511,5.884]),{l}=e
  e.bar(.021,e.w-.035,.038,3.738,0xdeb135,.156,.177)
  const art=s.k.art.illustration('Duan · court notes',1032,506,(c,w,h)=>{
    musicWall(c,w,h)
    c.fillStyle='#694256'
    for(let i=0;i<7;i++)for(let j=0;j<5;j++){
      c.fillStyle=['#b77567','#65798e','#624069','#cbb685','#84686d'][(j*5+i)%5]
      c.fillRect(26+i*18,128+j*23,16,22)
    }
  })
  art([[.129,.277],[8.022,.277],[8.022,3.678],[.129,3.678]].map(([u,h])=>l.q(u,.356,h)))
  e.bar(.018,8.064,.137,.296,0x53545a,.036,.344)
  for(const i of signs){
    const x=3.508+i*.411
    e.bar(x-.408,x+.408,.274,2.468,0xfac831,.039,.378)
    e.bar(x-.389,x+.392,.278,.308,0xba821c,.051,.386)
    e.bar(3.507+i*.121,3.547+i*.121,.998,1.467,0x6b5541,.053,.432)
  }
  for(let i=0;i<6;i++){
    l.post(.477+i*1.348,.409,.064,.064,3.321,3.87,metal)
    l.post(.477+i*1.348,.396,.096,.121,3.27,3.444,0x535054)
  }
}
