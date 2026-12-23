// The Music School's two curved buildings. The finished stone at the
// public doors is the same elevation as the north gate and the arcade.
import {site,pi,signs,between,arc,smooth} from './site.js'
import {edge,metal,frame,milk,concrete,roofPlant} from './envelope.js'
import {origin} from './streetscape.js'

export const musicLevel=56.36
const shade=0x3a3333,ivory=0xe2d8c9,pearl=0xe9dfcf,bronze=0x71513e
const hallPlan=[[-249.4,503.8],[-255,507.5],[-261.3,519.2],[-273.1,539.4],[-275.6,547.66],
  [-273.31,555.46],[-264.67,571.15],[-257.69,578.31],[-247.55,583.23],[-238.32,588.73],
  [-239.19,598.13],[-241.8,606.43],[-242.5,611.8],[-236.34,624.38],[-226.47,641.72],
  [-222.91,646.33],[-216.5,647.36],[-194.48,636.66],[-181.62,628.96],[-172.85,619.58],
  [-168.64,607.45],[-168.3,595.18],[-172.98,581.63],[-179.82,564.52],[-188.36,543.53],
  [-196.66,523.9],[-204.32,513.39],[-217.2,505.64],[-231.8,502.73]]
const libraryPlan=[[-181.87,509.4],[-183.53,513.7],[-177.18,521.45],[-159.4,541.88],
  [-149.5,553.12],[-142.2,558.08],[-133.7,558.54],[-126.2,555.2],[-121.5,548.15],
  [-116.5,531.74],[-115.43,525.44],[-117.92,522.17],[-141.6,512.56],[-158.83,505.3],
  [-167.22,503.89],[-173.7,505.05]]

