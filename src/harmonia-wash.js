// Washers, two common sinks and the freestanding rack in 199. Machine
// labels and the instruction panel are new drawings at roughly sign scale.
import {signs,pi} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {paint,soft} from './harmonia-rooms.js'
const enamel=0xf2f2ed,chrome=0xa9acac,steel=0x7d878c,ruby=0xad2428,ink=0x222a34
const tube=(s,a,b,r,c)=>beam(s.k,s.q(...a),s.q(...b),r,r,c)

function frontLoader(f,n){
  const {post,q,k}=f
  post(0,0,.779,.837,.045,1.164,enamel,paint)
  post(0,-.011,.796,.889,1.143,1.191,paint)
  post(0,.426,.753,.031,.04,.16,0xc6c9c7)
  post(0,.432,.731,.027,.193,.832,enamel)
  post(0,.432,.734,.027,.858,1.126,0xd8d8d9)
  post(.083,.452,.483,.021,.932,1.086,frame)
  post(.153,.465,.112,.014,.999,1.06,ink)
  for(let j=0;j<6;j++){
    post(j*.068-.084,.465,.041,.012,.954,.974,j>3?ruby:metal)
    if(j<3)post(j*.039-.051,.461,.029,.014,1.031,1.063,chrome)
  }
  post(-.259,.462,.161,.038,.943,1.097,paint)
  post(-.256,.49,.141,.021,1.012,1.047,grey)
  const e=edge(f,[-.4,.45],[.4,.45])
  e.sign(.031,.416,.837,.914,'洗衣　0'+n,'',{bg:'#a72028',fg:'#fff5e1'},.021)
  e.panel(.643,.721,.856,.929,frame,.022)
  e.panel(.648,.709,.872,.922,0x7ca5be,.024)
  const p=(j,r,z)=>q(Math.cos(pi*j/14)*r,z,.496+Math.sin(pi*j/14)*r)
  const rings=[[.327,.439,chrome],[.312,.468,paint],[.281,.498,enamel],[.247,.489,steel],[.219,.475,ink],[.197,.453,0x38414c]]
  for(let j=0;j<28;j++){
    for(let i=1;i<rings.length;i++){
      const [a,z]=rings[i-1],[b,Z,c]=rings[i]
      k.quad(p(j,a,z),p(j+1,a,z),p(j+1,b,Z),p(j,b,Z),i===3&&j<9?0xf7fafb:c)
    }
    k.triangle(p(j,.198,.453),p(j+1,.198,.453),q(0,.448,.491),j<13?0x394353:0x1e2632)
    if(j>2&&j<10)k.quad(p(j,.18,.456),p(j+1,.18,.456),p(j+1,.168,.457),p(j,.168,.457),0x68788c)
  }
  post(.267,.492,.073,.042,.419,.584,0xc3c4c4)
  for(const i of signs)for(const j of signs)
    post(i*.322,j*.355,.058,.048,.011,.054,steel)
}

