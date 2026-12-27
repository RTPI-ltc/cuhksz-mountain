// Lai En, Diligentia C. The angled return is visible in aerial 182.
// The terrace, angled exit and bar share the eye point of panorama 264.
// Street access follows campus feedback. The precise door offsets are inferred.
import {glassPair} from './passage-doors.js'
import {handoff} from './handoff.js'
import {arc,pi,rectCorners,signs,site} from './site.js'
import {edge,frame,milk,metal,shell,parapet} from './envelope.js'
import {partition,room,picture} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {laiEnCeiling} from './lai-en-ceiling.js'
import {dinerSeat} from './hall-furniture.js'
import {floorSign} from './dili-windows.js'
import {pot} from './sports-fixtures.js'
import {photoRail,landscapeScroll,mosaicCorner,shelfRoom,wovenChair,plantAtBar} from './gratia.js'
import {terminal} from './dining-fittings.js'
import {flowers} from './horticulture.js'
import {sweetShop,frontTables,teaStool} from './tea-display.js'
import {groundcover} from './border.js'

const oak=0xa65336,rib=0x753a24,pale=0xf3f0e2,blond=0xe1be86
// The lounge overlaps the ground floor of C. One grid follows the
// sports courts, the other spans the gallery over the fountain court.
const D=16.49,H=2.973,door=13.939,terraceDoor=9.787,frontZ=-1.731,north=1.659
const counter=[3.864,-.626],hDoor=2.317

function roof(s,f){
  const {post}=f
  const roofHeight=9.903
  const at=(u,v)=>f.uv(s.p(u,v))
  const a=at(-58,-46.9),c=at(-58,-31.8)
  const xAt=([x,z],[x1,z1],u)=>x+(x1-x)*(u-z)/(z1-z)
  const right=xAt(a,c,frontZ)
  // Project the two actual edges of C through the angled annex. Its
  // plant room, open service well and cooling units fit inside this rim.
  const deck=[[north,frontZ],[north,-17.261],[18.77,-17.261],[20.628,-14.164],[a[0]+.183,a[1]],[right+.167,frontZ]]
  shell(f,deck,H,roofHeight,0xeee9da,'quartz',0xeae6df,true)
  parapet(f,deck,roofHeight,0xede7d9,.163,.941)
  const front=edge(f,[north,frontZ],[right,frontZ])
  for(const [x,w] of [[1.337,4.148],[6.012,2.066],[9.896,1.871]]){
    front.bar(x-.055,x+w+.061,4.655,6.264,0x514e49,.082,.007)
    front.panel(x,x+w,4.692,6.201,'louver',.11,0x4f5052)
    for(let i=x+.74;i<x+w-.062;i+=.743)front.bar(i,i+.036,4.686,6.232,metal,.069,.095)
  }
  front.panel(.015,front.w-.007,8.865,9.677,'louver',.09,0x444f4d)
  const flank=edge(f,[north,-D],[north,frontZ])
  for(const x of [2.152,6.639,11.186])flank.reveal(x-1.391,x+1.389,4.364,6.411,.215,0xbacabf,milk,3,.063)
  flank.panel(.053,flank.w-.056,8.865,9.677,'louver',.083,0x727671)
  const r=edge(f,[18.765,-17.263],[north,-17.263])
  r.bar(.055,6.717,3.241,7.422,0x9d8e78,.201,-.025,0xbba98a,true)
  r.curtain(3.299,7.392,1,1.551,{left:.217,right:6.497,d:.231,trim:milk})
  const bay=edge(f,[north+8.562,-17.263],[north+.629,-17.263])
  bay.bar(0,bay.w,3.559,6.604,0xe7e1d4,.567,-.037,milk,true)
  for(let i=0;i<4;i++){
    const left=.079+i*1.959
    bay.bar(left,left+1.854,3.671,6.498,0x355055,.036,.519)
    bay.panel(left+.131,left+1.753,3.7,6.476,'louver',.639,0x456268)
  }
  r.panel(.01,r.w-.033,8.865,9.677,'louver',.083,0x535956)
  post(9.182,-8.481,4.216,5.398,roofHeight-.016,roofHeight+.108,0x949086)
  for(const x of [7.12,11.17])post(x,-8.461,.147,5.386,9.969,11.773,pale)
  for(const z of [-11.111,-5.86])post(9.148,z,4.027,.146,9.969,11.776,pale)
  for(let i=0;i<5;i++)post(9.174,-10.21+i*.864,3.951,.163,10.438,10.628,i%2?0x847766:0x6c6255)
  for(const [x,z] of [[12.632,-4.489],[13.954,-4.489],[4.774,-14.905],[6.136,-14.91]]){
    post(x,z,1.162,.869,9.932,10.786,metal,milk)
    column(f,x,z,.343,10.786,10.839,frame,12)
  }
}

