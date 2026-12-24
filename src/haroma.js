import {handoff} from './handoff.js'
import {site,pi,signs,arc} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {glyph} from './lettering.js'
import {beam,column} from './spatial.js'
import {lights} from './sports-fixtures.js'
import {room} from './community-rooms.js'
import {entranceGlass,pivot} from './teaching-halls.js'
import {mealTable,leafyDivider} from './hall-furniture.js'
import {flowers} from './horticulture.js'
import {register} from './retail-counter.js'

const wine=0x832d32,rust=0x9f3e36,wood=0xb67445,cream=0xf2e1bf
const h=2.636,floor=.183,doorX=3.945,front=17.181
export function wordmark(s){
  const f=room(s,-3.831,-15.941,pi)
  const colors=[0x2e7ac1,0xb3557e,0xc44941,0xe9453f,0xe18c31,0xe4b839,0x8cbb4f,0x46a394]
  f.post(4.319,.105,9.104,.525,.143,.363,0x566670)
  for(let j=0;j<8;j++){
    glyph(f,'HARMONIA'[j],1.254+j*.921,.08,.354,.825,1.133,.282,colors[j],0xe5ddc3,false,.944)
  }
  const p=(u,v)=>f.q(u,.152,v)
  for(const [u,v,x,y,w] of [[.338,1.561,.68,1.26,.183],[.68,1.26,.38,.675,.291],
    [.441,.699,-.052,.342,.152],[.429,.746,.867,.797,.144],[.867,.797,1.274,1.195,.151],
    [.537,1.187,.059,1.087,.133],[.04,1.081,-.122,.777,.107],[.621,1.171,1.04,1.22,.108],[1.031,1.213,1.207,.993,.116]]){
    beam(s.k,p(u,v),p(x,y),.201,w,0x245c99)
  }
  column(f,.496,.151,.149,1.503,1.766,0x3678ae,9,.126)
  for(const i of signs)beam(s.k,p(8.119,1.517),p(8.119+i*.328,1.841),.162,.115,0x429cc5)
}

export function haroma(a){
  const {k}=a
  const s=room(a,0,0,0,floor),panes=[]
  k.art.area('Harmonia · Haroma',0.93)
  // Dining floor, on the plaza datum.
  s.post(-3.621,26.523,28.317,18.973,-.291,-.017,0xb19f89)
  s.patch(-3.626,26.58,28.306,18.871,'polished',.012,0x9d9688)
  s.post(-3.643,26.635,28.401,18.986,h,h+.139,0x343031,0x525151,0,true)
  street(s,panes)
  entrance(s,panes)
  dining(s,panes)
  k.flush('Harmonia · Haroma lower plaza')
  entranceGlass(k,panes,'Haroma · folded leaves')
}

// VR 185 and the B/C orientation photograph (Harmonia event 1371).
// The path descends at the gate, then runs level from the free-standing
// letters to the doors. Only the side stair rises towards the terrace.
function street(s){
  const {k,q,post}=s
  const ramp=site(k,[...s.p(0,0),s.angle],(x,z)=>{
    const t=Math.max(0,Math.min(1,(x+47.64)/9.57))
    return (1-t)*81.521+t*81.437
  })
  ramp.patch(-42.88,-24.874,9.792,6.395,'buff',.003)
  for(let j=0;j<10;j++){
    const x=-47.145+j*.934
    ramp.post(x,-24.833,.94,6.352,-.81,-.082,0xa5a096)
  }
  s.patch(-1.66,-.317,21.18,33.746,'honey',-.012)
  // Vertical banners and a chevron on the B arcade mark the crossing.
  for(let j=0;j<3;j++){
    const z=-14.32+j*7.05,x=10.194
    const e=edge(s,[x,z-1.024],[x,z+1.024])
    e.bar(0,2.046,-.103,3.726,0xf1eee8,.735,-.638)
    e.sign(.224,1.817,.109,3.577,['博文约礼','和而不同','祥波书院'][j],
      'HARMONIA',{fg:'#fbf6d7',bg:['#183845','#6c222f','#408bb0'][j],vertical:true},.147)
  }
  for(let i=0;i<6;i++){
    const z=-13.31+i*5.021,u=9.848
    post(u,z,.694,.711,-.049,.714,0x864836)
    s.patch(u,z,.694,.71,'bouquet',.716)
    flowers(s,u,z,.744,.73,.848,13)
  }
  const back=room(s,-21.736,25.923,pi)
  const logo=edge(back,[-9.22,0],[9.22,0])
  logo.bar(.054,18.369,27.703,29.465,0x5392b2,.095,1.753)
  logo.sign(.231,18.131,27.809,29.417,'Welcome to Harmonia College','',{bg:'#5494ad',fg:'#fbfffc',font:'700'},1.871)
  k.passage('Harmonia · main road and A steps',ramp.q(-47.021,-24.892),ramp.q(-38.164,-24.87),
    q(-33.238,-24.87,2.04),q(-32.78,-24.87,2.019),q(-27.639,-24.87,-.019),q(-26.57,-24.87,-.023))
}

