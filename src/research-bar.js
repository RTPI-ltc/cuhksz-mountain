// The two elevations of the corner bar come from neighbouring cube faces
// of the same panorama (67). Their skirting lines meet the window grid at
// approximately 45 degrees, independent of the orientation of the pillars.
import {signs,pi} from './site.js'
import {milk,frame,metal} from './envelope.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {supplies} from './coffee-bar.js'
import {cafePanel} from './cafe-art.js'
import {pastry} from './cafe-equipment.js'
import {handoff,attendant} from './handoff.js'
const charcoal=0x302928,linen=0xf1d6a6,oak=0x98603c,ivory=0xfff8de

function menu(s,x,z,y,w,h,n){
  const {post}=s
  for(const m of signs)post(x+w*.398*m,z,.022,.021,y+h-.026,3.617,frame)
  post(x,z,w,.089,y,y+h,charcoal)
  cafePanel(s,x,z+.049,w-.027,[y+.016,y+h-.017],n)
}
function brew(g){
  const {post}=g
  // The coffee urns in the long rear run and the lower open shelves
  // remain visible above the ledge at eye level.
  post(1.208,-2.681,7.016,.151,.014,3.687,0x7c6650)
  g.panel([-2.264,-2.596],[4.675,-2.596],1.054,3.414,'beech',0xbaa68a)
  post(1.197,-2.24,7.016,.71,.01,1.015,0x79716a,charcoal)
  post(1.214,-2.251,7.042,.768,1.014,1.078,frame)
  post(1.208,-2.533,7.026,.142,3.049,3.102,0x393230)
  for(let i=0;i<8;i++){
    const x=-1.627+.801*i
    g.diffuser(x,-2.431,3.033,.679,.038,2.144,2.868,.721)
    post(x,-2.273,.398,.498,1.073,1.238,frame)
    post(x,-2.361,.391,.359,1.155,1.583,i%3?0x655548:0x382d29,metal)
    post(x,-2.171,.337,.081,1.361,1.49,charcoal)
    column(g,x,-2.342,.131,1.583,1.744,0x573a2c,9,.172)
    column(g,x,-2.342,.175,1.744,1.776,0x242321,9)
    column(g,x,-2.034,.057,1.112,1.271,milk,8,.068)
  }
  for(let j=0;j<3;j++){
    const x=-.22+j*.283
    column(g,x,-.733,.069,1.042,1.432,0x673f2c,9)
    column(g,x,-.733,.071,1.12,1.284,linen,9)
    column(g,x,-.733,.071,1.433,1.51,0x734433,8,.026)
    post(x,-.711,.026,.106,1.51,1.547,milk)
  }
}
function suspended(f){
  const {k,q,post}=f
  menu(f,-2.287,-.694,2.041,.612,.477,11)
  menu(f,-1.683,-.694,2.041,.605,.477,11)
  menu(f,-1.091,-.694,2.041,.594,.477,11)
  for(const [i,n] of [11,8,3].entries())menu(f,.098+.65*i,-.736,2.084,.652,.541,n)
  post(1.32,-1.473,7.427,.506,3.331,3.687,0xd9cdbd,0xe9dcc6,0,true)
  post(.706,.258,8.207,.071,3.275,3.327,metal)
  for(let j=0;j<13;j++){
    const x=-2.809+j*.575
    post(x,.26,.021,.024,3.307,3.719,metal)
    beam(k,q(x,.265,3.282),q(x,.143,3.143),.091,.089,milk)
    f.diffuser(x,.155,3.121,.072,.064,2.179,2.971,.558)
  }
}
export function researchBar(s,panes){
  const f=room(s,308.86,47.964,-pi*.75)
  const {k,post,q}=f
  const a=-1.084,b=4.913
  post((a+b)/2,-.409,b-a,.816,.009,.967,oak)
  // Light from the strip under the stone lip falls off over a few cm,
  // well inside a sample of the campus light field.
  const lightWood=k.art.illustration('Research A · backlit counter front',1024,160,g=>{
    const grad=g.createLinearGradient(0,0,0,160)
    for(const [y,t] of [[0,'#fffbc3'],[.06,'#ffc581'],[.21,'#d59156'],[1,'#914525']])grad.addColorStop(y,t)
    g.fillStyle=grad;g.fillRect(0,0,1024,160)
    for(let j=0;j<805;j++){
      const x=(j*37.4253)%1024
      g.fillStyle=j%3?'#74371912':'#eeb68c16'
      g.fillRect(x,21+j%33,.48+(j%7)/5,26+j*13%136)
    }
  })
  lightWood([q(a,.006,.103),q(b,.006,.103),q(b,.006,.948),q(a,.006,.948)])
  for(let i=0;i<20;i++){
    const u=a+i*.297
    post(u,.008,.009,.011,.116,.951,0x81582e)
  }
  post((a+b)/2,-.378,b-a+.008,.8,.016,.124,charcoal)
  post((a+b)/2,-.454,b-a+.017,1.067,.943,1.047,charcoal,charcoal,0,true)
  for(let i=0;i<7;i++){
    f.diffuser(a+.43+.849*i,.063,.944,.831,.038,1.53,.892,.846)
  }
  pastry(f,-2.146,-.059,2.085,.012,1.526,panes,4,.332)
  lightWood([q(-3.191,-.011,.081),q(-1.1,-.011,.081),q(-1.1,-.011,.326),q(-3.191,-.011,.326)])
  post(-2.146,-.021,2.089,.078,.011,.114,charcoal)
  f.diffuser(-2.146,.009,.331,2.089,.042,1.201,.367,.74)
  post(-2.127,-.531,.785,.203,1.531,1.746,frame,metal)
  f.sign([-2.502,-.418],[-1.753,-.418],1.556,1.728,'本日精选','',{bg:'#eee6dc',fg:'#386657'})
  // Equipment is clear of both the accessible serving ledge and the
  // two customer aisles at the end of the refrigerated display.
  supplies(room(f,1.41,-.178,0,-.171))
  brew(f)
  suspended(f)
  for(let i=0;i<10;i++){
    const x=3.018+.163*i,h=1.331+i%3*.08
    column(f,x,-.516,.054,1.043,h,linen,10,.069)
    column(f,x,-.516,.075,h,h+.014,i%2?frame:ivory,10)
  }
  post(-.493,-.419,.38,.338,1.048,1.109,charcoal)
  post(-.493,-.46,.075,.088,1.082,1.262,metal)
  post(-.493,-.462,.422,.082,1.218,1.543,charcoal)
  post(-.493,-.414,.372,.022,1.246,1.515,0xaabfc7)
  post(-.491,-.394,.25,.021,1.327,1.35,0x378385)
  attendant(f,-.384,-1.268,4,.077,.011)
  attendant(f,3.517,-1.261,5,-.168,.011)
  handoff(f,22,.529,-.076,1.047,{turn:true,side:-1,view:{rise:.631,spread:1.023,back:1.83,zoom:.5}})
  for(const v of [.628,1.109])
    k.passage('Café · retail aisle',q(-2.423,v,.012),q(2.693,v,.012))
  return f
}
