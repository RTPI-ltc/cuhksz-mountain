// Registration desk, lobby ceiling, calligraphy and planting in VR 123.
import {pi,signs,arc} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {column,beam,downlight} from './spatial.js'
import {pot} from './sports-fixtures.js'
import {edge,metal} from './envelope.js'
import {screen,lounge} from './library-fixtures.js'
import {operator} from './duan-furniture.js'
import {spray} from './horticulture.js'
import {raised} from './cast-type.js'

const stone=0xf1e3cb,brown=0x774728,brass=0xc59a60,green=0x89ad8d
const kai='"Kaiti SC",STKaiti,"KaiTi","Noto Serif CJK TC","Songti SC",serif'
function plaques(s){
  const {post,k}=s
  // The photographer sees 禮 約 文 博 from left to right.
  const wall=edge(s,[3.746,9.612],[-4.482,9.612])
  wall.bar(0,wall.w,-.012,4.223,0xa64021,.213,-.194)
  wall.panel(0,wall.w,.012,4.109,'banquetPiers',.035,0xffbd94)
  for(let i=1;i<8;i++)wall.bar(i*wall.w/8-.005,i*wall.w/8+.006,.012,4.109,0x74371e,.014,.036)
  wall.bar(0,wall.w,.831,.841,0x78422a,.021,.039)
  wall.bar(0,wall.w,.006,.047,0x703823,.036,.057)
  for(const u of [2.187,3.124,6.117]){
    wall.bar(u-.084,u+.086,.206,.308,0x89421c,.033,.041)
    for(const x of [u-.041,u+.032])wall.bar(x-.012,x+.012,.235,.273,ink,.021,.077)
  }
  for(const [j,letter] of [...'禮約文博'].entries()){
    const u=1.601+j*1.643
    wall.bar(u-.568,u+.568,2.497,3.674,0x552313,.088,.075)
    wall.bar(u-.529,u+.529,2.538,3.631,0x642312,.018,.168)
    raised(wall,letter,u-.42,u+.42,2.705,3.514,.184,.043,0xffce57,0xa66b23,800,kai)
  }
  for(const [x,z,Z,text] of [[5.009,3.428,4.593,'融會中國與西方'],[-4.977,4.584,3.179,'結合傳統與現代']]){
    const w=edge(s,[x,z],[x,Z]),u=w.w*.503
    w.bar(u-.532,u+.532,.399,3.929,0x4c2519,.078,.009)
    for(const [i,c] of [...text].entries()){
      const h=3.693-i*.489
      raised(w,c,u-.184,u+.184,h-.351,h,.093,.028,green,0x4c6245,700,kai)
    }
  }
  post(-4.819,7.201,.584,5.266,-.025,4.428,stone)
  post(-4.875,4.796,1.509,.478,-.02,4.418,stone)
  post(4.745,4.798,1.941,.493,-.019,4.421,stone)
  // A short turn beside the plaques leads to the waiting chairs.
  post(4.588,9.674,1.812,.511,-.051,4.346,stone)
  k.flush('Administration · motto wall and two vertical panels')
}

function orchid(s,x,z){
  const {q,k}=s
  column(s,x,z,.113,0,.143,0x776148,12,.169)
  for(let i=0;i<8;i++){
    const dx=.306*Math.cos(i*2.4),dz=.165*Math.sin(i*2.4),h=.413+i*.029
    beam(k,q(x,z,.123),q(x+dx,z+dz,h),.011,.011,0x5f673a)
    for(let j=0;j<3;j++){
      const u=x+dx*(j*.21+.569),v=z+dz,Y=h-.143+j*.068
      for(let l=0;l<5;l++){
        const a=l*2*pi/5,du=.047*Math.cos(a),dv=.047*Math.sin(a)
        const g=(m,o,d)=>q(u+du*m+dv*o,v-d,Y+dv*m-du*o)
        const petal=l===4?0xdf6db7:j%2?0xbb398e:0xe767c5
        k.quad(g(0,0,.009),g(.69,-.52,.029),g(1.31,0,.037),g(.69,.52,.028),petal)
      }
      k.revolved(4,6,(t,a)=>{
        const b=.021*Math.sin(t*pi/4)
        return [q(u+b*Math.cos(a),v-.026+.021*Math.cos(t*pi/4),Y+b*Math.sin(a)),j%2?0xffebb3:0xffffff]
      })
    }
    const L=q(x+dx,z+dz,.165),U=q(x,z,.146)
    k.quad(U,q(x+dx*.5+.064,z+dz*.5,.31),L,q(x+dx*.5-.05,z+dz*.5,.261),0x376731)
  }
}

