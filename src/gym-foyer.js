// Tour 33 provides the exterior, 76 the reverse view. The reception,
// glazing, chair groups and open side corridor share a continuous floor.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {beam,column} from './spatial.js'
import {edge,concrete,frame,metal,milk} from './envelope.js'
import {pivot} from './teaching-halls.js'
import {shield} from './admin.js'
import {chair} from './hall-furniture.js'
import {cream,ink,wall,lights,analogClock,pot,ballRack} from './sports-fixtures.js'

const floor=.834
export function streetWindows(s,panes){
  const {post}=s
  post(-72.03,22.55,36.42,13.09,-2.11,floor-.011,concrete)
  for(const [a,b,n] of [
    [[-90.19,16.11],[-53.83,16.11],20],[[-90.19,16.09],[-90.19,29.01],7],
    [[-53.83,16.09],[-53.83,29.04],7]
  ]){
    wall(s,a,b,.301,-.073,1.049,milk)
    lights(s,panes,a,b,n,1.017,4.916,.085,ink,false)
    wall(s,a,b,.32,4.897,5.431,0x66676a)
  }
  for(let i=0;i<5;i++)post(-90.05+i*8.982,16.358,.548,.62,.39,5.39,cream)
}
function mainDoor(s,panes){
  const {k,post}=s
  const z=29.01,x=-97.472
  const door=site(k,[...s.p(x,z),s.angle],s.y(x,z))
  pivot(door,panes,true)
  for(const [a,b] of [[-101.825,x-2.021],[x+2.021,-91.09]]){
    const n=Math.round((b-a)/1.278)
    lights(s,panes,[a,z],[b,z],n,0,3.244,.087,ink)
    const h=(b-a)/n
    for(let j=1;j<=n;j++){
      const X=a+(j-.5)*h
      if(Math.abs(X-x)<3.89){
        post(X+.389,z-.108,.04,.053,.428,1.926,metal)
        for(const H of [.627,1.819])post(X+.389,z-.052,.04,.154,H,H+.04,metal)
      }
    }
  }
  lights(s,panes,[-101.812,z],[-91.01,z],7,3.287,7.168,.114,frame,false)
  post(-96.352,z,10.69,.228,3.183,3.348,ink)
  post(-96.327,z,10.796,.263,7.146,7.587,frame)
  const lintel=edge(s,[-91.041,z],[-101.91,z])
  lintel.bar(-.5,13.5,7.236,14.393,0x535860,.412,-.372)
  lintel.panel(.012,10.869,7.293,11.756,'screen',.081,0xd4d1c8)
  for(let i=0;i<=7;i++)lintel.bar(i*1.541,i*1.541+.086,3.27,11.867,metal,.251,-.017)
  lintel.bar(2.29,9.01,3.262,3.411,metal,.607,-.043)
  for(const u of [-101.891,-91.073])post(u,z,.469,.533,-1.21,12.189,concrete)
  const inner=edge(s,[-101.83,29.012],[-91.07,29.012])
  inner.sign(3.881,4.788,3.061,3.294,'安全出口','',{bg:'#175546',fg:'#f1f5d5'},.128)
  s.patch(x+.027,z+1.008,3.722,1.748,0x47474b,.026)
  // Shallow stand, disinfectant dispenser and a folding chair clear of the door.
  post(x-1.64,z+2.188,.786,.489,.694,.762,concrete,cream)
  for(const j of signs){
    const a=x-1.64+.307*j
    for(const m of signs)beam(k,s.q(a,z+2.188+m*.211,.025),s.q(a,z+2.188-m*.211,.696),.041,.044,ink)
  }
  chair(s,x-1.61,z+2.663,.154,0x424239)
  post(x-1.884,z+2.107,.087,.09,.768,.945,0xc4cccc)
  post(x-1.884,z+2.131,.041,.111,.922,.993,cream)
}
function lounge(s,panes){
  const {k,post}=s
  const x=-101.826
  lights(s,panes,[x,29.09],[x,70.51],29,.042,3.247,.087,ink,false)
  lights(s,panes,[x,29.09],[x,70.51],29,4.165,7.092,.087,frame,false)
  post(x,49.757,.294,41.43,3.214,4.173,0xe1ded6,milk,0,true)
  post(x,49.715,.22,41.429,7.027,7.691,cream)
  post(x,49.746,.242,41.376,-.074,.097,metal)
  post(x,49.73,.137,41.358,5.733,5.848,ink)
  for(let i=0;i<=5;i++){
    const z=29.21+i*8.199
    post(x+.138,z,.773,.851,-1.12,7.691,cream)
    post(x+.138,z,.803,.887,.01,.143,0xaba499)
    if(i<5)pot(s,x+.593,z+7.281,.974)
  }
  const f=edge(s,[x+.536,39.8],[x+.536,35.02])
  f.sign(1.994,2.764,1.904,2.224,'←　游泳馆','SWIMMING POOL',{fg:'#fff7e4',bg:'#673b63'},.02)
  for(let i=0;i<5;i++){
    const z=31.148+i*8.205
    for(const d of [0,3.154])redSeating(s,-100.12,z+d,.223+.377*i)
  }
  // Cantilever over the field-side walk. The tall exterior fins are
  // separate from the lower transparent bays, so the opposite stand reads.
  post(-103.36,49.56,3.104,41.623,6.482,6.826,concrete,cream,0,true)
  for(let i=0;i<80;i++)post(-104.292,29.162+.516*i,.719,.108,4.213,6.712,0x525960)
  post(-104.29,49.57,.731,41.422,4.164,4.246,frame)
  for(let i=0;i<=5;i++)post(-104.301,29.187+i*8.188,.656,.631,-1.597,6.531,concrete)
  k.passage('University Sports Hall · window gallery',s.q(-97.639,36.274),s.q(-98.266,39.421),
    s.q(-98.279,45.19),s.q(-98.037,63.764),s.q(-98.489,69.863))
}
function reception(s){
  const {post,k}=s
  // The projecting white return and the short rack are separated from
  // the back wall to leave a working aisle behind the counter.
  const f=edge(s,[-91.019,43.286],[-96.441,43.286])
  f.bar(0,5.438,-.074,7.281,cream,.244,-.237)
  f.bar(.011,5.393,0,.129,0xa6a198,.137,-.079)
  shield(f,3.516,3.133,.245,.04)
  f.sign(2.351,4.687,2.103,2.648,'体育馆服务中心','Sports Hall Service Center',{fg:'#383632',font:'800'},.078)
  const x=-94.676,z=40.886
  post(x,z,3.481,.876,.054,1.143,0xe8e7e3,cream)
  post(x,z,3.443,.752,.009,.135,metal)
  post(x,z,3.583,.937,1.138,1.221,cream)
  post(x-1.489,z+.755,.673,1.82,.011,1.137,0xe5e5de)
  post(x-1.489,z+.778,.737,1.886,1.129,1.209,cream)
  for(const d of [-1.013,.257,1.296]){
    post(x+d,z-.233,.306,.097,1.221,1.338,0x56416f)
    post(x+d,z-.284,.221,.01,1.251,1.291,0xdcd7cb)
  }
  for(const u of [-94.975,-93.25]){
    post(u,z+.262,.584,.044,1.041,1.278,frame)
    post(u,z+.212,.124,.201,1.115,1.242,metal)
  }
  chair(s,-93.923,41.972,-.035,ink)
  ballRack(s,-92.161,40.877,pi)
  pot(s,-91.68,39.281,.953)
  pot(s,-91.621,38.346,.841)
  const ret=edge(s,[-91.38,29.15],[-91.38,43.28])
  analogClock(ret,10.917,3.382,.269)
  // The opening to the other wing is visible from the centre of the foyer.
  for(const [a,b,y] of [[29.023,34.436,0],[34.436,37.922,3.224],[37.922,43.303,0]]){
    post(-91.24,(a+b)/2,.311,b-a,y,7.33,cream,cream,0,y>0)
    if(!y)post(-91.255,(a+b)/2,.339,b-a,.006,.129,0xaba7a5)
  }
  for(const v of [31.713,33.679])pot(s,-91.906,v,1.049)
  const info=edge(s,[-92.134,34.8],[-92.134,36.243])
  for(const u of [.267,.976]){
    info.l.post(u,0,.373,.374,.022,.062,metal)
    info.l.post(u,0,.044,.044,.02,1.258,metal)
    info.l.post(u,0,.471,.073,1.157,1.462,metal)
    info.sign(u-.216,u+.218,1.185,1.439,u<.5?'健身房':'抱石馆','',{bg:'#60366d',fg:'#fffafa'},.06)
  }
  k.flush('Sports Hall · service centre, equipment desk and lounge')
}