function annex(s,f,panes){
  const {k,post,q}=f
  const toLocal=(u,v)=>f.uv(s.p(u,v))
  roof(s,f)
  const close=toLocal(-58,-31.824),far=toLocal(-43.006,-31.824)
  const end=toLocal(-43.006,-46.899)
  const corner=toLocal(-58,-38.262)
  // One continuous floor to the angled glass by the courtyard. The
  // projection of the gallery above sets the last two wall directions.
  const cornerReturn=[20.632,-14.189]
  const floor=[[north,frontZ],[north,-D],[19.324,-D],cornerReturn,end,far,close,corner,[corner[0],frontZ]]
  k.region?.(f,floor,[],0)
  f.base(floor,-.762,-.027,0x8e8170)
  f.fill(floor,'terrazzoPale',0,0xfffdfa)
  // Sloped seam below the projecting landing by the high stools.
  const under=[toLocal(-58,-46.9),[19.33,-D],cornerReturn,end,far,close,corner]
  f.base(under,2.689,2.707,0xe3dfd7,0xe6dec9,true)
  const g=room(s,0,0,0,.153)
  const boundary=edge(g,[-58,-31.824],[-43.008,-31.824])
  boundary.bar(0,boundary.w,-.104,2.741,pale,.202,-.181)
  // The lane is backed by the existing solid yellow bridge wall.
  const facade=edge(g,[-58,-38.273],[-58,-31.841])
  facade.bar(0,facade.w,-.098,2.757,pale,.198,-.196)
  facade.curtain(.413,2.649,1,1.106,{left:.297,right:5.376,trim:milk,d:.057})
  // A solid return behind the display and meeting corner.
  const cornerWall=edge(f,far,close)
  cornerWall.panel(.24,cornerWall.w-.226,.046,2.645,'timber',.241,0xf8e0c3)
  post(15.716,frontZ-.041,.901,.686,-.121,H,0xeae3cb)
  const west=partition(f,panes,[north,frontZ],[15.576,frontZ],H,
    [[door-north,2.267,'']],false,hDoor,milk)
  post(6.856,frontZ,10.454,.161,0,.342,pale)
  for(const x of [north+.144,6.464,11.392,15.429])post(x,frontZ-.101,.313,.374,0,H,pale)
  west.bar(10.54,13.824,2.914,3.038,metal,1.942,-.069,milk,true)
  west.bar(10.554,13.831,2.372,2.913,oak,.187,.009)
  west.sign(10.69,13.564,2.406,2.867,'太清凉茶　糖水铺','T A I T S I N G',{fg:'#fff5e2',bg:'#89412a',serif:true},.204)
  k.threshold(q(door,frontZ+.008),f.angle,2.221)
  const e=partition(f,panes,[north,-D],[north,frontZ],H,[],false,2.289,milk)
  post(north+.083,-9.859,.175,13.303,.012,.418,oak,pale)
  terraceGlass(f,panes,e,end)
  gardenGlass(s,f,g,panes)
}

