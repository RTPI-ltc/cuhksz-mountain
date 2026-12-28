// Two rooms, two periods. The panoramas predate the wall graphics in
// the college gallery. All sports illustrations are original paintings.
import {edge,metal} from './envelope.js'
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {ball,pot,tableTennis,analogClock} from './sports-fixtures.js'
import {swivel} from './harmonia-club.js'
import {bistro} from './harmonia-reading.js'
import {foosball} from './harmonia-study.js'
import {soft,wood,bolster} from './harmonia-rooms.js'

function poster(c,w,h,n){
  const colors=['#ec8d50','#d5b147','#db4a4d','#ec7845']
  const dark=['#23333e','#123854','#2a1d3f','#292036'][n]
  c.fillStyle=dark
  c.fillRect(0,0,w,h)
  for(let i=0;i<7;i++){
    c.fillStyle=['#db4d3d','#e67e3d','#f4b65a','#ffe4a0','#7fb9a7','#357580','#173742'][i]
    c.fillRect(0,h*(.26+i*.069),w,h*.057)
  }
  c.save()
  c.translate(w*.5,h*.503)
  c.rotate(n%2?-.56:.44)
  c.fillStyle=dark
  c.fillRect(-w*.057,0,w*.118,h*.389)
  c.beginPath()
  c.ellipse(0,0,w*.271,h*.196,0,0,2*pi)
  c.fill()
  c.lineWidth=5
  c.strokeStyle=colors[n]
  c.stroke()
  c.fillStyle='#fffbe9'
  c.beginPath()
  c.arc(w*.244,-h*.129,w*.061,0,2*pi)
  c.fill()
  c.restore()
  c.textAlign='center'
  c.font='900 '+w*.157+'px sans-serif'
  c.fillStyle='#fff2c6'
  c.fillText(['RALLY','TABLE','PLAY','SPIN'][n],w*.5,h*.191)
  c.font='700 '+w*.106+'px sans-serif'
  c.fillText(['BACKHAND','TENNIS','TOGETHER','HARMONIA'][n],w*.5,h*.941)
}

function mural(c,w,h){
  const V=(x,y,r,t)=>{c.fillStyle=t;c.beginPath();c.arc(x*w,y*h,r*h,0,2*pi);c.fill()}
  c.lineWidth=h*.021
  c.strokeStyle='#58934f'
  for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(w*(.19+i*.061),h*(.58-i*.013))
    c.lineTo(w*(.811+i*.051),h*(.16-i*.045));c.stroke()
  }
  V(.52,.383,.319,'#83ac4d')
  V(.56,.372,.235,'#144b30')
  V(.577,.332,.174,'#f6f3eb')
  V(.441,.186,.044,'#f6f3eb')
  c.fillStyle='#192428'
  c.textAlign='center'
  c.font='900 '+h*.302+'px sans-serif'
  c.fillText('8',w*.579,h*.444)
  c.font='italic 900 '+h*.177+'px sans-serif'
  c.fillText('EMO 不如打台球',w*.5,h*.935)
}

function framed(e,x,y,w,h,img=null){
  const {q,k}=e.l,a=x-w/2,b=x+w/2
  const z=img===null?.015:.064
  if(img!==null)e.bar(a-.031,b+.031,y-h/2-.026,y+h/2+.027,0x29272c,.043,.013)
  const make=img===null?mural:(c,w,h)=>poster(c,w,h,img)
  k.art.area('Harmonia B · gallery floor',.74,'Harmonia B album')
  k.art.illustration('Harmonia · sports graphic '+img,img===null?576:256,img===null?352:384,make)(
    [q(a,z,y-h/2),q(b,z,y-h/2),q(b,z,y+h/2),q(a,z,y+h/2)])
  k.art.area('Harmonia B · gallery floor',.74)
}

function pool(g){
  const {post,k,q}=g
  const piano=0x181f27,white=0xeae4d9,leather=0x362820
  for(const t of signs)for(const v of signs){
    const x=.592*t,z=1.117*v
    column(g,x,z,.119,.014,.072,metal,10)
    column(g,x,z,.136,.075,.476,white,8,.183)
    post(x,z,.271,.27,.153,.201,0x283747)
  }
  post(0,0,1.722,2.989,.411,.725,white,white,0,true)
  post(0,0,1.61,2.877,.71,.784,0x998559,0xaf955c)
  for(const t of signs){
    post(t*.851,0,.023,2.296,.532,.591,0x24384e)
    post(0,1.494*t,.681,.019,.478,.609,piano)
    post(0,1.541*t,.708,.077,.487,.51,metal)
    for(const j of signs){
      post(.834*j,.725*t,.124,1.306,.741,.812,0xb7af9f,white)
      post(.782*j,.733*t,.045,1.297,.745,.803,0x776339)
      for(let i=1;i<=3;i++)column(g,.841*j,t*i*.355,.012,.812,.817,0x2b2f32,6)
    }
    post(0,1.481*t,1.407,.161,.73,.812,0xbdb7a9,white)
    post(0,1.409*t,1.406,.045,.736,.805,0x756037)
    for(const i of [-1,0,1])column(g,.372*i,1.491*t,.011,.813,.818,metal,7)
    for(const i of [-1,0,1]){
      const x=.786*t,z=i*1.408
      column(g,x,z,.101,.753,.815,0x837e76,12,.092)
      column(g,x,z,.078,.799,.818,leather,12,.071)
      column(g,x,z,.058,.818,.819,piano,12,.059)
    }
  }
  const tone=[0xfdd137,0x216190,0xc43331,0x684678,0x1d2425,0x377244,0xdd683e,0x7c2e22]
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++){
    const x=(j-i/2)*.061,z=-.697-i*.052
    ball(g,x,z,.814,.029,tone[(i*i+j+3)%8])
    column(g,x,z,.009,.842,.844,white,6)
  }
  for(const [x,z,a,b] of [[0,-.618,.194,-.993],[.194,-.993,-.194,-.993],[-.194,-.993,0,-.618]])
    beam(k,q(x,z,.805),q(a,b,.805),.019,.037,0x755430)
  ball(g,.007,.753,.814,.029,piano)
}

