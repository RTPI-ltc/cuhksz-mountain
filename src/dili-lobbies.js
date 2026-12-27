// Diligentia's public halls. Furniture and finishes follow the six
// captioned photos on the college page /page/1051. No residential
// floor layouts are inferred beyond the lobby.
import {signs,pi,rectCorners} from './site.js'
import {room,partition,ceiling,white} from './community-rooms.js'
import {edge,metal,frame,milk} from './envelope.js'
import {column} from './spatial.js'
import {pot,analogClock,lights} from './sports-fixtures.js'
import {aircon} from './food-hall.js'
import {access,screen} from './library-fixtures.js'
import {chair} from './hall-furniture.js'
import {bulletin,entranceGlass} from './teaching-halls.js'
import {raised} from './cast-type.js'

const oak=0xb17b4c,green=0xb2ce96,board=0xaab7a2,steel=0xadaeac
function reception(g,id){
  const {post}=g
  post(0,0,2.873,.721,.018,.101,metal)
  post(0,0,2.922,.728,.097,.968,oak)
  post(1.084,-.846,.75,1.414,.018,.968,oak)
  post(0,0,3.026,.791,.941,1.023,milk,white,0,true)
  post(1.081,-.939,.813,1.288,.941,1.024,milk,white,0,true)
  for(let i=0;i<7;i++)post(-1.441+.418*i,.363,.017,.009,.11,.931,0xa46a3a)
  chair(g,-.22,-.981,pi,id==='A'?0xaac14d:0x343940)
  // The writing faces the queue, the screen faces the attendant.
  screen(g,.721,-.061,1.024,pi)
  const label=edge(g,[-.917,.296],[-.315,.296])
  label.bar(0,.602,1.022,1.357,white,.029,-.018)
  label.sign(.015,.589,1.033,1.346,'学勤 '+id+' 栋','服務台',{fg:'#433c48'},.026)
  for(let i=0;i<4;i++)post(-1.313+i*.059,.13,.05,.294,1.023,1.308+i%2*.091,i%2?0x546588:0xe6e9eb)
  pot(room(g,0,0,0,1.019),.219,.14,.289)
}

function notice(e,x,y,tint=0xddd0ad){
  e.bar(x,x+1.361,y,y+1.076,metal,.036,.012)
  e.panel(x+.032,x+1.322,y+.038,y+1.038,tint,.058)
  for(let i=0;i<3;i++){
    const a=x+.084+i*.416
    e.panel(a,a+.366,y+.328,y+.928,white,.062)
    for(let j=0;j<7;j++)e.panel(a+.024,a+(j%2?.324:.284),y+.801-.066*j,y+.817-.066*j,j?0x847868:0x454766,.069)
  }
}
function lobbyEnd(f,panes,finish){
  const {post}=f
  // Fitted panels, water dispenser, clock and vestibule glazing.
  post(0,-3.589,5.564,.221,.018,2.701,finish)
  post(.441,-3.411,1.849,.195,.021,2.384,metal)
  for(const i of signs)post(.441+.386*i,-3.276,.764,.119,.019,2.174,0xc0c1bd)
  post(.437,-3.188,.025,.051,.009,2.18,0x676b6a)
  post(1.486,-3.246,.138,.136,1.092,1.388,frame)
  post(-2.287,.417,.412,.403,.018,1.131,white)
  column(f,-2.282,.411,.15,1.127,1.466,0x83a8be,10,.183)
  post(-2.289,.631,.279,.026,.578,.968,steel)
  for(const t of signs)post(-2.281+t*.074,.651,.056,.061,.851,.918,t>0?0xcc4c47:0x3f5d86)
  access(f,-.631,0,2)
  for(const x of [-.624,.734]){
    panes.push([f.q(x-.536,.01,.053),f.q(x+.536,.01,.053),f.q(x+.536,.01,.934),f.q(x-.536,.01,.934)])
    post(x,.015,.941,.033,.781,.847,0xb6c2c3)
  }
  const end=edge(f,[-2.464,-3.452],[2.471,-3.452])
  end.panel(.447,1.414,.023,2.218,0x987454,.079)
  analogClock(end,.924,2.411,.197)
}

