// The lower service courtyard is framed by the east end of the laboratory
// podium, Lee Yin Yee and the angled side of Teaching D (VR 137–138). The
// lower street and the coffee terrace above share the same retaining wall.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {raised} from './cast-type.js'
import {pierced} from './slab.js'
import {pickupCounter,roundBooks,displayBooks} from './retail-counter.js'
import {suspendedLamp} from './hall-furniture.js'
import {parkedBikes} from './bike-park.js'
import {woodPlanter,coffeeTable} from './campus-shops.js'
import {pivot,entranceGlass,bulletin} from './teaching-halls.js'
import {ironStair} from './teaching-walk.js'
import {timberPot} from './palms.js'
import {clinicGarden} from './service-gardens.js'
import {healthStation} from './health-station.js'
import {poster} from './poster-art.js'

const stone=0xdcceb2,slate=0x575552,cream=0xe8dfcf,steel=0x373840
const ruby=0x8c1a2c,red=0xa3233c
const level=54.33,rise=5.331

function canopy(e,x,title,sub){
  // The rounded end caps, scalloped cornice and front lettering belong
  // to the small labs below the plaza rather than the taller wing behind.
  const {k,q}=e.l,y=3.169
  const W=e.w>25?1.944:1.738
  const p=(i,j)=>{
    const a=i*pi/18,b=j*pi/20
    return q(x+W*Math.sin(a)*Math.cos(b),.221+1.569*Math.cos(a)*Math.cos(b),y+1.236*Math.sin(b))
  }
  for(let i=-9;i<9;i++)for(let j=0;j<10;j++){
    const color=i%5===1?ruby:red
    if(j===9)k.triangle(p(i,j),p(i+1,j),p(i,j+1),color)
    else k.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),color)
    if(!j)k.quad(p(i,0),p(i+1,0),q(x+W*Math.sin((i+1)*pi/18),.221,y),q(x+W*Math.sin(i*pi/18),.221,y),ruby)
  }
  e.bar(x-1.38,x+1.38,y,y+.491,red,.171,1.621,ruby)
  e.sign(x-1.334,x+1.334,y+.039,y+.467,title,sub,{fg:'#fff5df',bg:'#a3233c'},1.811)
}

