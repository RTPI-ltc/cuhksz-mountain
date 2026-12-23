// Public-side details from campus VR 132–134. The strip faces the deck,
// with the covered lane on the side of the gift shop. Dimensions, retail
// stock and counter spacing are interpretations of the photographs.
import {pi,signs,site,rectCorners,arc} from './site.js'
import {beam,column} from './spatial.js'
import {frame,metal,edge,milk} from './envelope.js'
import {raised} from './cast-type.js'
import {spray} from './horticulture.js'
import {shield} from './admin.js'
import {chair} from './hall-furniture.js'
import {register} from './retail-counter.js'
import {doorBay} from './quadrangle-food.js'

const front=-5.932,ceiling=3.388,cream=0xf0eae1
const oak=0xd6b174,wood=0xae7e4c,gold=0xe9cf91,dark=0x25232a,red=0xad2930
const purple=0x632350,wine=0x771e42
const ink=[purple,0x33465a,0x62333b,0x5a4934,0x617c65,red,0x535460,0xe7d9ca]

function storefront(s,u,w,depth,finish){
  const f=site(s.k,[...s.p(u,front),s.angle+pi],s.y()+.027)
  const {post,patch,k}=f
  k.region?.(f,rectCorners(w/2,-depth/2,w,depth),[],0)
  post(w/2,-depth/2,w,depth,-.113,-.012,0xbab5a7)
  patch(w/2,-depth/2,w,depth,finish,0,finish==='polished'?0xe3dcd5:0xfff9eb)
  post(w/2,-depth/2,w,depth,ceiling,4.625,cream,milk,0,true)
  for(const x of [.048,w-.048])post(x,-depth/2,.096,depth,-.06,ceiling,cream)
  post(w/2,-depth+.061,w,.122,-.049,ceiling,cream)
  // Recessed border and downlights, leaving the ceiling recessed at centre.
  for(const m of signs){
    post(w/2,-depth/2+m*(depth/2-.434),w,.864,ceiling-.187,ceiling+.012,milk,milk,0,true)
    post(w/2+m*(w/2-.416),-depth/2,.85,depth-1.712,ceiling-.185,ceiling+.014,milk,milk,0,true)
    post(w/2,-depth/2+m*(depth/2-.881),w-1.78,.057,ceiling-.089,ceiling-.024,0xfff1bd,milk,0,true)
  }
  for(let j=0;j<Math.floor(w/1.6);j++)for(let t=0;t<5;t++){
    const x=.837+(w-1.674)*j/(Math.floor(w/1.6)-1),z=-.627-(depth-1.254)*t/4
    const h=ceiling-(x<.93||x>w-.93||t===0||t===4?.208:.022)
    post(x,z,.129,.129,h,h+.024,0xfffbef,milk,0,true)
    f.diffuser(x,z,h-.008,.121,.121,2.892,2.61,.697)
  }
  for(const x of [w*.265,w*.735])for(const z of [-1.893,-depth+1.86]){
    post(x,z,.434,.419,ceiling-.027,ceiling+.043,frame,metal,0,true)
    for(let t=-3;t<=3;t++)post(x,z+t*.052,.411,.024,ceiling-.054,ceiling-.014,metal,metal,0,true)
  }
  return f
}

export function pot(f,x,z,hue=milk,b=.008){
  column(f,x,z,.141,b,b+.338,hue,10,.193)
  f.base(arc(x,z,.198,.198,0,2*pi,10),b+.306,b+.358,hue,0x493933)
  f.post(x,z,.041,.043,b+.34,b+.73,0x644231)
  for(let j=0;j<6;j++){
    const t=2.393*j,u=x+.126*Math.cos(t),v=z+.126*Math.sin(t)
    spray(f,u,v,b+.642+.03*j,.414,.479,j%3?0x3d6332:0x506c39,t,.622)
  }
}

