// VR 236–241 documents six ground-floor common rooms at Diligentia A.
// Their order and hull use a reconstructed floor plan. The fixtures are
// modelled in the same local frame as each doorway and window.
import {edge,milk,metal,frame} from './envelope.js'
import {signs,pi} from './site.js'
import {room,white,black,ceiling,picture} from './community-rooms.js'
import {wall,lights,pot,analogClock} from './sports-fixtures.js'
import {chair,table} from './hall-furniture.js'
import {aircon} from './food-hall.js'
import {lounge,shelf,pad} from './library-fixtures.js'
import {bulletin} from './teaching-halls.js'
import {beam} from './spatial.js'
import {snookerTable} from './shaw-commons.js'

const H=2.984,leaf=0x94c450,smoke=0x8094ab
const rooms=[
  [101,'多功能活动室',8.793,19.579,10.274],
  [103,'社团室',19.579,23.365,20.693],
  [105,'洽谈室',23.365,27.245,24.496],
  [106,'阅读室',27.245,33.674,31.631],
  [109,'斯诺克室',20.774,28.841,22.126],
  [110,'学习室',7.757,17.525,9.041]
]

function door(g,panes,exterior,num,label,a,b,x){
  const {k}=g
  const rear=num>106
  const z=rear?-8.334:-6.064,Z=rear?-14.166:0
  const e=edge(g,rear?[a,z]:[b,z],rear?[b,z]:[a,z]),f=e.l
  const w=e.w,u=rear?x-a:b-x,m=u-.625,M=u+.625
  e.bar(0,m,-.053,H,white,.147,-.073)
  e.bar(M,w,-.053,H,white,.147,-.073)
  e.bar(m,M,2.29,H,white,.147,-.073)
  for(const t of [m,M])e.bar(t-.044,t+.05,0,2.36,leaf,.208,-.098)
  e.bar(m,M,2.272,2.361,leaf,.213,-.104)
  e.sign(m+.082,M-.093,2.397,2.676,'A '+num+'　'+label,'',{bg:'#275a45',fg:'#fffdf1'},.093)
  const hinge=rear?M:m
  const d=edge(f,[hinge,0],[hinge,-1.136])
  d.bar(0,d.w,0,.893,leaf,.056,-.028)
  d.bar(0,d.w,2.104,2.241,leaf,.056,-.028)
  d.bar(0,.701,.881,2.117,leaf,.056,-.028)
  d.bar(.973,1.136,.881,2.117,leaf,.056,-.028)
  lights(d.l,panes,[.703,0],[.97,0],1,.911,2.077,.027,milk,false)
  d.bar(.982,1.046,.825,.885,metal,.197,-.104)
  d.bar(.849,1.043,.807,.849,metal,.193,-.094)
  k.passage('Diligentia A '+num+' · door',g.q(x,-7.188),f.q(u,-1.584))
  wall(g,[a,z],[a,Z],.116,-.043,5.861)
  const r=edge(g,[a,Z],[b,Z])
  // Write the apertures once. The clear window and both faces of each
  // wall share the same sill and head heights on all three elevations.
  const sideWing=num>101&&num<109,slack=sideWing?(num===106?.773:.859):.061
  const sill=sideWing?.914:num===101?.1:.788,head=sideWing?2.388:2.691
  const plaster=(left,right,lo,hi)=>{
    r.bar(left,right,lo,hi,white,.146,-.073)
    if(sideWing)r.panel(left,right,lo,hi,0xeae5d8,.089)
  }
  plaster(0,w,-.016,sill)
  plaster(0,w,head,3.081)
  if(sideWing){
    plaster(0,slack,sill,head)
    plaster(w-slack,w,sill,head)
  }
  lights(g,num===101?exterior:panes,[a+slack,Z],[b-slack,Z],Math.max(2,Math.round((w-2*slack)/1.232)),sill,head,.07,milk,false)
  r.bar(slack,w-slack,head-.397,head-.338,milk,.093,-.043)
  if(num===106){
    for(let j=0;j<7;j++)r.bar(slack,w-slack,2.371-.098*j,2.392-.098*j,milk,.051,-.115)
  }
  if(!sideWing)r.bar(.019,b-a,2.104,2.163,milk,.093,-.043)
  if(num===101)r.bar(0,w,1.331,1.378,milk,.074,-.037)
  const center=(a+b)*.5,v=(z+Z)*.5
  g.patch(center,v,w-.075,Math.abs(Z-z)-.106,'carpet',.019,num===101?0xdbedff:0xb7d9f3)
  ceiling(g,center,v,w,Math.abs(Z-z),H-.078,0xf6f7f7,3.12,false)
  aircon(g,b-1.061,v,2.769)
  for(const side of signs){
    const t=v+side*1.722
    g.post(center,t,w-.084,.142,2.709,2.993,white)
    const n=Math.max(1,Math.round(w/2.67))
    for(let j=0;j<n;j++){
      const p=a+w*(j+.5)/n
      g.post(p,t,1.339,.083,2.64,2.735,metal)
      g.diffuser(p,t,2.633,1.315,.08,3.25,2.513,.633)
    }
  }
}
export function gardenA(g,exterior,panes){
  const {k,post,patch,q}=g
  // VR 236, 239 and 240 look out to trees. Turn these rooms onto
  // the outside wall; the opposing yellow reveals face the gallery.
  const side=room(g,33.677,19.579,-pi/2),snooker=room(g,-3.201,0)
  for(const row of rooms){
    const n=row[0]
    door(n===109?snooker:n>101&&n<=106?side:g,panes,exterior,...row)
  }
  post(22.606,-3.027,6.013,6.033,-.022,5.864,white)
  post(25.692,-11.197,.121,5.927,-.047,5.852,white)
  post(30.607,-14.137,6.194,.127,-.022,5.856,white)
  lights(g,panes,[25.684,-14.14],[27.609,-14.14],2,.014,2.916,.068,milk)
  lights(g,panes,[25.644,-.016],[27.57,-.016],2,.014,2.919,.069,milk)
  post(26.584,.009,1.924,.082,2.933,3.101,white)
  const arch=edge(g,[19.601,.049],[33.743,.049])
  for(const [a,b] of [[.009,6.054],[7.941,14.117]])arch.panel(a,b,.001,2.78,0xe7aa3e,.116)
  for(let j=0;j<2;j++){
    const a=.582+j*1.855
    arch.bar(a,a+1.513,.122,2.181,0x963b46,.064,.168)
    arch.panel(a+.095,a+1.416,.337,1.966,0xefe3c2,.248)
    for(let i=0;i<6;i++)arch.panel(a+.182,a+(i%2?.941:1.294),1.795-.195*i,1.824-.195*i,0xc09f65,.261)
  }
  post(8.724,-3.013,.15,6.027,-.04,5.846,white)
  post(21.066,-7.106,25.271,14.166,3.039,5.854,milk,milk,0,true)
  patch(16.552,-7.198,18.034,2.211,'polished',.017)
  patch(26.641,-7.069,1.917,14.069,'polished',.024)
  ceiling(g,16.719,-7.196,17.953,2.231,2.916,white,3.137,false)
  ceiling(g,26.641,-7.083,1.979,14.122,2.916,white,3.211,false)
  activity(g)
  loungeRooms(side)
  pool(snooker)
  study(g)
  k.passage('Diligentia A · ground floor corridor',q(6.072,-7.186),q(26.534,-7.186))
  k.passage('Diligentia A · return to the reading room',q(26.534,-1.115),q(26.534,-13.421))
}

