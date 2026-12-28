// First floor of Zhi Ren, viewed along the long western arcade.
// The footprint of the building, the photographs across the road (26/27)
// and the two indoor station cameras all use the same column line.
import {site,rectCorners,pi,signs} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {featherPalm} from './palms.js'
import {parkedBikes} from './bike-park.js'
import {hinge} from './passage-doors.js'
import {blackBox} from './capsule-stage.js'

const rust=0x843a20,brown=0x562918,ink=0x252428,dark=0x171719
const plaster=0xe2ded8,timber=0x995737,white=0xfff5e8
const floor=.224,door=17.768,wall=-9.781,mouth=-8.089,reach=-10.307
const rise=.287,gate=2.238,opening=1.903
const west=12.101,east=32.642,top=4.083

// The lift, service doors and fire fittings at the left end of 161l.
// Neither the lift car nor a second landing is visible in the survey.
function lobby(f){
  const {post,k}=f,x=6.421
  const g=edge(f,[x,0],[x,-13.169])
  g.bar(.004,g.w,-.235,top,plaster,.197,-.213)
  g.bar(.02,g.w,.029,.103,metal,.066,-.04)
  for(const [a,b,h] of [[1.934,3.019,2.439],[4.52,5.211,1.973],[5.988,6.706,1.976],[11.696,12.838,2.054]]){
    g.bar(a,b,.014,h,metal,.027,-.011)
    g.panel(a+.024,b-.028,.069,h-.019,0xd4d2ce,.029)
    g.bar(b-.176,b-.062,.911,.946,frame,.069,.031)
    g.panel(a+.277,b-.265,h-.718,h-.624,0x74716e,.033)
    for(const y of [.306,1.221,1.732])g.bar(a+.014,a+.053,y,y+.135,metal,.049,.022)
  }
  g.bar(7.729,9.337,.011,2.47,0xad713f,.241,-.163)
  g.bar(7.81,9.252,.023,2.378,frame,.173,-.089)
  for(const a of [7.829,8.547]){
    g.panel(a,a+.709,.09,2.345,0x766758,.112)
    g.panel(a+.031,a+.671,.65,2.177,0x5f554f,.121)
  }
  g.sign(8.127,8.931,2.537,2.685,'电 梯','LIFT',{fg:'#293437'},.062)
  g.bar(8.774,8.884,1.988,2.177,ink,.022,.129)
  g.panel(9.478,9.854,1.424,1.617,0xf1eadb,.041)
  g.bar(9.857,10.036,.986,1.318,0xe9ddbb,.07,.019)
  g.bar(9.926,9.984,1.063,1.258,0x1a1717,.043,.081)
  g.bar(9.612,9.699,.976,1.364,frame,.044)
  g.bar(9.551,10.074,.014,.702,0x372b26,.328)
  for(const x of [9.55,9.837]){
    g.bar(x,x+.261,.034,.667,0x52463d,.344)
    g.bar(x+.033,x+.24,.533,.61,ink,.022,.348)
    g.panel(x+.081,x+.191,.288,.411,0x2c2420,.372)
  }
  g.panel(10.498,11.272,1.117,2.267,0x724660,.043)
  g.panel(10.511,11.257,1.237,2.258,0xf1dfaa,.052)
  g.sign(10.544,10.72,2.065,2.222,'1F','',{fg:'#201d19'},.079)
  for(let i=0;i<7;i++)g.panel(10.564,11.184,1.975-i*.056,1.979-i*.056,0xc5b782,.063)
  for(const u of [6.882,7.188,9.55,9.893])g.panel(u,u+.262,1.32,1.874,0xaab0ba,.05)
  g.panel(6.967,7.137,1.516,1.879,0x842631,.068)
  for(const z of [.175,11.397]){
    post(x+.15,-z,.394,.217,.028,top,milk)
    beam(k,f.q(x+.21,-z,3.024),f.q(x+.551,-z,3.434),.199,.221,milk)
  }
  // The machine visible around the left end of the steel shell.
  post(7.924,-10.988,1.322,1.011,.008,2.041,0xbebcb7)
  const v=edge(f,[7.263,-10.472],[8.585,-10.472])
  v.bar(.051,1.084,.547,1.917,ink,.04)
  for(let j=0;j<5;j++){
    const y=.656+j*.244
    for(let i=0;i<7;i++){
      const a=.108+i*.139
      v.bar(a,a+.108,y,y+.182,[0x9b4e21,0xe3c64c,0x36866e,0xa3bdc7,0x9d2735][(i+2*j)%5],.071)
    }
    v.bar(.071,1.055,y-.041,y,milk,.079)
  }
  v.bar(1.109,1.271,1.023,1.446,ink,.036)
  v.bar(.227,.947,.223,.408,frame,.061)
  post(9.228,-11.573,5.897,.141,-.199,top,milk)
  k.flush('Zhi Ren · first floor lift and cabinet recess')
}

