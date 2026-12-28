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
export const haromaShift=[-2.37,20.916]
export function wordmark(s){
  const {k}=s
  k.flush('Harmonia · curved bench and forecourt planters')
  lettering(s,true)
  const old=k.flush('Harmonia · earlier blue and yellow letters')
  old.removeFromParent()
  lettering(s,false)
  const current=k.flush('Harmonia · forecourt lettering')
  current.periodGeometry=old.geometry
}

function lettering(s,old){
  const f=room(s,-6.581,-17.647,pi)
  const colors=[0x2e7ac1,0xb3557e,0xc44941,0xe9453f,0xe18c31,0xe4b839,0x8cbb4f,0x46a394]
  f.post(3.962,.105,8.336,.56,.153,.363,old?0xefb623:0x556572)
  const italic={k:f.k,q:(u,z,h)=>f.q(u+(h-.347)*.254,z,h)}
  for(let j=0;j<8;j++){
    glyph(old?italic:f,'HARMONIA'[j],old?.845+j*.802:1.081+j*.829,.08,.354,
      old?.759:.748,old?.994:1.103,.282,old?0x0e90df:colors[j],old?0x2767a9:0xe5ddc3,false,old?1.268:1.051)
  }
  const p=(u,v)=>f.q(u*.901,.152,v)
  if(old){
    // A crouching start, a gull over the O and a sprinting finish.
    const yellow=0xeeb623
    const stroke=(x,y,X,Y,t,u=t,color=yellow)=>beam(s.k,f.q(x,.127,y),f.q(X,.127,Y),.19,t,color,.19,u)
    function head(x,y){
      for(let j=0;j<10;j++){
        const t=j*pi/5,r=t+pi/5
        const P=(z,a)=>f.q(x+.132*Math.cos(a),z,y+.135*Math.sin(a))
        const pts=[P(.028,t),P(.028,r),P(.223,r),P(.223,t)]
        s.k.quad(...pts,yellow)
        s.k.triangle(pts[3],pts[2],f.q(x,.223,y),yellow)
        s.k.triangle(pts[1],pts[0],f.q(x,.028,y),yellow)
      }
    }
    head(.851,1.194)
    stroke(.292,.743,.724,1.081,.322,.293)
    stroke(.191,.733,.732,.616,.257,.172)
    stroke(.677,.674,.472,.393,.164,.128)
    stroke(.735,1.086,.844,.373,.172,.111)
    stroke(.184,.702,.047,.353,.161,.145)
    stroke(.172,.528,.524,.481,.204,.169)
    head(8.559,1.503)
    stroke(7.952,1.088,8.391,1.388,.263,.315)
    stroke(8.258,1.303,7.942,1.639,.151,.119)
    stroke(7.977,1.622,7.608,1.771,.125,.086)
    stroke(8.378,1.376,8.635,1.124,.141,.128)
    stroke(8.614,1.137,8.964,1.191,.123,.082)
    stroke(8.068,1.068,7.812,.571,.259,.142)
    stroke(7.861,.592,7.405,.346,.186,.11)
    stroke(7.982,1.026,8.347,1.014,.234,.173)
    stroke(8.292,1.051,7.856,.778,.174,.115)
    stroke(7.856,.833,7.712,.584,.147,.097)
    stroke(4.662,1.343,4.202,1.689,.179,.036,0xfdf8f1)
    stroke(4.569,1.322,4.992,1.744,.154,.018,0xf7f8f7)
    return
  }
  for(const [u,v,x,y,w] of [[.338,1.561,.68,1.26,.183],[.68,1.26,.38,.675,.291],
    [.441,.699,-.052,.342,.152],[.429,.746,.867,.797,.144],[.867,.797,1.274,1.195,.151],
    [.537,1.187,.059,1.087,.133],[.04,1.081,-.122,.777,.107],[.621,1.171,1.04,1.22,.108],[1.031,1.213,1.207,.993,.116]]){
    beam(s.k,p(u,v),p(x,y),.201,w,0x245c99)
  }
  column(f,.432,.151,.129,1.459,1.704,0x3678ae,9,.126)
  for(const i of signs)beam(s.k,p(8.119,1.517),p(8.119+i*.328,1.841),.162,.115,0x429cc5)
}

