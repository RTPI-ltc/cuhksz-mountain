// TC101. VR 130–131 shows an amber glazed lobby, a tall return window,
// a short side stair and a gantry for the track lights. The display panels
// below have original campus landscapes, not reproductions of the exhibition.
import * as T from 'three'
import {site,pi,signs,arc} from './site.js'
import {edge,frame,milk,metal,concrete} from './envelope.js'
import {beam,column} from './spatial.js'
import {pivot} from './teaching-halls.js'

const black=0x28252c,white=0xf4f3f4,oak=0xa45a24
const entrance=-14.131,side=-11.737

function landscapes(g){
  let state=177
  const random=()=>{state=state*16807%2147483647;return state/2147483647}
  for(let row=0;row<2;row++)for(let j=0;j<3;j++){
    const sky=['#386982','#28395d','#e2b893','#64417b','#ef9145','#8fcbe4'][row*3+j]
    g.save();g.translate(384*j,224*row);g.beginPath();g.rect(0,0,384,224);g.clip()
    const h=g.createLinearGradient(0,0,0,191)
    h.addColorStop(0,sky);h.addColorStop(.726,['#dae5dd','#f78d5d','#fffacf'][j]);h.addColorStop(1,sky)
    g.fillStyle=h;g.fillRect(0,0,384,224)
    for(let i=0;i<85;i++){
      const x=random()*381,y=random()*126
      g.fillStyle='#fff8e95a';g.fillRect(x,y,1.2,1.2)
    }
    for(let m=0;m<4;m++){
      g.fillStyle=['#68818d','#596572','#373f49','#172434'][m]
      g.beginPath();g.moveTo(-1,224)
      for(let x=0;x<400;x++){
        const c=120+m*27+22*Math.sin(.018*x+j*3+m*.387)+16*Math.sin(.034*x+m*3.763+row)-6*random()
        g.lineTo(x,c)
      }
      g.lineTo(400,224);g.fill()
    }
    if(j===0){
      g.fillStyle='#567783';g.fillRect(0,174,384,50)
      for(let x=0;x<636;x++){
        g.fillStyle=x%3?'#acc3cf61':'#293b4e55'
        g.fillRect(384*random(),174+50*random(),7*random(),1)
      }
    }
    if(row===0||j===1){
      for(let f=0;f<6;f++){
        const x=25+f*53,y=133+(random()-.46)*31
        g.fillStyle='#2f303a';g.fillRect(x,y,45,68)
        g.fillStyle='#1e252b';g.fillRect(x-4,y-7,53,9)
        for(let m=0;m<18;m++){
          g.fillStyle=random()>.34?'#ffdf97':'#3a414d'
          g.fillRect(x+3+(m%6)*7,y+6+10*Math.floor(m/6),4,7)
        }
      }
    }
    g.globalAlpha=.146
    for(let i=0;i<8;i++)for(let j=0;j<5;j++){
      if((i+j)%2)continue
      g.fillStyle='#fff3c9';g.beginPath();g.moveTo(50*i,48*j);g.lineTo(50*i+93,48*j)
      g.lineTo(50*i+44,48*j+69);g.fill()
    }
    g.restore()
  }
}

function display(e,x,h,w,n){
  const {l}=e,k=l.k
  const q=(u,y)=>l.q(x+w*u,.157,h+.576*w*y)
  e.bar(x-.053,x+w+.053,h-.055,h+.576*w+.051,black,.111,.022)
  const u=(n%3)/3,v=.5*Math.floor(n/3)
  k.art.illustration('TC101 · six campus studies',1152,448,landscapes)
  k.art.put('TC101 · six campus studies',[q(0,0),q(1,0),q(1,1),q(0,1)],
    [[u+.002,.502-v],[u+.331,.502-v],[u+.331,.997-v],[u+.002,.997-v]],0xffffff,undefined,false)
  e.panel(x+w-.232,x+w,h-.232,h-.111,0xc4c2b8,.064)
}

