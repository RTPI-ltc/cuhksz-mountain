// University Library, between the two pools. Sources: CUHK-Shenzhen library floor
// maps (two public entrances), WWA plans/sections, university VR 14–16,
// 20, 112–114 and the two lower aerials. Approximate, in local metres.
import {site,lowerGrid,pi,between} from './site.js'
import {edge,frame,metal,concrete,shell} from './envelope.js'
import {column,beam} from './spatial.js'
import {flowerTrough,spray} from './horticulture.js'
import {courtDoors} from './library-common.js'
import {libraryRooms} from './library-foyer.js'
import {libraryReading} from './library-reading.js'
import {libraryStairs} from './library-stair.js'
import {entranceGlass} from './teaching-halls.js'
import {lights} from './sports-fixtures.js'
import {libraryDoor,libraryDecks,rearPodium} from './library-plan.js'
const iron=0x41444d,dark=0x20232c,warm=0xc18152,wood=0xb4916b,slate=0x767782
const white=0xf2eee6
const grade=59.45,lower=13.86,deck=27.94
const hinge=[443.31,-26.80],azimuth=Math.atan2(-19.1,21.57)
const west=[395.91,-43.57],rim=[464.88,-45.9]
const spline=(a,b,c,t)=>between(between(a,b,t),between(b,c,t),t)