// Two directions visible from one stationary camera in VR 264. The
// terrace is straight ahead through the near opening. Following the
// row of stools instead leads to a second door in the angled return.
function terraceGlass(f,panes,e,end){
  const {k,post,q}=f
  for(const z of [-15.146,-9.819,-4.544])post(north+.201,z,.43,.444,.012,H,oak)
  photoRail(e)
  const wall=partition(f,panes,[north,-D+.166],[19.312,-D+.166],H,
    [[terraceDoor-north,1.888,'',glassPair('Lai En terrace')]],false,2.489,milk)
  const back=edge(f,[22.09,-D],[north,-D])
  back.bar(10.541,14.703,2.881,2.975,metal,1.592,.007,milk,true)
  for(const x of [9.491,13.12])back.bar(x,x+.019,2.914,3.411,metal,1.34,.071)
  const clipped=edge(f,[19.255,-D-.008],[20.631,-14.165])
  clipped.bar(0,clipped.w,.007,2.739,oak,.117,-.067)
  clipped.curtain(.921,2.616,1,1.068,{d:.062,trim:milk})
  const last=edge(f,[20.624,-14.171],end)
  last.bar(0,last.w,-.034,2.743,pale,.145,-.077)
  last.panel(.12,last.w-.041,.282,2.502,'timber',.092,0xe1c4af)
  const upper=edge(f,[17.918,-D],[19.317,-D])
  upper.bar(.001,upper.w,2.681,H,pale,.217,-.128)
  for(const [x,w] of [[7.026,.854],[12.374,.773],[17.757,.531],[19.091,.356]]){
    post(x,-D+.341,w,.768,.003,x>20?2.709:H,oak)
    for(const side of signs)for(let i=0;i<6;i++)post(x+side*(w*.5+.003),-D+.04+.12*i,.008,.007,.024,x>20?2.681:H,rib)
    for(let i=.057;i<w-.003;i+=.117)post(x-w/2+i,-D+.729,.005,.009,.017,2.668,rib)
  }
  const near=edge(f,[11.978,-D+.749],[12.768,-D+.749])
  landscapeScroll(near,.399,1.558,.661,2.113,.053)
  const left=edge(f,[7.461,-D-.042],[7.461,-D+.726])
  landscapeScroll(left,.365,1.51,.602,1.916,.058)
  for(const [a,b] of [[1.864,6.581],[12.763,17.483],[17.981,18.909]]){
    const w=b-a,xb=(a+b)*.5
    post(xb,-D+.181,w,.342,0,.952,oak)
    post(xb,-D+.342,w,.684,.916,.991,pale)
    const count=Math.max(1,Math.round(w/.591))
    for(let j=0;j<count;j++){
      const x=a+(j+.511)*w/count
      teaStool(f,x,-D+1.072,j%5?0x996444:0x203556)
    }
  }
  const x=terraceDoor-north
  wall.bar(x-1.014,x+.887,2.479,2.754,metal,.236,.025,pale,true)
  wall.bar(x-.963,x+.853,2.512,2.729,0x454849,.037,.261)
  for(let j=0;j<11;j++)wall.panel(x-.951,x+.841,2.521+.018*j,2.527+.018*j,0x999993,.301)
  wall.bar(x-.647,x-.172,2.779,H,0x515745,.081,.008)
  wall.sign(x-.632,x-.188,2.793,2.959,'安全出口','',{bg:'#315544',fg:'#ffffe6'},.095)
  k.threshold(q(terraceDoor,-D+.166),f.angle+pi,1.794)
  post(terraceDoor,-D-.567,2.187,1.331,.006,.073,0x43465a)
  for(let i=0;i<4;i++)post(terraceDoor+.117,-D-.779+i*.117,.68-.069*(i%2),.043,.073,.079,0xa79861)
  floorSign(f,11.783,-16.017,.756)
  post(11.955,-D+.16,.042,.121,.013,2.489,milk)
  f.diffuser(11.789,-14.117,2.586,.09,.14,2.361,1.976,.425)
}