export function deskA(g,panes){
  const {k,q,post}=g
  // Pale green service soffit and an L-counter alongside the return.
  ceiling(g,5.499,-10.134,4.207,3.981,2.902,green,2.738,false)
  post(5.513,-8.211,4.267,.182,2.848,5.736,white)
  post(5.491,-12.066,4.163,.079,-.019,2.928,oak)
  const e=edge(g,[3.477,-12.021],[7.643,-12.021])
  e.bar(.284,1.257,.004,2.251,green,.077,-.004)
  e.bar(.413,.492,.879,.974,metal,.098,.086)
  notice(e,1.734,1.317)
  reception(room(g,5.105,-10.129),'A')
  pot(g,7.247,-9.411,1.197)
  pot(g,3.177,-11.559,1.303)
  const side=edge(g,[3.344,-12.037],[3.344,-10.057])
  for(const t of [.036,1.002])bulletin(side,t,.808,.873,.056,3)
  // The return is visible from reception. It ends at the access bank.
  const f=room(g,.657,-9.003,-pi/2)
  lobbyEnd(f,panes,0xb5d1b3)
  k.passage('Diligentia A · reception from the lobby',q(-4.69,-10.118),q(-3.941,-12.21),q(-.293,-12.867),q(1.857,-12.882),q(1.857,-8.978),q(5.472,-8.981))
  k.passage('Diligentia A · beside the counter',q(1.63,-13.225),q(1.76,-8.973))
  k.passage('Diligentia A · side lobby',q(5.472,-8.981),q(1.786,-8.981))
}

function foyer(s,x,z,yaw,width,depth,level,entry,name){
  const g=room(s,x,z,yaw,level),{k,post,patch,q}=g
  const w=width,d=depth,H=2.749
  post(w/2,-d/2,w,d,-.892,-.022,0xb3b2af)
  patch(w/2,-d/2,w,d,'polished',0,0xfdfaf5)
  if(name==='B')for(let i=0;i<4;i++)for(let j=0;j<5;j++)patch(1.161+j*2.702,-2.108-i*2.453,.119,.893,'ash',.012)
  k.region?.(g,rectCorners(w/2,-d/2,w,d),[],0)
  const panes=[]
  const front=edge(g,[0,0],[w,0])
  const a=name==='B'?5.415:0,b=name==='B'?11.396:w
  partition(g,panes,[a,0],[b,0],H,[[entry-a,2.32,'']],false,2.326,milk)
  if(name==='B'){
    lights(g,panes,[1.373,0],[3.98,0],3,.114,2.375,.064,milk,false)
    for(const [x,X] of [[0,1.374],[3.98,a],[b,w]])front.bar(x,X,-.046,3.116,0xd0af80,.214,-.106)
    front.bar(1.359,4.006,2.379,3.118,0xd0af80,.215,-.11)
    front.bar(1.361,3.981,-.011,.118,0xa9957c,.219,-.11)
    front.bar(1.37,3.987,1.922,1.976,milk,.112,-.063)
    front.bar(4.521,4.948,1.316,1.772,0x717372,.174,.094)
    front.bar(4.548,4.919,1.339,1.748,milk,.155,.138)
    front.bar(4.254,5.114,.789,.885,metal,.43,.059)
    front.bar(4.572,4.743,.062,.829,metal,.133,.243)
    front.bar(4.256,5.107,.897,.949,milk,.374,.079)
  }
  ceiling(g,w/2,-d/2,w,d,H,white,2.874,false)
  k.threshold(q(entry,0),g.angle,2.312)
  k.passage('Diligentia '+name+' · ground-floor lobby',q(entry,1.079,-.103),q(entry,0),q(entry,-4.169))
  return {front,g,panes}
}

function machines(f){
  const {post}=f
  for(let i=0;i<3;i++){
    const x=i*.961,c=[0x202532,0x943e41,0x2e333c][i]
    post(x,0,.935,.788,.017,2.174,c)
    post(x,.409,.792,.083,.331,2.03,0xf6f4e9)
    for(let j=0;j<5;j++)for(let a=0;a<4;a++){
      const y=.547+j*.292
      post(x-.277+a*.181,.472,.132,.112,y,y+.213,[0xc36a34,0x326482,0x539573,0xd9af42][(a+j*i+i)%4])
    }
    post(x,.43,.636,.111,.063,.219,0x18171d)
  }
}

