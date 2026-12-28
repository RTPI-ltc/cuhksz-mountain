// The park above the back road at Ling College. The map records the
// outer lawn as a pavilion. Aerial 181 shows a much smaller green roof
// at the far end of the oval. 195 gives the sight line from the walk.
import {site,pi,arc,between,smooth} from './site.js'
import {beam,column} from './spatial.js'
import {edge} from './envelope.js'
import {groundcover,flax,gardenRock} from './border.js'

const tile=0x455e52,wood=0x793f2f,deep=0x552f2b
const bank=[-634.154,23.157,-.419]
function pavilion(k){
  const s=site(k,bank,85.714),{q}=s,light=0xb39a76
  const point=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r]
  const p=(i,r,h)=>q(...point(pi/4*i,r),h)
  const ring=(r,b,y,c,top=c)=>s.base(arc(0,0,r,r,0,pi*2,8),b,y,c,top,true)
  ring(3.861,-1.36,.126,0x998b78,0xb1afa5)
  ring(3.65,.124,.271,0xbdb7a8)
  ring(3.374,.269,.409,0xc8c3b5)
  s.fill(arc(0,0,3.338,3.338,0,pi*2,8),'terrazzo',.417)
  for(let i=0;i<8;i++){
    const a=point(pi/4*i,2.577),b=point(pi/4*(i+1),2.577)
    const e=edge(s,a,b),n=e.w
    column(s,...a,.282,.401,.557,light)
    column(s,...a,.225,.552,.718,0xa69887)
    column(s,...a,.146,.702,3.811,wood,10,.132)
    for(const h of [3.067,3.381,3.594])column(s,...a,.21,h,h+.171,deep,8,.278)
    e.bar(.021,n-.021,3.067,3.189,wood,.132,-.071)
    e.bar(.017,n-.017,3.588,3.877,wood,.179,-.095)
    for(let j=0;j<6;j++){
      const u=.178+(e.w-.329)*j/5
      e.bar(u-.029,u+.029,3.161,3.61,wood,.076,-.032)
      if(j<5)e.bar(u,u+.327,3.35,3.407,wood,.077,-.035)
    }
    beam(k,p(i,.092,4.281),p(i,3.861,3.961),.186,.211,wood)
    beam(k,p(i,2.519,3.137),p(i,3.414,3.887),.121,.126,wood)
    if([2,5,6].includes(i))continue
    const t=e.l
    t.post(n/2,0,n-.19,.397,.839,.965,wood,0x976042,0,true)
    for(const x of [.341,n-.341])t.post(x,0,.102,.178,.406,.842,deep)
    t.post(n/2,-.209,n-.194,.143,1.227,1.355,wood)
    for(let m=0;m<10;m++)t.post(.2+(n-.4)*m/9,-.205,.047,.046,.928,1.244,wood)
  }
  ring(2.814,3.825,4.153,wood)
  const bands=[[4.094,4.136],[3.53,4.076],[2.332,4.278],[1.332,4.719],[.542,5.412],[.251,5.911]]
  for(let i=0;i<8;i++){
    // Use a separate folded rafter line at each hip and a curved fan
    // of roll tiles. Both the timber soffit and upturned eaves are visible.
    const node=(j,m,h=0)=>{
      const [r,y]=bands[m]
      return between(p(i,r,y),p(i+1,r,y),j/12).map((t,l)=>l===1?
        t+h+.421*Math.pow(Math.abs(j-6)/6,4)*(r/4.1)**3:t)
    }
    for(let j=0;j<12;j++){
      for(let m=1;m<bands.length;m++){
        const a=node(j,m-1),b=node(j+1,m-1),c=node(j+1,m),d=node(j,m)
        k.quad(a,b,c,d,j%2===0?0x3f574d:tile)
        if(m<4)k.quad(node(j,m-1,-.163),node(j+1,m-1,-.163),node(j+1,m,-.163),node(j,m,-.163),0x543731)
        beam(k,a,d,j?.061:.155,j?.069:.166,j?0x647863:0x33443b,j?.04:.156,j?.055:.157)
      }
      beam(k,node(j,0,-.091),node(j+1,0,-.091),.148,.216,0x344d48)
    }
  }
  for(const [r,R,h,H,c] of [[.28,.225,5.688,6.07,tile],[.229,.366,6.055,6.144,deep],
    [.313,.272,6.104,6.376,tile],[.27,.119,6.37,6.536,tile],[.145,.033,6.531,6.763,tile]]){
    column(s,0,0,r,h,H,c,12,R)
  }
  k.flush('Ling hill · tiled pavilion, timber screen and seating')
}

// Tiled centre, intermittent transverse bands and a narrower string of
// individual stepping stones on the uphill right (195, back face).
function slabTrail(s,P){
  const {k}=s
  s.path(P,3.802,'granite',.193,false,0xc6bfb6)
  s.path(P,3.314,'ash',.209,false,0xe2dbd5)
  s.path(P,3.046,'paving',.222,false,0xd2cac2)
  const L=Array.from({length:P.length},()=>0)
  for(let i=1;i<P.length;i++)L[i]=L[i-1]+k.dist(P[i-1],P[i])
  let i=1
  const r=L.at(-1),n=Math.ceil(r/.788)
  for(let j=0;j<n;j++){
    const x=(j+.5)*r/n
    while(x>L[i])i++
    const a=P[i-1],b=P[i],u=between(a,b,(x-L[i-1])/(L[i]-L[i-1]))
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    const p=d=>k.point(...u,0,d,angle)
    s.patch(...p(2.388),r/n*.876,1.019,'granite',.214,0xf9f6f2,angle)
    s.patch(...p(1.787),r/n+.008,.056,0x9a948e,.232,0xffffff,angle)
    s.patch(...p(-1.811),r/n+.008,.055,0x9a948e,.232,0xffffff,angle)
    if(j%6===3)s.stripe(p(-1.534),p(1.534),.057,0x98928c,.226)
    if(j%10===6)s.patch(...p(.639),.448,.39,'louver',.238,0x767572,angle)
  }
}