function activity(s){
  const {post,k,q}=s
  const backs=edge(s,[8.898,-6.012],[19.497,-6.012])
  for(let i=0;i<6;i++)bulletin(backs,2.619+i*.884,.652,.811,.072,i)
  // Window-side seating and the inset strip ceiling of A101.
  lounge(s,10.325,-.833,2.387,0,0x516083)
  for(const x of [9.737,10.889]){
    post(x,-1.572,.581,.489,.346,.416,0xefece4)
    post(x,-1.572,.065,.069,.024,.377,metal)
    chair(s,x,-2.18,pi+.053,0xcfa836)
  }
  for(let j=0;j<21;j++){
    const x=12.403+.253*j
    post(x,-3.136,.129,3.726,2.542,2.716,j%3?0xd9d9da:0xf3f4f2,white,0,true)
  }
  for(const z of [-4.456,-1.914]){
    post(14.977,z,4.84,.732,.703,.769,0xf7f5ee)
    for(let i=0;i<6;i++){
      const x=12.934+i*.807
      post(x-.374,z,.041,.656,.023,.728,0x52596b)
      chair(s,x,z+(z<-3?-.637:.637),z<-3?pi:0,0x3f4551)
    }
  }
  post(12.343,-3.182,.641,3.254,.709,.769,0xf6f5ed)
  for(let i=0;i<4;i++){
    const z=-4.352+i*.792
    post(12.346,z,.552,.043,.023,.724,frame)
    chair(s,11.761,z,pi/2,0x3b4352)
  }
  const front=edge(s,[19.49,-5.983],[19.49,-.037])
  front.bar(.91,5.03,.782,2.548,frame,.088,-.018)
  front.panel(.987,4.96,.883,2.487,0xeeeae6,.091)
  pot(s,18.892,-.731,1.21)
  pot(s,18.94,-5.214,1.063)
  k.passage('Diligentia A101 · central aisle',q(10.274,-4.355),q(10.274,-3.396),q(10.88,-3.396))
}

