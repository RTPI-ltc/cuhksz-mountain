// The foreground of VR 101 is at the end of the colonnade. The outdoor
// stairs recede along the perforated wall, perpendicular to the yellow
// serving-hall facade. On the next landing VR 104 looks along the tables.
import {signs,pi} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {pot,lights} from './sports-fixtures.js'
import {beam} from './spatial.js'
import {table} from './hall-furniture.js'
import {poster} from './poster-art.js'
import {room} from './community-rooms.js'
import {hallZ,upperHall,levels,storey,balustrade,gold,bronze,ruby} from './student-plan.js'
import {perf} from './student-skin.js'

const black=0x363538,ink=0x29272a
const door1=[319.297,322.416,325.092],door2=[319.858,322.996]
export const yyr=door1[2],shx=door2[0]
const softU=331.406
export const curtain=[softU,-57.73]
function board(e,x,z,t,i,y=.086){
  const f=e.l,{post,q}=f
  const tone=[0x8bad68,0xf9a84a,0x7da73e,0x72a24e,0x94a55a,0x935137][i%6]
  post(x,z,.838,.054,y,y+1.823,0xe4ded8)
  post(x,z,.806,.424,y-.046,y+.036,frame)
  post(x,z+.026,.789,.044,y+.038,y+1.793,tone)
  f.sign([x-.376,z+.052],[x+.376,z+.052],y+1.352,y+1.704,t,'',{fg:'#fffdeb'})
  poster(f,q(x-.359,z+.055,y+.529),q(x+.359,z+.055,y+.529),
    q(x+.359,z+.055,y+1.251),q(x-.359,z+.055,y+1.251),i%6)
  for(let j=0;j<4;j++)post(x,z+.051,.589-.063*(j%2),.007,y+.193+.062*j,y+.22+.062*j,milk)
}
function buildingNotice(c,w,h){
  const blue=c.createLinearGradient(0,0,0,h)
  blue.addColorStop(0,'#5396b4');blue.addColorStop(.8,'#d9e9ef');blue.addColorStop(1,'#87b3cb')
  c.fillStyle=blue;c.fillRect(0,0,w,h)
  for(let j=0;j<4;j++){
    c.fillStyle=['#77b2c8','#5e9db9','#5587a2','#40809d'][j]
    c.beginPath();c.moveTo(0,h)
    for(let x=0;x<=w;x+=4){
      const wave=Math.sin(13*x/w+j)*.29+Math.sin(46*x/w+j*4)*.12+Math.sin(x*3.27)*.035
      c.lineTo(x,h*(.811+.052*j-(Math.abs(x/w-.57)+.068)*(.486+wave)))
    }
    c.lineTo(w,h);c.fill()
  }
  c.fillStyle='#fcfdff';c.textAlign='left'
  c.font='bold 43px "Songti SC",serif';c.fillText('校园艺术季',69,67)
  c.font='600 18px Georgia';c.fillText('CAMPUS ARTS FESTIVAL',71,96)
  c.fillStyle='#285674';c.font='bold 22px "Songti SC",serif';c.fillText('山海之间　　与乐同行',593,108)
  c.font='italic 13px Georgia';c.fillText('MUSIC      /      THEATRE      /      DANCE',593,131)
}
function swing(f,panes,x,w=2.321,H=2.933){
  const {k,post,q}=f,d=w/2-.142
  for(const m of signs){
    const u=x+m*(w/2-.133),t=u-m*.131
    for(const v of [.003,d])post(u,v,.063,.065,.038,H-.018,black)
    for(const v of [.088,H-.054])post(u,d/2,.067,d,v-.041,v+.049,black)
    panes.push([q(u,0,.057),q(u,d,.057),q(u,d,H-.04),q(u,0,H-.04)])
    for(const side of signs){
      post(u+.09*side,d-.191,.019,.03,.659,1.819,metal)
      for(const v of [.701,1.733])post(u+.049*side,d-.191,.111,.038,v,v+.027,metal)
    }
    post(t,d-.01,.076,.114,.053,.116,metal)
  }
  k.threshold(q(x,0),f.angle,w-.392)
}
function front(f,i,panes){
  const {k}=f,H=levels[i+1]-levels[i]-.332
  const v=i?upperHall:hallZ
  const face=edge(f,[0,v],[344,v]),l=face.l
  const gaps=i?door2:door1
  let prev=i?298.479:314.05
  const upright=(x,X)=>{
    if(X-x<.013)return
    const grey=i&&X<310.4
    face.bar(x,X,.004,H,grey?0xaaa39b:gold,.418,-.322)
    face.panel(x,X,.019,H,grey?'guideBrick':'yellowTile',.106,grey?0xd3ccc1:0xffffff)
    face.panel(x,X,.105,H-.064,grey?'guideBrick':'yellowTile',-.332,0xfff4ec)
    face.bar(x,X,.015,.194,metal,.428,-.326)
  }
  const units=i?[300.471,303.611,306.31,308.646,311.322,315.117,317.037,...gaps,326.452]:
    [...gaps,329.487,331.999,334.945,337.997]
  for(const x of units){
    const open=gaps.includes(x)||i&&x===311.322,w=x===door1[0]?1.659:open?2.307:i&&x===317.037?.716:i&&x===315.117?1.447:x===334.888?.736:i?1.768:1.546
    const a=x-w/2,b=x+w/2
    upright(prev,a)
    for(const u of [a,b])l.post(u,-.027,.09,.173,0,H,bronze)
    if(open){
      swing(l,panes,x,w)
      lights(l,panes,[a,-.003],[b,-.003],2,2.952,H-.056,.072,bronze,false)
    }else{
      const top=i?3.647:4.092
      lights(l,panes,[a,-.036],[b,-.036],w<1?1:2,.145,top,.077,bronze,false)
      face.bar(a,b,top,H,0x554644,.238,-.19)
      face.bar(a,b,top-.091,top,bronze,.141,-.106)
      face.bar(a,b,i?2.697:2.956,i?2.769:3.042,bronze,.141,-.106)
      if(!i)face.bar(a,b,1.391,1.455,bronze,.139,-.106)
    }
    if(!open||i===0){
      const u=b+.214
      l.post(u,.193,open?.123:.193,.229,2.526,2.711,0xf9f0dc)
      l.post(u,.29,.24,.111,2.566,2.671,0xfffbef)
    }
    prev=b
  }
  upright(prev,i?328.018:340.447)
  if(!i){
    face.bar(317.071,326.843,3.244,4.959,0xc7d6e5,.103,.141)
    const q=l.q,key='Student Centre · seasonal courtyard banner'
    k.art.illustration(key,1024,174,buildingNotice)(
      [q(317.106,.261,3.266),q(326.805,.261,3.266),q(326.805,.261,4.944),q(317.106,.261,4.944)])
    face.bar(320.743,321.367,2.174,3.182,0xed673d,.264,.261)
    const opt={bg:'#db5029',fg:'#fffee2'}
    face.sign(320.797,321.327,2.681,3.106,'快 乐','',opt,.548)
    face.sign(320.797,321.327,2.259,2.716,'食 间','',opt,.548)
    for(const [n,u] of [317.88,316.432,323.773,327.297,330.624,333.118,333.898,335.794,336.62,339.717].entries()){
      const x=u-.337,z=.153
      face.bar(x,x+.67,.963,2.286,0xe8e6dd,.034,.085)
      poster(l,q(x+.013,z,.997),q(x+.657,z,.997),q(x+.657,z,2.053),q(x+.013,z,2.053),n%6)
      face.sign(x+.012,x+.652,2.056,2.269,['午餐','本周菜单','悠然居','校园讲座','校园活动','餐厅公告','音乐会','消防提示','失物招领','运动会'][n],
        '',{bg:['#436d96','#ca9145','#944435','#388874'][n%4]},.189)
    }
    const label=edge(f,[315.668,hallZ+.144],[318.342,hallZ+.144])
    label.sign(.023,2.628,2.714,3.126,'悠然居　·　学一','',{bg:'#89653e',fg:'#faf3d7'},.074)
    // Menu placards beside the stairs, and the stack of folding barriers.
    const row=edge(f,[318.524,-45.934],[318.524,-50.89])
    for(const [j,t] of ['午餐','烧腊饭','茶饮','鲜榨果汁','汤粉面'].entries())board(row,.483+j*.889,.103,t,j)
    for(let j=0;j<7;j++){
      const x=320.679+j*.101
      l.post(x,.588,.052,.462,.083,.938,ink)
      for(let a=0;a<4;a++)l.post(x,.812,.04,.065,.11+a*.232,.234+a*.232,metal)
    }
    for(const x of [328.007,329.959,331.857,333.843,335.838,337.732,339.703]){
      table(f,x,-49.385,black,0x454041,pi/2,3)
    }
    for(const x of [327.214,335.86]){
      l.post(x,.109,.159,.204,2.624,2.739,milk)
      l.post(x-.068,.267,.304,.118,2.671,2.759,metal,metal,.25)
      l.post(x-.217,.246,.058,.118,2.678,2.754,ink,ink,.25)
    }
  }else{
    const sign=edge(f,[324.332,v+.16],[326.628,v+.16])
    sign.sign(.016,2.217,2.968,3.345,'尚荷轩　2F','',{bg:'#8d3d43',fg:'#fff6dd'},.038)
    board(face,324.563,.482,'二楼菜单',5)
    for(const x of [312.881,313.109,317.996]){
      l.post(x,.177,.211,.325,2.626,2.773,milk)
      l.post(x,.337,.181,.219,2.637,2.746,0xeae2d4,metal)
      l.post(x,.447,.131,.022,2.65,2.735,ink)
    }
  }
}