function studio(s){
  const {k,post,q}=s
  // Suspended rails and small angled lamps.
  for(let z=1.28;z<20;z+=2.183){
    post(-2.528,z,12.566,.174,7.627,8.729,0xe5dfd9,milk,0,true)
    for(let u=0;u<5;u++){
      const x=-7.4+2.47*u
      post(x,z,.023,.026,6.927,7.781,metal)
      beam(k,q(x,z,6.927),q(x+.123,z+.039,6.687),.139,.136,frame)
      s.diffuser(x+.123,z+.04,6.684,.084,.078,3.87,6.681,1.748)
      post(x+.123,z+.04,.093,.083,6.684,6.71,0xfff0d2,milk,0,true)
    }
  }
  for(let i=0;i<5;i++)post(-7.4+i*2.47,9.986,.064,19.893,6.939,7.041,milk,milk,0,true)
  post(3.803,14.936,.171,9.764,-.031,8.646,white)
  for(let j=0;j<2;j++)for(let i=0;i<72;i++){
    const x=j?-8.593:-8.624+i*.174,z=j?.27+.259*i:19.33
    post(x,z,j?.21:.172,j?.259:.212,.031,8.823,i%3?0xc5bcb8:0xafa79f)
  }
  const e=edge(s,[3.48,13.986],[-4.63,13.986])
  e.bar(-.037,e.w+.038,.018,3.148,white,.216,-.214)
  const r=edge(s,[-4.683,14.113],[-4.683,3.661])
  r.bar(-.014,r.w,.007,3.147,white,.164,-.137)
  for(let i=0;i<2;i++){
    display(e,.671+3.821*i,1.289,2.571,i)
    display(r,5.798+i*2.373,1.241,2.174,i+2)
  }
  const upper=edge(s,[3.379,18.989],[-3.974,18.989])
  display(upper,.622,4.116,5.997,5)
  upper.bar(.509,6.775,3.999,7.681,0x383738,.192,-.191,frame,true)
  // Short stair to the raised viewing platform at the back of the screen.
  post(-.154,16.65,7.321,4.877,2.873,3.158,white,milk,0,true)
  post(-3.141,13.63,1.37,1.356,2.864,3.158,white,milk,0,true)
  const steps=18,step=3.106/steps,run=.274
  for(let j=0;j<steps;j++){
    const z=8.031+run*(j+.5)
    post(-3.14,z,1.343,run+.006,.022,.052+step*(j+1),0xc7c6cc,0x5d6068)
    s.patch(-3.141,z,1.331,run-.007,0x575861,.062+step*(j+1))
  }
  for(const x of [-3.793,-2.481]){
    beam(k,q(x,8.036,1.15),q(x,12.962,4.217),.042,.043,milk)
    for(let i=0;i<5;i++){
      const z=8.055+1.222*i,h=.093+step*4.5*i
      post(x,z,.041,.044,h,h+1.064,milk)
    }
  }
  s.rail([3.48,14.27],[-2.38,14.27],3.158,1.059,milk)
  s.rail([-3.766,13.1],[-3.766,19.134],3.158,1.059,milk)
  k.passage('Stair',q(-3.14,8.046,.225),q(-3.14,12.947,3.159))
  // Low central display against a white, slightly irregular plinth.
  const island=arc(.408,6.543,1.641,1.171,0,pi*2,24)
  s.base(island.map(([x,z],i)=>[x+.087*Math.cos(6*i),z+.139*Math.sin(4*i)]),.041,.54,0xe2dfe0,white)
  post(.401,6.51,2.123,1.28,.541,.575,frame,0x384554)
  k.art.put('TC101 · six campus studies',[q(-.624,7.096,.581),q(1.439,7.096,.581),q(1.439,5.916,.581),q(-.624,5.916,.581)],[[.336,.005],[.661,.005],[.661,.496],[.336,.496]],0xffffff,undefined,false)
}

