// VR 236–241 documents six ground-floor common rooms at Diligentia A.
// Their order and hull use a reconstructed floor plan. The fixtures are
// modelled in the same local frame as each doorway and window.
import {edge,milk,metal,frame} from './envelope.js'
import {arc,signs,pi} from './site.js'
import {room,white,black,ceiling,picture} from './community-rooms.js'
import {wall,lights,pot,analogClock} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {aircon} from './food-hall.js'
import {lounge,pad} from './library-fixtures.js'
import {activity} from './dili-activity.js'
import {beam,column} from './spatial.js'
import {snookerTable} from './shaw-commons.js'

const leaf=0x92bf4a
const rooms=[
  [103,'社团室',19.579,23.036,20.967],
  [105,'洽谈室',23.036,26.441,25.231],
  [106,'阅读室',26.441,33.674,29.644],
  [109,'斯诺克室',20.774,27.236,22.046],
  [110,'学习室',8.816,15.674,14.334]
]

// Tall exposed beams, conduits, suspended strips and individual air
// cassettes. A101 has its own lower slatted and plasterboard ceiling.
function highCeiling(g,n,a,b,z,Z,H){
  const center=(a+b)/2,v=(z+Z)/2,w=b-a,d=Math.abs(Z-z),{post,k,q}=g
  post(center,v,w,d,H,H+.098,white,white,0,true)
  const pipe=(x,v,X,V,y,r=.029,c=0xdfe2e0)=>beam(k,q(x,v,y),q(X,V,y),r,r,c)
  const cassette=(x,v)=>{
    for(const t of signs)for(const j of signs)post(x+t*.347,v+j*.348,.019,.019,H-.61,H,metal)
    post(x,v,.872,.871,H-.641,H-.367,0xdfdeda,white,0,true)
    aircon(g,x,v,H-.65)
  }
  const strip=(x,v,y,length=1.271)=>{
    for(const t of signs)post(x+t*.377,v,.012,.013,y+.02,H,metal)
    post(x,v,length,.092,y,y+.071,0xb0b4b2)
    g.diffuser(x,v,y-.008,length-.04,.094,3.86,y-.132,.947)
  }
  pipe(a+.189,v-2.288,a+.189,v+2.409,H-.36,.071)
  pipe(a+.106,v-2.419,a+.106,v+2.334,H-.379,.046)
  pipe(a+.113,v-2.413,b-.314,v-2.413,H-.367,.074)
  pipe(a+.161,v+2.336,b-.161,v+2.336,H-.363,.053)
  if(n===110||n===109){
    post(center,v,.342,d,H-.487,H,white,white,0,true)
    for(const t of signs){
      const x=center+t*w*.254
      const dz=n===110?-.713:.413
      cassette(x,v+dz)
      post(x,v+dz*.49,.189,1.761,H-.508,H-.307,0xf3f4ef)
      strip(x,v+1.677,H-.991,1.346)
      strip(x,v-1.932,H-.986,1.346)
      post(x,v+.017,1.073,.091,H-.15,H,white)
    }
    post(center,v-1.466,w-.028,.244,H-.395,H,white,white,0,true)
  }else{
    post(center,n===106?-2.041:-1.619,w-.013,.411,H-.758,H,white,white,0,true)
    const x=n===106?a+1.72:center
    cassette(x,-3.573)
    for(const vz of [-1.01,-4.781])strip(x,vz,H-1.058,1.411)
    if(n===106){
      strip(b-1.641,-1.811,H-1.033,1.43)
      post(a+.762,-2.883,.088,5.109,H-.569,H-.42,0xf4f0eb)
    }
    for(const delta of [-.293,.293])post(x+delta,-2.408,.192,1.531,H-.514,H-.301,0xe4e8e8)
    post(center,-.319,w,.577,n===106?2.284:2.423,n===106?2.485:H,0xf0f3f0,white,0,true)
  }
  // A small return duct and the detector above the entrance.
  const u=n===109||n===110?b-.783:a+.541
  post(u,z+Math.sign(Z-z)*.286,.371,.622,2.703,2.896,0xe5e7e5)
  for(let j=-2;j<=2;j++)post(u+.054*j,z+Math.sign(Z-z)*.586,.031,.022,2.739,2.839,0x5f676d)
}

