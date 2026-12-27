// Diligentia B, right side of the courtyard passage. The two businesses
// occupy one lower-ground hall. Camera relationships are from VR 277.
// Lift offset, shaft depth and the depths of the outside courts are inferred.
import {handoff} from './handoff.js'
import {signs,pi,rectCorners} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {pierced} from './slab.js'
import {room,partition} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {passengerLift} from './lift.js'
import {beam,column} from './spatial.js'
import {diningCeiling,diningFloor} from './dili-dining-ceiling.js'
import {terminal} from './dining-fittings.js'
import {fastTables} from './dili-tables.js'
import {preparation,recessedKitchen} from './dili-pizza.js'
import {burgerBay,numberTables,burgerPrep} from './dili-pickup.js'
import {cafeSeats} from './dili-lounge.js'
import {windows,gardenCorner} from './dili-windows.js'
import {lightbox,foodPoster} from './dining-art.js'
import {LG,cafeWell,cafeStair} from './dili-square.js'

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
  const lift=passengerLift(s,u,v,0,'Diligentia B',[['LG',LG,'麦当劳 · 乐凯撒'],['1F',.138,'学勤中庭']],'学勤 B 栋')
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
  diningFloor(f)
  post(26.445,.038,.184,20.516,-.513,3.957,pale)
  post(-22.686,.038,.184,20.516,-.513,3.957,pale)
  post(-18.148,.03,8.962,20.359,-.418,3.907,pale)
  post(-11.617,-8.732,4.025,2.947,-.121,3.907,pale)
  for(const [x,X] of [[-22.642,light[0]],[light[1],26.473]])post((x+X)/2,-9.855,X-x,.416,-.127,3.941,pale)
  post(-12.829,6.128,1.961,7.806,-.038,3.912,pale)
  post(-11.936,6.037,.246,8.071,.003,3.906,brick)
  post(-11.064,1.883,1.861,.371,.014,3.901,brick)
  post(-10.187,.405,.235,3.091,-.04,3.947,pale)
  post(-10.172,-2.327,.225,3.842,-.09,3.932,pale)
  post(-9.896,-4.087,.814,.223,.005,3.919,0xa9855e)
  // Behind the cream wall the shared passenger lift opens onto a
  // return passage. Its exact turn cannot be seen in panorama 277.
  post(-13.43,.546,.313,3.292,-.051,3.964,0xe6ded3)
  const opp=edge(f,[-13.481,-6.956],[-9.562,-6.956])
  opp.bar(0,opp.w,.023,3.923,0xe4dbca,.202,-.239)
  opp.sign(.341,3.724,1.174,2.044,'麦当劳　乐凯撒　➜','LG　学勤书院',{bg:'#45392d',fg:'#fff1c4'},.034)
  opp.bar(.293,3.773,1.123,2.09,0x614832,.048,-.039)
  for(const x of [-11.914,-10.653])f.diffuser(x,-5.073,3.164,.436,.785,4.461,2.978,.932)
  f.diffuser(-11.904,-2.437,3.087,.636,.389,3.934,2.767,.793)
  // Keep the inferred corridor return near the lift. The kitchen
  // glazing and racks on the back wall in 277l stay visible.
  const divider=partition(f,panes,[-9.601,-6.974],[-9.601,-4.047],3.746,[[1.513,1.966,'']],false,2.454,milk)
  divider.sign(.493,2.468,2.54,2.951,'学勤书院　B','',{bg:'#e1b03e',fg:'#fff9ed'},.114)
  post(-9.661,-7.705,.251,1.572,.003,3.937,pale)
  windows(room(f,0,1.926),panes)
  // The finished roof stops at the interior line of the stair recess.
  pierced(f,1.874,.041,49.321,20.538,3.881,4.119,0xf5f0de,milk,[cut,light])
  cafeStair(s)
  k.region?.(f,rectCorners(6.303,2.15,39.718,15.466),
    [rectCorners(ox-u,.591,3.019,2.953)],0)
  const way=[q(ox-u,.586),q(ox-u,-2.113),q(ox-u,-5.461),q(-8.367,-5.461),
    q(-8.367,-3.622),q(-7.271,-3.622),q(-6.098,-3.622),q(-6.098,turn)]
  k.passage('Diligentia LG · car to shared hall',...way)
  return way
}

