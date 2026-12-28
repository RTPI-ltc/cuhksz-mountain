// North court B1. The unit numbers in this arcade are not marked on
// the plan. Match the glazing grid, open doors, piers and freestanding
// items to VR 274. The far end of the shop is an estimate.
import {edge,metal} from './envelope.js'
import {signs,pi} from './site.js'
import {beam,column} from './spatial.js'
import {pebble} from './residences.js'
import {lights} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {spray} from './horticulture.js'
import {casework} from './stocked.js'
import {randomStream} from './random.js'

const ink=0x22252b,cream=0xf4f1ea,aluminium=0xbdbec3,navy=0x252d67,red=0xab163d,blue=0x3158b3
const Z=-10.241,H=3.196
const W=1.92

function heldOpen(s,door,panes){
  const {k,q,post}=s
  const u=door-W/2,v=door+W/2
  // Net clear width is between the two inward steel pulls.
  k.threshold(q(door,Z+.057,.15),s.angle,2*(.916-.08-.021))
  // The outer steel pulls nearly reach both ends of the dark frame.
  // These two panels are parked at right angles to the shopfront.
  for(const sign of signs){
    const x=door+sign*.916,z=Z+.029
    post(x,z+.429,.064,.864,.152,.223,ink)
    post(x,z+.429,.058,.864,2.399,2.476,ink)
    for(const a of [.008,.834])post(x,z+a,.062,.058,.171,2.455,ink)
    panes.push([q(x,z+.033,.202),q(x,z+.809,.202),q(x,z+.809,2.42),q(x,z+.033,2.42)])
    for(const j of signs){
      const X=x+j*.08
      post(X,z+.702,.042,.063,.276,2.336,aluminium)
      post(X+j*.022,z+.702,.006,.033,.294,2.318,0xf4f3ee)
    }
    for(const h of [.344,1.829,2.283])post(x,z+.704,.188,.042,h,h+.032,metal)
    for(let j=0;j<9;j++)post(x,z+.071+j*.084,.023,.028,1.261,1.286,0xe0b7c1)
    post(x,z+.032,.089,.18,2.287,2.327,metal)
    post(x,z+.084,.093,.144,.142,.184,metal)
    const mark=edge(s,[x-.036,z+.68],[x+.036,z+.68])
    mark.panel(.003,.07,1.879,1.968,red,.033)
  }
  lights(s,panes,[u,Z],[v,Z],2,2.493,H,.083,ink,false)
  post(door,Z,1.983,.201,2.432,2.524,ink)
  post(door,Z+.003,.045,.187,.116,.172,metal)
  s.patch(door,Z-.011,1.954,.217,'courtStone',.177)
  for(let i=0;i<4;i++)post(u+.273+i*.449,Z+.023,.049,.106,.172,.18,metal)
}

