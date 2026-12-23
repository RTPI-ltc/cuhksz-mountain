// A-wing music and dance studios, VR 91–93. The dogleg staircase,
// monochrome college collage, high mirrors and maple ballet bars
// distinguish this entrance from the glazed ground floors next door.
import {pi,signs,rectCorners} from './site.js'
import {edge,milk,metal,frame,concrete} from './envelope.js'
import {entry,lights,pot,wall} from './sports-fixtures.js'
import {mirror,bar} from './training.js'
import {beam} from './spatial.js'
import {ceiling,room,white,ink,black,red,percussion,piano,picture,partition} from './community-rooms.js'
import {entranceGlass,bulletin} from './teaching-halls.js'
import {piercedPlan} from './slab.js'
import {aircon} from './food-hall.js'
import {lounge,shelf} from './library-fixtures.js'
import {chair,table} from './hall-furniture.js'

const gold=0xedc42c,wood=0x845331,cream=0xf0ede3
const H=3.937,T=4.313
const aperture=[-4.203,-.104,-13.664,-7.363]
const R=14.85,L=-R,B=-23.1

function collage(c,w,h){
  // An original halftone collage based on the room's charcoal and
  // white palette. It contains no photographs or portraits.
  c.fillStyle='#eae6df';c.fillRect(0,0,w,h)
  let seed=2469
  const r=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<98;i++){
    const x=w*r()-42,y=h*r()-29,W=32+r()*98,U=24+r()*68
    const a=r()*.67+.23
    c.fillStyle='rgba(102,103,111,'+a+')';c.fillRect(x,y,W,U)
    c.fillStyle=r()>.48?'#aaa9a8':'#dbd7d2'
    for(let k=0;k<U-6;k+=9)for(let j=2;j<W-9;j+=10){
      if(r()>.31)c.fillRect(x+j,y+k,7,5)
    }
    if(i%3===0){
      c.fillStyle='rgba(252,252,250,.37)';c.beginPath()
      c.moveTo(x,y);c.lineTo(x+W,y);c.lineTo(x+W,y+U);c.fill()
    }
  }
  c.fillStyle='rgba(251,248,239,.96)';c.fillRect(152,136,464,125)
  c.font='bold 86px serif';c.fillStyle='#474748';c.textAlign='center'
  c.fillText('逸 夫 書 院',384,221)
}
function concert(c,w,h){
  c.fillStyle='#fcf8ec';c.fillRect(0,0,w,h)
  for(let j=0;j<23;j++){
    c.fillStyle=['#44806d','#db6745','#304e7d','#b99b56','#a05d93'][j%5]
    const x=j%2?624+j*5:144-j*7
    c.beginPath();c.ellipse(x,254-116*Math.sin(j*1.11),18,99,j*1.31,0,pi*2);c.fill()
  }
  c.font='bold 45px serif';c.fillStyle='#40365c';c.textAlign='center'
  c.fillText('♬  逸夫之声  ♫',384,143)
  c.font='500 22px sans-serif';c.fillText('SHAW COLLEGE MUSIC',384,197)
}
function foyer(s,p){
  const {post,k,q}=s
  // The doors and narrow side lights overlook the arcade. A1 and
  // the reception counter share the same grey paving.
  partition(s,p,[-4.646,0],[4.76,0],3.585,[[.311+4.646,2.245,'逸夫书院　A 座']],false,2.889)
  post(.046,0,9.538,.22,3.56,H,white)
  const g=room(s,.299,-.088,0,.001)
  k.threshold(g.q(0,.152,.021),g.angle,2.019)
  g.patch(0,-.886,3.895,1.73,'carpet',.027,0x777670)
  post(-5.316,-4.977,.233,10.025,-.019,3.899,white)
  post(-4.959,-.054,.71,.15,-.011,H,gold)
  const left=edge(s,[-5.185,-.049],[-5.185,-9.223])
  picture(left,4.176,1.893,6.493,3.288,'Shaw · A collage',collage,.055)
  const right=edge(s,[4.715,-7.217],[4.715,-.039])
  post(4.872,-3.689,.295,7.434,0,H,white)
  post(4.821,-5.198,1.035,3.226,-.011,H,white)
  picture(edge(s,[4.285,-6.659],[4.285,-3.528]),1.429,2.226,2.342,1.154,'Shaw · foyer concert',concert,.052)
  // The L-shaped desk faces the main door, with a gate and mailbox behind.
  post(2.966,-4.371,2.89,.782,.093,1.134,0x793e28,0xdfd3bd)
  post(1.811,-6.093,.584,3.441,.031,1.039,0x733820)
  post(1.816,-6.11,.685,3.485,1.029,1.11,0xe7d8bc)
  for(const x of [2.067,3.554]){
    post(x,-4.456,.138,.105,1.058,1.298,ink)
    post(x,-4.415,.568,.117,1.242,1.579,black)
  }
  pot(s,1.23,-3.697,1.233)
  pot(s,.659,-11.373,1.541)
  for(let j=0;j<3;j++){
    const x=1.547+j*.967
    post(x,-9.206,.292,1.073,.097,.994,0x979b9e)
    post(x,-9.206,.318,1.137,.979,1.041,frame)
    post(x,-8.635,.221,.035,.848,.892,0x62b87c)
    if(j<2)post(x+.479,-9.257,.67,.051,.109,.879,0xa2b4af)
  }
  post(.416,-14.55,10.674,.143,0,H,gold)
  // Exposed dogleg, upper opening and white plaster stringer.
  const top=T+.018,y=T/2,lo=-7.424,hi=-11.695
  for(let j=0;j<2;j++){
    const v=j?hi:lo,V=j?lo:hi,x=j?-3.185:-1.178
    const a=j?y:.026,h=j?top:y,n=13,step=(V-v)/n
    for(let i=0;i<n;i++){
      const z=v+step*(i+.5),Y=a+(h-a)*(i+1)/n
      post(x,z,1.928,Math.abs(step)+.004,Y-.31,Y,0xb0ada6,0xd9d4c6,0,true)
      post(x,z-step*.39,1.853,.055,Y,Y+.008,0x666664)
    }
    for(const m of signs){
      const u=x+.96*m
      beam(k,q(u,v,a+1.01),q(u,V,h+1.01),.076,.062,0x793c26)
      beam(k,q(u,v,a-.011),q(u,V,h-.011),.103,.347,white)
      for(let i=0;i<=13;i++)post(u,v+(V-v)*i/13,.044,.041,a+(h-a)*i/13-.004,a+(h-a)*i/13+1.025,frame)
    }
  }
  post(-2.154,-12.709,4.047,2.043,y-.258,y,white,0xcccabc,0,true)
  s.rail([-4.123,-13.639],[-.149,-13.639],y,.993,frame,.229)
  post(-4.162,-10.732,.156,5.853,.01,T+.087,white)
  post(.055,-12.693,.191,1.925,.002,H,gold)
  post(-2.354,-7.342,3.916,.284,T-.752,T+.144,white,white,0,true)
  ceiling(s,.254,-3.709,10.83,7.326,3.859,0xe6e5dd,3.27)
  post(-.562,-3.669,3.441,7.392,3.789,3.955,gold,gold,0,true)
  for(const z of [-2.119,-5.311])aircon(s,-1.088,z,3.781)
  k.passage('Shaw A · foyer to A201',q(.334,5.782,-.042),q(.334,-2.434,0),
    q(-1.161,-5.638,.016),q(-1.175,-7.388,.022),q(-1.175,-11.719,y),q(-1.175,-12.586,y),
    q(-3.179,-12.586,y),q(-3.179,-11.69,y),q(-3.179,-7.444,top),q(-3.179,-5.823,top))
}