function marquee(f){
  const {k,q,post}=f
  const left=door-gate/2,right=door+gate/2
  // Steel panels continue around the corner. The four folded service
  // leaves are recessed, with a narrow gap under the moving panel.
  const face=edge(f,[0,wall],[east+.32,wall])
  for(const [a,b,start,stop] of [[west,13.483,0,top],[13.483,16.516,0,.207],
    [13.483,16.516,3.213,top],[16.516,door-opening/2,0,top],
    [door-opening/2,door+opening/2,2.847,top],[door+opening/2,east,0,top]]){
    face.bar(a,b,start-.034,stop,brown,.163,-.201)
    face.panel(a,b,start,stop,'weatheringSteel',.01)
  }
  const cover=edge(f,[west,-11.754],[west,wall])
  cover.bar(.016,cover.w,-.04,top,brown,.193,-.193)
  cover.panel(.031,cover.w,.004,top,'weatheringSteel',.016)
  const end=edge(f,[east,wall],[east,-18.929])
  end.bar(0,end.w,-.041,top,brown,.144,-.155)
  end.panel(.019,end.w,.001,top,'weatheringSteel',.014)
  face.bar(13.477,16.523,.176,3.247,ink,.162,-.223)
  for(let i=0;i<4;i++){
    const a=13.521+i*.749
    face.bar(a,a+.697,.225,3.179,brown,.063,-.071)
    face.panel(a,a+.701,.225,3.179,'weatheringSteel',.003,i%2?0xe7c5ac:0xfff4df)
    face.bar(a+.704,a+.731,.274,3.179,frame,.023,-.018)
    for(const y of [.384,1.68,2.907])face.bar(a+.663,a+.747,y,y+.073,metal,.023,.021)
  }
  for(const u of [12.297,12.912,19.515,22.754,24.751,27.864,29.456,31.823]){
    face.bar(u,u+.027,.097,1.932,0x69321d,.032)
    face.bar(u-.017,u+.037,.92,1.041,metal,.052)
  }
  // The jambs and their deep side panels extend all the way to the
  // acoustic doors. The raised metal threshold is a continuous slope.
  for(const [a,d] of [[left,1],[right,-1]]){
    post(a+d*.071,(mouth+wall)/2,.138,mouth-wall,-.032,3.244,rust)
    post(a+d*.071,(mouth+wall)/2,.062,mouth-wall,.039,2.808,brown)
    const e=edge(f,[a+d*.145,d>0?mouth:wall],[a+d*.145,d>0?wall:mouth])
    e.panel(0,e.w,.007,2.842,'weatheringSteel',.004,0xd4a989)
    const o=edge(f,[a-d*.003,d>0?wall:mouth],[a-d*.003,d>0?mouth:wall])
    o.panel(0,o.w,.001,3.277,'weatheringSteel',.002)
    post(a+d*.071,mouth,.135,.062,-.003,3.273,0xb66b47)
    post(a+d*.226,(wall+reach)/2,.411,wall-reach,-.016,3.142,dark)
  }
  post(door,(mouth+wall)*.5,gate,mouth-wall,2.841,3.281,brown,ink,0,true)
  const head=edge(f,[left,mouth],[right,mouth])
  head.panel(.005,gate-.005,2.854,3.274,'weatheringSteel',.035,0xfed0bb)
  head.sign(.178,gate-.167,2.922,3.203,'TIME SPACE CAPSULE','',{fg:'#25190e',font:'800'},.048)
  for(let i=0;i<4;i++){
    const x=.123+i*.541
    head.sign(x,x+.365,2.586,2.868,'时空胶囊'[i],'',{fg:'#fff7e8',font:'900',serif:true,halo:'#d78c5b'},.067)
    for(const u of [x+.088,x+.282])head.bar(u,u+.018,2.776,2.874,ink,.027,-.051)
  }
  face.bar(door-.971,door+.971,2.349,2.863,dark,.514,-.531)
  for(const u of [door-.951,door+.758])face.bar(u,u+.193,.162,2.411,dark,.564,-.559)
  const slope=[[door-.954,mouth,.016],[door+.954,mouth,.016],[door+.954,reach,rise],[door-.954,reach,rise]]
  k.art.floor('grill',slope.map(v=>q(...v)),slope.map(([x,z])=>[x,z]),0x3d3833,true)
  for(const d of signs){
    const x=door+d*.922
    beam(k,q(x,mouth,.008),q(x,reach,rise-.012),.073,.064,ink)
    const u=door+d*.739,w=-d*.734
    k.flush('Time Space Capsule · threshold '+(d<0?'west':'east'))
    post(u+w/2,reach+.008,Math.abs(w),.069,rise+.021,rise+2.071,0x211f1e)
    post(u+w*.5,reach+.007,Math.abs(w)-.057,.072,rise+.081,rise+2.037,0x302d29)
    for(const v of [-.069,.062]){
      post(u+w*.827,reach+v,.059,.041,rise+.834,rise+.994,metal)
      post(u+w*.772,reach+2*v,.172,.04,rise+.918,rise+.952,milk)
    }
    const leaf=k.flush('Time Space Capsule · black acoustic door',false)
    const h=site(k,[...f.p(door,reach),f.angle],f.y()+rise)
    // In the panorama only the leaf next to the control panel is open
    // from inside. Outside both leaves are open at the marked sightline.
    hinge(h,'TSC '+(d===1?'R':'L'),d*.739,0,w,d*89,d>0,leaf,null,0,null,null,7.506,d>0?6.66:2.249)
  }
  k.threshold(q(door,reach,rise),f.angle,1.346)
  // Fire bell, intercom and wall-mounted display.
  face.bar(20.623,20.737,2.231,2.34,0xb02022,.088)
  face.bar(20.613,20.714,1.537,1.823,0xa22128,.061)
  face.bar(22.085,23.752,1.594,2.572,ink,.059)
  const screen=k.art.illustration('Time Space Capsule · foyer display',384,224,(c,w,h)=>{
    const a=c.createLinearGradient(0,0,w,0)
    for(const [pos,color] of [[0,'#263c20'],[.37,'#628149'],[.56,'#9dafa8'],[.91,'#90acb3'],[1,'#52696f']])
      a.addColorStop(pos,color)
    c.fillStyle=a;c.fillRect(0,0,w,h)
    let seed=3176
    const r=()=>(seed=seed*16807%2147483647)/2147483647
    for(let j=0;j<640;j++){
      const x=w*r(),y=h*r(),z=x+y*.269
      if(z>219&&z<321&&y<148+r()*119)continue
      const leaf=z>270?['#36483c','#445338','#586850']:['#203718','#779143','#96a36d','#3c6936']
      c.fillStyle=leaf[Math.floor(r()*leaf.length)]
      c.globalAlpha=.174+r()*.262
      c.beginPath();c.arc(x,y,1+r()*(10+y*.052),0,2*pi);c.fill()
    }
  })
  const p=(u,y)=>q(u,wall+.074,y)
  screen([p(22.124,1.634),p(23.716,1.634),p(23.716,2.534),p(22.124,2.534)])
  face.bar(26.22,30.111,1.378,1.824,ink,.194)
  face.sign(26.276,30.064,1.413,1.784,'时 空 胶 囊','TIME SPACE CAPSULE',{bg:'#f1eee1',fg:'#674b32',serif:true},.209)
  k.flush('Time Space Capsule · weathering steel and projecting entrance')
}

