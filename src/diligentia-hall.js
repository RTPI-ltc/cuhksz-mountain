// Diligentia B, right side of the courtyard passage. The two businesses
// occupy one lower-ground hall. Camera relationships are from VR 277.
// The lift offset, shaft depth and the planting well are reconstructed.
import {signs,pi,rectCorners} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {pierced} from './slab.js'
import {room,partition} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {passengerLift} from './lift.js'
import {beam,column} from './spatial.js'
import {slatCeiling,terminal,tapes} from './dining-fittings.js'
import {mealTable,roundDining,leafyDivider} from './hall-furniture.js'
import {lightbox,foodPoster} from './dining-art.js'
import {groundcover} from './border.js'

const u=18.9,v=-68.67
const shaft=[u-1.504,u+1.504,v-2.678,v+.217]
const pale=0xf2eee3,brick=0x674737,black=0x29292a,mustard=0xf1b52b
const oak=0xa87b53,pine=0x31533d

function entrance(s,panes){
  const {k,post,patch}=s
  // Cap the excavation beyond the two basement walls, leaving the
  // planted light court open along the rear windows.
  pierced(s,11.724,-67.354,55.047,25.143,-.534,-.026,0xc9c6bf,0xbab8ae,[shaft])
  post(35.642,-59.36,12.641,30.45,-.523,-.044,0xa9a6a3)
  for(const x of [-16.027,36.202])post(x,-74.864,8.371,23.461,-.812,-.029,0xa4a79d)
  post(11.449,-92.78,52.27,12.9,-.7,-.035,0x698948)
  patch(11.449,-92.78,52.263,12.893,'lawn',.019)
  post(12.358,-86.334,45.122,.259,-3.942,.252,0x87827a)
  for(const x of [-10.11,34.88])post(x,-83.216,.166,6.487,-4.347,.191,0x888179)
  post(12.311,-83.034,44.98,6.207,-5.13,-4.077,0x797b73)
  patch(12.311,-83.033,44.959,6.202,'granite',-4.05)
  s.rail([-10.21,-86.418],[34.84,-86.418],.198,1.048,metal)
  s.rail([3.059,-79.691],[13.939,-79.691],.018,1.193,metal)
  const terrace=room(s,0,0,0,-4.05)
  for(const [j,x] of [-4.812,.733,5.412,10.127,15.077,20.263,25.914,31.01].entries()){
    terrace.post(x,-84.524,4.817,2.78,-.061,.312,0x87847f)
    terrace.patch(x,-84.524,4.524,2.653,'hedge',.352)
    terrace.tree(x+.132,-84.451,2.474+j%3*.4,.41,5,.302)
    groundcover(terrace,x-1.42,-83.674,1.5,.891,.594,6,.299)
  }
  // Independent upper landing, through the doors on the right of B.
  pierced(s,18.821,-68.842,9.41,6.605,-.081,.122,0xb7b1a4,pale,[shaft])
  for(const [x,X,z,Z] of [[14.16,shaft[0],-72.087,-65.54],[shaft[1],23.5,-72.087,-65.54],
    [shaft[0],shaft[1],shaft[3],-65.54]])patch((x+X)/2,(z+Z)/2,X-x,Z-z,'porcelain',.138)
  patch(18.84,-61.776,9.78,7.493,'buff',.14)
  patch(15.026,-62.051,7.968,6.917,'buff',.141)
  for(const j of [-58.611,-62.041,-65.229])patch(16.838,j,12.499,.303,'granite',.156)
  post(18.815,-75.828,9.49,8.384,-.312,3.124,pale)
  post(27.596,-72.789,8.385,14.4,-.394,3.151,pale)
  post(18.854,-68.48,9.379,6.477,2.985,3.157,0xeae7dc,milk,0,true)
  const west=edge(s,[13.843,-80],[13.843,-65.571])
  // This end faces into the covered passage.
  const above=edge(s,[14.026,-65.58],[31.851,-65.58])
  above.curtain(.294,2.916,1,1.592,{left:9.513,right:17.462,trim:milk,light:2,d:.122})
  for(let i=0;i<4;i++){
    const x=1.183+i*3.458
    west.reveal(x,x+1.798,.716,2.587,.086,0xb2cccc,milk,2,.161)
  }
  const open=partition(room(s,0,0,0,.136),panes,[14.174,-65.552],[23.514,-65.552],2.815,[[u-14.174,2.739,'']],false,2.326,milk)
  open.bar(.054,9.284,2.371,2.766,0xd6a647,.196,.031)
  open.sign(.733,8.694,2.392,2.737,'B 栋　·　下首层餐厅　　麦当劳　　乐凯撒','',{fg:'#fff6d8',bg:'#a36a30'},.255)
  open.bar(.046,9.336,2.805,2.954,milk,1.676,-.022,pale,true)
  const eye=edge(s,[14.317,-68.548],[23.413,-68.548])
  for(const [x,X] of [[.009,3.149],[6.031,9.082]])eye.bar(x,X,-.048,3.123,0xdcae46,3.234,-3.245)
  eye.sign(1.129,2.445,.951,2.409,'B','',{fg:'#fff6d7'},.021)
  eye.sign(6.402,8.895,1.151,1.86,'LG　餐厅 ↓','LOWER GROUND',{bg:'#f6f2e3',fg:'#584737'},.043)
  for(const x of [15.935,18.883,21.772])s.diffuser(x,-67.399,2.966,.363,.814,4.236,2.73,.88)
  const left=edge(s,[14.147,-65.51],[14.147,-61.904])
  left.bar(.387,1.543,.025,1.637,0x5e5348,.185,.093)
  left.sign(.446,1.477,.357,1.578,'B　➜','LG · 餐厅',{bg:'#69492c',fg:'#ffdf89'},.302)
  k.threshold(s.q(u,-65.52,.141),s.angle,2.737)
  k.flush('Diligentia B · right-hand entrance and sunken garden')
  const lift=passengerLift(s,u,v,0,'Diligentia B',[['LG',-4.05,'麦当劳 · 乐凯撒'],['1F',.138,'学勤中庭']],'学勤 B 栋')
  const entry=[[3.911,-9.62],[7.84,-24.922],[10.583,-38.531],[10.583,-59.826],[11.945,-61.35],
    [15.211,-61.257],[u,-62.59],[u,-64.306],[u,-66.977]].map(a=>s.q(...a,.137))
  entry.push(lift.point(1))
  k.passage('Diligentia B · arch to shared lift',...entry)
  return {lift,entry}
}

