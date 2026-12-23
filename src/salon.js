// Both sides of the pedestrian arcade in VR 135. The shop's area was
// published by the university. Bay widths, positions of the mirrors,
// lengths of the return walls and the lounge layout are interpretations.
import {site,signs,pi,rectCorners,arc} from './site.js'
import {edge,metal,frame,milk,concrete} from './envelope.js'
import {raised} from './cast-type.js'
import {beam,column} from './spatial.js'
import {doorBay} from './quadrangle-food.js'
import {pot} from './quadrangle-shops.js'
import {register} from './retail-counter.js'
import {chair} from './hall-furniture.js'

const brass=0x938664,lead=0x535667,cream=0xe7e2d6,pearl=0xfffdf5,black=0x202127
const butter=0xf3ca4a,ochre=0xd8a633,wood=0x94663f,chestnut=0x553928,red=0xb83244
const interior=3.412,signLight=0xf8fcff,door=5.89

function shell(f,w,d,floor,hue,wall){
  const {k,post,patch}=f
  k.region?.(f,rectCorners(w/2,-d/2,w,d),[],0)
  post(w/2,-d/2,w,d,-.118,-.016,metal)
  patch(w/2,-d/2,w,d,floor,0,hue)
  post(w/2,-d/2,w,d,interior,4.517,wall,concrete,0,true)
  for(const x of [.064,w-.064])post(x,-d/2,.128,d,-.071,interior,wall)
  post(w/2,-d+.052,w,.104,-.055,interior,wall)
  for(const x of [.151,w-.151])post(x,-d/2,.076,d,.015,.123,lead)
}

// Hydraulic foot pump, steel foot bar and a padded back. +x points
// from the station towards the backrest. Adjacent stations share a mirror.
function swivel(f,x,z,m){
  const {post,k,q}=f
  f.base(arc(x,z,.336,.336,0,2*pi,14),0,.046,black)
  column(f,x,z,.094,.042,.486,lead,8,.061)
  column(f,x,z,.122,.406,.512,black,8,.191)
  post(x,z,.54,.569,.466,.613,black,0x3e3f46)
  beam(k,q(x+.226*m,z,.543),q(x+.344*m,z,1.083),.601,.142,black)
  for(const t of signs){
    const u=z+t*.295
    post(x+.108*m,u,.196,.053,.532,.761,black)
    post(x,u,.453,.092,.731,.822,black,0x32353c)
    beam(k,q(x-.192*m,z+.205*t,.512),q(x-.44*m,z+.205*t,.228),.027,.028,metal)
  }
  post(x-.437*m,z,.134,.482,.207,.241,metal,black)
  post(x+.31*m,z,.047,.195,.103,.133,metal)
}

function station(f,x,z,side=false){
  const {post}=f,d=side?.348:.771,h=side?2.321:1.948
  post(x,z,d,1.361,.002,.811,lead,metal)
  post(x,z,d+.084,1.417,.787,.865,metal,0xb0b5b3)
  post(x,z,.146,1.266,.855,h,black)
  for(const m of side?[1]:signs){
    const u=x+m*.077
    post(u,z,.024,1.188,.913,h-.043,0xb4cad0)
    for(const n of signs){
      post(u+m*.018,z+n*.584,.037,.047,.905,h-.046,pearl)
      const a=x+m*(d*.5+.007)
      for(let i=0;i<3;i++)post(a,z+n*.304,.042,.551,.135+.208*i,.157+.208*i,black)
    }
    post(u+m*.021,z,.031,1.206,h-.087,h-.049,pearl)
    swivel(f,x+m*(side?.945:1.042),z,m)
    for(let j=0;j<3;j++){
      const a=x+m*(side?.167:.299),b=z+.416+.091*j,H=1.023+(j%2)*.081
      post(a,b,.066,.061,.861,H,[pearl,0x81a4ab,0x74362f][j])
      post(a,b,.035,.047,H,H+.041,black)
    }
  }
}

