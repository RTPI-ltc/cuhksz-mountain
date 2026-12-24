// Service Centre, ground floor. VR 269 looks back at a two-leaf entrance.
// From the doors the hot food is on the left and the cold cases on the right.
import {handoff} from './handoff.js'
import {site,pi,signs,arc} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column} from './spatial.js'
import {entranceGlass,pivot} from './teaching-halls.js'
import {casework} from './stocked.js'
import {meals,register} from './retail-counter.js'
import {aircon} from './food-hall.js'

const navy=0x204483,royal=0x214995,orange=0xbf612b,steel=0xaeb4b5,ice=0xedf0ef
const left=-4.12,right=6.12,back=-17.08,H=3.182
function milkCan(s,x,z,h,r){
  const p=(u,v)=>s.q(x+u*r,z,h+v*r)
  for(let i=0;i<28;i++){
    const a=i*pi/14,b=(i+1)*pi/14
    s.k.triangle(p(0,0),p(Math.sin(a),Math.cos(a)),p(Math.sin(b),Math.cos(b)),navy)
  }
  const shape=[[-.362,-.49],[.362,-.49],[.321,.242],[.197,.386],[.31,.439],[.303,.513],[-.303,.513],[-.312,.437],[-.197,.386],[-.322,.242]]
  for(let i=0;i<shape.length;i++){
    const f=([u,v])=>s.q(x+u*r,z+.01,h+v*r)
    s.k.triangle(f([0,0]),f(shape[i]),f(shape[(i+1)%shape.length]),ice)
  }
  s.sign([x-.38*r,z+.021],[x+.38*r,z+.021],h-.28*r,h+.18*r,'MILK','',{fg:'#204684',font:'900'})
}

function storefront(s,panes){
  const {k,post,q}=s
  pivot(site(k,[...s.p(0,0),s.angle+pi],s.y(0,0)),panes)
  for(const [a,b] of [[left,-.965],[.965,right]]){
    const n=Math.ceil((b-a)/1.47)
    panes.push([q(a,0,.04),q(b,0,.04),q(b,0,2.896),q(a,0,2.896)])
    for(let i=0;i<=n;i++)post(a+(b-a)*i/n,0,.069,.123,.002,3.082,frame)
    for(const h of [.026,2.413,2.837])post((a+b)/2,0,b-a,.138,h,h+.103,frame)
  }
  const f=edge(s,[left,0],[right,0])
  for(const x of [left,right]){
    post(x,.058,.331,.611,-.593,4.266,orange)
    post(x,.12,.392,.724,-.409,.514,navy)
  }
  f.bar(0,10.24,2.851,4.318,0x34383d,.221,-.142)
  f.panel(.12,10.11,3.02,4.167,'louver',.132)
  f.bar(1.071,7.886,2.967,4.223,royal,.253,.202)
  for(const y of [2.999,4.128])f.bar(1.078,7.882,y,y+.036,ice,.021,.461)
  f.sign(2.482,6.131,3.243,3.965,'LAWSON','',{font:'900',fg:'#fbfcfc'},.468)
  f.sign(6.134,6.762,3.247,3.916,'罗森','',{fg:'#fffef5',vertical:true,font:'800'},.469)
  f.sign(6.911,7.817,3.441,3.762,'便利店','',{fg:'#faffff'},.473)
  for(const x of [2.374,6.835])f.panel(x,x+.024,3.063,4.113,0xd7e5e9,.47)
  milkCan(s,-2.363,.481,3.548,.562)
  milkCan(s,2.367,.121,1.83,.448)
  for(const a of [-2.142,3.836]){
    for(let j=0;j<3;j++){
      const x=a+.512*(j-1),z=.493
      post(x,z,.498,.48,-.03,.612,0xe6a55b)
      post(x,z,.498,.48,.619,.932,j?0xeb8237:0xc04239)
      for(let i=0;i<5;i++){
        const u=x-.18+.09*i
        column(s,u,z,.043,.938,1.107,j===1?0x79ab8c:0xe5ce91,6)
        post(u,z,.049,.051,1.107,1.142,ice)
      }
      s.sign([x-.181,.743],[x+.181,.743],.692,.874,j?'饮品':'新品','',{bg:'#faf6e7',fg:'#c04330'})
    }
  }
  s.patch(0,.594,1.867,1.082,'granite',.015,0x525553)
  const inside=edge(s,[4.678,-.141],[-3.921,-.141])
  inside.sign(4.31,5.06,2.552,2.791,'安全出口','EXIT',{bg:'#067546'},.019)
}