export function bLobby(s){
  const {k}=s
  k.art.area('Diligentia · B foyer',.827)
  const {front,g,panes}=foyer(s,-19.559,-45.371,0,13.55,12.073,.396,9.341,'B')
  const {post,q}=g
  raised(front,'B',11.98,12.731,1.093,1.972,.145,.087,0xfffdf7,0xb3b2af)
  front.bar(5.409,11.403,2.491,3.074,0xe8ae46,.184,-.045)
  front.sign(5.489,9.019,2.583,3.019,'Diligentia College','',{fg:'#fffaea',font:'700'},.162)
  front.sign(9.074,11.357,2.518,2.837,'Our Second Home','',{fg:'#fff5dc'},.163)
  post(6.782,-.045,13.522,.307,3.013,3.076,0xd0af80,0xd0af80,0,true)
  // Open the inner return beside the desk towards the green doors.
  post(.644,-11.977,1.241,.209,-.017,3.062,white)
  post(8.482,-11.977,10.248,.209,-.017,3.062,white)
  const side=edge(g,[1.229,-11.92],[3.376,-11.92])
  side.bar(.019,2.163,2.351,3.024,white,.223,-.172)
  side.sign(.053,2.071,2.389,2.659,'活动室    2F ↑','',{bg:'#355749',fg:'#fff7e7'},.083)
  for(const x of [1.285,3.339])post(x,-11.944,.098,.236,.016,2.375,green)
  k.passage('Diligentia B · from colonnade',q(9.341,6.264,-.287),q(9.341,1.079,-.103))
  k.passage('Diligentia B · lobby to stair',q(2.39,-4.171),q(2.39,-9.452),q(2.39,-13.168))

  for(const x of [.066,13.469]){
    lights(g,panes,[x,-11.91],[x,-.132],10,.212,2.741,.078,milk)
    post(x,-6,.149,11.889,-.041,.208,milk)
  }
  // Facing back into the sunlit corner: a long bank of letters,
  // stepped oak slats, small downlights and the freestanding sign.
  const slats=edge(g,[.389,-.074],[.389,-6.527])
  slats.bar(.019,6.465,-.022,2.728,0xb08554,.314,-.255)
  for(let j=0;j<65;j++){
    const x=.073+j*.098
    slats.bar(x,x+.058,2.314+.256*Math.sin(x*4.914),2.71,0x74472e,.107,.051)
  }
  for(let j=0;j<4;j++){
    const x=1.128+j*1.184
    slats.sign(x-.074,x+.542,.729,2.069,['修己以善群','力行致良知','博文約禮','薪火相傳'][j],'',{fg:'#3f3429',vertical:true,serif:true},.104)
    g.diffuser(.994,-x-.298,2.672,.119,.121,2.473,2.531,.54)
  }
  post(4.89,-.923,6.291,.472,.038,.413,0x2b3878)
  const art=edge(g,[8.029,-1.169],[1.762,-1.169])
  raised(art,'DILIGENTIA',.114,6.157,.414,1.243,-.226,.166,0x234d83,0xd7e5d8)
  art.sign(.275,6.002,.067,.359,'學勤書院　DILIGENTIA COLLEGE','',{fg:'#fff5d4'},.047)
  pot(g,1.426,-.562,.82)
  pot(g,7.835,-2.119,1.097)
  post(6.412,-8.622,4.444,3.799,2.556,2.774,0xdeba77,white,0,true)
  post(4.594,-9.852,2.496,.33,-.044,2.733,oak)
  reception(room(g,6.244,-7.681),'B')
  pot(g,4.084,-7.654,1.416)
  pot(g,3.741,-7.19,.715)
  aircon(g,6.385,-8.514,2.512)
  machines(room(g,12.791,-7.72,pi/2))
  lobbyEnd(room(g,10.573,-8.288),panes,white)
  k.passage('Diligentia B · hall to front desk',q(9.34,-4.171),q(9.34,-6.335),q(6.198,-6.335))
  k.passage('Diligentia B · gallery',q(9.34,-4.171),q(2.39,-4.171))
  k.flush('Diligentia B · reception and carved wall')
  const street=entranceGlass(k,panes,'Diligentia B · ground-floor lobby glass')
  street.material.userData.exteriorTint=.946
  k.art.area('Diligentia')
}

