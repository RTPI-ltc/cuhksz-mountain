// Teaching Complex D · the kiosk opens onto the upper corridor.
// The customer faces the timber bar. Keep the cross passage free to
// the left, where the round blade sign hangs over the planter seats.
import {handoff,attendant} from './handoff.js'
import {pi,signs} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,metal,frame,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {raised} from './cast-type.js'
import {entranceGlass} from './teaching-halls.js'
import {cafePanel,menuWall} from './cafe-art.js'
import {pastry,cooler,fan,chalkBoards} from './cafe-equipment.js'
const black=0x292422,steel=0x94928d,oak=0x96582a

function overhead(s){
  const {post,k,q}=s
  post(.044,.102,7.629,.626,2.906,4.018,oak,oak,0,true)
  s.panel([-3.769,.419],[3.859,.419],2.94,4.018,'timber',0xf0ceb5)
  post(.044,.406,7.629,.051,2.894,2.937,0x67351a)
  raised({l:s},'會 飲 咖 啡',-3.079,.433,3.143,3.839,.424,.047,white,0xc09b82,700)
  raised({l:s},'Symposium',.945,3.58,3.248,3.691,.424,.039,white,0x9c7865,400)
  for(let i=-3;i<=3;i++){
    const x=.358+i*1.074
    column(s,x,-.124,.091,2.882,2.912,0xe3dacc,14)
    s.diffuser(x,-.124,2.88,.116,.112,3.06,2.74,.912)
  }
  const disk=(offset,r,a)=>q(-4.657+offset,.695+r*Math.cos(a),3.674+r*Math.sin(a))
  for(const side of signs){
    const inner=side*.034,outer=side*.058
    for(let j=0;j<32;j++){
      const a=j*pi/16,b=a+pi/16
      k.quad(disk(inner,.31,a),disk(inner,.31,b),disk(-inner,.31,b),disk(-inner,.31,a),metal)
      k.quad(disk(inner,.31,a),disk(inner,.31,b),disk(outer,.288,b),disk(outer,.288,a),black)
      k.triangle(disk(outer,.288,a),disk(outer,.288,b),disk(outer,0,0),milk)
    }
    const d=room(s,-4.657,.695,side*pi/2)
    d.sign([-.209,.064],[.209,.064],3.53,3.8,'會飲','',{fg:'#ac732a',serif:true})
  }
  for(const h of [3.531,3.809])post(-4.66,.234,.035,.423,h,h+.033,frame)
  for(const x of [-6.159,-4.693,-3.227,-1.761,-.295,1.171,2.637,4.103,5.569,7.035]){
    post(x,2.884,.226,5.89,4.337,4.988,milk,milk,0,true)
    post(x-.264,3.178,.351,.026,4.262,4.289,steel)
  }
  post(.405,2.884,13.45,5.948,4.926,5.014,white,white,0,true)
  for(const v of [.712,.881,2.804,5.076]){
    beam(k,q(-6.281,v,4.169),q(7.126,v,4.169),.059,.066,milk)
    for(const x of [-5.99,-1.687,2.784,6.917])post(x,v,.023,.027,4.186,4.361,steel)
  }
  for(const x of [-5.927,-3.012,2.938,6.765]){
    post(x,3.09,.108,1.566,4.257,4.364,steel,white,0,true)
    s.diffuser(x,3.09,4.248,.077,1.496,5.612,4.188,.663)
  }
}