function giftFront(f,panes){
  const e=edge(f,[0,0],[10.02,0])
  doorBay(f,panes,5.01,.991,9.029,0x505052)
  for(const [l,r] of [[0,.991],[9.029,10.02],[.991,9.029]]){
    const y=l===.991?3.241:0
    e.bar(l,r,y,4.621,0x453b2a,.196,-.175)
    for(let j=0;j<48;j++){
      const h=4.549-.096*j
      if(h<y-.034)break
      e.bar(l,r,h,h+.049,j%4===1?0xe5d3a0:gold,.147,.016,0xf5e3b5,true)
    }
  }
  raised(e,'陽 光 下 的 石 頭',2.618,7.403,3.918,4.426,.173,.084,0x1d191d,0x423834)
  e.sign(2.686,7.389,3.478,3.844,'纪念品商店  |  UNIVERSITY GIFT SHOP','',{fg:'#18141b',font:'800'},.188)
  // A continuous campus skyline on the three transoms and matching posters.
  const g=f.k.art.illustration('Gift shop · drawn skyline',1032,102,(c,w,h)=>{
    c.fillStyle='#f4eacd';c.fillRect(0,0,w,h)
    for(let j=0;j<9;j++){
      const x=130*j-25
      c.fillStyle=j%2?'#ccc6a9':'#c7b487'
      c.beginPath();c.arc(x,143,88,0,pi*2);c.fill()
      const d=17+(j%4)*8
      c.fillStyle='#905c44';c.fillRect(x-41,89-d,81,d)
      c.fillStyle='#cf9774';c.fillRect(x-44,83-d,88,7)
      c.fillStyle='#ecd8ad'
      for(let v=0;v<d;v+=8)for(let i=0;i<9;i++)c.fillRect(x-36+i*8,88-d+v,4,4)
    }
  })
  g([[1.032,2.553],[8.978,2.553],[8.978,3.198],[1.032,3.198]].map(([x,h])=>f.q(x,.012,h)))
  for(const x of [1.52,8.499]){
    const a=x-.411,b=x+.411
    e.panel(a,b,1.186,2.414,0x542e35,.079)
    e.sign(a+.023,b-.023,1.277,1.522,'大学纪念品','UNIVERSITY GIFT SHOP',{fg:'#52333c',bg:'#f3e6ce'},.097)
    for(let j=0;j<4;j++){
      const u=a+.087+.163*j
      e.panel(u,u+.126,1.64,1.81+.21*(j%3),j%2?0xc99d5b:0xf4d794,.101)
    }
  }
  for(const x of [2.112,3.097,7.188,8.754])pot(f,x,.364)
}

// The small round window in VR 132 is open all the way through the
// partition. Build two rings with a return between them, so the window
// works both from the door and from the display table (VR 133).
function roundWindow(f){
  const {q,k,post}=f,x=5.012,z=-2.633,y=1.811,r=.669,b=.936
  const pt=(i,inner,d)=>{
    const t=i*2*pi/n,u=Math.cos(t),v=Math.sin(t),R=inner?r:b/Math.max(Math.abs(u),Math.abs(v))
    return q(x+R*u,z+d,y+R*v)
  }
  // Forty sectors place one vertex exactly at each corner of the surround.
  const n=40
  for(let j=0;j<n;j++){
    const a=j,b=j+1
    for(const side of signs){
      const d=.079*side
      k.quad(pt(a,false,d),pt(b,false,d),pt(b,true,d),pt(a,true,d),cream)
    }
    k.quad(pt(a,true,-.079),pt(b,true,-.079),pt(b,true,.079),pt(a,true,.079),0xded4bd)
  }
  post(x,z,2*b,.158,.001,y-b,cream)
  post(x,z,2*b,.158,y+b,ceiling,cream)
  for(const m of signs){
    post(x+m*1.172,z,.472,.158,0,ceiling,cream)
    for(let j=0;j<10;j++)post(x+m*(1.44+.071*j),z,.032,.118,.006,ceiling,oak)
    for(const h of [.015,3.267])post(x+m*1.753,z,.724,.132,h,h+.068,oak)
  }
  post(x,z,2.832,.193,.008,.064,dark)
  post(x,z+.377,1.807,.491,.798,.844,wood,oak)
  for(const m of signs)post(x+m*.679,z+.377,.057,.389,.015,.798,wood)
  for(let j=0;j<4;j++){
    const u=x-.603+j*.405
    post(u,z+.325,.319,.194,.843,.884,ink[j])
    post(u,z+.265,.156,.051,.879,1.041,ink[7-j],oak)
  }
}