function stool(s,x,z,c){
  s.post(x,z,.444,.458,.011,.327,c)
  s.post(x,z,.468,.481,.306,.427,c)
  for(const i of signs)s.post(x+i*.168,z,.061,.309,.004,.028,black)
}

function loungeRooms(s){
  const {k,q,post}=s
  // A103: stools against the wall and the higher communal counter.
  post(21.663,-1.735,.736,2.324,.927,.99,0xd4c8b2,white)
  for(const i of signs)post(21.663,-1.735+i*1.101,.708,.086,.02,.964,0xbabfbe)
  for(let j=0;j<4;j++){
    const z=-1.191-j*1.103
    for(const i of signs)for(const t of signs)post(22.892+i*.153,z+t*.16,.022,.024,.011,.731,metal)
    for(const i of signs)post(22.894,z+i*.159,.326,.022,.267,.289,metal)
    post(22.89,z,.451,.443,.721,.783,0xe9e3da)
    post(23.075,z,.069,.442,.769,1.029,white)
  }
  // A105: two low grey sofas face the television, with a pale tea table.
  lounge(s,25.478,-.75,2.596,0,smoke)
  lounge(s,26.614,-2.874,2.341,-pi/2,0x9aa4a4)
  post(25.418,-2.355,.817,1.414,.416,.483,0xe2c59d,white)
  for(const m of signs)post(25.412,-2.354+.565*m,.711,.079,.027,.419,0xc8ad8a)
  wall(s,[23.487,-1.298],[23.487,-3.288],.143,1.068,2.178,frame)
  s.panel([23.572,-1.323],[23.572,-3.267],1.104,2.137,0x191e26)
  pot(s,26.677,-5.32,.932)
  // A106: wall shelves, a long reading desk and coloured stools.
  shelf(s,[27.623,-5.41],[27.623,-.668],7,.452)
  shelf(s,[28.074,-5.688],[30.658,-5.688],7,.439)
  shelf(s,[33.259,-4.405],[33.259,-.764],6,.438)
  table(s,29.827,-3.15,[0x476b8f,0xe9ca64,0xbe584c],0xe4dccb,0,3)
  pad(s,29.792,-3.353,.777,0x9e333b,.17)
  for(const [i,c] of [0x679765,0xe2aa37,0xd66d32,0xac423c].entries())stool(s,28.799+i*.812,-.692,c)
  analogClock(edge(s,[27.319,-5.958],[33.533,-5.958]),5.684,2.207,.245)
  k.passage('Diligentia A103 · club room',q(20.693,-4.481),q(20.693,-1.37))
  k.passage('Diligentia A105 · coffee table',q(24.496,-4.481),q(24.496,-2.146))
  k.passage('Diligentia A106 · bookshelves',q(31.631,-4.481),q(31.631,-1.387),q(28.851,-1.387))
  k.flush('Diligentia A · activity, reading and conversation rooms')
}