function lowerGround(s,f,panes){
  const {post,patch,q,k}=f
  // Looking towards the counters, the large windows are behind the
  // viewer, the burger counter to the left and the pizzeria ahead.
  post(.011,-1.938,36.182,20.67,-1.528,-.029,0x989286)
  patch(.011,-1.938,36.168,20.663,'terrazza',0,0xf9f5e4)
  for(const x of [-17.77,18.018])post(x,-1.918,.194,20.681,-.149,3.51,0xefece7)
  post(.018,-12.096,35.752,.25,-.098,3.527,pale)
  post(-14.07,-2.55,7.458,18.933,-.1,3.531,pale)
  post(-7.511,-8.737,6.744,6.833,-.093,3.501,pale)
  post(-7.608,.295,6.916,.242,-.139,3.523,pale)
  const inner=edge(f,[-4.123,.401],[-10.737,.401])
  inner.panel(.098,6.313,.141,3.203,'vitreous',.033)
  const east=edge(f,[17.87,7.977],[17.87,-11.136])
  east.panel(.015,east.w,.056,3.414,'porcelain',.06)
  const foyer=room(s,0,0,0,-4.05)
  for(const [x,X] of [[16.205,17.432],[20.347,22.378]])foyer.post((x+X)/2,-70.078,X-x,2.887,-.013,3.488,0xe6ded3)
  // The arrow reads from inside the lift, looking into the hall.
  const opp=edge(foyer,[22.326,-65.941],[16.209,-65.941])
  opp.sign(1.775,4.978,1.291,2.053,'麦当劳　乐凯撒　➜','LG　学勤书院',{bg:'#45392d',fg:'#fff1c4'},.109)
  opp.bar(1.723,5.031,1.237,2.117,0x614832,.079,-.03)
  for(const x of [17.538,20.316])foyer.diffuser(x,-67.114,3.194,.471,.726,4.51,3.03,.91)
  const divider=partition(f,panes,[-4.108,.193],[-4.108,-5.403],3.16,[[4.111,2.152,'']],false,2.454)
  divider.sign(3.16,5.083,2.54,2.951,'学勤书院　B','',{bg:'#e1b03e',fg:'#fff9ed'},.114)
  partition(f,panes,[-16.981,8.142],[17.967,8.142],3.204,[],false,2.367,milk)
  for(const x of [-14.85,-8.217,-1.613,5.008,11.615]){
    post(x,8.004,.681,.593,.009,3.437,0xf5eee8)
    post(x,7.978,.696,.633,.086,.271,frame)
  }
  post(-13.36,7.996,8.884,.547,.041,3.401,0xe4dfd6)
  // Deep lower ceiling outside the open shaft.
  const cut=[12-shaft[1],12-shaft[0],-71.26-shaft[3],-71.26-shaft[2]]
  pierced(f,.022,-1.827,35.829,20.351,3.264,3.487,0xf5f0de,milk,[cut])
  k.region?.(f,rectCorners(.018,-1.949,35.531,19.975),[rectCorners(-6.9,-1.334,3.017,2.932)],0)
  const way=[q(-6.9,-1.335),q(-6.9,-3.918),q(-3.08,-3.918),q(-.712,-3.978)]
  k.passage('Diligentia LG · car to shared hall',...way)
  return way
}