function longTables(f){
  const {k,post,q}=f
  // A shared central aisle, two inward-facing benches and the chairs
  // facing the timber decking. Seen along their length in VR 161r.
  for(const d of signs){
    const z=-5.014+d*1.279
    for(let i=0;i<4;i++){
      const x=22.898+i*2.542,seat=z-d*.686
      post(x,z,2.526,.861,.722,.773,0x6f3a22,timber,0,true)
      f.patch(x,z,2.506,.842,'oakDeck',.775,0xffd592)
      post(x,seat,2.488,.326,.428,.501,0x6f3622,0xb77439,0,true)
      for(const [ax,at,w,H] of [[1.169,z,.722,.727],[1.168,seat,.318,.43]]){
        for(const m of signs){
          for(const j of signs)post(x+ax*m,at+j*(w-.051)*.5,.06,.051,.005,H,ink)
          post(x+ax*m,at,.062,w,.023,.062,ink)
        }
        post(x,at,2.381,.079,H-.08,H+.008,ink)
      }
      for(let j=0;j<3;j++){
        const u=x-.796+.781*j,v=z+d*.642
        post(u,v,.417,.39,.41,.459,ink)
        for(const l of signs)for(const r of signs)
          beam(k,q(u+l*.197,v+r*.193,.013),q(u+l*.155,v+r*.148,.413),.032,.032,frame)
        const p=t=>q(u+.218*Math.cos(t),v+d*.192,.481+.426*Math.sin(t))
        for(let n=0;n<9;n++)beam(k,p(n*pi/9),p((n+1)*pi/9),.025,.025,frame)
        post(u,v+.187*d,.288,.024,.725,.813,frame)
        if(d<0){
          post(u,v+.207*d,.19,.024,.72,.878,milk)
          for(let n=0;n<3;n++)post(u,v+.183*d,.143,.01,.739+n*.037,.751+n*.037,metal)
        }
      }
    }
  }
  k.flush('Zhi Ren · reading tables, benches and bent metal chairs')
}