function daylight(g,z,a,b,n,H,panes,exterior){
  const e=edge(g,[a,z],[b,z]),w=b-a
  const sill=n===101?.104:n===110?.767:n===109?.827:.947
  const head=n===101?2.721:n===110||n===109?2.668:2.35
  const coat=0xf0f3f3
  const plaster=(l,r,y,t)=>e.bar(l,r,y,t,coat,.163,-.077)
  plaster(0,w,-.027,sill)
  const band=n===106
  plaster(0,w,head,band?2.481:H+.051)
  const clear=n===101?exterior:panes
  const ends=n===101?[.131,w-.13]:n===110?[.928,w-.925]:n===109?[.913,w-.913]:n===106?[.728,w-.576]:[.551,w-.563]
  const [l,r]=ends
  plaster(0,l,sill,head)
  plaster(r,w,sill,head)
  const opening=(lo,hi,count)=>{
    lights(g,clear,[a+lo,z],[a+hi,z],count,sill,head,.05,milk,false)
    for(const h of [sill,head-.407])e.bar(lo,hi,h-.028,h+.028,milk,.146,-.069)
    e.bar(lo-.034,hi+.034,sill-.041,sill+.018,milk,.362,-.171)
    if(n===106||n===109||n===110){
      const mid=(lo+hi)/2
      e.bar(mid-.024,mid+.021,sill,head-.398,metal,.115,-.063)
      const sign=n>106?1:-1
      for(let j=0;j<(n===106?9:5);j++){
        const y=head-.067-.061*j
        e.bar(lo+.032,hi-.032,y,y+.017,0xe3e9ea,.048,sign*.112)
      }
      for(const t of signs)g.post(a+mid+t*.065,z+sign*.069,.02,.078,sill+.466,sill+.573,frame)
    }
  }
  if(n===101)opening(l,r,9)
  else if(n===105||n===103)opening(l,r,3)
  else{
    const lo=w*.5-(n===106?.476:.329),hi=w*.5+(n===106?.476:.329)
    opening(l,lo,3)
    opening(hi,r,3)
    plaster(lo,hi,sill,head)
    if(band){
      for(const [x,X] of [[0,lo-.84],[lo,hi],[hi+.84,w]])plaster(x,X,2.481,H+.05)
      for(const [x,X] of [[lo-.84,lo],[hi,hi+.84]]){
        lights(g,panes,[a+x,z],[a+X,z],1,2.481,H-.344,.058,milk,false)
        plaster(x,X,H-.344,H+.05)
      }
    }
  }
}