function gardenGlass(s,f,g,panes){
  const {post,k,q}=g
  const x=-43.031,z=-42.973
  // Air curtain and two open leaves facing the bridge to the fountain.
  const wall=partition(g,panes,[x,-46.876],[x,-38.116],2.721,[[z+46.876,1.749,'']],false,2.249,milk)
  const glazing=edge(g,[x,-38.103],[x,-31.847])
  glazing.bar(0,glazing.w,-.111,2.73,pale,.207,-.012)
  const side=edge(g,[x,-31.847],[x,-38.185])
  side.curtain(.381,2.529,1,1.607,{left:.234,right:6.097,d:.049,trim:milk})
  const offset=z+46.876
  wall.bar(offset-.946,offset+.946,2.115,2.319,0xcdc6ae,.203,.072,pale,true)
  wall.bar(offset-.913,offset+.913,2.132,2.198,frame,.042,.285)
  wall.sign(offset-.274,offset+.274,2.412,2.556,'安全出口','',{bg:'#185738',fg:'#ffffe6'},.133)
  wall.bar(.179,2.791,.006,.272,oak,.289,-.037)
  wall.bar(4.947,8.767,.005,.299,oak,.297,-.033)
  for(const [u,v] of [[-43.305,-44.329],[-43.211,-46.702],[-43.279,-38.175]]){
    post(u,v,.591,.393,0,2.71,oak)
    for(let j=0;j<5;j++)post(u-.296,v-.185+.081*j,.014,.006,.048,2.672,rib)
  }
  pot(g,-43.946,-41.181,1.732)
  pot(g,-43.997,-39.94,1.365)
  const a=edge(g,[-44.343,-45.432],[-44.343,-44.514])
  a.bar(.11,.948,.029,2.526,0x355c5f,.119,-.107)
  a.sign(.123,.931,2.139,2.461,'学勤印象','DILIGENTIA',{bg:'#286b71',fg:'#fff5d6'},.024)
  picture(a,.532,1.45,.674,1.257,'Lai En · garden poster',birch,.069)
  const mat=room(g,x,z,-pi/2)
  mat.post(0,.639,1.835,1.294,-.128,.017,0x494940)
  post(-42.61,z,1.848,1.963,-.353,-.024,0xacaaa3)
  g.patch(-42.064,z,2.03,1.957,'granite',.001)
  // Width between handles on the opened leaves.
  k.threshold(q(x+.012,z),s.angle-pi/2,1.542)
  const join=q(x,z)
  k.passage('Gratia Lounge · garden door to the fountain court',f.q(23.591,-13.94),join,
    q(-41.081,z,-.065),q(-40.333,-44.158,-.106),q(-36.326,-44.231,-.136),q(-36.326,-46.771,-.148))
  mosaicCorner(f,g)
}

