// Shared access to C207–211. Interior frontages and the open landing
// across from B219 use the same gallery coordinates.
import {room} from './community-rooms.js'
import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {plain} from './muse-study-furniture.js'
import {door} from './muse-events.js'
import {ivory,panelLight,ink} from './muse-common.js'
import {flowerTrough,flowers,clippedTree} from './horticulture.js'
import {column,beam,downlight} from './spatial.js'
import {pot} from './sports-fixtures.js'

const H=3.732,gun=0x35373c
export function galleriesC(t){
  const {k,post,q}=t
  t.patch(-23.491,25.839,12.856,3.031,'lunaTile',.014)
  t.patch(-18.72,18.206,2.614,14.72,'lunaTile',.014)
  t.patch(-16.217,12.842,5.683,1.104,'lunaTile',.013)
  for(const z of [12.764,15.631,18.718,21.666,24.503])panelLight(t,-18.911,z,2.871,.397,.396)
  for(const x of [-28.693,-26.17,-22.743])panelLight(t,x,25.455,2.871,.607,.607)
  post(-18.736,18.882,2.562,14.127,2.88,2.957,ivory,ivory,0,true)
  post(-24.206,25.491,11.356,3.691,2.88,2.972,ivory,ivory,0,true)
  post(-16.282,12.773,5.816,1.445,2.882,2.972,ivory,ivory,0,true)
  const entry=room(t,-13.393,0,pi/2)
  door(entry,'Muse C terrace',12.996,0,1.702,H)
  plain(t,-13.39,10.341,-13.39,12.156,H)
  plain(t,-13.39,13.842,-13.39,14.642,H)
  const along=edge(t,[-20.02,18.354],[-20.02,16.69])
  along.bar(0,1.652,.072,.881,0x898781,.031,.086)
  along.bar(.109,.666,.102,1.922,ivory,.043,.122)
  along.panel(.147,.629,.212,1.812,0xb33421,.168)
  along.panel(.171,.605,.882,1.571,0xe8b444,.173)
  for(let j=0;j<6;j++){
    const x=.202+.184*(j%2),y=.933+.219*Math.floor(j/2)
    along.panel(x,x+.138,y,y+.165,j%2?0x764344:0x195278,.183)
    along.panel(x+.035,x+.104,y+.045,y+.14,0xf0e8d9,.188)
  }
  bridge(t)
  studioTerrace(t)
  hall(t)
  k.flush('Muse C · landing, corridor and wooden terrace')
}

