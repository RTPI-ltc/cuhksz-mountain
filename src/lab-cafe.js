// Research A · a glass corner café with a through route. The separate
// wood walk and paved court entrances line up in scenes 66–68 of the tour.
// The seating and product displays are representative.
import {handoff} from './handoff.js'
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {supplies,display} from './coffee-bar.js'
import {column,beam} from './spatial.js'
import {parkedBikes} from './bike-park.js'
import {poster} from './poster-art.js'

const brass=0xb18d52,cream=0xeee5d6,iron=0x2b2929,walnut=0x77482f,honey=0xb88252
function inset(s,u,v,a=0,lo=0){
  return site(s.k,[...s.p(u,v),s.angle+a],s.y(u,v)+lo)
}

// Original cup and leaf roundel, for use in place of commercial artwork.
function medallion(e,x,y,r,d){
  const {k,q}=e.l
  const art=k.art.illustration('Café · double leaf',256,256,(g,w,h)=>{
    g.translate(w/2,h/2)
    const ring=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,2*pi);g.fill()}
    ring(128,'#163b32');ring(123,'#fffaf1');ring(115,'#17634b')
    g.strokeStyle='#fffbea';g.fillStyle=g.strokeStyle;g.lineWidth=9
    for(const m of signs){
      g.save();g.scale(m,1)
      for(let i=0;i<6;i++){
        g.save();g.rotate((i-2.5)*.237);g.translate(93,0);g.rotate(-.59)
        g.beginPath();g.ellipse(0,0,5,12,0,0,2*pi);g.fill();g.restore()
      }
      g.beginPath();g.moveTo(0,-26);g.quadraticCurveTo(4,-56,43,-59);g.quadraticCurveTo(29,-24,0,-26);g.fill();g.restore()
    }
    g.beginPath();g.arc(42,4,19,-1.37,1.53);g.stroke()
    g.beginPath();g.moveTo(-51,-13);g.lineTo(43,-13);g.bezierCurveTo(43,64,-51,66,-51,-13);g.fill()
    g.fillRect(-58,46,106,8)
    g.font='bold 34px Arial';g.textAlign='center';g.fillText('✦',0,-56)
  })
  const p=(i,j)=>q(x+i*r,d,y+j*r)
  art([p(-1,-1),p(1,-1),p(1,1),p(-1,1)])
}
function glazing(s,a,b,panes,opening=null){
  const e=edge(s,a,b),f=e.l
  const {post,q}=f
  const w=e.w
  const runs=opening===null?[[0,w]]:[[0,opening-.929],[opening+.929,w]]
  const pane=(lo,hi,b,t)=>panes.push([q(lo,0,b),q(hi,0,b),q(hi,0,t),q(lo,0,t)])
  for(const [lo,hi] of runs){
    const n=Math.round((hi-lo)/1.203)
    pane(lo,hi,.056,4.249)
    for(const y of [.021,3.263,4.205])post((lo+hi)*.5,0,hi-lo,.127,y,y+.068,iron)
    for(let i=0;i<=n;i++)post(lo+(hi-lo)*i/n,0,.046,.119,-.117,4.289,iron)
  }
  if(opening!==null){
    const u=inset(f,opening,0,pi)
    pivot(u,panes)
    pane(opening-.914,opening+.914,3.309,4.23)
    post(opening,0,1.918,.153,4.217,4.318,iron)
    u.patch(0,1.022,2.46,1.652,0x514c4b,.024)
    u.post(0,.133,1.633,.219,2.887,3.13,cream)
    u.post(0,.227,.334,.058,2.812,2.997,0x196648)
  }
  return e
}
function espresso(s){
  const {post,panel,sign,q}=s
  post(0,-.466,4.366,.92,.007,1.073,honey)
  panel([-2.18,.032],[2.18,.032],.104,1.052,'timber',0xffd9a0)
  post(0,.039,4.362,.102,.02,.171,iron)
  post(0,-.436,4.505,1.133,1.089,1.217,0x352b26)
  post(0,.072,4.361,.113,.978,1.093,0xffdb95)
  post(0,-2.79,6.992,.158,.012,4.321,0x836e57)
  panel([-3.49,-2.702],[3.489,-2.702],.454,3.513,'timber',0x9f8e89)
  post(0,-2.187,6.931,1.042,.001,1.034,0x997e65,frame)
  post(0,-2.155,6.98,1.042,1.031,1.142,0x413831)
  for(let j=0;j<4;j++){
    const x=-3.341+1.674*j
    post(x+.805,-1.27,.051,.057,3.127,4.232,metal)
    post(x+.811,-1.257,1.656,.092,2.193,3.166,iron)
    panel([x,-1.19],[x+1.62,-1.19],2.213,3.128,j===2?0x917662:0xc65b2a)
    sign([x+.066,-1.146],[x+1.446,-1.146],2.883,3.081,['意式浓缩','冷萃咖啡','茶瓦纳','手工调制'][j],'',{fg:'#fffada',font:'600'})
    for(let i=0;i<6;i++){
      const t=2.269+i*.094
      panel([x+.063,-1.165],[x+.464+i%3*.084,-1.165],t,t+.029,0xffdcb1)
      panel([x+.744,-1.165],[x+.855,-1.165],t,t+.036,0xffeee0)
    }
    for(let i=0;i<2;i++)column(s,x+1.08+i*.29,-1.098,.103,2.209,2.618-i*.081,i?0xecc5a1:0x6c3934,7,.13)
    post(x+1.214,-1.123,.666,.359,2.172,2.216,iron)
  }
  supplies(s)
  display(s)
  handoff(s,22,-.13,-.011,1.217,{turn:true})
  for(let i=0;i<9;i++){
    const x=-2.928+.681*i
    post(x,-2.213,.5,.543,1.179,1.361+.227*Math.sin(i)**2,i%3?0x69554b:frame)
    post(x,-2.23,.413,.389,1.17,1.832,0x827663,brass)
    column(s,x,-2.22,.157,1.831,2.109,iron,7,.194)
  }
  for(let j=0;j<2;j++)s.k.passage('Café · retail aisle',q(-2.453,.773+j*1.407,.018),q(2.487,.773+j*1.407,.018))
}
function stock(s,x,z,j){
  const {post}=s
  post(x,z,.711,2.256,.026,.873,walnut,honey)
  post(x,z,.786,2.368,.082,.137,iron)
  post(x,z,.842,2.389,.802,.889,honey)
  post(x,z,.342,1.926,.845,1.162,honey)
  for(let i=0;i<9;i++){
    const v=z+.227*(i-4)
    const c=[0x3d423b,0xded7c3,0xbe662e,0x306556,0x3b3e42,0xcba062][(i+2*j)%6]
    column(s,x+.261,v,.068,.89,1.038+.044*(i%2),c,7,.082)
    column(s,x+.261,v,.059,1.036+.044*(i%2),1.082+.044*(i%2),iron,7)
    if(i%2===0){
      post(x,v,.207,.183,1.151,1.377,c)
      post(x,v,.186,.168,1.36,1.406,0xd1bc95)
    }else post(x-.24,v,.151,.192,.884,1.122,c)
  }
}

