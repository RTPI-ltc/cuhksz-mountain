// Research A · a glass corner café with a through route. The separate
// wood walk and paved court entrances line up in scenes 66–68 of the tour.
// The seating and product displays are representative.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,milk,frame,metal} from './envelope.js'
import {entranceGlass} from './teaching-halls.js'
import {researchBar} from './research-bar.js'
import {raised} from './cast-type.js'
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
  const half=opening!==null?1.329:0
  const runs=opening===null?[[0,w]]:[[0,opening-half],[opening+half,w]]
  const pane=(lo,hi,b,t)=>panes.push([q(lo,0,b),q(hi,0,b),q(hi,0,t),q(lo,0,t)])
  for(const [lo,hi] of runs){
    const n=Math.round((hi-lo)/1.203)
    pane(lo,hi,.056,4.249)
    for(const y of [.021,3.263,4.205])post((lo+hi)*.5,0,hi-lo,.127,y,y+.068,iron)
    for(let i=0;i<=n;i++)post(lo+(hi-lo)*i/n,0,.046,.119,-.117,4.289,iron)
  }
  if(opening!==null){
    const u=inset(f,opening,0,pi)
    // Recess the air curtain inside a wide pair of pivoting leaves.
    for(const m of signs){
      const x=1.248*m
      u.post(x,0,.135,.221,-.012,2.974,iron)
      u.post(x,-.647,.072,1.31,.029,.098,iron)
      u.post(x,-.647,.071,1.31,2.628,2.759,iron)
      u.post(x,-1.28,.075,.1,.074,2.723,iron)
      u.post(x-.081*m,-1.116,.056,.154,.689,1.974,honey)
      panes.push([u.q(x,-.058,.091),u.q(x,-1.235,.091),u.q(x,-1.235,2.634),u.q(x,-.058,2.634)])
    }
    pane(opening-1.279,opening+1.279,2.871,4.23)
    post(opening,0,2.678,.161,4.217,4.318,iron)
    post(opening,0,2.681,.207,2.718,2.906,iron)
    post(opening,0,2.698,.184,-.033,.028,iron)
    u.patch(0,.811,2.768,1.694,0x514c4b,.024)
    u.post(0,.199,2.235,.271,2.846,3.139,milk)
    for(let i=0;i<3;i++)u.post(0,.344,2.036,.026,2.901+.039*i,2.914+.039*i,metal)
    u.post(0,.144,.375,.057,3.162,3.323,0x196648)
    u.sign([-.169,.181],[.169,.181],3.166,3.32,'EXIT','',{fg:'#fffceb'})
    s.k.threshold(u.q(0,0,.018),u.angle+pi,2.151)
  }
  return e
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
  // Large reading table with paired lamps and brass dividers. The
  // corridor to its right serves both the arcade door and the terrace.
  post(312.869,44.011,4.087,.893,.737,.823,walnut,honey)
  for(const m of signs){
    const u=312.869+m*1.973
    post(u,44.012,.106,.918,.002,.743,honey)
    for(let j=0;j<12;j++)post(u,44.01+(j-5.5)*.083,.023,.026,.814,3.559,brass)
    for(const z of [43.546,44.469])post(u,z,.033,.031,3.558,4.232,brass)
    post(u,44.012,.042,.947,3.537,3.594,brass)
    const x=u-.221*m
    post(x,44.128,.267,.248,.829,1.074,0xffeab7)
    post(x,44.128,.291,.277,1.062,1.091,iron)
    post(x,44.128,.289,.271,.824,.849,iron)
    s.diffuser(x,44.14,1.062,.187,.157,1.412,.911,.866)
    for(const a of signs)for(const b of signs)post(x+a*.132,44.128+b*.119,.016,.019,.833,1.079,iron)
    for(const d of [.653,1.336])stool(s,312.867+d*m,43.212,pi,true)
  }
  for(const x of [311.54,312.525,313.479,314.221]){
    post(x,44.196,.204,.064,.825,1.107,frame)
    post(x,44.237,.177,.046,.842,1.085,x===312.525?0xb48b63:cream)
    column(s,x+.25,44.173,.049,.821,.958,iron,8,.058)
    column(s,x+.25,44.173,.061,.956,.972,cream,8)
  }
  for(const [u,r] of [[311.478,-.559],[312.713,0],[314.146,.449]])stool(s,u,44.915,r,true)
  for(const u of [312.018,313.527]){
    column(s,u,45.147,.033,.02,.56,iron,7)
    s.base(arc(u,45.147,.254,.254,0,pi*2,14),.553,.596,honey)
    column(s,u+.614,45.45,.295,.023,.433,0x887568,14)
  }
  for(const u of [316.461,309.752])writingDesk(s,u,41.447,2.306)
  writingDesk(s,317.743,51.617,4.188,pi/2)
  writingDesk(s,317.742,43.027,3.169,pi/2)
  for(const u of [311.842,315.968])writingDesk(s,u,54.014,2.957,pi)
  for(const [i,x] of [312.87,315.531].entries())stock(s,x,50.623,i)
}

