// The park above the back road at Ling College. The map records the
// outer lawn as a pavilion. Aerial 181 shows a much smaller green roof
// at the far end of the oval. 195 gives the sight line from the walk.
import {site,pi,arc,between} from './site.js'
import {beam,column} from './spatial.js'
import {edge} from './envelope.js'
import {groundcover,flax,gardenRock} from './border.js'

const tile=0x455e52,wood=0x793f2f,deep=0x552f2b
const bank=[-634.73,17.423,-.419]
function pavilion(k){
  const s=site(k,bank,87.188),{q}=s,light=0xb39a76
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
    if([2,3,6].includes(i))continue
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

export function gardenWalk(k,m,road){
  const g=site(k,[0,0,0]),walk=road(1204078524),loop=road(1204078525)
  const near=m.p(-101.277,74.811)
  const P=[near,[-606.46,-26.533],[-607.863,-22.684],...walk.slice(1,7)]
  const rest=walk.slice(6)
  g.path(rest,2.582,'granite',.142)
  g.path(rest,2.383,'ash',.158)
  g.path(loop,2.319,'sand',.149)
  g.path(P,3.754,'granite',.192)
  g.path(P,3.353,'asphalt',.206,false,0xf8f3f1)
  for(let i=1;i<P.length;i++){
    const a=P[i-1],b=P[i],length=k.dist(a,b),n=Math.ceil(length/.753)
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
    for(const side of [-1,1])g.stripe(k.point(...a,0,side*1.581,angle),
      k.point(...b,0,side*1.581,angle),.089,0xdad6c9,.236)
    for(let j=0;j<n;j++){
      const [u,v]=between(a,b,(j+.5)/n)
      g.patch(...k.point(u,v,0,2.127,angle),length/n*.923,.948,'granite',.228,0xfdf8f1,angle)
    }
  }
  const mouth=[[-101.679,71.886],[-99.894,77.036],[-106.539,78.076],[-107.216,75.04]]
  m.fill(mouth,'granite',.239)
  for(let j=0;j<9;j++)m.stripe(between(mouth[0],mouth[3],(j+.23)/9),
    between(mouth[1],mouth[2],(j+.14)/9),.171,0xefeee5,.272)
  const foot=[[-620.208,-4.9],[-623.866,1.108],[-627.848,6.164],[-631.61,10.414],[-634.83,13.937]]
  g.path(foot,1.962,'ash',.172)
  g.path([[-636.621,19.511],[-637.64,21.387],[-638.706,22.406]],2.197,'ash',.183)
  // A low boxed bollard with a recessed lamp at the edge of the stepping stones.
  for(const [x,z] of [[-610.616,-24.483],[-614.124,-14.934],[-621.827,-8.291],
    [-630.952,-7.043],[-642.464,10.13],[-630.13,23.954],[-607.814,25.202]]){
    g.post(x,z,.297,.273,-.181,1.17,0x7e6745)
    for(let j=0;j<4;j++)g.post(x,z,.309,.279,.743+j*.074,.783+j*.074,0xf7e8ba)
    g.post(x,z,.357,.34,1.159,1.221,0x725539)
  }
  for(const [x,z,r,t] of [[-613.711,-27.019,3.558,2],[-617.096,-22.416,4.37,2],
    [-621.634,-21.474,3.917,5],[-625.881,-16.447,4.734,2],[-631.139,-20.145,4.517,2],
    [-631.331,-27.196,4.946,2],[-620.844,-29.664,3.941,3],[-604.259,-20.305,2.787,2],
    [-598.743,-19.107,3.648,2],[-597.48,-9.317,3.214,2],[-610.097,-6.783,3.176,3],
    [-613.313,-3.183,3.173,5],[-636.484,1.307,3.265,5],[-626.08,15.115,3.262,3],
    [-618.614,14.681,3.948,2],[-639.242,6.229,4.239,5],[-622.163,20.14,3.112,5],
    [-622.182,-43.14,4.88,2],[-624.906,-39.116,4.621,2],[-621.187,-38.315,4.23,3],
    [-623.306,-47.432,5.019,2],[-634.602,-53.554,4.86,5],[-635.782,-64.812,3.942,3]]){
    g.tree(x,z,r,.433+.23*Math.cos(z),t)
  }
  for(const [x,z] of [[-604.46,-18.963],[-615.174,-2.368],[-623.715,14.23],[-638.381,-.212]]){
    gardenRock(g,x,z,.767)
    groundcover(g,x,z,3.96,2.321,.859,13)
    flax(g,x+.468,z-.55,0,.778)
  }
  k.passage('Ling · up through the meadow',m.q(-98.774,74.621,.241),g.q(...near,.261),
    ...P.slice(1).map(p=>g.q(...p,.216)))
  k.passage('Ling park · hill pavilion',...foot.map(p=>g.q(...p,.185)),g.q(-634.63,14.374,.289),
    g.q(-634.716,16.48,.453),g.q(-634.711,18.02,.445))
  k.flush('Ling hill · meadow, stepping stones and winding paths')
  pavilion(k)
}
