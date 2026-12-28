// Service Centre, ground floor. VR 269 looks back at a two-leaf entrance.
// From the doors the hot food is on the left and the cold cases on the right.
import {handoff} from './handoff.js'
import {site,pi,signs,arc} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column} from './spatial.js'
import {entranceGlass,pivot} from './teaching-halls.js'
import {casework,stocked} from './stocked.js'
import {meals,register} from './retail-counter.js'
import {aircon} from './food-hall.js'

const navy=0x204483,royal=0x214995,orange=0xbf612b,steel=0xaeb4b5,ice=0xedf0ef
const left=-3.743,right=3.973,back=-16.27,H=2.996
export const bay=[-36.296,-80.882],step=82.312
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
  for(const [a,b] of [[left,-1.029],[1.029,right]]){
    const n=Math.ceil((b-a)/1.47)
    panes.push([q(a,0,.04),q(b,0,.04),q(b,0,2.896),q(a,0,2.896)])
    for(let i=0;i<=n;i++)post(a+(b-a)*i/n,0,.069,.123,.002,3.082,frame)
    for(const h of [.026,2.413,2.837])post((a+b)/2,0,b-a,.138,h,h+.103,frame)
  }
  const f=edge(s,[left-.47,.363],[right-.47,.363])
  for(const x of [left,right]){
    post(x,.058,.331,.611,-.593,4.266,orange)
    post(x,.12,.392,.724,-.409,.514,navy)
  }
  f.bar(.47,right-left+.47,2.851,4.318,0x34383d,.221,-.142)
  f.panel(.54,right-left+.34,3.02,4.167,'louver',.132)
  f.bar(1.071,7.886,2.967,4.223,royal,.253,.202)
  for(const y of [2.999,4.128])f.bar(1.078,7.882,y,y+.036,ice,.021,.461)
  f.sign(2.482,6.131,3.243,3.965,'LAWSON','',{font:'900',fg:'#fbfcfc'},.468)
  f.sign(6.134,6.762,3.247,3.916,'罗森','',{fg:'#fffef5',vertical:true,font:'800'},.469)
  f.sign(6.911,7.817,3.441,3.762,'便利店','',{fg:'#faffff'},.473)
  for(const x of [2.374,6.835])f.panel(x,x+.024,3.063,4.113,0xd7e5e9,.47)
  milkCan(s,-2.363,.844,3.548,.562)
  milkCan(s,2.367,.121,1.83,.392)
  const mirror=site(k,[...s.p(0,0),s.angle+pi],step)
  milkCan(mirror,3.007,.086,1.999,.328)
  for(const a of [-2.489,2.761]){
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
  const inside=edge(s,[right,-.626],[left,-.626])
  inside.bar(3.803,4.212,2.594,2.84,frame,.028,-.017)
  inside.sign(3.81,4.205,2.608,2.824,'出 口','EXIT',{bg:'#10654a'},.019)
  for(const x of [-1,1])for(const h of [.431,.879])s.post(2.326*x,.031,2.578,.016,.102+h,.132+h,0xc5d0d2)
  s.post(1.313,-.468,.358,.491,.022,.677,navy)
  for(let j=0;j<6;j++)s.post(1.314,-.468,.402,.487,.156+.097*j,.174+.097*j,royal)
}

