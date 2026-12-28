// Shaw A, VR 91 and the lobby photograph in the 2023 college guide.
// Dimensions of the circulation between this lobby and A101–103 are
// estimates. The doors, sign, window seat and desk share the same datum.
import {pi,signs} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {lights,pot} from './sports-fixtures.js'
import {room,white,ink,black,picture} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {aircon} from './food-hall.js'
import {lounge} from './library-fixtures.js'
import {glassPair} from './passage-doors.js'
import {glassWall} from './north-rooms.js'

export const T=4.313,aperture=[-4.445,-.683,-15.864,-9.519]
const L=-5.426,R=8.021,H=3.936,door=-3.3,side=-6.548
const lemon=0xe3c83a,bright=0xffec81,slate=0x323a41,grey=0x777e80,brown=0x753b2b
function collage(c,w,h){
  c.fillStyle='#e8ebe7';c.fillRect(0,0,w,h)
  let seed=82491
  const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<62;i++){
    const x=w*rnd()-39,y=h*rnd()-35,W=49+rnd()*113,U=55+rnd()*116
    c.save()
    c.beginPath();c.rect(x,y,W,U);c.clip()
    c.fillStyle=['#c5c6bc','#b0b8bb','#81878d','#999b92'][i%4];c.fillRect(x,y,W,U)
    c.translate(x,y+U)
    c.transform(1,rnd()*.76-.37,.19*rnd()-.11,.94,0,0)
    c.fillStyle=['#525c65','#a4abac','#696d70','#848272','#c7c5b8'][i%5]
    c.fillRect(0,-U*.865,W*.65,U)
    for(let j=0;j<12;j++)for(let n=0;n<7;n++){
      c.fillStyle=rnd()<.4?'#5c6876':rnd()>.18?'#d1d6ce':'#c8b57b'
      c.fillRect(n*12,-j*12-6,8,8)
    }
    c.fillStyle='#3c424d';c.fillRect(W*.698,-U*.67,W*.28,U)
    for(let j=1;j<15;j++){
      c.fillStyle='#9b9f99';c.fillRect(W*.708,-j*9,W*.263,3)
    }
    c.restore()
  }
  c.fillStyle='rgba(246,246,231,.93)';c.fillRect(121,119,528,126)
  c.fillRect(121,224,255,59)
  c.fillStyle='#3e4549';c.textAlign='center'
  c.font='bold 93px "STKaiti","Kaiti SC",serif'
  c.fillText('逸 夫 書 院',385,216,501)
  c.font='600 20px serif';c.fillText('S H A W   C O L L E G E',247,254,215)
  for(let i=1;i<7;i++){
    c.fillStyle='rgba(255,255,255,.42)';c.fillRect(i*w/7,0,4,h)
    c.fillStyle='rgba(42,51,51,.12)';c.fillRect(i*w/7-3,0,3,h)
  }
}
function canvas(c,w,h,heat=false){
  c.fillStyle=heat?'#c9944a':'#9ca750';c.fillRect(0,0,w,h)
  let n=942
  const r=()=>((n=n*16807%2147483647)/2147483647)
  for(let i=0;i<1643;i++){
    const u=r(),v=r(),level=.287+Math.cos(u*7)*.13+.51*r()
    const hues=heat?['#d36820','#84383b','#c6592e','#872344','#de9443','#cd5122','#384b55']:
      v<.36?['#5f7892','#c7b35a','#97ad42','#d8dd72','#5d8442','#4a7a42','#b2ac4e']:
      ['#608da2','#99af6c','#316878','#4e6a7e','#456575','#316794','#78928e']
    c.fillStyle=hues[Math.floor(r()*7)]
    c.beginPath();c.ellipse(u*w,v*h,6+26*r(),3+14*r(),level*4,0,pi*2);c.fill()
  }
}
function lobbyDoor(s,p){
  const {k,q,post}=s
  glassWall(s,p,[L,0],[.381,0],3.797,[[door-L,1.506,'',glassPair('Shaw A foyer',88,{frame:slate})]],
    {frame:slate,height:2.375,outdoor:true})
  post((L+.381)/2,.041,.381-L,.18,3.781,4.043,white)
  post(door,-.085,.452,.102,2.497,2.679,0x195137)
  s.sign([door+.217,-.15],[door-.217,-.15],2.513,2.664,'安全出口','',{fg:'#d9ffda',bg:'#16553b'})
  for(const [x,X] of [[L,door-.746],[door+.746,.381]])post((x+X)/2,.011,X-x,.107,.998,1.049,0xa84b44)
  // The free-standing A and the red pipe are visible through the
  // lobby doors. Keep clearance both sides of the letter.
  const x=-1.382,z=3.834
  const pt=(u,y)=>q(x+u,z,y)
  for(const j of signs)beam(k,pt(j*1.192,.041),pt(j*.093,3.512),.243,.417,0x5c6368)
  post(x,z,1.856,.367,1.139,1.36,0x656c72)
  post(x,z,.353,.353,3.304,3.59,0x656c72)
  for(const j of signs)post(x+j*1.157,z,.536,.618,-.154,.126,0x474957)
  for(const u of [-4.651,-4.417]){
    beam(k,q(u,0,3.431),q(u,4.03,3.431),.059,.082,0xad3632)
    for(let i=0;i<3;i++)post(u,.65+i*1.33,.101,.071,3.352,4.033,metal)
  }
  beam(k,q(-4.664,2.142,3.447),q(1.387,2.142,3.447),.091,.106,0xb73835)
  pot(s,-4.818,1.221,1.457)
  post((R+.364)/2,.011,R-.364,.189,-.083,H,white)
  const loungeWall=edge(s,[R,-.093],[.369,-.093])
  picture(loungeWall,4.341,2.379,2.317,1.338,'Shaw · warm landscape',(c,w,h)=>canvas(c,w,h,true),.056)
  loungeWall.bar(5.953,6.554,.005,1.714,0xb4b5b7,.057,.035)
  loungeWall.bar(5.992,6.508,.082,.731,0xb83228,.014,.097)
  loungeWall.sign(6.04,6.5,1.074,1.422,'消火栓','',{fg:'#ae372a',bg:'#dbd9d7'},.111)
  post(1.055,-.176,.141,.193,3.013,3.828,milk)
  // Side access beside the window. The small door opens to the A101
  // passage beneath the outer edge of the upper floor.
  glassWall(s,p,[R,-7.819],[R,-5.611],H,[[7.819+side,1.512,'',glassPair('Shaw A side',-88,{frame:slate})]],
    {frame:slate,height:2.475,outdoor:true})
  post(R,-6.716,.21,2.223,2.464,H,white)
  s.sign([R-.125,side-.207],[R-.125,side+.207],2.601,2.784,'出口','',{fg:'#eeffd3',bg:'#26553a'})
  lights(s,p,[R,-5.621],[R,-.112],4,.042,3.696,.052,frame,false)
  post(R,-2.846,.172,5.623,3.673,4.038,white)
  for(let i=0;i<4;i++){
    const v=-4.948+i*1.379,Y=1.973+Math.cos(i*1.81)*.223
    post(R-.077,v,.077,1.366,Y,3.728,0xe6e8d6)
    post(R-.112,v,.079,1.374,Y,Y+.058,milk)
    if(i===0||i===3)post(R-.152,v,.021,1.31,.145,Y,0xe1e4d3)
  }
  pot(s,7.514,-5.204,.862)
  const bench=room(s,7.249,-3.501,-pi/2)
  for(const a of signs)for(const b of signs)beam(k,bench.q(a*.896,b*.384,.036),bench.q(a*.812,b*.343,.392),.031,.031,frame)
  bench.post(0,0,1.827,.797,.341,.556,0x748138)
  bench.post(-.494,-.124,.543,.218,.537,.923,0x4b502b)
  for(let i=0;i<7;i++)bench.post(0,.221+i*.031,1.429+i*.039,.199,.48+i*.102,.604+i*.102,0x637633)
  lounge(s,4.596,-1.211,3.964,0,0x303338)
  for(let j=0;j<2;j++)column(s,4.882+j*.854,-2.295,.349,.05,.435,0xb6ad51,12)
  post(2.925,-2.02,1.362,.819,.377,.452,0x99874d,0xd2cb93)
  for(const j of signs)post(2.926+j*.527,-2.02,.111,.659,.01,.382,0x665f48)
  k.passage('Shaw A · from arcade',q(door,5.541,-.053),q(door,.043,.01),q(door,-2.371,.007),q(.194,-4.893,.019))
  k.passage('Shaw A · to A101 passage',q(.194,-4.893,.019),q(2.004,-4.911,.016),q(4.219,-5.366,.012),
    q(6.23,-5.928,.013),q(7.121,side,.01),q(R,side,.022),q(8.703,side,.02))
}