function counter(g){
  const s=room(g,-3.868,-1.484,pi/2),{post,patch}=s
  // In this frame +z faces the windows behind the desk.
  post(0,.378,5.263,.661,.039,.721,brown)
  post(0,.361,5.192,.639,0,.108,0x46372a)
  s.panel([2.622,.035],[-2.625,.035],.103,.751,'timber',0xa69683)
  post(0,.361,5.326,.827,.723,.817,stone)
  patch(0,.366,5.324,.82,'teaMarble',.821)
  for(const u of [-1.48,-.431,.777]){
    screen(s,u,.392,.827)
    operator(s,u,1.237,0)
  }
  for(let j=0;j<3;j++){
    const r=room(s,1.587,.262,0,.824+.091*j)
    r.post(0,0,.321,.246,0,.032,ink)
    r.post(.14,0,.023,.247,.027,.091,ink)
    r.post(-.14,0,.023,.247,.027,.091,ink)
    r.patch(0,-.017,.28,.21,'porcelain',.041)
  }
  for(const u of [.472,1.096]){
    post(u,.099,.318,.099,.827,.858,metal)
    post(u,.097,.295,.029,.848,.991,white)
    s.sign([u+.142,.079],[u-.142,.079],.853,.985,u>1?'接待处':'訪客登記','',{bg:'#fff9ef',fg:'#453a34'})
  }
  post(-2.217,.438,.43,.389,.812,1.045,white)
  post(-2.217,.427,.351,.277,1.042,1.115,0xd7d6d4)
  post(-2.217,.237,.325,.051,.911,.96,ink)
  for(let j=0;j<4;j++)patch(-.777+j*.311,.181,.271,.193,0xeae8d9,.836+j*.001)
  orchid(room(s,2.132,.284,0,.824),0,0)
  pot(s,2.971,.312,.775)
  pot(s,-2.34,1.213,.922)
  g.k.flush('Administration · orchids, records and reception')
}

