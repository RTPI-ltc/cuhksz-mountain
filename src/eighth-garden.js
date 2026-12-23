// Eighth College outdoor common spaces. Locations in the covered entry
// follow VR 172. The furniture farther inside the grounds is interpretive.
import {room} from './community-rooms.js'
import {edge} from './envelope.js'
import {arc,pi,smooth,signs} from './site.js'
import {beam,column} from './spatial.js'
import {pebble} from './residences.js'
import {groundcover} from './border.js'
import {sapling} from './horticulture.js'

const gold=0xc5a363,green=0x2b4929,white=0xf7f5eb,iron=0x373338,red=0xae2633,
  ivory=0xe7dfce,bronze=0x855334,timber=0xac6841
function poster(c,w,h){
  c.fillStyle='#237eae';c.fillRect(0,0,w,h)
  for(let i=0;i<41;i++){
    c.fillStyle=['#4bcac4','#99d656','#f9d565','#32a3c2','#274e7a','#f3e2be','#e0766e'][i%7]
    const a=w*(.5+.631*Math.cos(i*2.513)),b=h*(.5+.53*Math.sin(i*3.47))
    c.beginPath();c.ellipse(a,b,w*.225,w*.444,.767*i,0,2*pi);c.fill()
  }
  c.fillStyle='#f0d05e'
  for(const [r,y] of [[.159,.27],[.289,.498]]){
    c.beginPath();c.arc(w*.5,y*h,r*w,0,2*pi);c.fill()
  }
  c.fillStyle='#fefdf9';c.textAlign='center'
  c.font='bold 37px sans-serif';c.fillText('第八书院',w*.5,h*.526)
  c.font='bold 19px sans-serif';c.fillText('EIGHTH COLLEGE',w*.5,h*.583)
  c.fillStyle='#fff6d7';c.fillRect(.247*w,.797*h,.501*w,.089*h)
}
function leafPosters(s){
  const wall=edge(s,[17.526,7.143],[25.491,7.143]),{l,w}=wall,{k}=l
  wall.bar(-.029,w+.018,-.261,4.227,green,.371,-.327)
  wall.panel(0,w,.008,4.136,'hedge',.072,0x548351)
  for(let j=0;j<153;j++){
    const x=.087+(2.4051*j)%7.74,h=.143+(1.531*j)%3.884,t=1.718*j
    const col=[0x3d5729,0x65823f,0x5e983e,0x487241,0x455731,0x264b1d,0x729342][j%7]
    for(let i=0;i<3;i++){
      const a=t+i*2.295,r=.131+.136*Math.cos(t*2.661)**2
      k.triangle(l.q(x,.036,h),l.q(x+.077*Math.sin(a),.131,h-.082*Math.cos(a)),
        l.q(x+Math.cos(a)*r,.087,h+Math.sin(a)*r),j%13===0?0x97362f:col)
    }
  }
  const paint=k.art.illustration('Eighth College · colours of the seasons',256,432,poster)
  for(const [i,[x,y,d,h]] of [[1.171,1.927,1.18,2.084],[3.297,2.064,.644,.907],[4.119,1.791,.664,.947]].entries()){
    wall.bar(x-d/2-.029,x+d/2+.029,y-h/2-.029,y+h/2+.029,i?gold:iron,.109,.112)
    if(i===0)paint([l.q(x-d/2,.225,y-h/2),l.q(x+d/2,.225,y-h/2),l.q(x+d/2,.225,y+h/2),l.q(x-d/2,.225,y+h/2)])
    else{
      wall.panel(x-d/2,x+d/2,y-h/2,y+h/2,0xf6eacf,.231)
      for(let j=1;j<13;j++){
        const a=j*.411+.77*i,t=Math.sin(a)*.207
        wall.panel(x+t-.083,x+t+.083,y+.397-.061*j,y+.464-.061*j,
          [0xb5c7b8,0xd58656,0x6c88a0,0xab5268,0x507678][(j+i*3)%5],.236+.0022*j)
      }
    }
  }
  function curl(x,y,r,start,end,width,c){
    const pt=a=>l.q(x+r*Math.cos(a),.168,y+r*Math.sin(a))
    for(let j=0;j<18;j++){
      const f=t=>start+(end-start)*t/18
      beam(k,pt(f(j)),pt(f(j+1)),width,width,c)
    }
  }
  curl(.742,2.022,1.437,.556,2.067,.033,gold)
  curl(.741,1.934,1.399,4.399,5.384,.027,gold)
  curl(4.156,2.837,2.159,4.201,5.407,.068,gold)
  wall.sign(3.155,4.989,3.127,3.682,'第 8 书 院','Eighth College',{fg:'#dfb675',font:'700'},.163)
  // The gourd-shaped noticeboard overlaps two discs. Give both parts a
  // brass rim and put nine miniature notices on the writing surface.
  for(const [x,y,r] of [[6.916,2.768,.573],[6.594,1.619,.899]]){
    for(const [R,c,z] of [[r+.063,gold,.174],[r,white,.187]]){
      const p=a=>l.q(x+R*Math.cos(a),z,y+R*Math.sin(a))
      for(let i=0;i<30;i++)k.triangle(l.q(x,z,y),p(i*pi/15),p((i+1)*pi/15),c)
    }
  }
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const x=6.548+.323*i,y=1.639+.371*j
    wall.panel(x-.122,x+.122,y-.156,y+.156,[0x7393a4,0xd89d73,0xb2b976][(i+2*j+3)%3],.219)
    wall.panel(x-.098,x+.101,y-.106,y-.061,white,.235)
  }
  pebble(l,7.236,.262,3.449,.155,.049,.112,red,.137)
  beam(k,l.q(7.356,.26,3.468),l.q(7.54,.26,3.783),.048,.043,red)
  k.flush('Eighth College · vertical garden and gourd noticeboard')
}