function door(g,panes,exterior,num,label,a,b,x){
  const {k}=g
  const rear=num>106,H=num===106?4.135:3.884
  const z=rear?-8.334:-6.064,Z=rear?-14.166:0
  const e=edge(g,rear?[a,z]:[b,z],rear?[b,z]:[a,z]),f=e.l
  const w=e.w,u=rear?x-a:b-x,m=u-.625,M=u+.625
  e.bar(0,m,-.053,H,white,.147,-.073)
  e.bar(M,w,-.053,H,white,.147,-.073)
  e.bar(m,M,2.29,H,white,.147,-.073)
  for(const t of [m,M])e.bar(t-.044,t+.05,0,2.36,leaf,.208,-.098)
  e.bar(m,M,2.272,2.361,leaf,.213,-.104)
  e.sign(m+.082,M-.093,2.397,2.676,'A '+num+'　'+label,'',{bg:'#275a45',fg:'#fffdf1'},.093)
  const hinge=num===110?M:m
  const d=edge(f,[hinge,0],[hinge,-1.136])
  d.bar(0,d.w,0,.893,leaf,.056,-.028)
  d.bar(0,d.w,2.104,2.241,leaf,.056,-.028)
  d.bar(0,.701,.881,2.117,leaf,.056,-.028)
  d.bar(.973,1.136,.881,2.117,leaf,.056,-.028)
  lights(d.l,panes,[.703,0],[.97,0],1,.911,2.077,.027,milk,false)
  d.bar(.982,1.046,.825,.885,metal,.197,-.104)
  d.bar(.849,1.043,.807,.849,metal,.193,-.094)
  k.passage('Diligentia A '+num+' · door',g.q(x,-7.188),f.q(u,num===110?-1.146:-1.584))
  wall(g,[a,z],[a,Z],.116,-.043,5.861)
  for(const dx of [a+.064,b-.067])g.post(dx,(z+Z)/2,.027,Math.abs(Z-z)-.085,.018,.109,0x858e96)
  daylight(g,Z,a,b,num,H,panes,exterior)
  const center=(a+b)*.5,v=(z+Z)*.5
  g.patch(center,v,w-.075,Math.abs(Z-z)-.106,'studyTile',.019,0xe6f2ff)
  highCeiling(g,num,a,b,z,Z,H)
}
export function gardenA(g,exterior,panes){
  const {k,post,patch,q}=g
  // VR 236, 239 and 240 look out to trees. Turn these rooms onto
  // the outside wall; the opposing yellow reveals face the gallery.
  const side=room(g,33.677,19.579,-pi/2),snooker=room(g,-1.617,0),classroom=room(g,2.471,0)
  for(const row of rooms){
    const n=row[0]
    door(n===109?snooker:n===110?classroom:side,panes,exterior,...row)
  }
  post(27.788,-1.728,.117,3.45,3.884,4.282,white)
  post(30.659,-.084,5.944,.154,3.881,4.233,white)
  post(22.606,-3.027,6.013,6.033,-.022,5.864,white)
  post(25.692,-11.197,.121,5.927,-.047,5.852,white)
  post(30.607,-14.137,6.194,.127,-.022,5.856,white)
  lights(g,panes,[25.684,-14.14],[27.609,-14.14],2,.014,2.916,.068,milk)
  lights(g,panes,[25.644,-.016],[27.57,-.016],2,.014,2.919,.069,milk)
  post(26.584,.009,1.924,.082,2.933,3.101,white)
  side.post(19.643,-3.112,.114,5.936,-.011,4.121,white)
  const arch=edge(g,[19.601,.049],[33.743,.049])
  for(const [a,b] of [[.009,6.054],[7.941,14.117]])arch.panel(a,b,.001,2.78,0xe7aa3e,.116)
  for(let j=0;j<2;j++){
    const a=.582+j*1.855
    arch.bar(a,a+1.513,.122,2.181,0x963b46,.064,.168)
    arch.panel(a+.095,a+1.416,.337,1.966,0xefe3c2,.248)
    for(let i=0;i<6;i++)arch.panel(a+.182,a+(i%2?.941:1.294),1.795-.195*i,1.824-.195*i,0xc09f65,.261)
  }
  daylight(g,0,8.793,19.579,101,3.121,panes,exterior)
  post(17.294,-5.982,4.602,.113,.014,5.849,white)
  post(15.046,-4.929,.092,2.093,.014,3.179,white)
  // Leave headroom for the exposed ducts and high lights. The former
  // solid box cut through every high window at the corridor soffit.
  post(21.066,-7.106,25.271,14.166,4.243,5.854,milk,milk,0,true)
  for(const [a,b] of [[18.143,19.16]])
    post((a+b)/2,-11.228,b-a,5.904,-.018,4.26,0xe7e9e7)
  post(33.621,-7.109,.114,14.198,4.011,4.277,white)
  patch(18.076,-7.198,15.131,2.211,'polished',.017)
  patch(14.115,-3.037,10.716,5.94,'polished',.016)
  patch(26.641,-7.069,1.917,14.069,'polished',.024)
  ceiling(g,16.719,-7.196,17.953,2.231,2.916,white,3.137,false)
  ceiling(g,26.641,-7.083,1.979,14.122,2.916,white,3.211,false)
  activity(g,panes)
  loungeRooms(side)
  pool(snooker)
  study(classroom)
  k.passage('Diligentia A · ground floor corridor',q(11.574,-7.186),q(26.534,-7.186))
  k.passage('Diligentia A · turn towards A106',q(26.534,-7.186),side.q(29.644,-7.188))
  k.passage('Diligentia A · return to the reading room',q(26.534,-1.115),q(26.534,-13.421))
}

function stool(s,x,z,c){
  s.post(x,z,.444,.458,.011,.327,c)
  s.post(x,z,.468,.481,.306,.427,c)
  for(const i of signs)s.post(x+i*.168,z,.061,.309,.004,.028,black)
}