// The aluminium ribbon bends in plan and in elevation. The upper edge
// climbs toward the two reading-room windows and the end over the pool.
function upperWing(s,panes){
  const {k,q}=s
  const roof=[]
  // Local endpoints of each strip carry their own fold heights. The
  // inside of a window is dark on three sides, with a copper-coloured jamb.
  function strip(A,B,I,J,n,options={}){
    const {control,first=0,last=n,face=false,quiet=false,study=false}=options
    const at=t=>control?spline(A,control,B,t):between(A,B,t)
    const point=t=>at(t).slice(0,2)
    const H=t=>at(t)[2]
    const inner=t=>between(I,J,t)
    const addRoof=(a,b)=>{
      const p=point(a),r=point(b),l=inner(a),m=inner(b)
      const c=H(a),d=H(b)
      const P=[q(...p,c-.319),q(...l,deck+.032),q(...m,deck+.032),q(...r,d-.319)]
      // A folded zinc roof is above the level ceiling of the reading
      // floor. Return its underside to the deck and the rim fascia.
      // Keep the same diagonal on both skins of a non-planar fold.
      const [A,B,C,D]=P.map(([x,y,z])=>[x,y-.059,z])
      k.quad(A,D,C,B,0x73727a)
      k.art.put('roof',P,[p,l,m,r].map(([x,z])=>[x/6,-z/6]),0xfdfdfc)
      k.quad(q(...p,c-.349),q(...r,d-.349),q(...r,d),q(...p,c),slate)
      const e=edge(s,p,r)
      const t=e.l.q
      k.quad(t(0,-.168,c),t(e.w,-.168,d),t(e.w,.045,d),t(0,.045,c),0xbdbab6)
      roof.push(p)
    }
    // Make a continuous column of metal, or two windows separated by a
    // solid web. The broad and narrow window sequence changes along each arc.
    for(let j=0;j<n;j++){
      const f=j/n,g=(j+1)/n
      addRoof(f,g)
      if(face)continue
      const a=point(f),b=point(g),e=edge(s,a,b)
      const {w}=e,t=e.l.q
      const h=H(f),Y=H(g),top=x=>h+(Y-h)*x/w
      const panel=(l,r,lo,y=null,tint=0xbdbdc7)=>{
        const end=x=>y??(top(x)-.349)
        k.art.put('zinc',[t(l,0,lo),t(r,0,lo),t(r,0,end(r)),t(l,0,end(l))],
          [[l/6,lo/6],[r/6,lo/6],[r/6,end(r)/6],[l/6,end(l)/6]],tint)
      }
      // The ends of several runs are intentionally blind.
      if(j<first||j>=last){panel(0,w,lower);continue}
      if(study){
        // The continuous window faces the wooded side of the bend.
        const sill=18.86,head=21.864
        for(const [a,b,L,H] of [[lower,sill,15.96,18.428],[head,null,24.713,27.214]]){
          const A=w*.226,B=w*.772
          panel(0,w,a,L);panel(0,A,L,H);panel(B,w,L,H);panel(0,w,H,b)
          panes.push([t(A,-.048,L),t(B,-.048,L),t(B,-.048,H),t(A,-.048,H)])
          for(const u of [A,B])e.bar(u-.036,u+.036,L,H,iron,.145,-.082)
        }
        e.bar(-.036,.036,sill,head,iron,.149,-.097)
        panes.push([t(0,-.064,sill),t(w,-.064,sill),t(w,-.064,head),t(0,-.064,head)])
        continue
      }
      const kind=(11*j+Math.floor(a[0]+a[1]))%9
      const L=quiet?.241:.189,R=quiet?.736:.834
      const l=w*(kind===1?.309:L),r=w*(kind===5?.634:R)
      panel(0,l,lower);panel(r,w,lower)
      let low=lower
      for(let row=0;row<3;row++){
        const bot=16.145+row*4.303,ceil=bot+2.358,back=-.411
        panel(l,r,low,bot)
        const accent=(j+row)%4!==1?warm:0x8b5a45
        k.quad(t(l,0,bot),t(l,back,bot),t(l,back,ceil),t(l,0,ceil),kind%3?accent:iron)
        k.quad(t(r,back,bot),t(r,0,bot),t(r,0,ceil),t(r,back,ceil),kind%3?iron:accent)
        for(const z of [bot,ceil]){
          k.quad(t(l,0,z),t(r,0,z),t(r,back,z),t(l,back,z),z===ceil?0x35363d:slate)
        }
        panes.push([t(l,back,bot),t(r,back,bot),t(r,back,ceil),t(l,back,ceil)])
        e.panel(l,r,bot+.508,bot+.586,0x353135,back+.043)
        if(!quiet&&(j*2-row)%4===0){
          const u=(l+r)*.5
          e.bar(u-.031,u+.031,bot,ceil,dark,.086,back+.026)
        }
        low=ceil
      }
      panel(l,r,low)
    }
    if(face)readingEnd(edge(s,point(0),point(1)),A[2],panes)
  }
  const A=[...west,29.21],B=[412.34,-43.372,28.68],C=[...hinge,31.861],D=[...rim,31.861]
  const E=[482.98,-81.11,31.61],F=[467.24,-98.53,31.61]
  const G=[439.748,-72.618,28.71],H=[425.781,-79.73,28.64]
  const J=[428.305,-103.35,31.453],K=[403.98,-105.26,31.453]
  const L=[403.517,-100.899,30.95],M=[398.83,-101.05,30.95]
  const w=[405.84,-52.419],b=[413.947,-52.387],c=[443.331,-38.812],d=[455.516,-49.268]
  const e=[470.24,-82.99],f=[465.742,-87.365],g=[439.89,-59.61],h=[417.05,-72.22]
  const u=[417.783,-94.78],v=[410.75,-95.216]
  strip(A,B,w,b,9,{quiet:true,first:2})
  strip(B,C,b,c,21,{control:[430.214,-44.723,28.582],first:1,last:19})
  strip(C,D,c,d,16)
  strip(D,E,d,e,22,{control:[457.93,-66.95,25.34],last:16,first:2})
  strip(E,F,e,f,7,{face:true})
  strip(F,G,f,g,21,{control:[441.822,-78.183,28.008],first:16,last:19})
  strip(G,H,g,h,9,{study:true,control:[435.014,-76.87,28.83]})
  strip(H,J,h,u,13,{last:1})
  strip(J,K,u,v,7,{face:true})
  strip(K,L,v,[410.61,-92.976],2,{last:0})
  strip(L,M,[410.61,-92.976],[407.641,-92.746],3,{last:0})
  strip(M,A,[407.641,-92.746],w,32,{first:2,last:30,quiet:true})
  skylight(s,panes)
  k.flush('University Library · bent zinc ribbon, roof and copper reveals')
  return roof
}

