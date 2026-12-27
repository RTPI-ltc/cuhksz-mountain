// Mini lecture theatre, TV and games room. VR 253, 254, 256.
import {pi,signs,arc} from './site.js'
import {edge,milk,metal} from './envelope.js'
import {piano,room,white,ink,black} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {snookerTable} from './shaw-commons.js'
import {lounge} from './library-fixtures.js'
const walnut=0xa75b37,plum=0x502b58,olive=0xb6ca60,sky=0x54acc7,sapphire=0x286592
const butter=0xf3b539,peach=0xe7a89f,putty=0x848282
function projector(s,x,z,a=0){
  const f=room(s,x,z,a),{post}=f
  post(0,0,.055,.057,2.715,3.056,metal)
  post(0,0,.412,.286,2.522,2.712,0x939191,milk,0,true)
  post(.112,.149,.127,.035,2.555,2.675,black)
  post(.111,.169,.089,.037,2.581,2.655,0x4e6877)
  for(let j=0;j<6;j++)post(-.142+.028*j,.145,.013,.016,2.562,2.662,0x434442)
}
function chalk(c,w,h){
  // A row of sketches on a black writing surface. Generic stars,
  // flower heads, an atom and a little outline of the campus hills.
  c.lineCap='round'
  for(let j=0;j<23;j++){
    const x=w*(.051+.04*j),y=h*(.288+.119*(j%5)+.063*Math.cos(j*.49))
    c.strokeStyle=['#c25e7b','#56939e','#8481bc','#96be9a','#d6a769'][j%5]
    c.lineWidth=2
    c.beginPath()
    for(let m=0;m<=60;m++){
      const a=m/60*pi*2,r=21+8*Math.cos(a*(3+j%5))
      c.lineTo(x+r*Math.sin(a),y+r*Math.cos(a))
    }
    c.stroke()
    if(j%3===0){
      c.beginPath();c.ellipse(x,y,8,8,0,0,2*pi);c.stroke()
    }
  }
  c.lineWidth=3;c.strokeStyle='#fceec4';c.beginPath()
  for(let i=0;i<90;i++){
    const u=i/90
    c.lineTo((.061+u*.86)*w,(.67+.093*Math.sin(u*14)+.081*Math.cos(u*26)+.011*Math.sin(u*56))*h)
  }
  c.stroke()
  c.strokeStyle='#95babf';c.beginPath()
  for(let i=0;i<3;i++){
    c.ellipse(.164*w,.302*h,65,25,i*1.047,0,2*pi)
  }
  c.stroke()
}
function graphite(e,x,X,d,draw){
  const {l:{q,k}}=e
  e.bar(x,X,.029,2.895,0x19191f,.056,d-.055)
  e.pane(x+.006,X-.006,.107,2.842,0x433c47,d+.012,1,1,'studioMirror')
  const n=Math.ceil((X-x)/1.421)
  for(let i=1;i<n;i++)e.bar(x+(X-x)*i/n-.009,x+(X-x)*i/n+.009,.051,2.878,0x1c2023,.012,d+.014)
  if(draw)k.art.illustration('Diligentia · chalk flowers',1200,572,chalk)(
    [q(x+.016,d+.041,.138),q(X-.016,d+.041,.138),q(X-.016,d+.041,2.614),q(x+.016,d+.041,2.614)])
}
export function squish(s,x,z,y,w,d,h,colour,kind=0){
  s.k.revolved(7,10,(i,a)=>{
    const u=i*pi/7-pi/2,c=Math.cos(u)*.5,v=Math.sin(u)
    const r=kind?c*(.963+.129*Math.cos(a*5)*Math.sin(u)-.182*v):c
    return [s.q(x+w*r*Math.cos(a),z-d*r*Math.sin(a)+kind*.106*v,y+h*v*.5),colour]
  })
}
function benches(e,back=false){
  const {w}=e
  e.bar(0,w,.019,.177,ink,1.213,.071)
  e.bar(0,w,.139,.373,walnut,1.217,.066)
  e.bar(0,w,.116,.721,walnut,.631,.072)
  e.bar(0,w,.363,.397,0xc47849,1.245,.082)
  e.bar(0,w,.705,.742,0xc88759,.644,.086)
  const n=Math.floor(w/.87)
  for(let j=0;j<n;j++){
    const x=w*j/n,X=x+w/n,m=j+(back?3:0)
    e.bar(x+.038,X-.038,.396,.464,m%2?0xc4d58c:0xb8c767,.485,.758)
    if(m%4!==1)e.bar(x+.044,X-.044,.741,.803,m%3?0xbaba62:0x4a5359,.438,.222)
  }
}
export function miniTheatre({s,k,w,d,doors,right}){
  const {post,q}=s
  const front=edge(s,[w,0],[0,0])
  graphite(front,w-doors[0]+.683,w-.076,.218,false)
  graphite(front,.072,w-doors[0]-.687,.218,true)
  graphite(right,1.38,d-.121,.135,false)
  extraDoor(s,w-.811)
  piano(s,3.855,-.604,pi,0x241f28)
  projector(s,2.619,-4.391,pi/2)
  right.bar(1.328,5.327,2.663,2.796,white,.157,.183)
  right.bar(1.338,5.301,2.594,2.667,0xdedcdb,.101,.214)
  // The screen is rolled up and the writing wall shows behind it.
  right.bar(1.438,5.173,.996,1.052,walnut,.11,.441)
  for(const z of [1.619,2.741,3.801,4.867]){
    column(right.l,z,.489,.035,.034,.998,white,8)
    column(right.l,z,.489,.129,.018,.081,white,8,.044)
  }
  benches(edge(s,[.079,-d],[w-.065,-d]),true)
  benches(edge(s,[0,-1.853],[0,-d+1.345]))
  for(let j=0;j<6;j++)column(s,.426,-d+.413,.349,.736+j*.068,.801+j*.068,j%2?0xc7ae73:0xefd9a2,20)
  const f=room(s,.332,-d+1.863)
  for(let i=0;i<3;i++){
    squish(f,1.044+i*.819,.122-.143*i,.352,.861,.752,.678,i===1?0xe2d8c7:sapphire,1)
  }
  f.post(2.056,.061,.094,.017,.453,.501,putty)
  post(.861,-1.437,.653,.46,.038,.427,sky)
  post(.656,-.825,.382,.487,.031,.791,black)
  k.passage('Diligentia B207 · stepped classroom',q(doors[0],-1.288),q(1.892,-1.947),q(5.869,-1.947),q(5.869,-3.663))
}