function stool(s,x,z,yaw=0,low=false){
  const {post}=inset(s,x,z,yaw)
  const h=low?.419:.694,c=low?0x395452:0x654639
  for(const m of signs){
    post(.211*m,0,.046,.402,h-.085,h+.004,honey)
    post(.212*m,.184,.036,.049,0,h+.422,walnut)
    post(.212*m,-.19,.037,.044,0,h,walnut)
    if(low)post(m*.221,.012,.044,.447,h+.136,h+.195,honey)
  }
  post(0,0,.455,.449,h-.015,h+.061,c)
  post(0,.183,.448,.079,h+.077,h+.399,c)
  if(!low)post(0,-.198,.419,.061,.239,.299,iron)
}
function writingDesk(s,x,z,w,a=0){
  const d=inset(s,x,z,a)
  d.post(0,0,w,.547,.901,.979,walnut,honey)
  for(const m of signs)d.post((w/2-.184)*m,0,.068,.532,.012,.915,iron)
  const n=Math.floor(w/.913)
  for(let i=0;i<n;i++)stool(d,w*((i+.5)/n-.5),.538)
}
function salon(s){
  const {post}=s
  // Lounge and shared desk behind the brass dividers.
  post(312.639,42.473,3.718,.829,.739,.805,walnut,honey)
  for(const m of signs){
    const u=312.64+m*1.825
    post(u,42.497,.114,.891,-.03,.781,honey)
    for(let j=0;j<13;j++)post(u,42.482+(j-6)*.069,.033,.031,.765,3.856,brass)
    post(u,42.485,.042,.881,3.837,3.909,brass)
    post(u-.382*m,42.416,.298,.304,.808,1.057,0xfbe3b3)
    post(u-.382*m,42.416,.316,.321,1.05,1.092,iron)
    post(u-.382*m,42.416,.315,.328,.809,.841,iron)
    const t=312.64+m*.718
    for(const n of signs)stool(s,t,42.494+n*.808,n===1?0:pi,true)
  }
  for(const x of [311.367,312.392,313.448]){
    post(x,42.196,.204,.064,.805,1.068,frame)
    post(x,42.219,.177,.046,.822,1.035,x===312.392?0xb48b63:cream)
  }
  for(const z of [41.262,43.617]){
    column(s,314.429,z,.046,.03,.513,iron,7)
    s.base(arc(314.429,z,.318,.318,0,pi*2,12),.494,.545,honey)
    column(s,315.219,z,.341,.023,.432,0x887460,12)
  }
  for(const u of [316.718,310.398])for(const z of [39.298,51.893]){
    if(z>51&&u<314)continue
    writingDesk(s,u,z,2.284,z>51?pi:0)
  }
  writingDesk(s,317.728,48.775,3.892,pi/2)
  writingDesk(s,317.749,42.344,3.766,pi/2)
  writingDesk(s,313.439,51.859,2.921,pi)
  for(const v of [47.994,50.161])stock(s,313.162+(v>49?2.22:0),v,0)
}