// One continuous strip. The per-knot direction comes from both neighbouring
// edges, so the convex and concave turns share their end points with no gaps.
function contour(s,P){
  const {k}=s
  const knots=k.ring(P),n=knots.length
  let progress=0
  const list=knots.map(([x,z],i)=>{
    const a=knots[(i+n-1)%n],b=knots[(i+1)%n]
    const len=k.dist(knots[i],b),before=k.dist(a,knots[i])
    const dx=(x-a[0])/before+(b[0]-x)/len,dz=(z-a[1])/before+(b[1]-z)/len
    const m=Math.max(.56,Math.hypot(dx,dz))
    const p=r=>[x-r*dz/m,z+r*dx/m]
    const q=(r,y)=>s.q(...p(r),y)
    const u=progress
    progress+=len
    return {x,z,len,u,p,q}
  })
  return {list,length:progress}
}
function ribbon(s,c,lo,hi,r,R,color,tint=0xffffff){
  const {list}=c
  for(let i=0;i<list.length;i++){
    const a=list[i],b=list[(i+1)%list.length]
    const pts=[a.q(r,lo),b.q(r,lo),b.q(R,hi),a.q(R,hi)]
    if(typeof color==='string'){
      const [w,d]=s.k.art.surfaces[color]
      s.k.art.skin(color,pts,a.len,Math.hypot(lo-hi,R-r),tint,a.u/w)
    }else s.k.quad(...pts,color)
  }
}
function screen(s,library=false){
  const {k}=s
  const c=contour(s,smooth(library?libraryPlan:hallPlan,4))
  const P=c.list.map(a=>a.p(0)),H=library?18.81:19.81
  s.base(P,-2.14,H,0x3d3733,0xbba99a)
  s.fill(P,'granite',H+.148,0xf1ede2)
  // Wave height is a function of chainage around the actual plan. The
  // glazed entrance and the ribs above it share the same silhouette.
  const wave=t=>{
    const y=2*pi*t/c.length
    return library?6.756+1.62*Math.cos(4*y+.7)+.68*Math.cos(2*y-.29):
      6.46+1.39*Math.cos(4*y-.94)+1.14*Math.sin(6*y+.31)+.61*Math.cos(9*y)
  }
  const crest=t=>{
    const y=2*pi*t/c.length
    return H-3.06+2.25*Math.cos(3*y+.31)+1.14*Math.sin(6*y+1.73)
  }
  const palette=[0x824831,0x8f4b35,0x915037,0xa46042,0x9f5c3e,0xa86546,0x9a573d,0xac694d,0xab6b49]
  // Slender shadow gaps and a warmer band above the foyer. The narrow
  // exposed edge of each horizontal blade is distinct from its soffit.
  for(let i=0;i<c.list.length;i++){
    const a=c.list[i],b=c.list[(i+1)%c.list.length]
    const A=wave(a.u),B=wave(a.u+a.len)
    const Q=(r,h,R=r,H=h)=>[a.q(r,h),b.q(R,H)]
    const panel=(x,z,t,u,co)=>k.quad(x,z,u,t,co)
    const band=(r,y,Y,t,y2,Y2,col)=>panel(a.q(r,y),b.q(r,Y),a.q(t,y2),b.q(t,Y2),col)
    const spp=Math.max(1,Math.round(a.len/2.283))
    k.art.skin('foyer',[a.q(.411,-.218),b.q(.411,-.218),b.q(.411,B),a.q(.411,A)],spp,1,
      [0xd6e1eb,0xcadcea,0xdfe6ea,0xbed2de][i%4])
    for(let j=0;j<spp;j++){
      const f=j/spp,h=A+(B-A)*f
      const p=between(a.p(.448),b.p(.448),f)
      const r=between(a.p(.531),b.p(.531),f)
      s.kerb(p,r,.074,-.071,h,0x47494b)
    }
    band(.482,.093,.093,.482,.31,.31,frame)
    band(.432,A-.148,B-.148,1.66,A-.13,B-.13,0x9f9183)
    band(1.66,A-.132,B-.132,1.66,A+.034,B+.034,pearl)
    band(.521,A-.002,B-.002,.521,H,H,0x312d2c)
    for(let j=0;j<Math.ceil((H-3.28)/.496);j++){
      const y=3.345+j*.496
      if(y+.319<Math.min(A,B)||y+.343>H-.023)continue
      const start=Math.max(y,A),end=Math.max(y,B)
      const u=Math.max(y+.289,A),v=Math.max(y+.289,B)
      const bright=y<crest(a.u+a.len*.5),shade=bright?palette[j%9]:0x515152
      if(y+.289>Math.max(A,B)){
        band(.543,start,end,1.271,start+.083,end+.083,bright?0x6d4837:0x404042)
        band(1.271,start+.083,end+.083,1.293,u,v,shade)
        band(1.293,u,v,.543,u+.057,v+.057,bright?0xbe805e:0x90897d)
      }else{
        const t=(y+.289-A)/(B-A)
        if(t<=0||t>=1)continue
        const m=between(a.p(1.286),b.p(1.286),t)
        const r=A<B?a:b
        k.triangle(r.q(1.27,Math.max(y+.052,A<B?A:B)),s.q(...m,y+.289),r.q(1.28,y+.289),shade)
      }
    }
    for(let j=0;j<Math.ceil(a.len/4);j++){
      const t=j/Math.ceil(a.len/4)
      const p=between(a.p(.791),b.p(.791),t)
      s.post(...p,.096,.11,A+(B-A)*t,H,0x423c3b)
    }
  }
  ribbon(s,c,H-.09,H+.192,1.422,1.422,ivory)
  ribbon(s,c,H-.11,H-.11,.31,1.429,0x665d56)
  ribbon(s,c,H+.212,H+.212,.015,1.42,milk)
  ribbon(s,c,H+.05,H+.61,.029,.029,pearl)
  k.flush(library?'Music library · bronze screen':'Performance halls · undulating bronze screen')
}


