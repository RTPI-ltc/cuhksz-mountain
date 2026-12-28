// Coffee return of the lower bookstore. The two faces of the illuminated
// canopy, the counter, two rows of pendants and back wall appear in 155b.
import {site,pi,signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {chair} from './hall-furniture.js'
import {pickupCounter} from './retail-counter.js'
import {column} from './spatial.js'
import {pot} from './quadrangle-shops.js'

const wood=0x955c35,oak=0xb57a4b,black=0x292322,light=0xfff9e4,gold=0xd1a26b
const cream=0xf5ecdb,maroon=0x764133

function lamp(f,u,v,h){
  f.post(u,v,.019,.019,h+.088,4.204,black)
  column(f,u,v,.061,h+.169,h+.294,black,10,.039)
  column(f,u,v,.193,h+.071,h+.219,black,16,.051)
  column(f,u,v,.211,h,h+.082,black,16,.193)
  column(f,u,v,.191,h-.015,h+.018,light,16,.191,true)
  f.diffuser(u,v,h-.025,.284,.284,3.196,h-.213,1.296)
}

function reading(f){
  const {post}=f
  for(const [i,x] of [1.213,-.536].entries()){
    for(let j=0;j<3;j++){
      const z=[6.681,9.194,12.277][j]
      post(x,z,.861,1.153,.697,.766,wood,oak)
      for(const m of signs){
        chair(f,x,z+.752*m,m>0?0:pi,wood,true)
        for(const n of signs)post(x+.326*n,z+.473*m,.052,.051,.002,.703,wood)
      }
      if(i!==j){
        column(f,x-.197,z+.063,.052,.767,.912,milk,8,.068)
        column(f,x-.197,z+.063,.062,.909,.919,maroon,8)
        post(x+.129,z,.245,.354,.769,.819,[gold,maroon,cream][j],cream,.042)
      }
    }
    for(let j=0;j<4;j++)lamp(f,x,4.719+j*2.451,2.723)
  }
  for(const z of [6.219,9.974,12.356])lamp(f,-2.697,z,2.63)
  const back=edge(f,[2.023,13.481],[-3.599,13.481])
  back.panel(0,back.w,.116,3.478,'limestone',.032,0xf4e9d8)
  back.bar(.009,back.w-.009,3.331,4.163,0x62643d,.247)
  back.bar(1.478,3.842,1.126,2.329,0x63422e,.092)
  const picture=f.k.art.illustration('Uchiyama · reading at dusk',414,203,(c,w,h)=>{
    c.fillStyle='#513228';c.fillRect(0,0,w,h)
    for(let j=0;j<8;j++)for(let i=0;i<4;i++){
      c.fillStyle=['#91553c','#e6ba81','#482918','#653826'][(i+7*j)%4]
      c.fillRect(j*55,17+i*48,39,19)
    }
    c.fillStyle='#dcb584';c.beginPath();c.arc(274,81,48,0,pi*2);c.fill()
    c.fillStyle='#302721'
    for(let j=0;j<4;j++)c.fillRect(19+j*91,0,14,h)
    for(let i=0;i<2;i++)c.fillRect(0,78+i*83,w,9)
  })
  picture([[1.514,1.172],[3.811,1.172],[3.811,2.293],[1.514,2.293]].map(([x,h])=>back.l.q(x,.102,h)))
  // Low bench and a folded umbrella beyond the glazed return.
  post(-3.307,11.019,.542,4.023,.056,.431,wood,oak)
  post(-3.566,11.021,.106,4.017,.419,1.049,0xc9a476)
  for(let i=0;i<2;i++){
    const z=10.277+i*1.957
    post(-2.685,z,.651,1.038,.697,.766,wood,oak)
    column(f,-2.685,z,.06,.007,.703,black,10,.064)
    column(f,-4.593,z,.179,-.024,.06,metal)
    column(f,-4.593,z,.023,.045,2.73,metal)
    column(f,-4.593,z,.191,.823,2.674,cream,8,.037)
  }
  pot(f,-3.23,4.931)
}

export function coffeeRoom(f){
  const {post,diffuser}=f
  // The pickup shelf uses the same elevation and facing as its handoff.
  const bar=site(f.k,[...f.p(3.611,6.242),f.angle+pi/2],f.y())
  pickupCounter(bar,0,0,true)
  post(4.1,8.324,1.79,.549,.003,1.048,0x746c68,cream)
  post(4.638,4.124,1.251,.469,.012,1.093,wood,metal)
  post(5.962,6.221,.849,5.761,.013,1.056,wood,metal)
  post(3.928,7.815,4.69,9.951,2.929,3.58,0xf3d8ae,metal,0,true)
  post(4.132,7.822,4.201,10.043,2.889,2.952,0xd5a76e,oak,0,true)
  const end=edge(f,[6.261,2.869],[1.576,2.869])
  const run=edge(f,[1.576,2.867],[1.576,12.683])
  for(const e of [end,run]){
    e.bar(0,e.w,2.906,3.59,light,.056)
    e.sign(.197,Math.min(1.921,e.w-.116),3.038,3.429,'内山书店','',{fg:'#49291f',serif:true},.067)
  }
  run.sign(2.236,9.339,3.012,3.449,'书籍　·　咖啡　·　文创','',{fg:'#482919',serif:true},.069)
  for(let j=0;j<8;j++){
    const v=3.458+1.227*j
    post(2.076,v,.104,.108,2.863,2.948,light,cream,0,true)
    diffuser(2.076,v,2.857,.171,.172,3.147,2.811,1.233)
  }
  post(4.601,10.94,3.642,4.329,.004,2.946,milk)
  const wall=edge(f,[6.365,3.622],[6.365,8.8])
  wall.bar(0,wall.w,.105,2.964,milk,.091)
  for(let i=0;i<4;i++){
    const x=.084+i*1.266
    wall.panel(x,x+1.194,1.846,2.665,[0xf3e4ce,0xd6a585,0xede2d1,0xdfbeb1][i],.117)
    wall.sign(x+.059,x+1.159,2.404,2.626,['手冲咖啡','拿铁','蛋糕','甜点'][i],'',{fg:'#522d25'},.124)
    for(let j=0;j<5;j++)wall.panel(x+.164,x+.673+(j%2)*.284,1.92+j*.082,1.934+j*.082,maroon,.129)
  }
  for(let i=0;i<9;i++){
    const v=4.059+i*.427
    post(5.703,v,.238,.211,1.057,1.296+(i%3)*.104,[maroon,gold,milk][i%3])
    post(5.571,v,.053,.171,1.121,1.185,light)
  }
  for(let j=0;j<3;j++){
    post(2.557,9.701+j*.861,.486,.854,.026,.816,wood,oak)
    post(2.568,9.701+j*.861,.494,.833,.841,.87,wood,oak)
    post(2.646,9.701+j*.861,.277,.832,.907,1.391,oak,cream)
  }
  reading(f)
}