function readingEnd(e,high,panes){
  if(e.w>23){
    // North glass overlooking the wooded slope. The gift-book room
    // occupies the lower two storeys here. Its long white fins end at
    // the balcony cheek, not at the middle of the outer frame.
    const w=e.w,x=16.08,t=lower+.429,top=23.12
    const glass=(a,b,l,h)=>panes.push([[a,l],[b,l],[b,h],[a,h]].map(([u,y])=>e.l.q(u,-.187,y)))
    glass(.63,w-.68,t,high-.86)
    for(const u of [0,w-.84])e.bar(u,u+.84,lower,high,0xb2ada6,1.188,-.951)
    e.bar(.58,w-.58,lower,t,0xb6b4ab,1.068,-.81)
    e.bar(.58,w-.58,high-1.074,high,0xb8b8b8,1.132,-.83,white,true)
    for(const y of [15.93,17.38,19.97,top,26.4])
      e.bar(.64,x,y-.051,y+.049,0x4e5053,.21,-.30)
    for(const y of [14.54,18.843,23.12,27.56]){
      e.bar(x,w-.52,y-.223,y+.196,iron,.58,-.361)
      e.panel(x+.103,w-.865,y-.068,y+.131,0xb08360,.232)
    }
    for(let j=0;j<13;j++){
      const u=.795+(x-.795)*j/12
      e.bar(u-.074,u+.074,t,high-1,0x434747,.191,-.288)
      e.bar(u-.057,u+.057,t,high-1,0xc6c6c0,.381,-.679)
      e.bar(u-.06,u+.06,t,high-1,0xb2afa7,.161,-.081)
    }
    for(let j=1;j<6;j++){
      const u=x+(w-.782-x)*j/6
      e.bar(u-.052,u+.052,t,high-1,0x41464d,.312,-.227)
    }
    e.bar(x-.044,x+.422,lower,high-.483,0xc6c2b6,1.142,-.945)
    e.bar(.62,w-.62,27.684,high-1.038,0x776858,.639,-.521)
    return
  }
  const {w}=e
  const glass=(a,b,low,hi)=>panes.push([e.l.q(a,-.173,low),e.l.q(b,-.173,low),e.l.q(b,-.173,hi),e.l.q(a,-.173,hi)])
  const split=w*.612
  glass(.64,w-.62,lower+.917,high-.83)
  for(let i=0;i<3;i++){
    const b=lower+1.16+4.85*i
    e.bar(split+.09,w-.291,b-.224,b+.109,iron,.596,-.311)
    e.panel(split+.281,w-.84,b+.141,b+.262,0xb6805d,.134)
  }
  for(const x of [0,w-.976]){
    e.bar(x,x+.976,lower,high,0xb4b3ab,1.132,-.432)
    e.panel(x+.19,x+.75,lower+.332,high-.213,0xd3cbc1,.717)
  }
  for(let j=0;j<=10;j++){
    const x=.938+(split-1.04)*j/10
    e.bar(x-.064,x+.064,lower+.82,high-.87,0xafa896,.48,-.218)
  }
  for(let j=1;j<5;j++){
    const x=split+(w-split-.87)*j/5
    e.bar(x-.045,x+.045,lower+.84,high-.812,frame,.348,-.163)
  }
  for(const y of [lower,high-1.071])e.bar(0,w,y,y+1.074,0xb7b9bc,1.22,-.327,0xd1d0cc,true)
  e.bar(split-.243,split+.241,lower+.64,high-.417,0xccc1b0,1.02,-.321)
  for(let t=1;t<4;t++){
    const y=lower+.917+(high-lower-1.75)*t/4
    e.bar(.79,split,y-.071,y+.071,0xb0a998,.193,.016)
  }
}