function panesAndSeats(s,door){
  const {k,post}=s,panes=[]
  for(const [x,X,n] of [[16.17,17.41,1],[21.307,door-W/2,2],[door+W/2,25.419,1],[26.49,30.196,4]]){
    lights(s,panes,[x,Z],[X,Z],n,.168,H,.069,ink,false)
    post((x+X)/2,Z,X-x,.133,2.427,2.511,ink)
    post((x+X)/2,Z,X-x,.141,.118,.198,ink)
    for(let i=0;i<(X-x)/.119-1;i++){
      post(x+.115+.119*i,Z+.043,.044,.024,1.298,1.331,i%3===0?0xd35173:0xe8c7cd)
    }
  }
  const poster=edge(s,[21.552,Z+.061],[22.984,Z+.061])
  poster.panel(.267,1.237,1.395,2.366,0xf3eeee,.017)
  poster.sign(.332,1.183,1.966,2.264,'天猫校园','TMALL CAMPUS',{fg:'#393259'},.025)
  for(let i=0;i<7;i++)poster.panel(.374,.526+i%3*.19,1.481+.061*i,1.509+.061*i,0x897374,.037)
  post(25.953,Z-.045,1.064,.308,.118,H,0xdad6ca)
  post(25.953,Z+.12,1.062,.046,.14,.247,0x928785)
  // Shared blue sled frame. Each aluminium seat has a curved back,
  // a perforated insert and an independent pair of side lips.
  const z=Z+.331
  for(const x of [21.481,22.747]){
    post(x,z,.061,.656,.116,.169,0x174799)
    post(x,z,.066,.058,.146,.507,0x2347a2)
    post(x,z,.051,.623,.15,.168,metal)
  }
  post(22.092,z,1.632,.088,.423,.493,0x1c50a2)
  for(let j=0;j<3;j++){
    const x=21.558+j*.533
    const profile=[[.227,.598],[.192,.63],[-.11,.551],[-.151,.583],[-.191,.66],[-.216,.947],[-.26,1.007]]
    for(let i=1;i<profile.length;i++){
      const [a,h]=profile[i-1],[b,H]=profile[i]
      const q=(u,d,y)=>s.q(x+u,z+d,y)
      k.quad(q(-.227,a,h),q(.227,a,h),q(.227,b,H),q(-.227,b,H),i===6?0xbfc2bf:0x9ea4a8)
      for(const t of signs)beam(k,q(t*.229,a,h),q(t*.229,b,H),.024,.022,0xe2e2df)
    }
    post(x,z,.311,.044,.474,.588,metal)
    for(let i=0;i<6;i++)post(x,z-.179,.341,.012,.691+i*.038,.704+i*.038,0x72777d)
  }
  heldOpen(s,door,panes)
  const glazing=entranceGlass(k,panes,'North court · supermarket open pair and windows')
  glazing.material.userData.exteriorTint=.639
}

function promotion(s){
  const {post,k,q}=s
  const x=26.169,z=-9.867
  for(const a of signs)for(const b of signs){
    post(x+a*.706,z+b*.453,.046,.051,.138,2.231,0xba844c)
    post(x+a*.706,z+b*.453,.061,.071,.141,.191,0x6a4938)
  }
  post(x,z,1.471,.92,.966,1.037,0xc3a16d,cream)
  // Pleated red and white cloth hangs over three sides and wraps around
  // to the top. Fold depth increases slightly towards the free hem.
  for(let i=0;i<22;i++){
    const a=x-.717+i*1.434/22,b=a+1.434/22,c=i%2?0xd01936:0xfaf8f2
    const point=(u,t,h)=>q(u,z+.443+.025*Math.cos(t*2.18+h*1.18),h)
    let v=.226
    for(const y of [.68,.936,1.036]){
      k.quad(point(a,i,v),point(b,i+1,v),point(b,i+1,y),point(a,i,y),c)
      v=y
    }
    k.quad(point(a,i,v),point(b,i+1,v),q(b,z-.429,v),q(a,z-.429,v),c)
  }
  for(const j of signs)for(let i=0;i<13;i++)post(x+j*.718,z-.394+i*.063,.018,.068,.234,1.031,i%2?0xc7263f:cream)
  post(x,z,1.539,1.011,1.933,2.114,0xc42a49,blue,0,true)
  const f=edge(s,[x-.766,z+.516],[x+.766,z+.516])
  f.sign(.012,1.523,1.988,2.113,'天猫校园','',{bg:'#386eb3',fg:'#fff0e7'},.017)
  for(const sign of signs){
    const u=x+sign*.698
    for(let j=0;j<3;j++)pebble(s,u,z+.453,1.632+j*.106,.061,.055,.068,0xc5282c)
    for(const y of [1.608,1.694,1.798,1.909])post(u,z+.455,.094,.089,y,y+.017,0xffbb48)
    post(u,z+.463,.019,.023,1.442,1.601,0xd38639)
  }
  for(let j=0;j<4;j++){
    const u=x-.371,v=z+.075
    const y=1.041+j*.154
    post(u,v,.648,.425,y,y+.151,navy)
    post(u-.242,v+.215,.161,.023,y+.033,y+.117,0xe8e3d9)
    for(let i=0;i<4;i++)post(u+.031+i*.07,v+.217,.052,.024,y+.076,y+.121,cream)
  }
  const price=edge(s,[x+.048,z+.421],[x+.379,z+.421])
  price.bar(0,price.w,1.039,1.317,cream,.02,-.019)
  price.sign(.013,.318,1.194,1.298,'校园特惠','',{bg:'#33386d',fg:'#fff8e8'},.015)
  for(let j=0;j<12;j++)price.panel(.041+j*.013,.048+.013*j,1.065,1.174,0x323239,.022)
  // The low bright rack next to the awning, seen edge-on in 274f.
  const stand=edge(s,[27.463,-9.978],[27.463,-9.073])
  for(let i=0;i<3;i++){
    stand.bar(i*.119,.86-i*.119,.137+i*.392,.527+i*.392,0xe9b636,.394)
    for(let j=0;j<5-i;j++){
      const y=.214+i*.384,a=.018+i*.121+j*.125
      stand.bar(a,a+.103,y,y+.226,[0x67775e,0xc23b3b,0x363f51,0xf7e36c][(j+i)%4],.048,.373)
      stand.panel(a+.011,a+.087,y+.119,y+.183,0xeeeedd,.425)
    }
  }
}