function rack(face,x,X){
  const {post,q,k}=face.l
  const n=Math.floor((X-x-.274)/.14),dx=(X-x-.254)/n
  for(const t of [x,X])post(t,.293,.052,.581,.047,2.782,wood,oak)
  for(const h of [.123,1.972,2.739])post((x+X)*.5,.27,X-x,.543,h,h+.052,wood,oak)
  post((x+X)*.5,.364,X-x,.041,1.878,1.904,dark)
  for(let j=0;j<n;j++){
    const u=x+.136+dx*(j+.5),c=[milk,0xc9b797,0x879ab8,cream,cream,0x322f41,0xb8a7b1,purple][Math.floor(j*8/n)]
    post(u,.37,.016,.023,1.733,1.887,metal)
    post(u,.37,.058,.387,.958,1.736,c)
    for(const m of signs){
      beam(k,q(u,.37,1.769),q(u,.37+.236*m,1.696),.037,.046,dark)
      beam(k,q(u,.37+.163*m,1.626),q(u,.37+.338*m,1.439),.099,.177,c,.084,.137)
    }
    post(u,.595,.045,.058,1.512,1.578,j%4?gold:red)
  }
  for(let j=0;j<4;j++){
    const u=x+.36+(X-x-.741)*j/3
    const c=ink[j]
    column(face.l,u,.28,.124,2.024,2.151,c,8,.078)
    face.l.base(arc(u,.277,.084,.084,0,pi*2,8),2.144,2.155,c)
    post(u,.39,.228,.227,2.025,2.042,c)
    if(j%2===0)post(u,.397,.047,.019,2.064,2.122,oak)
  }
}

function fan(f,x,z,h){
  for(let j=-8;j<=8;j++){
    const a=j*.168,p=(a,r,v)=>f.q(x+r*Math.sin(a),z-.084*r+v,h+r*Math.cos(a))
    const c=j%2?0xe6d698:0xfff1c8
    f.k.quad(p(a-.089,.083,0),p(a+.089,.083,0),p(a+.089,.328,0),p(a-.089,.328,0),c)
    beam(f.k,p(a,0,.007),p(a,.306,.007),.007,.012,wood)
    if(j%2===1)f.k.quad(p(a-.041,.228,.012),p(a+.041,.238,.012),p(a+.052,.269,.012),p(a-.043,.257,.012),purple)
  }
  f.post(x,z,.171,.096,h-.021,h+.029,dark)
}