function placards(f){
  for(const [x,w,h,c,label] of [[4.219,.83,1.781,red,'三把椅子'],[7.296,.484,1.7,cream,'服务项目'],[10.641,.782,1.395,frame,'三把椅子']]){
    f.post(x,.321,w+.064,.395,.009,.054,cream)
    for(const t of signs)f.post(x+t*(w/2+.014),.327,.035,.059,.014,h+.047,metal)
    const g=edge(f,[x-w/2,.33],[x+w/2,.33])
    g.bar(0,w,.094,h,c,.036)
    g.sign(.034,w-.034,h-.298,h-.106,label,'',{fg:x===7.296?'#532524':'#f7de9e',font:'700'},.062)
    for(let j=0;j<5;j++){
      const y=.16+(h-.544)/5*j
      g.panel(.032,w-.036,y,y+(h-.56)/5-.023,j%2?0xecc25c:0xf7f0dc,.052)
      for(let i=0;i<3;i++)g.panel(.082,w*(i%2?.713:.797),y+.028+.035*i,y+.041+.035*i,0x66312a,.063)
    }
  }
}

function salon(s,panes){
  const f=site(s.k,[...s.p(366.058,3.723),s.angle+pi/2],s.y()+.044)
  const {k,q,post}=f
  shell(f,12,10.25,'terrazzoPale',0x858a98,0xe1e2df)
  const g=edge(f,[0,0],[12,0])
  doorBay(f,panes,door,.279,11.514,brass)
  for(const [a,b] of [[0,.279],[11.514,12]])g.bar(a,b,.001,3.682,frame,.128)
  g.bar(0,12,2.569,4.484,cream,.421,-.243)
  g.bar(0,12,2.529,2.592,0x969088,.424,-.242)
  // Interlocking strokes over four lit characters, as seen from the lounge.
  for(const [a,b,h,t] of [[-.219,.074,3.393,3.477],[-.219,.272,3.236,3.317],
    [-.219,.003,3.064,3.143],[-.064,.012,3.075,3.415],[.121,.196,3.083,3.251],[.083,.279,3.048,3.131]]){
    g.bar(door+a,door+b,h,t,signLight,.092,.184)
  }
  raised(g,'三  把  椅  子',door-.944,door+.944,2.717,2.953,.191,.077,signLight,metal)
  // Lit raft and two narrow rows of recessed tracks.
  post(door,-4.912,3.131,8.354,3.14,interior+.031,lead,metal,0,true)
  post(door,-4.912,2.832,8.187,3.107,3.157,signLight,pearl,0,true)
  f.diffuser(door,-4.912,3.087,2.831,8.182,6.231,3.046,1.752)
  for(const x of [1.431,3.561,8.213,10.591]){
    post(x,-5.121,.052,9.051,3.233,interior,black)
    for(let i=0;i<5;i++){
      const z=-1.191-1.893*i
      column(f,x,z,.083,3.02,3.26,black,8)
      post(x,z,.101,.101,3.013,3.042,pearl,pearl,0,true)
      f.diffuser(x,z,2.988,.104,.104,3.123,2.911,.926)
    }
  }
  for(const z of [-3.22,-5.191,-7.162]){
    station(f,door,z)
    station(f,.337,z,true)
  }
  const left=edge(f,[.133,-.294],[.133,-9.911])
  left.bar(.201,9.392,2.448,2.707,milk,.26)
  left.panel(.331,9.316,2.504,2.629,pearl,.272)
  for(let i=0;i<3;i++){
    const x=1.131+1.72*i
    post(x,-9.779,1.573,.591,.002,.812,frame)
    post(x,-9.327,.782,.637,.747,.972,milk)
    f.base(arc(x,-9.26,.271,.211,0,pi*2,11),.944,.983,metal,0x717983)
    post(x,-9.487,.05,.046,.943,1.171,metal)
    post(x,-9.413,.044,.164,1.12,1.169,metal)
    post(x,-8.711,.701,.771,.009,.577,black)
  }
  for(let j=0;j<4;j++)for(let i=0;i<3;i++){
    const x=9.276+j*.633,y=.123+i*.732
    post(x,-9.71,.609,.538,y,y+.701,0x535767)
    post(x+.193,-9.427,.055,.045,y+.314,y+.427,black)
  }
  post(10.384,-2.442,2.854,.717,.003,1.068,0xb79d88,milk)
  register(f,9.94,-2.392,1.073)
  for(let j=0;j<3;j++){
    const z=-4.261-j*1.323
    post(11.572,z,.542,1.31,.032,.486,wood,chestnut)
    post(11.241,z,.604,1.192,.437,.539,0xd4ccc5)
    post(11.651,z,.139,1.25,.371,1.087,0xc2b6a9)
  }
  placards(f)
  pot(f,1.147,-1.131)
  pot(f,8.558,-9.335)
  k.passage('Three Chairs · through the folding doors',q(door,6.73,-.044),q(door,1.217,-.044),
    q(door,-1.741),q(3.232,-1.741),q(3.232,-7.826))
  k.flush('Three Chairs · hydraulic seats, lit mirrors and salon frontage')
}