function parasol(s,x,z,r){
  const {k,q}=s,iron=0x434446
  const crest=q(x,z,2.647),base=q(x,z,2.228)
  const corner=(a,b,h)=>q(x+a*r,z+b*r,h)
  // The pole stands next to the flower box. The raised arm runs above
  // the fabric, leaving both seats and the table free of support posts.
  column(s,x,z-1.138,.043,.016,2.931,iron,8)
  column(s,x,z-1.138,.054,2.714,2.748,metal,8)
  beam(k,q(x,z-1.138,2.822),q(x,z,2.696),.051,.047,iron)
  beam(k,q(x,z-1.138,2.285),q(x,z-.326,2.765),.041,.033,iron)
  column(s,x,z,.026,2.21,2.722,iron,7)
  for(const [a,b] of [[1,1],[1,-1],[-1,-1],[-1,1]]){
    const c=b,d=-a
    for(const t of [0,.5]){
      const u=a+t*(c-a),v=b+t*(d-b)
      const A=corner(u,v,2.124),B=corner(u+(c-a)*.5,v+(d-b)*.5,2.124)
      k.triangle(A,B,crest,t?0xffeacc:0xf9e1bf)
      beam(k,A,crest,.026,.022,iron)
      beam(k,base,corner(u*.619,v*.619,2.42),.021,.026,iron)
    }
    k.quad(corner(a,b,2.045),corner(c,d,2.045),corner(c,d,2.124),corner(a,b,2.124),0xfbe4c2)
  }
}
function cafeTable(s,x,z,lounge=false,a=0){
  const c=lounge?0xb19571:blond
  s.k.span?.(s,'tea table',x,z,1.79,1.818,a)
  column(s,x,z,.292,.014,.043,frame)
  column(s,x,z,.06,.038,.751,0x352e27,8)
  s.base(arc(x,z,.536,.535,0,2*pi,16),.706,.761,0xad8555,0xe3bc85,true)
  for(let j=0;j<(lounge?2:3);j++){
    const yaw=a+j*(lounge?pi:pi*2/3)
    const u=x-.812*Math.sin(yaw),v=z+.812*Math.cos(yaw)
    wovenChair(room(s,u,v,yaw),c)
    dinerSeat(s,u,v,yaw,'tea',.45,.761)
  }
}
function apron(s,f){
  const {k}=s
  const g=site(k,[...s.p(0,0),s.angle])
  // White separators in the aerial run across both the ochre and
  // charcoal courses. The front path continues from the C passage.
  g.patch(-62.617,-54.121,30.14,58.056,'guideBrick',.151)
  g.patch(-62.387,-30.223,23.977,11.07,'redPavers',.165)
  const apron=room(s,0,0,0,.144)
  // The upper terrace meets the retaining wall of the open theatre.
  apron.post(-60.925,-57.177,26.82,54.19,-.686,-.064,0x85847d)
  apron.patch(-60.925,-57.177,26.815,54.185,'guideBrick',.008)
  for(let i=-2;i<=8;i++){
    const z=-38.69-5.111*i
    const line=(offset,w,c,h)=>g.stripe([-77.42,z-3.122+offset],[-64.318,z+3.227+offset],w,c,h)
    if(i%2)line(.101,4.429,'amberBrick',.185)
    line(-2.212,.374,'granite',.21)
  }
  const a=f.p(door,.502)
  const [x,z]=s.uv(a)
  for(const [i,[u,v,r]] of [[-70.774,-59.1,3.02],[-64.067,-63.064,3.454],[-56.24,-62.792,3.271],
    [-50.748,-62.901,3.385],[-69.412,-72.367,3.189],[-58.863,-72.991,3.541],[-50.439,-72.282,3.484]].entries()){
    const b=apron
    b.post(u,v,4.123,3.327,-.194,.437,0x514f4b,0x837f72)
    b.patch(u,v,3.653,2.917,'hedge',.449)
    b.tree(u,v,r,.341+i*.067,5,.431)
    groundcover(b,u+.976,v,1.398,2.442,.695,17,.463)
    groundcover(b,u-.961,v,1.33,2.231,.578,12,.452)
    b.bench(u,v+2.097,0,false)
  }
  // A denser line of clipped planting and trees screens the terrace
  // from the rail at the edge of the sunken square (181L, 264R/B).
  for(const [i,[x,z]] of [[-49.667,-58.633],[-55.892,-67.643],[-60.877,-66.428]].entries()){
    apron.post(x,z,3.107,3.119,-.087,.399,0x525550,0x827f74)
    apron.patch(x,z,2.865,2.883,'hedge',.426)
    groundcover(apron,x,z,2.755,2.759,.491,29,.448)
    apron.tree(x,z,2.545+.253*i,.143*i+.682,5,.537)
    if(i===2)apron.bench(x-1.914,z,pi/2,false)
  }
  apron.post(-61.802,-84.422,28.575,.31,-.153,1.766,0xa65d43,0xd2b179)
  // Keep the last planter inside the parapet of the adjacent LG stairs.
  k.region?.(f,rectCorners(13.991,-D-2.431,6.644,4.735),[],0)
  for(let i=0;i<3;i++){
    const u=11.962+2.021*i,v=-D-2.901
    cafeTable(f,u,v,true,pi/2-.298)
    parasol(f,u,v,.986)
    f.post(u,v-1.461,2.292,.457,0,.562,0xe7e2d6,0xc9bba9)
    groundcover(f,u,v-1.471,2.19,.485,.481,16,.56)
    flowers(f,u,v-1.471,2.112,.427,1.194,9)
  }
  frontTables(room(f,north,frontZ),cafeTable)
  const toward=s.q(-61.587,-28.874,.171)
  const approach=[toward,s.q(x,z,.17),f.q(door,frontZ),f.q(door,-4.839)]
  k.passage('Lai En · C passage to tea shop',s.q(-35.71,-29.08,.021),s.q(-44.972,-28.963,.06),...approach)
  const lane=[g.q(-58.861,17,.1),g.q(-58.988,9.044,.107),g.q(-59.266,.72,.138),
    g.q(-60.097,-8.96,.179),g.q(-60.238,-15.331,.18),g.q(-60.569,-23.967,.187)]
  k.passage('Lai En · parcel court to C entrance',...lane,...approach)
  return [...lane,...approach]
}