function vendingWindows(s){
  const {post,k}=s
  const e=edge(s,[0,Z],[31.901,Z])
  for(const [a,b,c] of [[17.341,19.634,blue],[19.641,21.314,red]]){
    e.bar(a,b,.126,H,c,.478,-.016)
    e.bar(a+.176,b-.16,.956,2.422,ink,.037,.451)
    e.pane(a+.209,b-.182,.969,2.399,0x8588ac,.511,1,1,'glass')
  }
  const lights=k.art.illustration('North court · illuminated arcade window',736,114,(c,w,h)=>{
    c.fillStyle='#402961';c.fillRect(0,0,w,h)
    c.strokeStyle='#d151b0';c.lineWidth=5;c.strokeRect(8,7,w-16,h-14)
    c.fillStyle='#ff88e0';for(const x of [16,584])c.fillRect(x,55,137,5)
    c.textAlign='center';c.font='bold 73px "PingFang SC",sans-serif'
    c.fillStyle='#fff7fd';c.fillText('游趣多多',367,82,425)
  })
  lights([[17.583,2.623],[19.427,2.623],[19.427,2.917],[17.583,2.917]].map(([x,y])=>e.l.q(x,.481,y)))
  e.bar(19.57,19.716,.129,H,ink,.076,.463)
  for(const x of [19.673,20.878]){
    e.bar(x,x+.043,2.963,H,ink,.054,.503)
    e.bar(x,x+.059,1.256,H,0x15181b,.049,.726)
  }
  e.bar(19.77,20.779,2.741,3.014,0x315447,.115,.492)
  e.sign(19.788,20.752,2.755,3.001,'天猫校园 香港中文大学（深圳）站','TMALL CAMPUS',{fg:'#fff6ea',bg:'#507157'},.622)
  e.bar(19.743,21.034,2.478,2.534,cream,.082,.485)
  e.sign(19.887,20.848,1.486,2.233,'乐享校园','新鲜范',{bg:'#812344',fg:'#ffd9eb'},.548)
  // Stepped rack of potted plants, extinguisher and floor stand.
  for(const j of [0,1,2]){
    const y=.22+j*.314
    post(20.166,-9.049-j*.204,1.423-j*.247,.384,y,y+.042,cream)
    for(const r of signs)post(20.166+r*(.65-j*.125),-9.053-j*.204,.049,.331,.126,y,cream)
    for(let i=0;i<3;i++){
      const x=19.696+i*.468+j*.074,z=-9.019-j*.205
      column(s,x,z,.062,y+.041,y+.173,0xaca69a,9,.088,true)
      for(let v=0;v<6;v++)
        spray(s,x+.071*Math.cos(v),z+.064*Math.sin(v),y+.233+v*.019,.247,.36,0x2b6035,v*2.45,.711)
    }
  }
  column(s,21.042,-9.483,.084,.139,.498,0xc12029,10,.082,true)
  post(21.042,-9.481,.052,.067,.491,.566,ink)
  post(21.082,-9.473,.133,.026,.542,.561,ink)
  const board=edge(s,[19.244,-8.653],[19.922,-8.676])
  board.bar(.024,.646,.134,1.483,cream,.088,-.049)
  for(let i=0;i<4;i++)board.panel(.045,.631,.344+i*.295,.487+i*.295,0x7296b3,.058)
  // Bins pulled in against the pier. Keep the centre of the arcade free.
  for(let j=0;j<2;j++){
    const x=19.337,z=-6.756+j*.459
    post(x,z,.434,.414,.153,.811,0x292b31)
    post(x,z,.451,.425,.804,.926,0x46444a)
    post(x+.219,z,.027,.347,.702,.793,0x141822)
    post(x+.228,z,.02,.116,.329,.405,0x486885)
  }
  post(20.226,-5.913,.292,.243,.149,.699,0x13845a)
  post(20.226,-5.913,.308,.253,.634,.681,0x373539)
  pebble(s,20.226,-5.913,.713,.167,.133,.119,0x187c57)
  post(20.339,-5.913,.058,.168,.693,.769,0x202628)
}