function lounge(s,panes){
  const xDoor=6.119,d=5.11
  const f=site(s.k,[...s.p(356.441,15.732),s.angle-pi/2],s.y()+.044)
  const {k,post,q}=f
  shell(f,12,d,'oakDeck',0xf2e4c8,0xe4d5b9)
  const g=edge(f,[0,0],[12,0])
  doorBay(f,panes,xDoor,.377,11.934,butter)
  g.bar(0,g.w,3.251,4.478,butter,.234,-.061)
  for(const [a,b] of [[0,.378],[2.353,2.969],[9.931,10.738],[11.834,12.028]])g.bar(a,b,.013,3.313,butter,.222,-.066)
  for(const [i,c] of ['樂','園'].entries())raised(g,c,10.097,10.583,2.257-i*.817,2.821-i*.817,.168,.072,0x282017,chestnut)
  g.bar(.013,12,3.19,3.253,ochre,.181,.024)
  // White scatter print on the windows at the edges of the entrance.
  const frit=k.art.illustration('The Place · frosted film',256,256,(c,w,h)=>{
    c.fillStyle='#f2efdf'
    for(let i=0;i<1150;i++){
      const u=(i*131.249)%w,v=(i*i*.211+Math.cos(i)*43+53)%h
      const r=1.14+2.12*Math.sin(i*.712)**2
      c.beginPath();c.arc(u,v,r,0,2*pi);c.fill()
    }
  })
  for(const [a,b] of [[.418,2.307],[3.045,4.989],[7.247,9.889],[10.772,11.761]])for(const [h,t] of [[.131,1.004],[1.179,2.393]]){
    frit([q(a,.009,h),q(b,.009,h),q(b,.009,t),q(a,.009,t)])
  }
  for(const x of [1.076,3.456,4.766,7.638,9.221,10.402,11.453])pot(f,x,.396)
  const sign=edge(f,[4.697,-d+.103],[7.626,-d+.103])
  sign.bar(.039,2.871,1.767,2.879,chestnut,.147)
  sign.bar(.068,2.846,1.806,2.838,0xffe8ae,.096,.119)
  sign.sign(.341,2.613,2.018,2.633,'· 樂 園 ·','',{fg:'#30190b',serif:true,font:'800'},.23)
  for(const x of [5.573,6.683])f.diffuser(x,-4.57,2.917,.168,.116,2.345,1.476,1.174)
  for(let i=0;i<5;i++){
    const x=5.137+.847*i
    post(x,-4.379,.844,.819,.019,.244,wood)
    post(x,-4.273,.832,.722,.223,.467,cream)
    post(x,-4.74,.824,.232,.237,.967,0xe8dcc3)
  }
  for(const x of [4.601,8.976])post(x,-4.394,.212,.859,.084,.667,0xbfa785)
  // Waiting area faces a low table with books. Keep the path between the
  // table and the timber screen continuous back to the glass doors.
  post(6.29,-3.277,1.867,.794,.413,.501,chestnut,wood)
  for(const x of [5.58,6.978])post(x,-3.284,.077,.702,.005,.416,chestnut)
  for(let j=0;j<3;j++){
    const x=5.837+j*.438
    post(x,-3.356,.321,.377,.506,.529,[red,milk,ochre][j])
    post(x,-3.356,.272,.267,.527,.538,cream)
  }
  pot(f,6.219,-3.145,ochre,.516)
  const wall=edge(f,[.156,-.41],[.156,-4.92])
  wall.bar(0,wall.w,.024,2.66,chestnut,.167)
  for(let i=0;i<6;i++){
    const u=.024+i*.743
    wall.bar(u,u+.061,.024,2.661,wood,.361)
    for(let j=0;j<5;j++){
      const y=.035+j*.52
      wall.bar(u,u+.754,y,y+.068,wood,.389)
      for(let a=0;a<5;a++)wall.bar(u+.091+a*.111,u+.197+a*.111,y+.068,y+.281+.086*Math.sin(j*i-a),
        [red,ochre,black,cream,0x487267][(i+j+a)%5],.215,.154)
    }
  }
  for(const x of [2.343,10.497]){
    post(x,-2.522,1.118,2.887,.713,.789,wood,0xd1a163)
    for(const m of signs){
      post(x,-2.522+1.103*m,.941,.076,.009,.715,chestnut)
      for(const z of [-1.759,-2.584,-3.389])chair(f,x+.941*m,z,-m*pi/2,chestnut,true)
    }
  }
  post(6,-2.511,11.817,4.923,3.255,interior,0x4c4640,lead,0,true)
  for(let j=0;j<24;j++)post(.241+j*.5,-2.512,.066,4.965,3.153,3.373,0x938570,metal,0,true)
  for(let i=0;i<11;i++)post(6,-.148-i*.477,11.914,.069,3.159,3.379,0xa69984,metal,0,true)
  for(let j=0;j<5;j++)for(const z of [-.961,-2.477,-4.019]){
    const u=1.471+j*2.238
    post(u,z,.131,.133,3.067,3.298,pearl,cream,0,true)
    f.diffuser(u,z,3.06,.123,.123,3.426,3.011,1.01)
  }
  k.passage('The Place · lounge to Three Chairs',q(xDoor,-2.148),q(xDoor,1.332,-.044),
    s.q(359.328,9.613),s.q(364.841,9.613),s.q(367.799,9.613,.044))
  k.passage('The Place · lounge to bookshelves',q(xDoor,-2.148),q(4.212,-2.148),q(4.212,-4.107))
  k.flush('The Place · yellow windows and lounge')
}