function pigeonholes(s,x,z,n,yaw=0){
  const f=room(s,x,z,yaw),{post}=f,wood=0x85533d
  post(0,0,.427*n,.062,.021,1.604,0x50332b)
  for(let i=0;i<=n;i++){
    const u=(i-n*.5)*.427
    post(u,.209,.034,.477,.058,1.627,wood)
    if(i===n)continue
    for(let j=0;j<4;j++){
      if((i+j*3)%4===0)post(u+.22,.223,.284,.328,.099+.38*j,.282+.38*j,(i+j)%2?0x857766:0x422e21)
      if((i+j)%5===0)post(u+.159,.314,.162,.116,.102+.38*j,.154+.38*j,milk)
    }
  }
  for(let j=0;j<=4;j++)post(0,.201,.432*n,.492,.075+.38*j,.103+.38*j,0xb77449)
}
function redParasol(s,x,z){
  const {post,q,k}=s
  post(x,z,2.824,.773,.731,.804,ink,0x3a3535)
  post(x,z,.068,.064,0,2.836,metal)
  for(const j of signs){
    post(x,z+j*.776,2.813,.338,.408,.492,0xb12d36,0xd83944)
    for(const m of signs){
      post(x+j*1.191,z+.344*m,.075,.071,0,.719,black)
      post(x+j*1.121,z+.79*m,.058,.084,0,.444,black)
    }
  }
  const panel=(i,r,h)=>q(x+Math.sin(i*pi*.2)*r,z+Math.cos(i*pi*.2)*r,h)
  for(let i=0;i<10;i++){
    const a=panel(i,1.581,2.288),b=panel(i+1,1.581,2.288)
    k.quad(a,b,panel(i+1,.047,2.844),panel(i,.047,2.844),i%2?0xbf2a3b:0xd73242)
    k.quad(a,b,panel(i+1,1.581,2.12),panel(i,1.581,2.12),0xab1c31)
    k.quad(panel(i,1.588,2.136),panel(i+1,1.588,2.136),panel(i+1,1.588,2.163),panel(i,1.588,2.163),0xffede9)
    if(i===4||i===9){
      const corner=(j,h)=>panel(j,1.59,h)
      k.art.sign([corner(i,2.169),corner(i+1,2.169),corner(i+1,2.283),corner(i,2.283)],
        '尚 荷 轩　　·　　SHANGHEXUAN','',{fg:'#fff8e8'})
    }
    beam(k,panel(i,.044,2.803),a,.021,.025,metal)
  }
}
// West of the stair in scene 104 the arcade runs past the back of
// the lifts to a shaded deck with more tables and a view of the hill.
function westLanding(f,panes){
  const {k,post,q}=f,H=levels[2]-levels[1]-.334
  const z=-54.158
  for(const [a,b] of [[298.507,309.977],[312.607,314.071]])perf(f,[b,z],[a,z],0,H)
  const head=edge(f,[312.696,z],[309.907,z])
  head.bar(0,head.w,2.969,H,0x882339,.216,-.094)
  head.panel(.01,head.w-.01,3,H,'perforated',.131)
  head.sign(.258,2.477,3.014,3.38,'电梯厅　LIFT','',{bg:'#742731'},.142)
  for(const x of [310.017,312.572])post(x,z,.094,.274,0,3.026,ink)
  k.threshold(q(311.291,z),f.angle,2.42)
  balustrade(f,[298.482,-54.056],[298.421,-61.112],0,0,1.21)
  for(const x of [300.421,302.829,305.276,307.764]){
    table(f,x,-55.558,0x423738,0x55382d)
    table(f,x,-57.863,0x423738,0x55382d)
  }
  for(const x of [299.11,304.522,308.971])pot(f,x,-60.282,1.393)
  pigeonholes(f,313.418,-54.300,3,pi)
  pigeonholes(f,308.278,-54.312,6,pi)
  pigeonholes(f,313.071,upperHall+.14,3)
  const stand=edge(f,[313.829,-60.376],[314.857,-60.376])
  stand.bar(.02,.981,.062,1.993,0x72685d,.07)
  stand.panel(.057,.947,.091,1.958,0xf7f4e5,.083)
  stand.sign(.075,.91,1.351,1.683,'今日菜单','',{fg:'#7d5752'},.107)
  table(f,314.176,-59.451,0x333133,0x393334,0,1)
  for(let j=0;j<5;j++)post(311.607,-54.257-1.026*j,4.437,.016,H+.074,H+.094,0xaaa5a3)
  k.passage('Shanghexuan · landing to the west terrace',q(316.218,-56.803),q(311.314,-56.783),q(309.494,-59.371),q(300.623,-59.371))
  k.passage('Shanghexuan · west entrance',q(311.313,-56.786),q(311.323,-59.552),q(311.323,-63.086))
  k.flush('Student Centre · outdoor tables behind lift bank')
}
function terrace(f,panes){
  const {post,k,q}=f
  for(const x of [320.817,324.093,327.369])redParasol(f,x,-53.388)
  // A solid parapet above the yellow walls and a short return beside
  // the top tread hide the lower part of the stair from the picnic seats.
  post(323.291,-51.829,9.998,.251,.011,1.098,0x494342,metal)
  post(323.316,-51.813,10.076,.287,1.092,1.152,frame)
  post(318.35,-52.283,.164,.948,.021,1.196,0x514541)
  post(328.419,-48.124,.226,7.232,.014,1.04,0x575452)
  westLanding(f,panes)
  pigeonholes(f,326.278,upperHall+.143,5)
  // The short side vestibule has vinyl strip curtains, distinct from
  // the outward-opening glazed bays opposite the red café tables.
  const [u,v]=curtain,h=levels[2]-levels[1]-.331
  for(const [a,b] of [[upperHall,v-.82],[v+.82,-44.851]])perf(f,[u,a],[u,b],.021,h)
  const e=edge(f,[u,v-1.086],[u,v+1.086])
  e.bar(.033,2.139,2.554,h,0x8f313c,.154,-.059)
  e.panel(.052,2.11,2.584,h,'perforated',.109)
  e.sign(.184,1.929,2.685,3.026,'尚荷轩','',{bg:'#77273a',fg:'#fffbeb'},.123)
  for(const t of [-1,1])post(u,v+t*.824,.181,.089,0,2.623,black)
  k.flush('Student Centre · upper terrace')
  for(let i=0;i<14;i++){
    const t=v-.803+i*.116,dx=.058*Math.cos(i)
    panes.push([q(u+dx,t,2.54),q(u-dx,t+.134,2.54),q(u-.048-dx,t+.137,.158),q(u-.043+dx,t,.158)])
    // Fine glints are part of the flexible sheet. There is no glass
    // collision plane between the two jambs.
    k.quad(q(u-.022,t,2.491),q(u-.025,t+.012,2.491),q(u-.061,t+.018,.176),q(u-.052,t,.176),0xc2c0be)
  }
  k.flush('Student Centre · vinyl seams',false).renderOnly=true
  k.threshold(q(u,v),f.angle+pi/2,1.531)
  pot(f,u-.431,v-1.302,.746)
  // Open passage to the inner dining room and the upper library bridge.
  const passage=edge(f,[331.231,upperHall],[343.557,upperHall])
  for(const [l,r] of [[0,3.619],[6.45,12.34]]){
    passage.bar(l,r,.005,h,gold,.247,-.165)
    passage.panel(l,r,.047,h,'yellowTile',.093)
  }
  passage.bar(3.483,6.535,2.836,h,gold,.257,-.164)
  for(const x of [333.624,339.416,342.12]){
    const end=room(f,x,-46.814)
    table(end,0,0,0x86313c,0x513c33)
  }
  k.passage('Shanghexuan · strip curtain',q(329.762,v),q(u,v),q(332.842,v),q(334.146,-57.386),
    q(336.571,-57.386),q(336.571,-62.882))
}
export function studentFront(s,panes){
  const {k}=s,a=storey(s,0),b=storey(s,1)
  k.art.area('Student Centre · dining galleries')
  // Brick screen with openings for the elevator gallery.
  for(const f of [a,b]){
    const r=f===a?0:1
    const h=levels[r+1]-levels[r]
    if(r)perf(f,[314.018,-40.901],[314.018,-54.081],-.316,h)
    else{
      const e=edge(f,[314.018,-48.741],[314.018,-40.901])
      for(const [l,t] of [[0,1.091],[2.365,e.w]])perf(f,[314.018,-48.741+l],[314.018,-48.741+t],.003,h)
      e.bar(1.057,2.428,2.374,h,ruby,.174,-.112)
      e.panel(1.064,2.403,2.405,h,'perforated',.082)
      e.bar(1.058,2.421,0,2.389,0x343734,.103,-.134)
      e.bar(1.128,2.332,.116,2.299,0x364945,.047,-.032)
    }
    front(f,r,panes)
  }
  perf(a,[314.018,-51.841],[314.018,-48.74],.005,5.409)
  perf(a,[314.131,-40.96],[314.131,-52.156],5.069,5.485)
  const help=edge(a,[314.156,-41.106],[314.156,-43.982])
  help.sign(.046,1.888,4.612,5.027,'二楼餐厅　尚荷轩  ↗','',{bg:'#f1e5d7',fg:'#844735'},.12)
  for(const f of [a,b]){
    const t=f===a?0:1
    const h=levels[t+1]-levels[t]-.398
    for(let j=0;j<4;j++)f.post(329.716+3.641*j,-50.171,.16,.824,h-.051,h,0xf5ecd7)
    for(let j=0;j<11;j++)f.post(329.107+j*1.292,-50.143,.015,3.117,h+.037,h+.069,0xa69f9a)
  }
  // First-floor queue boards and the large perforated wall are seen
  // across an open court. The intermediate slab begins at the facade.
  const bottom=edge(a,[314.024,-48.651],[314.024,-41.044])
  bottom.sign(.541,2.913,2.676,3.182,'尚荷轩   楼上用餐','',{bg:'#f4ebdb',fg:'#7b3642'},.152)
  for(let j=0;j<2;j++)board(bottom,4.325+j*1.012,.286,j?'健康饮食':'活动预告',j+2)
  const gapL=310.481,gapR=313.897
  const liftEdge=edge(a,[gapL,-39.91],[gapR,-40.82])
  liftEdge.bar(0,liftEdge.w,2.904,5.196,gold,.183,-.09)
  liftEdge.sign(.161,liftEdge.w-.161,2.958,3.415,'电梯厅　LIFT','',{bg:'#48514f'},.119)
  k.threshold(liftEdge.l.q(liftEdge.w/2,0),liftEdge.l.angle,3.133)
  k.flush('Student Centre · yellow bays, activity boards and switchback')
  const film=[]
  terrace(b,film)
  // Vinyl is soft, but the surrounding door frames, benches and all
  // other glazing are physical. Keep the film in a separate draw batch.
  return film
}