function canopy(f,w){
  const {k,q,post}=f
  const span=(w-1.36)/10
  // Projecting capitals in the view down the arcade. The blue wraps
  // face the road while the reverse of each pier stays white.
  for(let i=1;i<10;i++){
    const u=.69+i*span
    const h=i===1?3.529:3.006
    post(u,-1.033,.709,.586,h+.449,top+.052,milk,milk,0,true)
    beam(k,q(u,-.712,h+.076),q(u,-1.255,h+.532),.707,.164,milk)
    post(u,-.371,.731,.782,-.089,.122,0x393333)
    post(u,-.761,.032,.033,2.303,h+.025,0xc9c4b8)
    post(u,-.781,.086,.077,2.187,2.329,0xc2bbac)
    post(u,-.821,.044,.017,2.211,2.283,0x938b82)
    beam(k,q(u,-.753,h-.013),q(u,-1.324,h+.437),.031,.029,0xb2aba1)
    if(i===2||i===6||i===8){
      column(f,u-.174,-.798,.074,.027,top,plaster)
      for(let j=0;j<4;j++)column(f,u-.174,-.798,.093,j+.616,j+.683,milk)
    }
  }
  for(let j=0;j<18;j++){
    const u=6.85+j*span/2
    post(u,-4.869,.229,9.712,3.719,top+.017,plaster,milk,0,true)
    if(j%3===2){
      post(u+.431,-2.939,.279,1.207,3.891,3.975,metal)
      f.diffuser(u+.431,-2.939,3.878,.189,1.138,4.019,3.726,.814)
    }
  }
  post(34.479,-.394,56.336,.798,3.364,top+.054,plaster,milk,0,true)
  for(const z of [-1.69,-2.489,-5.933]){
    post(32.23,z,50.279,.059,3.775,3.851,metal)
    for(let j=0;j<12;j++)post(7.428+j*4.065,z,.037,.087,3.763,top,plaster)
  }
  for(const z of [-8.966,-7.816,-7.266]){
    const h=z<-8?3.588:3.679
    post(33.953,z,54.656,.079,h-.057,h+.058,milk)
    for(let i=0;i<44;i++){
      const u=7.041+i*1.225
      post(u,z,.06,.141,h-.076,h+.069,i%13===7?0x963332:metal)
      if(i%3===2)post(u,z,.026,.027,h,top,milk)
    }
  }
  for(let j=0;j<=2;j++){
    const z=-8.725+.158*j
    post(27.542,z,39.798,.061,3.616,3.674,0xd2d1cc)
  }
  // Pendant discs suspended from crosswires. Both sides can be seen
  // from the arcade and the wooden deck, at small random angles.
  const palette=[0x136235,0x438b2b,0xaab938,0xf1c52c,0x218b7b,0x36892e,0x234d2c,0x62a73c]
  let seed=161
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<36;i++){
    const u=15.483+i*.673
    beam(k,q(u,-.816,3.664),q(u,-6.526,3.659),.015,.019,metal)
    for(let j=0;j<10;j++){
      const z=-2.234-j*.292,h=3.191+.248*random()-random()*.356
      const x=u+random()*.251-.126,r=.059+.058*random(),a=random()*pi
      const dx=r*Math.cos(a),dz=r*Math.sin(a)
      const colour=palette[Math.floor(random()*palette.length)]
      beam(k,q(u,z,3.669),q(x,z,h),.006,.006,metal)
      const points=Array.from({length:10},(_,i)=>{
        const t=i*pi/5
        return q(x+dx*Math.cos(t),z+dz*Math.cos(t),h+r*Math.sin(t))
      })
      k.disc(points,colour);k.disc(points.reverse(),colour)
    }
  }
  k.flush('Zhi Ren · suspended discs, downpipes and flared piers')
}