function stool(s,x,z,high=true){
  const h=high?.671:.482
  for(const i of signs)for(const j of signs){
    s.post(x+.113*i,z+.106*j,.018,.021,.011,h,0x7e8383)
    s.post(x+.113*i,z+.106*j,.023,.024,.005,.032,frame)
  }
  for(const i of signs){
    s.post(x+.113*i,z,.016,.221,.191,.214,steel)
    s.post(x,z+.106*i,.232,.017,.191,.214,steel)
  }
  column(s,x,z,.168,h-.036,h,0x787e7d,13,.174)
  column(s,x,z,.174,h,h+.014,0xb5b9bb,13,.154)
}
function seats(s){
  const {post}=s
  for(const x of [-2.271,2.523]){
    post(x,-.304,2.346,.41,.895,.941,steel,0xc6cbc9,0,true)
    for(const m of signs)post(x+m*.939,-.317,.027,.027,0,.913,metal)
    for(let i=0;i<3;i++)stool(s,x+(i-1)*.699,-.771)
  }
  post(-3.481,-2.417,.458,4.191,.904,.957,steel)
  for(let i=0;i<5;i++){
    const z=-1.02-i*.727
    if(i%2)post(-3.487,z,.046,.058,0,.911,metal)
    stool(s,-3.068,z)
  }
  const stripe=edge(s,[left,-.213],[left,-4.421])
  stripe.panel(.041,4.143,2.629,2.739,0x244791,.081)
  stripe.panel(.041,4.143,2.747,2.77,royal,.083)
  for(const i of [.797,2.101,2.853,3.659]){
    stripe.bar(i,i+.092,1.047,1.138,ice,.036,.081)
    stripe.panel(i+.027,i+.061,1.067,1.095,navy,.122)
  }
  for(const [x,z,w] of [[-1.612,-2.302,1.493],[-1.658,-3.956,1.811],[1.382,-2.727,1.156],[1.471,-4.457,1.239]]){
    for(const m of signs){
      const u=x+w*.255*m
      column(s,u,z,.036,.04,.761,0xa2a6a6,10)
      column(s,u,z,.234,.011,.057,steel,15,.133)
      for(const j of signs)stool(s,u,z+j*.512,false)
    }
    post(x,z,w,.591,.738,.783,0xb6bdbe,0xc5cbcd,0,true)
  }
  // Two tiers of impulse goods beside the staff door. Their front
  // edges line up with the end of the microwave cabinet in 269b.
  const e=edge(s,[left,-4.443],[left,-6.516])
  const rev=fn=>(a,b,...args)=>fn(2.073-b,2.073-a,...args)
  const f={bar:rev(e.bar),panel:rev(e.panel),sign:rev(e.sign)}
  f.bar(-.081,2.115,.011,2.96,ice,.067,.013)
  f.bar(.085,1.111,.016,2.19,0x53575a,.077,.103)
  f.panel(.128,1.059,.082,2.116,0xe3dfcf,.198)
  f.bar(.141,1.07,2.046,2.091,frame,.06,.196)
  f.bar(1.192,2.201,.021,.921,ice,.588,.132)
  f.bar(1.172,2.215,.907,.958,steel,.631,.115)
  f.bar(1.233,1.684,.957,1.264,0x797978,.378,.262)
  f.bar(1.254,1.586,.982,1.227,0x252932,.051,.632)
  f.panel(1.288,1.561,1.017,1.206,0x4b5156,.687)
  for(let j=0;j<2;j++)f.panel(1.611,1.662,1.008+.127*j,1.086+.127*j,milk,.657)
  f.bar(1.256,1.481,1.257,1.717,frame,.081,.417)
  f.sign(1.272,1.459,1.35,1.63,'微波炉','',{fg:'#fffceb'},.505)
  for(const x of [.351,.893]){
    const l=x-.25,r=x+.25
    f.bar(l,r,.014,1.359,navy,.172,.204)
    stocked(e,2.093-r,2.053-l,.147,1.29,false,.381)
    for(let j=0;j<5;j++)f.bar(l,r,.116+.231*j,.154+.231*j,royal,.05,.367)
    f.sign(l,r,1.29,1.407,'LAWSON','',{bg:'#f8f6ea',fg:'#20417c'},.428)
  }
}