function globe(s){
  const {k,q}=s
  const x=-5.947,z=-2.942,r=1.12
  const key='Arts Centre · campus journal'
  k.art.illustration(key,1024,512,(g,w,h)=>{
    g.fillStyle='#fffcf2';g.fillRect(0,0,w,h)
    g.textAlign='center';g.textBaseline='middle'
    const line=['神仙湖   |   SHENXIAN LAKE','〇    大学艺术中心    〇','博 文 約 禮','让山与水在窗前相遇',
      'The garden changes with the light.','黄昏走过连廊，一片叶子的影子落在书页上。','T H E    L O N G    W A L K','从晨曦到星光']
    for(let y=0;y<47;y++){
      for(let i=0;i<6;i++){
        const j=(i*5+y*3)%8
        g.font=j===1?'bold 11px sans-serif':'9px serif';g.fillStyle=y%3?'#564e47':'#393734'
        g.fillText(line[j],(i+.5)*w/6,7+11*y,164)
      }
    }
  })
  const sphere=(i,j,R=1)=>{
    const a=2*pi*i/28,b=(j-6)*pi/12
    return q(x+r*Math.cos(a)*Math.cos(b)*R,z+r*Math.sin(a)*Math.cos(b)*R,1.199+r*Math.sin(b)*R)
  }
  for(let j=0;j<12;j++)for(let i=0;i<28;i++){
    k.art.put(key,[sphere(i,j),sphere(i+1,j),sphere(i+1,j+1),sphere(i,j+1)],
      [[i/28,j/12],[(i+1)/28,j/12],[(i+1)/28,(j+1)/12],[i/28,(j+1)/12]],
      0xfffaf0,j===0?[[0,2,3]]:j===11?[[0,1,2]]:undefined)
  }
  column(s,x,z,.768,.016,.23,0x87989b,28)
  column(s,x,z,.703,.227,.274,0xd6f8ea,24)
  s.diffuser(x,z,.261,0,0,1.851,.25,1.56)
  s.post(-5.556,-.986,4.666,.294,.042,2.824,white)
  s.post(-4.107,-1.178,1.426,.142,.341,2.421,0x424445)
  s.post(-4.268,-1.26,.309,.224,.227,2.57,0xadaeb4)
}