export function teaRoom(s){
  const {k}=s,panes=[]
  k.art.area('Lai En',0.81)
  const f=room(s,-72.93,-44.737,.516,.153)
  annex(s,f,panes)
  const route=apron(s,f)
  const inside=teaInterior(f)
  handoff(f,23,16.984,-12.006,.995,{reverse:true,turn:true})
  k.pickups.set('太清凉茶糖水铺',{stages:[{code:'1F',points:[...route,...inside.slice(1)],
    signs:[[2,'从快递柜一侧进学勤 C 栋'],[7,'沿来恩通道走到太清'],[10,'从玻璃门进入糖水铺'],[12,'经过橱窗，绕过高脚凳到取餐处']],
    back:[[2,'穿过快递柜旁的通道'],[7,'沿通道回书院站方向'],[12,'从来恩一侧的玻璃门出去']]}]})
  k.flush('Diligentia C · Gratia Lounge, tea shop and rear terrace')
  entranceGlass(k,panes,'Diligentia C · glazing and two open entrances')
}

function birch(c,w,h){
  c.fillStyle='#eee5cb';c.fillRect(0,0,w,h)
  for(let j=0;j<9;j++){
    c.fillStyle=['#8aa993','#567a72','#768c54','#f1e0bb','#986047','#485d45','#b16e53','#e9b1a4','#6e7e55'][j]
    c.beginPath()
    c.moveTo(0,h)
    for(let i=0;i<=40;i++)c.lineTo(i*w/40,h*(.24+j*.09-.147*Math.cos(i*.134+j*1.34)-.073*Math.sin(i*.521-j*.57)))
    c.lineTo(w,h);c.closePath();c.fill()
  }
  for(let i=1;i<72;i++){
    const u=373+337*Math.sin(i*7.21)
    c.fillStyle=i%2?'#f3b6ac':'#ffe4d4'
    c.beginPath();c.arc(u,288+71*Math.sin(u/179+i*.509),6+i%11,0,pi*2);c.fill()
  }
}
function menuReturn(main,side){
  const {l:m}=main
  // Acrylic menus and a napkin tray at the outside corner. Draw only
  // the menu categories that can be confirmed in the services listing.
  for(const [j,title] of ['姜撞奶','龟苓膏','双皮奶','凉茶'].entries()){
    const x=2.497+j*.514,b=x+.472,c=j<2?0xe7f1fc:0xfff5e6
    main.bar(x-.011,b+.011,1.001,1.282,0x79716c,.043,-.104)
    main.panel(x,b,1.01,1.273,c,-.059)
    main.sign(x+.035,b-.035,1.208,1.266,title,'',{fg:'#743827',serif:true},-.053)
    for(let i=0;i<6;i++){
      const y=1.036+i*.024
      main.panel(x+.024,b-.162+.019*(i%3),y,y+.007,0x766960,-.055)
      main.panel(b-.082,b-.021,y,y+.007,0x966052,-.055)
    }
  }
  m.post(4.733,-.158,.292,.224,.998,1.113,0x4e3023)
  for(let j=0;j<5;j++)m.post(4.671+j*.026,-.147,.012,.138,1.11,1.166+.008*(j%3),pale,pale,-.09*j)
  column(side.l,1.109,-.161,.057,1,1.149,oak,12,.074)
  column(side.l,1.109,-.161,.078,1.146,1.161,0xe6d3b2,12)
  for(const x of [.294,1.354])side.l.post(x,-.22,.018,.02,2.46,2.899,metal)
  side.bar(.133,1.518,2.149,2.474,pale,.284,-.311,pale,true)
  side.sign(.201,1.435,2.193,2.421,'取餐 / PICK UP','',{fg:'#a74728',bg:'#fffcec'},-.021)
}