function leaves(c,w,h){
  c.fillStyle='#182640';c.fillRect(0,0,w,h)
  for(let i=0;i<13;i++){
    c.save()
    c.translate((i*67+77)%w,i%2?h:0)
    c.rotate((i%2?pi:0)+Math.sin(i*2.02)*1.03)
    c.strokeStyle='#bac6bd';c.lineWidth=2
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(6,132,-8,303);c.stroke()
    for(let j=0;j<19;j++)for(const d of signs){
      const z=j*14,x=-j*j*.018,t=(86-j*2)*d
      c.fillStyle=['#3f6863','#758889','#577977','#9ab8a3'][(i+j)%4]
      c.beginPath();c.moveTo(x,z);c.quadraticCurveTo(x+t*.64,z+8,x+t,z+64)
      c.quadraticCurveTo(x+t*.41,z+24,x,z+7);c.fill()
    }
    c.restore()
  }
  c.fillStyle='#f4efe7';c.font='italic 103px Georgia,serif'
  c.textAlign='center';c.fillText('Tropical',w/2,h*.585,w*.847)
}

function pool(s){
  const {post,k,q}=s
  // Wall rack, green baize and tropical mural visible in VR 238.
  const front=edge(s,[20.835,-8.425],[20.835,-14.081])
  picture(front,2.842,1.363,5.519,2.62,'Diligentia A109 · palm fronds',leaves,.073)
  snookerTable(room(s,24.89,-11.192,pi/2,.018))
  for(const [i,c] of [0xcc7b40,0x6e889b,0x92a8b1].entries())stool(s,21.433,-11.315-i*.781,c)
  pot(s,28.151,-13.359,1.212)
  analogClock(front,4.529,2.282,.279)
  for(let i=0;i<6;i++){
    const z=-9.13-i*.107
    beam(k,q(28.466,z,.161),q(28.562,z,1.656),.025,.026,0xc29863,.014,.015)
  }
  for(const y of [.123,1.469])post(28.549,-9.397,.254,.817,y,y+.061,0x795844)
  const frame109=edge(s,[28.751,-13.939],[28.751,-8.468])
  frame109.bar(1.14,3.261,1.093,1.786,0xbb935a,.046,.006)
  frame109.panel(1.192,3.204,1.144,1.735,0x262636,.069)
  k.passage('Diligentia A109 · green table',q(22.126,-9.918),q(22.126,-11.757))
}

function study(s){
  const {post,k,q}=s
  // A110 pairs of simple grey study desks, white overhead units and
  // the cork panel next to the lime door.
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const x=10.886+i*.949+(i>=3?.615:0),z=-12.971+j*1.451
    post(x,z,.873,.622,.722,.765,0xbdbbb6,0xe9e7e0)
    for(const t of signs){
      post(x+t*.314,z,.056,.106,.018,.73,metal)
      post(x+t*.314,z,.053,.556,.016,.058,metal)
    }
    post(x,z-.254,.656,.048,.444,.729,0xaaa69c)
    chair(s,x,z+.593,j===2&&(i===3||i===4)?.271:0,0x92a4ac)
    if(i===4&&j===0)pad(s,x,z,.77,0x445979,-.193)
  }
  aircon(s,10.343,-11.315,2.77)
  const pin=edge(s,[17.481,-8.427],[7.816,-8.427])
  pin.bar(6.493,7.656,1.171,1.857,0xc9ae79,.044)
  pin.panel(6.553,7.59,1.234,1.799,0xbe8c45,.056)
  k.passage('Diligentia A110 · windows',q(9.041,-9.918),q(9.041,-12.551))
}