function entrance(s,panes){
  const {k,post,q}=s
  // Red canopy, glazing set back behind its fascia and the yellow cabinet
  // seen to the left of the entrance in the college's route photograph.
  const face=edge(s,[10.507,front],[-17.844,front])
  for(const [x,X] of [[-17.842,-14.11],[-8.215,-6.311],[-1.582,-.93],[8.391,10.554]])
    post((x+X)/2,front,X-x,.272,-.342,h,rust)
  for(const [x,X] of [[-14.11,-8.215],[-6.311,-1.582],[-.93,doorX-.95],[doorX+.95,8.393]])
    lights(s,panes,[x,front],[X,front],Math.ceil((X-x)/1.392),.076,2.478,.072,0x404443,false)
  pivot(room(s,doorX,front),panes)
  face.bar(0,face.w,2.433,2.823,wine,.228,-.105)
  face.bar(4.001,face.w+.02,2.556,3.384,rust,1.37,.013,0x623339,true)
  face.bar(3.99,face.w+.03,3.332,3.407,milk,1.415,.027)
  face.bar(4.63,8.508,2.412,3.227,wine,.201,1.332,0x772c28,true)
  face.sign(4.677,8.451,2.434,3.204,'香 波 餐 厅','HAROMA CAFETERIA',{fg:'#ffeecb',serif:true},1.569)
  s.patch(doorX,front-.478,2.107,.987,'granite',.026,0x605c55)
  post(5.986,front-.674,1.673,1.083,-.063,1.912,0xefba32)
  for(let i=0;i<2;i++){
    const f=edge(s,[6.811-i*.816,front-1.237],[6.031-i*.816,front-1.237])
    f.panel(.051,.746,.488,1.752,0xf4eee4)
    f.panel(.091,.704,.77,1.332,0x688091,.036)
    for(let j=0;j<4;j++)f.panel(.131,.681,.821+j*.121,.846+j*.121,0xc1d5e1,.046)
    f.panel(.244,.726,.167,.319,frame)
  }
  for(const x of [-17.738,10.459])post(x,26.519,.178,19.316,-.282,h,0xe9e7db)
  post(-3.639,36.033,28.378,.216,-.321,h,0xb6aba5)
  k.passage('Harmonia · via the wordmark to Haroma',q(3.911,-24.874,-.037),q(3.911,-15.961,-.031),
    q(3.911,1.584,-.017),q(doorX,12.384,-.011),q(doorX,15.273,.012),q(doorX,17.383,.026),q(doorX,20.711,.017))
}

function chandelier(s,x,z){
  // Two staggered rings of filament lamps below the charcoal services.
  const {k,q}=s,p=(r,a,y)=>q(x+r*Math.sin(a),z+r*Math.cos(a),y)
  s.post(x,z,.019,.019,2.286,h,0xb3a18e)
  for(let i=0;i<15;i++){
    const a=i*pi*2/15,r=i%2?.495:.321,b=2.119+.18*(i%2)
    beam(k,p(0,a,2.331),p(r,a,b),.014,.02,0x997443)
    beam(k,p(r,a,b-.031),p(r,a,b+.117),.028,.027,0xe9cd7f)
    beam(k,p(r,a,b+.117),p(r,a,b+.201),.039,.035,0xfff7dc,.018,.018)
    const [u,,v]=p(r,a,b)
    k.fixture([u,b+.157+s.y(x,z),v],[
      p(r,a-.026,b+.101),p(r,a+.026,b+.101),p(r,a+.026,b+.206),p(r,a-.026,b+.206)
    ],.002,.001,0)
  }
  s.diffuser(x,z,2.256,0,0,5.14,2.342,1.182)
}