function centreRack(s){
  // Narrow merchandise fixture just on the right of the walking axis.
  // Run down its left side, then turn toward the refrigerated cases.
  const x=24.869,z=-14.904
  casework(s,x,z,.547,1.177,1.393,false)
  s.post(x,z,.59,1.234,.147,.272,0xe3e0da)
  s.post(x,z,.53,.71,1.348,1.514,0x423655)
  for(let j=0;j<3;j++){
    const u=x-.187+j*.184
    s.post(u,z,.153,.396,1.487,1.76,0x315182)
    s.post(u,z+.201,.125,.016,1.58,1.634,cream)
  }
  for(let j=0;j<5;j++){
    const u=25.768,v=-11.917
    s.post(u,v,.723,.481,.18+.103*j,.266+.103*j,0xb92a34)
    s.post(u,v+.246,.744,.051,.233+.103*j,.273+.103*j,0xd43a35)
    for(let i=0;i<4;i++)s.post(u-.263+i*.175,v+.243,.132,.033,.19+.103*j,.22+.103*j,0x7c2631)
  }
  for(const i of signs)s.post(25.769+i*.342,-11.912,.039,.56,.139,.77,metal)
}

export function marketFront(s,door){
  panesAndSeats(s,door)
  promotion(s)
  vendingWindows(s)
  centreRack(s)
  s.k.flush('North court · entry seats and striped stall')
}