// A106 has light open shelving with unevenly filled compartments.
// Only the front of a book is drawn. Shelves and dividers cast shadows.
function bookcase(e,n){
  const {post,q,k}=e.l,wood=0xe4c694,columns=e.w/n
  k.span?.(e.l,'case',e.w/2,0,e.w,.33)
  post(e.w/2,-.149,e.w,.048,.042,2.34,0xd7ba88)
  for(let j=0;j<=6;j++)post(e.w/2,0,e.w,.357,.058+j*.38,.089+j*.38,wood)
  for(let i=0;i<=n;i++)post(i*columns,0,.027,.353,.038,2.37,wood)
  const colors=[0xe3daca,0x314e69,0x913c41,0xe4b339,0x3f7879,0x2f3037,0xc46348,0x71894c,0xe6bd9c]
  for(let i=0;i<n;i++)for(let j=0;j<6;j++){
    const y=.091+j*.38
    let x=columns*i+.027
    const count=4+(i*11+j*7+n)%13
    for(let m=0;m<count;m++){
      const t=(i*133+j*7+m*17+n)%67
      const w=.024+(t%7)*.004,H=.186+t%11*.011,side=m>count-4&&count<12?-.047:0
      if(x+w>columns*(i+1)-.021)break
      const p=(u,v,z=.063)=>q(x+u+side*v/H,z,y+v)
      k.quad(p(0,0),p(w,0),p(w,H),p(0,H),colors[(t+i+j)%colors.length])
      k.quad(p(w,H),p(w,0),p(w,0,-.121),p(w,H,-.121),0x836950)
      k.quad(p(0,H),p(w,H),p(w,H,-.112),p(0,H,-.112),0xffedcc)
      k.quad(p(.003,.036,.066),p(w-.003,.036,.066),p(w-.003,.061,.066),p(.003,.061,.066),0xf7f1da)
      x+=w+.002
    }
    if(count<=7)for(let m=0;m<4;m++)post((i+.75)*columns,.007,.234,.165,y+m*.032,y+m*.032+.031,colors[(m+i+j)%7])
  }
}
function littleTablePlant(s,x,z,h){
  pot(room(s,x,z,0,h),0,0,.283)
}

function reading(s){
  const {q,post,k}=s
  bookcase(edge(s,[27.414,-.255],[27.414,-5.656]),6)
  bookcase(edge(s,[33.331,-3.129],[33.331,-.252]),3)
  // Recessed doorway and return. Keep the left side of the table clear.
  post(26.821,-3.052,.709,5.834,.014,4.145,white)
  post(31.925,-4.713,2.994,2.823,-.023,4.126,white)
  post(30.527,-3.121,.184,.387,.013,3.91,white)
  bookcase(edge(s,[30.67,-3.123],[33.109,-3.123]),3)
  const x=31.756,z=-1.928
  post(x,z,3.01,1.054,.708,.76,0xc5c1ae,0xf2f4ea,0,true)
  for(const dx of signs)for(const dz of signs){
    post(x+1.396*dx,z+.417*dz,.054,.057,.018,.724,frame)
  }
  const palette=[0xe3be37,0x824047,0x73a890,0x344e87]
  for(const dir of signs)for(let i=0;i<4;i++)
    chair(s,30.771+.696*i,z+dir*.694,dir>0?.029:pi+.042,palette[(i+(dir>0?1:0))%4])
  chair(s,29.971,z,-pi/2,0xf2c62d)
  littleTablePlant(s,31.093,-1.706,.764)
  littleTablePlant(s,32.361,-1.477,.764)
  pad(s,32.091,-2.241,.761,0x9c4147,-.09)
  for(const [i,c] of [0xd85435,0xe48135,0x389666,0xe7b237].entries())stool(s,29.096+i*.556,-.379,c)
  const side=edge(s,[27.236,-5.962],[30.42,-5.962])
  analogClock(side,1.035,1.946,.256)
  side.bar(1.358,1.468,1.219,1.377,frame,.023,.017)
  const window=edge(s,[33.543,-.111],[26.498,-.111])
  window.bar(3.198,3.839,1.685,2.101,milk,.016,.014)
  for(let j=0;j<4;j++)window.panel(3.261,j?3.681:3.8,1.971-j*.059,1.986-j*.059,0x68747d,.042)
  column(s,27.904,-.428,.144,.016,.364,0x434951,11,.184)
  column(s,27.904,-.428,.192,.36,.389,metal,11)
  k.passage('Diligentia A106 · bookshelves',q(29.644,-4.48),q(28.714,-3.831),q(28.714,-1.464))
}

