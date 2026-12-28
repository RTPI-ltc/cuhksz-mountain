// Western court. Set the gate on its own axis from the two piers in
// Ling College photo 6. Courtyard angles and levels are tied to 184.
import {site,signs,pi,between} from './site.js'
import {room} from './community-rooms.js'
import {edge,volume,milk,metal,frame} from './envelope.js'
import {raised} from './cast-type.js'
import {beam,column} from './spatial.js'
import {groundcover} from './border.js'
import {entranceGlass} from './teaching-halls.js'
import {bed} from './ling-steps.js'
const marble=0xd5d1c8,stone=0x928d89,iron=0x696661,lead=0x302f39
const pine=0x58733d,silver=0xcbcdcd,plinth=3.013

function portal(g){
  const {post}=g
  for(const i of signs){
    const u=i*2.746
    post(u,0,.854,.777,-.557,4.427,stone)
    post(u,.019,.919,.815,-.015,.176,0x817971)
    post(u,0,.923,.87,4.094,4.263,0x77716d)
    post(u,0,1.046,.944,4.252,4.707,stone)
    for(let j=0;j<5;j++){
      const r=1.103+j*j*.022
      post(u,.002,r,.992+j*.047,4.698+j*.068,4.772+j*.068,stone)
    }
    post(u,.41,.692,.048,.549,3.937,marble)
    const e=edge(g,[u-.346,.435],[u+.346,.435])
    // Right column first as one approaches the gate. Both inscriptions
    // are also visible, in traditional characters, in the College album.
    const words=i>0?'崇高惟博愛本天地立心無間東西溝通學術':'基礎在育才當海山勝境有懷胞與陶鑄人羣'
    const x=i>0?.218:.283
    e.sign(x,x+.213,.599,3.867,words,'',{vertical:true,serif:true,font:'650',fg:'#20202c'},.023)
    if(i<0)e.sign(.091,.188,.916,1.949,'凌道揚敬題','',{vertical:true,serif:true,fg:'#383338'},.024)
  }
  post(0,0,5.713,.627,3.784,5.159,stone)
  post(0,0,5.238,.72,3.731,3.891,0x7f756e,0xb3aba2,0,true)
  post(0,0,7.246,1.15,4.991,5.112,0x786f67,stone,0,true)
  post(0,0,7.834,1.384,5.108,5.487,stone,0xa9a39b,0,true)
  post(0,0,7.887,1.423,5.441,5.508,0x8d8581)
  for(const i of signs){
    const e=edge(g,[-2.255*i,.318*i],[2.255*i,.318*i])
    raised(e,'道揚書院',.934,3.58,4.402,4.911,.012,.094,0x202538,0x22222b,800)
    const text='LINGCOLLEGE'
    for(let j=0;j<text.length;j++){
      const x=.973+j*.226+(j>=4?.121:0)
      raised(e,text[j],x,x+.16,4.044,4.235,.014,.069,lead,0x232331,800)
    }
  }
  g.k.flush('Ling · granite portal, paired inscriptions and raised lettering')
}

// Course-by-course diaphanous blockwork, with staggered gaps. The dark
// backing and the lighter block ends at the entrance read at walking height.
function breeze(g,a,b,base,height,hue=0x736961){
  const e=edge(g,a,b),n=Math.max(1,Math.round(e.w/.312)),r=Math.round(height/.153)
  const w=e.w/n,d=height/r
  e.bar(0,e.w,base,base+height,0x463f3e,.23,-.216)
  for(let j=0;j<r;j++)for(let i=0;i<n;i++){
    const x=w*(i+(j%2)*.47),y=base+j*d
    e.panel(x,Math.min(e.w,x+w*.661),y,y+d*.843,hue,.039)
    e.panel(x,Math.min(e.w,x+w*.638),y+d*.711,y+d*.869,0xa29a90,.044)
    e.panel(x,Math.min(e.w,x+w*.098),y,y+d*.741,0x897c76,.042)
  }
  e.bar(0,e.w,base+height-.029,base+height+.064,0x706b65,.29,-.227)
}
function parapet(s,a,b,y,panes){
  const n=Math.ceil(s.k.dist(a,b)/1.347)
  for(let i=0;i<=n;i++)s.post(...between(a,b,i/n),.067,.073,y-.034,y+1.046,silver)
  const p=(x,t)=>s.q(...x,y+t)
  for(const t of [.086,1.015])beam(s.k,p(a,t),p(b,t),.099,.068,milk)
  panes.push([p(a,.076),p(b,.076),p(b,1.003),p(a,1.003)])
}