function extraDoor(s,x){
  const {post}=s
  post(x,-.195,1.014,.084,.026,2.274,0xe4be5e)
  post(x,-.247,.923,.034,.037,2.212,0xf2d677)
  post(x+.249,-.272,.212,.028,1.149,2.036,0xa0ac9b)
  post(x+.249,-.294,.172,.024,1.192,1.984,0xe6e8c8)
  post(x+.322,-.337,.162,.135,1.033,1.089,metal)
  post(x-.197,-.287,.273,.017,1.441,1.91,0xebe9cf)
}
function plush(s,x,z,y,a,tone,size=1,pig=false){
  const g=room(s,x,z,a,y),snout=pig?peach:white
  const blob=(u,v,h,w,d,r,t)=>squish(g,u*size,v*size,h*size,w*size,d*size,r*size,t)
  blob(0,-.036,.197,.341,pig?.561:.283,.364,tone)
  blob(0,.106,.206,.219,.039,.22,snout)
  const c=pig?.339:.425,v=pig?.235:.018
  blob(0,v,c,.396,.355,.34,tone)
  for(const i of signs){
    blob(.148*i,v,.137+c,.136,.095,pig?.195:.147,tone)
    blob(.148*i,v+.039,.139+c,.076,.054,.087,peach)
    blob(.083*i,v+.159,c+.019,.042,.038,.049,black)
    blob(.119*i,.106,.064,.121,.145,.123,tone)
    if(pig)blob(.116*i,-.192,.062,.11,.12,.146,tone)
    else blob(.185*i,.024,.249,.116,.163,.19,tone)
  }
  blob(0,v+.143,c-.05,.157,.116,.099,snout)
  if(pig)for(const i of signs)blob(.036*i,v+.19,c-.051,.016,.021,.037,0x8d4c45)
  else blob(0,v+.202,c-.036,.04,.019,.029,black)
}
function lowTable(s,x,z,w,d){
  const {post}=s
  for(const i of signs)for(const t of signs)
    post(x+(w/2-.042)*i,z+(d/2-.042)*t,.054,.052,.021,.417,white)
  post(x,z,w,d,.39,.46,white,white,0,true)
}
function stripeSofa(s,x,z,w,a=0,back=true){
  const f=room(s,x,z,a),{post}=f
  const n=Math.round(w/.221)
  post(0,0,w,.806,.134,.411,0x978f95)
  if(back)post(0,.331,w,.173,.392,.871,0x245185)
  for(let j=0;j<n;j++){
    const c=[0x4a92a9,white,0x598da0,0xd1e1d8,0x7ab1c9][j%5],u=((j+.5)/n-.5)*w
    post(u,-.079,w/n,.726,.403,.476,c)
    post(u,-.426,w/n,.05,.328,.412,c)
  }
}
function posters(e,x){
  const dx=.836
  for(let j=0;j<3;j++){
    const m=x+j*dx
    e.bar(m-.302,m+.302,1.364,2.272,ink,.037,.078)
    e.panel(m-.278,m+.278,1.391,2.243,white,.121)
    if(j===1){
      e.sign(m-.219,m+.219,1.428,1.873,'KEEP','GOING',{fg:'#252324'},.147)
      for(let i=-1;i<2;i++){
        const u=m+.111*i
        const v=e.l.q
        e.l.k.triangle(v(u-.09,.145,1.951),v(u+.089,.145,1.951),v(u+.055*i,.145,2.153),butter)
      }
    }else{
      e.sign(m-.222,m+.222,1.587,2.023,j?'RAIN':'shine','',{fg:'#21202d'},.147)
      e.panel(m-.097,m+.099,1.521,1.534,j?0xffcc26:0x4185a4,.143)
    }
  }
}
export function television({s,k,w,d,doors,left,right}){
  const {post,q}=s
  projector(s,3.838,-3.752,pi/2)
  extraDoor(s,5.441)
  left.bar(1.424,4.145,1.166,2.949,ink,.069,.13)
  left.panel(1.461,4.107,1.227,2.914,0xf8f7f3,.207)
  left.bar(1.33,4.235,2.874,2.974,white,.137,.129)
  left.bar(2.103,3.202,.699,.766,walnut,.594,.152)
  for(const x of [2.152,2.439,3.143])left.bar(x-.033,x+.033,.066,.706,ink,.526,.161)
  left.bar(2.116,3.208,.036,.127,black,.549,.156)
  left.bar(2.506,3.117,.337,.634,black,.371,.261)
  const cable=[[3.076,.372,.226],[3.418,.605,.052],[3.505,.752,.029],[3.64,.641,.028],[3.591,.154,.146],[3.542,.087,.286]]
  for(const i of signs){
    const pt=([u,v,h])=>left.l.q(u+.013*i,v,h+.013*i)
    for(let j=1;j<cable.length;j++)beam(k,pt(cable[j-1]),pt(cable[j]),.011,.014,i>0?0x955238:black)
  }
  left.bar(3.487,3.641,.221,.356,white,.081,.096)
  right.panel(.083,d-.073,.127,3.028,white,.092)
  posters(right,1.829)
  // Back cushions occupy only the garden end. The remaining two
  // benches are low and covered by striped throws facing the screen.
  stripeSofa(s,w-.653,-3.082,3.588,-pi/2,false)
  post(w-.278,-4.07,.149,1.635,.405,.964,0x21477c)
  for(const j of signs)stripeSofa(s,w-2.35,-3.102+1.454*j,2.681,j>0?0:pi,false)
  plush(s,w-.665,-3.611,.479,pi/2,white,1.23)
  plush(s,w-.646,-2.381,.479,pi/2,0xe08c57,.641)
  plush(s,w-.621,-4.391,.479,pi/2,0x6089ae,.712)
  plush(s,w-1.236,-1.693,.479,2.439,0xb0a496,.886)
  plush(s,w-1.618,-4.584,.479,.341,butter,.803)
  plush(s,3.023,-4.953,.041,1.251,peach,1.141,true)
  for(const x of [4.712,6.008])lowTable(s,x,-3.124,1.268,1.984)
  for(let i=0;i<3;i++){
    const f=room(s,3.733,-2.776-.552*i,pi/7)
    f.base(arc(0,0,.287,.289,0,pi*2,6),.036,.467,i===0?butter:i===1?0x4788b5:sky)
  }
  const wall=edge(s,[w,0],[0,0])
  wall.sign(3.521,4.926,1.774,1.957,'观影结束，请关闭设备','',{fg:'#373739'},.117)
  wall.panel(3.609,4.849,1.691,1.711,ink,.118)
  for(let j=0;j<5;j++){
    const u=3.689+.267*j
    wall.panel(u,u+.079,1.49,1.571,ink,.118)
    wall.panel(u+.01,u+.033,1.511,1.561,white,.12)
  }
  k.passage('Diligentia B211 · screen',q(doors[0],-1.287),q(1.935,-1.897),q(2.293,-3.258),q(3.061,-3.258))
}
function sideTable(s,x,z){
  const {post}=s
  s.base(arc(x,z,.267,.267,0,2*pi,13),.536,.553,white)
  column(s,x,z,.019,.063,.54,metal,7)
  for(let j=0;j<3;j++)post(x,z,.029,.389,.048,.072,metal,metal,j*pi/3)
}
function leisure(c,w,h){
  // Original line drawing in the position of the leisure wall decal.
  c.scale(w/600,h/400)
  const ink='#2f2627'
  c.fillStyle=c.strokeStyle=ink
  c.lineWidth=12;c.lineJoin=c.lineCap='round'
  const line=(...pts)=>{
    c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.stroke()
  }
  function dot(x,y,r){c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()}
  line([61,95],[196,95],[178,274],[85,274],[61,95])
  c.fillRect(57,82,145,31)
  for(let j=0;j<3;j++)line([79+j*46,59],[86+j*46,48],[76+j*46,27])
  dot(127,191,26)
  c.font='bold 31px sans-serif'
  for(const [i,t] of [...'享受闲暇'].entries())c.fillText(t,235,77+49*i)
  for(const [i,t] of [...'慢慢生活'].entries())c.fillText(t,293,116+42*i)
  line([378,252],[404,167],[494,167],[524,252],[477,222],[427,222],[378,252])
  dot(486,192,7);dot(469,193,7)
  line([417,181],[417,204]);line([405,193],[429,193])
  for(let j=0;j<4;j++)dot(379+53*j,287+24*Math.cos(2*j),6+j)
  c.font='italic 700 51px serif';c.fillText('Leisure Time',52,354)
}
export function recreation({s,k,w,d,doors,left,right}){
  const {post,q}=s
  extraDoor(s,5.655)
  const pool=room(s,4.607,-1.539,-pi/2,.012)
  snookerTable(pool,true)
  for(const i of signs)beam(k,pool.q(-.719+i*.081,.027,.952),pool.q(-.735+i*.071,1.489,.949),.018,.018,0xc48a45,.011,.011)
  left.bar(.218,1.963,.057,1.151,0xb6b6ae,.409,.09)
  for(let j=0;j<4;j++)left.bar(.234+.421*j,.641+.421*j,.132,1.119,0xc4c4bb,.036,.507)
  lounge(s,1.659,-d+.664,1.954,pi,0x6fc07a)
  plush(s,1.728,-d+.721,.446,.129,0xbcbac6,1.064)
  plush(s,1.164,-d+.728,.448,.165,butter,.681)
  lowTable(s,1.647,-3.941,1.417,.705)
  for(const x of [.384,2.955,4.795])sideTable(s,x,-d+.774)
  for(let j=0;j<3;j++){
    const f=room(s,3.542+.684*j,-4.314+(j%2)*.578,pi*.121*j)
    f.base(arc(0,0,.433,.416,0,pi*2,6),.033,.446,j===1?olive:plum)
  }
  const stand=room(s,w-.721,-4.793,pi/2-.199)
  stand.post(0,0,1.297,.089,1.038,1.799,ink)
  stand.post(0,.051,1.257,.024,1.067,1.763,0x162333)
  const glass=edge(stand,[-.62,.066],[.62,.066])
  glass.pane(0,1.24,1.077,1.754,0x465670,.002,1,1,'studioMirror')
  for(const i of signs)stand.post(.133*i,0,.049,.051,.092,1.04,black)
  stand.post(0,0,.872,.077,.074,.134,ink)
  for(const j of signs)stand.post(.364*j,0,.044,.528,.037,.084,black)
  const Q=right.l.q
  k.art.illustration('Diligentia · leisure decal',600,400,leisure)([Q(1.865,.085,1.043),Q(3.835,.085,1.043),
    Q(3.835,.085,2.355),Q(1.865,.085,2.355)])
  const rug=room(s,5.647,-4.342,.052)
  rug.patch(0,0,1.017,1.691,0xe5decf,.027)
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
    const t=(i+3*j)%5
    if(t)rug.patch(.226*i-.348,-.666+.263*j,.164,.171,[white,plum,butter,olive,ink][t],.031,0xffffff,.21*t)
  }
  k.passage('Diligentia B213 · blue billiard table',q(doors[0],-1.337),q(1.944,-2.969),q(3.474,-3.021))
  k.passage('Diligentia B213 · TV stand',q(3.474,-3.021),q(5.859,-3.021),q(6.002,-4.532))
}