function drum(s,x,z,rx,rz,theta,lo,H,solar=true,squareness=.817){
  const k=s.k,f=site(k,[...s.p(x,z),theta+s.angle],s.y(x,z))
  const anis=u=>Math.sign(u)*Math.abs(u)**squareness
  const P=Array.from({length:64},(_,i)=>[rx*anis(Math.cos(-i*pi/32)),rz*anis(Math.sin(-i*pi/32))])
  const c=contour(f,P)
  f.base(P,lo,H-.516,0x4e4b48,0x706f70)
  ribbon(f,c,lo,H-2.61,.11,.32,'champagne',0xfffdfa)
  ribbon(f,c,H-2.68,H-1.14,.391,.25,'champagne')
  ribbon(f,c,H-1.14,H-.545,.25,-.019,0xebe2d1)
  ribbon(f,c,H-.545,H+.067,-.019,-.274,0xdcd4c7)
  ribbon(f,c,H+.067,H+.123,-.274,-.61,0xfff4df)
  ribbon(f,c,H+.116,H-.42,-.61,-.71,0x736c68)
  if(solar){
    // Individual strips match the actual chord across each roof.
    const n=Math.round(rz/1.34),dz=2*rz/n
    const width=t=>(rx-1.14)*Math.max(0,1-Math.abs(t/(rz-.76))**(2/squareness))**(squareness*.5)
    for(let j=0;j<n;j++){
      const v=(j+.5)*dz-rz,L=width(Math.abs(v)+dz*.425)
      if(L<1)continue
      const A=f.q(-L,v-dz*.41,H-.146),B=f.q(-L,v+dz*.41,H-.362)
      const C=f.q(L,v+dz*.41,H-.362),D=f.q(L,v-dz*.41,H-.146)
      k.art.put('solar',[A,B,C,D],[[0,1],[0,0],[Math.round(L),0],[Math.round(L),1]],0xdbd5d6)
      f.panel([-L,v-dz*.41],[L,v-dz*.41],H-.52,H-.144,0x414242)
    }
  }else{
    f.fill(P,'roof',H-.46)
  }
}
function upperHalls(s){
  // An asymmetrical shoulder below the larger of the two auditoria.
  const P=smooth([[-265.51,537.18],[-265.46,550.24],[-258.17,566.75],[-245.31,575.21],
    [-222.12,579.18],[-201.65,574.17],[-192.52,564.13],[-195.33,545.78],[-207.96,521.15],[-221.45,513.64],
    [-239.77,512.77],[-249.65,516.83]],4)
  const c=contour(s,P)
  s.base(P,19.65,22.17,ivory,0x93918d)
  ribbon(s,c,19.67,22.24,.098,-.216,'champagne')
  ribbon(s,c,22.27,22.33,-.25,-1.39,pearl)
  s.fill(c.list.map(a=>a.p(-1.56)),'slate',22.23,0xb7bbc2)
  for(let j=0;j<50;j++){
    const x=-254.11+j*1.113
    const L=Math.sqrt(Math.max(0,1-((x+227)/28.9)**2))
    if(L<.26)continue
    const a=Math.max(515.26,546-31.3*L),b=Math.min(577.69,546+32.5*L)
    s.kerb([x,a],[x,b],.17,22.25,22.631,metal)
  }
  drum(s,-236.791,550.623,25.517,22.348,.56,21.18,29.1,true,.849)
  drum(s,-204.337,615.792,19.267,22.626,.515,19.44,25.37,true,.893)
  const gap=smooth([[-207.51,587.63],[-199.64,587.05],[-183.15,597.64],[-182.88,602.07],[-187.43,602.44],[-202.21,594.73]],4)
  s.base(gap,19.87,20.21,metal,0x654b44)
  s.fill(gap,'slate',20.269,0x6a787d)
  const green=smooth([[-251,511.24],[-246,507.07],[-229,506.13],[-215,508.72],[-205,515.04],[-207.42,516.72],[-220.96,512.17],[-239.82,510.26]],4)
  s.base(green,19.76,20.044,concrete,forestGreen)
  s.fill(green,'sedum',20.075)
  for(let i=0;i<3;i++)roofPlant(s,-224.93+i*2.31,585.5-i*.531,1.68,2.49,20.14,1)
  const B=smooth([[-161.39,519.12],[-156.43,514.53],[-145.72,513.72],[-129.47,519.76],[-121.81,525.57],[-122.85,539.18],[-130.07,549.97],[-138.1,551.06],[-145.75,545.61]],4)
  const b=contour(s,B)
  s.base(B,18.74,23.63,pearl,0xb6ada2)
  ribbon(s,b,18.67,20.66,.13,.37,0x38434c)
  ribbon(s,b,20.64,23.63,.543,.18,'champagne')
  ribbon(s,b,23.63,23.87,.18,-1.75,milk)
  ribbon(s,b,23.87,23.56,-1.75,-1.93,metal)
  const roof=site(s.k,[-144.63,526.45,.842],musicLevel)
  roof.patch(0,0,16.52,17.57,'slate',23.711,0x767678)
  for(let j=0;j<10;j++){
    const w=.556+j*.769
    for(const t of signs){
      roof.kerb([t*w,-w],[t*w,w],.136,23.7,24.01,milk)
      roof.kerb([-w,t*w],[w,t*w],.136,23.7,24.01,milk)
    }
  }
  roofPlant(roof,14.62,-1.73,8.4,5.31,23.62,3)
  roofPlant(roof,13.52,4.41,6.64,3.24,23.66,2)
  s.k.flush('Twin auditorium crowns · solar fields and service roofs')
}
const forestGreen=0x6e8343
function entries(s){
  // Public doors below the flowing blade line, facing the sheltered court.
  for(const [a,b,title] of [[[-171.56,582.21],[-176.55,570.56],'演艺楼'],[[-181.56,557.63],[-186.27,545.52],'音乐厅'],
    [[-165.97,533.54],[-157.17,543.83],'赏乐楼'],[[-240.51,501.81],[-251.45,503.57],'音乐学院']]){
    const e=edge(s,a,b)
    // On the south-east return the undulating wall projects almost
    // one metre beyond the straight chord of the entrance.
    const wall=title==='赏乐楼'?1.12:title==='音乐学院'?.814:0
    if(wall)e.bar(.05,e.w-.05,-.173,4.26,0x48403e,wall+.162,.024,metal,true)
    e.panel(.112,e.w-.121,.116,4.168,0x465257,wall+.22)
    const x=e.w*.52,w=Math.min(7,e.w*.68)
    e.curtain(.21,3.91,1,1.47,{trim:frame,d:wall+.25,light:0,openings:[e.doorCut(x,w,2.89,.204)]})
    e.door(x,w,2.89,.204,4,wall+.447,false)
    const deep=title==='音乐学院'
    if(!deep)e.bar(e.w*.161,e.w*.879,4.229,4.423,0x70533b,1.612,wall+.031,0xa58663,true)
    if(deep){
      // This chord is on the north return. Its positive normal points
      // to the bridge, away from the body of the performance hall.
      e.l.patch(x,4.694,e.w+1.118,7.58,'piazza',.187)
      e.l.patch(x,3.146,w+.141,1.042,'granite',.199)
      e.l.patch(x,2.48,w+.224,.127,'louver',.207)
      e.l.k.passage('Music hall · gallery to north return',e.l.q(x,9.148,.213),e.l.q(x,1.987,.187))
      e.bar(.171,e.w-.171,4.243,4.443,0x816856,1.49,.017,0xb49b75,true)
      e.bar(e.w*.213,e.w*.81,3.397,4.293,0x403d37,.91,.473,0x817969,true)
    }
    if(!deep)e.bar(e.w*.241,e.w*.78,3.368,4.237,0x4e4137,.177,wall+.308,0x806f5b,true)
    e.sign(e.w*.296,e.w*.71,3.466,4.1,title,'',{fg:'#ece6ce',serif:true},deep?1.517:wall+.523)
  }
  s.k.flush('Arcade · recessed glazed doors')
}
export function musicHalls(k){
  k.art.area('Concert halls')
  const s=site(k,origin,musicLevel)
  screen(s)
  screen(s,true)
  upperHalls(s)
  entries(s)
}