const leaf=[0x698b3c,0x9bb74b,0x456c31,0x84a737]
function shrubs(s,x,z,w,d){
  const {post}=s
  post(x,z,w-.08,d-.08,.018,.139,ink)
  post(x,z,w,d,.108,.518,0x454749,0x53463c)
  for(const j of signs){
    post(x+j*(w/2-.042),z,.085,d,.513,.569,0x565757)
    post(x,z+j*(d/2-.042),w,.085,.513,.569,0x565757)
  }
  s.patch(x,z,w-.09,d-.093,'hedge',.64)
  flowers(s,x,z,w-.041,d-.072,.638,Math.round(w*d*24),leaf)
}
// The ribs form separate folds gathered under a short dark tie. 234l
// has a weighted octagonal foot, with the shaft just behind the glass.
function parasol(t,x,z,gray=true){
  const {k,q}=t
  column(t,x,z,.61,.017,.103,gray?0x3b383b:0x645a55,8,.562)
  column(t,x,z,.047,.103,.237,ink,12)
  column(t,x,z,.026,.224,2.679,0x504c48,10)
  const cloth=gray?[0x6e7482,0x97989f]:[0xc4bfb4,0xf4eee2]
  const rings=[[.865,.257],[1.039,.215],[1.124,.125],[1.274,.149],[1.92,.261],[2.283,.197],[2.422,.119],[2.46,.173],[2.622,.042]]
  const tip=(j,i)=>{
    const [h,r]=rings[j],a=pi*i/10+j*.085,d=r*(i%2?.684:1)
    return q(x+Math.sin(a)*d,z+Math.cos(a)*d,h+(j===0?.071*Math.sin(3*a):0))
  }
  for(let i=0;i<20;i++)for(let j=1;j<rings.length;j++)
    k.quad(tip(j-1,i),tip(j-1,i+1),tip(j,i+1),tip(j,i),cloth[i%2])
  column(t,x,z,.138,1.098,1.144,gray?0x5e6370:0xb3ac9b,12)
  column(t,x,z,.04,2.569,2.673,ink,10)
}
function balustrade(s,a,b){
  const e=edge(s,a,b),w=e.w,count=Math.ceil(w/.156)
  e.bar(0,w,-.077,.112,0x9d9c97,.104,-.054)
  e.bar(0,w,1.033,1.089,gun,.079,-.04)
  for(let i=0;i<=count;i++){
    const x=i*w/count,d=i%8?.012:.021
    e.bar(x-d,x+d,.097,1.057,gun,d*2,-d)
  }
}
function studioTerrace(t){
  const {post,k,q}=t
  post(-21.209,2.632,15.797,1.943,-.36,.01,0xbbbab4,ivory,0,true)
  post(-29.042,8.411,.589,13.394,-.334,.002,0xcbc7bf)
  t.patch(-21.302,3.52,15.889,3.62,'ironwood',.019,0xe4e1e6)
  t.patch(-28.039,10.168,2.605,9.833,'ironwood',.019,0xe2dfe1)
  t.patch(-27.288,19.48,.923,7.875,'ironwood',.017)
  t.patch(-27.617,4.922,3.333,.082,'zinc',.023)
  // The deck turns round the corner window and ends at the stair.
  balustrade(t,[-29.104,1.838],[-13.287,1.838])
  balustrade(t,[-29.11,1.837],[-29.237,15.156])
  balustrade(t,[-27.769,15.073],[-26.77,15.073])
  plain(t,-13.461,1.918,-13.461,10.367,H,0xcac4b6)
  plain(t,-13.436,5.271,-14.082,5.271,H)
  post(-20.214,4.942,1.12,.259,.016,H,ivory)
  post(-20.049,3.431,.347,3.203,3.186,H,ivory,ivory,0,true)
  post(-21.242,5.009,15.367,.171,2.988,H,ivory,ivory,0,true)
  post(-26.647,10.246,.231,10.173,2.953,H,ivory,ivory,0,true)
  post(-13.647,8.375,.489,6.006,2.981,H,ivory,ivory,0,true)
  for(const x of [-19.807,-15.535,-14.241])downlight(t,x,3.777,3.731,.047,2.726,3.41,.59)
  for(const [x,z] of [[-14.336,2.234],[-27.988,7.872],[-28.433,12.685]]){
    const B=[[-.251,-.251],[.251,-.251],[.251,.251],[-.251,.251]]
    const pt=(p,h,s)=>q(x+p[0]*s,z+p[1]*s,h)
    for(let j=0;j<4;j++){
      const a=B[j],b=B[(j+1)%4]
      k.quad(pt(a,.028,.891),pt(b,.028,.891),pt(b,.758,1.604),pt(a,.758,1.604),j%2?0x4b3b34:0x5a473d)
    }
    post(x,z,.833,.833,.747,.829,0x4c3931,0x413530)
    flowers(t,x,z,.751,.754,.941,25,leaf)
    pot(room(t,x,z,0,.582),0,0,.762)
  }
  flowerTrough(t,-28.463,10.364,.849,1.791,.023,{density:16,colors:leaf,dark:true})
  parasol(t,-17.123,3.813)
  for(const x of [-29.067,-20.659,-13.569])post(x,1.914,.042,.044,.034,2.354,gun)
  for(const [a,b] of [[-29.067,-20.659],[-20.659,-13.569]]){
    const p=(n,h=0)=>q(a+(b-a)*n/16,1.915,2.318-.32*Math.sin(pi*n/16)+h)
    for(let j=0;j<16;j++){
      beam(k,p(j),p(j+1),.011,.009,gun)
      if(j%2){
        beam(k,p(j),p(j,-.088),.024,.023,ink)
        beam(k,p(j,-.083),p(j,-.135),.051,.052,0xffedc2)
      }
    }
  }
  k.flush('Muse C · string lights, rail and folded shade')
}
function bridge(t){
  const {post,k}=t
  // Three different views of the same tiled recess. Keep the planters
  // outside the bay: they should be seen through, not across, the sill.
  t.patch(-11.885,23.108,5.763,17.142,'ash',.023,0xf5f5f1)
  for(const z of [14.916,20.711,27.498]){
    post(-12.205,z,.452,.426,.019,H,0x5e5959)
    post(-12.205,z,.451,.448,.053,.158,0x484744)
    downlight(t,-12.447,z+.303,3.031,.073,2.811,2.793,.696)
  }
  for(const [v,V,u] of [[14.633,21.164,-13.796],[21.692,28.997,-14.541]])post(u,(v+V)/2,.467,V-v,2.877,H,ivory)
  post(-12.938,21.79,2.867,14.969,3.082,3.273,0xaaa9a4,ivory,0,true)
  for(const z of [15.553,20.474,26.358])post(-12.716,z,3.191,.259,2.931,3.217,0xc2c1bd,ivory,0,true)
  post(-11.431,21.802,.147,14.97,3.033,3.347,0xc5c1b6)
  shrubs(t,-10.468,16.008,1.085,1.792)
  shrubs(t,-10.247,19.648,1.071,2.732)
  shrubs(t,-10.237,25.672,1.139,4.178)
  for(const z of [20.757,27.409])clippedTree(t,-9.239,z,.977,.036)
  parasol(t,-6.685,15.892,false)
  // Benches on the far side and the stack of silver balls at the
  // parapet are visible in the small opening to the right of 229f.
  for(const z of [18.288,24.11])t.bench(-7.392,z,pi/2)
  for(const [x,z,r] of [[-12.095,30.267,.247],[-12.192,30.302,.235],[-12.056,30.339,.206]]){
    const h=r>.24?.311:r>.227?.751:1.148
    k.revolved(9,16,(j,a)=>{
      const b=(j/9-.5)*pi,D=r*Math.cos(b)
      return [t.q(x+D*Math.sin(a),z+D*Math.cos(a),h+r*Math.sin(b)),j===6?0xdfedf4:j>6?0xb7c7d4:j===5?0x536368:0x8a9196]
    })
  }
  post(-12.132,30.314,.527,.638,.019,.113,0x666462)
  post(-12.525,31.091,4.728,.199,.011,.816,0xa8a498)
  post(-12.525,31.091,4.804,.226,.812,.86,0xd4cfc4)
  post(-14.213,29.911,.229,1.711,.017,H,0x75716b)
  k.flush('Muse C · tiled loggia and planter bays')
}