function giftShop(s,panes){
  const f=storefront(s,342.611,10.02,7.488,'polished')
  const {post,k,q}=f
  giftFront(f,panes)
  roundWindow(f)
  const left=edge(f,[.091,-.192],[.091,-7.371])
  rack(left,3.351,5.919)
  const right=edge(f,[9.921,-7.36],[9.921,-.146])
  rack(right,.161,2.593)
  const c=edge(f,[.081,-7.352],[9.946,-7.352])
  // Small boxed gifts, stationery and books in square timber cubbies.
  for(let j=0;j<9;j++)post(2.476+j*.867,-7.133,.047,.434,.021,2.554,wood,oak)
  for(let j=0;j<6;j++){
    const h=.083+j*.481
    post(5.945,-7.132,6.983,.432,h,h+.046,oak,gold)
    if(j===5)continue
    for(let t=0;t<8;t++){
      const x=2.903+.867*t,r=j*8+t
      if(r%3===0){
        for(let i=0;i<8;i++)
          post(x-.213+.048*i,-7.116,.044,.229,h+.045,h+.254+.091*Math.cos(i+r),ink[(i+r)%8])
      }else{
        for(let i=0;i<3;i++){
          const u=x-.193+i*.197
          post(u,-7.089,.163,.184,h+.04,h+.16+(r%4)*.053,ink[(i+r)%8])
          post(u,-6.989,.078,.024,h+.084,h+.122,gold)
        }
      }
    }
  }
  rack(c,.117,2.211)
  for(const [j,x] of [1.012,2.381].entries()){
    const z=-6.394+j*.413
    for(const m of signs)beam(k,q(x+.227*m,z+.135,.037),q(x+.227*m,z-.196,1.916),.04,.037,red)
    for(let i=0;i<5;i++){
      const h=.234+.366*i
      post(x,z+.079-i*.061,.492,.09,h,h+.047,red)
      post(x,z+.095-i*.061,.284,.104,h+.046,h+.281,i%2?cream:purple)
      post(x,z+.156-i*.061,.144,.024,h+.079,h+.159,i%2?red:oak)
    }
  }
  // The display table reaches the rear face of the perforated screen.
  post(5.014,-4.266,1.729,2.814,.035,.827,wood)
  post(5.014,-4.233,1.919,2.931,.82,.899,oak,0xe8cb93)
  fan(f,4.588,-5.181,.916)
  fan(f,5.564,-3.258,.914)
  for(let j=0;j<8;j++){
    const x=4.363+.44*(j%4),z=-4.236+Math.floor(j/4)*.42
    post(x,z,.289,.366,.899,.93,ink[j])
    post(x,z,.217,.331,.932,.947,cream,cream,j*.117)
    post(x,z,.132,.046,.944,.958,ink[j],ink[j],j*.117)
  }
  for(let j=0;j<6;j++)post(5.042+.072*j,-5.038,.033,.369,.899,.94,ink[j])
  // Left of the entrance in the view through the round window in VR 133.
  post(1.227,-1.933,2.211,.677,.008,1.024,wood,oak)
  post(1.226,-1.916,2.271,.761,1.017,1.078,oak,gold)
  for(let j=0;j<26;j++)post(.182+j*.082,-1.573,.042,.059,.064,1.015,oak)
  register(f,1.287,-1.938,1.079)
  // Stock behind the front picture windows.
  for(const x of [2.412,7.597]){
    post(x,-.483,2.602,.461,.071,.849,oak,gold)
    for(let j=0;j<5;j++){
      const u=x-.855+.431*j
      post(u,-.481,.316,.253,.848,1.174,ink[j+1])
      post(u,-.353,.138,.019,.961,1.016,gold)
    }
    for(let j=0;j<4;j++){
      const u=x-.914+j*.608
      post(u,-.448,.009,.014,2.154,ceiling,wood)
      post(u,-.448,.218,.064,1.925,2.176,red)
      post(u,-.398,.076,.021,1.989,2.074,gold)
    }
  }
  const entry=q(5.01,-1.412)
  k.passage('Gift shop · arcade to circular window',q(5.01,6.927),q(5.01,1.22),entry)
  k.passage('Gift shop · two sides of the screen',entry,q(2.613,-1.412),q(2.613,-4.519),q(3.281,-5.992),
    q(7.04,-5.992),q(7.606,-4.949),q(7.606,-1.412),entry)
  k.flush('University Gift Shop · slats, circular opening and souvenirs')
}