function gourd(s){
  const f=room(s,23.527,28.179,pi+.048),{k}=s
  f.fill(arc(0,0,2.251,1.573,0,2*pi,31),'lawn',.031,0xc5eeae)
  column(f,1.2,-.142,.649,.012,.126,0xcb935c,24)
  pebble(f,1.21,-.142,.597,.516,.521,.509,0xedaa65,.024,0,18)
  pebble(f,1.179,-.098,1.248,.299,.297,.317,0xffcf88,-.103,0,16)
  pebble(f,1.198,-.099,1.595,.138,.135,.094,red,-.085)
  beam(k,f.q(1.261,-.098,1.581),f.q(1.537,-.088,1.871),.053,.063,red)
  beam(k,f.q(1.537,-.088,1.867),f.q(1.541,-.036,1.642),.066,.072,red,.108,.091)
  f.post(1.2,.411,1.018,.226,.036,.172,0xe1ad74)
  f.sign([.736,.539],[1.659,.539],.057,.169,'EIGHTH COLLEGE','',{fg:'#b22f2e',font:'800'})
  // Continuous wavy seat, bigger at the two ends. Stitch adjacent rings
  // so the highlight runs along the white shell without overlapping balls.
  const P=smooth([[-1.973,-.126],[-1.683,-.426],[-.644,-.498],[.27,-.31],[.558,.067],
    [.416,.411],[-.296,.539],[-1.18,.702],[-1.904,.359]],4)
  const ring=(r,h)=>P.map(([x,z])=>f.q((x+.742)*r-.742,z*r,h+.043*Math.cos(x*3.6+z)))
  let a=ring(.862,.041)
  for(const [r,h] of [[.983,.155],[1.005,.293],[.951,.421],[.869,.509],[.682,.55],[.432,.543],[.026,.556]]){
    const b=ring(r,h)
    for(let i=0;i<b.length;i++)k.quad(a[i],a[(i+1)%b.length],b[(i+1)%b.length],b[i],white)
    a=b
  }
  for(let j=0;j<9;j++){
    const p=t=>f.q(-1.293-.104*Math.cos(t*1.331),-.117+.142*Math.sin(t*1.149),.371+t*1.933)
    beam(k,p(j/9),p((j+1)/9),.043,.041,white)
  }
  const leaf=(j,r,h)=>f.q(-1.382+r*Math.cos(j),r*Math.sin(j),h+.056*Math.cos(j*6))
  for(let j=0;j<36;j++){
    const a=pi*j/18,b=pi*(j+1)/18
    k.triangle(f.q(-1.387,0,2.225),leaf(a,.428,2.288),leaf(b,.428,2.288),white)
    k.quad(leaf(a,.428,2.288),leaf(b,.428,2.288),leaf(b,.711,2.518),leaf(a,.711,2.518),white)
    k.quad(leaf(a,.711,2.518),leaf(b,.711,2.518),leaf(b,.7,2.582),leaf(a,.7,2.582),white)
  }
}
function mail(s,x,z){
  const f=room(s,x,z,-pi/2)
  f.post(0,0,1.371,1.316,-.03,.123,0xa1242a)
  f.post(0,0,1.413,1.343,2.201,2.46,red)
  for(let i=0;i<12;i++){
    const u=t=>(t-6)*pi/12
    const top=(j,a)=>f.q(.71*Math.sin(u(j)),a,2.429+.296*Math.cos(u(j)))
    f.k.quad(top(i,-.679),top(i+1,-.679),top(i+1,.679),top(i,.679),red)
    for(const j of signs)f.k.triangle(f.q(0,j*.679,2.423),top(i,j*.679),top(i+1,j*.679),0xb5242d)
  }
  for(let j=0;j<4;j++){
    const face=room(f,0,0,j*pi/2),l=edge(face,[-.611,.608],[.611,.608])
    l.panel(0,l.w,.13,2.27,0x563b3e,.011)
    for(let i=0;i<=4;i++)l.bar(i*.307-.026,i*.307+.026,.086,2.265,red,.079,.029)
    for(let i=0;i<=7;i++){
      const y=.156+i*.297
      l.bar(-.054,1.273,y,y+.031,red,.072,.022)
    }
    l.bar(-.121,.034,.066,2.272,red,.217,-.087)
    l.bar(1.201,1.301,.069,2.273,red,.202,-.083)
    l.panel(.16,1.075,2.246,2.405,ivory,.08)
  }
  f.sign([-.416,.702],[.414,.702],2.257,2.404,'TELEPHONE','',{fg:'#89292c'})
  column(f,1.121,.043,.224,.012,1.081,red,14)
  column(f,1.121,.043,.254,1.08,1.154,red,14,.198)
  f.panel([.965,.237],[1.271,.237],.794,.836,ink)
  f.panel([1.018,.273],[1.218,.273],.381,.707,ivory)
}
const ink=0x2a2729
function treeTable(s,x,z){
  const f=room(s,x,z)
  column(f,0,0,.471,.003,.428,0x615449,16)
  sapling(f,0,0,1.027,.233,1.377)
  for(let j=0;j<38;j++){
    const a=j*2*pi/38
    for(const [r,R,y] of [[.387,.992,.926],[1.093,1.502,.497]]){
      if(r>1&&j%9<2)continue
      const p=(t,d)=>[Math.cos(t)*d,Math.sin(t)*d]
      const b=a+2*pi/38-.004
      f.base([p(a,r),p(b,r),p(b,R),p(a,R)],y-.061,y,0x8f6947,j%4?0xc78a58:timber)
    }
    if(j%9===4){
      for(const [r,y] of [[1.317,.473],[.828,.89]])column(f,Math.cos(a)*r,Math.sin(a)*r,.043,.01,y,white,7)
      f.kerb([1.274*Math.cos(a),1.274*Math.sin(a)],[.839*Math.cos(a),.839*Math.sin(a)],.052,.089,.153,white)
    }
  }
}
function swing(s,x,z,a){
  const f=room(s,x,z,a,.097),{k}=f
  const wood=0x854525
  f.patch(0,0,3.36,2.66,'lawn',.027)
  for(const j of signs){
    const x=j*1.206
    for(const t of signs){
      beam(k,f.q(x,t*.912,.031),f.q(x,t*.072,2.235),.131,.141,wood)
      beam(k,f.q(x,t*.481,1.169),f.q(x,0,1.732),.075,.096,wood)
      beam(k,f.q(x*.774,t*.267,.596),f.q(x*.774,0,2.068),.024,.031,iron)
      f.post(j*.893,.205*t,.064,.092,.494,.784,bronze)
    }
    f.post(j*.904,.027,.086,.67,.773,.865,timber)
    f.post(x,0,.169,1.326,.702,.806,bronze)
    f.post(0,j*.314,1.996,.092,.436,.549,wood)
  }
  f.post(0,0,2.734,.171,2.157,2.286,bronze)
  for(let i=0;i<6;i++)f.post(0,-.263+.105*i,2.017,.089,.541,.609,timber)
  for(const j of signs)f.post(0,.27,2.014,.131,.942+.181*j,1.006+.181*j,wood)
  for(let j=0;j<8;j++){
    const x=-.94+j*.232
    for(const t of signs)beam(k,f.q(x,.271,.939+.165*t),f.q(x+.241,.276,.939-.165*t),.061,.063,bronze)
  }
  for(const j of signs)for(let i=0;i<4;i++)
    f.post(0,j*(i+.5)*.248,2.877,.273,2.487-.082*i,2.55-.082*i,timber,bronze)
}