function bar(f){
  const {post}=f
  // Terracotta blocks laid vertically. The serving side turns the
  // corner towards the round tables. Pale worktops are continuous.
  const main=edge(f,[14.428,-11.51],[8.648,-11.51])
  const side=edge(f,[8.648,-11.51],[8.648,-9.797])
  const back=edge(f,[8.648,-6.132],[14.428,-6.132])
  post(12.773,-7.01,3.264,1.491,0,H,0xb07653)
  for(const e of [main,side]){
    // The two rows of merchandise sit *in* the face of the bar. Leave
    // the stepped toe kick and both reveals visible from the queue.
    const end=e===main?4.396:e.w-.009,start=e===main?.018:.557
    e.bar(start,end,.135,.933,oak,.559,-.556)
    e.bar(start,end,.013,.135,rib,.448,-.556)
    for(let i=.054;i<end;i+=.117)e.panel(i-.003,i+.003,.136,.909,0x9e5137,.019)
    for(const y of [.362,.627])e.panel(.029,end,y,y+.003,0x9e5137,.019)
    e.bar(-.054,e.w+.046,.918,.995,pale,.726,-.644,0xfffbe9,true)
  }
  const reveal=4.396,inset=4.538,stop=5.632
  main.bar(reveal,inset,.013,.929,oak,.559,-.556)
  main.bar(stop,5.78,.013,.929,oak,.559,-.556)
  main.bar(inset,stop,.14,.76,0x372820,.311,-.556)
  for(const [y,h] of [[.013,.151],[.378,.501],[.746,.93]]){
    main.bar(inset,stop,y,h,oak,.559,-.556,oak,true)
    for(let i=inset+.101;i<stop;i+=.117)main.panel(i-.003,i+.003,y,h,0x91452d,.017)
  }
  for(const y of [.151,.501,.733])main.bar(inset-.008,stop+.008,y,y+.013,0x53382d,.255,-.244)
  for(const y of [.164,.514])for(let i=0;i<4;i++){
    const u=4.579+i*.268
    main.bar(u,u+.204,y,y+.198,0x483727,.078,-.154)
    main.panel(u+.012,u+.193,y+.012,y+.191,0xe0d7c1,-.064)
    main.panel(u+.027,u+.179,y+.132,y+.169,0xdcba88,-.061)
    for(let m=0;m<3;m++)main.panel(u+.046,u+.157-.016*(m%2),y+.052+m*.021,y+.061+m*.021,0x876031,-.058)
  }
  const shops=edge(f,[14.329,-8.747],[9.165,-8.747])
  for(let i=0;i<5;i++){
    const u=i*1.017+.064
    shops.bar(u,u+.957,1.014,2.741,0x723d28,.262,-.239)
    for(let j=0;j<3;j++){
      const h=1.013+j*.475
      shops.bar(u,u+.962,h,h+.046,oak,.397,-.036)
      for(let t=0;t<4;t++){
        const x=u+.109+t*.222
        column(shops.l,x,.191,.062,h+.046,h+.294,j===2?0xc1a065:0x992826,8)
        column(shops.l,x,.191,.034,h+.29,h+.361,0xa67334,8)
      }
    }
  }
  post(11.749,-9.176,4.792,.697,.016,1.012,oak,pale)
  terminal(main.l,5.148,-.364,1.001,.893)
  terminal(main.l,.725,-.506,1.002,.681)
  for(const [j,txt] of ['太清凉茶 · 糖水铺','点单 / ORDER'].entries()){
    const x=1.987+j*2.898
    for(const m of signs)main.l.post(x+m*.502,-.241,.017,.017,2.446,2.783,metal)
    main.bar(x-.87,x+.87,2.123,2.458,pale,.307,-.32,pale,true)
    main.sign(x-.811,x+.818,2.145,2.419,txt,'',{fg:'#a74728',bg:'#fffcec'},.031)
    main.l.diffuser(x,-.202,2.102,1.541,.194,3.222,2.012,.593)
  }
  const m=main.l
  menuReturn(main,side)
  for(let i=0;i<4;i++){
    const x=1.623+i*.212
    column(m,x,-.305,.077,1.001,1.215,i%2?0xb3763e:0xdfc69b,9,.09)
    column(m,x,-.305,.094,1.212,1.244,pale,9)
    m.post(x,-.305,.012,.013,1.237,1.334,0x704c2a)
  }
  sweetShop(f,back,H)
  const screen=edge(f,[10.516,-9.002],[8.618,-9.002])
  picture(screen,.921,1.947,1.231,.692,'Lai En · hills and blossoms',birch,.065)
}