function highSeat(s,x,z,a,wood=false){
  const g=room(s,x,z,a),tube=wood?0xb9783a:metal
  for(const i of signs)for(const t of signs)beam(s.k,g.q(i*.161,t*.182,.721),g.q(i*.199,t*.205,.033),.029,.029,tube)
  for(const i of signs){
    g.post(0,i*.193,.358,.033,.269,.295,tube)
    g.post(i*.189,0,.034,.396,.258,.288,tube)
  }
  g.post(0,0,.438,.426,.716,.768,0xebe8dc,0xfffdf2)
  g.post(0,.193,.414,.062,.768,wood?.897:1.021,white)
}

function loungeRooms(s){
  const {k,q,post}=s
  // The white counter in 240 runs towards the single low window.
  post(21.563,-1.546,.889,2.612,1.012,1.092,0xeaddbc,white)
  for(const t of signs)post(21.563,-1.546+t*1.253,.883,.108,.017,1.027,0xc4bcae)
  for(let i=0;i<4;i++)highSeat(s,22.703,-3.198-i*.737,-pi*.5)
  for(const x of [20.813,22.257])for(const z of [-.795,-1.554,-2.27])highSeat(s,x,z,x>21?-pi/2:pi/2,true)
  highSeat(s,21.483,-3.208,pi,true)
  pot(s,20.663,-.446,.346)
  // Side stools on the long wall, clear of the swing of the green leaf.
  for(const t of [.669,1.208])highSeat(s,19.91,-t,pi/2,true)
  const note=edge(s,[19.721,-.209],[19.661,-5.911])
  note.bar(2.663,2.901,1.789,1.866,0xe3e4df,.012,.003)
  note.panel(2.671,2.889,1.812,1.829,0x4b4e57,.024)

  // A105: the television is on the left when looking in through the
  // doorway. The second three-seat sofa is at right angles to the window.
  lounge(s,24.746,-.558,2.531,0,0x929c9e)
  lounge(s,23.583,-2.272,2.338,pi/2,0x8c989a)
  post(25.182,-2.275,.674,1.372,.382,.444,0xd4c9ae,0xf1e4c9)
  for(const m of signs)post(25.183,-2.27+.611*m,.668,.062,.019,.399,0xd3c6aa)
  littleTablePlant(s,25.222,-2.102,.444)
  post(23.619,-4.081,.825,1.187,.511,.581,0xe1d6be)
  for(const m of signs)post(23.611,-4.081+.544*m,.777,.084,.025,.522,0xe0d4ba)
  const tv=edge(s,[26.325,-5.763],[26.325,-.273])
  tv.bar(2.082,3.446,.924,1.663,0x15171b,.082,.016)
  tv.panel(2.101,3.426,.946,1.647,0x151b24,.114)
  tv.bar(2.638,2.649,.714,.929,frame,.021,.046)
  tv.bar(2.674,2.686,.707,.929,frame,.021,.046)
  s.post(26.287,-4.742,.215,2.589,.012,3.874,white)
  const photo=edge(s,[23.163,-.313],[23.163,-5.874])
  photo.bar(2.271,3.641,2.089,2.493,0xb79466,.064,.003)
  photo.panel(2.311,3.598,2.132,2.449,0xedeae0,.082)
  for(let j=0;j<4;j++)photo.panel(2.359+j*.317,2.632+j*.317,2.188,2.392,j%2?0x829083:0x77858d,.092)
  pot(s,23.561,-5.498,1.327)
  s.post(24.166,-5.884,.078,.059,1.226,1.356,frame)
  reading(s)
  k.passage('Diligentia A103 · club room',q(20.967,-4.481),q(20.428,-3.411),q(20.419,-2.865))
  k.passage('Diligentia A105 · coffee table',q(25.231,-4.481),q(25.166,-3.571))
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
  // The long direction of the table is perpendicular to the two windows.
  // A stepped wall return carries the palm print and the wall clock.
  const front=edge(s,[20.862,-8.482],[20.862,-14.084])
  picture(front,2.789,1.736,5.49,3.339,'Diligentia A109 · palm fronds',leaves,.084)
  post(21.168,-8.674,.772,.426,.013,3.853,0x19333a)
  const turn=edge(s,[21.562,-8.431],[21.562,-8.928])
  turn.panel(0,turn.w,.126,3.771,0x1f3746,.041)
  snookerTable(room(s,24.373,-11.214,0,-.008),false,0x28a338)
  for(const [i,c] of [0xe5862f,0x78adaf,0xe08b42,0x7da7ab].entries()){
    const x=21.3,z=-10.423-i*.586
    const poly=arc(x,z,.339,.332,pi/6,pi/6+pi*2,6)
    s.base(poly,.022,.42,c,c)
    s.fill(poly,'carpet',.427,c)
  }
  pot(s,26.614,-13.446,1.222)
  pot(s,26.683,-8.94,1.319)
  analogClock(front,.484,2.468,.221)
  // Cue rack, felt scoreboard and the chalkboard beside the door.
  for(let i=0;i<6;i++){
    const z=-9.853-i*.093
    beam(k,q(26.956,z,.169),q(27.026,z,1.715),.022,.027,0xb28b5b,.014,.015)
  }
  for(const y of [.128,1.483])post(27.035,-10.146,.217,.703,y,y+.049,0x8f7448)
  const display=edge(s,[27.152,-13.936],[27.152,-8.468])
  display.bar(2.28,3.152,1.337,1.717,0x111914,.071,.009)
  for(let i=0;i<7;i++)display.panel(2.372+i*.101,2.447+i*.101,1.51,1.553,0xe5c06b,.093)
  const chalk=edge(s,[27.124,-8.429],[20.981,-8.429])
  chalk.bar(2.091,3.778,1.096,1.864,0xb78c59,.043,.011)
  chalk.panel(2.138,3.728,1.145,1.819,0x262635,.061)
  chalk.panel(2.715,3.138,1.455,1.606,0xeee8d8,.075)
  k.passage('Diligentia A109 · green table',q(22.046,-9.918),q(22.424,-10.426),q(22.424,-12.701))
}