export function labCafe(k){
  k.art.area('Research A café')
  const s=site(k,lowerGrid,58.866)
  const {post,patch,q}=s,panes=[]
  const a=304.067,b=318.217,L=38.997,R=52.293
  const u=(a+b)*.5,v=(L+R)*.5
  post(u,v,b-a,R-L,-.69,-.012,0xaaa292)
  patch(u,v,b-a,R-L,'sand',.007,0xffe8d3)
  post(u,v,b-a+.095,R-L+.147,4.232,4.694,cream,0x9b9995,0,true)
  post(a,v,.252,R-L,-.484,4.249,0x877465)
  const walk=glazing(s,[b,L],[a,L],panes,b-312.026)
  const plaza=glazing(s,[b,R],[b,L],panes,R-45.574)
  glazing(s,[a,R],[b,R],panes)
  for(const [x,z] of [[310.172,44.401],[315.919,44.205],[305.77,40.133]]){
    post(x,z,.671,.704,-.117,4.334,cream)
    post(x,z,.699,.735,-.032,.113,iron)
  }
  for(const x of [305.71,310.182,315.928])post(x,v,.694,R-L-.05,3.694,4.317,cream,cream,0,true)
  for(const z of [40.213,44.278,49.924])post(u,z,b-a,.375,3.85,4.28,cream,cream,0,true)
  for(const x of [306.831,309.054,311.755,314.636,317.181]){
    post(x,v,.071,R-L-.29,3.667,3.698,milk)
    for(let i=0;i<6;i++){
      const z=39.911+2.109*i
      post(x,z,.029,.033,3.484,4.253,milk)
      column(s,x,z,.052,3.421,3.583,milk,7)
      s.diffuser(x,z,3.413,.086,.087,3.48,3.343,.507)
    }
  }
  for(let i=0;i<10;i++)post(308.652,44.712+i*.079,.233,.041,3.577,3.88,iron)
  post(307.24,44.588,5.897,.269,3.541,3.891,cream,cream,0,true)
  for(let i=0;i<47;i++)post(304.492+i*.117,44.732,.036,.047,3.598,3.817,0x77716b)
  // The far face of the counter runs perpendicular to both display racks.
  espresso(inset(s,308.243,48.662,-pi/2))
  salon(s)
  const w=inset(s,305.44,42.498,-pi/2)
  writingDesk(s,306.847,39.36,2.96)
  for(let j=0;j<4;j++){
    w.post(-1.81+j*.826,-.898,.855,.537,-.061,.883,walnut)
    w.post(-1.805+j*.826,-.804,.772,.503,.838,1.284,j%2?0x947053:iron)
  }
  const name='STARBUCKS COFFEE'
  walk.bar(4.461,7.923,3.031,3.362,iron,.116,.079)
  walk.sign(4.447,7.907,3.056,3.364,name,'',{fg:'#fffcef',font:'900'},.217)
  walk.bar(.016,10.267,4.085,5.013,0xcdc8ba,.283,.02,cream,true)
  medallion(walk,6.18,4.413,.561,.341)
  plaza.bar(-.04,13.27,4.213,4.361,iron,.196,-.017)
  plaza.bar(6.844,13.217,4.347,4.786,iron,.155,.025)
  plaza.sign(7.55,13.156,4.365,4.739,name,'',{fg:'#fffcef',font:'900'},.202)
  medallion(plaza,6.731,4.399,.787,.247)
  // A folding chalkboard, a warming strip and a single parked scooter.
  const bistro=inset(s,313.271,36.631,.257,.278)
  for(const j of signs){
    for(const m of signs)beam(k,bistro.q(m*.306,j*.349,-.089),bistro.q(m*.306,0,1.163),.044,.052,iron)
  }
  bistro.post(0,-.07,.623,.141,.324,1.155,iron)
  bistro.sign([.261,-.154],[-.264,-.154],.836,1.094,'COFFEE','',{fg:'#fffbea'})
  for(let i=0;i<5;i++)bistro.post(-.015,-.149,.267+.054*(i%3),.03,.449+.064*i,.467+.064*i,cream)
  for(let j=0;j<3;j++){
    const x=305.625+.98*j,z=38.797
    post(x,z,.96,.052,1.022,1.941,0x372b28)
    poster(s,q(x+.423,z-.064,1.074),q(x-.423,z-.064,1.074),q(x-.423,z-.064,1.894),q(x+.423,z-.064,1.894),j+1)
  }
  parkedBikes(site(k),[309.186,36.142],[309.194,36.633],1,.226,12)
  k.passage('Research A · arcade through café to coffee terrace',
    q(312.026,31.821,.496),q(312.026,36.512,.228),q(312.026,40.599,.01),
    q(315.942,40.577,.008),q(316.53,41.634,.006),q(316.462,45.575,.008),q(320.574,45.579,-.021))
  k.passage('Research A · coffee counter',q(316.552,45.574,.017),q(309.828,45.613,.013),q(309.775,48.409,.016))
  k.flush('Research A · coffee bar, wood walk & terrace')
  entranceGlass(k,panes)
}