function westStair(s,glass){
  const {post,q,k,patch}=s
  const landing=1.688
  const lowerRight=[-5.477,1.767],upperRight=[-7.312,-2.71]
  const A=t=>between([-13.214,3.413],[-13.214,-1.064],t)
  const B=t=>between(lowerRight,upperRight,t)
  const steps=[q(-9.041,3.151,.024)]
  // The right corner gets progressively farther from the gateway.
  // The outer edge is splayed. The second flight only takes up the
  // right hand part of the landing, leaving a grassy slope on the left.
  function tread(a,b,c,d,h){
    const P=[a,b,c,d],mid=k.dist(a,b)/2
    s.base(P,h-.228,h,stone,0xb1aea8)
    s.fill(P,'granite',h+.006,0xc6bfb2)
    s.panel([a[0],a[1]+.009],[b[0],b[1]+.009],h-.16,h,'courtSteps',0xcac4be)
    s.kerb(between(a,d,.182),between(b,c,.182),.023,h+.007,h+.014,0x746e68)
    for(const i of signs){
      const u=.5+i*(.5-.623/mid)
      s.panel(between(a,b,u-.165/(2*mid)).map((x,j)=>x+(j?.013:0)),
        between(a,b,u+.165/(2*mid)).map((x,j)=>x+(j?.013:0)),h-.115,h-.061,0xa8a295)
    }
  }
  for(let i=0;i<11;i++){
    const t=i/11,r=(i+1)/11,h=(i+1)*landing/11
    tread(A(t),B(t),B(r),A(r),h)
    const p=between(A((i+.5)/11),B((i+.5)/11),.54)
    if(!(i%2))steps.push(q(...p,h+.014))
  }
  const top=[[-13.229,-1.044],[-7.309,-2.691],[-5.534,-3.206],[-5.534,-4.956],[-13.229,-4.956]]
  s.base(top,-.181,landing,stone)
  s.fill(top,'granite',landing+.009,0xccc7bc)
  steps.push(q(-8.451,-3.991,landing+.015))
  const rise=(plinth-landing)/9
  for(let i=0;i<9;i++){
    const z=-4.947-i*.421,h=landing+rise*(i+1)
    tread([-9.865,z],[-5.53,z],[-5.53,z-.424],[-9.865,z-.424],h)
    if(!(i%2))steps.push(q(-8.156,z-.209,h+.014))
    post(-4.611,z-.21,1.846,.427,0,h+.093,stone,marble)
    if(i%2===0)patch(-4.614,z-.211,1.629,.386,'hedge',h+.132)
  }
  post(-7.741,-9.291,4.421,1.124,-.147,plinth-.013,stone)
  patch(-7.741,-9.291,4.42,1.124,'granite',plinth+.006)
  // A triangular bed against the diagonal retaining edge. Each section
  // includes a low stone bench along the paved walk.
  const outside=[-3.421,-2.916]
  const F=t=>between(lowerRight,outside,t)
  const lip=(a,b,h,w=.15)=>s.kerb(a,b,w,-.176,h,0x9b9287,0xc0b6aa)
  lip(lowerRight,outside,.678,.192)
  patch(-5.886,-1.176,3.648,4.938,'paving',.016,0xd9d5cb)
  const ends=[0,.39,.734,1]
  for(let i=0;i<3;i++){
    const t=ends[i],r=ends[i+1],h=[.651,1.031,1.37][i]
    const a=B(t),b=B(r),c=F(.582+.418*t),d=F(.582+.418*r)
    const P=[a,b,d,c]
    s.base(P,-.2,h-.046,stone,pine)
    s.fill(P,'lawn',h+.009,0xd2bd61)
    lip(a,b,h+.044,.148)
    lip(a,c,h+.033,i>0?.171:.591)
    lip(c,d,h+.036,.144)
    for(let j=0;j<6;j++){
      const p=between(between(a,b,.712),between(c,d,.648),.224+j*.107)
      groundcover(s,...p,.127,.151,.107,3,h+.012)
    }
  }
  const corner=[upperRight,outside,[-3.428,-4.995],[-5.576,-4.967],[-5.576,-3.204]]
  s.base(corner,-.124,landing-.023,stone,pine)
  s.fill(corner,'lawn',landing+.002,0xb0b464)
  // A short flight beside the beds rises along the approach to the gate.
  for(let i=0;i<5;i++){
    const z=-1.215-.37*i,h=.119*(i+1)
    const x=-4.434+i*.154
    const P=[[x,z],[x+.819,z-.163],[x+.973,z-.547],[x+.154,z-.382]]
    s.base(P,-.19,h,stone,marble)
    s.fill(P,'granite',h+.005,0xc6bdac)
    lip(P[1],P[2],h+.028,.135)
  }
  // The end retaining wall has a darker, perforated surface.
  breeze(s,[-3.528,-5.156],[-3.528,-9.674],.032,2.417)
  parapet(s,[-3.591,-5.172],[-3.591,-9.674],2.411,glass)
  post(-3.055,-7.318,1.063,4.714,-.22,.283,0x85816b,pine)
  for(let i=0;i<6;i++)groundcover(s,-2.96,-9.281+i*.745,.543,.792,1.071,18,.266)
  // A low perforated retaining wall borders the wide steps, ending at
  // a cluster of trees before the upper flight.
  breeze(s,[-13.294,3.717],[-13.294,-7.725],-.055,2.16)
  parapet(s,[-13.332,3.705],[-13.332,-7.721],2.149,glass)
  const bank=[[-23.037,3.712],[-13.38,3.712],[-13.38,-4.912],[-9.823,-4.912],
    [-9.823,-9.737],[-23.037,-9.737]]
  const H=[2.034,2.034,1.714,1.713,plinth+.063,plinth+.11]
  k.art.floor('lawn',bank.map((a,i)=>q(...a,H[i])),bank,0xbdb972,true)
  for(const [x,z,r,h] of [[-16.484,2.757,3.267,2.03],[-14.624,-2.867,2.31,1.89],
    [-12.039,-6.21,2.121,2.021],[-10.676,-8.811,1.719,2.692],[-16.434,-7.67,2.321,2.466]]){
    s.tree(x,z,r,.26,6,h)
  }
  post(-4.383,-14.314,1.546,9.911,-.121,plinth+.013,stone,0xb9b5ab)
  post(-12.853,-20.571,20.564,22.12,-2.18,plinth-.018,stone)
  patch(-12.853,-20.571,20.559,22.109,'paving',plinth,0xd3cec3)
  for(let i=0;i<4;i++)for(let j=0;j<5;j++)
    patch(-20.637+i*5.023,-29.337+j*4.244,4.88,4.055,'granite',plinth+.007,0xc8c0b0)
  post(-3.271,-17.694,.389,15.809,-.833,plinth+.91,0x99928d,marble)
  s.panel([-3.063,-9.868],[-3.063,-25.563],.019,plinth+.877,'granite',0xada8a1)
  parapet(s,[-3.179,-25.572],[-3.179,-31.687],plinth,glass)
  steps.push(q(-9.204,-11.231,plinth+.019),q(-12.476,-19.966,plinth+.008),q(-13.871,-30.259,plinth+.014))
  k.passage('Ling · two flights of the garden walk',...steps)
}