function reception(s,p){
  const {post,q,k}=s
  const end=-8.299,x=2.422,z=-7.404
  post(5.247,end,5.778,.186,-.06,H,white)
  post(3.017,-10.083,.211,3.704,-.029,H,white)
  post(2.673,-8.906,.637,1.093,-.041,H,white)
  post(2.695,-9.446,.614,.169,-.017,H,white)
  post(2.686,-9.643,.383,.085,1.316,1.706,ink)
  post(2.684,-9.589,.297,.062,1.381,1.623,0x597466)
  const face=edge(s,[x,end+.127],[7.991,end+.127])
  picture(face,1.854,2.471,2.718,1.224,'Shaw · hillside',canvas,.073)
  // Dark wood, pale stainless kick and L-shaped white stone cap.
  for(const [u,U,v,V] of [[2.472,6.427,z-.271,z+.271],[2.458,3.013,-9.187,z+.218]]){
    post((u+U)*.5,(v+V)*.5,U-u,V-v,.039,.163,metal)
    post((u+U)*.5,(v+V)*.5,U-u+.013,V-v+.014,.162,1.017,brown)
    post((u+U)*.5,(v+V)*.5,U-u+.07,V-v+.078,1.005,1.087,0xf3ead9)
  }
  for(let i=0;i<5;i++)post(2.664+.756*i,z+.284,.016,.029,.184,.972,0x6a3526)
  for(const x of [3.018,4.61,5.91]){
    post(x,z,.05,.087,1.043,1.256,metal)
    post(x,z,.57,.065,1.142,1.473,black)
    post(x,z+.16,.623,.172,1.085,1.126,0x424349)
  }
  post(4.333,z+.319,1.247,.111,.505,.862,white)
  s.sign([3.735,z+.383],[4.925,z+.383],.529,.841,'逸夫書院','SHAW COLLEGE',{fg:'#65525d',bg:'#f3ede4',serif:true})
  for(let j=0;j<4;j++){
    const u=3.111+.171*j
    post(u,z+.258,.151,.056,1.092,1.369+j*.027,[0x7b9e96,0x87619b,0xd69d83,0xe2bc68][j])
  }
  pot(s,2.31,-7.159,1.114)
  pot(s,6.346,-7.822,.788)
  // The gates are behind and to the left of the desk. The rear door
  // belongs to the residential part, separate from the public staircase.
  for(let j=0;j<3;j++){
    const u=1.232+j*.759
    post(u,-11.726,.143,1.181,.008,.897,0x797c83)
    for(const t of signs)post(u+t*.083,-11.704,.027,1.173,.049,.916,0xcbcdd1)
    post(u,-11.724,.232,1.198,.889,.997,0x898b8b)
    post(u,-11.229,.147,.165,.996,1.019,black)
    post(u,-11.107,.153,.066,.764,.873,0x55728d)
    post(u,-11.069,.063,.013,.805,.856,0xbaffb0)
    if(j<2)p.push([q(u+.095,-11.74,.188),q(u+.654,-11.74,.188),q(u+.654,-11.74,.939),q(u+.095,-11.74,.939)])
  }
  post(1.125,-16.171,3.846,.186,-.091,4.132,lemon)
  post(2.999,-13.411,.197,5.693,.001,4.059,white)
  post(1.706,-16.033,1.463,.156,.021,2.172,grey)
  post(1.706,-15.944,.065,.062,.141,2.139,frame)
  post(1.296,-15.924,.351,.076,1.429,1.626,white)
  pot(s,-.097,-12.839,1.723)
  // The recess to the left of the stair has a narrow window and a
  // white vending cabinet in front of it.
  post(L,-5.199,.186,10.438,.005,4.157,white)
  post(L,-9.221,.397,.777,.016,4.05,white)
  lights(s,p,[L,-10.349],[L,-16.269],4,.092,3.856,.08,frame,false)
  post(L,-13.318,.176,6.022,3.851,4.029,white)
  post(-2.67,-16.185,5.568,.218,.003,4.189,lemon)
  post(-4.868,-12.68,.914,.793,.011,1.996,white)
  for(let i=0;i<3;i++)for(let j=0;j<7;j++){
    const x=-5.198+j*.109,y=.869+i*.301
    post(x,-12.241,.089,.109,y,y+.191,[0x578799,0x514a61,0x6275b3,0xdca55a][(i+j)%4])
    post(x,-12.24,.047,.083,y+.19,y+.231,0xbd7645)
  }
  post(-4.845,-12.229,.743,.126,.271,.489,ink)
  pot(s,-4.337,-12.043,1.189)
  const art=edge(s,[L+.091,-.041],[L+.091,-9.28])
  picture(art,4.613,1.982,5.694,3.797,'Shaw · A collage',collage,.047)
  for(const u of [.284,1.128,1.461,7.555,8.555]){
    art.bar(u-.029,u+.028,.022,3.846,0x53555c,.141,.022)
    art.bar(u-.16,u+.164,.02,.213,metal,.239,.044)
  }
  post(-5.116,-.687,.348,.715,.019,.279,ink)
  post(-5.095,-.682,.367,.532,.081,.201,0xf1f8f5)
}
function stairs(s){
  const {k,q,post}=s
  const [l,r,t,h]=aperture
  const a=-10.607,b=-14.271,n=13,land=T/2+.018,top=T+.018,X=-1.573,U=-3.349
  for(let j=0;j<2;j++){
    const v=j?b:a,V=j?a:b,x=j?U:X,Y=j?land:.018
    for(let i=0;i<n;i++){
      const z=v+(V-v)*(i+.5)/n,y=Y+(i+1)*T*.5/n
      post(x,z,1.641,Math.abs(V-v)/n+.003,y-.275,y,0x9da19d,0xc1c3b9,0,true)
      post(x,z-.391*(V-v)/n,1.546,.044,y,y+.008,0x585953)
    }
    for(const i of signs){
      const u=x+.821*i
      beam(k,q(u,v,Y+1.039),q(u,V,Y+T/2+1.039),.083,.069,0x794327)
      beam(k,q(u,v,Y-.016),q(u,V,Y+T/2-.016),.143,.336,white)
      for(let l=0;l<=13;l++)post(u,v+(V-v)*l/13,.033,.041,Y+T*l/26-.011,Y+T*l/26+1.036,frame)
    }
  }
  post((l+r)/2,(t+b)/2,r-l,b-t+.002,land-.258,land,white,0xcccabc,0,true)
  s.rail([l+.14,t+.073],[r-.077,t+.073],land,.981,frame,.243)
  post((l+r)/2,(a+h)/2,r-l,h-a,top-.358,top,white,0xccc9bf,0,true)
  // Solid white cheeks project past the handrail at the stair foot.
  post(-2.242,-11.659,.327,2.159,.018,2.89,white)
  post(-.863,-10.699,.188,.238,.017,1.09,white)
  for(let i=0;i<13;i++)post(-.861,a+(b-a)*(i+.5)/n,.179,.288,.034,.88+(i+1)*T/(2*n),white)
  post(-2.412,-12.415,.17,3.69,-.021,3.142,white)
  post(-2.519,-10.69,.498,.41,.008,3.331,white)
  post(-2.467,-10.694,.453,.462,.005,.197,grey)
  post(-4.152,-13.626,.19,2.247,-.032,2.122,white)
  post((l+r)/2,h,r-l,.163,T-.472,T+.025,white,white,0,true)
  // The white apron under the projecting landing and the parapet
  // round the cut can both be seen from the mosaic wall.
  post(-2.536,h-.238,3.437,.194,2.947,top-.305,white,white,0,true)
  post(-2.536,h-.882,3.437,1.221,2.947,3.128,white,white,0,true)
  post(-3.181,h-.921,.731,1.391,2.711,3.167,white)
  post(-2.574,-11.117,.463,1.285,.079,2.947,white)
  k.passage('Shaw A · foyer to A201',q(.194,-4.893,.019),q(X,-7.458,.016),
    q(X,a,.018),q(X,b,land),q(X,-15.052,land),q(U,-15.052,land),
    q(U,b,land),q(U,a,top),q(U,-9.421,top),q(-3.168,-5.871,T+.007))
}