export function cLobby(s){
  const {k}=s
  k.art.area('Diligentia · C foyer',.591)
  // Front face looks into the yellow arch; the deep side windows
  // face back to the street. Keep the entrance outside the bridge span.
  const {g,front,panes}=foyer(s,-40.712,.814,-pi/2,8.208,8.797,.134,3.094,'C')
  const {post,q}=g
  for(const [a,b] of [[.02,1.91],[4.283,6.891],[8.061,15.314]]){
    front.bar(a,b,-.031,2.846,0xe7aa3e,.195,-.088)
  }
  front.sign(.173,1.709,1.18,2.378,'C','',{fg:'#fff9ed'},.15)
  post(7.72,-.039,15.21,.274,2.652,3.047,0xe7aa3e)
  post(7.695,-8.691,15.308,.176,-.036,3.014,0xaba59a)
  // At the back of the foyer leave a passage to the second floor.
  post(8.213,-1.441,.163,2.873,-.031,2.954,white)
  post(8.213,-7.047,.163,3.259,-.031,2.954,white)
  post(8.213,-4.134,.182,2.599,2.379,2.954,white)
  const route=edge(g,[8.098,-8.615],[8.098,-.013])
  route.sign(3.531,5.369,2.413,2.661,'2F    活动室  ↑','',{bg:'#31584a',fg:'#fff9e8'},.057)
  const street=edge(s,[-49.486,.817],[-40.857,.817])
  for(let i=0;i<3;i++){
    const a=i*2.876+.182
    street.reveal(a,a+2.344,.682,2.456,.18,0xa6c0c4,milk,3)
    street.panel(a+.421,a+1.337,.62,2.904,'airScreen',.341)
  }
  post(.046,-4.365,.099,8.731,-.032,2.962,0xe0dccb)
  const entries=edge(g,[0,-8.548],[8.205,-8.548])
  entries.bar(.476,1.677,.016,2.319,0xb27f55,.062)
  entries.bar(.569,1.586,.056,2.242,0xc88e5b,.081,.034)
  entries.bar(1.376,1.545,.89,.942,frame,.103,.083)
  entries.sign(1,4.099,2.309,2.609,'Diligentia College Bulletin Board','',{fg:'#fff7e8'},.109)
  const badge=edge(g,[0,-8.401],[7.655,-8.401])
  badge.sign(.814,1.367,1.293,1.863,'福','',{bg:'#b52520',fg:'#e7b234',serif:true},.039)
  for(const j of [0,1]){
    const u=1.85+j*1.339
    entries.bar(u,u+1.289,.541,2.172,0xbd9d69,.071,.002)
    entries.panel(u+.026,u+1.262,.583,2.146,j?0xc78323:board,.092)
    bulletin(entries,u+.094,.588,1.113,.115,2+j)
  }
  reception(room(g,1.979,-6.394),'C')
  const f=room(g,5.971,-5.179)
  lobbyEnd(f,panes,0x85a4ab)
  pot(g,7.538,-1.126,1.182)
  post(1.154,-1.32,.177,1.186,.208,1.921,0x663c36)
  k.passage('Diligentia C · from passage',q(3.094,6.679,-.05),q(3.094,1.079,-.103))
  k.passage('Diligentia C · from foyer to stair',q(3.098,-3.718),q(6.727,-3.718),q(7.46,-4.064),q(9.228,-4.064))
  k.passage('Diligentia C · registration',q(3.098,-4.165),q(2.195,-5.167))
  k.flush('Diligentia C · notice boards and front desk')
  entranceGlass(k,panes,'Diligentia C · vestibule')
  k.art.area('Diligentia')
}