export function labCafe(k){
  k.art.area('Research A café',.658)
  const s=site(k,lowerGrid,58.866)
  const {post,patch,q}=s,panes=[]
  const a=304.067,b=318.217,L=41.098,R=54.394
  const u=(a+b)*.5,v=(L+R)*.5
  post(u,v,b-a,R-L,-.69,-.012,0xaaa292)
  patch(u,v,b-a,R-L,'porcelain',.007,0xffecdb)
  post(u,v,b-a+.095,R-L+.147,4.232,4.694,cream,0x9b9995,0,true)
  post(a,v,.252,R-L,-.484,4.249,0x877465)
  const walk=glazing(s,[b,L],[a,L],panes,b-312.21)
  const plaza=glazing(s,[b,R],[b,L],panes,R-47.671)
  glazing(s,[a,R],[b,R],panes)
  for(const [x,z] of [[309.23,45.307],[317.793,45.351],[308.994,53.978]]){
    post(x,z,.932,.923,-.117,4.334,cream)
    post(x,z,.952,.951,-.032,.113,iron)
  }
  for(const x of [305.71,309.23,317.793])post(x,v,.694,R-L-.05,3.694,4.317,cream,cream,0,true)
  for(const z of [42.261,45.307,51.998])post(u,z,b-a,.375,3.85,4.28,cream,cream,0,true)
  for(const x of [306.831,309.054,311.755,314.636,317.181]){
    post(x,v,.071,R-L-.29,3.667,3.698,milk)
    for(let i=0;i<6;i++){
      const z=41.981+2.109*i
      post(x,z,.029,.033,3.484,4.253,milk)
      column(s,x,z,.052,3.421,3.583,milk,7)
      s.diffuser(x,z,3.413,.086,.087,3.48,3.343,.507)
    }
  }
  // Slotted supply register beneath the crossbeam above the showcase.
  post(308.671,49.328,.273,7.771,3.337,3.918,cream,cream,0,true)
  post(308.833,49.483,.039,7.434,3.463,3.726,0x4a4641)
  for(let i=0;i<6;i++)post(308.853,49.488,.023,7.439,3.467+i*.046,3.478+i*.046,0xbfbdb9)
  for(let i=0;i<26;i++)post(308.855,45.84+i*.286,.022,.013,3.457,3.749,metal)
  const bar=researchBar(s,panes)
  salon(s)
  writingDesk(s,306.375,41.491,2.893)
  const name='STARBUCKS COFFEE'
  walk.bar(3.843,8.217,3.225,3.586,iron,.123,.091)
  raised(walk,name,3.951,8.169,3.237,3.529,.216,.038,0xfff8ed,0x938a76,900)
  // The green medallion is mounted on the street-facing spandrel,
  // in front of the rising stair. Leave the top landing clear behind it.
  const head=edge(s,[315.167,34.134],[309.838,34.134])
  head.bar(.041,4.101,3.187,4.908,0xdad8ce,.133,.002,cream,true)
  head.bar(4.09,5.328,3.187,3.715,0xdad8ce,.132,.002,cream,true)
  head.panel(.06,5.306,3.191,3.212,metal,.145)
  medallion(head,2.985,3.842,.418,.158)
  plaza.bar(-.04,13.27,4.194,4.506,iron,.196,-.017)
  plaza.bar(7.972,13.217,4.449,4.757,iron,.155,.025)
  raised(plaza,name,8.041,13.178,4.469,4.741,.184,.052,0xfffcea,0x999697,900)
  medallion(plaza,6.728,4.487,.744,.247)
  // A folding chalkboard, a warming strip and a single parked scooter.
  const bistro=inset(s,313.726,36.513,.257,.278)
  for(const j of signs){
    for(const m of signs)beam(k,bistro.q(m*.306,j*.349,-.089),bistro.q(m*.306,0,1.163),.044,.052,iron)
  }
  bistro.post(0,-.07,.623,.141,.324,1.155,iron)
  bistro.sign([.261,-.154],[-.264,-.154],.836,1.094,'COFFEE','',{fg:'#fffbea'})
  for(let i=0;i<5;i++)bistro.post(-.015,-.149,.267+.054*(i%3),.03,.449+.064*i,.467+.064*i,cream)
  for(let j=0;j<3;j++){
    const x=305.625+.98*j,z=40.97
    post(x,z,.96,.052,1.022,1.941,0x372b28)
    poster(s,q(x+.423,z-.064,1.074),q(x-.423,z-.064,1.074),q(x-.423,z-.064,1.894),q(x+.423,z-.064,1.894),j+1)
  }
  parkedBikes(site(k),[309.186,36.142],[309.194,36.633],1,.226,12)
  k.passage('Research A · arcade through café to coffee terrace',
    q(312.21,30.881,.494),q(312.21,36.512,.322),q(312.21,42.457,.012),
    q(315.874,42.445,.01),q(315.899,47.639,.013),q(320.574,47.657,-.021))
  k.passage('Research A · coffee counter',q(316.552,47.671,.017),q(312.017,47.268,.013),bar.q(.529,1.482,.012))
  k.flush('Research A · coffee bar, wood walk & terrace')
  const street=entranceGlass(k,panes,'Research A · corner café glazing')
  street.material.userData.exteriorTint=.514
}