function cardServices(s,panes){
  const f=storefront(s,356.359,13.724,7.49,'porcelain')
  const {post,patch,k,q}=f
  const e=edge(f,[0,0],[13.724,0])
  doorBay(f,panes,7.312,.075,13.635,frame)
  e.bar(0,e.w,3.24,4.619,frame,.137,-.074)
  e.bar(3.785,13.643,3.054,4.408,milk,.121,.092)
  e.bar(3.785,13.643,3.024,3.147,wine,.141,.099)
  shield(e,5.008,3.863,.299,.226)
  e.sign(6.23,13.172,3.324,4.323,'校 园 卡 服 务 中 心','Campus Card Services',
    {fg:'#292438',serif:true,font:'500'},.241)
  // Glass on the counter, red waiting seats and a long island with
  // pedestal stools. Only the visitor side of the joint office is modelled.
  const back=edge(f,[.082,-7.345],[13.652,-7.345])
  back.bar(3.41,7.27,.019,3.279,0xd2cbbd,.185)
  back.panel(3.667,7.033,.8,2.529,0xaec7ce,.202)
  back.bar(5.283,5.361,.797,2.513,red,.137,.202)
  back.bar(3.674,7.031,.092,.756,wood,.364,.12,gold)
  back.bar(3.614,7.094,.744,.851,cream,.669,.046)
  back.sign(5.525,6.933,1.464,1.936,'中信银行','CHINA CITIC BANK',{fg:'#541a26'},.236)
  for(const x of [4.588,6.197]){
    post(x,-6.853,.296,.274,.852,.893,metal)
    post(x,-6.971,.46,.061,.89,1.203,dark)
    chair(f,x,-6.323,0,red)
  }
  post(2.212,-3.644,3.063,6.711,.003,.024,oak)
  patch(2.212,-3.644,3.063,6.704,'oakDeck',.033,0xf2dfcb)
  for(let i=0;i<4;i++){
    const z=-1.547-i*1.412
    post(2.071,z,1.857,.486,.007,.164,frame)
    post(2.071,z,1.961,.652,.141,.451,0x9c9290,0xb8b0ad)
  }
  post(5.255,-2.838,.902,3.449,.013,1.041,cream)
  post(5.255,-2.838,1.073,3.516,1.029,1.1,0xeceae5,milk)
  for(let i=0;i<3;i++){
    const z=-1.729-i*1.052
    f.base(arc(4.237,z,.256,.256,0,pi*2,10),0,.057,metal)
    column(f,4.237,z,.041,.048,.746,metal,7)
    post(4.238,z,.41,.418,.718,.763,milk)
    post(5.344,z,.291,.331,1.101,1.119,i%2?red:0x7c829e)
    post(5.336,z,.163,.019,1.117,1.374,red)
  }
  post(5.209,-2.893,1.44,3.276,ceiling-.021,ceiling+.057,0xfdfbf5,milk,0,true)
  f.diffuser(5.21,-2.891,ceiling-.038,1.441,3.263,4.53,3.21,1.611)
  const left=edge(f,[.102,-.362],[.102,-7.301])
  left.bar(.937,3.571,.145,2.549,red,.123)
  for(let j=0;j<10;j++){
    const x=1.041+.482*(j%5),y=.366+.932*Math.floor(j/5)
    left.panel(x,x+.398,y,y+.762,j%3?0xd29033:0xd8a876,.145)
    for(let t=0;t<4;t++)left.panel(x+.03,x+.3+.062*(t%2),y+.103+t*.132,y+.142+t*.132,cream,.156)
  }
  post(7.873,-5.96,.227,3.103,.003,3.387,cream)
  post(7.873,-5.96,.26,3.103,.008,.139,dark)
  // Student Card Services shares this entrance with the bank.
  back.bar(7.92,13.439,.16,.803,wood,.512,.093,gold)
  back.bar(7.917,13.498,.778,.841,oak,.543,.083,gold)
  for(let j=0;j<8;j++)back.panel(7.961+j*.683,8.623+j*.683,.219,.762,milk,.633)
  back.bar(8.069,13.424,1.109,2.752,purple,.087,.028)
  shield(back,9.512,2.104,.346,.117)
  back.sign(8.261,10.687,1.189,1.571,'香港中文大學（深圳）','The Chinese University of Hong Kong, Shenzhen',
    {fg:'#fff2df',serif:true},.155)
  back.panel(10.858,13.382,1.136,2.722,0x805777,.132)
  for(let i=0;i<19;i++){
    const x=10.885+i*.131
    back.panel(x,x+.119,1.148,1.615+.369*Math.cos(i*.761),i%3?0xab85a8:0xc9a084,.147)
  }
  for(let j=0;j<3;j++){
    const x=9.161+j*1.547
    post(x,-4.984,1.466,.715,.034,.743,cream)
    post(x,-4.984,1.494,.764,.738,.813,milk)
    post(x-.672,-4.91,.082,.971,.445,1.244,wine)
    post(x,-4.917,1.337,.037,.817,1.109,purple)
    post(x,-5.132,.351,.239,.824,.879,metal)
    post(x,-5.199,.509,.073,.902,1.298,frame)
    chair(f,x,-4.194,0,purple)
    chair(f,x,-5.877,pi,metal)
  }
  for(const x of [8.53,12.755])pot(f,x,-6.173)
  for(const x of [10.733,11.558,12.394]){
    post(x,-.809,.791,.722,.009,.41,red)
    post(x,-.429,.804,.137,.327,.961,0x983342)
  }
  const entry=q(7.312,-2.755)
  k.passage('Campus cards · two desks',q(7.312,5.314),q(7.312,1.619),entry,
    q(10.639,-2.755),q(10.639,-3.566))
  k.passage('Campus cards · shared lobby',entry,q(6.717,-4.097),q(6.717,-5.349),q(4.442,-5.349))
  k.flush('Campus Card Services · waiting room and shared service windows')
}