function lockers(s){
  const f=room(s,33.362,8.41,pi/2)
  f.post(-.226,-.066,10.074,.236,-.315,4.107,ivory)
  for(const x of [-4.056,2.795]){
    f.post(x,.378,1.213,.287,.027,2.326,bronze)
    f.post(x,.538,.19,.091,.621,1.473,metal)
    f.panel([x-.026,.599],[x+.23,.599],1.265,2.032,white)
  }
  const green=0x8caa38
  for(const [i,x] of [-3.193,-2.577,-1.961,-1.345,-.729,-.113,.503,1.119,1.735,3.776,4.392].entries()){
    f.post(x,.345,.615,.634,.024,2.189,iron)
    if(i===4){
      f.post(x,.695,.598,.07,.254,1.997,green)
      f.panel([x-.238,.742],[x+.229,.742],1.241,1.558,ink)
      f.panel([x-.237,.743],[x+.22,.743],.919,1.184,ivory)
      continue
    }
    const n=i%3===0?7:9
    for(let j=0;j<n;j++){
      const y=.144+2*j/n
      f.post(x,.692,.604,.063,y,y+2/n-.013,i%2?0x94b243:green)
      f.panel([x-.279,.731],[x-.207,.731],y+.056,y+.091,white)
    }
  }
}
const metal=0xbdbab1
function landing(s){
  for(const z of [6.093,15.612]){
    for(const x of [14.087,25.871,31.094]){
      const v=z>10&&x>27?13.229:z
      s.post(x,v,.677,.722,-.641,4.221,ivory)
      s.post(x,v,.749,.789,-.122,.187,0xb7afa5)
      const {k}=s
      for(const j of signs)beam(k,s.q(x,v,2.278),s.q(x+j*1.28,v,4.171),.292,.363,white,.431,.492)
    }
  }
  s.post(14.096,14.763,1.871,.614,.746,.795,0x428266,0x649879)
  for(const j of signs)for(const t of signs)s.post(14.103+.839*j,14.76+t*.226,.044,.043,.026,.775,iron)
  s.post(14.071,14.945,.494,.058,.793,1.181,0x256647)
  s.sign([14.278,14.896],[13.846,14.896],.831,1.128,'回 收','RECYCLE',{fg:'#ffffff'})
  for(const t of [-.222,-.112,.013])s.patch(18.263,15.92+t,7.324,.088,t<-.2?iron:0xe3b357,.023)
  s.patch(18.263,16.094,7.326,.142,iron,.027)
  for(const p of [[24.288,8.721,1.041,2.473],[24.293,13.876,1.051,4.567],
    [30.833,10.08,1.411,5.441],[21.172,23.096,1.835,5.053],[20.431,28.291,1.669,6.31]]){
    const [x,z,w,d]=p
    s.base(arc(x,z,w/2,d/2,0,pi*2,16),-.072,.17,green)
    groundcover(s,x,z,w*.672,d*.863,.589,Math.ceil(d*5.431),.107)
    if(z>18)sapling(s,x,z,z>24?.868:1.039,.139,z*.13)
  }
  for(let i=0;i<3;i++)s.patch(24.334,10.367+i*.462,1.421,.349,'ash',.026)
  for(let i=0;i<5;i++){
    const f=room(s,26.132+i*1.214,11.862,pi/2)
    const e=edge(f,[-.501,0],[.501,0])
    const c=['#71934d','#d6a74c','#507b52','#75964a','#aa6a3d'][i]
    e.bar(.024,.963,2.698,4.154,0x9a936a,.044,-.019)
    e.sign(.03,.951,2.781,4.145,['立春','雨水','惊蛰','春分','清明'][i],'',{bg:c,fg:'#fff4de',vertical:true,serif:true},.059)
  }
}
export function courtyard(s,soffit){
  const {k}=s
  s.fill([[-1.71,7.236],[32.194,6.401],[34.861,7.661],[34.231,38.171],[24.938,39.131],
    [15.314,34.277],[14.339,23.116],[9.126,18.267],[2.641,17.216]],'courtyardTile',-.018)
  s.patch(24.25,13.337,19.061,11.697,'courtyardTile',-.004)
  s.patch(21.928,17.186,19.317,.28,'ash',.013)
  s.path([[17.583,19.346],[27.231,19.346],[30.291,22.729],[30.132,37.381]],
    .103,0xcbae5d,.022)
  s.path([[21.916,19.391],[24.816,22.349],[25.501,30.061],[30.142,34.289]],.093,0xcba658,.025)
  soffit(s,22.977,11.502,20.329,10.631,4.084)
  soffit(s,7.932,11.594,9.426,8.993,3.698)
  s.post(23.053,11.488,20.649,10.882,4.413,4.854,bronze,ivory)
  const front=edge(s,[12.764,16.954],[33.341,16.954])
  front.bar(.013,20.424,4.336,5.417,white,.096,-.153)
  front.panel(.091,20.272,4.413,5.36,'screen',.037,0xd5745d)
  s.post(28.216,6.22,10.757,.271,-.216,4.146,ivory)
  leafPosters(s)
  landing(s)
  gourd(s)
  lockers(s)
  mail(s,20.912,33.236)
  treeTable(s,22.248,36.149)
  swing(s,-15.893,12.218,.079)
  s.k.passage('Eighth College · A to Yuren',s.q(14.915,11.731,.014),s.q(19.693,11.762,-.003),
    s.q(23.054,10.678,.012),s.q(26.342,10.728,.016),s.q(28.632,14.854,.018),s.q(30.398,14.951,-.023))
  s.k.passage('Eighth College · court to the gourd',s.q(18.162,11.748,.018),
    s.q(18.266,16.554,.017),s.q(21.781,18.639,-.003),s.q(23.756,22.678,.014),
    s.q(26.439,26.553,.018),s.q(26.241,32.295,.011),s.q(25.38,37.413,-.013))
  k.flush('Eighth College · gourd bench, lockers and timber soffit')
}