export function gallery(k,diag){
  const s=site(k,[...diag.p(entrance,side),diag.angle-pi/2],59.661)
  const {post,q,patch}=s,glass=[]
  // A full-height corner. The entrance looks down the oblique wing. The
  // long side gives a second view into the sunlit courtyard by Teaching C.
  patch(-2.517,9.673,12.538,19.357,'polished',.047,0xe6e4f0)
  post(-2.517,9.673,12.547,19.363,8.864,9.072,concrete,milk,0,true)
  for(const x of [3.74,-8.728]){
    post(x,0,.362,.321,-.176,9.009,white)
    for(let j=0;j<6;j++)post(x,1.998*j+.1,.085,.086,.017,8.96,black)
  }
  for(const z of [3.34,6.028,8.842])post(3.74,5.124,.085,10.221,z,z+.089,black)
  for(let i=0;i<=9;i++){
    const x=3.712-i*1.392
    if(Math.abs(x)>.955)post(x,0,.061,.098,.018,8.962,black)
  }
  for(const h of [3.309,5.918,8.771])post(-2.46,0,12.517,.087,h,h+.065,black)
  for(const [a,b] of [[-8.588,-.959],[.959,3.679]]){
    glass.push([q(a,0,.051),q(b,0,.051),q(b,0,8.914),q(a,0,8.914)])
  }
  glass.push([q(-.98,0,3.318),q(.98,0,3.318),q(.98,0,8.91),q(-.98,0,8.91)])
  glass.push([q(3.74,.007,.045),q(3.74,10.148,.045),q(3.74,10.148,8.853),q(3.74,.007,8.853)])
  pivot(s,glass)
  const e=edge(s,[3.659,-.064],[-8.717,-.064])
  // The white film corner cuts diagonally upwards. The room number
  // stays dark against it, while the smaller show lettering sits on glass.
  e.sign(.417,5.692,5.016,6.166,'大学艺术中心','UNIVERSITY ARTS CENTRE',{fg:'#fffcf0',serif:true},.082)
  e.sign(.818,3.277,4.19,4.847,'校园影像','CAMPUS STUDIES',{fg:'#fff8f3'},.087)
  e.sign(3.421,5.515,3.635,4.567,'展 览','EXHIBITION',{fg:'#fff9f2'},.087)
  const c=(u,h)=>e.l.q(u,.066,h)
  k.quad(c(5.878,3.425),c(7.251,3.425),c(7.251,5.693),c(5.878,4.794),white)
  e.sign(5.944,7.213,3.521,4.427,'TC101','',{fg:'#412e29',font:'800'},.083)
  for(let j=0;j<4;j++)for(let i=0;i<13;i++){
    const x=4.739+j*1.249,y=1.985+i*.059
    e.panel(x,x+1.101-(i%3)*.123,y,y+.021,0xf5e7d3,.073)
  }
  // Warm curtain folds against both returns, a clear transom over the door.
  for(const [l,r] of [[-8.56,-3.472],[2.455,3.553]]){
    const n=Math.ceil((r-l)/.149)
    for(let i=0;i<n;i++){
      const a=l+i*(r-l)/n,b=l+(i+1)*(r-l)/n
      s.panel([a,.271],[(a+b)*.5,.423],.197,8.904,i%5===2?0x99601c:0xb66a13)
      s.panel([(a+b)*.5,.423],[b,.271],.197,8.904,i%4?0xcc831b:0xeeaf40)
    }
  }
  for(const x of [3.468,3.541,3.614]){
    post(x,1.051,.074,1.206,.045,8.769,x<3.5?0x898588:0x737276)
  }
  for(let j=0;j<14;j++)post(3.411,.574+j*.077,.069,.029,.062,8.751,0x77737a)
  const exit=edge(s,[-.943,.198],[.943,.198])
  exit.bar(.403,1.49,2.652,2.994,0x257352,.109)
  exit.sign(.447,1.451,2.668,2.979,'安全出口','EXIT',{fg:'#dcffdd'},.123)
  for(const m of signs){
    post(1.621*m,.228,.344,.424,.044,8.832,white)
    post(m*2.119,.236,.416,.237,.045,8.628,0x996229)
  }
  for(const x of [1.981,2.688])post(x,-.694,.701,.751,.031,1.227,0xf1f1ee,milk)
  const sign=edge(s,[1.464,-.926],[.994,-.926])
  sign.bar(.01,.459,1.037,1.331,frame,.078,-.04)
  sign.sign(.026,.444,1.054,1.319,'参观须知','VISITOR GUIDE',{bg:'#fffefa',fg:'#453631'},.051)
  post(1.227,-.922,.035,.047,.073,1.148,black)
  post(1.231,-.922,.302,.319,.038,.087,black)
  post(-2.281,-1.736,.49,3.064,.707,.766,oak)
  post(-2.521,-1.731,.216,2.787,.244,.291,oak)
  for(const z of [-.548,-1.614,-3.046]){
    for(const x of [-2.063,-2.495]){
      post(x,z,.048,.074,.023,.729,frame)
      post(x,z,.147,.131,.014,.05,frame)
    }
    post(-2.281,z,.505,.065,.635,.707,frame)
  }
  globe(s)
  studio(s)
  k.flush('TC101 · gallery and pivot doors')
  for(const [j,pts] of glass.entries())k.quad(...pts,j<3?0xe99125:0x8ea9c1)
  k.flush('TC101 · amber corner glazing',false,new T.MeshLambertMaterial({name:'clearGlass',vertexColors:true,transparent:true,opacity:.282,depthWrite:false,side:T.DoubleSide}))
  k.passage('TC101 · gallery',q(.013,-4.123,.045),q(0,3.567,.059),q(-3.14,3.82,.056),q(-3.14,7.902,.056),q(-3.14,12.881,3.159),q(-3.14,16.251,3.159))
}
