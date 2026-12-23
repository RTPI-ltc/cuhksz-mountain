// Lai En, Diligentia C. The angled return is visible in aerial 182.
// The shaded apron, two glazed entrances and bar use the sightlines in
// VR 264 and the college photographs. The precise door offsets are inferred.
import {arc,pi,rectCorners,signs,site} from './site.js'
import {edge,frame,milk,metal,shell,parapet} from './envelope.js'
import {partition,room,picture} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {aircon} from './food-hall.js'
import {chair,dinerSeat} from './hall-furniture.js'
import {terminal} from './dining-fittings.js'
import {flowers} from './horticulture.js'
import {groundcover,flax} from './border.js'

const oak=0x984d32,rib=0x753a24,pale=0xf3f0e2,blond=0xe1be86,fern=0x3e6034
const W=17.28,D=16.49,H=2.948,door=12.48

function annex(s,f,panes){
  const {k,post,patch,q}=f
  // Complete the open ground floor of the college at the join. The
  // glazing on the long axis looks across the grove to the red boundary.
  s.post(-46.891,-39.339,7.801,15.088,-.441,3.197,pale)
  s.post(-54.207,-33.21,7.692,2.616,-.386,3.171,pale)
  const returnWall=edge(s,[-42.991,-31.917],[-42.991,-46.813])
  returnWall.curtain(.368,2.897,1,1.43,{trim:milk,light:2,d:.101})
  const side=edge(s,[-43.051,-46.918],[-50.668,-46.918])
  side.curtain(.721,2.84,1,1.518,{trim:milk,d:.112})
  const deck=rectCorners(W/2,-D/2,W,D)
  shell(f,deck,H,11.982,0xeae7da,'sand',0xffffff,true)
  parapet(f,deck,11.986,0xe6e4d8,.183,.723)
  k.region?.(f,deck,[],0)
  const front=edge(f,[0,0],[W,0]),back=edge(f,[W,-D],[0,-D])
  post(W/2,-D/2,W,D,-1.068,-.034,0xa5a299)
  patch(W/2,-D/2,W,D,'polished',0,0xfefcf8)
  for(const [a,b] of [[1.316,5.378],[6.375,8.955],[11.446,13.629]]){
    front.reveal(a,b,4.471,6.431,.134,0x617181,milk,2,.097)
    front.panel(a,b,4.492,6.381,'louver',.256,0x716e6c)
  }
  front.panel(.03,W-.04,8.693,9.762,'louver',.117,0x5f6460)
  for(const [i,x] of [3.072,8.61,14.107].entries()){
    back.bar(x-2.131,x+2.126,3.571,6.271,pale,.516,.012,pale,true)
    back.pane(x-1.93,x+1.948,3.829,6.117,0xc1c7ba,.551,3)
    for(const m of signs)back.panel(x+m*1.351-.444,x+m*1.351+.444,3.821,6.138,'louver',.602,0x858582)
    back.panel(x-2.068,x+2.094,7.432,10.324,i===0?'grill':'louver',.091,0x9c9a8e)
  }
  const court=edge(f,[0,-D],[0,0])
  for(const x of [2.237,7.338,12.637])court.reveal(x-1.476,x+1.476,4.436,6.394,.23,0xbacabf,milk,3,.065)
  court.panel(.04,D-.04,8.617,9.687,'louver',.048,0x9b9b90)
  post(9.751,-6.21,3.377,3.652,11.978,14.367,pale,0xc6c1ba)
  for(let i=0;i<3;i++){
    post(14.243,-3.11-i*2.258,1.73,1.182,11.982,12.935,metal,milk)
    column(f,14.251,-3.121-i*2.258,.433,12.92,12.98,frame)
  }
  // The short side faces the service lane from the lockers. A second,
  // full-height glass door opens beside the stools and patio umbrellas.
  const face=partition(f,panes,[.029,0],[W-.033,0],H,[[door-.029,2.494,'']],false,2.29,milk)
  partition(f,panes,[0,-D],[0,-.073],H,[],false,2.386,milk)
  partition(f,panes,[W,-D],[.048,-D],H,[[W-6.489,2.468,'']],false,2.409,milk)
  post(W-.095,-D/2,.192,D,-.17,H,pale)
  for(const x of [.193,4.913,9.418,14.411,W-.151]){
    for(const z of [-.207,-D+.198])post(x,z,.429,.459,0,H,oak)
  }
  post(.189,-7.386,.437,.546,0,H,oak)
  post(.19,-13.441,.427,.692,0,H,oak)
  post(3.541,-.118,6.996,.205,0,.33,milk)
  post(2.606,-D+.121,5.148,.205,0,.33,milk)
  face.bar(9.906,15.075,2.967,3.117,metal,1.832,-.063,milk,true)
  face.bar(9.931,15.062,2.361,2.939,oak,.203,-.01)
  face.sign(10.053,14.916,2.412,2.893,'太清凉茶　糖水铺','',{fg:'#fff5e2',bg:'#8e442d',serif:true},.208)
  face.sign(4.989,9.055,1.339,1.958,'來 恩　 ·　 學 勤 書 院','',{fg:'#fff9e8'},.11)
  for(const u of [4.917,9.666,14.648])post(u,-D+.156,.016,.265,.032,H,0xa25b48)
  const rear=edge(f,[W,-D],[0,-D])
  rear.bar(8.913,12.748,2.922,3.038,metal,1.201,.006,pale,true)
  rear.sign(9.441,12.112,2.529,2.866,'来恩　·　太清凉茶','',{bg:'#974d39',fg:'#fff8e3'},.109)
  k.threshold(q(door,.011),f.angle,2.488)
  k.threshold(q(6.489,-D-.017),f.angle+pi,2.461)
}