function corridor(s){
  const {post}=s
  const L=-5.91,R=6.956
  const P=[[-14.924,-.021],[-14.924,6.04],[7.289,6.04],[7.289,-.021]]
  s.k.art.floor('polished',P.map(a=>s.q(...a,.196)),P.map(([x,z])=>[x+1.066,z-3.509]),0xfff2dc,true)
  post(.313,5.852,12.267,.179,.18,5.701,white)
  post(.321,5.746,12.214,.052,.183,.293,steel)
  post(.32,5.752,12.208,.054,1.246,2.439,black)
  cafePanel(s,.318,5.721,12.174,[1.252,2.434],15,true)
  cafePanel(s,-2.124,5.714,.667,[1.342,2.346],5,true)
  for(const [left,right] of [[L,-3.737],[3.765,R]]){
    const x=(left+right)/2,w=right-left
    post(x,-.041,w,.22,.176,5.721,white)
    post(x,.077,w,.033,.184,.293,steel)
  }
  post(0,-.018,7.576,.147,3.837,5.732,white)
  cafePanel(s,-4.367,.083,.663,[1.302,2.272],4)
  for(const x of [-3.691,3.684]){
    post(x,-1.003,.155,2.2,.187,3.819,white)
    post(x,.069,.084,.108,.196,2.926,steel)
  }
  overhead(s)
  // The two sides of the dark circular bench do not meet at the path.
  const x=-10.854,v=3.067
  for(const m of signs)for(let n=-7;n<7;n++){
    const a=(n+.5)*.155+pi/2
    const u=x+2.408*Math.cos(a)*m,z=v+2.408*Math.sin(a)*m
    post(u,z,.457,.379,.193,.612,black,black,a)
    post(u,z,.476,.382,.606,.673,0x72594b,0x916441,a)
  }
  column(s,x,v,.337,.192,.732,milk,16,.439)
  column(s,x,v,.39,.723,.748,0x544135,16)
  s.tree(x,v,1.436,.447,3,.74)
  for(let i=-3;i<=3;i++)for(let j=0;j<9;j++){
    const a=-9.66+i*.897,z=.421+j*.583,h=4.245-(i+j+6)%3*.134
    post(a,z,.008,.008,h,5.118,steel)
    column(s,a,z,.074,h-.069,h+.064,[0x50966a,0xe2bc3c,0x78bd48][(i+j+4)%3],8,.057)
  }
}

export function symposium(e,supplies){
  const s=room(e.l,24.78,0),{post,patch}=s,panes=[]
  s.k.flush('Teaching Complex D · forecourt and brick walls')
  s.k.art.area('Symposium · tiled walk and timber counter',.89)
  corridor(s)
  patch(0,-1.429,7.413,2.935,'sand',.195,0xc6b7aa)
  post(0,-2.197,7.554,.246,.17,3.282,white)
  post(3.567,-1.015,.144,2.096,.168,3.296,white)
  const rear=edge(s,[-3.582,-2.058],[3.592,-2.058])
  rear.panel(-.04,7.143,.2,1.887,'paleBrick',.027)
  menuWall(s)
  post(.012,-1.139,7.398,2.315,2.907,3.994,milk,milk,0,true)
  chalkBoards(s,[-2.953,-1.994,-.51],-1.922,1.912,2.797,.663)
  for(let j=0;j<7;j++){
    const x=-2.949+j*.473
    post(x,-1.735,.045,.332,2.841,2.883,black)
    column(s,x,-1.654,.06,2.746,2.87,frame,8)
    s.diffuser(x,-1.654,2.74,.088,.088,1.639,1.68,1.346)
  }
  for(const x of [-3.156,-2.378,1.368,2.568])s.diffuser(x,-.891,2.899,.153,.129,2.411,2.66,.615)
  post(-.435,-1.752,6.278,.557,.197,1.143,steel,frame)
  fan(s,2.197,-1.732,2.568,-.632)
  for(const x of [-3.39,1.929]){
    post(x,-1.871,.321,.346,1.127,1.559,oak)
    post(x,-1.793,.32,.332,1.587,1.631,black)
  }
  const base=.196,top=1.102
  post(-.118,-.362,4.203,.927,base,1.069,oak)
  s.panel([-2.22,.107],[1.985,.107],.257,1.069,'timber',0xfff1d2)
  post(-.119,-.368,4.251,1.018,1.055,top,black)
  post(-.117,.083,4.204,.058,.193,.267,steel)
  cafePanel(s,.404,.125,.564,[.31,1.046],3)
  supplies(room(s,.312,-.212,0,-.109))
  attendant(s,-.596,-1.169,5,-.008,.199)
  pastry(s,-2.875,-.046,1.269,base,1.526,panes)
  cooler(s,2.862,-.036,1.384,base,2.263,panes)
  entranceGlass(s.k,panes,'Symposium · chilled drinks and pastry case')
  s.k.art.area('East Gate')
  handoff(s,21,-.021,-.017,top,{view:{rise:.734,spread:1.011,back:1.794,zoom:1}})
  s.k.passage('Symposium coffee counter',s.q(-6.312,1.799,.2),s.q(0,1.799,.219),s.q(0,.69,.229))
}