function microscopy(s){
  const {k,post}=s
  const x=344.141
  // A dark metal balustrade traces the top of the podium.
  post(337.104,70.32,14.024,52.203,-.981,4.331,stone,concrete)
  const e=edge(s,[x,96.249],[x,50.957])
  e.panel(.037,e.w-.038,-.154,5.081,'quartz',.043,0xfbf0d8)
  e.bar(0,e.w,4.953,5.217,stone,.259,-.231)
  for(const t of [.192,2.721])e.panel(.029,e.w,t,t+.028,0xaca699,.065)
  // The two signs can be read across the paved court. The window rhythm
  // breaks once, for the central plant-room doors and their thin steel hood.
  const a=96.249-69.63,b=96.249-56.95
  for(let i=0;i<29;i++){
    const X=e.w*(i+.5)/29
    if(Math.abs(X-a)<1.973||Math.abs(X-b)<1.981||X>a+3.563&&X<b-3.721)continue
    e.reveal(X-.432,X+.432,.174,2.84,.168,0x7992a9,steel,1,.109)
    e.panel(X-.417,X+.418,2.215,2.279,steel,.299)
  }
  for(const [i,x] of [a,b].entries()){
    e.door(x,2.279,2.901,.038,2,.189,false)
    canopy(e,x,i?'CUHK(SZ)–MCPIO':'CUHK(SZ)',i?'Materials Characterization and Preparation Center':'Kobilka Cryo-EM Center')
  }
  const mid=(a+b)*.5
  e.bar(mid-3.031,mid+3.031,.063,2.911,0xc1b79f,.299)
  e.bar(mid-3.223,mid+3.223,2.873,3.015,0x63676a,1.339,.01,0x77777a,true)
  for(const m of signs){
    const u=mid+m*1.443
    e.panel(u-.833,u+.844,.044,2.786,0x938c7f,.303)
    for(const n of signs){
      const p=u+n*.419
      e.panel(p-.399,p+.399,.056,2.771,0xbdb6ab,.315)
      e.panel(p-.344,p+.344,2.16,2.656,'screen',.333)
      e.bar(p-.111,p+.075,1.138,1.179,steel,.061,.331)
    }
  }
  for(const v of [55.117,58.997,67.377,71.666]){
    woodPlanter(s,345.713,v,.581,.582,.065)
  }
  const lee=edge(s,[364.898,96.012],[315.448,96.012])
  lee.panel(.072,lee.w,.127,9.839,'quartz',.061,0xfaf0dd)
  // The name is deliberately on the courtyard face visible above the lab.
  lee.panel(15.53,34.92,22.909,27.668,'quartz',.34,0xf1e3ce)
  raised(lee,'李 賢 義 樓',18.244,28.263,24.422,25.721,.358,.154,0x343435,frame)
  lee.sign(18.054,28.457,23.331,24.149,'Lee Yin Yee Building','',{fg:'#322e2a'},.572)
  for(let i=0;i<22;i++){
    const X=lee.w*(i+.5)/22
    if(X>19.737)break
    for(const h of [1.317,6.514])lee.reveal(X-.594,X+.594,h,h+2.803,.168,0xabb8c3,frame,2,.137)
  }
  for(const u of [346.27,354.527,362.72]){
    post(u,95.786,.741,1.019,-.47,10.187,0xccc5b4)
    s.tree(u-.14,92.999,2.326,.426,4,.132)
    s.patch(u-.17,92.927,2.45,2.44,'lawn',.102)
  }
  k.flush('Laboratory court · red awnings and Lee Yin Yee')
}

function highTerrace(s,g){
  const {k}=s
  const west=site(k,lowerGrid,58.804)
  // The return of the ITSO office stands on the upper pavement. Keep the
  // two public levels continuous along the western side of the slab.
  const level=(x,z)=>58.813+.869*Math.max(0,Math.min(1,(x-332.22)/10.15))
  const ramp=site(k,lowerGrid,level)
  ramp.patch(336.851,67.605,17.235,57.223,'paving',.024)
  west.patch(321.937,67.627,12.624,57.233,'paving',.033)
  // Taper both the wood ramp and its crossfall into the higher walk.
  const corner=site(k,lowerGrid,(x,z)=>{
    const t=Math.min(1,Math.max(0,(38.83-z)/6.64))
    const h=level(x,z)
    return h+t*(Math.max(59.43,h)-h)
  })
  corner.patch(330.558,33.811,29.871,10.784,'oakDeck',.036)
  // Rails along the drop are visible over the heads of the two labs.
  west.post(323.564,72.201,13.521,48.954,-4.39,-.044,0xc8bfae,0xdbd2c7)
  ramp.rail([344.752,51.467],[344.752,95.608],.031,1.119,frame,1.163)
  // A gradient wall behind the shaded tables, seen from the kiosk (VR 68).
  const e=edge(west,[333.096,74.968],[317.546,74.968])
  e.bar(.02,e.w-.02,.009,2.933,0x6388b0,.213)
  const p=(u,h)=>e.l.q(u,.233,h)
  k.art.illustration('Research plaza · mural',816,162,(ctx,w,h)=>{
    const r=ctx.createLinearGradient(0,0,0,h)
    r.addColorStop(0,'#4693b9');r.addColorStop(.5,'#ffc780');r.addColorStop(1,'#bd546c')
    ctx.fillStyle=r;ctx.fillRect(0,0,w,h)
    ctx.fillStyle='#82465c'
    for(let i=0;i<51;i++)ctx.fillRect(i*16,h-13-i*37%46,14,74)
    ctx.textAlign='right';ctx.fillStyle='#463951'
    ctx.font='900 54px Arial';ctx.fillText('CUHK-SZ',w-26,127)
    ctx.fillStyle='#b33449';ctx.fillText('I ♥',w-27,64)
  })([p(.046,.071),p(e.w-.038,.071),p(e.w-.038,2.872),p(.046,2.872)])
  for(const v of [52.006,56.139,59.917,63.518,67.35]){
    const x=339.113
    coffeeTable(site(k,lowerGrid,level(x,v)),x,v,.492,v===59.917,.629,.043)
  }
  for(const u of [321.718,325.336,333.317])coffeeTable(west,u,69.634,.518,false,.314,.044)
  k.passage('Research A · coffee plaza to ITSO',west.q(320.792,45.551,.029),west.q(328.579,45.351,.033),
    ramp.q(341.328,45.376,.026),ramp.q(343.464,43.422,.029))
  // Short return level with the glazed courtyard face under the head.
  const f=edge(s,[344.129,51.401],[377.66,51.401])
  f.bar(0,f.w,-.141,4.857,0xb8aea1,.235,-.314)
  f.curtain(.184,4.619,1,1.46,{light:0,band:.337,trim:metal})
  f.bar(0,f.w,4.619,5.341,0xb7b1a5,.35,-.216)
  f.bar(.088,f.w-.073,5.383,9.756,0xd5c5ac,.121,-.144)
  f.curtain(6.37,9.202,1,1.335,{light:1,band:.222,trim:frame})
  f.door(12.811,3.121,3.193,.063,2,.189,false)
  for(const u of [346.261,354.451,362.685])s.post(u,52.59,.741,.761,-.157,9.938,0xcdc6b3)
  s.post(362.719,46.036,36.445,11.237,4.439,5.257,stone,cream,0,true)
  k.flush('Research A · upper coffee terrace')
}