function ceiling(s){
  const {post}=s
  const y=6.891
  // A dark backing between aluminium ceiling strips and square downlights.
  for(const [x,z,w,d] of [[-96.568,36.104,10.77,14.402],[-99.092,56.722,5.614,27.336]]){
    post(x,z,w,d,y,y+.341,0x737474,concrete,0,true)
    for(let i=0;i<Math.floor(d/.222);i++){
      const v=z-d/2+.096+i*.222
      post(x,v,w,i%4===2?.234:.159,y-.075,y+.012,0xd2d1c8,metal,0,true)
    }
    const n=Math.round(d/3.451)
    for(let i=0;i<n;i++)for(let j=-1;j<=1;j++){
      const u=x+j*w*.341,v=z+((i+.5)/n-.5)*d
      post(u,v,.351,.368,y-.152,y-.011,cream,cream,0,true)
      s.diffuser(u,v,y-.155,.233,.243,5.816,6.894,1.23)
    }
  }
}
export function foyer(g,panes){
  const {k}=g
  k.art.area('Sports Hall · interior')
  const s=site(k,lowerGrid,g.y(0,0)+floor)
  s.post(-77.785,49.72,48.254,41.672,-2.286,-.011,concrete)
  s.patch(-96.566,36.125,10.76,14.203,'terrazzo',.007,0xe5e3de)
  s.patch(-99.18,56.794,5.42,27.269,'terrazzo',.012,0xe5e3de)
  for(const [x,z,w,d] of [[-96.503,36.137,10.885,14.54],[-99.165,56.813,5.531,27.217]]){
    s.post(x,z,w,d,7.423,14.213,0x9e9d9d)
  }
  mainDoor(s,panes)
  ceiling(s)
  lounge(s,panes)
  reception(s)
  k.passage('Sports Hall · approach stairs and lobby',g.q(-97.472,10.676,.248),g.q(-97.472,22.671,.264),
    g.q(-97.472,24.98,.825),s.q(-97.472,27.008),s.q(-97.472,30.861),s.q(-97.487,36.301))
  return s
}