// The oblique clerestory bends from the courtyard heading to the entry.
function skylight(s,panes){
  const {k}=s
  const stations=[
    [[405.9,-67.58],[405.51,-57.3]],[[421.85,-67.27],[421.441,-57.02]],
    [[439.76,-67.06],[435.91,-56.08]],[[452.97,-54.46],[445.24,-47.32]]]
  for(let i=1;i<stations.length;i++){
    const [l,r]=stations[i-1],[L,R]=stations[i]
    const p=(t,d,h)=>s.q(...between(between(l,L,t),between(r,R,t),d),h)
    for(const side of [0,1]){
      k.quad(p(0,side,27.89),p(1,side,27.89),p(1,side,29.88),p(0,side,29.88),0x7c858a)
      panes.push([p(0,side,29.88),p(1,side,29.88),p(1,.5,31.019),p(0,.5,31.019)])
      beam(k,p(0,side,29.857),p(1,side,29.857),.153,.168,white)
      if(!side)beam(k,p(0,.5,31.002),p(1,.5,31.002),.182,.205,white)
      for(let j=0;j<13;j++){
        const x=j/13
        k.quad(p(x,side,29.915),p(x+.013,side,29.915),p(x+.013,.5,31.066),p(x,.5,31.066),0xd5d5d4)
      }
      if(i===1||i===3){
        const u=i===1?0:1
        k.quad(p(u,side,27.89),p(u,side,29.88),p(u,.5,31.019),p(u,.5,27.89),0xb7b7b7)
      }
    }
  }
}