function dance(s,p){
  // VR 92: bamboo grain, light cove, continuous wall mirror, frost
  // in the lower panes, barre posts. The doors open from the arcade.
  const {post,q,k}=s
  s.patch(-10.106,-6.647,13.079,9.241,'oakDeck',.022,0xffeda8,pi*.5)
  ceiling(s,-10.08,-6.678,9.313,13.171,3.501,cream,3.08,false)
  aircon(s,-10.083,-3.46,3.488)
  aircon(s,-10.078,-9.36,3.488)
  partition(s,p,[L,0],[-5.355,0],3.583,[[7.047,1.722,'A102   舞蹈室']],false,2.692)
  wall(s,[L,-13.512],[-5.219,-13.512],.21,0,H,cream)
  wall(s,[L,-13.62],[L,.032],.215,0,H,cream)
  post(-5.349,-11.821,.143,3.603,.013,H,white)
  const ends=[[[L+.12,-.171],[L+.12,-13.47]],[[-5.431,-13.47],[-5.431,-.181]],
    [[L+.13,-13.39],[-5.362,-13.39]]]
  for(const [a,b] of ends){
    const e=edge(s,a,b)
    mirror(e,.011,e.w-.011,2.561)
    bar(e,.09,e.w-.081)
    e.bar(0,e.w,2.65,3.263,milk,.231,.013)
    e.bar(0,e.w,3.191,3.254,0xffefbb,.333,.012,milk,true)
    e.bar(0,e.w,2.578,2.655,0xf4d57e,.221,.035,white,true)
  }
  post(-10.168,-13.128,1.671,.129,2.582,3.397,ink)
  post(-10.157,-13.031,1.511,.076,2.644,3.347,black)
  for(const x of [-13.043,-7.221])post(x,-13.053,.409,.402,2.618,3.353,ink)
  for(const x of [-11.97,-9.581])s.patch(x,-6.157,.041,11.12,0xc4a767,.038)
  k.passage('Shaw A · dance studio',q(-7.8,1.52,-.032),q(-7.8,-4.702,.025),q(-10.1,-6.202,.022))
}
function musicRooms(s,p){
  const {k,post,q}=s
  partition(s,p,[4.961,0],[R,0],3.63,[[1.183,1.798,'A101   音乐室']],false,2.728)
  for(const [z,Z,title] of [[B,-15.213,'A101a   乐队排练室'],[-15.213,-9.774,'A101b   钢琴房'],[-9.774,.013,'A101c   音乐室']]){
    const v=.5*(z+Z)
    s.patch(11.067,v,7.414,Z-z-.015,'oakDeck',.034,0xeab788)
    ceiling(s,11.087,v,7.326,Z-z-.036,3.447,0xfbf8f6,3.134,false)
    post(11.123,z,7.532,.112,.021,3.784,0x9c6240)
    entry(s,[7.385,z],[7.385,Z],v-z,1.66,3.677,title,1,wood)
    for(const m of signs){
      const u=v+.782*m
      post(8.063,u,1.338,.088,.032,2.558,0xbe8d54)
      post(8.596,u+m*.041,.153,.089,1.013,1.132,ink)
    }
    lights(s,p,[R,z+.165],[R,Z-.176],4,.912,2.986,.061,frame,false)
    post(R,v,.154,Z-z,0,.912,wood)
    post(R,v,.153,Z-z,2.98,3.743,white)
    const w=Z-z
    for(const j of signs){
      for(let i=0;i<10;i++){
        const h=2.658+.039*Math.sin(i)
        const x=14.51+.081*Math.cos(i*2.1)
        post(x,v+j*(w*.5-.071*(i+.4)),.188,.079,.211,h,0x827a73)
      }
    }
    aircon(s,11.319,v,3.391)
  }
  wall(s,[5.208,-7.058],[5.208,-5.112],.143,0,H,white)
  const b=room(s,11.07,-19.063,0,.039)
  percussion(b,-.046,-2.03)
  for(const i of signs){
    const x=i*1.907
    b.post(x,-2.143,.799,.537,.026,.827,ink)
    const front=edge(b,[x-.361,-1.852],[x+.36,-1.852])
    front.panel(.026,.691,.098,.675,'louver',.017,0x484745)
    front.sign(.147,.551,.696,.772,'SHAW','',{fg:'#f6ecdf'},.019)
    for(let j=0;j<3;j++)beam(k,b.q(x,-1.174,.283),b.q(x+.342*Math.cos(j*2.094),-1.174+.333*Math.sin(j*2.094),.025),.033,.03,ink)
    beam(k,b.q(x,-1.174,.06),b.q(x,-1.174,1.612),.034,.044,ink)
    beam(k,b.q(x,-1.174,1.554),b.q(x+i*.124,-.718,1.482),.065,.068,black)
  }
  picture(edge(b,[-3.401,-3.941],[3.506,-3.941]),3.303,1.818,5.642,2.46,'Shaw · orchestra',concert,.126)
  piano(b,2.631,1.723,-pi*.5)
  chair(b,-1.927,2.66,.254,white)
  piano(s,11.131,-14.742)
  piano(s,13.736,-11.619,-pi*.5)
  piano(s,11.33,-9.363,0,0x402c28)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const x=9.657+i*1.319,w=-3.617+j*1.284
    chair(s,x,w,0,j%2?cream:ink)
    post(x,w-.538,.031,.035,.054,1.181,black)
    post(x,w-.539,.462,.068,1.039,1.297,ink)
  }
  k.passage('Shaw A · rehearsal wing',q(6.144,1.862,-.071),q(6.144,-19.1,0),q(11.537,-19.1,.043))
  for(const v of [-12.483,-4.904])k.passage('Shaw A · music',q(6.144,v,.018),q(10.916,v,.044))
}
function games(s,p){
  const {q,k,post}=s
  wall(s,[-14.85,-23.074],[4.614,-23.074],.133,-.022,H,milk)
  lights(s,p,[L,-22.995],[L,-13.342],6,.542,3.371)
  for(const h of [.01,3.339])post(L,-18.224,.144,9.647,h,h+.611,cream)
  partition(s,p,[4.695,-14.554],[4.695,-23.045],3.669,[[3.048,1.843,'A103   趣味活动室']])
  post(-.612,-14.042,9.734,1.034,0,H,0xe5bd40)
  post(6.015,-23.044,2.818,.157,0,H,white)
  ceiling(s,-4.959,-18.704,19.573,8.448,3.571)
  for(let i=0;i<3;i++)table(s,-12.644+i*3.372,-18.732,[0xf1cb38,0x729c9e],0xdfd6b9,0,3)
  lounge(s,1.143,-21.846,4.12,pi,0x655368)
  shelf(s,[-3.714,-22.665],[-1.618,-22.665],6,.392)
  // Small tabletop football set. Handles remain inside the table bay.
  const f=room(s,-.524,-17.526,.364)
  f.post(0,0,1.57,.879,.631,.819,wood,0x3c8352)
  for(const m of signs){
    for(const t of signs)f.post(.678*m,.318*t,.093,.068,.004,.643,ink)
    f.post(.786*m,0,.092,.947,.703,1.014,wood)
    f.post(0,.442*m,1.532,.063,.762,1.028,wood)
  }
  for(let i=0;i<8;i++){
    const x=-.662+.188*i
    f.post(x,0,.018,1.351,.931,.949,metal)
    for(let j=-1;j<=1;j++)f.post(x,.264*j,.045,.051,.837,.973,i%2?red:0x33456a)
  }
  k.passage('Shaw A · activities',q(6.139,-17.599,.015),q(1.817,-17.599,.018))
}