function dryer(s){
  const {post}=s
  post(1.722,.697,.769,.908,.041,1.227,enamel)
  post(1.721,.711,.786,.911,1.216,1.263,paint)
  post(1.856,.727,.529,.745,1.253,1.288,grey)
  post(2.007,.722,.127,.66,1.269,1.446,soft)
  post(1.931,.699,.032,.602,1.303,1.415,ink)
  for(let i=0;i<7;i++)post(1.912,.444+i*.08,.016,.051,1.345,1.367,chrome)
  const g=room(s,1.349,.698,pi/2)
  g.post(0,.02,.783,.074,.228,1.166,0xb7bdc2)
  g.post(0,.062,.731,.051,.245,1.136,paint)
  g.post(-.269,.111,.074,.045,.675,.874,metal)
  g.post(-.258,.144,.066,.072,.688,.865,enamel)
  for(let j=0;j<7;j++)g.post(.032,.049,.672,.026,.062+j*.021,.074+j*.021,0xaeb6bd)
  const e=edge(g,[-.42,.09],[.42,.09])
  e.sign(.091,.324,.965,1.068,'烘　干','',{bg:'#b51b27',fg:'#fffbea'},.028)
  e.panel(.311,.446,.722,.846,0x808488,.025)
  e.panel(.329,.417,.755,.824,0xeeeeea,.033)
  const wall=edge(s,[2.121,-2.679],[2.121,1.212])
  wall.sign(1.328,1.762,1.437,1.708,'洗衣机','WASHER',{fg:'#555d67',bg:'#e2e4df'},.014)
  wall.panel(1.177,1.263,1.266,1.431,paint,.014)
  for(const z of [-.443,.552]){
    column(s,2.017,z,.069,1.099,2.885,0xdadbd6,12)
    for(let i=0;i<4;i++)column(s,2.017,z,.077,1.125+i*.496,1.182+i*.496,0xdedddb)
    tube(s,[2.118,z+.201,1.61],[2.101,z-.051,1.179],.024,frame)
    post(2.124,z+.198,.039,.14,1.504,1.678,paint)
  }
}
const grey=0xabadae
function basin(g){
  const {post}=g
  for(const i of signs){
    for(const j of signs)post(.284*i,.262*j,.037,.037,.012,.807,steel)
    post(0,.261*i,.615,.029,.119,.151,chrome)
    post(.276*i,0,.028,.531,.126,.164,chrome)
    post(i*.303,0,.054,.603,.58,.855,enamel)
    post(0,i*.272,.572,.055,.577,.853,paint)
  }
  post(0,0,.554,.536,.569,.611,paint)
  column(g,0,-.066,.044,.611,.616,steel)
  column(g,0,-.068,.037,.157,.57,chrome)
  post(0,-.22,.077,.353,.119,.181,steel)
  post(0,-.213,.581,.102,.731,.863,soft)
  column(g,0,-.228,.036,.856,.929,steel)
  let a=[0,-.226,.912]
  for(let i=0;i<=10;i++){
    const t=pi*i/10,b=[0,-.126-.103*Math.cos(t),.946+.147*Math.sin(t)]
    tube(g,a,b,.018,metal)
    a=b
  }
  post(.058,-.23,.086,.032,.884,.93,chrome)
  column(g,.106,-.231,.016,.868,.961,metal)
}
const soap=[0x2c6cb3,0x153674,0xeeeade,0xe9e8e5,0x65bece,0x4079a1,0x84a73c,0xe6ae52]
function bottle(s,x,z,y,t,c){
  column(s,x,z,.061,y,y+t*.752,c,8,.066)
  column(s,x,z,.066,y+t*.747,y+t*.91,c,8,.027)
  column(s,x,z,.031,y+t*.892,y+t,c===soap[0]?0xffffff:0x285194,8)
  column(s,x,z,.068,y+t*.231,y+t*.491,c===soap[0]?0x9bceee:0xe6e7d7,8)
  s.post(x+.067,z,.057,.058,y+t*.582,y+t*.728,c)
}