function teaInterior(f){
  const {k,post,q}=f
  bar(room(f,...counter))
  plantAtBar(f)
  shelfRoom(f)
  // Rows sighted in both 264f and 264l from a single eye height.
  // The last round table is off the centre line of the open doorway.
  for(const [x,z,yaw] of [
    [8.806,-13.378,-pi*.5+.091],[8.875,-11.069,.064],[8.571,-7.706,.583],[8.733,-5.554,-1.093],
    [5.667,-13.378,.429],[5.559,-11.048,.898],[5.885,-8.532,-.949],[5.376,-5.705,.392],
    [3.222,-5.71,.416],[3.351,-8.784,-.388],[3.155,-11.249,.096]
  ])cafeTable(f,x,z,false,yaw)
  // Round tables and the illuminated mosaic in the return under C.
  for(const [x,z,a] of [[24.644,-9.577,.739],[24.705,-6.571,1.112],[21.351,-8.19,.83]]){
    cafeTable(f,x,z,false,a)
  }
  laiEnCeiling(f,H)
  const near=q(11.446,-13.85),end=q(17.035,-13.841)
  const inside=[q(door,-4.839),q(16.973,-4.839),q(19.974,-5.117),q(19.972,-10.367),q(19.992,-13.826),end]
  k.passage('Gratia Lounge · shopfront to pickup',...inside)
  k.passage('Gratia Lounge · bar to angled doors',end,inside[4],q(20.673,-13.322),q(23.591,-13.94))
  k.passage('Gratia Lounge · serving bar to terrace',end,near,q(terraceDoor,-13.894),q(terraceDoor,-16.324),q(terraceDoor,-20.488))
  k.passage('Gratia Lounge · terrace door to the round tables',near,q(10.712,-12.06),q(10.714,-5.063))
  return inside
}