// A continuous red armrest curves into the back of each moulded seat.
function redSeating(s,x,z,offset){
  const {k}=s
  s.base(arc(x,z,.521,.521,0,pi*2,16),.721,.76,0xb89c7e,0xfff9f0,true)
  column(s,x,z,.054,.017,.723,metal,8)
  s.base(arc(x,z,.283,.283,0,pi*2,11),.017,.053,metal)
  if(Math.sin(z+.4)<-.44){
    const X=x+.116
    column(s,X,z,.047,.758,1.013,ink,8,.042)
    s.base(arc(X,z,.044,.044,0,pi*2,8),1.003,1.045,0x4c4c51)
    s.post(x-.216,z+.033,.173,.227,.761,.773,0xdebdbd,milk,.244)
  }
  for(let i=0;i<3;i++){
    const a=i*pi*2/3+.644+offset
    const [X,Z]=k.point(x,z,0,.838,a)
    const r=site(k,[...s.p(X,Z),s.angle+a+.202*Math.sin(z+i)],s.y(x,z))
    const p=(t,h,d)=>r.q(d*Math.sin(t),d*Math.cos(t),h)
    for(const j of signs)for(const m of signs){
      beam(k,r.q(.188*j,.186*m,.019),r.q(.13*j,.119*m,.453),.032,.037,0xb48558,.047,.046)
    }
    r.base(arc(0,0,.263,.25,0,pi*2,12),.433,.482,0xab2a3b,0xce2b47,true)
    for(let v=-5;v<5;v++){
      const l=v*.402,b=l+.402,side=Math.abs(v+.5)>2.45
      const h=t=>.862-.146*Math.min(1,Math.abs(t)*.502)
      const y=t=>side?h(t)-.049:.464
      k.quad(p(l,y(l),.261),p(l,h(l),.298),p(b,h(b),.298),p(b,y(b),.261),0xc62540)
      k.quad(p(l,h(l),.298),p(b,h(b),.298),p(b,h(b),.261),p(l,h(l),.261),0xd9384c)
      if(Math.abs(v+.5)===4.5)k.quad(p(l,.451,.258),p(l,h(l),.295),p(b,h(b),.295),p(b,.451,.258),0xaa223b)
    }
    if(i===2&&z<35){
      r.post(.014,.272,.326,.096,.358,.836,0x27293b)
      r.post(.088,.24,.132,.116,.531,.867,0x45495b)
    }
  }
}