function shopfloor(s){
  const {post,diffuser}=s
  // Blue checkerboard panels, recessed square luminaires and two shorter
  // rows of white pendants over the stools.
  const span=right-left
  post((left+right)/2,back*.5,span,-back,H,H+.24,0xaebac4,ice,0,true)
  for(let i=0;i<13;i++)for(let j=0;j<27;j++){
    const u=left+(i+.5)*span/13,z=-(j+.5)*(-back/27)
    if((j%4===2&&i%4===2)||(i===8&&j===4))diffuser(u,z,H-.018,.562,.574,3.454,H-.013,.813)
    else s.patch(u,z,span/13-.008,-back/27-.008,(i+j)%2?ice:0x26538d,H-.011)
  }
  for(let i=0;i<13;i++){
    const u=i<7?-3.087+i*1.008:i<11?-3.477:i===11?-2.161:-1.203
    const z=i<7?-.511:i<11?-1.451-(i-7)*.855:-3.822
    post(u,z,.012,.012,2.449,H,metal)
    column(s,u,z,.111,2.267,2.442,ice,11,.029)
    column(s,u,z,.096,2.259,2.281,steel,11,.113)
    diffuser(u,z,2.255,.117,.123,3.311,2.249,.538)
  }
  for(const z of [-3.461,-9.422,-14.513])aircon(s,.218,z,H-.056)
  for(const z of [-5.446,-9.808,-13.337]){
    column(s,-.956,z,.084,H-.184,H,frame,10,.119)
    column(s,-.956,z,.053,H-.204,H-.172,0x252429,9,.067)
  }
  // Two upright showcases, a shorter freezer and its four sliding
  // covers. Each door has a handle, price strip and blue plinth.
  for(const [a,b,n] of [[-.683,-4.473,4],[-7.154,-11.386,4],[-11.416,-15.38,4]]){
    const e=edge(s,[right-.769,b],[right-.769,a]),L=e.w
    e.bar(0,L,.029,2.322,ice,.756,-.747)
    stocked(e,.027,L-.027,.414,1.923,false,.014)
    e.bar(0,L,1.922,2.028,frame,.034)
    e.bar(0,L,.029,.336,navy,.051)
    for(let i=0;i<n;i++){
      const u=L*i/n,U=L*(i+1)/n
      e.bar(u,u+.05,.295,2.013,steel,.062)
      e.bar(u+.087,u+.118,.871,1.472,metal,.09,.021)
      for(const y of [.648,.923,1.243,1.552,1.836])e.bar(u,U,y,y+.029,milk,.031)
      e.sign(u+.037,U-.027,2.051,2.306,i%2?'冷藏饮品':'鲜奶 · 酸奶','',{bg:'#efece2',fg:'#223c67'},.034)
    }
  }
  post(2.854,-3.524,.749,2.189,.013,.912,ice,navy)
  const cold=edge(s,[2.47,-4.623],[2.47,-2.427])
  cold.sign(.022,1.816,.215,.807,'冰 淇 淋','FROZEN',{fg:'#f3f4fd',bg:'#204484'},.025)
  for(let i=0;i<4;i++){
    const z=-2.671-.549*i
    post(2.854,z,.736,.529,.903,.964,metal,0xa7bdcc)
    post(2.641,z,.101,.018,.964,1.003,frame)
  }
  casework(s,3.587,-5.764,.693,2.373,2.061,false)
  for(const x of [-2.312,.996,2.89])casework(s,x,-15.876,x<0?2.63:1.793,.621,2.219,false)
  for(const [x,z,w,d,h] of [[.132,-7.314,.742,1.594,1.796],[1.897,-7.316,.667,1.593,1.706],
    [.106,-9.539,.791,2.389,1.801],[1.942,-9.411,.739,2.219,1.805],
    [.142,-13.158,.746,3.012,1.769],[1.912,-13.141,.736,2.986,1.768]]){
    casework(s,x,z,w,d,h,false)
    const f=edge(s,[x-w/2,z+d/2],[x+w/2,z+d/2])
    f.bar(.003,w-.003,h-.049,h+.14,0xf7b736,.038,-.03)
    f.sign(.016,w-.016,h-.017,h+.121,x<1?'每日鲜食':'人气零食','',{fg:'#fff7dd',bg:'#bd4826'},.024)
    for(const j of signs){
      const e=edge(s,[x-w*.5*j,z-d*.5*j],[x-w*.5*j,z+d*.5*j])
      for(let i=1;i<6;i++)e.bar(0,d,h*i/6,h*i/6+.023,0xe9d9a5,.022,.021)
      for(let i=0;i<6;i++){
        const u=.263+i*.38
        if(u>d-.19)continue
        e.panel(u,u+.162,1.039,1.099,i%2?0xfcdb4b:0xece7df,.047)
      }
    }
  }
}