// In the reverse view (161b) the two notice cases are on the far
// verge, behind the parked cars. The barrier ribbons are by the kerb.
function court(f){
  const {post,k}=f
  for(const [x,z,x1,z1] of [[22.147,2.293,22.248,3.301],[14.787,2.213,15.258,2.674],
    [14.101,3.871,13.408,3.807]]){
    for(const [u,v] of [[x,z],[x1,z1]]){
      column(f,u,v,.154,-.073,.011,ink,12,.128,true)
      column(f,u,v,.028,.01,.737,ink,8,.023,true)
      column(f,u,v,.047,.702,.793,frame,8,.047,true)
    }
    post((x+x1)*.5,(z+z1)*.5,Math.hypot(x-x1,z-z1),.018,.668,.755,0x982654,
      0xbb3877,Math.atan2(z1-z,x1-x))
  }
  f.patch(14.714,2.61,1.146,.607,'quartz',-.018,0x769996)
  for(const [m,z,w,h] of [[16.652,14.669,1.986,2.013],[12.648,16.319,3.717,2.704]]){
    const g=edge(f,[m+w*.5,z],[m-w*.5,z])
    for(const u of [.068,w-.068]){
      g.bar(u-.044,u+.044,-.061,h,metal,.083)
      g.bar(u-.038,u+.038,.363,h,0x6e266b,.055,.039)
    }
    g.bar(.004,w-.004,h-1.399,h,0x6f376a,.128,-.071)
    g.bar(-.056,w+.056,h,h+.047,0x6a5a5b,.301,-.103,metal)
    g.panel(.105,w-.105,h-1.299,h-.239,0xe6e4d9,.085)
    const n=w<2?3:4
    for(let j=0;j<n;j++){
      const a=.153+j*(w-.306)/n,d=(w-.306)/n-.013
      g.panel(a,a+d,h-1.254,h-.309,w<2?0xf0eae0:[0x6b3687,0xc1ab6c,0x5884ae,0x859ac2][j],.101)
      if(w>2)g.panel(a+.05,a+d-.05,h-1.217,h-.724,[0xc4b9a5,0x826537,0x837479,0xdfc6bc][j],.108)
      for(let i=0;i<6;i++){
        const y=h-.384-.051*i
        g.panel(a+.033,a+d-.041,y,y+.013,w<2?0x908998:milk,.12)
      }
    }
  }
  for(const [x,z] of [[21.297,17.521],[7.071,19.651]]){
    post(x,z,.164,.158,-.113,3.726,metal)
    post(x,z,.151,.199,.998,3.733,milk)
  }
  for(const [i,[x,z,h]] of [[9.892,18.221,7.364],[8.751,19.064,8.883],[11.493,20.764,8.381]].entries())
    featherPalm(f,x,z,h,1613+i,1.064)
  k.flush('Zhi Ren · two-colour crowd barriers and outdoor notices')
}

