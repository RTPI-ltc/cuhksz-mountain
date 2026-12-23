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
  graphite(front,w-doors[0]+.683,w-.076,.218,true)
  graphite(front,.072,w-doors[0]-.687,.218,false)
  graphite(right,1.38,d-.121,.135,false)
  piano(s,3.855,-.604,pi,0x241f28)
  projector(s,3.344,-3.108,-pi/2)
  right.bar(1.328,5.327,2.663,2.796,white,.157,.183)
  right.bar(1.338,5.301,2.594,2.667,0xdedcdb,.101,.214)
  // The screen is rolled up and the writing wall shows behind it.
  right.bar(1.438,5.173,.996,1.052,walnut,.11,.441)
  for(const z of [1.619,2.741,3.801,4.867]){
    column(right.l,z,.489,.035,.034,.998,white,8)
    column(right.l,z,.489,.129,.018,.081,white,8,.044)
  }
  benches(edge(s,[.079,-d],[w-.065,-d]),true)
  benches(edge(s,[0,-.167],[0,-d+1.345]))
  const f=room(s,1.261,-d+1.83)
  for(let i=0;i<3;i++){
    squish(f,1.044+i*.819,.122-.143*i,.352,.861,.752,.678,i===1?0xe2d8c7:sapphire,1)
  }
  f.post(2.056,.061,.094,.017,.453,.501,putty)
  post(2.19,-.739,.653,.46,.038,.427,sky)
  post(1.638,-.52,.382,.487,.031,.791,black)
  k.passage('Diligentia B207 · stepped classroom',q(doors[0],-1.288),q(5.862,-2.674),q(1.966,-2.674))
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
function stripeSofa(s,x,z,w,a=0){
  const f=room(s,x,z,a),{post}=f
  const n=Math.round(w/.221)
  post(0,0,w,.806,.134,.411,0x978f95)
  post(0,.331,w,.173,.392,.871,0x245185)
  for(let j=0;j<n;j++){
    const c=[0x4a92a9,white,0x598da0,0xd1e1d8,0x7ab1c9][j%5],u=((j+.5)/n-.5)*w
    post(u,-.079,w/n,.726,.403,.476,c)
    post(u,-.426,w/n,.05,.328,.412,c)
  }
}
function posters(e,x){
  const dx=.758
  for(let j=0;j<3;j++){
    const m=x+j*dx
    e.bar(m-.302,m+.302,1.364,2.272,ink,.037,.078)
    e.panel(m-.278,m+.278,1.391,2.243,white,.121)
    if(j===1){
      e.sign(m-.219,m+.219,1.428,1.873,'ONE  OF','A  KIND',{fg:'#252324'},.147)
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
  extraDoor(s,4.944)
  left.bar(1.282,4.185,.933,2.684,ink,.068,.146)
  left.panel(1.313,4.155,1.003,2.639,0xe9e8e5,.219)
  left.bar(1.19,4.269,2.633,2.768,white,.146,.137)
  left.bar(2.147,3.32,.723,.778,walnut,.604,.156)
  for(const x of [2.211,2.501,3.244])left.bar(x-.033,x+.033,.066,.729,ink,.526,.161)
  left.bar(2.181,3.25,.033,.129,black,.553,.17)
  left.bar(2.612,3.073,.338,.66,black,.379,.245)
  posters(right,1.636)
  stripeSofa(s,w-.584,-3.381,3.784,-pi/2)
  for(const j of signs)stripeSofa(s,w-2.164,-3.389+1.481*j,2.141,j>0?0:pi)
  plush(s,w-.662,-3.447,.475,pi/2,white,1.121)
  plush(s,w-.681,-2.393,.475,pi/2,0x729ebc,.729)
  plush(s,w-.669,-4.452,.475,pi/2,0xe29067,.724)
  plush(s,w-1.638,-1.914,.475,pi,0xb0a496,.888)
  plush(s,w-1.683,-4.771,.475,.327,butter,.848)
  plush(s,3.078,-4.848,.044,1.231,peach,1.187,true)
  lowTable(s,5.581,-3.396,1.562,1.541)
  for(let i=0;i<3;i++){
    const f=room(s,4.324,-2.682-.694*i,pi/7)
    f.base(arc(0,0,.314,.328,0,pi*2,6),.039,.451,i===0?butter:i===1?0x4788b5:sky)
  }
  post(3.616,-.271,.714,.031,1.601,1.627,ink)
  const wall=edge(s,[w,0],[0,0])
  wall.sign(3.352,4.995,1.723,2.013,'观影结束，请关闭设备','',{fg:'#373739'},.231)
  k.passage('Diligentia B211 · screen',q(doors[0],-1.287),q(1.935,-1.897),q(2.293,-3.258),q(3.495,-3.258))
}
function sideTable(s,x,z){
  const {post}=s
  s.base(arc(x,z,.267,.267,0,2*pi,13),.536,.553,white)
  column(s,x,z,.019,.063,.54,metal,7)
  for(let j=0;j<3;j++)post(x,z,.029,.389,.048,.072,metal,metal,j*pi/3)
}
export function recreation({s,k,w,d,doors,left}){
  const {post,q}=s
  extraDoor(s,5.971)
  const pool=room(s,3.949,-2.615,pi/2,.012)
  snookerTable(pool,true)
  // Two cues lying on the rail. The original model has blue cloth
  // on a light frame, unlike the green baize in Shaw.
  for(const i of signs)beam(k,pool.q(-.564+i*.094,.089,.963),pool.q(-.221+i*.087,1.582,.947),.022,.022,0xc48a45,.013,.013)
  left.bar(.381,2.464,.057,1.151,0xb6b6ae,.409,.09)
  for(let j=0;j<4;j++)left.bar(.406+.512*j,.875+.512*j,.132,1.114,0xadaea6,.036,.507)
  lounge(s,5.726,-d+.714,1.991,pi,0x6fc07a)
  plush(s,5.841,-d+.683,.446,.129,0xbcbac6,.897)
  plush(s,5.315,-d+.714,.448,.165,butter,.681)
  lowTable(s,5.773,-4.003,1.42,.581)
  for(const x of [4.267,7.039,1.923])sideTable(s,x,-d+.757)
  for(let j=0;j<3;j++){
    const f=room(s,2.467+.588*j,-4.932,j%2?pi/3:0)
    f.base(arc(0,0,.33,.33,0,pi*2,6),.021,.427,j===1?plum:olive)
  }
  const stand=room(s,w-.672,-1.081,pi/2+.314)
  stand.post(0,0,1.328,.096,.963,1.722,ink)
  stand.post(0,.051,1.277,.024,.994,1.693,0x162333)
  stand.post(0,0,.079,.057,.085,1.004,black)
  stand.post(0,0,.808,.077,.074,.134,ink)
  for(const j of signs)stand.post(.341*j,0,.041,.501,.033,.082,black)
  const wall=edge(s,[w,0],[0,0])
  wall.sign(2.307,3.713,1.374,1.751,'Leisure Time','',{fg:'#362259'},.227)
  for(let j=0;j<5;j++)wall.bar(2.76+.107*j,2.824+.107*j,1.793,1.839+.184*Math.abs(Math.cos(j)),ink,.029,.211)
  k.passage('Diligentia B213 · blue billiard table',q(doors[0],-1.337),q(1.315,-3.958),q(3.474,-4.082))
  k.passage('Diligentia B213 · TV stand',q(doors[0],-.882),q(5.595,-.912))
}