function hotFood(s){
  const {post}=s
  const e=edge(s,[-1.609,-6.509],[-1.609,-15.316]),f=e.l
  // Customer side is local +v. Blue wall, marker rail, till, wrapped
  // meals, silver warming case, tea urns and a hanging menu.
  post(-3.631,-10.92,.116,8.868,.017,H,navy)
  post(-2.753,-6.547,1.783,.08,1.063,H,royal)
  e.bar(0,e.w,0,1.017,milk,.776,-.761)
  e.bar(-.137,.13,.019,.974,milk,.85,-.761)
  e.bar(-.152,.065,.961,1.018,ice,.878,-.769)
  for(let i=0;i<3;i++)e.bar(-.094+i*.048,-.056+i*.048,1.018,1.064,0xf8c749,.261,-.38)
  e.bar(-.03,e.w+.021,1.017,1.087,ice,.855,-.786,ice)
  e.panel(0,e.w,.047,.118,frame,.045)
  handoff(f,26,1.472,-.126,1.087,{turn:true,view:{spread:1.115,rise:.705,zoom:1,back:1.728}})
  register(f,.59,-.274,1.089)
  for(const i of [.186,.943]){
    const u=i+.006
    f.post(u,-.227,.303,.246,1.088,1.124,metal)
    f.post(u,-.265,.122,.064,1.122,1.316,frame)
    const screen=(dx,h)=>f.q(u+dx,-.116-(h-1.159)*.306,h)
    const band=(l,r,a,b,c)=>f.k.quad(screen(l,a),screen(r,a),screen(r,b),screen(l,b),c)
    band(-.154,.154,1.149,1.654,frame)
    const d=(dx,h)=>f.q(u+dx,-.111-(h-1.159)*.306,h)
    f.k.quad(d(-.136,1.213),d(.136,1.213),d(.136,1.631),d(-.136,1.631),0x162841)
    f.post(u,-.087,.317,.129,1.091,1.151,ice)
    e.panel(i-.061,i+.061,1.104,1.133,0x973c35,-.016)
  }
  meals(f,1.956,-.282,1.089,4)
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
  const s=site(k,[...g.p(...bay),g.angle-pi/2],step)
  const {post,patch,q}=s
  k.art.area('Upper service centre · Lawson')
  post((left+right)/2,back/2,right-left+.07,-back+.052,-.45,-.014,0xd7dcd6,0xe3e2de)
  patch((left+right)/2,back/2,right-left,-back,'porcelain',.011,0xccd1d4)
  for(let j=0;j<27;j++)patch(.117,-.506-j*.6,7.68,.009,0x959c9f,.016)
  for(let j=0;j<13;j++)patch(-3.627+j*.60,-8.135,.008,16.232,0x929a9b,.016)
  for(const x of [left,right]){
    post(x,-8.135,.12,16.338,-.431,3.981,ice)
    post(x,-8.135,.138,16.338,2.673,2.759,navy)
    post(x,-8.135,.135,16.338,.007,.109,metal)
  }
  post((left+right)/2,back,7.788,.193,-.416,4.023,ice)
  storefront(s,panes)
  seats(s)
  shopfloor(s)
  hotFood(s)
  k.flush('Lawson · blue ceiling, hot food, window stools and freezers')
  entranceGlass(k,panes,'Lawson · open glass doors')
  const p=(x,z)=>g.q(x,z,.204)
  k.passage('Lawson · street to hot food',p(-31.84,-107.46),p(-32.126,-103.711),
    p(-32.356,-95.417),p(-32.379,-88.21),p(-32.417,bay[1]),q(0,1.543,.014),
    q(0,.047,.029),q(.034,-4.626,.021),q(-.926,-5.697,.019),q(-.956,-7.657,.019))
  k.art.area('Upper service centre')
}