// The bank's sign is visible through the bookstore window in VR 155.
// This is the other public face of the shared office by the gift shop.
// No circulation is assumed through the office or its back rooms.
function bank(s,panes){
  const {k,q,post}=s
  const x=342.317,width=8.964,z=15.723
  const g=edge(s,[x,z],[x+width,z])
  post(x+width-.069,8.81,.138,13.891,-.071,4.638,cream)
  post(x+width/2,8.93,width,13.591,3.578,4.603,cream,milk,0,true)
  post(x+width/2,11.313,width,.116,.017,3.616,0xbab4a4)
  s.patch(x+width/2,13.535,width,4.257,'porcelain',.031,0xf1ebe4)
  // Shallow reveal with a red low bench, public-facing window and printed band.
  g.bar(.011,width-.017,.021,.213,lead,.156,-.118)
  g.bar(.008,width-.006,3.178,4.562,0x8f9399,.277,-.189)
  g.bar(.115,width-.124,2.873,3.892,red,.122,.084)
  g.bar(.272,width-.278,2.923,3.84,milk,.079,.188)
  g.sign(.717,4.567,3.012,3.783,'中信银行','CHINA CITIC BANK',{fg:'#272022',serif:true},.283)
  g.sign(5.391,7.773,3.029,3.781,'CITIC','',{fg:'#24212a',serif:true,font:'800'},.288)
  g.bar(4.994,5.202,2.937,3.812,red,.021,.281)
  for(let i=0;i<=7;i++){
    const u=x+i*width/7
    post(u,z,.079,.142,.041,3.142,lead)
    if(i<7)panes.push([q(u,z,.128),q(u+width/7,z,.128),q(u+width/7,z,2.951),q(u,z,2.951)])
  }
  for(const h of [.931,2.589])g.bar(0,width,h,h+.059,metal,.144,-.079)
  g.panel(.043,width-.041,1.093,1.16,red,.013)
  for(let j=0;j<4;j++){
    const u=x+1.144+j*.921
    post(u,12.113,.894,.821,.013,.426,0x95344b,red)
    post(u,11.679,.893,.139,.063,.912,red)
  }
  for(const u of [343.925,346.943,349.794]){
    s.diffuser(u,13.7,3.527,.24,.213,3.616,3.386,1.199)
    post(u,13.7,.242,.229,3.537,3.589,pearl,milk,0,true)
  }
  const info=edge(s,[342.449,11.384],[351.134,11.384])
  for(let i=0;i<3;i++){
    const u=4.74+i*1.248
    info.panel(u,u+1.078,.756,2.944,i%2?0xcf9935:0xae293d,.066)
    for(let j=0;j<5;j++)info.panel(u+.137,u+.744+j%2*.184,1.094+j*.219,1.142+j*.219,cream,.078)
  }
  // Orient the visitor toward the secondary sign without suggesting a second entrance.
  k.passage('Lower arcade · windows facing the bookshop',s.q(359.328,21.206),s.q(354.103,21.206),
    s.q(354.103,18.021),s.q(347.607,18.021))
  k.flush('Shopping walk · CITIC windows opposite the bookstore')
}