function endGallery(g,glass){
  const {post,patch,k}=g
  // C's return, just under the two blue banners. The upper outdoor
  // passage continues from the stair head, the paved lane stays below.
  const e=edge(g,[-7.602,-33.54],[7.661,-33.314])
  e.panel(0,e.w,-.314,7.771,'redBrick',.022)
  e.panel(0,4.411,4.869,7.903,0x1b599d,.061)
  e.door(12.843,2.614,2.579,.008,4,.137,false)
  e.pane(13.813,15.201,4.597,6.776,0x89989a,.111,2)
  e.pane(7.974,11.815,5.065,6.221,0x94a4a9,.121,4)
  e.sign(12.022,13.121,4.981,5.975,'C','',{fg:'#f7ecd4',font:'800'},.192)
  post(.136,-30.799,15.019,5.637,3.112,3.623,0xc9c3b8,stone,0,true)
  patch(.136,-30.799,14.973,5.617,'paving',3.644)
  parapet(g,[-7.247,-28.1],[7.676,-28.1],3.625,glass)
  column(g,6.916,-28.982,.24,-.293,3.177,milk)
  // An offset perforated retaining wall with a planted extension along
  // the court. The long edges are skew to the grass, as in aerial 181.
  post(-2.147,-26.87,8.632,5.579,-.232,3.004,stone,marble)
  patch(-2.131,-26.862,8.626,5.567,'granite',plinth+.017)
  breeze(g,[-6.486,-24.054],[2.197,-24.054],.027,3.063)
  breeze(g,[2.197,-24.054],[2.197,-27.916],.027,3.092)
  parapet(g,[-6.239,-24.208],[2.252,-24.208],plinth+.035,glass)
  post(-2.338,-18.543,.815,10.862,-.311,.41,0x8b8c81,pine)
  for(let i=0;i<8;i++)groundcover(g,-2.183,-23.157+i*1.293,.716,1.241,1.238,17,.394)
  // The terrace at the west end of the grass is not an exit staircase.
  // Only its north third has the high grey screen, leaving the walk open.
  const S=room(g,6.503,-25.384,-.2425),b=4.161
  S.post(-.128,-3.081,.334,6.191,-.308,b,0x6f6862,stone)
  breeze(S,[.068,.026],[.068,-6.18],.011,b,0x807671)
  parapet(S,[.068,.013],[.068,-6.114],b+.018,glass)
  const bedwall=edge(g,[4.249,-14.392],[4.249,-25.837])
  post(3.756,-20.124,1.09,11.469,-.173,.58,0x9c9893,pine)
  bedwall.bar(0,bedwall.w,.46,.593,silver,.196,-.081)
  for(let i=0;i<9;i++){
    const z=-15.046-i*1.249
    groundcover(g,3.944,z,.864,1.193,1.548,18,.451)
    groundcover(g,4.130,z,.529,1.025,.384,10,.487)
  }
  parapet(g,[3.458,-14.479],[3.458,-25.754],1.707,glass)
  for(let i=0;i<6;i++){
    const h=plinth+(i+1)*(3.639-plinth)/6
    post(-1.43,-27.875+.376*(5-i),3.062,.376,plinth-.047,h,0xa6a29b,marble)
  }
  // The same raised outline is used for the free-standing letters on
  // the low return. The earlier tour shows them on the eastern basin.
  const m=edge(g,[3.298,-14.699],[3.298,-23.291])
  for(let j=0;j<4;j++){
    const x=.343+j*1.947,r=j===1?.398:1.667
    raised(m,'LING'[j],x+(1.667-r)/2,x+(1.667+r)/2,2.765,4.316,.019,.255,
      [0xe69a2d,0x39afbe,0x199a78,0xce6374][j],0x696458,900)
    m.bar(x,x+1.673,2.706,2.786,metal,.272,-.004)
  }
  // The slim post near the corner casts a shadow across the grass.
  const lamp=room(g,4.994,-14.067)
  column(lamp,0,0,.091,0,5.525,0xd1cfca)
  lamp.post(0,0,.235,.233,.074,.243,metal)
  lamp.post(0,0,.328,.282,5.477,5.916,0x64656b)
  lamp.post(0,0,.484,.452,5.918,6.046,metal)
  lamp.post(0,0,.432,.444,5.895,5.926,milk)
  k.passage('Ling · left at the portal',g.q(-.762,9.718,.019),g.q(0,5.412,.027),g.q(-8.777,3.842,.012))
  k.passage('Ling · path through the gate',g.q(-.762,9.718,.019),g.q(0,5.412,.027),g.q(0,0,.02),
    g.q(0,-9.272,.022),g.q(6.212,-12.412,.021),g.q(11.031,-15.217,.023))
}