// One atlas for stocked fridges and the long bookcases, including the
// coloured spines and individual price labels. No shop photos are embedded.
function shelves(g){
  let seed=7643
  const random=()=>{seed=seed*48271%2147483647;return seed/2147483647}
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const colors=['#ded3aa','#664331','#e3ce7c','#7d4341','#a54636','#9a9689','#3d5749','#f3efdd','#5b6898','#f3efe5','#4aa9a4','#d26836']
  const unit=768
  for(let i=0;i<2;i++){
    const off=i*unit
    rect(off,0,unit,512,i?'#514433':'#37494e')
    for(let row=0;row<6;row++){
      const y=83*(row+1)
      rect(off,y,unit,11,i?'#b7814b':'#e3eded')
      rect(off,y+6,unit,4,i?'#835942':'#c98c3d')
      for(let u=off+6;u<off+unit-15;){
        const w=i?7+random()*12:18+random()*17,h=i?43+random()*27:39+random()*31
        const c=colors[Math.floor(random()*colors.length)]
        rect(u,y-h,w,h,c)
        rect(u+1,y-h,w*.097,h,'#ffffff38')
        rect(u+w*.887,y-h,w*.12,h,'#2410104a')
        rect(u+1,y-h*.832,w*.797,i?2:9,random()>.4?'#fef6da':'#333044')
        if(i){
          for(let j=0;j<5;j++)rect(u+w*.33,y-h*.703+4*j,w*.413,2,j%3?'#fcf6e6a1':'#46323675')
          rect(u+w*.19,y-9,w*.6,3,'#f2d8a1')
        }else{
          rect(u+w*.159,y-h-3,w*.69,4,'#dbdad5')
          rect(u+w*.19,y-.491*h,w*.609,h*.217,'#f6e7c3')
          rect(u,y+2,w*.547,5,'#f5f0db')
        }
        u+=w+1.619
      }
    }
    for(let j=0;j<=4;j++)rect(off+j*191,0,8,512,i?'#ce9456':'#3b3939')
  }
}

