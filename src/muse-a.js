// A ground floor. The two doors visible through the ironing room are
// collinear. The end rooms look along the portico and towards the lockers.
// No plan is available for the links drawn between these surveyed rooms.
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {ivory,ink,snow,ash,timber,ceiling as H,partition,windows,floor,portal,panelLight,tileGrid,vent} from './muse-common.js'
import {glassPair} from './passage-doors.js'
import {pi,signs} from './site.js'
import {pot} from './sports-fixtures.js'
import {workshops} from './muse-workshops.js'
import {meeting,ironing} from './muse-services.js'
import {bandRoom,tiered} from './muse-instruments.js'
import {screening} from './muse-cinema.js'

// Camera centre in the college grid, inward rotation, signed wall offsets,
// portal centre and rough opening. Rows keyed to the public panorama numbers.
const rooms=[
  [107,'书法室',-10.173,37.618,pi,-0.903,2.332,-3.668,3.039,-0.219,1.184], // 215
  [106,'绘画室',-14.392,38.274,pi,-1.721,1.648,-3.012,3.695,-1.061,1.18], // 216
  [111,'心理咨询洽谈室',30.41,29.507,0,-1.406,1.411,-3.128,0.923,0.864,1.062], // 217
  [110,'迷你影院',30.339,37.747,pi,-3.661,3.559,-3.539,5.566,0.974,1.087], // 218
  [109,'音乐室',-4.967,39.238,pi,-1.964,2.446,-2.048,2.06,-1.233,1.073], // 219
  [113,'熨烫间',-3.86,32.595,0,-1.045,1.022,-2.162,2.073,0.126,1.087], // 220
  [114,'迷你阶梯教室',17.593,32.821,0,-4.213,5.748,-2.388,2.014,4.575,1.138]  // 221
]
// Light centres back-projected from the upward cube faces. The two
// studio rows continue past the edge of those images. Unseen end lights
// follow the same panel spacing. The cinema has its own slotted ceiling.
const aPanels={
  106:[[-1.076,.1],[-1.712,.64,2.404]],
  107:[[.112,1.288],[-2.328,-1.152,.612,1.788]],
  109:[[-.378,.798],[-.405,1.359]],
  111:[[-.55,.626],[-.565]],
  113:[[-.587,.589],[-.164]],
  114:[[-3.053,-.701,1.651,4.003],[-1.38,.384]]
}
function panelLayout(f,num,L,R,F,B){
  const [u,v]=aPanels[num]
  tileGrid(f,L,R,F,B,u[0],v[0])
  for(const x of u)for(const z of v){
    // The narrow beam behind the wardrobe offsets one panel in A114.
    panelLight(f,num===114&&x===-.701&&z<0?-.113:x,z)
  }
}
const olive=0xb4b969
function foyer(s){
  const {k,post,q}=s
  const e=edge(s,[11.55,30.431],[6.45,30.431]),a=e.w/2
  e.bar(0,e.w,2.665,H,olive,.2,-.092)
  for(const j of signs){
    const l=j<0?.008:a+1.214,r=l+1.327
    e.bar(l,r,.034,2.69,0x729198,.135,-.066)
    e.pane(l+.049,r-.047,.12,2.617,0xc9d0ce,.093)
    e.bar(l,r,1.077,1.156,0x4b5253,.18,-.083)
    e.bar(j<0?r-.015:l-.065,j<0?r+.064:l+.015,.014,2.664,ink,.179,-.074)
  }
  e.bar(0,e.w,2.651,2.719,ink,.22,-.072)
  e.sign(a-.934,a+.934,2.813,3.394,'思廷書院　A 棟','MUSE COLLEGE  ·  BLOCK A',
    {bg:'#345747',fg:'#f5eeda',serif:true},.124)
  e.l.patch(a,.627,2.817,1.244,'carpet',.028,0x6c5142)
  glassPair('Muse A foyer',90,{frame:0x444645,warning:true})(e.l,a,2.366,2.652)
  k.threshold(q(9,30.431,.018),s.angle,2.32)
  // The university lists staffed ground-floor desks. Counter dimensions
  // and colours are illustrative. The path to the classrooms stays open.
  post(5.899,32.796,.754,3.61,.035,.937,0xa98955)
  post(5.885,32.797,.853,3.675,.917,.991,snow,snow,0,true)
  for(let i=0;i<19;i++)post(6.292,31.103+.188*i,.044,.068,.073,.887,0xd0ac6f)
  post(5.849,32.444,.091,.574,1.123,1.471,0x25262a)
  post(5.849,32.443,.057,.064,.993,1.134,0x34363c)
  post(6.006,33.623,.174,.526,.988,1.253,0x305549)
  const label=edge(s,[6.116,33.899],[6.116,33.341])
  label.sign(.032,.524,1.019,1.203,'值班台','',{fg:'#fffcec'},.026)
  const A=edge(s,[3.105,33.766],[3.105,30.515])
  A.panel(0,A.w,.117,3.267,0x4e6a4d,.08)
  A.sign(.512,2.68,1.672,2.556,'思廷書院','MUSE COLLEGE',{fg:'#f1dcad',serif:true},.123)
  pot(s,4.023,34.121,1.26)
  const sign=edge(s,[11.81,34.39],[6.34,34.39])
  sign.bar(.063,5.412,2.49,2.889,0x305242,.088,-.057)
  sign.sign(.169,5.266,2.54,2.834,'← A114  A110  A111       A109  A113  A107  A106 →','',{fg:'#f8f3df'},.067)
  for(const x of [7.3,10.9])post(x,34.401,.019,.019,2.875,H,metal)
  k.passage('Muse A · garden doors to the main corridor',q(9,26.41,.013),q(9,29.52,.021),q(9,30.431,.017),q(9,32.32,.016),q(9,35.994,.018))
  k.flush('Muse A · reception and overhead directory')
}
function serviceBays(s){
  const {post,k}=s
  // The two rows of bright green locker doors are seen through the
  // internal window at the end of the tiered room in 221l.
  const bank=edge(s,[11.673,30.817],[11.673,34.42])
  // Face east (+x) towards the classroom.
  const t=edge(s,[11.675,34.462],[11.675,30.786])
  bank.bar(0,bank.w,.026,2.236,0x47633e,.563,-.157)
  for(let j=0;j<9;j++){
    const x=.022+j*.406
    for(let i=0;i<6;i++){
      if(j===4&&i>=2&&i<=4)continue
      const y=.109+i*.336
      t.bar(x,x+.39,y,y+.322,0x9dbc4b,.041,.164)
      t.panel(x+.043,x+.102,y+.207,y+.265,0xdfe6ca,.213)
      t.bar(x+.32,x+.357,y+.128,y+.149,ink,.016,.217)
    }
  }
  t.bar(1.639,2.031,.791,1.792,0x414944,.036,.17)
  t.panel(1.68,1.989,1.069,1.718,0xc1e8f6,.211)
  t.bar(1.721,1.917,.996,1.035,0x18191a,.028,.211)
  t.bar(.012,3.632,2.118,2.426,0x9fbd55,.216)
  t.sign(.46,1.002,2.132,2.414,'2','',{fg:'#204d4d',bg:'#e7e3d6'},.227)
  t.sign(1.36,2.855,2.153,2.387,'快递柜','',{fg:'#17452c'},.227)
  // Opaque bays delineate unphotographed spaces, without assigning
  // other room numbers. The rear windows face the badminton apron.
  for(const [l,r] of [[-2.41,4.742],[5.271,12.298],[12.714,19.066],[19.52,26.475]]){
    const recess=r>24?.682:0
    const e=edge(s,[r,37.253+recess],[l,37.253+recess]),w=e.w
    e.bar(-.287,w+.286,-.014,H,ivory,.245,-.209)
    e.bar(.288,1.429,.021,2.346,0x6a5946,.058,.038)
    e.panel(.336,1.367,.043,2.296,0x8d775d,.109)
    e.bar(1.19,1.324,.908,.951,metal,.053,.112)
    e.panel(1.861,w-.262,1.06,2.491,0xb8c5c1,.068)
    for(let m=0;m<4;m++){
      const x=1.843+m*(w-2.119)/3
      e.bar(x,x+.051,1.041,2.52,0x616869,.045,.078)
    }
    const rear=edge(s,[l-.26,41.311],[r+.26,41.311])
    rear.bar(0,rear.w,-.433,H,olive,.226,-.18)
    rear.curtain(.13,H-.139,1,1.58,{trim:0x676766,d:.077,light:2})
    post(r+.16,39.278+recess/2,.146,4.053-recess,-.029,H,ivory)
  }
  post(-8.397,38.01,1.407,6.622,-.028,H,0xe5e3d8)
  post(-8.455,41.336,1.44,.105,-.033,H,olive)
  partition(s,34.049,26.321,34.049,41.317,olive)
  partition(s,33.99,26.314,31.844,26.314,olive)
  partition(s,28.945,26.33,28.945,30.403,olive)
  partition(s,25.551,30.448,29.005,30.448,olive)
  const gallery=edge(s,[33.973,32.107],[28.865,32.107])
  gallery.bar(0,gallery.w,.04,.236,0x655c52,.102)
  gallery.bar(.021,gallery.w,2.714,3.152,0xe9e8df,.172)
  gallery.bar(2.487,2.784,.433,.575,0x305144,.082)
  gallery.sign(2.502,2.769,.447,.556,'出口 →','',{bg:'#1c5734',fg:'#e1fde5'},.093)
  // Blanked infill in the return beside reception.
  partition(s,-2.77,30.428,6.45,30.428,olive)
  partition(s,11.55,30.428,13.38,30.428,olive)
  partition(s,-16.06,30.42,-4.902,30.42,ivory)
  const utility=edge(s,[-16.03,30.42],[-4.934,30.42])
  for(const x of [1.012,4.016,5.624,8.174,9.361]){
    utility.bar(x,x+1.072,.023,2.341,0x484038,.083,.076)
    utility.panel(x+.051,x+1.021,.061,2.282,0x60554a,.163)
    utility.bar(x+.131,x+.249,.898,.937,metal,.052,.174)
  }
  partition(s,-16.08,30.42,-16.08,34.599,olive)
  partition(s,-2.769,30.459,-2.769,34.721)
  partition(s,-2.769,34.709,3.044,34.709)
  partition(s,3.055,34.709,3.055,30.44)
  windows(s,'end of A',23.396,30.433,25.56,30.433,[1.096],[],{head:3.13})
  k.flush('Muse A · lockers and back of service bays')
}
function shell(s){
  const {k,post,patch}=s
  k.art.area('Muse A · through corridor',.718)
  post(8.994,35.851,50.224,11.004,-.453,.003,0xb8b5ad)
  post(31.526,28.386,5.136,4.184,-.524,.003,0xcac9bf)
  post(8.999,35.832,50.28,11.153,H+.015,4.713,0xaba398,ivory,0,true)
  post(31.523,28.353,5.181,4.294,H+.017,4.708,0xc2c2ab,ivory,0,true)
  patch(8.99,35.844,50.197,10.961,'lunaTile',.006)
  patch(31.508,28.376,5.061,4.144,'lunaTile',.006)
  for(let i=0;i<9;i++){
    const x=-16.04+6.25*i
    if(Math.abs(x-9)>2.81&&(x<28.663||x>33.379))
      post(x,29.17,.52,.54,-.277,4.66,0xc2beae)
    post(i===2?-2.948:x,42.451,.556,.548,-.315,4.714,0xada797)
  }
  for(const [u,U,z,Z] of [[-16.074,-4.919,30.45,34.508],[-7.583,26.64,34.774,37.193],
      [3.128,13.306,30.464,34.754],[23.412,28.871,30.447,34.774],[28.877,34.011,30.461,32.129]]){
    const x=(u+U)/2,v=(z+Z)/2,n=Math.max(1,Math.round((U-u)/2.913))
    post(x,v,U-u,Z-z,3.164,3.432,0xa5a99f,ivory,0,true)
    for(let i=0;i<n;i++){
      const X=u+(i+.5)*(U-u)/n
      panelLight(s,X,v,3.154,.712,.352)
      if(i%3===0)vent(s,X+.971,v,3.151,.348)
    }
    for(let i=0;i<Math.round((Z-z)/.083);i++)post(x,z+.041+i*.083,U-u,.017,3.109,3.167,0x696861)
  }
  s.patch(-5.086,42.162,5.966,1.773,'honey',.011)
  post(-7.019,42.214,1.005,.719,.037,.294,0xa2a099)
  s.patch(-7.019,42.214,.968,.674,'pink',.338)
  for(const x of [-6.927,-7.233])pot(s,x,42.219,.416)
  k.flush('Muse A · plinth, columns and strip ceilings')
  foyer(s)
  serviceBays(s)
}
export function museA(g){
  const s=room(g,0,0,0,.207),{k,q}=s
  shell(s)
  for(const [num,name,x,z,a,L,R,F,B,m,w] of rooms){
    const id='A'+num,f=room(s,x,z,a),pair=num===109||num===113,side=num===110
    const label='Muse '+id
    k.art.area(label,num===110?.758:num===111?.523:.276)
    if(num!==110&&num!==109&&num!==114){
      floor(f,L,R,F,B)
    }
    if(num!==110)panelLayout(f,num,L,R,F,B)
    if(side){
      const o=room(f,0,0,-pi/2)
      portal(o,id,name,-B,-F,R,-m,-154,w,R-L,false,H,0xc89e5d)
    }else portal(f,id,name,L,R,B,m,[106,107,109].includes(num)?87:-87,w,B-F,pair)
    const spec={L,R,F,B,m,id}
    if(num===106||num===107)workshops(f,spec)
    if(num===111)meeting(f,spec)
    if(num===113)ironing(f,spec)
    if(num===109)bandRoom(f,spec)
    if(num===110)screening(f,spec)
    if(num===114)tiered(f,spec)
    k.flush(label+' · furnishing, panels and lighting')
  }
  const at=(x,z)=>q(x,z,.019)
  const lobby=at(9,35.994),cross=at(-6.076,35.994)
  k.passage('Muse A · along the front corridor',cross,lobby,at(22.165,35.994),at(25.078,35.994))
  k.passage('Muse A · to the art bays',cross,at(-6.076,32.792),at(-9.969,32.792),at(-13.331,32.792))
  k.passage('Muse A · to the counselling room',at(25.078,35.994),at(25.078,31.319),at(29.952,31.319),at(31.274,31.319))
  k.art.area('Muse')
}