function study(s,p){
  const g=room(s,0,0,0,T),{post,k,q}=g
  // Shaw A's upper storey projects beyond the ground floor on every
  // side. The stepped outline below leaves the stair open right to A201.
  const a=-19.643,b=17.837,u=-26.382,v=4.078
  const [l,r,t,h]=aperture
  piercedPlan(g,[[a,u],[a,v],[b,v],[b,u]],[[[l,t],[l,h],[r,h],[r,t]]],0,'polished',.298,white)
  post(-.903,-11.15,b-a,v-u,3.673,3.886,white,white,0,true)
  for(const [x,z,X,Z] of [[a,u,a,v],[a,v,b,v],[b,v,b,u],[b,u,a,u]]){
    const e=edge(g,[x,z],[X,Z])
    const n=Math.round(e.w/3.219)
    for(let i=0;i<n;i++){
      const L=e.w*i/n,R=e.w*(i+1)/n
      const d=L+.467,f=R-.437
      e.bar(L,d,-.017,3.81,0x8c8c8e,.261,-.121)
      e.bar(f,R,-.017,3.81,0x8d8e91,.265,-.125)
      e.bar(d,f,.009,.756,milk,.219,-.114)
      e.bar(d,f,3.006,3.817,milk,.22,-.115)
      lights(e.l,p,[d,-.056],[f,-.056],3,.704,3.009,.064,metal,false)
      e.bar(d,f,2.667,2.728,frame,.101,-.091)
      e.bar(L,R,-.221,.742,0x96989a,.237,.121)
      e.bar(L,R,3.009,3.871,0x929495,.237,.118)
    }
  }
  for(const [a,b] of [[[l,t],[l,h]],[[l,t],[r,t]],[[r,t],[r,h]],[[r,h],[-2.154,h]]]){
    g.kerb(a,b,.106,-.097,.121,concrete)
    g.rail(a,b,.108,1.108,0x504848,.206)
  }
  // Two strips of shared study space with a darker timber band in the
  // middle. The high-level reading room and its partitions are inferred.
  s.k.passage('Shaw A · shared study',q(-3.168,-5.871,.007),q(1.949,-5.871,.017),q(1.949,-21.694,.013))
  const right=partition(g,p,[3.523,3.915],[3.523,-26.162],3.539,
    [[9.812,2.036,'A201   共享空间'],[25.649,1.826,'']])
  for(const u of [4.277,13.424,18.155])bulletin(right,u,1.206,.938,.094,Math.floor(u))
  for(const [x,z,w,d] of [[10.603,-11.137,13.792,29.96],[-12.948,-11.137,12.771,29.97],[-1.527,-10.56,8.53,29.01]])
    ceiling(g,x,z,w,d,3.537,white,4.059,false)
  for(const x of [-17.167,-13.383,-9.83,6.533,10.926,14.837]){
    for(let j=0;j<6;j++){
      const z=-23.312+j*4.826
      if(z> -7&&x<0)continue
      if(j===4&&x>0)continue
      table(g,x,z,[0x545348,0xdcb06b,0x304552],0xe7c993,pi*.5,4)
    }
  }
  for(const x of [-16.983,-12.112,-7.241]){
    for(const m of signs)lounge(g,x,-1.344+1.857*m,3.671,m===1?0:pi,m===1?0x9e6245:0x445253)
    post(x,-1.344,2.421,.977,.357,.431,0xdca869)
    for(const i of signs)post(x+i*1.017,-1.344,.071,.813,0,.356,0x8c6640)
  }
  for(const z of [-24.591,-21.534,-18.477,-15.42])shelf(g,[-5.624,z],[-.014,z],6,.584)
  for(const x of [-5.786,2.382,11.134])pot(g,x,2.631,1.244)
  k.passage('Shaw A · A201',q(1.94,-5.886,.011),q(9.985,-5.889,.012))
}
export function shawHouse(base){
  const s=room(base,-.903,-11.152,pi,.206)
  const p=[],{k,post}=s
  piercedPlan(s,rectCorners(0,-11.55,29.728,23.122),[],0,'terrazzo',.383,0x77777b,0xcfd2d1)
  foyer(s,p)
  dance(s,p)
  musicRooms(s,p)
  games(s,p)
  post(0,-.03,29.77,.431,3.488,4.104,white,white,0,true)
  study(s,p)
  k.flush('Shaw A · entrance, studios and shared study terrace')
  entranceGlass(k,p,'Shaw A · foyer, rehearsal rooms and reading hall glass')
}