function returns(s){
  // The yellow storefront continues at the other side of the passage.
  const {post,k}=s
  for(const u of [356.44,366.082])post(u,2.754,.233,1.926,-.016,4.638,0xcdc8ba)
  const west=edge(s,[356.278,3.704],[356.278,-4.232])
  const yellow=edge(s,[365.841,-3.663],[365.841,3.736])
  yellow.bar(0,yellow.w,.011,4.515,butter,.169)
  yellow.curtain(.23,3.206,1,1.229,{d:.199,trim:ochre,fins:.096,right:6.676,band:.087})
  for(const y of [.212,1.117,2.596,3.119])yellow.bar(.021,6.693,y,y+.091,butter,.114,.227)
  for(let j=0;j<=5;j++)yellow.bar(.008+1.311*j,.112+1.311*j,.197,3.256,butter,.115,.229)
  yellow.sign(6.787,7.318,1.12,3.356,'THE PLACE','',{vertical:true,fg:'#251b16',font:'900'},.21)
  for(const z of [3.087,.071,-2.482])pot(s,365.085,z,milk,.109)
  west.bar(.079,3.1,.014,3.336,cream,.09,.013)
  for(const a of [.198,1.607]){
    west.bar(a,a+1.386,.122,2.708,0xbbb6ac,.16,.104)
    west.panel(a+.009,a+1.361,.224,2.655,milk,.285)
    west.bar(a+.986,a+1.236,1.098,1.148,metal,.094,.314)
  }
  west.bar(1.201,1.951,2.784,3.058,0x407655,.224,.082)
  west.sign(1.238,1.926,2.791,3.045,'出口　EXIT','',{fg:'#eef7e3'},.335)
  const end=edge(s,[351.275,15.733],[356.403,15.733])
  end.bar(0,end.w,.018,4.56,butter,.14)
  end.bar(.026,end.w-.031,.017,.153,ochre,.166)
  const front=edge(s,[366.041,15.756],[378.164,15.756])
  front.bar(0,front.w,.013,4.557,frame,.171)
  front.curtain(.118,3.682,1,1.319,{left:.091,right:4.824,fins:.122,d:.24,trim:lead})
  front.bar(.11,4.773,.988,1.088,lead,.069,.294)
  front.panel(4.87,front.w-.062,.069,4.478,'quartz',.179,0xe6e6e3)
  // The blue landscape visible at the end of the side wall in VR 135.
  const image=k.art.illustration('Arcade · blue hills',512,812,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#6aa1d5');sky.addColorStop(.34,'#eff4ff');sky.addColorStop(1,'#274372')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    c.fillStyle='#faf2d6';c.beginPath();c.arc(w*.31,h*.23,53,0,pi*2);c.fill()
    for(let j=0;j<6;j++){
      c.fillStyle=['#bfdaef','#648ebb','#46658d','#35577c','#2b4467','#1d3150'][j]
      c.beginPath();c.moveTo(0,h)
      for(let i=0;i<=60;i++)c.lineTo(i*w/60,h*(.393+j*.086+.137*Math.sin(j*2.06+i*.047)+.013*Math.cos(i)))
      c.lineTo(w,h);c.fill()
    }
  })
  const mural=edge(s,[371.391,25.126],[367.656,25.126])
  image([[.056,.019],[3.693,.019],[3.693,4.475],[.056,4.475]].map(([x,y])=>mural.l.q(x,.134,y)))
  k.flush('Shopping walk · yellow return and mural')
}

export function opposingShops(s,panes){
  s.k.art.area('Arcade · Three Chairs',.045)
  salon(s,panes)
  s.k.art.area('Arcade · The Place',.78)
  lounge(s,panes)
  s.k.art.area('Arcade · opposite the bookstore')
  bank(s,panes)
  returns(s)
  s.k.art.area('Uchiyama Books',.73)
}