export function haroma(a){
  const {k}=a
  const s=room(a,...haromaShift,0,floor),panes=[]
  k.art.area('Harmonia · Haroma',0.93)
  // Dining floor, on the plaza datum.
  s.post(-3.621,26.523,28.317,18.973,-.291,-.017,0xb19f89)
  s.patch(-3.626,26.58,28.306,18.871,'polished',.012,0x9d9688)
  s.post(-3.643,26.635,28.401,18.986,h,h+.139,0x343031,0x525151,0,true)
  street(room(a,0,0,0,floor))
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
  s.patch(-2.522,10.274,18.851,55.346,'harmoniaStone',-.012)
  k.flush('Harmonia · approach and dining floor')
  // Wrap the newer banners around the structural piers. The sports-court
  // photograph predates them, so the piers must stand on their own too.
  k.art.area('Harmonia banners',.93,'Harmonia orientation')
  for(let j=0;j<3;j++){
    const z=[10.821,17.112,23.592][j],x=8.377
    const e=edge(s,[x,z-1.024],[x,z+1.024])
    e.bar(.112,1.946,-.061,7.491,0xf1eee8,.131,-.028)
    e.sign(.224,1.817,.109,6.884,['博文约礼','和而不同','祥波书院'][j],
      'HARMONIA',{fg:'#fbf6d7',bg:['#183845','#6c222f','#408bb0'][j],vertical:true},.147)
  }
  k.flush('Harmonia · B pier wraps').edition='Harmonia orientation'
  k.art.area('Harmonia · Haroma',.93)
  for(const z of [-4.289,4.569,10.821,17.112,23.592,30.263]){
    const u=7.756
    post(u,z,.694,.711,-.049,.714,0x864836)
    s.patch(u,z,.694,.71,'bouquet',.716)
    flowers(s,u,z,.744,.73,.848,13)
  }
  const back=room(s,-19.744,37.51,pi)
  const logo=edge(back,[-9.22,0],[9.22,0])
  logo.bar(.054,18.369,30.775,32.354,0x5392b2,.429,1.424)
  logo.sign(.231,18.131,30.831,32.278,'Welcome to Harmonia College','',{bg:'#5494ad',fg:'#fbfffc',font:'700'},1.871)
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
  bulletin(s)
  for(const x of [-17.738,10.459])post(x,26.519,.178,19.316,-.282,h,0xe9e7db)
  post(-3.639,36.033,28.378,.216,-.321,h,0xb6aba5)
  k.passage('Harmonia · via the wordmark to Haroma',q(.514,-45.79,-.037),q(1.227,-38.471,-.021),
    q(3.911,-19.332,-.017),q(doorX,12.384,-.011),q(doorX,15.273,.012),q(doorX,17.383,.026),q(doorX,20.711,.017))
}

function bulletin(s){
  // The hipped top and recessed posters show up in the college photo
  // of the noticeboard next to the left jamb of the Haroma doorway.
  const e=edge(s,[8.348,front-.449],[4.964,front-.449])
  const yellow=0xf1d124,pearl=0xf9f8ed
  e.bar(0,.694,-.049,.073,yellow,.653,-.275)
  e.bar(2.925,3.373,-.057,.069,yellow,.524,-.205)
  e.bar(.149,.721,.049,2.149,yellow,.343,-.21)
  e.panel(.153,.688,.081,2.147,pearl,.139)
  e.bar(2.981,3.274,.053,1.864,yellow,.328,-.207)
  e.sign(3.049,3.211,.592,1.619,'鸥鸥公告栏','',{fg:'#3c465d',serif:true,vertical:true},.155)
  e.panel(.283,.577,1.266,1.597,0xc3a458,.157)
  e.sign(.302,.555,1.279,1.577,'祥波','HARMONIA',{fg:'#ffecac',bg:'#243c70'},.168)
  const p=(x,y,z=.152)=>e.l.q(x,z,y)
  s.k.quad(p(.142,1.981),p(.691,1.945),p(.691,2.04),p(.142,2.213),pearl)
  for(const i of signs)s.k.triangle(p(.426,.543),p(.424,.432),p(.425+i*.261,.781),0x4999ca)
  e.bar(.704,2.997,.381,1.589,yellow,.176,-.115)
  e.panel(.756,2.941,.459,1.536,0xeeeae1,.085)
  e.bar(.818,2.466,1.581,1.732,pearl,.126,-.074)
  for(const [y,d,color] of [[1.476,.089,yellow],[1.584,.134,pearl]]){
    s.k.quad(p(2.351,y,.097),p(2.989,y-.194,.097),p(2.989,y-.194+d,.097),p(2.351,y+d,.097),color)
  }
  for(let j=0;j<2;j++){
    const x=1.432+.423*j
    e.panel(x,x+.404,.764,1.409,j?0x37446d:0x423343,.095)
    e.panel(x+.022,x+.374,.922,1.375,j?0xbd9042:0x803e3d,.104)
    for(let i=0;i<4;i++){
      const u=x+.04+.07*i
      e.panel(u,u+.043,.967,1.174+.132*Math.sin(i*2+j),j?0xeee2ab:0xf4a069,.115)
    }
    e.panel(x+.054,x+.321,.818,.847,0xf0e5db,.107)
  }
  e.panel(2.623,2.793,1.077,1.342,0xd8d4cf,.111)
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