function ceilingGrid(s,x,X,z,Z,y,c){
  const {post}=s,w=X-x,d=Z-z,u=(x+X)/2,v=(z+Z)/2
  post(u,v,w,d,y,y+.137,c,c,0,true)
  const m=Math.round(w/.598),n=Math.round(d/.609)
  for(let i=0;i<=m;i++)post(x+i*w/m,v,.011,d,y-.012,y+.027,0xa8aa9e)
  for(let i=0;i<=n;i++)post(u,z+i*d/n,w,.011,y-.014,y+.027,0xaaa99b)
  for(let i=1;i<m;i+=4)for(let j=1;j<n;j+=5){
    const a=x+(i+.5)*w/m,b=z+(j+.5)*d/n
    column(s,a,b,.068,y-.029,y+.009,0xfff9db,8)
    s.diffuser(a,b,y-.045,.136,.144,3.059,2.872,.807)
  }
}
export function shawFoyer(s,p){
  const {post}=s
  lobbyDoor(s,p)
  reception(s,p)
  stairs(s)
  // The yellow band crosses the doorway and widens towards the
  // window end. White ceiling tiles stop above the foot of the stairs.
  ceilingGrid(s,L,R,-8.404,-5.621,3.873,0xe5e8e8)
  post(-1.432,-9.133,2.767,1.428,3.908,4.011,lemon,lemon,0,true)
  post(.153,-8.919,1.636,1.137,3.842,4.001,lemon,lemon,0,true)
  post(-.542,-12.285,.223,7.498,3.669,4.086,0xe9ca37,0xe9ca37,0,true)
  ceilingGrid(s,L,-2.418,-5.621,.036,3.873,0xeeeef1)
  ceilingGrid(s,-2.41,R,-5.608,.029,3.796,0xe8d662)
  ceilingGrid(s,.949,3.002,-16.051,-8.382,3.872,0xe9eae7)
  post(.142,-12.622,1.637,6.28,3.803,4.042,lemon,lemon,0,true)
  post(2.789,-5.612,10.398,.08,3.769,3.862,bright,bright,0,true)
  post(-2.408,-2.774,.084,5.635,3.772,3.858,bright,bright,0,true)
  for(const u of [-1.215,2.244,5.218])aircon(s,u,-3.744,3.767)
  const cool=0xb5b8ae
  s.patch(-1.683,-1.676,4.021,3.013,'shawTile',.021,0xc2cbcf)
  s.patch(2.652,-4.312,10.649,3.269,'shawTile',.024,0xc6cac9)
  for(const i of [-1,0,1]){
    s.patch(.187+i*1.443,-1.794,.405,1.444,cool,.032)
    s.patch(.187+i*1.443,-5.148,.187,.787,0xaab1ab,.035)
  }
  for(let i=0;i<5;i++)s.patch(i*1.512+.609,-4.142,.827,.141,cool,.034)
  post(5.275,-8.31,5.877,.159,3.932,4.081,white,white,0,true)
}