export function bDining(s){
  const {k}=s,panes=[]
  k.art.area('Diligentia · B',0.97)
  const route=entrance(s,panes)
  const f=room(s,ox,oz,pi,LG)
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
  const header=room(s,-5.463,-.988,-pi/2),{q,k}=header
  const sign=edge(header,[-2.671,0],[2.671,0])
  const e=edge(f,[-2.671,0],[2.671,0])
  post(0,-.298,5.542,.673,0,.871,brick)
  post(0,-.599,5.52,.351,.194,3.763,black)
  e.panel(.026,5.339,.211,3.715,'timber',-.406,0xd7cebb)
  post(0,-.411,5.574,.349,.106,2.681,0x211d1a)
  post(0,.039,5.464,.619,.021,1.013,brick)
  e.panel(.01,5.332,.086,.934,'timber',.363,0xebccaa)
  post(0,.08,5.557,.768,.948,1.021,0xa27448,0xf5dcaa,0,true)
  post(0,-.417,5.236,.423,2.594,3.754,0x4b392b,oak,0,true)
  // 277b and 277l split the hanging sign across a cube seam. Its
  // suspension is in front of the opening, parallel to the desk rows.
  header.post(-.234,0,5.59,.043,3.064,3.104,0x373127)
  for(let i=0;i<3;i++){
    const u=-.262+i*.837
    header.post(u,.002,.019,.019,3.069,3.745,black)
    sign.sign(2.245+u,3.097+u,2.583,3.207,'麦当劳'[i],'',{fg:'#fffdf1',font:'900'},.067)
  }
  for(const j of signs)header.post(-2.068+j*.511,0,.019,.021,3.097,3.709,black)
  e.sign(1.243,2.568,2.491,2.651,'取餐  COLLECT','',{fg:'#fffaf0'},-.063)
  for(const j of signs){
    const arch=-2.068+j*.317
    for(let i=0;i<16;i++){
      const p=a=>q(arch+.321*Math.cos(a),.066,2.574+.873*Math.sin(a))
      beam(k,p(i*pi/16),p((i+1)*pi/16),.099,.087,0xffdb4f)
    }
    const x=j*2.74
    post(x,-.185,.269,1.154,.021,3.843,0x443931)
    post(x,-.37,.317,.966,.037,2.556,0x977558)
    if(j===-1)terminal(f,-1.448,.187,1.024)
    const u=1.872+.563*j
    e.bar(u-.386,u+.386,2.028,2.294,0xb38a42,.039,-.179)
    e.sign(u-.373,u+.374,2.045,2.283,j===1?'核对尾号':'请凭号取餐','',{bg:'#ead18f',fg:'#743723'},-.129)
  }
  lightbox(e,3.077,5.122,1.967,2.387,-.097)
  post(1.428,-.217,2.107,.088,1.921,2.423,frame)
  post(-2.183,-.128,.887,.137,.981,2.312,0xfdf5d9)
  for(let i=0;i<3;i++)post(-2.481+i*.291,-.029,.012,.083,1.03,2.288,0xabab91)
  f.diffuser(0,-.082,2.467,4.825,.264,3.124,2.059,1.147)
  e.sign(1.118,1.987,1.578,1.759,'点餐　ORDER','',{fg:'#ffde84'},-.184)
  burgerPrep(f)
  e.bar(.06,5.31,2.661,3.765,oak,.342,-.438,oak,true)
  e.panel(.097,5.295,2.676,3.727,'timber',-.078,0xffdfb5)
}
function pizza(s,panes){
  const p=room(s,-.794,-3.847),e=edge(p,[-4.479,0],[4.479,0])
  // The hatch projects out of a second row of recessed kitchen glazing.
  p.post(2.261,-5.27,4.506,1.126,0,3.888,pale)
  p.post(2.261,-1.986,4.478,3.967,2.809,3.846,milk,milk,0,true)
  p.post(2.307,-.228,4.351,.835,.012,.981,pine)
  p.post(2.307,-.174,4.351,.888,.936,1.009,metal,0xe7ded0)
  e.panel(4.616,8.943,.087,.947,'vitreous',.206,0x417143)
  p.post(2.307,.213,4.351,.054,.024,.099,0xe5bd7b)
  p.diffuser(2.307,.249,.081,4.324,.074,2.691,.303,.993)
  p.post(2.307,-.337,4.351,1.117,2.574,3.746,oak,oak,0,true)
  e.panel(4.611,8.949,2.593,3.693,'timber',.235,0xe4e3c9)
  for(let i=0;i<=4;i++)p.post(.142+i*1.082,.237,.029,.049,2.608,3.71,0x493426)
  p.post(2.31,.297,4.216,.049,2.837,2.957,0x51473a)
  p.post(2.31,.242,4.296,.063,2.591,2.618,0xffe1a1)
  e.sign(5.521,7.095,2.737,3.263,'La César','',{fg:'#fffaf0',font:'800'},.357)
  e.sign(7.161,8.883,2.737,3.185,'乐凯撒披萨','',{fg:'#fffaf0',font:'800'},.357)
  for(const d of [.326,.36]){
    s.k.triangle(p.q(.414,d,2.821),p.q(.959,d,2.821),p.q(.69,d,3.213),d>.34?0xffdc87:0xc1833c)
  }
  p.post(.69,.341,.529,.056,2.786,2.81,0xffca76)
  preparation(p,panes)
  recessedKitchen(s,panes)
  handoff(p,12,1.416,.146,1.009)
  // The double door is set back from the green tiled counter. A deep
  // return wall and a narrow shelf bridge the two different depths.
  const g=edge(s,[3.682,-3.58],[3.682,-5.711])
  g.bar(.001,g.w,.017,3.757,0xf3ece0,.136,-.11)
  g.panel(.037,2.114,.169,.978,'vitreous',.04,0x356343)
  g.bar(.047,2.121,.922,1.008,metal,.185,.014,0xe5decd)
  const f=room(s,.434,-5.513),{q,post}=f
  post(3.892,.011,1.261,.124,.004,3.818,milk)
  post(4.279,.067,.266,.186,.009,3.818,0xe1ded7)
  const doors=partition(f,panes,[4.514,.039],[8.899,.039],3.699,[[1.978,2.138,'',glassPair('Diligentia cafe',90,{frame:0x3e3933,handle:[.527,2.119]})]],false,2.294,milk)
  doors.bar(.869,3.077,2.292,2.486,metal,.262,-.129)
  doors.bar(.892,3.061,2.292,2.353,0x3a3431,.066,.137)
  for(const x of [3.175,3.697,4.239])doors.bar(x,x+.037,.558,2.443,metal,.104,-.051)
  for(const u of [.897,3.059])doors.bar(u-.032,u+.032,.042,3.701,frame,.134,-.079)
  for(const h of [.543,1.065,1.593])doors.bar(3.073,4.38,h,h+.042,milk,.159,-.084)
  // From the seating side this window lettering reads in reverse.
  f.k.art.illustration('Dining · cafe door',448,156,(c,w,h)=>{
    c.font='italic 900 119px Georgia,serif';c.textAlign='center';c.fillStyle='#5c432c'
    c.fillText('McCafé',w/2,.783*h,.982*w)
  })([q(7.447,-.042,2.442),q(5.544,-.042,2.442),q(5.544,-.042,3.135),q(7.447,-.042,3.135)])
  f.k.threshold(q(6.492,.044,.016),f.angle,2.131)
  f.k.passage('Diligentia LG · La César to side doors',q(.263,3.112),q(3.939,3.112),q(6.492,3.112),q(6.492,-.162))
  post(9.514,.899,1.318,1.799,.004,3.818,pale)
  const wall=edge(f,[8.932,1.804],[10.084,1.804])
  wall.bar(.214,.951,1.237,2.221,frame,.081,-.023)
  foodPoster(wall,.238,.928,1.26,2.195,'pizza',.072)
  wall.panel(.01,1.148,.054,.915,'vitreous',.02,0xf2eee6)
  // A second recess and the quiet wall beside the turnstiles.
  partition(f,panes,[10.17,-.043],[12.496,-.043],3.818,[],false,2.469,milk)
  // Outside, the windows line up with the bench on the landing.
  post(9.514,-.021,1.349,.148,-.024,3.818,milk)
  post(17.424,.023,9.811,.114,.01,3.818,0xf3f0e5)
  post(17.982,-1.613,10.515,3.125,-.07,3.818,pale)
  const end=edge(f,[12.533,.094],[22.307,.094])
  end.panel(.008,9.735,.015,.844,'vitreous',.02,0xeae6df)
  end.sign(.544,1.832,1.295,1.774,'请勿吸烟　·　NO SMOKING','',{fg:'#fffef7',bg:'#243958'},.062)
}
function fit(s,panes){
  const {post,k,q}=s
  burger(s)
  cafeSeats(s)
  pizza(s,panes)
  diningCeiling(s)
  gardenCorner(s)
  fastTables(s,panes)
  k.passage('Diligentia LG · La César pickup',q(-6.098,turn),q(-5.953,-.628),q(-2.397,-.627),q(.312,-.942),q(.612,-2.59))
  k.passage('Diligentia LG · McDonald’s pickup',q(-6.098,turn),q(booth,turn))
  k.passage('Diligentia LG · both counters to rear windows',q(-2.397,-.627),q(-.5,.004),q(-.453,6.96),q(20.398,6.96))
}