// Public stair and the curved exhibition block are aligned with the
// skew end of the reading room. The main facade is yet another 13 m back.
function thresholdCourt(s,panes){
  const {k,post,q,patch}=s
  const face=edge(s,[28.09,-13.55],[45.52,-13.55])
  const landing=2.796,base=.186
  const port=[[26.98,-13.63],[26.97,-6.842],[46.18,-6.842],[45.55,-13.66]]
  s.base(port,-2.47,landing-.043,0x78736d)
  s.fill(port,'limestone',landing)
  patch(41.267,-1.691,25.192,17.21,'granite',.169)
  patch(36.205,26.942,14.103,45.794,'granite',.154)
  // Perforated brick screen above the seating steps.
  const outline=[[44.649,-13.676],[46.448,-5.728],[49.57,.95],[53.939,7.487],
    [68.48,7.681],[64.1,-2.149],[61.104,-14.7],[60.913,-22.661],[59.218,-21.446]]
  const wing=shell(s,outline,-2.81,12.518,'greyBrick','roof')
  for(let j=0;j<3;j++){
    const e=wing[j]
    e.panel(.018,e.w-.02,-.927,12.479,'guideBrick',.062,0xdedfe5)
    if(j<2)perforations(e)
  }
  for(let j=4;j<7;j++){
    const e=wing[j]
    e.panel(.044,e.w-.04,.4,12.36,'guideBrick',.043,0xc7c7c7)
    for(const h of [1.8,6.92]){
      const n=Math.floor(e.w/1.857)
      for(let i=0;i<n;i++){
        if(i>=3&&i<n-1)continue
        const u=(i+.5)*e.w/n
        e.reveal(u-.45,u+.529,h,h+2.78,.098,0xadcacc,slate,1,.181)
      }
    }
  }
  const tip=wing[3],w=tip.w
  tip.panel(.041,w-.043,.061,12.513,concrete,.142)
  tip.pane(.882,w-.865,.073,11.656,0xc3d7d9,.194,10,3)
  for(let i=0;i<10;i++){
    const x=1+(w-2)*i/9
    tip.bar(x-.096,x+.096,.118,11.788,wood,.455,.205)
  }
  tip.bar(.692,w-.659,2.628,2.858,iron,.986,.191)
  for(const x of [0,w-.68]){
    tip.bar(x,x+.681,.005,12.574,0xc5c5c1,1.946,.092)
    const y=x?x-.127:x+.681
    tip.bar(y,y+.12,.14,11.806,0x9f593e,1.834,.132)
  }
  tip.bar(.638,w-.648,11.801,12.574,concrete,1.939,.086,0xcdcbc4,true)
  tip.panel(.7,w-.764,11.846,12.569,'zinc',2.042,0xffffff)
  // Dark-framed entrance rising two storeys. Keep the middle stair and
  // broad outside terraces independent, with planters on two landings.
  libraryDoor(s,panes,35.119,-13.581,landing,27.97,44.629,13.883)
  post(36.073,-13.66,16.21,.244,landing-.193,landing-.001,white)
  face.sign(3.592,10.479,6.539,7.221,'大学图书馆','UNIVERSITY LIBRARY',
    {fg:'#eee6cd',bg:'#343237'},.457)
  face.panel(11.116,11.292,2.79,13.759,frame,.366)
  face.bar(.121,2.566,landing,8.814,0x594233,.338,.19)
  face.sign(.43,2.269,3.72,5.124,'入  口','ENTRANCE',{bg:'#efe7d8',fg:'#53453c'},.579)
  for(let j=0;j<17;j++){
    const z=-.49-.387*j,t=base+(landing-base)*(j+1)/17
    post(35.694,z,10.075,.392,-.78,t,0xa19e97,0xc9c8c3)
    for(const x of [30.727,33.693,37.487,40.671]){
      post(x,z+.112,.431,.084,t,t+.014,0x66676a)
    }
  }
  for(let j=0;j<9;j++){
    const z=-.691-.742*j,t=base+(landing-base)*(j+1)/9
    const L=40.74,R=48.813-j*.302
    post(29.41,z,2.48,.754,-.7,t,0x948c82,0xc2bfba)
    post((R+L)/2,z,R-L,.754,-.7,t,0x9f9d93,0xc0bfba)
  }
  for(const i of [0,1]){
    const t=base+(landing-base)*(i?6:3)/9
    const z=i?-4.362:-2.174
    for(const x of [30.07,41.92]){
      post(x,z,1.069,1.224,t-.137,t+.514,0x6b4838,0x4e4033)
      post(x,z,.071,.081,t+.514,t+1.413,0x59463b)
      for(let j=0;j<9;j++){
        const a=j*2.39
        spray(s,x+.48*Math.cos(a),z+.48*Math.sin(a),t+1.342+.112*j,1.34,1.34,j%2?0x536729:0x698746,a,.24)
      }
    }
  }
  for(let j=0;j<4;j++)for(const x of [30.179,43.83]){
    column(s,x,1.456+j*2.282,.064,.141,.883,metal,9)
    column(s,x,1.456+j*2.282,.071,.711,.809,0xe4e2cc,9)
  }
  // Connect the head and foot of the run, including the seam between
  // the outside approach and the top threshold.
  k.passage('Library · second floor',q(35.39,10.55,.163),q(35.39,-.266,base),
    q(35.39,-7.024,landing),q(35.39,-12.66,landing))
}
function perforations(e){
  const front=e.l
  const {k}=front
  const brick=k.art.illustration('Library · perforated brickwork',384,512,c=>{
    c.fillStyle='#626873';c.fillRect(0,0,384,512)
    for(let j=0;j<62;j++)for(let i=-1;i<17;i++){
      const x=i*24+12*(j%2),y=j*8.3
      const glow=j>8&&j<25||j>37&&j<54
      c.fillStyle=(i+j)%3?'#989c9f':'#878e96';c.fillRect(x,y,23,7.4)
      if((j+i)%2)continue
      c.fillStyle=glow?'#394252':'#424348';c.fillRect(x+2,y,15,7.4)
      c.fillStyle=glow?'#949297':'#5e6268';c.fillRect(x+6,y+3,10,3.1)
    }
  })
  const q=(x,h)=>front.q(x,.099,h)
  brick([q(.08,3.143),q(e.w-.051,3.143),q(e.w-.051,10.801),q(.08,10.801)])
}