// Called instead of the generic glass wall. The black box is taller
// than the arcade so its soffit stops at the outer face of the hall.
export function timeSpaceCapsule(e){
  const parent=e.l,{k}=parent,w=e.w
  const f=site(k,[...parent.p(0,0),parent.angle],parent.y()+floor)
  const {post,q}=f
  k.art.area('Time Space Capsule · Zhi Ren colonnade',.196)
  // Stagger the coverage below the front wall and the stage roof.
  for(const [x,X,z,Z] of [[0,w,-9.804,0],[0,west,-19.18,-9.804],[east,w,-19.18,-9.804]]){
    post((x+X)/2,(z+Z)/2,X-x,Z-z,top,top+.197,plaster,milk,0,true)
  }
  const tile=rectCorners((6.318+w)*.5,-5.021,w-6.318,13.086)
  post((6.318+w)*.5,-5.021,w-6.318,13.086,-.356,-.022,metal)
  k.art.floor('arcadePorcelain',tile.map(v=>q(...v)),tile.map(([x,z])=>[z+3.278,x-17.416]),0xfff2e7,true)
  k.region?.(f,tile,[],0)
  const side=edge(f,[east,-7.214],[w,-7.214])
  side.bar(.023,side.w,-.041,top,frame,.249,-.263)
  side.curtain(.106,3.719,1,1.493,{fins:.09,trim:frame,light:0,band:.227})
  side.bar(.031,side.w,3.681,top,plaster,.172,-.141)
  const turn=edge(f,[east,-7.218],[east,wall])
  turn.bar(.006,turn.w,-.214,top,plaster,.157,-.147)
  court(f)
  lobby(f)
  canopy(f,w)
  marquee(f)
  longTables(f)
  parkedBikes(f,[34.761,-5.424],[40.448,-5.424],7,.012,97,[0,4])
  // Tie the existing path across the wooden deck to the column walk.
  k.passage('Zhi Ren · garden to theatre',q(33.09448,1.55505,-.03),q(33.094,-2.331),
    q(17.759,-2.331),q(17.759,-3.577))
  k.passage('Zhi Ren · arcade',q(7.124,-2.331),q(17.759,-2.331),q(33.816,-2.331),q(w-1.637,-2.331))
  k.passage('Time Space Capsule · towards the lift',q(17.759,-3.577),q(11.139,-3.577),q(10.258,-8.465),q(7.661,-8.465))
  k.passage('Time Space Capsule · pendant tables',q(17.759,-3.577),q(19.824,-4.977),q(25.67,-4.977),
    q(32.832,-4.977),q(33.62,-2.371))
  k.passage('Time Space Capsule · from the court',q(16.431,1.279),q(16.431,-1.791),q(17.759,-3.577))
  k.passage('Time Space Capsule · through the marquee',q(17.759,-3.577),q(door,-6.991),q(door,mouth,.016),
    q(door,reach,rise),q(door,-11.385,rise))
  k.flush('Zhi Ren · western arcade behind the parking court')
  blackBox(site(k,[...f.p(21.867,-15.013),f.angle],f.y()+rise))
  k.art.area('Original campus')
}