function perches(s){
  bistro(s,1.628,-2.833,.348,1.107,soft)
  for(const x of [.822,2.189]){
    const g=room(s,x,-2.685,.131)
    column(g,0,0,.192,.789,.843,0xb9b8b1,16,.217)
    column(g,0,0,.217,.842,.863,soft,16,.197)
    for(const j of signs)for(const t of signs){
      beam(g.k,g.q(.159*j,.159*t,.021),g.q(.095*j,.095*t,.788),.032,.035,wood)
      beam(g.k,g.q(.134*j,.134*t,.321),g.q(-.134*t,.134*j,.321),.017,.021,metal)
    }
  }
}

export function cueRoom(s){
  pool(room(s,2.326,.012,pi/2))
  function rack(x,z){
    const g=room(s,x,z,.066)
    for(const y of [.09,.489])g.post(0,0,.438,.397,y,y+.047,0x614531)
    for(const t of signs)for(const u of signs)g.post(t*.181,u*.156,.03,.032,.01,.521,0x492b21)
    for(let i=0;i<5;i++){
      const x=i%2?.073:-.073,z=(i-2)*.063
      column(g,x,z,.015,.137,.628,i%2?0x996942:0x522e21,7,.014)
      column(g,x,z,.014,.628,1.546+(i%2)*.082,0xdcb778,7,.007)
    }
  }
  const {k}=s
  k.flush('Harmonia B203 · ivory rails and cues')
  perches(s)
  rack(5.214,2.36)
  const early=k.flush('Harmonia B203 · two stools by the window')
  early.removeFromParent()
  rack(-.731,1.125)
  const e=edge(s,[-.963,3.095],[-.963,-3.301])
  framed(e,3.33,1.987,1.924,1.217)
  const l=edge(s,[5.545,-3.256],[5.545,3.097])
  for(let i=0;i<3;i++){
    const x=1.359+i*1.062
    l.bar(x-.477,x+.476,1.414,2.277,0x28775c,.078,.026)
  }
  analogClock(edge(s,[-.97,-3.273],[5.55,-3.273]),3.341,2.073,.161)
  pot(s,5.081,-2.817,1.287)
  k.flush('Harmonia B203 · college album').periodGeometry=early.geometry
}

export function pingRoom(s){
  const t=room(s,2.112,.024,pi/2)
  tableTennis(t,0,0,null,0x1d467b,true)
  const {k}=s
  k.flush('Harmonia B207 · blue table and net')
  for(let i=0;i<4;i++)bolster(s,.768+i*.521,2.911,.488,.505,.251,.456,i<2?0xd66b3a:0x244985)
  t.post(.481,.347,.33,.452,.765,.775,0x297a44)
  for(const i of signs){
    t.post(.481+i*.166,.347,.016,.461,.766,.845,0x9b8049)
    t.post(.481,.347+i*.224,.323,.016,.765,.845,0xa68457)
  }
  const early=k.flush('Harmonia B207 · practice tray and four stools')
  early.removeFromParent()
  foosball(s,3.604,-2.659)
  bistro(s,.169,-2.644,.336,.633)
  for(const t of signs)swivel(s,.173+t*.647,-2.612,t*(pi-.724),0xcc462c)
  const e=edge(s,[-1.149,3.224],[-1.149,-3.231])
  for(let i=0;i<4;i++)framed(e,2.095+i*.831,1.719,.432,.587,i)
  for(const j of signs){
    const g=room(s,2.221+j*.751,.192*j,j*.863)
    column(g,0,0,.077,.762,.778,j>0?0xdc3225:0x252535,16)
    g.post(.008,.109,.045,.142,.762,.781,wood)
  }
  ball(s,2.917,-.152,.789,.022,soft)
  k.flush('Harmonia B207 · college album').periodGeometry=early.geometry
}