// A second, lower entrance from the court is set back behind the timber
// blades. The short stair occupies only one bay. Continue the upper path
// all the way around it instead of putting the flight in the water.
function sunCourt(s,panes){
  const {k,post,patch,rail,q}=s
  const a=406.731,b=432.691,z=-45.293,d=-53.963,h=-2.181
  const paving=(l,r,b,t,top=.164)=>{
    post((l+r)/2,(b+t)/2,r-l,t-b,-3.36,top-.042,0xb5aea6)
    patch((l+r)/2,(b+t)/2,r-l,t-b,'limestone',top,0xf5f5ee)
  }
  paving(399.36,a,d,z)
  paving(b,450.65,d,z)
  paving(a,b,d,z,h)
  const terrace=[[399.347,z],[400.101,-32.914],[415.61,-32.297],[430.804,-15.482],[443.48,-26.676],
    [464.861,-45.91],[459.191,-51.322],[450.631,z],[432.691,z]]
  s.base(terrace,-3.34,.084,0xc3bfb4)
  s.fill(terrace,'limestone',.138,0xf6f4f4)
  const doorL=410.481,doorR=415.971
  const count=15,dz=.378,dy=(.138-h)/count
  for(let i=0;i<count;i++){
    const y=.138-(i+1)*dy
    post((doorL+doorR)/2,z-(i+.5)*dz,doorR-doorL,dz+.003,-2.52,y,0x898683,0xc5bfb8)
    post((doorL+doorR)/2,z-(i+.852)*dz,doorR-doorL-.194,.041,y+.006,y+.012,0xa39681)
  }
  for(const x of [doorL+.097,doorR-.097]){
    for(let i=0;i<=15;i+=3){
      const y=.138-dy*i
      post(x,z-dz*i,.07,.07,y-.25,y+1.041,frame)
    }
    for(const t of [.69,1.049])beam(k,q(x,z,.138+t),q(x,z-dz*count,h+t),.065,.052,metal)
  }
  for(const [l,r] of [[a,doorL],[doorR,b]])rail([l,z+.086],[r,z+.086],.138,1.066,0x606268,.858)
  for(const x of [a-.066,b+.066])rail([x,d],[x,z+.022],.16,1.032,frame,.874)
  courtDoors(s,panes)
  const gate=edge(s,[416.946,-56.193],[425.087,-53.736])
  gate.sign(1.117,6.939,1.361,1.942,'大学图书馆  ·  一楼','1F   /   UNIVERSITY LIBRARY',
    {fg:'#fefaf2',bg:'#4f4f4c'},.343)
  for(const x of [408.729,417.049,425.068]){
    column(s,x,-53.251,.292,h-.034,2.43,white,16)
  }
  const roof=[[407.805,-54.15],[407.805,-52.88],[418.82,-49.31],[427.286,-49.68],[432.03,-52.388],[430.948,-54.21]]
  s.base(roof,2.148,2.564,0xafa9a2,concrete,true)
  for(let i=0;i<6;i++){
    const x=418.33+i*1.426
    post(x,-51.77,.162,.162,2.107,2.198,0xfff1ca)
    s.diffuser(x,-51.77,2.107,.141,.141,3.21,4.452,.522)
  }
  flowerTrough(s,429.46,-47.083,3.138,.957,h)
  k.passage('Library · first floor',q(400.043,-42.373,.149),q(413.226,-43.447,.145),q(413.226,z,.13),
    q(413.226,z-dz*count,h),q(413.226,-52.208,h),q(420.95,-52.208,h),q(420.95,-53.124,h))
}

