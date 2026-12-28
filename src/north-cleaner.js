// B1, looking east from the turn at the last window (VR 278).
// The axes follow the tile joints. Positive x is the glazed side of
// the hall. Negative z goes through the door and up to the counter.
import {room} from './community-rooms.js'
import {edge,metal,milk} from './envelope.js'
import {pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {washHall,serviceFloor,washSill,washLeft,washRight,touchDown} from './service-bay.js'
import {courtInset} from './north-levels.js'
import {interior,lining,plaster,trim,closed,light,pair,switches} from './service-passage.js'
import {onWall} from './service-prints.js'
const pane=0x293136,stainless=0xaaa8a8,handle=0x292630,oak=0xb48a53
const ceiling=3.201,corner=2.344,entry=-1.126,base=-2.971,back=-4.721
const [cx,cz]=washHall,glaze=washSill-cz,begin=touchDown-cz
const from=cx-courtInset-washLeft,to=cx-courtInset-washRight

function window(s){
  const {k,post,q}=s,panes=[]
  const jambs=[from,1.311,.563,-.243,-1.153,-2.133,-3.123,-4.102,to]
  // The transom is above the corridor ceiling. There is no opaque
  // backdrop here. From the freestanding poster the two rooflines
  // visible across the street are rendered by the campus itself.
  for(const [j,v] of jambs.entries()){
    post(glaze,v,.124,.084,.002,ceiling+.032,pane)
    if(!j)continue
    const a=jambs[j-1]
    panes.push([q(glaze,v,.06),q(glaze,a,.06),q(glaze,a,ceiling),q(glaze,v,ceiling)])
  }
  post(glaze,(from+to)/2,.144,from-to,.012,.086,pane)
  post(glaze,(from+to)/2,.135,from-to,ceiling-.053,ceiling+.118,pane)
  const z=(from+to)/2
  for(const y of [.081,.864])post(.936,z,.063,from-to,y-.024,y+.023,pane)
  for(let j=0;j<40;j++)post(.93,from-(j+.5)*(from-to)/40,.033,.029,.032,.868,pane)
  // The roller shade stops just above the rail inside the shop.
  for(let j=0;j<3;j++){
    const v=-1.273-j*1.169
    post(.839,v-.553,.048,1.135,.919+j*.091,3.152,j===1?0x978f97:0xa39ca3)
    post(.828,v-.551,.064,1.146,.913+j*.091,.96+j*.091,0xb7b2b5)
    for(let i=0;i<7;i++)post(.813,v-.067-i*.161,.014,.063,1.179,3.16,0xaaa2aa)
  }
  entranceGlass(k,panes,'B1 · laundry street window')
}
function springPoster(s){
  const stand=edge(s,[.596,-.129],[.596,.247])
  const {post}=stand.l
  post(.188,-.165,.38,.358,.007,.046,trim)
  for(const x of [.059,.189,.318])post(x,-.034,.036,.042,.027,1.365,handle)
  post(.188,0,.374,.032,.85,1.383,handle)
  onWall(stand,'spring',.018,.358,.872,1.362,.019)
}
function notice(s){
  // The right-hand leaf opens into the hall, in front of the blue
  // noticeboard. Both sides of the blade have working clearances.
  const e=edge(s,[.665,-1.112],[.816,-.362]),f=e.l
  e.bar(.002,e.w,.019,2.186,0x88807e,.052,-.024)
  e.bar(.022,.726,1.318,2.061,0x9eafb4,.036,.034)
  e.panel(.03,.713,1.35,2.006,0xd8d7cc,.076)
  e.sign(.028,.72,1.942,2.065,'公 告 栏','',{bg:'#09549c',fg:'#f6fbff'},.086)
  e.bar(.022,.726,1.307,1.337,0x175699,.016,.064)
  for(let j=0;j<3;j++){
    const x=.051+.217*j
    e.panel(x,x+.197,1.352,1.628,0xf4f2e9,.081)
    for(let n=0;n<6;n++){
      const u=x+.021+(j===2?.03*(n%2):0)
      e.panel(u,x+.176,1.57-.031*n,1.574-.031*n,j===2?0x508497:0x736b68,.085)
    }
  }
  for(const side of signs){
    const z=side*.043
    f.post(.68,z,.066,.046,.873,1.131,handle)
    f.post(.606,z*1.8,.206,.053,1.004,1.046,handle)
    f.post(.677,z*1.6,.023,.022,.933,.966,0xc7a15b)
  }
}
function doorway(s){
  const {k,post,q}=s
  post(-.844,entry,.101,.164,.012,2.34,stainless)
  post(.676,entry,.127,.166,.012,2.387,stainless)
  post(-.08,entry-.048,1.521,.185,2.204,2.332,stainless,stainless,0,true)
  post(-.083,entry-.143,1.39,.154,2.177,2.216,0x474243,stainless,0,true)
  post(-.08,entry-.032,1.514,.172,2.254,2.267,0x767375)
  post(-.08,entry-.041,1.522,.176,2.313,2.329,0xcac9cc)
  post(-.079,entry-.195,1.879,.158,2.324,ceiling,0xcddbe2)
  post(.853,entry,.241,.169,.018,2.354,plaster)
  const e=edge(s,[-1.236,-1.19],[.953,-1.19])
  e.bar(0,e.w,2.336,ceiling,0xbedbe3,.072,-.064)
  onWall(e,'laundry',.005,e.w-.006,2.351,3.034,.051)
  post(-.048,-1.203,.515,.145,2.128,2.184,trim)
  post(-.052,-1.123,.483,.037,2.133,2.182,metal)
  for(const x of [-.189,.082])post(x,-1.103,.177,.014,2.142,2.169,handle)
  s.patch(-.084,-1.223,1.433,.263,'limestone',.018)
  post(-.867,-1.154,.21,.142,.002,2.175,0x827c7a)
  post(-.789,-1.093,.074,.208,.028,2.153,0x928785)
  for(const y of [.217,1.786])post(-.741,-1.095,.029,.051,y,y+.121,metal)
  notice(s)
  k.threshold(q(-.055,entry,.014),s.angle,1.314)
  k.passage('Cleaners · metal frame',q(-.06,-.373),q(-.06,-1.821))
}
function garments(s){
  const {post}=s
  const drawers=edge(s,[-1.388,-4.105],[.546,-4.105])
  const shade=0x876035,oakLight=0xb48755
  post(-.362,-4.653,2.13,.107,.005,3.221,shade)
  for(const u of [-1.431,-.502,.573])post(u,-4.398,.042,.566,.03,3.176,oakLight)
  for(const h of [.115,.778,1.121,1.491,1.89,2.164,2.971])post(-.417,-4.396,2.03,.583,h,h+.03,oakLight)
  const cloth=[0xded5c5,0xc2958c,0xa9b0b1,0xc2b5a2,0xaba789,0x777280]
  for(let j=0;j<4;j++)for(let i=0;i<(j===1?7:4);i++){
    const x=-1.286+i*.235+.023*Math.sin(i*1.314+j),v=-4.256+.051*Math.cos(7*i+j)
    const bottom=[.815,1.164,1.532,1.937][j]
    const h=bottom+.154+.08*Math.sin(i*7+j*3)**2
    for(let a=0;a<3;a++)post(x+.019*(a-1),v,.198,.313,bottom+a*.067,h-.068*(2-a),
      cloth[(i+2*j+a)%cloth.length],milk,.109*Math.sin(i+a))
    post(x,v+.16,.177,.028,h-.136,h-.045,0xe7e4d5)
    if((j+i)%3)post(x+.034,v+.192,.072,.024,h-.125,h-.013,0xc58291)
  }
  const door=edge(s,[-2.419,-4.086],[-1.462,-4.086])
  door.bar(.004,.949,-.003,3.17,oak,.54,-.521)
  for(const v of [0,.467,.918])door.bar(v,v+.024,.101,3.149,shade,.023,.023)
  for(const y of [.059,.901,3.106])door.bar(.008,.946,y,y+.04,0x9a754b,.012,.026)
  // Hanging illuminated list in front of the cubbies.
  drawers.bar(.003,drawers.w,.989+1.151,3.142,trim,.049,.058)
  onWall(drawers,'menu',.031,drawers.w-.025,2.161,3.105,.109)
  for(const x of [-1.094,.19])post(x,-4.036,.019,.022,3.108,3.425,handle)
}


function counter(s){
  // The older oblique photograph also resolves the black screen
  // and a row of standing books on the shelf at the right.
  const {post}=s
  post(.047,-3.907,.237,.227,.763,1.306,trim)
  post(.067,-3.931,.644,.083,1.096,1.516,0x211d24)
  post(.067,-3.885,.592,.017,1.121,1.49,0x302f34)
  for(let i=0;i<9;i++){
    const x=-.413+i*.079,y=1.745+.093*Math.sin(i*5.37)
    post(x,-4.205,.067,.243,1.523,y,[0x9d8470,0xa67455,0xa6aeb8,0x427993,0x47607c][i%5])
    post(x,-4.078,.059,.007,y-.077,y-.046,0xede8dd)
  }
  const e=edge(s,[-.992,base],[.823,base])
  e.bar(.002,1.813,.026,.987,0xb3b2ac,.505,-.501)
  e.bar(-.024,1.829,.991,1.041,0xe8e7df,.618,-.56)
  onWall(e,'services',.013,1.814,.066,.969,.011)
  post(.374,base-.188,.507,.254,1.039,1.065,handle)
  post(.369,base-.218,.065,.062,1.062,1.273,metal)
  post(.381,base-.216,.738,.054,1.212,1.493,handle)
  for(let i=0;i<3;i++){
    const x=.019+i*.219
    e.panel(x+1.027,x+1.224,1.19,1.512,0xf5efe3,-.175)
    for(let j=0;j<5;j++)e.panel(x+1.052,x+1.194,1.471-j*.034,1.48-j*.034,0x605650,-.17)
  }
  post(-.219,-3.147,.111,.163,1.049,1.112,0xc83520)
  // Yellow line perpendicular to the desk. The last two characters
  // on the edge of the south face are also visible on the down face.
  const c=-1.057
  s.patch(c,-2.231,.177,1.47,0xefbc2b,.009)
  const tape=s.k.art.illustration('Cleaners · queue line',164,720,(ctx,w,h)=>{
    ctx.fillStyle='#efc525';ctx.fillRect(0,0,w,h)
    ctx.fillStyle='#211813';ctx.font='bold 92px sans-serif';ctx.textAlign='center'
    for(const [j,ch] of [...'请黄线外等候'].entries())ctx.fillText(ch,w/2,96+115*j)
  })
  tape([[c-.086,-2.932],[c+.086,-2.932],[c+.086,-1.514],[c-.086,-1.514]].map(p=>s.q(...p,.013)))
}
function ceilingDetails(g){
  const {post,q,k}=g
  for(const x of [-.433,.647])column(g,x,.611,.055,3.176,3.209,milk,9,.085,true)
  column(g,.639,.615,.093,3.153,3.197,0xc0babc,12,.096,true)
  column(g,.639,.615,.047,3.094,3.156,0x191718,10,.078,true)
  light(g,-.391,-.741,ceiling,.042,.819)
  light(g,-.452,1.619,ceiling,.041,.519)
  // The shop has a separate dark soffit and a linear task light.
  post(-1.252,-2.888,4.488,3.723,3.341,3.608,0x443d38,0x41392f,0,true)
  for(let i=0;i<7;i++){
    const u=.713-i*.529
    post(u,-2.922,.477,3.484,3.167,3.359,i===1?0x17181a:0x82634b,0x6d5945,0,true)
    if(i===4)post(u,-2.937,.044,3.453,3.131,3.167,0xfff9ed,milk,0,true)
    if(i%2)light(g,u,-2.044,3.163,.081,.696)
  }
  beam(k,q(-1.263,-3.91,3.202),q(.375,-3.91,3.202),.047,.046,0x161616)
}
function waitingHall(s){
  const {k,q,post}=s
  const height=ceiling
  // Keep a separate lining to the small shop at the turn in the hall.
  const pts=[[-3.502,entry],[-3.502,back],[glaze,back],[glaze,entry]]
  k.region?.(s,pts,[],0)
  post((-3.502+glaze)/2,(entry+back)/2,glaze+3.502,entry-back,-.272,-.015,0xbeb9a8)
  k.art.floor('serviceFloor',pts.map(p=>q(...p)),pts.map(([x,z])=>[x+.297,z-.271]),0xe8e7e1,true)
  post(-3.545,-2.926,.107,3.712,-.105,3.38,plaster)
  post(-1.257,back-.057,4.635,.145,-.06,3.408,plaster)
  interior(s,begin,glaze,entry,corner,height,[-.297,.271])
  lining(s,[begin,entry],[-.823,entry],height)
  const wall=lining(s,[.454,corner],[begin,corner],height)
  const pier=lining(s,[glaze,1.536],[.455,1.536],height)
  lining(s,[.455,1.536],[.455,corner],height)
  post(.724,1.93,.534,.746,.024,3.237,plaster)
  closed(s,[-3.831,entry],[-1.735,entry],height,1.469)
  // Two crimson fittings and a warm cove interrupted at the corner.
  wall.bar(.009,wall.w-.001,3.021,3.167,0xffe2a1,.212,.002,0xffebc1,true)
  wall.bar(.002,wall.w-.015,3.086,3.209,plaster,.381,.195,plaster,true)
  wall.bar(.891,1.003,2.398,2.525,0x82221c,.054,.021)
  wall.bar(.939,.959,2.428,2.461,milk,.009,.077)
  switches(wall.l,.955,.031,1.387)
  for(let i=0;i<5;i++){
    const x=-1.374-i*2.635
    k.fixture(q(x,2.123,3.006),null,2.718,2.819,.672)
    for(const z of [-.442,1.292])light(s,x-1.033,z,height,.048,.517)
  }
  for(const u of [-3.961,-7.884,-11.802])column(s,u,.549,.091,3.168,3.244,0xc1bdb5,12,.094,true)
  pier.bar(0,pier.w,3.069,3.244,plaster,.189,-.083)
  const portal=edge(s,[begin,corner],[begin,entry])
  portal.bar(0,1.044,.017,height,plaster,.154,-.033)
  portal.bar(2.876,3.477,.017,height,plaster,.154,-.033)
  pair(s,[begin,1.312],[begin,-.542],height,2.363,-1)
}
export function cleaners(l){
  const s=room(l,cx,cz,pi/2,serviceFloor)
  waitingHall(s)
  window(s)
  springPoster(s)
  doorway(s)
  ceilingDetails(s)
  garments(s)
  counter(s)
  s.k.passage('Cleaners · from corridor double doors into laundry',
    s.q(begin,.417),s.q(-8.336,.417),s.q(-2.316,.417),s.q(-.075,.098),
    s.q(-.075,-1.145),s.q(-.075,-2.181))
  s.k.flush('Cleaners · cabinets, cloth bags, poster and queue stripe')
}