export function marketFascia(s,e,top){
  // The current directory photo shows the purple fin wall with the
  // campus skyline, a pair of light strips and a blue plaque below.
  const face=s.k.art.illustration('North court · purple market screen',1920,364,(c,w,h)=>{
    const rand=randomStream(2813)
    const g=c.createLinearGradient(0,h*.07,w,h*.8)
    g.addColorStop(0,'#614c72')
    g.addColorStop(.426,'#84567a')
    g.addColorStop(1,'#785778')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    const field=c.createLinearGradient(0,h*.17,0,h)
    field.addColorStop(0,'#30254800');field.addColorStop(.715,'#514d87');field.addColorStop(1,'#645eae')
    c.fillStyle=field;c.fillRect(0,0,w,h)
    for(const [x,y,W,n,m] of [[-27,105,338,10,6],[311,86,172,8,7],[489,148,161,7,4],[854,139,266,9,4],[1088,164,266,13,4],[1411,132,284,10,5],[1692,66,266,9,7]]){
      const dx=W/n,dy=(351-y)/m
      c.beginPath();c.moveTo(x,351);c.lineTo(x,y);c.lineTo(x+W,y-43);c.lineTo(x+W,351)
      c.strokeStyle='#c2b1d5';c.lineWidth=2;c.stroke()
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const v=y+j*dy-43*(i/n)*(1-j/m)
        c.fillStyle=rand()>.63?'#3e4175':'#7473a2'
        c.fillRect(x+i*dx+3,v+2,dx-6,dy-5)
        c.strokeStyle='#9d99b8';c.lineWidth=.87;c.strokeRect(x+i*dx,v,dx,dy)
      }
    }
    for(let i=0;i<16311;i++){
      const x=w*rand(),y=h-rand()**1.2*(87+43*Math.sin(.016*x)+62*Math.cos(.012*x))
      c.fillStyle=rand()<.56?'#b3adcb':'#6156aa';c.fillRect(x,y,rand()*6,1+rand()*5)
    }
    for(let x=0;x<w;x+=8.2){
      c.fillStyle='#1918317c';c.fillRect(x,0,2.02,h)
      c.fillStyle='#ecdafb2a';c.fillRect(x+3.11,0,1.31,h)
    }
    for(const [x,W] of [[-14,761],[1103,848]]){
      const strip=c.createLinearGradient(0,153,0,197)
      strip.addColorStop(0,'#cecaff');strip.addColorStop(1,'#aea8f4')
      c.fillStyle=strip;c.shadowColor='#342954';c.shadowBlur=7;c.shadowOffsetY=7
      c.beginPath();c.roundRect(x,151,W,39,20);c.fill()
      c.shadowBlur=c.shadowOffsetY=0
    }
    c.save();c.translate(924,168);c.rotate(-.34)
    c.strokeStyle='#4b426d';c.lineWidth=45;c.beginPath();c.roundRect(-137,-57,275,134,45);c.stroke()
    c.strokeStyle='#d0d3ef';c.lineWidth=28;c.beginPath();c.roundRect(-135,-64,265,125,43);c.stroke()
    c.rotate(.631)
    c.fillStyle='#454373';c.fillRect(-107,-48,214,89)
    c.font='800 27px sans-serif';c.fillStyle='#e0dbfa';c.fillText('TMALL',-98,-13)
    c.font='bold italic 55px sans-serif';c.fillText('CAMPUS',-103,36,207)
    c.restore()
  })
  face([[.074,3.603],[17.22,3.603],[17.22,top-.083],[.074,top-.083]].map(([u,h])=>e.l.q(u,.154,h)))
  // Glass canopy over the open edge. Separate brackets cast shadows on
  // the fascia. Leave slots in the white soffit beside the shop entrance.
  const panes=[]
  for(let i=0;i<15;i++){
    const x=.046+1.141*i
    panes.push([e.l.q(x,.211,3.538),e.l.q(x+1.127,.211,3.538),
      e.l.q(x+1.127,1.164,3.504),e.l.q(x,1.164,3.504)])
    e.bar(x+.041,x+.103,3.478,3.553,0x9c9fa0,.99,.144)
    e.bar(x+.015,x+.129,3.39,3.597,0xa7a7aa,.065,.174)
    e.bar(x+.018,x+.127,3.491,3.566,0xc5c9c9,.049,1.094)
  }
  e.bar(.027,17.181,3.456,3.494,aluminium,.063,1.133)
  e.bar(9.857,14.711,3.259,3.593,0x2c6998,.159,.123)
  e.sign(9.88,14.698,3.266,3.592,'天猫校园Mart  ×  香港中文大学（深圳）','',{bg:'#286cab',fg:'#fcfbf2'},.306)
  const glass=entranceGlass(s.k,panes,'North court · store canopy')
  glass.material.opacity=.213
}