function stool(s,x,z){
  for(const j of signs)for(const m of signs)s.post(x+.103*j,z+.109*m,.027,.027,.01,.501,metal)
  column(s,x,z,.183,.473,.527,steel,10)
  s.base(arc(x,z,.179,.179,0,2*pi,10),.514,.539,0xbac2c6)
}

function seats(s){
  const {post}=s
  for(const x of [-2.26,2.581]){
    post(x,-.321,2.296,.48,.901,.961,steel)
    for(const m of signs)post(x+m*.926,-.306,.056,.056,0,.913,metal)
    for(let i=0;i<3;i++)stool(s,x+(i-1)*.72,-.841)
  }
  post(-3.815,-3.004,.51,5.572,.914,.974,steel)
  for(const i of [1,2,3,4,5,6]){
    const z=-i*.884
    if(i%2)post(-3.766,z,.063,.063,0,.928,metal)
    stool(s,-3.294,z)
  }
  for(const x of [-1.897,1.761])for(const z of [-2.283,-4.475]){
    const w=z< -4&&x<0?1.788:1.258
    for(const m of signs){
      const u=x+w*.262*m
      column(s,u,z,.055,.042,.789,metal,8)
      column(s,u,z,.282,.004,.055,steel,10,.142)
      for(const j of signs)stool(s,u,z+j*.618)
    }
    post(x,z,w,.687,.76,.804,steel,0xc8ced0,0,true)
  }
}

function shopfloor(s){
  const {post,diffuser}=s
  // Blue checkerboard panels, recessed square luminaires and two shorter
  // rows of white pendants over the stools.
  post(1,back*.5,10.216,-back,H,H+.24,0xaebac4,ice,0,true)
  for(let i=0;i<16;i++)for(let j=0;j<27;j++){
    const u=left+.32+i*.64,z=-(j+.5)*(-back/27)
    if(j%4===1&&i%4===2)diffuser(u,z,H-.015,.606,.601,4.423,H-.012,.855)
    else s.patch(u,z,.627,.619,(i+j)%2?ice:0x345a93,H-.011)
  }
  for(let i=0;i<10;i++){
    const u=i<6?-3.532+i*1.417:-3.548,z=i<6?-.659:-1.933-(i-6)*1.121
    post(u,z,.012,.012,2.449,H,metal)
    column(s,u,z,.115,2.301,2.463,ice,9,.022)
    column(s,u,z,.098,2.284,2.309,metal,9,.115)
    diffuser(u,z,2.28,.129,.129,3.288,2.276,.632)
  }
  for(const z of [-3.63,-9.224,-14.341])aircon(s,.461,z,H-.068)
  // Along the outside wall. The low freezer is the end of the sightline
  // from the till, in front of the upright chiller cabinets.
  for(const z of [-2.13,-5.15,-8.17,-11.19,-14.21])casework(s,5.417,z,1.139,2.943,2.274,false)
  for(const x of [-2.072,1.12,4.32])casework(s,x,-16.38,3.157,1.061,2.332,false)
  post(4.081,-2.616,1.344,3.691,.013,.927,ice,navy)
  const cold=edge(s,[3.398,-4.42],[3.398,-.78])
  cold.sign(.301,1.855,.288,.841,'冰 淇 淋','FROZEN',{fg:'#f3f4fd',bg:'#204484'},.025)
  for(let i=0;i<4;i++){
    const z=-1.241-.914*i
    post(4.077,z,1.249,.879,.918,.958,metal,0xa7bdcc)
    post(3.731,z,.211,.038,.952,1.003,frame)
  }
  for(const x of [.12,1.921,3.605])for(const z of [-7.262,-10.538,-13.795]){
    casework(s,x,z,.724,2.913,1.703,false)
    if(z===-7.262){
      const e=edge(s,[x-.37,z+1.482],[x+.37,z+1.482])
      e.bar(0,.74,1.601,1.924,0xf2b934,.054,-.028)
      e.sign(.027,.714,1.626,1.895,x<1?'每日鲜食':x<3?'人气零食':'限时优惠','',{fg:'#fdf7ca',bg:'#bb4829'},.044)
    }
  }
}