export function bDining(s){
  const {k}=s,panes=[]
  k.art.area('Diligentia · B',0.97)
  const route=entrance(s,panes)
  const f=room(s,12,-71.26,pi,-4.05)
  const way=lowerGround(s,f,panes)
  const foyer=[s.q(1,10.71,.141),s.q(.096,1.5,.139),s.q(.096,-3.401,.123),...route.entry]
  k.passage('Diligentia · road to arch',...foyer.slice(0,4))
  const upper={code:'1F',points:foyer,signs:[[1,'穿过学勤牌坊'],[6,'穿过中庭到 B 栋右侧'],[10,'走进 B 栋电梯厅']],
    back:[[1,'沿中庭回牌坊'],[4,'从电梯厅走回中庭']]}
  for(const [shop,...line] of [['麦当劳',f.q(-.438,1.613),f.q(-4.362,1.972)],['乐凯撒',f.q(.953,-4.958)]]){
    k.pickups.set(shop,{lift:route.lift,stages:[upper,
      {code:'LG',points:[...way,...line],signs:[[3,'出电梯，走进共用餐厅']],back:[[1,'回到共用电梯厅']]}]})
  }
  fit(f,panes)
  k.flush('Diligentia B · common lower-ground dining room')
  entranceGlass(k,panes,'Diligentia B · lower ground and entrance glazing')
}