function counter(s,panes){
  const e=edge(s,[8.831,21.696],[8.831,34.972]),f=e.l
  f.post(6.63,-1.493,13.31,.127,0,h,0x8f9090)
  for(let j=0;j<2;j++){
    const x=6.6*j
    e.panel(x+.014,x+6.61,.921,1.916,'portal',-1.407,0x8e9a97)
    e.bar(x,x+6.64,.019,.917,0xa97453,.833,-.45)
    e.bar(x,x+6.64,.912,.977,0xdfc9a1,.951,-.463)
    e.bar(x,x+6.64,1.903,h,0x242d36,.321,-.154)
    e.sign(x+.132,x+6.461,1.981,2.575,j?'水　吧':'西　餐',j?'DRINKS':'WESTERN',{bg:'#efeee6',fg:'#212c30',font:'800'},.181)
    for(const [n,label] of (j?['果茶','咖啡']:['意式披萨','扒饭 · 咖喱']).entries()){
      const u=x+1.582+n*3.272
      e.sign(u-1.083,u+1.083,1.593,1.845,label,'',{fg:'#fff5d9',bg:'#364748'},-.284)
      for(const b of [-1.098,1.098])f.post(u+b,-.311,.039,.056,1.574,1.935,frame)
      if(!j&&!n)handoff(f,7,u+.118,.319,.977,{side:-1,view:{rise:.676,zoom:0,spread:.89,back:1.695}})
      register(f,u+.557,-.027,.977)
      if(!j){
        const p=u-.443
        f.base(arc(p,.051,.396,.396,0,2*pi,14),.979,1.013,cream)
        column(f,p,.049,.346,1.013,1.056,0xe7a557,14)
        f.base(arc(p,.049,.311,.311,0,2*pi,14),1.05,1.063,0xeec679)
        for(let b=0;b<8;b++)f.base(arc(p+Math.sin(b*2.299)*(.117+b*.018),.049+Math.cos(b*2.299)*(.117+b*.018),.056,.054,0,2*pi,6),1.063,1.078,b%3?0xbc5137:0x748338)
      }else for(let b=0;b<4;b++)column(f,u-.71+b*.194,-.11,.06,.977,1.164,b%2?0x97733b:0xe1ba75,8,.079)
    }
    for(let m=0;m<4;m++)f.post(x+m*1.64,-.027,.041,.057,1.002,1.961,0x576064)
    panes.push([f.q(x,.041,1.178),f.q(x+6.577,.041,1.178),f.q(x+6.577,.041,1.538),f.q(x,.041,1.538)])
  }
  for(const z of [21.648,34.961])s.post(9.517,z,1.637,.138,0,h,milk)
  s.k.passage('Haroma · western counter',s.q(doorX,20.711,.017),s.q(doorX,23.271,.013),s.q(7.286,23.271,.013))
}

function dining(s,panes){
  const {k,post,q}=s
  // The long communal timber table and plant boxes separate the window
  // seats from the two-tops. Clear routes run along both of its sides.
  for(const [x,z] of [[-14.336,19.023],[-9.426,19.023],[-4.516,19.023],[.395,19.023],
    [-14.336,28.26],[-9.426,28.26],[-4.516,28.26],[.395,28.26],
    [-14.336,33.751],[-9.426,33.751],[-4.516,33.751],[.395,33.751],[4.817,33.751]]){
    mealTable(s,x,z,0x433737,0xf3e9d3,0,4)
  }
  for(const x of [-12.351,-6.756,-1.161]){
    mealTable(s,x,24.056,0x342929,wood,0,8)
    post(x,24.066,5.408,.182,.77,.927,0x754639)
    for(let i=0;i<7;i++){
      const u=x-2.178+i*.718
      post(u,24.069,.238,.121,.926,1.058,0xddc9a4,cream)
      post(u,24.069,.101,.044,1.054,1.113,0xf5eddf)
    }
  }
  for(const x of [-13.012,-6.592,-.172])for(const z of [20.274,30.912])leafyDivider(s,x,z,5.964,.402)
  for(const u of [-10.884,-4.953,1.574])for(const z of [20.343,30.935]){
    post(u,z,.404,.403,.007,h,0xe2dfd2)
    post(u,z,.417,.42,.119,.863,0x8c8277)
  }
  for(let j=0;j<5;j++){
    const z=18.844+j*3.748
    post(-3.657,z,28.26,.213,h-.153,h,0x31302f,frame,0,true)
    post(-3.657,z+.198,28.26,.054,h-.177,h-.102,0x736965,metal,0,true)
    for(let i=0;i<6;i++){
      const u=-15.747+4.286*i
      s.diffuser(u,z,h-.161,.123,.116,5.505,h-.143,.811)
    }
  }
  for(const x of [-12.901,-6.923,-.945,5.033]){
    for(const z of [22.721,28.612])chandelier(s,x,z)
    post(x+1.98,26.891,.492,18.139,2.451,h,0x4a4945,0x494b4b,0,true)
  }
  for(const x of [-14.221,-8.245,-2.271,3.746]){
    post(x,25.827,.944,.937,2.523,h,0xcec1ab,milk,0,true)
    for(let i=-4;i<=4;i++)post(x,25.834+.073*i,.653,.039,2.512,2.526,0x70675c)
  }
  k.passage('Haroma · aisle across the dining room',q(doorX,21.71,.014),q(-14.493,21.71,.014),
    q(-16.351,21.71,.014),q(-16.351,26.315,.014),q(4.611,26.315,.014))
  counter(s,panes)
}