function corner(g,glass){
  const {post}=g
  const f=volume(g,8.701,-6.184,7.401,12.242,-.244,4.41,'paleBrick','granite')
  f[0].panel(0,f[0].w,2.746,4.499,'porcelain',.087)
  f[0].pane(4.192,6.611,.923,2.406,0xa3b7b6,.08,3)
  post(5.202,-1.088,1.091,3.082,-.231,7.639,stone)
  breeze(g,[4.613,-2.639],[4.613,.539],-.04,7.691,0xa7988b)
  breeze(g,[4.58,.544],[5.892,.544],-.061,7.708,0x968b81)
  post(11.179,2.659,10.131,1.777,-.55,.741,marble,pine)
  for(let i=0;i<8;i++)groundcover(g,6.997+1.202*i,2.657,1.245,1.497,1.091,20,.703)
  const grass=site(g.k,[...g.p(0,0),g.angle])
  for(const [x,z,r] of [[-23.916,-26.278,3.19],[-18.079,-5.312,3.68],
    [-13.766,3.797,3.693],[-23.131,3.913,3.222],[-17.424,8.755,4.061]]){
    grass.tree(x,z,r,.395,3)
  }
  const pool=site(g.k,[...g.p(0,0),g.angle],g.y(0,0)+.524)
  pool.tree(8.637,2.217,2.951,.741,5)
}

export function lingGate(s){
  const g=room(s,-49.514,35.421,.2425,bed),{k,post,patch}=g,glass=[]
  post(1.115,-12.658,10.998,41.554,-2.971,-.049,0x8e8980)
  patch(1.115,-12.662,10.997,41.54,'paving',.011,0xebe3d6)
  post(12.078,-16.697,13.257,30.814,-2.541,-.048,0x9b988e)
  patch(12.078,-16.697,13.26,30.816,'ash',.008,0xc8c7c4)
  post(.607,7.795,26.771,14.697,-2.62,-.068,stone)
  patch(.607,7.795,26.775,14.702,'granite',.001,0xccc5bb)
  patch(.001,6.289,8.886,11.317,'paving',.018,0xcdbdb8)
  for(let j=0;j<12;j++)patch(-.233,14.064-j*2.669,7.311,.154,'granite',.027,0xafa99e)
  patch(.152,3.459,7.546,.174,'louver',.032,0x756f67)
  portal(g)
  westStair(g,glass)
  endGallery(g,glass)
  corner(g,glass)
  entranceGlass(k,glass,'Ling · garden walk, perforated wall and open west gate')
}