function blades(e,lo,hi=lower,spacing=.94,start=.042,stop=e.w-.039){
  const n=Math.max(1,Math.round((stop-start)/spacing))
  for(let j=0;j<n;j++){
    const u=start+(j+.5)*(stop-start)/n
    e.bar(u-.092,u+.092,lo,hi,j%3?wood:0xbb946b,.817,.225,0xd9c7b2,true)
    e.panel(u-.079,u+.079,lo,hi-.051,0xcfb28b,1.057)
  }
}

function baseWing(s,l,panes){
  const {k}=s
  const end=lPoint(s,l)
  const A=[407.68,-53.963],B=[426.32,-53.963]
  const corner=end(1.973,-1.26)
  const curve=Array.from({length:13},(_,j)=>spline(B,[435.67,-54.63],corner,j/12))
  const outlines=[[401.552,-88.562],[396.58,-64.584],[407.635,-64.057],A,...curve,
    end(27.97,-1.26),end(27.97,-13.671),end(44.629,-13.671),
    end(59.212,-21.466),end(59.192,-33.639),[454.658,-85.828],
    [443.677,-79.747],[439.096,-82.147],[426.19,-86.281],[420.29,-83.318]]
  // Close the rear piers up to the underside of the next floor without
  // carrying an opaque cap across the reading rooms.
  for(const i of [19,21,25,26]){
    const e=edge(s,outlines[i],outlines[(i+1)%outlines.length])
    const height=i>=25?7.751:13.922
    e.bar(0,e.w,-.231,height,0xcec8bd,.236,-.235)
    e.panel(.003,e.w-.003,.037,height-.08,'greyBrick',.036,0xdddedf)
  }
  // The garden and connecting door sit on the expanded 3F slab.
  const sun=edge(s,outlines[24],outlines[25])
  sun.bar(0,sun.w,-.264,8.102,0xd0c9bc,.235,-.235)
  sun.panel(0,sun.w,.017,8.097,'greyBrick',.034,0xdedee3)
  for(let i=0;i<outlines.length;i++){
    if(i===3||i===18||i===4||i===5)continue
    const e=edge(s,outlines[i],outlines[(i+1)%outlines.length])
    e.panel(0,e.w,-.371,.268,0x555758,.011)
  }
  const glaze=(a,b,n,lo=2.557,single=false)=>{
    const e=edge(s,a,b)
    if(lo>2.49)e.curtain(.143,lo,1,1.891,{light:2,fins:.089,trim:metal})
    for(const [low,hi] of (single?[[lo,7.77]]:[[lo,7.91],[7.93,13.896]]))lights(s,panes,a,b,n,low,hi,.085,metal)
  }
  // West facade on the lotus court, tall glazed screens and two levels of
  // wood fins. End piers stop short of the covered crosswalk.
  for(let i=0;i<3;i++){
    const e=edge(s,outlines[i],outlines[i+1])
    glaze(outlines[i],outlines[i+1],Math.ceil(e.w/1.979))
    blades(e,.183,13.851,.99)
  }
  const e=edge(s,A,B)
  glaze(A,B,12,2.474,true)
  blades(e,2.598,7.73)
  for(let j=1;j<curve.length;j++){
    const e=edge(s,curve[j-1],curve[j])
    glaze(curve[j-1],curve[j],Math.max(1,Math.round(e.w/1.621)),j<5?2.441:2.596,true)
    const t=(j-1)/(curve.length-1)
    const h=1.372+Math.sin(t*pi*.547)*4.771
    const H=1.372+Math.sin((t+1/(curve.length-1))*pi*.547)*4.771
    k.quad(e.l.q(0,.216,h-.741),e.l.q(e.w,.216,H-.741),e.l.q(e.w,.216,H),e.l.q(0,.216,h),0x6e7785)
    for(const b of [0,.781]){
      k.quad(e.l.q(0,.229,h+b),e.l.q(e.w,.229,H+b),e.l.q(e.w,.229,H+b+.058),e.l.q(0,.229,h+b+.058),0xecd3a2)
    }
    blades(e,.133,7.73,1.061)
  }
  // The end beside the water is a full-height reading room, not a stair.
  const fin=edge(l,[1.973,-1.26],[27.97,-1.26])
  glaze(outlines[16],outlines[17],13)
  blades(fin,.123,13.824,.901,.569,25.209)
  for(const u of [0,fin.w-1.032])fin.bar(u,u+1.032,.06,13.86,0xc6c4bf,1.069,.067)
  const inner=edge(l,[27.976,-1.26],[27.976,-13.67])
  inner.panel(.012,inner.w-.024,.122,13.826,'porcelain',.076,0xbcc1c2)
  for(const x of [2.468,6.121,9.849])inner.panel(x,x+.036,.184,13.84,0x9b9794,.101)
  const gallery=edge(l,[59.212,-21.466],[59.192,-33.639])
  gallery.panel(.03,gallery.w-.024,-.961,13.801,'zinc',.106,0x9a9ba1)
  gallery.windows(.239,12.906,3,{face:.106,width:.51,bay:1.961,dep:.171})
  glaze(outlines[22],outlines[23],7)
  const gable=edge(s,[443.677,-79.747],[439.096,-82.147])
  gable.panel(.021,gable.w-.018,.202,8.099,'greyBrick',.064)
  // Round supports on the inside of the two terraces.
  for(const [x,z] of [[401.918,-62.23],[405.126,-57.78],[406.607,-49.186],
    [418.69,-45.97],[427.14,-44.561],[434.57,-38.15],[441.881,-30.724]]){
    column(s,x,z,.442,-2.36,13.924,0xc6c1b6,12)
  }
  k.flush('University Library · timber fins and curved glass wall')
  // Clerestory along the far end of the third floor open study area.
  for(const [a,b,n] of [[rearPodium[6],rearPodium[0],13],[rearPodium[0],rearPodium[1],4],
    [rearPodium[1],rearPodium[2],4],[[426.19,-86.281],rearPodium[6],8]]){
    const e=edge(s,a,b)
    e.bar(0,e.w,7.711,8.461,0xa4a39d,.321,-.127)
    lights(s,panes,a,b,n,8.459,13.847,.125,0x615f5d,false)
    e.bar(0,e.w,11.114,11.214,0x656261,.14,.019)
    blades(e,8.243,13.854,1.749)
  }
  // 3F wraps around the front of the atrium, projecting over the
  // outdoor space below. Retaining the 2F outline here would leave a
  // curtain wall running across the far end of the first book bridge.
  const rim=[414.423,-46.714]
  const terrace=[A,[407.68,-46.991],...Array.from({length:15},(_,j)=>
    spline(rim,[435.674,-48.16],corner,j/14))]
  for(let i=1;i<terrace.length;i++){
    const a=terrace[i-1],b=terrace[i],e=edge(s,a,b)
    lights(s,panes,a,b,Math.max(1,Math.round(e.w/1.757)),7.952,13.859,.084,metal)
    e.bar(0,e.w,7.714,8.279,0x797576,.248,.083)
    blades(e,7.736,13.845,.993)
  }
  return {outline:outlines,third:[...outlines.slice(0,3),...terrace,...outlines.slice(17)]}
}
function lPoint(s,l){
  return (x,z)=>s.uv(l.p(x,z))
}

export function universityLibrary(k){
  k.art.area('Library',0.32)
  const s=site(k,lowerGrid,grade)
  const l=site(k,[...s.p(...hinge),lowerGrid[2]+azimuth],grade)
  const panes=[],top=upperWing(s,panes),bottom=baseWing(s,l,panes)
  sunCourt(s,panes)
  thresholdCourt(l,panes)
  libraryDecks(s,l,bottom,top,panes)
  libraryStairs(s,l,panes)
  libraryReading(s,l,panes)
  libraryRooms(s,l,panes)
  k.flush('University Library · pool terrace and two entries')
  entranceGlass(k,panes,'University Library · clear windows and doors')
}