function burger(s){
  // Looking into the left bay from the shared hall.
  const f=room(s,-5.784,3.041,-pi/2),{post,q,k}=f
  const e=edge(f,[-2.671,0],[2.671,0])
  post(0,-2.199,5.542,4.43,0,.871,brick)
  post(0,-1.91,5.52,1.761,.194,3.234,black)
  e.panel(.026,5.339,.211,3.228,'timber',-1.013,0xd7cebb)
  post(0,-.69,5.574,.987,.106,2.526,black)
  post(0,.039,5.464,.619,.021,1.013,brick)
  e.panel(.01,5.332,.086,.934,'timber',.363,0xebccaa)
  post(0,.08,5.557,.768,.948,1.021,0xa27448,0xf5dcaa,0,true)
  post(0,.18,5.236,.658,2.621,3.126,black,oak,0,true)
  e.sign(1.641,4.767,2.641,3.133,'麦 当 劳','',{fg:'#fff8df',font:'700'},.547)
  for(const j of signs){
    const u=-1.879+j*.308
    for(let i=0;i<12;i++){
      const p=a=>q(u+.316*Math.cos(a),.572,2.636+.571*Math.sin(a))
      beam(k,p(i*pi/12),p((i+1)*pi/12),.091,.085,0xffce31)
    }
    const x=j*2.74
    post(x,-.718,.299,2.513,.021,3.238,0x443931)
    post(x,-.569,.341,1.348,.037,2.556,0x977558)
    lightbox(e,2.643+1.296*j-1.122,2.643+1.296*j+1.122,1.688,2.392,-.089)
    post(j*1.279,-.156,2.336,.092,1.624,2.428,frame)
    terminal(f,j*1.609,.187,1.024)
    for(let i=0;i<4;i++){
      const x0=j*1.151-.617+i*.331
      post(x0,.215,.279,.091,1.018,1.287,i%2?0xe2aa44:0xf7e1b1)
      post(x0,.279,.231,.028,1.098,1.184,i%2?0xb94a32:0x896746)
    }
  }
  e.sign(.362,2.478,1.398,1.593,'点餐　ORDER','',{fg:'#fffae5'},-.183)
  e.sign(2.873,5.177,1.398,1.593,'取餐　COLLECT','',{fg:'#fffae5'},-.183)
  tapes(f,[[[-2.013,.836],[-2.013,2.027]],[[.148,.836],[.148,2.027]],[[2.132,.836],[2.132,2.027]]],0x992c1b)
  const side=edge(s,[-10.268,5.928],[-5.274,5.928])
  side.bar(.014,4.995,.007,3.268,0xffffff,.137,-.147)
  side.panel(.041,4.957,.04,3.191,'vitreous',.039)
  side.sign(.228,4.833,1.457,2.174,'DELICIOUS BURGERS','',{fg:'#4c4132'},.066)
  const end=edge(s,[-5.151,5.697],[-5.151,8.081])
  end.bar(.018,2.308,.034,3.267,0xe5e4dc,.093,-.115)
  foodPoster(end,.122,1.174,.258,2.038,'burger')
  foodPoster(end,1.211,2.241,.258,2.038,'breakfast')
}
function pizza(s,panes){
  const f=room(s,.349,-6.221),{post,q}=f
  const e=edge(f,[-4.479,0],[4.479,0])
  post(0,-5.27,9.159,1.126,0,3.261,pale)
  post(0,-1.986,9.061,3.967,2.816,3.262,milk,milk,0,true)
  post(0,-.228,8.959,.835,0,.981,pine)
  post(0,-.174,8.948,.888,.932,1.009,metal,0xe7ded0)
  e.panel(.016,8.943,.112,.917,'vitreous',.202,0x395636)
  post(0,.213,8.981,.054,.024,.127,0xbb9863)
  f.diffuser(0,.243,.091,8.768,.063,2.19,.293,.381)
  // Projection and lightbox above the green tiled serving hatch.
  post(0,-.337,8.993,1.117,2.079,3.255,oak,oak,0,true)
  e.panel(.012,8.949,2.127,3.201,'timber',.238,0xd8d5cc)
  for(let i=0;i<=6;i++){
    const x=(i-3)*1.471
    post(x,.235,.029,.048,2.093,3.243,0x493426)
  }
  for(let i=0;i<=5;i++)column(f,-3.647+i*1.47,.29,.053,2.83,2.961,0xf9efcb,8,.071)
  e.sign(2.029,7.792,2.218,2.926,'La César  乐凯撒披萨','',{fg:'#fff9e7',font:'700'},.324)
  const tip=q(-2.701,.321,2.871)
  s.k.triangle(q(-3.259,.321,2.353),q(-2.322,.321,2.339),tip,0xffce6f)
  for(let j=0;j<=3;j++){
    const x=-4.321+j*2.901
    post(x,.012,.111,.212,.981,2.104,0xbab8ac)
  }
  post(0,.026,8.94,.174,1.576,1.659,metal)
  panes.push([q(-4.463,.046,1.616),q(4.463,.046,1.616),q(4.463,.046,2.122),q(-4.463,.046,2.122)])
  for(let j=0;j<3;j++){
    const x=(j-1)*2.902
    post(x,-3.597,2.391,1.696,.026,2.214,0xb9bbb6)
    for(let h=0;h<3;h++){
      post(x,-2.723,2.116,.132,.335+.629*h,.811+.629*h,0x3d4143)
      post(x,-2.622,1.613,.11,.589+.629*h,.622+.629*h,0xa9a6a1)
    }
    post(x,-1.13,2.444,.692,.031,.919,metal,0xebe0cb)
    for(let i=0;i<=3-j;i++)post(x,-1.147,.651,.568,.924+.066*i,.98+.066*i,i%2?0xb99468:0xf7e5bd)
    f.diffuser(x,-1.398,2.792,1.331,.415,3.905,2.718,1.194)
  }
  for(const m of signs)terminal(f,m*2.331,.106,1.012)
  const doors=partition(f,panes,[4.514,.039],[8.899,.039],3.191,[],false)
  doors.sign(.838,3.538,2.545,3.047,'La César','',{fg:'#683f2f',bg:'#eadac2',serif:true},.145)
  post(12.974,-2.74,8.111,5.724,.004,3.249,pale)
  post(8.953,-2.81,.169,5.812,.031,3.233,milk)
  const wall=edge(f,[9.073,.139],[17.048,.139])
  for(const [i,x] of [1.154,3.386,5.616].entries())foodPoster(wall,x,x+1.085,1.028,2.612,i?'pizza':'burger')
}
function fit(s,panes){
  const {post,k,q}=s
  burger(s)
  pizza(s,panes)
  slatCeiling(s,6.033,1.412,13.346,18.327,3.036,0xa4a7a5,pi/2,.184)
  post(-4.237,3.793,3.859,7.777,3.103,3.249,mustard,mustard,0,true)
  post(-3.934,-2.571,1.583,5.516,3.174,3.251,mustard,mustard,0,true)
  for(const x of [-2.96,2.487,7.934,13.383]){
    post(x,-5.735,5.423,1.112,3.016,3.246,mustard,mustard,0,true)
    s.diffuser(x,-5.431,2.995,.176,.17,4.887,2.913,.86)
  }
  for(const z of [2.074,5.117])s.diffuser(-4.681,z,3.114,.427,.166,4.519,3.027,.784)
  const upholstery=[0x74371f,0xffebc6,0x4b4745,0xdaa56a]
  for(const [i,x] of [3.629,10.243,16.835].entries()){
    const v=.615
    post(x,v,.939,1.36,0,3.215,pale)
    post(x,v,.967,1.391,0,.944,0xbebeb6)
    post(x,v,.982,1.429,0,.119,frame)
    for(const m of signs){
      const e=edge(s,[x-.493*m,v-.681*m],[x-.493*m,v+.682*m])
      foodPoster(e,.043,1.32,.969,3.015,i===1?'burger':'breakfast',.027)
      const end=edge(s,[x-.472*m,v+.717*m],[x+.473*m,v+.717*m])
      foodPoster(end,.012,.929,1.019,2.762,i===2?'pizza':'breakfast')
    }
  }
  for(const z of [-3.56,-.013,3.509,6.771])for(let i=0;i<6;i++){
    const x=2.551+2.657*i-(i===5&&z===-.013?.548:0)
    if(z<1&&(i===0||i===3)||z>6&&i===2)continue
    if(i%3===1&&z< -1)roundDining(s,x,z,0xe6d1ae,.034,'fast')
    else mealTable(s,x,z,upholstery,i%3===0?0xe1bc82:0xf8ddaf,0,i%3===0?1:2,'fast')
  }
  for(const x of [-3.09,-.343])mealTable(s,x,6.693,upholstery,pale,0,2,'fast')
  const mat=room(s,-2.96,-1.726,pi/2)
  mat.patch(0,0,2.194,1.628,'lawn',.021)
  mat.post(0,0,.721,.689,.014,3.219,brick)
  mat.panel([-.357,.359],[.357,.359],.08,3.169,'ashBrick',0x87563c)
  leafyDivider(mat,-.105,.662,1.676,.448)
  for(let j=0;j<2;j++){
    const f=room(s,-2.225+j*.47,-1.102,-.117)
    f.post(0,0,.449,.066,.082,.858,black)
    foodPoster(edge(f,[-.209,.034],[.209,.034]),.011,.405,.119,.813,j?'pizza':'burger',.009)
    for(const m of signs)beam(k,f.q(.18*m,0,.672),f.q(.18*m,-.384,.018),.026,.028,frame)
  }
  k.passage('Diligentia LG · La César pickup',q(-.712,-3.978),q(.953,-4.958))
  k.passage('Diligentia LG · McDonald’s pickup',q(-.712,-3.978),q(-.438,1.613),q(-4.362,1.972))
  k.passage('Diligentia LG · common hall to rear windows',q(-.438,1.613),q(-.432,5.034),q(15.813,5.034))
}