function arcade(s){
  const {post,k,q}=s
  // The covered bay opposite the souvenir shop does not carry the
  // sandwich sign. Its glazing terminates against the column of the stairs.
  const frameBay=(e,woodLine=false)=>{
    const w=e.w
    e.bar(0,w,-.223,4.664,frame,.286,-.321)
    e.curtain(.098,3.273,1,1.396,{fins:.105,d:.021,trim:metal,band:.113,light:0})
    e.bar(.026,w-.026,1.051,1.12,metal,.122,.032)
    e.panel(.016,w-.011,1.15,1.321,0xa7aa9f,.061)
    e.panel(.018,w-.013,2.547,2.637,metal,.068)
    if(woodLine){
      e.bar(0,w,3.247,4.627,0xb88253,.359,-.176)
      e.panel(.012,w-.012,3.297,4.598,'oakDeck',.194,0xb68852)
      const n=Math.floor(w/.199)
      for(let i=0;i<n;i++)e.panel(.07+i*w/n,.086+i*w/n,3.271,4.608,0x87502d,.213)
    }else{
      e.bar(0,w,3.281,4.659,0xd8d4c9,.201,-.099)
      for(let i=0;i<4;i++)e.bar(0,w,3.474+i*.198,3.531+i*.198,frame,.15,.018)
    }
  }
  frameBay(edge(s,[326.493,-40.468],[343.6,-40.468]))
  frameBay(edge(s,[357.85,-40.428],[367.406,-40.428]),true)
  // Retain the recess between the folding shop front and the wall by
  // the large steps. The stair flight passes beside it.
  post(367.407,-43.22,.189,5.651,-.076,4.74,cream)
  post(370.411,-43.221,.206,5.654,-.176,4.72,cream)
  post(368.901,-45.478,3.101,.336,-.017,4.733,metal)
  const recess=edge(s,[367.419,-45.271],[370.349,-45.271])
  recess.panel(.109,2.804,.015,2.954,frame,.037)
  for(const m of signs){
    const u=1.474+.624*m
    recess.panel(u-.583,u+.579,.039,2.864,metal,.044)
    recess.panel(u-.387,u+.387,1.272,2.368,'louver',.058,0x676d71)
    recess.bar(u-.472*m-.072,u-.472*m+.071,1.074,1.124,frame,.077,.069)
  }
  post(368.869,-42.996,1.641,.171,4.337,4.653,metal)
  post(368.868,-42.996,1.593,.148,4.311,4.342,0xfff4d6,milk,0,true)
  s.diffuser(368.869,-42.996,4.304,1.583,.142,4.488,4.211,1.019)
  const side=edge(s,[332.592,front],[326.331,front])
  side.bar(0,side.w,-.167,4.731,cream,.201,-.201)
  for(const x of [.382,3.739])side.panel(x,x+2.121,2.668,3.529,'airScreen',.039,0x7b7b77)
  side.panel(1.964,4.438,.046,2.503,0xb2b1ad,.023)
  for(const u of [2.602,3.834]){
    side.panel(u-.597,u+.597,.079,2.452,milk,.038)
    side.bar(u+.471,u+.505,.816,1.345,frame,.062,.039)
  }
  for(let j=0;j<6;j++){
    const x=331.472-.529*(j%3),z=-6.41,y=.018+.36*Math.floor(j/3)
    post(x,z,.516,.478,y,y+.351,j%3?0x946338:0xaf8457)
    post(x,z,.067,.481,y+.011,y+.354,0xc39663)
  }
  for(let i=0;i<6;i++){
    const x=345.847+6.529*i
    for(const z of [-7.364,-9.577]){
      post(x,z,.123,.124,4.613,4.787,0xfff5d6,milk,0,true)
      s.diffuser(x,z,4.598,.122,.12,4.121,4.478,.821)
    }
  }
  // Upper wall and return beside the large stair.
  frameBay(edge(s,[380.934,front],[366.092,front]))
  post(381.332,-8.199,.884,4.638,-.114,4.829,cream)
  k.passage('Gift Shop to Campus Card Services',q(337.6,-8.16),q(349.047,-8.16))
  k.passage('Lower gallery · arcades and trees',q(338.42,-12.865),q(338.42,-36.88),q(349.344,-36.884))
  k.flush('Student Centre · glazed bays and covered seating')
}

export function studentShops(s,panes){
  arcade(s)
  giftShop(s,panes)
  cardServices(s,panes)
}
