// Equipment locations in metres, relative to the 276 camera. Left and
// right are from a person facing the free weights, under the cassette.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,frame,metal,milk} from './envelope.js'
import {column,beam,downlight} from './spatial.js'
import {framework,disc,elliptical,barbell,standing,incline,pulley,bench} from './service-training.js'
import {squish} from './dili-common.js'
import {pot} from './sports-fixtures.js'
const dark=0x28252b,band=0x353233,purple=0x7c3070,silver=0xb3b2a5,steel=0x818487
const claret=0x62201e,leather=0x80221f,screen=0x211e28,knob=0xf4c025
const walk=[[.421,1.491,0],[3.236,1.523,-.081],[4.241,1.424,-.081],[5.247,1.325,-.081],
  [6.23,1.138,-.419],[7.172,.722,-.419],[8.115,.305,-.419],
  [9.059,-.113,-.419],[10.003,-.529,-.419],[10.946,-.945,-.419]]
function running(s){
  const {post}=s,b=framework(s)
  post(0,1.062,.845,2.073,.045,.171,dark,band)
  post(0,.99,.689,1.953,.17,.191,0x343133)
  for(const j of signs){
    const x=.398*j
    post(x,1.018,.112,1.993,.112,.228,steel,0x5d5a55)
    post(x,.086,.12,.172,.081,.229,dark)
    post(x,.093,.117,.102,.229,.234,purple)
    for(const u of [-.025,.022])post(x+u,.089,.015,.031,.235,.237,milk)
    post(x,2.044,.129,.106,.075,.176,dark)
    b(x,1.826,.232,x,1.4,1.189,.104,.145,silver)
    b(x,1.784,.263,x,1.369,1.189,.064,.089,steel)
    post(x,1.322,.117,.731,1.128,1.188,dark)
    b(x,.976,1.156,x*.78,.921,1.164,.082,.063,dark)
    b(x*.78,.92,1.163,x*.413,.94,1.238,.054,.058,dark)
    b(x*.46,1.491,1.176,x*.657,1.667,1.437,.127,.069,steel)
    post(.293*j,1.399,.067,.251,1.158,1.194,metal)
    for(let i=0;i<4;i++)post(.284*j,1.329+.047*i,.021,.012,1.194,1.2,i?milk:knob)
  }
  post(0,1.921,.812,.343,.189,.327,dark)
  for(const m of signs){
    b(m*.315,1.437,1.195,m*.261,1.738,1.531,.076,.086,dark)
    b(m*.266,1.732,1.526,m*.122,1.755,1.559,.067,.084,dark)
  }
  post(0,1.419,.749,.382,1.117,1.186,dark)
  b(0,1.421,1.181,0,1.753,1.531,.494,.109,steel)
  b(0,1.41,1.21,0,1.74,1.557,.433,.118,screen)
  b(0,1.495,1.383,0,1.641,1.537,.259,.061,0x2c2128)
  b(0,1.568,1.491,0,1.596,1.512,.106,.038,0xd14439)
  post(0,1.188,.093,.078,1.186,1.23,knob)
  post(0,1.166,.087,.087,1.231,1.25,0xc22324)
}
function row(s,H,wallLight){
  // The row changes direction as it comes around the rear column.
  for(const [x,z,a] of walk)running(room(s,x,z,a))
  const wall=edge(s,[14.681,.734],[6.082,4.029])
  wall.bar(0,wall.w,.013,H+.012,0xf1ecdf,.077,-.086)
  wall.bar(0,wall.w,.015,.113,0x251e22,.051,-.026)
  const straight=edge(s,[6.082,4.027],[2.826,4.027])
  for(const [e,n] of [[wall,5],[straight,2]]){
    for(let i=0;i<n;i++){
      wallLight(e,e.w*i/n,e.w*(i+1)/n,H)
      const x=e===wall?1.76+1.584*i:e.w*(i+.5)/n
      e.sign(x-.183,x+.183,1.727,1.957,'温馨提示','Reminder',{bg:'#632a69',fg:'#ffeeeb'},.025)
      downlight(e.l,x,.366,H,.048,2.231,H-.206,.671)
    }
  }
  wall.bar(.89,1.411,1.265,2.727,0x823324,.03,.013)
  for(let j=0;j<7;j++)wall.panel(.999,1.293,2.473-j*.119,2.489-j*.119,0xe4bc81,.053)
  for(const x of [-1.313,-2.159]){
    const f=room(s,x,2.692,pi)
    elliptical(f,0)
    for(const j of signs)bentHandle(f,j)
  }
}
// Cycling area between the two cylindrical piers and the high windows.
function bentHandle(f,j){
  const b=framework(f)
  b(j*.26,-.122,1.173,j*.22,-.346,1.321,.043,.041,steel)
  b(j*.18,-.33,1.319,j*.249,-.321,1.573,.043,.037,dark)
  b(j*.249,-.321,1.573,j*.156,-.321,1.681,.041,.036,dark)
  b(j*.156,-.321,1.681,0,-.321,1.681,.041,.036,dark)
  b(j*.27,-.138,1.218,j*.214,.624,.172,.054,.073,silver)
}
function bicycle(s){
  const b=framework(s),{post}=s
  for(const z of [-.552,.551])post(0,z,.553,.121,.019,.092,dark)
  b(0,-.526,.092,0,.541,.083,.096,.091,steel)
  b(0,-.539,.107,0,-.396,.921,.09,.065,steel)
  b(0,-.392,.821,0,.383,.418,.087,.073,0xa5321e)
  b(0,-.147,.153,0,.283,1.021,.07,.073,silver)
  b(0,-.413,.843,0,-.541,1.196,.057,.056,steel)
  post(0,-.532,.447,.065,1.149,1.212,dark)
  disc(s,0,-.344,.392,.296,.124,metal,14)
  disc(s,0,-.344,.392,.208,.131,dark,11)
  post(0,.266,.221,.287,.967,1.036,dark)
  for(const i of signs){
    b(i*.208,-.54,1.159,i*.194,-.336,1.26,.045,.045,dark)
    b(i*.116,.051,.296,i*.142,.051,.293+i*.163,.036,.034,metal)
    post(i*.149,.061,.12,.116,.282+i*.163,.336+i*.163,dark)
  }
}
function western(s){
  const {post}=s
  for(const x of [-3.336,-4.471,-5.338]){
    const f=room(s,x,2.433,pi)
    elliptical(f,0)
    f.post(.02,-.236,.242,.157,1.481,1.574,dark)
  }
  for(let i=0;i<4;i++)bicycle(room(s,-6.573-i*1.014,2.392,-.129))
  for(const x of [-9.779,-11.137]){
    const f=room(s,x,-.613)
    f.post(0,0,.157,2.032,.056,.171,steel)
    f.post(0,.389,.388,.367,.172,.327,dark)
    for(const z of [-.772,.929])f.post(0,z,.643,.096,.013,.092,frame)
    disc(f,0,-.725,.383,.266,.237,frame,12)
    beam(f.k,f.q(0,-.855,.31),f.q(0,-.69,.952),.037,.039,metal)
    f.post(0,-.699,.216,.057,.921,1.087,ink)
  }
  const rack=room(s,-5.297,1.377,-.713),b=framework(rack)
  b(0,-.054,.126,0,.489,2.024,.195,.063,dark)
  for(const j of signs){
    b(.114*j,-.067,.184,.114*j,.466,2.033,.041,.061,steel)
    b(0,-.083,.139,.394*j,.782,.048,.044,.042,steel)
  }
  rack.post(0,.29,.246,.153,1.17,1.441,frame)
  post(-1.949,3.968,.156,.032,.409,.536,milk)
}
function stack(s){
  const b=framework(s),{post}=s
  for(const i of signs){
    const u=i*.34
    b(u,-.034,.116,u,.052,1.852,.084,.079,silver)
    b(u,.054,1.861,i*.27,.065,1.956,.085,.092,silver)
    post(u,.035,.119,.448,.033,.15,steel)
    column(s,i*.206,0,.014,.11,1.87,milk,7)
  }
  post(0,.061,.576,.098,1.889,1.966,silver)
  post(0,.04,.612,.201,1.705,1.831,dark)
  post(0,.08,.426,.137,1.697,1.718,metal)
  post(0,-.093,.519,.133,.183,1.693,0x827b65)
  post(0,.033,.293,.133,.147,.978,dark)
  for(let j=0;j<14;j++)post(0,.102,.294,.035,.158+j*.059,.205+j*.059,0x4c4947)
  post(0,.146,.029,.093,.713,.752,knob)
  for(let i=0;i<3;i++)post(.221-.188*i,.152,.119,.017,1.753,1.784,milk)
  post(0,.133,.079,.127,.949,1.708,metal)
}
function cushion(s,x,z,y,w,d,h,paint=claret){
  s.post(x,z,w*.913,d*.887,y-h*.5,y+h*.5,paint)
  squish(s,x,z,y+h*.246,w*1.076,d*1.13,h*.987,paint)
}
function curl(s){
  const {post}=s,b=framework(s)
  stack(room(s,0,0,pi/2))
  for(const i of signs){
    b(0,.248*i,.083,-.848,.298*i,.087,.091,.085,silver)
    b(-.661,.198*i,.136,-.662,.197*i,.834,.055,.06,steel)
    post(-.262,.324*i,.083,.094,.049,.176,frame)
  }
  b(-.848,.294,.084,-.847,-.296,.087,.092,.089,silver)
  b(-.884,-.083,.616,-.438,-.083,.894,.237,.251,leather)
  b(-.891,-.083,.572,-.452,-.083,.842,.308,.09,dark)
  b(-.811,.169,.739,-.362,.169,.803,.094,.084,silver)
  b(-.408,.169,.807,-.516,.524,.481,.061,.072,silver)
  b(-1.394,.493,.551,-.393,.493,.551,.147,.146,claret)
  b(-1.395,.498,.555,-.451,.497,.555,.075,.151,leather)
  post(-.478,.004,.081,.484,.765,.827,dark)
}
function seat(s){
  const {post}=s,b=framework(s)
  stack(room(s,-.439,-.363,-pi/2))
  for(const x of [-.444,.409]){
    post(x,0,.108,1.049,.036,.126,silver)
    b(x,-.412,.081,x,.133,.666,.067,.087,steel)
  }
  b(-.441,.109,.107,.407,.108,.112,.097,.084,silver)
  b(-.416,.12,.506,.421,.129,.494,.113,.11,steel)
  cushion(s,.024,.257,.601,.544,.59,.117)
  b(.261,-.081,.599,.31,-.212,1.152,.36,.088,claret)
  b(.256,-.068,.62,.302,-.189,1.102,.366,.063,leather)
  for(const x of [-.318,.327]){
    b(x,-.083,.84,x,.556,.841,.112,.113,leather)
    b(x,.533,.84,x,.722,.548,.051,.056,silver)
    disc(s,x,.443,.751,.119,.075,steel)
  }
  post(.356,.058,.056,.228,1.093,1.135,dark)
}
function strength(s){
  const {post}=s
  seat(room(s,-.719,-3.813,-.093))
  curl(room(s,1.421,-3.352,-.226))
  incline(room(s,-3.969,-1.372,-1.086),.724,0x242527)
  bench(room(s,-8.894,-3.713,pi/2))
  pulley(room(s,-5.662,-4.338,.551),1)
  standing(room(s,-10.955,-6.093,.114))
  stack(room(s,-1.987,-2.047,pi/2))
  for(const [i,x] of [-3.583,3.471,5.606,7.933].entries())pulley(room(s,x,-6.528,.156),i%2)
  standing(room(s,9.075,-8.213))
  incline(room(s,5.784,-8.652,pi/2),.63,claret)
  for(const [x,z,a] of [[4.59,-3.63,pi/2],[7.311,-4.257,-pi/2],[11.05,-6.184,.516]])seat(room(s,x,z,a))
  // The X-shaped cable station is centred on the mirror.
  const c=room(s,.042,-8.998),b=framework(c)
  for(const j of signs){
    b(0,0,.151,2*j,.043,.118,.123,.132,dark)
    b(0,0,1.482,1.417*j,0,2.254,.107,.073,steel)
    b(1.414*j,0,2.251,.19*j,.014,.491,.02,.019,dark)
    b(1.417*j,0,2.261,1.48*j,.146,1.964,.022,.021,metal)
    b(.437*j,.041,.126,.412*j,.597,.067,.11,.088,dark)
  }
  c.post(0,.031,.417,.256,.138,1.717,frame)
  c.post(0,.17,.241,.073,.133,1.221,0x9d2c1f)
  for(let j=0;j<6;j++)c.post(0,.209,.086,.019,.338+j*.103,.421+j*.103,knob)
  c.post(0,.039,.588,.362,1.696,1.816,dark)
  pot(s,1.834,-9.403,.921)
  for(const x of [-7.582,-5.987]){
    const rack=room(s,x,-6.617,pi/2)
    for(const i of signs)rack.post(i*.539,0,.048,.527,.018,.818,metal)
    for(const y of [.37,.763])barbell(rack,0,0,y,1.477,.51,.128,2)
  }
  post(-11.814,-3.504,.579,.844,.025,.39,frame)
}
export function lingMachines(s,H,wallLight){
  row(s,H,wallLight)
  western(s)
  strength(s)
}
