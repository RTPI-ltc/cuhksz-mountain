// Diligentia B, right side of the courtyard passage. The two businesses
// occupy one lower-ground hall. Camera relationships are from VR 277.
// Lift offset, shaft depth and the depths of the outside courts are inferred.
import {handoff} from './handoff.js'
import {signs,pi,rectCorners} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {pierced} from './slab.js'
import {room,partition} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {passengerLift} from './lift.js'
import {beam,column} from './spatial.js'
import {slatCeiling,terminal} from './dining-fittings.js'
import {fastTables} from './dili-tables.js'
import {preparation} from './dili-pizza.js'
import {burgerBay,numberTables,burgerPrep} from './dili-pickup.js'
import {cafeSeats} from './dili-lounge.js'
import {windows,gardenCorner} from './dili-windows.js'
import {lightbox,foodPoster} from './dining-art.js'
import {cafeWell,cafeStair} from './dili-square.js'

const u=18.9,v=-68.67
const shaft=[u-1.504,u+1.504,v-2.678,v+.217]
const pale=0xf2eee3,brick=0x674737,black=0x29292a,mustard=0xf1b52b
const oak=0xa87b53,pine=0x31533d

function entrance(s,panes){
  const {k,post,patch}=s
  // The LG car lane runs all the way to the sunken square. The upper
  // walkway ends above the restaurant's rear glazing.
  pierced(s,11.724,-67.354,55.047,25.143,-.534,-.026,0xc9c6bf,0xbab8ae,[shaft,cafeWell])
  post(35.642,-59.36,12.641,30.45,-.523,-.044,0xa9a6a3)
  post(-15.872,-71.48,7.456,17.041,-.812,-.029,0xa4a79d)
  post(36.224,-71.48,8.324,17.041,-.812,-.029,0xa4a79d)
  s.rail([3.059,-79.691],[13.939,-79.691],.018,1.193,metal)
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

// Room origin is the estimated camera position of 277. Positive x
// looks past the pizza shop into the dining area, positive z points
// out through the rear glazing. LG and the two outside courts share y.
const ox=7.084,oz=-69.334
const booth=-6.611,turn=-2.545
function lowerGround(s,f,panes){
  const {post,patch,q,k}=f
  const [a,b,c,d]=cafeWell,light=[ox-b,ox-a,oz-d,oz-c]
  const cut=[ox-shaft[1],ox-shaft[0],oz-shaft[3],oz-shaft[2]]
  post(1.868,.081,49.331,20.454,-1.414,-.031,0x989286)
  patch(1.867,.081,49.309,20.448,'polished',0,0xe6e3da)
  post(26.445,.038,.184,20.516,-.513,3.504,pale)
  post(-22.686,.038,.184,20.516,-.513,3.504,pale)
  post(-18.148,.03,8.962,20.359,-.418,3.516,pale)
  post(-8.599,-8.17,10.547,3.993,-.121,3.482,pale)
  for(const [x,X] of [[-22.642,light[0]],[light[1],26.473]])post((x+X)/2,-9.855,X-x,.416,-.127,3.491,pale)
  post(-12.829,6.128,1.961,7.806,-.038,3.328,pale)
  post(-11.936,6.037,.246,8.071,.003,3.264,brick)
  post(-11.064,1.883,1.861,.371,.014,3.272,brick)
  post(-10.187,.405,.235,3.091,-.04,3.333,pale)
  post(-10.172,-2.327,.225,3.842,-.09,3.321,pale)
  post(-8.705,-4.087,3.203,.223,.005,3.284,0xa9855e)
  const inner=edge(f,[-10.184,-3.964],[-7.09,-3.964])
  inner.panel(.012,inner.w,.047,3.251,'timber',.011,0xf7e5ce)
  // Behind the cream wall the shared passenger lift opens onto a
  // return passage. Its exact turn cannot be seen in panorama 277.
  post(-13.43,.546,.313,3.292,-.051,3.433,0xe6ded3)
  const opp=edge(f,[-13.481,-6.136],[-5.327,-6.136])
  opp.bar(0,opp.w,.023,3.254,0xe4dbca,.202,-.239)
  opp.sign(.341,3.724,1.174,2.044,'麦当劳　乐凯撒　➜','LG　学勤书院',{bg:'#45392d',fg:'#fff1c4'},.034)
  opp.bar(.293,3.773,1.123,2.09,0x614832,.048,-.039)
  for(const x of [-11.914,-8.893,-6.034])f.diffuser(x,-5.073,3.164,.436,.785,4.461,2.978,.932)
  f.diffuser(-11.904,-2.437,3.087,.636,.389,3.934,2.767,.793)
  const divider=partition(f,panes,[-7.112,-4.06],[-4.366,-4.06],3.16,[[1.013,1.975,'']],false,2.454,milk)
  divider.sign(.061,1.966,2.54,2.951,'学勤书院　B','',{bg:'#e1b03e',fg:'#fff9ed'},.114)
  post(-4.63,-5.053,.754,2.321,.013,3.249,0xaa845d)
  windows(room(f,0,1.926),panes)
  // The finished roof stops at the interior line of the stair recess.
  pierced(f,1.874,.041,49.321,20.538,3.264,3.489,0xf5f0de,milk,[cut,light])
  cafeStair(s)
  k.region?.(f,rectCorners(6.303,2.15,39.718,15.466),
    [rectCorners(ox-u,.591,3.019,2.953)],0)
  const way=[q(ox-u,.586),q(ox-u,-2.113),q(ox-u,-5.461),q(-8.221,-5.461),
    q(-6.098,-5.461),q(-6.098,-3.671),q(-6.098,turn)]
  k.passage('Diligentia LG · car to shared hall',...way)
  return way
}

export function bDining(s){
  const {k}=s,panes=[]
  k.art.area('Diligentia · B',0.97)
  const route=entrance(s,panes)
  const f=room(s,ox,oz,pi,-4.05)
  const way=lowerGround(s,f,panes)
  const foyer=[s.q(1,10.71,.141),s.q(.096,1.5,.139),s.q(-.101,-6.71,.123),...route.entry]
  k.passage('Diligentia · road to arch',...foyer.slice(0,4))
  const upper={code:'1F',points:foyer,signs:[[1,'穿过学勤牌坊'],[6,'穿过中庭到 B 栋右侧'],[10,'走进 B 栋电梯厅']],
    back:[[1,'沿中庭回牌坊'],[4,'从电梯厅走回中庭']]}
  const lobby={code:'LG',signs:[[3,'出电梯，沿走廊进入共用餐厅']],back:[[1,'回到共用电梯厅']]}
  const desks=numberTables(f)
  k.pickups.set('麦当劳',{lift:route.lift,desks,
    // Visitors face the two rows of numbered desks from the aisle.
    // Each courier still has to stand at the right digit.
    overlook:{points:[f.q(-5.643,-1.124)],face:f.q(-9.484,-1.14,1.36)},
    stages:[upper,
    {...lobby,points:[...way,f.q(booth,turn)]}]})
  k.pickups.set('乐凯撒',{lift:route.lift,stages:[upper,
    {...lobby,points:[...way,f.q(-5.953,-.628),f.q(-2.397,-.627),f.q(.312,-.942),f.q(.612,-2.59)]}]})
  fit(f,panes)
  k.flush('Diligentia B · common lower-ground dining room')
  entranceGlass(k,panes,'Diligentia B · lower ground and entrance glazing')
}

function burger(s){
  // Looking into the left bay from the shared hall.
  const f=burgerBay(s),{post}=f
  const header=room(s,-5.231,-1.14,-pi/2),{q,k}=header
  const sign=edge(header,[-2.671,0],[2.671,0])
  const e=edge(f,[-2.671,0],[2.671,0])
  post(0,-.298,5.542,.673,0,.871,brick)
  post(0,-.599,5.52,.351,.194,3.234,black)
  e.panel(.026,5.339,.211,3.228,'timber',-.406,0xd7cebb)
  post(0,-.411,5.574,.349,.106,2.526,black)
  post(0,.039,5.464,.619,.021,1.013,brick)
  e.panel(.01,5.332,.086,.934,'timber',.363,0xebccaa)
  post(0,.08,5.557,.768,.948,1.021,0xa27448,0xf5dcaa,0,true)
  post(0,-.417,5.236,.423,2.501,3.126,0x4b392b,oak,0,true)
  for(let i=0;i<3;i++){
    const x=1.817+i*1.099
    header.post(x-2.283,1.463,.016,.019,2.82,3.164,black)
    sign.sign(x,x+.788,2.357,2.965,'麦当劳'[i],'',{fg:'#fffbe3',font:'900'},1.477)
  }
  header.post(-1.881,1.463,.016,.018,2.948,3.14,black)
  e.sign(1.791,3.565,2.434,2.577,'取餐  COLLECT','',{fg:'#fffaf0'},-.063)
  for(const j of signs){
    const u=-1.879+j*.308
    for(let i=0;i<12;i++){
      const p=a=>q(u+.316*Math.cos(a),1.478,2.382+.599*Math.sin(a))
      beam(k,p(i*pi/12),p((i+1)*pi/12),.091,.085,0xffdb4f)
    }
    const x=j*2.74
    post(x,-.185,.269,1.154,.021,3.238,0x443931)
    post(x,-.37,.317,.966,.037,2.556,0x977558)
    lightbox(e,2.643+1.296*j-1.122,2.643+1.296*j+1.122,1.688,2.392,-.085)
    post(j*1.279,-.268,2.336,.092,1.624,2.428,frame)
    if(j===-1)terminal(f,-1.448,.187,1.024)
  }
  f.diffuser(0,-.082,2.467,4.825,.264,3.124,2.059,1.147)
  e.sign(.362,2.478,1.398,1.593,'点餐　ORDER','',{fg:'#fffae5'},-.183)
  burgerPrep(f)
  e.bar(.06,5.31,2.631,3.15,oak,.342,-.438,oak,true)
  e.panel(.097,5.295,2.656,3.127,'timber',-.078,0xe5c9a3)
}
function pizza(s,panes){
  const p=room(s,-.794,-3.847),e=edge(p,[-4.479,0],[4.479,0])
  p.post(.159,-5.27,8.92,1.126,0,3.261,pale)
  p.post(.693,-1.986,7.678,3.967,2.816,3.262,milk,milk,0,true)
  p.post(1.183,-.228,6.597,.835,0,.981,pine)
  p.post(1.183,-.174,6.597,.888,.932,1.009,metal,0xe7ded0)
  e.panel(2.367,8.943,.112,.917,'vitreous',.202,0x395636)
  p.post(1.18,.213,6.577,.054,.024,.127,0xbb9863)
  p.diffuser(1.18,.243,.091,6.471,.063,2.19,.293,.381)
  p.post(1.183,-.337,6.597,1.117,2.079,3.255,oak,oak,0,true)
  e.panel(2.365,8.949,2.127,3.201,'timber',.238,0xd8d5cc)
  for(let i=0;i<=5;i++)p.post(-2.084+i*1.302,.235,.029,.048,2.093,3.243,0x493426)
  for(let i=0;i<5;i++)column(p,-1.421+i*1.304,.29,.053,2.83,2.961,0xf9efcb,8,.071)
  e.sign(3.906,8.671,2.211,2.918,'La César  乐凯撒披萨','',{fg:'#fff9e7',font:'700'},.326)
  s.k.triangle(p.q(-1.601,.321,2.371),p.q(-.723,.321,2.359),p.q(-1.193,.321,2.838),0xffce6f)
  preparation(p,panes)
  handoff(p,12,1.416,.146,1.009)
  // The double door is set back from the green tiled counter. A deep
  // return wall and a narrow shelf bridge the two different depths.
  const g=edge(s,[3.682,-3.58],[3.682,-5.711])
  g.bar(.001,g.w,.017,3.257,0xf3ece0,.136,-.11)
  g.panel(.037,2.114,.169,.978,'vitreous',.04,0x356343)
  g.bar(.047,2.121,.922,1.008,metal,.185,.014,0xe5decd)
  const f=room(s,.349,-5.702),{q,post}=f
  post(3.892,.011,1.261,.124,.004,3.246,milk)
  post(4.279,.067,.266,.186,.009,3.227,0xe1ded7)
  const doors=partition(f,panes,[4.514,.039],[8.899,.039],3.191,[[1.978,1.989,'']],false,2.294,milk)
  doors.bar(.953,2.998,2.243,2.402,metal,.242,-.129)
  for(const u of [.966,2.982])doors.bar(u-.032,u+.032,.042,3.173,frame,.134,-.079)
  for(const h of [.543,1.065,1.593])doors.bar(2.945,4.38,h,h+.042,milk,.159,-.084)
  // From the seating side this window lettering reads in reverse.
  f.k.art.illustration('Dining · cafe door',448,156,(c,w,h)=>{
    c.font='italic 900 119px Georgia,serif';c.textAlign='center';c.fillStyle='#5c432c'
    c.fillText('McCafé',w/2,.783*h,.982*w)
  })([q(7.447,-.042,2.442),q(5.544,-.042,2.442),q(5.544,-.042,3.135),q(7.447,-.042,3.135)])
  f.k.threshold(q(6.492,.044,.016),f.angle,1.984)
  f.k.passage('Diligentia LG · La César to side doors',q(.263,3.112),q(3.939,3.112),q(6.492,3.112),q(6.492,-.162))
  post(9.514,.899,1.318,1.799,.004,3.249,pale)
  const wall=edge(f,[8.932,1.804],[10.084,1.804])
  wall.bar(.214,.951,1.237,2.221,frame,.081,-.023)
  foodPoster(wall,.238,.928,1.26,2.195,'pizza',.072)
  wall.panel(.01,1.148,.054,.915,'vitreous',.02,0xf2eee6)
  // A second recess and the quiet wall beside the turnstiles.
  partition(f,panes,[10.17,-.043],[12.496,-.043],3.239,[],false,2.469,milk)
  // Outside, the windows line up with the bench on the landing.
  post(9.514,-.021,1.349,.148,-.024,3.288,milk)
  post(17.424,.023,9.811,.114,.01,3.299,0xf3f0e5)
  post(17.982,-1.613,10.515,3.125,-.07,3.403,pale)
  const end=edge(f,[12.533,.094],[22.307,.094])
  end.panel(.008,9.735,.015,.844,'vitreous',.02,0xeae6df)
  end.sign(.544,1.832,1.295,1.774,'请勿吸烟　·　NO SMOKING','',{fg:'#fffef7',bg:'#243958'},.062)
}
function fit(s,panes){
  const {post,k,q}=s
  burger(s)
  cafeSeats(s)
  pizza(s,panes)
  // The yellow borders follow the bays. The slat direction continues
  // uninterrupted from the register into the shared seating area.
  slatCeiling(s,8.994,3.379,12.966,23.189,3.036,0xb7b7ad,pi/2,.151)
  slatCeiling(s,-6.041,3.594,12.716,9.185,3.039,0xbfb9ab,pi/2,.155)
  post(-4.404,-3.452,4.128,1.284,3.052,3.246,mustard,mustard,0,true)
  post(-4.39,6.599,3.247,6.857,3.013,3.25,mustard,mustard,0,true)
  post(12.186,-4.391,16.743,2.623,3.01,3.249,mustard,mustard,0,true)
  post(12.131,9.77,23.621,.551,2.996,3.247,mustard,mustard,0,true)
  for(let i=0;i<6;i++){
    const x=5.024+i*3.001
    s.diffuser(x,-4.436,2.986,.163,.171,4.655,2.742,.785)
  }
  gardenCorner(room(s,-.972,-2.499))
  fastTables(s,panes)
  k.passage('Diligentia LG · La César pickup',q(-6.098,turn),q(-5.953,-.628),q(-2.397,-.627),q(.312,-.942),q(.612,-2.59))
  k.passage('Diligentia LG · McDonald’s pickup',q(-6.098,turn),q(booth,turn))
  k.passage('Diligentia LG · both counters to rear windows',q(-2.397,-.627),q(-.5,.004),q(-.453,6.96),q(20.398,6.96))
}