function stocked(e,first,last,lo,hi,books,d=.016){
  const {l}=e,k=l.k
  k.art.illustration('Teaching D · shelves',1536,512,shelves)
  const n=Math.ceil((last-first)/3.612)
  for(let i=0;i<n;i++){
    const u=first+(last-first)*i/n,v=first+(last-first)*(i+1)/n
    const h=books?.501:.001
    k.art.put('Teaching D · shelves',[l.q(u,d,lo),l.q(v,d,lo),l.q(v,d,hi),l.q(u,d,hi)],
      [[h,.002],[h+.498,.002],[h+.498,.998],[h,.998]],0xffffff,undefined,false)
  }
}
export function casework(s,x,z,w,d,h,books=true){
  s.post(x,z,w,d,.063,h,books?0xa37751:0x545b60,books?0x78432c:metal)
  for(const m of signs){
    stocked(edge(s,[x-m*w/2,z+m*d/2],[x+m*w/2,z+m*d/2]),.012,w-.012,.144,h-.074,books)
    stocked(edge(s,[x+m*w/2,z+m*d/2],[x+m*w/2,z-m*d/2]),.012,d-.012,.144,h-.074,books)
  }
}

function shop(s,panes,left,right,entrance,books){
  const {post,k,patch,q}=s
  const z=5.479,width=right-left,m=(left+right)/2
  const ceiling=books?0x535451:milk
  const front=edge(s,[left,z],[right,z])
  const floor='polished'
  patch(m,-1.142,width,12.512,floor,.036,books?0xb3a597:0xf0f1ea)
  post(m,-1.009,width,13.149,3.496,3.737,ceiling,milk,0,true)
  post(m,-7.436,width,.19,-.232,3.813,frame)
  stocked(edge(s,[left,-7.303],[right,-7.303]),.073,width-.078,.101,2.666,books)
  const door=site(k,[...s.p(entrance,z),s.angle+pi],s.y(entrance,z)+.014)
  pivot(door,panes)
  for(const [a,b] of [[left,entrance-.967],[entrance+.967,right]]){
    const n=Math.max(1,Math.round((b-a)/1.31))
    for(let j=0;j<=n;j++){
      const x=a+(b-a)*j/n
      post(x,z,.067,.112,.044,3.263,steel)
    }
    panes.push([q(a,z,.064),q(b,z,.064),q(b,z,3.226),q(a,z,3.226)])
    for(const h of [.064,1.097,2.812])post((a+b)*.5,z,b-a,.099,h,h+.044,steel)
    if(!books){
      post((a+b)/2,z,b-a,.038,1.011,1.092,0x269550)
      post((a+b)/2,z,b-a,.041,1.016,1.043,0x287fbb)
    }
  }
  for(const x of [left,right]){
    post(x,-.976,.091,12.997,-.041,4.891,books?0x72452d:cream)
    const p=x===left?edge(s,[x,4.891],[x,-7.252]):edge(s,[x,-7.252],[x,4.891])
    stocked(p,.44,11.611,.123,2.114,books,.083)
  }
  for(let j=0;j<6;j++){
    const z=3.371-j*1.853
    post(m,z,width-.091,.143,3.328,3.519,books?0x2f3234:metal,metal,0,true)
    for(let t=0;t<3;t++){
      const x=left+width*(t+.5)/3
      post(x,z,width*.315,.105,3.281,3.377,books?0xffedbe:0xfafaff,milk,0,true)
      s.diffuser(x,z,3.281,width*.311,.092,width*.33+1.53,3.281,books?.99:1.35)
    }
  }
  front.bar(.012,width-.017,3.238,4.983,books?0x825030:0x4d5256,.257,-.105)
  if(!books){
    front.bar(.026,width-.03,2.952,3.884,0xd8e3e8,.128,.162)
    for(const [lo,hi,col] of [[3.604,3.911,0x11904f],[2.954,3.019,0x2986cb]])front.panel(.03,width-.037,lo,hi,col,.319)
    front.sign(4.266,10.214,3.067,3.581,'全家  FamilyMart','',{fg:'#286cba',font:'800'},.332)
    front.sign(width-1.227,width-.239,1.536,2.735,'咖啡','Par Café',{fg:'#f9f2da',bg:'#3075a5'},.134)
    front.bar(.922,3.274,2.797,2.932,frame,.34,.089)
    for(let i=0;i<3;i++)casework(s,-18.325+i*3.299,-1.441,.937,7.349,1.763,false)
    casework(s,-20.074,2.231,2.478,.861,1.143,false)
    for(let j=0;j<4;j++)coffeeTable(s,-20.273+j*3.083,6.687,.384,false,.052,.026)
    const ad=edge(s,[left-.135,6.214],[left+.861,6.214])
    ad.bar(.01,.973,.032,1.479,0xb4362d,.146,-.148)
    ad.sign(.046,.913,1.064,1.423,'今日鲜食','',{fg:'#fff6e4'},.019)
    const f=(x,h)=>ad.l.q(x,.022,h)
    poster(s,f(.067,.157),f(.917,.157),f(.917,1.047),f(.067,1.047),2)
  }else{
    front.panel(.012,width-.019,3.273,4.792,'deck',.169,0xe4d3bb)
    front.sign(1.227,width-1.238,3.398,4.597,'内 山 书 店','UCHIYAMA BOOKSTORE',{fg:'#fff9ed',serif:true},.211)
    roundBooks(s,-4.159,-.384,'Teaching D · shelves')
    displayBooks(s,-4.12,2.889)
    displayBooks(s,1.693,-.323)
    casework(s,-4.783,-4.88,2.394,.761,1.228)
    casework(s,1.997,-5.817,2.938,.737,1.409)
    for(const v of [2.637,-3.391])for(const u of [.482,2.482]){
      coffeeTable(s,u,v,.349,false,pi/2,.035)
      suspendedLamp(s,u,v,3.335)
      s.diffuser(u,v,2.832,.121,.124,3.821,2.781,.697)
    }
    // Open dark services above the bookcases and reading tables.
    for(const u of [-5.637,-2.684,-.215,1.641,3.597]){
      post(u,-.966,.145,12.816,3.089,3.267,0x4e514b,metal,0,true)
      post(u+.213,-.968,.053,12.815,3.098,3.211,0x1b2421,frame,0,true)
    }
  }
  pickupCounter(s,entrance,-6.249,books)
  patch(entrance,5.922,1.853,.983,'paving',.059,0x676764)
  k.passage(books?'Uchiyama Books':'FamilyMart',q(entrance,9.72,.029),q(entrance,5.152,.033),q(entrance,-4.771,.031))
}