export function marketWalk(s){
  const {post,patch,k,q}=s
  patch(21.518,-7.99,30.704,4.697,'marketWalk',.149)
  // The nadir view looks directly at the 300 mm drain covers. Each
  // has two lifting slots and three rows of punched holes.
  post(22.706,-5.942,13.296,.336,.088,.152,0x6a6763)
  for(let i=0;i<44;i++){
    const x=16.117+.3*i
    post(x,-5.942,.294,.294,.147,.163,0xb9b7ab)
    for(const z of [-6.046,-5.849])post(x,z,.112,.023,.161,.169,0x494745)
    for(let u=-2;u<3;u++)for(let j=0;j<3;j++)post(x+u*.06,-6.005+j*.055,.013,.013,.162,.17,ink)
  }
  // White suspended ceiling with fine T-joints and recessed spotlights.
  for(let i=0;i<14;i++){
    const u=14.859+i*1.192
    for(const v of [-7.29,-9.195]){
      const x=u+(v>-8?.044:-.095)
      if(i%2===0){
        column(s,x,v,.069,3.162,3.197,0x797972,12,.065,true)
        column(s,x,v,.061,3.157,3.167,0xf9f6de,12,.062,true)
        s.diffuser(x,v,3.143,0,0,3.487,2.938,.257)
      }
    }
    post(u,-8.263,.011,4.014,3.175,3.199,0x888781)
  }
  for(let j=0;j<=6;j++)post(23.109,-10.195+.657*j,17.853,.011,3.177,3.207,0x9d9a94)
  post(23.087,-8.243,17.948,4.009,3.183,3.251,0xddd9ce,0xdfdcd4,0,true)
  const glass=[]
  for(let i=0;i<15;i++){
    const x=14.441+i*1.127
    post(x,-5.853,.049,.789,3.143,3.205,aluminium)
    glass.push([q(x,-6.261,3.188),q(x+1.113,-6.261,3.188),
      q(x+1.113,-5.488,3.185),q(x,-5.488,3.185)])
  }
  post(22.914,-6.212,17.191,.084,3.136,3.204,ink)
  const roof=entranceGlass(k,glass,'North court · narrow roof lights')
  roof.material.opacity=.278
  // Camera domes, wire drops and handrails for the placards.
  for(const [x,z,h] of [[23.013,-8.754,2.949],[28.443,-8.179,2.737],[18.569,-9.791,2.475]]){
    column(s,x,z,.017,h+.082,3.196,metal,6)
    column(s,x,z,.071,h,h+.094,0xdbdcd8,10,.097,true)
    pebble(s,x,z,h,.057,.053,.052,ink)
  }
  // The corridor continues beyond the pier in 274r. Its far end is
  // glazed. Only the lit threshold and return are visible from here.
  post(36.988,-8.048,10.896,4.521,-.778,.115,0xb1aea6)
  patch(36.899,-8.041,10.357,4.436,'granite',.145)
  post(37.019,-8.108,10.437,4.893,3.117,3.561,cream,cream,0,true)
  post(36.854,-10.336,10.619,.186,.124,3.169,cream)
  post(36.98,-5.74,10.614,.177,.086,3.176,0xe4e3df)
  post(39.402,-7.675,4.898,4.859,.128,3.346,cream)
  patch(34.314,-8.129,5.486,4.151,'porcelain',.16,0xaca49c)
  const f=edge(s,[36.922,-10.215],[36.922,-5.747])
  f.panel(.023,f.w-.023,.111,3.124,0x8c847b,.016)
  f.curtain(.147,2.996,1,1.141,{left:.079,right:f.w-.117,trim:ink,d:.046,light:1})
  for(let j=0;j<3;j++)post(33.175+j*1.4,-8.088,.133,4.291,2.89,3.12,0xcbc7bb,cream,0,true)
  const end=edge(s,[31.793,-8.672],[31.804,-6.993])
  end.bar(.014,.085,.132,3.105,ink,.128)
  end.bar(end.w-.084,end.w-.014,.132,3.105,ink,.128)
  end.bar(.019,end.w-.019,2.475,2.626,ink,.126)
  end.bar(.716,.937,2.846,2.976,0x4c7758,.191)
  for(const [a,b] of [[-10.21,-8.636],[-7.026,-5.711]]){
    const jamb=edge(s,[31.814,a],[31.814,b])
    jamb.bar(.008,jamb.w-.008,.115,3.232,0xe5e3dc,.135)
    jamb.bar(.011,jamb.w-.017,.136,.381,0x535058,.149)
  }
  k.threshold(q(31.759,-7.832,.152),end.l.angle,1.459)
  for(const j of [0,1]){
    const x=30.939+j*.352
    beam(k,q(x,-9.612,.132),q(x+.62,-10.179,1.978),.036,.038,0x9c8964)
    post(x,-9.737,.347,.162,.142,.234,0x45373a)
  }
  k.passage('North court · glazed return beside the store',q(24.393,-7.219,.154),
    q(28.424,-7.727,.148),q(31.867,-7.845,.135),q(35.488,-7.917,.155))
  k.flush('North court · lined arcade, drains, clerestory and side passage')
}