function study(s){
  const {post,k,q}=s
  // Three groups of paired cantilever desks with two aisles, VR 237F.
  for(let i=0;i<6;i++)for(let j=0;j<3;j++){
    const x=9.686+Math.floor(i/2)*2.184+i%2*.745,z=-10.535-j*1.101
    post(x,z,.71,.504,.709,.746,0xbcbcb9,0xe2e4d8)
    post(x,z+.188,.655,.044,.403,.715,0xc4c9bf)
    for(const t of signs){
      post(x+t*.289,z+.084,.039,.071,.063,.707,0x91938f)
      post(x+t*.289,z,.048,.516,.045,.078,metal)
      post(x+t*.289,z+.217,.064,.067,.017,.046,frame)
      post(x+t*.289,z-.217,.064,.067,.017,.046,frame)
    }
    post(x,z+.188,.582,.016,.746,.749,0x858681)
    chair(s,x+.013*Math.sin(j),z-.529,pi+.044*Math.cos(i*j),0xb9c4c6)
  }
  const pin=edge(s,[15.578,-8.431],[8.929,-8.431])
  pin.bar(1.98,2.459,1.617,2.079,0xae8951,.031,.022)
  pin.panel(2.007,2.434,1.646,2.054,0xb88328,.055)
  // The view straight back in 237 is a near-blank plaster wall. The
  // edge of this cork board and the small label are its only landmarks.
  pin.bar(3.914,4.264,1.866,1.978,0xd4d7dc,.012,.012)
  pin.panel(3.921,4.257,1.872,1.973,0xf4f5ec,.025)
  for(let j=0;j<9;j++)pin.panel(3.942+j*.033,3.967+j*.033,1.944,1.955,0x414456,.028)
  for(let j=0;j<6;j++)pin.panel(3.981+j*.036,4.005+j*.036,1.906,1.928,0x353248,.028)
  pin.panel(3.922,4.256,1.875,1.897,0x353e69,.028)
  analogClock(pin,2.201,2.778,.144)
  const side=edge(s,[8.934,-8.476],[8.934,-14.123])
  for(let i=0;i<3;i++){
    const x=1.451+i*1.392
    side.bar(x,x+.584,1.559,2.224,0xb69969,.027,.017)
    side.panel(x+.031,x+.551,1.592,2.183,0xeae8d2,.052)
    for(let j=0;j<7;j++){
      const u=x+.191+.103*Math.sin(j*2+i),h=1.728+j*.048
      side.panel(u,u+.182,h,h+.031,0x656c59,.057)
    }
  }
  for(const t of signs){
    post(9.184,-8.836+t*.211,.4,.376,.021,.415,t<0?0x98c3c2:0xa5aba3)
    post(9.184,-8.836+t*.211,.404,.382,.411,.482,white)
  }
  k.passage('Diligentia A110 · windows',q(14.334,-9.533),q(13.246,-9.533),q(13.246,-12.218))
}