function parasol(s,x,z,r){
  const {k,q}=s
  column(s,x,z,.052,0,2.778,0x4d413b,8)
  const p=(i,t,h)=>q(x+t*r*Math.sin(i*pi/5),z+t*r*Math.cos(i*pi/5),h)
  for(let j=0;j<10;j++){
    k.quad(p(j,1,2.176),p(j+1,1,2.176),p(j+1,.056,2.685),p(j,.056,2.685),j%2?0xffeac9:0xefe3c8)
    beam(k,q(x,z,2.311),p(j,.751,2.266),.017,.025,0x665447)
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
    chair(s,u,v,yaw,c,true)
    dinerSeat(s,u,v,yaw,'tea',.445,.761)
    // Curved cane rails, with daylight between the seat and the back.
    const f=room(s,u,v,yaw)
    for(const m of signs){
      beam(s.k,f.q(m*.226,.207,.411),f.q(m*.259,.201,.813),.036,.04,c)
      beam(s.k,f.q(m*.259,.228,.715),f.q(m*.265,-.188,.629),.041,.045,c)
      beam(s.k,f.q(m*.265,-.187,.629),f.q(m*.183,-.149,.388),.031,.033,c)
    }
    for(let i=-2;i<=2;i++)f.post(i*.068,.286,.023,.021,.57,.798,0xb78f61)
  }
}
function apron(s,f){
  const {k}=s
  const g=site(k,[...s.p(0,0),s.angle])
  // White separators in the aerial run across both the ochre and
  // charcoal courses. The front path continues from the C passage.
  g.patch(-61.488,-54.121,32.398,58.056,'guideBrick',.151)
  g.patch(-62.387,-30.223,23.977,11.07,'redPavers',.165)
  const apron=room(s,0,0,0,.144)
  apron.post(-60.116,-53.711,28.441,47.082,-.536,-.064,0x85847d)
  apron.patch(-60.116,-53.711,28.432,47.076,'guideBrick',.008)
  for(let i=-2;i<=8;i++){
    const z=-38.69-5.111*i
    const line=(offset,w,c,h)=>g.stripe([-77.42,z-3.122+offset],[-64.318,z+3.227+offset],w,c,h)
    if(i%2)line(.101,4.429,'amberBrick',.185)
    line(-2.212,.374,'granite',.21)
  }
  const a=f.p(door,2.022)
  const [x,z]=s.uv(a)
  for(const [i,[u,v,r]] of [[-70.774,-59.1,3.02],[-64.067,-63.064,3.454],[-56.24,-62.792,3.271],
    [-48.645,-62.901,3.385],[-69.412,-72.367,3.189],[-58.863,-72.991,3.541],[-49.071,-72.282,3.484]].entries()){
    const b=apron
    b.post(u,v,4.123,3.327,-.194,.437,0x514f4b,0x837f72)
    b.patch(u,v,3.653,2.917,'hedge',.449)
    b.tree(u,v,r,.341+i*.067,5,.431)
    groundcover(b,u+.976,v,1.398,2.442,.695,17,.463)
    groundcover(b,u-.961,v,1.33,2.231,.578,12,.452)
    b.bench(u,v+2.097,0,false)
  }
  apron.post(-60.147,-84.422,31.883,.31,-.153,1.766,0xa65d43,0xd2b179)
  k.region?.(f,rectCorners(12.891,-D-1.965,8.823,3.901),[],0)
  for(let i=0;i<3;i++){
    const u=10.119+2.762*i,v=-D-1.882
    cafeTable(f,u,v,true,pi/2)
    parasol(f,u,v,1.252)
    f.post(u,v-1.461,2.601,.457,0,.562,0xe7e2d6,0xc9bba9)
    groundcover(f,u,v-1.471,2.472,.485,.481,16,.56)
    flowers(f,u,v-1.471,2.294,.427,1.194,9)
  }
  const fore=edge(f,[.063,0],[9.266,0])
  for(let i=0;i<3;i++){
    const a=1.39+2.619*i
    fore.l.post(a,1.019,2.182,.639,-.167,.491,0xefe4cf)
    groundcover(f,a+.066,1.004,2.229,.607,.657,15,.481)
    flax(f,a+.061,1.034,.611,.43,0x865130)
  }
  const toward=s.q(-61.587,-28.874,.171)
  const approach=[toward,s.q(x,z,.17),f.q(door,0),f.q(door,-1.779)]
  k.passage('Lai En · C passage to tea shop',s.q(-35.71,-29.08,.021),s.q(-44.972,-28.963,.06),...approach)
  const lane=[g.q(-58.861,17,.1),g.q(-58.988,9.044,.107),g.q(-59.266,.72,.138),
    ...[-8.96,-15.331,-23.967].map(v=>g.q(-62.114,v,.14))]
  k.passage('Lai En · parcel court to C entrance',...lane,...approach)
  return [...lane,...approach]
}