function gardenLamp(s,x,z,a=0){
  const b=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const wood=0x715139
  b.post(0,0,.308,.297,-.165,.142,0x7b7267)
  b.post(0,0,.207,.202,.126,1.079,0xeedbb7)
  for(const i of [-1,1])for(const j of [-1,1])b.post(i*.119,j*.116,.059,.055,.128,1.164,wood)
  for(let i=1;i<6;i++)b.post(0,0,.267,.265,i*.16+.123,i*.16+.167,wood)
  b.post(0,0,.323,.321,1.058,1.189,wood)
  b.post(0,0,.349,.346,1.186,1.211,deep)
}

export function gardenWalk(k,m,road){
  const P=smooth([[-110.949,74.132],[-112.125,75.146],
    [-117.35,79.81],
    [-122.809,84.083],
    [-125.029,85.454],
    [-128.11,86.63],
    [-131.587,86.694],
    [-138.41,85.315],
    [-144.59,85.623],
    [-149.38,87.532],
    [-152.99,92.082],
    [-154.5,97.7],
    [-155.16,104.151]],3,false)
  slabTrail(m,P)
  const rest=road(1204078524).slice(15).map(m.uv)
  m.path([P.at(-1),...rest],2.582,'granite',.141)
  m.path([P.at(-1),...rest],2.383,'ash',.158)
  const loop=road(1204078525).map(m.uv)
  loop.splice(0,3,[-155.16,104.151],[-155.953,107.596],[-155.423,111.562],[-152.689,114.087])
  loop.push([-128.192,86.64])
  m.path(loop,2.079,'sand',.149)
  const mouth=[[-108.707,68.191],[-107.313,73.983],[-110.25,76.277],[-111.846,71.884]]
  m.fill(mouth,'granite',.238,0xece7de)
  for(let j=0;j<11;j++){
    const a=between(mouth[0],mouth[3],(j+.32)/11),b=between(mouth[1],mouth[2],(j+.17)/11)
    m.stripe(a,b,.152,j%2?0xeee9e4:0xd8cfc2,.271)
  }
  const foot=smooth([[-154.481,97.562],[-152.526,102.05],[-152.527,104.988],[-152.01,106.359]],3,false)
  m.path(foot,1.991,'ash',.173)
  m.path([[-151.202,112.061],[-151.591,114.199],[-151.39,115.48]],2.167,'ash',.182)
  for(const [x,z] of [[-115.542,72.478],[-120.93,79.175],[-120.942,87.552],[-126.511,91.114],
      [-136.211,88.386],[-141.023,82.011],[-149.521,91.715],[-146.386,106.325],[-154.924,110.417],
      [-127.36,114.284],[-132.186,117.451],[-151.28,95.898]])gardenLamp(m,x,z,.371)
  for(const [x,z,r,t] of [[-116.992,69.971,3.676,2],[-121.26,68.65,4.608,3],[-127.66,71.573,4.028,3],
    [-125.528,76.466,2.008,5],[-131.665,67.478,3.908,2],[-134.161,76.64,3.213,2],
    [-124.834,94.677,4.483,3],[-118.284,88.412,3.477,5],[-112.42,81.756,3.412,2],
    [-108.689,85.291,4.416,3],[-106.971,92.324,4.1,2],[-104.422,102.543,3.918,2],
    [-114.61,97.856,3.089,3],[-121.736,106.173,4.68,2],[-130.81,100.142,4.117,2],
    [-136.005,90.412,2.168,3],[-139.533,109.231,4.006,5],[-143.794,95.582,2.682,5],
    [-157.262,91.042,3.866,2],[-135.981,116.446,3.991,2],[-133.54,105.083,4.165,2],
    [-153.814,118.746,4.264,3],[-160.172,104.437,3.251,5],[-152.064,81.564,4.015,2],
    [-114.426,63.84,3.872,3],[-115.719,56.44,4.484,3],[-118.628,48.259,3.804,2],
    [-120.146,38.349,4.287,5],[-125.736,58.818,5.164,2],[-128.515,43.183,3.911,2]]){
    m.tree(x,z,r,.407+.23*Math.cos(z),t)
  }
  for(const [x,z] of [[-115.338,87.224],[-120.206,67.492],[-138.401,108.631],[-144.91,97.12],[-146.726,112.156]]){
    gardenRock(m,x,z,.748)
    groundcover(m,x,z,3.361,2.441,.837,12)
    flax(m,x+.468,z-.55,0,.778)
  }
  k.passage('Ling · up through the meadow',m.q(-105.763,70.28,.225),m.q(-108.394,71.135,.263),
    ...P.map(p=>m.q(...p,.228)))
  k.passage('Ling park · hill pavilion',...foot.slice(0,-3).map(p=>m.q(...p,.186)),
    m.q(-152.342,105.431,.195),m.q(-152.132,105.948,.316),m.q(-151.684,107.137,.448),m.q(-150.89,109.32,.448))
  k.flush('Ling hill · meadow, stepping stones and winding paths')
  pavilion(k)
}
