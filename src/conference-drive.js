// Rear of Conference II, from the four adjoining views of 70040612.
// The two limbs of the fork climb separately. Their join behind the trees
// and the return around the service court are inferred from the hill road.
import {site,lowerGrid,between,arc,smooth,pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {flowers} from './horticulture.js'
const white=0xf6f4eb,kerb=0xc8c5c2,iron=0x282835,black=0x24202a,brick=0x594b46
const yellow=0xffcb5a,red=0xc6292c,graphite=0x39373a

// A cap and projecting three-sided socket distinguish the fence posts
// from the much slimmer, square-ended pickets between them.
function fence(g){
  const {post}=g,anchors=[[653.81,-147.51],[655.873,-153.195],[657.734,-157.608],[660.23,-160.436],[666.17,-164.31],[670.837,-165.845],
    [673.399,-165.99],[692.366,-165.926],[702.31,-167.674],[716.568,-169.637]]
  for(let i=1;i<anchors.length;i++){
    const a=anchors[i-1],b=anchors[i],d=g.k.dist(a,b),n=Math.round(d/3.05),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
    const w=d/n,step=w/15
    g.kerb(a,b,.277,.025,.298,brick,0x686360)
    for(let j=0;j<n;j++){
      const pos=t=>between(a,b,(j+t)/n)
      const u=pos(0),v=pos(1)
      post(...u,.269,.28,-.17,2.94,brick,0x806558,yaw)
      post(...u,.286,.296,2.925,2.972,0x65564e,0x735e52,yaw)
      for(const h of [.358,2.465,2.927])g.kerb(u,v,.058,h,h+.047,black)
      for(let m=1;m<15;m++){
        const p=pos(m/15)
        post(...p,.046,.048,.296,2.94,iron,iron,yaw)
        if(m%3===1){
          const q=pos((m+1)/15)
          g.panel(p,q,2.684,2.721,iron)
          post(...pos((m+.5)/15),.038,.042,2.47,2.704,iron,iron,yaw)
        }
      }
    }
  }
}

function control(g){
  const {k}=g,s=site(k,[...g.p(670.798,-164.881),g.angle-.09],g.y(670.798,-164.881))
  const {post,patch}=s,bronze=0xad7852
  post(.297,0,1.702,.419,.126,.393,0x574631,kerb)
  for(let i=0;i<7;i++)post(-.421+i*.239,0,.234,.423,.188,.401,i%2?graphite:yellow)
  post(.757,0,.298,.29,.367,1.862,0x94634c,bronze)
  post(.757,.003,.302,.296,1.562,1.888,bronze,0xc09a7c)
  for(const j of signs){
    post(.757,.148*j,.248,.01,1.607,1.838,black)
    post(.773,.149*j,.22,.01,1.342,1.459,iron)
    post(.708,.152*j,.034,.022,1.718,1.747,0x93cc8c)
    post(.757,.151*j,.194,.012,.522,.698,0x594437)
    post(-.018,j*.204,.226,.012,.485,1.31,graphite)
  }
  post(0,0,.361,.406,.368,1.431,bronze,0xd39e6e)
  post(0,.228,.137,.13,1.06,1.338,graphite)
  const length=4.848
  if(k.ride){
    post(0,.288,.094,.115,1.202,1.202+length,white)
    for(let i=0;i<6;i++)post(0,.288,.108,.119,1.491+.91*i,1.868+.91*i,red)
  }else{
    post(0,.283+length/2,.094,length,1.18,1.299,white)
    for(let i=0;i<6;i++)post(0,.741+.917*i,.099,.356,1.198,1.287,red)
  }
  patch(.757,0,.268,.281,black,1.891)
}

function island(g){
  const {k}=g,x=669.981,z=-155.974,a=-.761,r=1.642
  const s=site(k,[...g.p(x,z),g.angle+a],g.y(x,z))
  const outline=R=>[...arc(1.587,0,R,R,-pi*.5,pi*.5,16),...arc(-1.587,0,R,R,pi*.5,1.5*pi,16)]
  s.base(outline(r),-.36,.787,0x524c4d)
  s.base(outline(r+.018),.783,.848,kerb,0xe5dad4)
  s.fill(outline(r-.11),'hedge',.856,0xd0de75)
  for(let j=0;j<4;j++)flowers(s,-1.65+j*1.112,0,1.35,1.842,.886,17,[0x9aba45,0x709537,0x9aac34])
  const p=outline(r+.281).map(q=>k.point(x,z,...q,a))
  const inner=outline(.501).map(q=>k.point(x,z,...q,a))
  const outer=outline(3.694).map(q=>k.point(x,z,...q,a))
  for(let i=0;i<p.length;i++){
    const j=(i+1)%p.length
    g.fill([outer[i],outer[j],inner[j],inner[i]],'asphalt',.217)
  }
  g.path(p,.138,white,.247,true)
  s.tree(.27,0,3.151,.521,6,.859)
  for(let i=0;i<3;i++){
    const t=.989+i*pi*2/3
    beam(k,s.q(.27+.969*Math.cos(t),.969*Math.sin(t),.87),s.q(.27+.12*Math.cos(t),.12*Math.sin(t),3.193),.054,.069,0x715745)
  }
  column(s,.27,0,.167,3.074,3.283,graphite,10)
}

function fittings(g){
  const {k,post}=g
  // Two white poles, an equipment box, a small hydrant and a ribbed lid.
  for(const [x,z] of [[688.933,-159.657],[705.983,-160.447]]){
    column(g,x,z,.083,.267,4.713,white,10,.052)
    beam(k,g.q(x,z,4.554),g.q(x,z-1.724,4.986),.064,.079,white)
    post(x,z-1.762,.215,.689,4.924,5.053,white)
    post(x,z-1.829,.188,.477,4.909,4.935,0xfff2c7)
    post(x+.023,z-.097,.306,.26,2.278,2.867,kerb,white)
    post(x-.024,z-.24,.202,.081,2.27,2.864,0xfff5dc)
  }
  const a=site(k,lowerGrid,g.y(683.017,-156.623))
  const x=683.017,z=-156.623
  column(a,x,z,.186,.245,.378,iron)
  column(a,x,z,.131,.341,.924,red)
  column(a,x,z,.152,.912,1.025,0x9a191b,10,.095)
  column(a,x,z,.059,1.023,1.074,0x595556)
  post(x,z,.441,.104,.627,.748,red)
  for(const n of signs)post(x+n*.216,z,.063,.139,.616,.762,0x673034)
  const u=679.711,v=-160.073
  g.fill(arc(u,v,.391,.391,0,2*pi,28),iron,.242)
  g.fill(arc(u,v,.354,.354,0,2*pi,28),0x635b5c,.248)
  for(let i=-6;i<=6;i++){
    const w=Math.sqrt(.112-(i*.049)**2)
    g.patch(u+i*.049,v,.018,2*w,graphite,.253)
  }
}

function serviceYard(g){
  const {post}=g
  // A return bounded by a low pale wall. Leave the open drive between
  // the uphill lane and Conference II; the old DEM rose into this area.
  const edge=[[665.18,-148.657],[666.301,-146.643],[666.981,-142.731],
    [667.59,-135.97],[669.145,-127.217],[669.757,-122.52]]
  for(let i=1;i<edge.length;i++){
    const a=edge[i-1],b=edge[i]
    const A=.413+i*.17,B=A+.17
    const q=g.q
    g.k.quad(q(...a,-.14),q(...b,-.14),q(...b,B),q(...a,A),0xd7d1c6)
    beam(g.k,q(...a,A),q(...b,B),.287,.147,white)
  }
  for(let i=0;i<5;i++){
    const x=668.771,z=-133.209+i*.525
    post(x,z,.375,.414,.202,.992,i%2?0x802426:0xb62d2d)
    post(x,z,.432,.452,.989,1.044,0x763931)
  }
  for(let i=0;i<23;i++){
    const z=-152.58+i*1.41
    g.post(681.366,z,.982,1.419,-.05,.317,0x56573b)
    g.patch(681.366,z,.974,1.416,'hedge',.33,0xdcf265)
    flowers(g,681.346,z,.973,1.357,.329,6,[0x6b8b26,0x94a934,0x809540])
  }
  g.path([[681.43,-153.76],[680.797,-153.412],[680.638,-152.832],[680.638,-120.52]],.143,white,.24)
  // Along the fence there is sky between the crowns, and a strip of
  // water seen over the lower grass, especially between posts 2 and 3.
  for(const [x,z,r] of [[664,-134,2.187],[662,-128,2.109],[664.2,-119,2.37],
    [673.549,-169.147,2.921],[680.228,-169.431,3.184],[686.283,-171.73,2.744],
    [695.167,-173.58,3.104],[664.569,-169.024,2.624],[659.377,-164.526,3.28],
    [676.598,-167.863,2.611],[678.967,-171.189,3.754],[682.125,-173.314,3.615],
    [672.147,-170.754,3.69],[656.243,-166.894,2.926]])g.tree(x,z,r,.713,6)
  for(const [x,z,r] of [[675.087,-173.521,3.75],[679.327,-177.283,3.039],
    [672.189,-177.511,3.291],[666.714,-172.463,3.928],[662.341,-166.993,2.78],
    [682.166,-185.342,3.11],[686.213,-180.871,3.433],[691.12,-183.132,3.036],
    [656.343,-165.961,2.784],[676.173,-170.794,1.414],[674.62,-171.161,1.912],
    [682.97,-174.441,1.517],[679.223,-171.736,1.458]])g.tree(x,z,r,.363,5)
}

export function rearFork(g,join){
  const {k}=g
  k.art.area('Conference II · rear drive')
  // Keep the asphalt out of the planter. The road field is also used to
  // trim the canopy layer, so a single rectangle would remove the tree.
  const outer=smooth([join,[704.139,-164.62],[692.55,-162.69],[683.74,-161.913],
    [676.183,-161.813],[669.17,-160.79],[664.06,-157.71],[661.167,-150.798],
    [658.73,-143.482],[656.697,-127.61],[650.39,-113.39]],3,false)
  g.path(outer,7.017,'asphalt',.199)
  g.fill([[657.725,-157.713],[660.194,-160.487],[666.054,-164.724],[671.281,-165.827],
    [679.999,-165.921],[692.42,-165.822],[702.5,-167.384],[710.233,-165.02],[676.06,-161.837],
    [667.431,-158.119],[661.14,-154.034]],'asphalt',.206)
  g.fill([[654.216,-147.356],[655.845,-152.988],[657.846,-157.712],[660.29,-160.51],
    [663.682,-158.561],[663.144,-148.67],[659.45,-143.672]],'asphalt',.211)
  g.fill([[673.625,-162.946],[684.132,-161.512],[682.04,-152.943],
    [681.459,-118.79],[669.37,-117.574],[667.399,-136.63],[666.721,-143.262],[665.271,-149.182],[673.712,-154.273]],'asphalt',.204)
  g.path(smooth([[676.05,-159.4],[675.073,-152.364],[671.41,-149.271],
    [668.915,-148.031]],3,false),6.181,'asphalt',.208)
  g.fill([[666.001,-156.819],[672.538,-150.164],[665.35,-147.58],[662.769,-145.638],[660.872,-150.711],[662.15,-155.093]],'asphalt',.212)
  const edge=[[682.06,-153.622],[682,-156.043],[682.68,-157.178],[688.21,-159.341],
    [694.281,-159.974],[705,-161.647],[711.85,-162.229]]
  const bed=[...edge,[714.114,-154.973],[700.62,-155.684],[692.5,-155.91],[685.988,-154.25],[683.49,-153.649]]
  g.fill(bed,'granite',.313)
  for(let j=1;j<edge.length;j++)g.kerb(edge[j-1],edge[j],.174,.118,.335,kerb,0xdfdad1)
  g.path([[681.57,-153.791],[681.807,-156.163],[682.481,-157.29],
    [688.086,-159.557],[694.29,-160.244],[705.176,-161.944]],.107,white,.231)
  g.path([[654.335,-147.326],[656.229,-153.051],[658.192,-157.367],[660.583,-160.151],[666.458,-163.885],
    [671.345,-165.379],[680.163,-165.461],[690.356,-165.357],[704.41,-167.3]],.134,white,.235)
  for(let i=0;i<13;i++){
    const x=681.348+i*2.746,z=-161.867-.045*(x-681)-.093*Math.max(x-691,0)
    g.patch(x,z,1.106,.156,yellow,.245,0xffffff,x<691?-.047:-.137)
  }
  for(let i=0;i<3;i++)g.stripe([684.316+i*.655,-162.402],[684.309+i*.655,-165.009],.152,white,.24)
  g.fill([[683.327,-163.683],[684.043,-164.072],[684.019,-163.82],[684.919,-163.855],
    [684.95,-163.608],[684.03,-163.574],[684.075,-163.304]],white,.244)
  fence(g)
  control(g)
  island(g)
  serviceYard(g)
  fittings(g)
  k.passage('Conference II · rear fork to the ramp',...[[676.136,-161.73,.204],
    [680.564,-158.111,.204],[681.715,-156.242,.205],[682.622,-155.016,.297]].map(a=>g.q(...a)))
  k.passage('Conference II · behind the corner',...[[676.136,-161.73,.204],[675.9,-156,.204],
    [675.243,-145.891,.204],[675.317,-133.576,.204],[675.821,-119.846,.204]].map(a=>g.q(...a)))
  k.passage('Conference II · tree island',g.q(676.136,-161.73,.204),g.q(674.652,-158.52,.205),g.q(673.465,-155.36,.206))
  k.passage('Conference II · bronze reader',g.q(676.136,-161.73,.204),g.q(673.411,-163.611,.21))
  k.passage('Conference II · fence by the centre line',g.q(676.136,-161.73,.204),g.q(684.873,-162.212,.212),
    g.q(684.736,-164.047,.208))
  k.flush('Conference II · rear fork and hillside boundary')
  k.art.area('Lower · drives')
}