function tree(s,x,z,h){
  const {k,q}=s
  const f=room(s,x,z,0,h)
  column(f,0,0,.099,0,1.637,0x72604a,7,.061)
  for(let j=0;j<13;j++){
    const a=j*2.399,r=.535*Math.sin(j*.218),u=r*Math.cos(a),v=r*Math.sin(a),y=2.015-.079*j
    beam(k,f.q(0,0,.859),f.q(u,v,y),.04,.039,0x67533b)
    for(let l=0;l<11;l++){
      const t=l*2.4+a,dx=.297*Math.cos(t),dz=.297*Math.sin(t)
      spray(f,u+dx,v+dz,y+.199*Math.sin(l*4.17),.43,.337,[0x3d5b2d,0x52682b,0x2d5322,0x466126][l%4],t+pi/2,.406+.76*Math.cos(l))
    }
    k.revolved(5,7,(i,t)=>{
      const R=.293*Math.sin(i*pi/5)*(.96+.16*Math.cos(a+i))
      return [f.q(u+R*Math.cos(t),v+R*Math.sin(t),y-.319*Math.cos(i*pi/5)),[0x3b6031,0x32542e,0x476638][j%3]]
    })
  }
}
function planters(s){
  for(const x of [-4.019,3.19]){
    column(s,x,8.932,.539,0,.184,0x6c4f37,16,.56)
    for(let j=0;j<20;j++)column(s,x+.55*Math.cos(j*pi*.1),8.932+.55*Math.sin(j*pi*.1),.081,0,.194,j%2?0x916437:0x80543a,6)
    tree(s,x,8.932,.137)
  }
  const f=room(s,10.708,-.064,-.354)
  f.base(arc(0,0,2.462,1.097),.014,.238,0x6d4a2d,0x7b7041)
  f.fill(arc(0,0,2.438,1.052),'hedge',.245)
  for(const t of signs){
    tree(f,t*.862,-.148,.221)
    pot(f,t*1.553,.338,.643)
    pot(f,t*1.67,-.288,.797)
  }
  for(let j=0;j<4;j++)pot(f,-1.162+.689*j,.641,.527)
  lounge(s,12.166,6.773,2.592,-pi/2,0xb69869)
  lounge(s,10.33,9.133,3.359,0,0xbb9267)
  const u=room(s,10.518,7.239)
  for(const i of signs)for(const j of signs)u.post(i*.632,j*.349,.064,.066,.007,.457,brown)
  u.post(0,0,1.394,.841,.425,.495,0x987044)
  u.patch(0,0,1.386,.835,'maple',.497)
  orchid(room(u,0,0,0,.505),0,0)
  const e=edge(s,[11.68,9.872],[8.91,9.872])
  e.bar(.193,2.582,1.311,2.837,brown,.081,.013)
  e.bar(.246,2.527,1.364,2.776,white,.032,.095)
  for(let i=0;i<16;i++){
    const x=.361+i*.129
    e.bar(x,x+.141,1.486,1.94+.111*Math.sin(i*.8)+.098*Math.cos(i*.28),0x94765d,.021,.131)
  }
  s.k.flush('Administration · two potted trees, seating and stair garden')
}
function lighting(s){
  const {post,k}=s
  post(-.673,2.298,10.312,15.573,4.624,4.682,stone,white,0,true)
  for(const [x,z,w,d] of [[-4.253,2.401,2.931,15.721],[3.345,2.412,2.304,15.769],
    [-.377,-4.459,5.467,1.765],[-.377,9.536,5.467,1.163]]){
    post(x,z,w,d,4.067,4.629,0xfff2db,white,0,true)
  }
  post(5.709,2.256,2.522,15.332,4.687,4.773,0xfff0dd,white,0,true)
  for(const x of [-3.691,3.214]){
    post(x,2.187,.139,14.393,4.043,4.093,0x726c60,ink,0,true)
    for(let i=0;i<3;i++)post(x+(i-1)*.047,2.187,.013,14.38,4.034,4.048,0xa69c8c,white,0,true)
  }
  const x0=-.343
  for(const [x,v] of [[-2.638,1],[1.901,-1]]){
    post(x,2.646,.228,12.548,4.067,4.291,0xffe2ae,stone,0,true)
    for(let i=0;i<6;i++){
      const z=-2.537+i*2.079
      s.diffuser(x-v*.041,z,4.061,.37,2.083,3.96,3.137,.978)
    }
  }
  for(const z of [-3.531,-.028,3.461,6.949]){
    post(x0,z,4.484,.278,4.1,4.326,white,white,0,true)
    for(const x of [-1.488,.746])s.diffuser(x,z,4.093,2.243,.256,4.25,3.226,.922)
  }
  for(const z of [-1.73,1.624,5.148,8.445]){
    post(x0,z,4.559,3.456,4.315,4.671,0xffefce,white,0,true)
    for(const x of [-1.669,x0,.989]){
      downlight(s,x,z,4.3,.094,3.747,3.222,1.118)
      k.art.batten(s.q(x,z,4.201),.089,s.angle,1.155,1.32)
      column(s,x,z+.599,.048,4.304,4.341,0xc8b99e,8)
    }
  }
  for(const x of [-3.095,-.389,2.342])downlight(s,x,-4.362,4.056,.108)
  for(const x of [-4.467,4.081,6.134])for(const z of [-2.527,.72,3.624,6.778,8.935])
    downlight(s,x,z,x>5?4.676:4.033,.088,4.473,3.714,1.444)
  k.flush('Administration · illuminated perimeter and brass downlights')
}
export function westDesk(s){
  plaques(s)
  counter(s)
  planters(s)
  lighting(s)
}