function hotFood(s){
  const {post}=s
  const e=edge(s,[-2.162,-5.82],[-2.162,-14.627]),f=e.l
  // Customer side is local +v. Blue wall, marker rail, till, wrapped
  // meals, silver warming case, tea urns and a hanging menu.
  post(-4.009,-10.25,.115,8.981,.017,3.095,navy)
  e.bar(0,e.w,0,1.017,milk,.776,-.761)
  e.bar(-.03,e.w+.021,1.017,1.087,ice,.855,-.786,ice)
  e.panel(0,e.w,.047,.118,frame,.045)
  handoff(f,26,1.172,-.067,1.087,{turn:true,view:{spread:1.115,rise:.705,zoom:1,back:1.728}})
  register(f,.59,-.274,1.089)
  meals(f,1.274,-.329,1.089,5)
  f.post(1.924,-.456,.042,.058,2.582,H,frame)
  f.post(1.924,-.41,1.971,.071,2.051,2.792,navy)
  e.sign(1.011,2.837,2.088,2.735,'鲜食取餐','LAWSON',{bg:'#e3f1f3',fg:'#164690'},-.351)
  for(let i=0;i<3;i++){
    const x=3.281+i*.571
    f.post(x,-.391,.533,.662,1.086,1.884,i===1?metal:frame)
    e.panel(x-.24,x+.24,1.431,1.845,0x141c32,-.042)
    e.panel(x-.19,x+.19,1.565,1.787,i===1?0x94a09b:0x203171,-.033)
    column(f,x,-.074,.071,1.086,1.312,0xeee5ca,8,.087)
  }
  const u=5.947
  f.post(u,-.726,2.079,.081,1.084,2.076,0x696751)
  f.post(u,-.396,2.117,.745,2.059,2.159,steel)
  for(const m of signs)f.post(u+m*1.01,-.048,.045,.039,1.082,2.096,metal)
  for(let i=0;i<4;i++){
    const h=1.09+i*.235
    f.post(u,-.373,2.036,.628,h,h+.03,0xb69a66)
    for(let j=0;j<7;j++)column(f,u-.797+j*.267,-.219,.081,h+.035,h+.153,i%2?0xcf903e:0xeac478,8,.121)
  }
  e.panel(4.96,6.937,2.215,2.733,0xf9eecd,-1.749)
  e.sign(5.052,6.826,2.251,2.701,'热食　·　包点','',{bg:'#fff0cd',fg:'#bd3f36'},-1.728)
  for(let i=0;i<3;i++)column(f,7.436+i*.468,-.333,.193,1.091,1.505,metal,10)
}

export function lawson(g){
  const {k}=g,panes=[]
  const s=site(k,[...g.p(17.34,0),g.angle],82.605)
  const {post,patch,q}=s
  k.art.area('Upper service centre · Lawson')
  post(1,-8.49,10.237,17.11,-.85,-.019,0xd7dcd6,0xe3e2de)
  patch(1,-8.491,10.222,17.112,'polished',.011,0xd7dfe0)
  for(const x of [left,right]){
    post(x,-8.495,.12,17.102,-.431,3.981,ice)
    post(x,-8.513,.138,17.073,2.673,2.759,navy)
    post(x,-8.51,.135,17.074,.007,.109,metal)
  }
  post(1,back,10.212,.193,-.416,4.023,ice)
  storefront(s,panes)
  seats(s)
  shopfloor(s)
  hotFood(s)
  k.flush('Lawson · blue ceiling, hot food, window stools and freezers')
  entranceGlass(k,panes,'Lawson · open glass doors')
  const start=(v)=>[...g.p(17.34,v)]
  const entry=v=>k.lift(start(v),k.at(...start(v))+.211)
  k.passage('Lawson · street to hot food',entry(5.706),entry(1.492),q(0,.021,.048),q(0,-4.521,.019),
    q(-1.087,-5.608,.018),q(-1.178,-7.716,.015))
  k.art.area('Upper service centre')
}