function shelf(s){
  const {post}=s
  for(const x of [-.854,.439])for(const z of [1.94,2.297])
    post(x,z,.021,.021,.019,1.358,ink)
  for(let i=0;i<4;i++){
    const y=.117+i*.373
    for(const z of [1.939,2.297]){
      post(-.21,z,1.306,.026,y-.044,y+.017,frame)
      post(-.21,z,1.306,.017,y+.087,y+.108,ink)
    }
    for(let j=0;j<26;j++)post(-.836+j*.051,2.123,.009,.377,y,y+.017,frame)
    if(i===0){
      column(s,.198,2.069,.104,.133,.24,0xccd5db,15,.149)
      column(s,.198,2.069,.136,.231,.249,0xa4abb1,15)
    }
    for(let j=0;j<8;j++){
      if((i*3+j*2)%11===0||i===0&&j>2)continue
      bottle(s,-.78+j*.155,2.081+.063*Math.sin(i+j),y+.026,
        .198+(i*j+j*7)%4*.034+i*.024,soap[(i*2+j+(i===3?3:0))%8])
    }
  }
  const e=edge(s,[-.935,1.872],[-.935,-.349])
  e.panel(.062,1.868,.958,2.114,paint,.019)
  for(const y of [.968,1.533,2.076])e.panel(.067,1.87,y,y+.034,ruby,.035)
  for(const j of [0,1]){
    const x=.121+.86*j
    e.sign(x,x+.72,1.856,2.048,j?'烘干流程':'洗衣流程','',{fg:'#a82127'},.047)
    for(let k=0;k<4;k++){
      const u=x+k%2*.393,y=1.336-Math.floor(k/2)*.346
      e.sign(u,u+.097,y+.338,y+.449,String(k+1),'',{fg:'#2c2925'},.047)
      for(let a=0;a<3;a++)e.panel(u+.119,u+.331,y+.337+a*.043,y+.347+a*.043,steel,.044)
      e.panel(u+.039,u+.234,y+.157,y+.306,grey,.043)
      e.panel(u+.053,u+.219,y+.175,y+.272,enamel,.047)
    }
  }
}
function ducts(s){
  const {post}=s
  const box=(x,z,w,d,b,h)=>{
    post(x,z,w,d,b,h,0xa8b7bd,0xb6c5ce,0,true)
    const n=Math.ceil(Math.max(w,d)/1.027)
    for(let j=0;j<n;j++){
      const t=j/n-.5
      post(x+(w>d?w*t:0),z+(w>d?0:d*t),w>d?.025:w+.011,w>d?d+.022:.024,b-.014,h+.007,0x808b91,metal,0,true)
    }
  }
  box(-.591,-1.573,.51,2.437,2.454,2.829)
  box(.781,-.179,2.755,.478,2.439,2.801)
  box(1.64,-.371,.429,2.81,2.437,2.804)
  box(-1.158,-2.363,.929,.488,1.991,2.863)
  box(-.541,-2.487,.634,.454,2.023,2.846)
  for(const x of [-1.012,1.225]){
    post(x,-.164,.068,5.168,2.984,3.042,x<0?paint:0x8c292d)
    for(const z of [-1.809,.617,1.921])post(x,z,.011,.013,2.997,3.291,frame)
  }
  tube(s,[-2.409,.627,2.923],[2.126,.627,2.923],.054,0x923331)
  for(const x of [-1.704,.544]){
    post(x,-1.339,.077,1.662,2.487,2.544,steel)
    s.diffuser(x,-1.339,2.477,.071,1.614,3.566,2.421,1.024)
  }
  post(.489,1.585,.089,1.359,2.863,2.926,chrome)
  s.diffuser(.489,1.585,2.834,.073,1.288,3.476,2.816,1.018)
  post(2.051,1.239,.1,.103,.039,2.91,paint)
}

export function laundryFittings(s){
  const {post}=s
  post(1.688,-1.501,.932,1.756,.015,.079,steel,metal)
  post(1.728,.618,.926,.991,.015,.077,steel,metal)
  frontLoader(room(s,1.681,-1.902,pi/2,.071),1)
  frontLoader(room(s,1.681,-1.075,pi/2,.071),2)
  dryer(room(s,0,-.063,0,.061))
  for(const z of [-2.247,-1.541,-.835])basin(room(s,-2.061,z,-pi/2))
  for(const [u,r,c] of [[-.521,.089,0xaac1bc],[.844,.119,0x499fc9]]){
    const z=-2.529
    column(s,u,z,r,.023,.453,c,14,r*1.478,false)
    column(s,u,z,r*1.521,.432,.49,c,14,r*1.562,false)
  }
  for(const i of signs){
    const u=.086+i*.32
    post(u,-2.521,.564,.451,.048,.431,i===1?0x75a43c:0xb63154)
    post(u,-2.505,.591,.474,.407,.478,i===1?0xc9a8b7:soft)
    post(u,-2.256,.117,.02,.263,.431,frame)
  }
  for(let j=0;j<3;j++)bottle(s,-1.321+.21*j,-2.631,1.056,j?.213:.256,j?soap[2*j]:ruby)
  post(-2.327,-2.243,.039,.044,.863,1.947,grey)
  post(-2.327,-2.49,.041,.63,1.887,1.926,metal)
  shelf(s)
  ducts(s)
}