export function teaRoom(s){
  const {k}=s,panes=[]
  k.art.area('Lai En',0.81)
  const f=room(s,-73.12,-41.869,.459,.153)
  annex(s,f,panes)
  const route=apron(s,f)
  const inside=teaInterior(f)
  k.pickups.set('太清凉茶糖水铺',{face:f.q(13.169,-11.241,1.556),stages:[{code:'1F',points:[...route,...inside.slice(1)],
    signs:[[2,'从快递柜一侧进学勤 C 栋'],[7,'沿来恩通道走到太清'],[10,'从玻璃门进入糖水铺'],[12,'沿座位间过道到吧台']],
    back:[[2,'穿过快递柜旁的通道'],[7,'沿通道回书院站方向'],[12,'从来恩一侧的玻璃门出去']]}]})
  k.flush('Diligentia C · Lai En tea shop and rear terrace')
  entranceGlass(k,panes,'Diligentia C · glazing and two open entrances')
}

function stainedGlass(c,w,h){
  // Original faceted colour study, made for this model.
  const X=23,Y=11
  const vertex=(x,y)=>[(x+.318*Math.sin(13.8*x+7.83*y))*w/X,(y+.346*Math.sin(3.38*y-12.154*x))*h/Y]
  for(let i=-1;i<=X;i++)for(let j=-1;j<=Y;j++){
    const angle=16*i-12*j+16*Math.sin(i/6+j/3)
    const L=47+21*Math.cos(2.53*i-3.61*j)
    const p=[vertex(i,j),vertex(i+1,j),vertex(i+1,j+1),vertex(i,j+1)]
    for(const [m,ids] of [[0,[0,1,2]],[1,[0,2,3]]]){
      c.beginPath()
      for(const id of ids)c.lineTo(...p[id])
      c.closePath()
      c.fillStyle='hsl('+angle+' 69% '+(L+m*8)+'%)'
      c.fill();c.strokeStyle='#1f272884';c.lineWidth=1.7;c.stroke()
      c.strokeStyle='#fefde555';c.lineWidth=.74;c.stroke()
    }
  }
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
function bar(f){
  const {post}=f
  // Terracotta blocks laid vertically. The serving side turns the
  // corner towards the round tables. Pale worktops are continuous.
  const main=edge(f,[14.428,-11.51],[8.648,-11.51])
  const side=edge(f,[8.648,-11.51],[8.648,-6.133])
  const back=edge(f,[8.648,-6.132],[14.428,-6.132])
  post(11.579,-7.01,5.746,1.491,0,H,0xb07653)
  post(14.01,-8.73,.852,5.443,.001,H,oak)
  for(const e of [main,side,back]){
    e.bar(.018,e.w-.009,.013,.933,oak,.559,-.556)
    for(let i=.054;i<e.w;i+=.117)e.panel(i-.004,i+.004,.063,.887,rib,.011)
    for(const y of [.238,.486,.723])e.panel(.029,e.w-.022,y,y+.009,rib,.015)
    e.bar(-.054,e.w+.046,.918,.995,pale,.726,-.644,0xfffbe9,true)
    e.bar(.019,e.w-.017,.003,.064,rib,.021,.006)
  }
  main.bar(4.278,5.737,.176,.816,rib,.094,.017)
  for(const y of [.181,.481])for(let i=0;i<4;i++){
    const u=4.393+i*.329
    main.bar(u,u+.244,y,y+.263,0x3d3025,.078,.104)
    main.panel(u+.028,u+.217,y+.056,y+.234,0xe0d7c1,.193)
  }
  const shops=edge(f,[13.998,-7.837],[8.805,-7.837])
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
  post(11.458,-8.355,4.228,.813,.016,1.012,oak,pale)
  terminal(main.l,3.848,-.167,1.017)
  terminal(main.l,.753,-.155,1.002)
  for(const [j,txt] of ['取餐处  PICK UP','点单  ORDER'].entries()){
    const x=1.259+j*2.902
    for(const m of signs)main.l.post(x+m*.502,-.241,.017,.017,2.446,H,metal)
    main.bar(x-.87,x+.87,2.123,2.458,pale,.307,-.32,pale,true)
    main.sign(x-.811,x+.818,2.145,2.419,txt,'',{fg:'#a74728',bg:'#fffcec'},.031)
    main.l.diffuser(x,-.202,2.102,1.541,.194,3.222,2.012,.593)
  }
  const m=main.l
  for(let i=0;i<5;i++){
    const x=1.433+i*.261
    column(m,x,-.305,.077,1.001,1.215,i%2?0xb3763e:0xdfc69b,9,.09)
    column(m,x,-.305,.094,1.212,1.244,pale,9)
    m.post(x,-.305,.012,.013,1.237,1.334,0x704c2a)
  }
  // Illuminated order panel and vertical exhibition print on the return.
  back.panel(.047,5.688,1.022,2.826,'timber',.062)
  back.sign(.306,3.986,1.899,2.688,'太清凉茶','TAI TSING',{fg:'#fff8ed',bg:'#723925',serif:true},.081)
  back.sign(.163,4.039,1.315,1.734,'龟苓膏　·　双皮奶　·　姜撞奶','',{fg:'#8f3c2e',bg:'#f7e4d2'},.081)
  picture(back,4.913,1.887,1.089,1.652,'Lai En · hills and blossoms',birch,.101)
  post(8.903,-6.61,.504,1.043,.991,H,oak)
  side.panel(3.489,5.201,1.389,2.293,'timber',.106)
  picture(side,4.361,1.827,1.477,.716,'Lai En · hills and blossoms',birch,.16)
}

function teaInterior(f){
  const {k,post,q}=f
  bar(f)
  // Exhibition shelves on the wall opposite the picture windows.
  post(4.116,-.438,7.979,.737,.021,H,oak)
  const shelves=edge(f,[8.041,-.837],[.334,-.837])
  for(let j=0;j<4;j++){
    const h=.543+.511*j
    shelves.bar(.02,7.69,h,h+.061,0x9d6747,.36)
    shelves.l.diffuser(3.905,.149,h-.022,7.5,.075,2.811,.751,.292)
    for(let i=0;i<13;i++){
      const x=.394+i*.573
      if(j%2||i%3===1){
        shelves.l.post(x,.152,.319,.106,h+.081,h+.433,0x784224)
        shelves.panel(x-.132,x+.132,h+.125,h+.404,i%3?0xf8efdb:0xeba060,.218)
      }else{
        column(shelves.l,x,.168,.097,h+.068,h+.272,pale,9,.131)
        column(shelves.l,x,.168,.114,h+.272,h+.362,pale,9,.046)
      }
    }
  }
  // The glazed colour mosaic spans the wall beside the serving block.
  const inner=edge(f,[W-.257,-D],[W-.257,0])
  picture(inner,13.068,1.726,5.827,2.184,'Lai En · coloured glass',stainedGlass,.083)
  for(const x of [2.023,4.927])for(const z of [-3.434,-6.113,-8.889,-11.671,-14.255]){
    if(x>4&&z< -14)continue
    cafeTable(f,x,z,false,.284*Math.sin(x+z)+.19)
  }
  for(const x of [9.129,15.28])cafeTable(f,x,-3.411,false,.21)
  // The light stone sill becomes a long bar, interrupted by the door.
  for(const [a,b] of [[.227,4.965],[8.224,16.942]]){
    const w=b-a
    post((a+b)/2,-D+.359,w,.639,.952,1.039,pale)
    for(let u=a+.427,j=0;u<b-.297;u+=.776,j++){
      const z=-D+1.107,c=j%4?0x956039:0x273b53
      post(u,z,.437,.427,.693,.756,c)
      for(const m of signs)for(const i of signs){
        post(u+.178*m,z+.179*i,.032,.032,.006,.723,c)
        if(i===1)post(u+.178*m,z+.179*i,.032,.032,.723,1.094,c)
      }
      post(u,z+.201,.43,.057,.998,1.128,c)
      post(u,z-.169,.361,.026,.251,.284,metal)
    }
  }
  // Exposed services, low cylinders on the suspended rails and cassettes.
  for(const x of [1.739,6.192,10.307,14.832]){
    post(x,-D/2,.067,D-.2,2.681,2.739,pale)
    for(let j=0;j<8;j++){
      const z=-.873-j*2.043
      post(x,z,.019,.019,2.721,H,metal)
      column(f,x,z,.063,2.494,2.678,pale,9)
      f.diffuser(x,z,2.478,.086,.091,3.895,2.418,.915)
    }
  }
  for(const z of [-4.075,-8.517,-12.992]){
    post(W/2,z,W-.021,.118,2.791,H,pale,pale,0,true)
    post(W/2,z+.246,W-.035,.069,2.832,2.916,0xe3dfd4)
    for(const x of [3.876,12.403])aircon(f,x,z-.936,2.877)
    for(const x of [4.996,8.01,13.662])post(x,z+.216,.049,.142,2.814,H,metal)
  }
  const a=edge(f,[7.79,-D+.441],[8.873,-D+.441])
  a.bar(.063,1.013,.024,H,oak,.094,-.016)
  picture(a,.546,1.592,.734,1.792,'Lai En · hills and blossoms',birch,.133)
  const inside=[q(door,-1.779),q(door,-4.921),q(6.936,-4.921),q(6.936,-12.868),q(13.172,-12.868)]
  k.passage('Lai En · entrance to serving bar',...inside)
  k.passage('Lai En · serving bar to shaded terrace',q(6.936,-12.868),q(6.489,-14.47),q(6.489,-18.559))
  return inside
}