function bicycleApron(s,panes){
  const {k,post}=s
  // The edge of the diagonal bar turns to meet the south street.
  // The top landing is projected out over the bicycles.
  s.patch(14.926,10.936,29.168,5.196,'granite',.042)
  s.patch(11.691,14.293,36.31,5.23,'asphalt',.037)
  s.patch(12.076,17.002,36.544,.114,0xf0e8ca,.064)
  s.patch(14.422,19.783,30.182,5.156,'paving',.029)
  healthStation(s,panes)
  const u=5.893,z=9.657
  ironStair(s,u,z,.049,rise-.032,10.644,2.33)
  post(18.456,z,3.913,2.719,rise-.504,rise+.011,concrete,milk,0,true)
  s.rail([16.549,10.939],[20.28,10.939],rise+.04,1.182,steel,.362)
  s.rail([20.33,10.971],[20.33,8.361],rise+.036,1.146,steel,.378)
  for(let j=0;j<19;j++)post(16.641+j*.189,10.976,.021,.043,rise,rise+1.183,steel)
  k.passage('Teaching D · outer stair to gallery',s.q(4.713,z,.039),s.q(u,z,.046),
    s.q(u+4.512,z,rise*.5+.038),s.q(u+6.132,z,rise*.5+.038),s.q(16.597,z,rise+.023),
    s.q(18.22,z,rise+.028),s.q(18.22,3.227,rise+.032))
  parkedBikes(s,[13.785,9.531],[21.764,9.531],11,.048,32,[2,6])
  for(let j=0;j<10;j++)timberPot(s,1.291+3.483*j,17.641,34+j,.043,j%2?.695:.742)
  for(const u of [2.521,10.539]){
    s.bench(u,21.026,pi)
    s.tree(u+1.667,22.124,2.565,.428,4,.08)
  }
}