function hall(t){
  const {post,k}=t
  // Seal the top of the partition returns. Each room still has its own
  // dropped ceiling height and the front door looks through to the landing.
  post(-24.107,25.771,11.734,4.504,2.995,H,ivory,ivory,0,true)
  post(-18.879,20.446,2.383,16.306,3.035,H,ivory,ivory,0,true)
  post(-23.396,15.869,6.726,1.093,.009,H,ivory)
  post(-23.399,15.893,6.727,1.1,.011,.163,0x85817c)
  post(-26.761,15.691,.087,1.794,.021,H,ivory)
  post(-24.247,23.522,8.115,.096,2.863,H,ivory)
  for(const z of [16.684,21.19])post(-15.791,z,3.467,.093,2.874,H,ivory)
  post(-15.447,14.22,4.258,.759,2.843,H,ivory)
  post(-15.561,14.212,4.126,.861,.013,2.849,0xe6e7e2)
  post(-16.531,21.267,2.058,.174,.013,2.88,ivory)
  post(-18.615,27.889,1.008,1.158,.014,H,0xd8d6ce)
  post(-19.063,27.859,1.757,.838,2.714,H,ivory)
  // A shallow gallery from the concert terrace turns towards the stair.
  t.patch(-15.631,13.346,4.529,1.941,'lunaTile',.014)
  t.patch(-15.404,22.068,4.402,1.454,'lunaTile',.014)
  for(const [x,z,w,d] of [[-15.342,13.441,3.873,1.761],[-15.553,22.036,4.437,1.321]])
    post(x,z,w,d,2.884,2.967,ivory,ivory,0,true)
  const alcove=room(t,-14.32,0,pi/2)
  door(alcove,'Muse C loggia',22.16,0,1.256,H,2.574)
  post(-14.309,21.359,.169,.331,.012,H,0x73736e)
  post(-14.398,22.87,.526,.201,.012,H,0x73736e)
  post(-18.146,22.631,.214,.409,.014,H,ivory)
  const label=edge(t,[-13.283,13.816],[-13.283,11.918])
  label.sign(.126,1.57,2.91,3.394,'思廷 C 棟','C207 – C211',{bg:'#34483c',fg:'#f9edd1',serif:true},.083)
  label.bar(.044,1.751,2.838,3.545,ivory,.183,-.156)
  // Grey dado continues past the fire notices and into the recess.
  for(const [a,b] of [[14.624,16.406],[17.656,18.032],[19.601,21.239],[24.276,26.674]]){
    const x=a<22?-17.526:-18.26
    post(x,(a+b)/2,.024,b-a,.013,.867,0x969593)
    post(x,(a+b)/2,.044,b-a,.835,.881,metal)
    post(x,(a+b)/2,.056,b-a,.037,.113,0x646568)
  }
  for(const [a,b] of [[16.492,17.743],[19.523,23.459]]){
    post(-19.943,(a+b)/2,.026,b-a,.009,.881,0x969593)
    post(-19.93,(a+b)/2,.054,b-a,.819,.876,metal)
  }
  // The broad end of the hall meets the stair above the restaurant.
  post(-29.998,25.942,.164,3.451,.015,H,0xe1e1d6)
  post(-24.006,27.376,11.781,.096,.012,H,0xd5d3cc)
  const turn=edge(t,[-18.266,27.281],[-29.97,27.281])
  turn.bar(.467,11.658,.014,.971,0x95978f,.058,.014)
  turn.bar(.467,11.658,.974,1.019,0x67675e,.095,.013)
  turn.sign(2.349,4.761,1.531,1.983,'楼梯　→','1F　北广场',{bg:'#29483a',fg:'#ffedd0'},.024)
  // This is navigation for the reconstructed route, not a transcription.
  turn.sign(9.333,11.451,1.351,2.04,'2F　←　功能房','C207 – C211',{bg:'#345643',fg:'#faefd4',serif:true},.029)
  const guide=edge(t,[-18.266,24.181],[-18.266,27.17])
  guide.bar(.063,2.97,.077,2.881,0x75916c,.086,.009)
  guide.sign(.307,2.462,1.59,2.117,'←　C207 – C211','思廷書院　MUSE COLLEGE',{fg:'#fbf7e6'},.115)
  guide.sign(.422,2.322,1.094,1.484,'←　B 棟平台','',{fg:'#f7fbec'},.116)
  pot(t,-18.886,26.793,.977)
  const frame=edge(t,[-26.1,23.623],[-20.687,23.623])
  frame.bar(.226,4.922,.977,2.026,0x8f714e,.071,.012)
  frame.panel(.288,4.848,1.021,1.984,0xe7d6bb,.092)
  for(let i=0;i<7;i++){
    const u=.42+i*.632
    frame.panel(u,u+.52,1.091,1.886,[0xfafbf6,0x466761,0xa19982][i%3],.094)
    const c=i%3?0xf3e9d2:0x924829
    frame.panel(u+.066,u+.441,1.689,1.756,c,.098)
    for(let j=0;j<6;j++)frame.panel(u+.062,u+.446-.04*((j+i)%3),1.184+j*.067,1.199+j*.067,c,.099)
  }
  k.flush('Muse C · gallery, notices and grey dado')
}