function loading(s){
  const {k,post,patch,q}=s
  // Recessed retail bays beneath D. The long soffit is punctured by
  // the inner stair and ends before the clinic's extended landing.
  pierced(s,-.062,0,62.764,16.701,rise-.451,rise+.004,concrete,milk,
    [[-28.155,-25.493,-1.391,8.413]])
  patch(-10.427,7.623,41.218,5.122,'granite',.025)
  patch(-10.427,10.123,41.213,.109,0xdb9829,.062)
  patch(-20.411,-.352,22.198,11.284,'granite',.019)
  for(let i=0;i<4;i++){
    const x=-29.443+i*8.115-(i===1?.082:0),v=i===1?10.056:9.72
    const w=i===1?.47:.647
    post(x,v,w,w+.036,-.266,4.932,concrete)
    post(x,v+.004,w+.029,w+.047,.027,.213,slate)
    if(i){
      post(x+.331,v-.459,.366,.413,.036,.816,0x353749)
      post(x+.331,v-.459,.436,.432,.814,.941,0x292a33)
    }
  }
  post(-10.261,9.187,28.779,2.219,rise-.596,rise-.027,concrete,milk,0,true)
  for(const z of [5.763,6.059,8.47]){
    post(-10.821,z,28.37,.143,4.058,4.217,0xdddad1)
  }
  for(let x=-24.735;x<4;x+=3.779){
    post(x,3.474,.289,13.492,4.27,4.993,0xbcb9ac,milk,0,true)
    post(x,7.17,.158,.146,4.103,4.341,0xebe9e6)
  }
  const panes=[]
  shop(s,panes,-24.971,-6.532,-23.142,false)
  shop(s,panes,-6.471,4.223,-1.081,true)
  bicycleApron(s,panes)
  // Stair in the deep return. A clear upper gallery connects the
  // top directly back to the timber walk facing the lawn.
  ironStair(s,-26.828,8.706,.036,rise-.021,10.104,2.51,-pi/2)
  for(const v of [-28.196,-25.441])s.rail([v,-1.439],[v,8.276],rise+.028,1.114,steel)
  patch(-26.821,9.377,2.61,1.412,'ash',.059)
  for(let i=0;i<2;i++)bulletin(edge(s,[-25.059,.513],[-25.059,5.031]),.027+i*1.509,.737,1.204,.135,i)
  parkedBikes(s,[-21.076,11.849],[-18.085,11.849],4,.017,9)
  for(const x of [-16.27,-10.176,-4.621]){
    timberPot(s,x,11.991,Math.round(-x),.023,.761)
  }
  k.flush('Teaching D · shopfronts, stairs and clinic')
  entranceGlass(k,panes)
}

export function serviceCourt(k,ds){
  const g=site(k),s=site(k,lowerGrid,level)
  const d=site(k,[...ds.p(0,0),ds.angle],level)
  k.art.area('Laboratory retail court')
  s.patch(371.997,80.39,56.008,58.588,'paving',.007)
  s.patch(372.341,80.39,55.312,57.846,'granite',.011)
  g.patch(378.69,112.789,64.47,17.179,'granite',.169)
  // Bay marks are confined to the lower vehicle court.
  for(const m of signs){
    for(let j=0;j<=5;j++)s.patch(357.983+j*2.654,74.52+m*11.627,.081,5.219,0xe5ddce,.049)
    s.patch(364.598,74.52+m*14.241,13.312,.081,0xf2ebe1,.051)
  }
  microscopy(s)
  highTerrace(s,g)
  loading(d)
  clinicGarden(d)
}
