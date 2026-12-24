import {breakPaint} from './road-paint.js'
import {flowerTrough} from './horticulture.js'
import {upperCrossings} from './upper-crossings.js'
import {raised} from './cast-type.js'
import {site,signs,pi,arc,between,smooth,rectCorners} from './site.js'
import {edge,shell,volume,frame,milk,metal,concrete} from './envelope.js'
import {collegeFrame} from './dili-facades.js'
export const origin=[0,0,0],museFrame=[-546,-141,-.451],harmoniaFrame=[-366,-48,-.397]
export const parcelBays=[-73.98,-2.24,-.13]
export function parcelParking(k){
  const s=site(k,collegeFrame),[x,z,a]=parcelBays
  return site(k,[...s.p(x,z),s.angle+a])
}
// Short drive from the Muse / Diligentia road to Lai En. Register the
// turning radii, parking along C and the walk to the entrance to this line.
export function mailDrive(k){
  const s=site(k,museFrame)
  return site(k,[...s.p(47.012,-77.573),s.angle-.1198])
}
const chalk=0xf2f1e6,yellow=0xf2bd56,paint=.259

export function crossing(g,x,z,width=8,len=3.65,yaw=0,n=0){
  const f=site(g.k,[...g.p(x,z),g.angle+yaw])
  breakPaint(f,0,0,len+1.53,width+.714)
  const count=n||Math.floor(width/.83)
  for(let j=0;j<count;j++){
    const v=width*((j+.5)/count-.5)
    f.patch(0,v,len,.42,0xf2eee4,paint+.007)
  }
  f.patch(-len*.5-.82,width*.25,.22,width*.46,chalk,paint+.011)
  f.patch(len*.5+.82,-width*.25,.22,width*.46,chalk,paint+.011)
}
export function chevrons(s,x,z,w,d,yaw=0){
  const g=site(s.k,[...s.p(x,z),s.angle+yaw])
  for(const i of signs){
    g.stripe([-w*.5,i*d*.5],[w*.5,0],.118,chalk,paint+.009)
    for(let j=2.1;j<w;j+=1.49)g.stripe([w*.5-j,0],[w*.5-j-.85,i*d*(j+.85)/w*.5],.29,chalk,paint+.008)
  }
}
export function hatch(g,u,v,w,d,c=yellow,yaw=0){
  const f=site(g.k,[...g.p(u,v),g.angle+yaw])
  f.path(rectCorners(0,0,w,d),.123,c,.261,true)
  for(const side of signs)for(let a=-d+2;a<w-.21;a+=2.07){
    f.stripe([Math.max(a,0)-w/2,(Math.max(-a,0)-d/2)*side],
      [Math.min(a+d,w)-w/2,(Math.min(w-a,d)-d/2)*side],.102,c,.26+(side+1)*.001)
  }
}
export function arrow(s,x,z,a=0,side=0){
  const f=site(s.k,[...s.p(x,z),s.angle+a])
  f.patch(0,0,3,.192,chalk,paint)
  for(const i of signs)f.stripe([1.71,0],[.56,i*.42],.172,chalk,paint+.002)
  if(!side)return
  f.stripe([-.54,0],[.03,side*.64],.173,chalk,paint+.003)
  for(const i of signs)f.stripe([.03,side*.82],[-.39+i*.34,side*(.51+i*.32)],.163,chalk,paint+.005)
}
export function curvedStop(g,x,z,angle,length,name){
  const s=site(g.k,[...g.p(x,z),g.angle+angle],g.y(x,z))
  const w=length/2,roof=[],depth=1.68
  for(let i=0;i<=20;i++){
    const x=length*i/20-w,v=.44*Math.sin(x*pi*1.24/w)
    roof.push([x,v])
    if(i%4===0){
      s.post(x*.967,v-.27,.153,.154,-.125,3.14,milk)
      s.post(x*.967,v,.121,depth*1.85,2.99,3.117,milk)
    }
    if(i>0){
      const [a,b]=roof[i-1]
      const q=s.q
      for(const [h,c] of [[3.08,0xd9d8cf],[3.235,0xf3f1e8]]){
        s.k.quad(q(a,b-depth,h),q(a,b+depth,h),q(x,v+depth,h),q(x,v-depth,h),c)
      }
      for(const side of signs)s.panel([a,b+side*depth],[x,v+side*depth],3.08,3.235,milk)
    }
  }
  for(const u of [-w,w])s.panel([u,-depth+.44*Math.sin(u*pi*1.24/w)],[u,depth+.44*Math.sin(u*pi*1.24/w)],3.08,3.235,milk)
  const pole=0x843767
  s.post(w+.97,-.49,.079,.091,-.1,3.65,pole)
  s.post(w+.97,-.54,1.04,.115,.912,2.84,pole)
  const e=edge(s,[w+.47,-.45],[w+1.47,-.45])
  e.sign(.013,.99,2.28,2.756,name,'',{fg:'#fdf5dd'},.061)
  e.panel(.054,.96,.99,2.14,0xf3ebde,.07)
  for(let j=0;j<9;j++)e.panel(.113,j%3?.831:.54,1.086+j*.11,1.109+j*.11,0x9a7383,.081)
  const pt=(r,t,h,d)=>s.q(w+.97+r*Math.cos(t),-.49+d,h+r*Math.sin(t))
  for(let j=0;j<20;j++){
    const i=j*pi/10,l=(j+1)*pi/10
    s.k.quad(pt(.49,i,3.43,0),pt(.49,l,3.43,0),pt(.45,l,3.43,.04),pt(.45,i,3.43,.04),pole)
    s.k.triangle(pt(.451,i,3.43,.04),pt(.451,l,3.43,.04),pt(.001,0,3.43,.04),milk)
  }
  const back=edge(s,[w+1.47,-.63],[w+.47,-.63])
  back.sign(.015,.98,2.28,2.756,name,'',{fg:'#fdf5dd'},.061)
  back.panel(.054,.96,.99,2.14,0xf7eadd,.063)
  back.sign(.08,.92,3.18,3.63,'校巴','SHUTTLE',{fg:'#803465'},.14)
  for(let j=0;j<9;j++)back.panel(.113,j%3?.831:.54,1.086+j*.11,1.109+j*.11,0x9a7383,.081)
  e.sign(.08,.92,3.18,3.63,'校巴','SHUTTLE',{fg:'#803465'},.14)
  for(const i of signs)s.bench(i*w*.53,-1.02)
  for(const j of [-1,0,1]){
    s.post(3.56*j,.861,.076,.076,.114,1.05,frame)
    s.post(3.56*j,.861,.335,.25,.092,.198,frame)
  }
  s.post(0,.861,7.14,.045,.929,1.008,pole)
}

// Draw finished roads in separate passes. Narrow junctions receive explicit
// crosswalks, traffic arrows and kerbs. All strips follow the terrain mesh.
export function asphalt(g,P,w=7,h=.182,style='edge',dashes=true){
  const k=g.k
  if(style==='edge')g.path(P,w+1.19,'granite',h-.028)
  g.path(P,w,'asphalt',h,false,0xe6e6e9)
  k.markings.roads.push({P:P.map(p=>g.p(...p)),w,h,style,dashes})
}
function lamp(g,x,z,a){
  if(!g.clear(x,z,.38))return
  const s=site(g.k,[...g.p(x,z),g.angle+a],g.y(x,z))
  const c=0x6c7070
  s.post(0,0,.155,.155,-.18,7.31,c)
  s.post(0,0,.29,.285,-.18,.56,0x46494c)
  const f=site(g.k,[...s.p(0,0),s.angle],(x,z)=>s.y() + .85*Math.sin(x*1.31))
  for(let j=0;j<5;j++)f.kerb([.364*j,0],[.364*(j+1),0],.105,7.17,7.29,c)
  s.post(1.91,0,.93,.384,7.71,7.91,0xfaf6e0,0x646363,0,true)
}

function junction(k){
  const f=site(k,origin)
  // The upper campus roundabout, the parallel approach and the island
  // between Diligentia, Muse, Ling and Harmonia.
  const x=-408.5,z=-31.91
  breakPaint(f,x,z,34,34)
  f.path(arc(x,z,13.18,13.17,0,2*pi,48),10.52,'granite',.133,true)
  f.path(arc(x,z,13.12,13.15,0,2*pi,48),9.14,'asphalt',.195,true,0xe5e5e6)
  f.path(arc(x,z,8.91,8.96,0,2*pi,42),.139,yellow,.246,true)
  const s=site(k,[x,z,0],f.y(x,z))
  for(const [r,y,c] of [[8.56,.34,concrete],[8.02,.43,0x6a7837],[7.72,1.075,0x44632f],[5.27,1.122,0x71994a]]){
    s.base(arc(0,0,r,r,0,2*pi,36),-1.34,y,c)
    if(r===7.72||r===5.27)s.fill(arc(0,0,r,r),r===7.72?'hedge':'lawn',y+.016)
  }
  s.tree(-1.34,.24,3.78,.41)
  s.tree(2.07,-1.51,2.57,.752,3)
  for(const [u,v,a] of [[-415.35,-57.21,1.02],[-401.23,-10.31,-2.04],[-438.86,-23.91,-.4]])lamp(f,u,v,a)
  chevrons(f,-429.38,-22,12.21,4.1,2.723)
  chevrons(f,-420.43,-49.47,11.92,2.93,-1.73)
  chevrons(f,-398.87,-16.84,8.42,2.47,1.35)
  const g=site(k,collegeFrame)
  const sx=72.72,sz=12.8
  g.patch(sx,sz,14.95,16.3,'asphalt',.239,0xededef,.002)
  g.path(arc(sx,sz,2.81,2.81),.131,chalk,.265,true)
  for(let i=-2;i<=2;i++){
    const D=Math.sqrt(2.8*2.8-i*i)
    g.stripe([sx+i,-D+sz],[sx+i,D+sz],.102,chalk,.269)
  }
  for(const [u,v,a,w] of [[63.4,14.73,-.24,9.17],[82.8,10.56,-.266,9.17],[72.6,2.81,pi/2,9.2],
    [72.68,22.62,pi/2,9.1],[22.83,16.63,0,8.57],[44.12,16.63,0,8.57],
    [-48.33,21.54,-.306,8.5],[73.15,72.83,pi/2,8.62]]){
    crossing(g,u,v,w,3.02,a)
  }
  for(const [u,v,a,b] of [[52.4,17.68,-.05,-1],[52.1,15.03,pi,1],[72.21,29.35,pi/2,0],[74.68,29.42,-pi/2,-1],
    [70.4,-6.71,-pi/2,0],[74.27,-5.86,pi/2,1],[5.4,18.79,0,0],[6.4,14.51,pi,0]]){
    arrow(g,u,v,a,b)
  }
  for(const [u,v,a] of [[23,10.56,pi/2],[-20.36,11.2,pi/2],[-36.21,23.91,-pi/2],[30.24,23.31,-pi/2],
    [65.63,30,0],[65.66,70,0],[79.15,-36.7,pi],[78.73,17.41,pi]])lamp(g,u,v,a)
  const t=site(k,museFrame)
  t.patch(15.67,59.73,4.21,8.3,'asphalt',.211)
  for(const x of [-34,2,37])arrow(t,x,61.68,0)
  hatch(t,-56.53,59.27,8.22,7)
  k.flush('College crossroads · island, lamps and crossings',false)
}
function mailJunction(k){
  const t=mailDrive(k)
  // Local +x points up the cul-de-sac. Keep the crossing on the main road,
  // leaving the pavement opposite the sorting room flush with the asphalt.
  breakPaint(t,4.77,0,5.812,23.928,-.186)
  t.patch(36.638,6.933,55.418,8.115,'redPavers',.177)
  t.patch(35.118,-5.737,57.152,5.882,'redPavers',.171)
  t.patch(13.743,-6.731,10.391,7.664,'guideBrick',.193)
  t.patch(15.586,9.071,14.81,7.926,'redPavers',.181)
  t.path([[5.208,11.41],[9.22,9.644],[13.031,8.997],[25.776,9.11],[60.134,10.19]],
    3.422,'redPavers',.196)
  t.fill([[5.102,4.113],[6.641,12.087],[15.378,11.767],[13.551,2.794]],'redPavers',.184)
  t.fill([[2.281,-12.081],[11.154,-9.884],[12.203,-2.618],[3.58,-3.415]],'lawn',.163)
  for(const [a,c,b] of [[[2.161,-12.512],[3.944,-2.891],[12.892,-2.891]],
    [[6.869,12.272],[5.108,2.891],[15.983,2.891]]]){
    const curve=Array.from({length:16},(_,j)=>a.map((x,i)=>{
      const u=j/15
      return x*(1-u)**2+2*c[i]*(1-u)*u+u*u*b[i]
    }))
    t.fill([...curve,[.204,b[1]],[.207,a[1]]],'asphalt',.217,0xe6e6e9)
    for(let i=1;i<curve.length;i++)t.kerb(curve[i-1],curve[i],.166,.086,.294,0xa5a19a,0xcac7bf)
    t.path(curve.map(([x,z],i)=>[x-.307*(15-i)/15,z-Math.sign(z)*.282*i/15]),.095,yellow,.25)
  }
  // The opposite rows have different depths. A continuous path runs
  // behind the shallower row of bays, along the wall of C.
  for(let i=0;i<=7;i++){
    const x=33.56+2.934*i
    t.patch(x,5.514,.084,5.051,chalk,.233)
    if(i===7)continue
    t.post(x+1.467,7.383,1.534,.176,.132,.291,0x535351,0xc6c4b6)
    t.patch(x+1.467,7.966,2.835,.116,chalk,.224)
  }
  for(const x of [25.731,31.422,55.236,59.054])
    t.patch(x,6.038,.329,6.108,'granite',.215)
  for(const x of [44.107,48.395,53.23,57.873])
    t.patch(x,-6.921,.34,7.47,'granite',.213)
  for(let x=13.336;x<60;x+=5.901)t.patch(x,0,2.357,.094,chalk,.257)
  arrow(t,15.221,-1.337,pi,-1)
  for(const m of signs){
    const x=6.534+1.023*m,z=m*3.882
    const a=[x-.804,z+m*.948],b=[x-1.194,z-m*.48],c=[x+2.122,z-m*.705]
    t.path([a,b,c],.119,chalk,.256,true)
    for(let j=1;j<4;j++)t.stripe(between(a,c,j*.221),between(b,c,j*.221),.121,chalk,.261)
  }
  const m=site(k,museFrame)
  m.path([[52.128,-89.031],[54.012,-84.241],[58.394,-83.289],[63.938,-83.511]],
    2.057,'guideBrick',.192)
  m.path([[54.126,-65.887],[56.721,-66.556],[63.925,-68.249]],
    3.146,'redPavers',.182)
  m.patch(61.534,-60.931,9.675,16.882,'redPavers',.16)
  m.fill([[54.992,-68.806],[66.182,-73.292],[68.861,-69.991],[69.366,-50.424],[60.949,-49.831]],'redPavers',.142)
  for(const [z,left] of [[-71.619,57.37],[-66.581,55.51],[-60.143,56.95],[-53.81,56.947]])
    m.stripe([left,z],[71.61,z],.321,'granite',.218)
  m.patch(64.222,-61.607,.36,27.323,'granite',.215)
  m.patch(61.264,-61.426,.312,27.809,'granite',.214)
  m.fill([[70.31,-70.996],[104.591,-73.127],[104.206,-68.667],[70.181,-68.949]],'redPavers',.148)
  k.flush('Upper mail room · turning radii and C parking apron',false)
}
// The Diligentia side of the road narrows before the gap between the
// lamp islands. Only change this edge. The bus stop on the far side
// and the road's OSM centreline continue straight past the gate.
function gateKerb(k){
  const s=site(k,collegeFrame,82.27)
  const P=smooth([[-23.51,12.201],[-21.631,12.235],[-18.35,12.991],[-15.791,13.831],
    [-12.304,14.066],[-7.618,14.066],[-5.788,13.931],[-4.009,13.393],[-2.667,12.731],
    [-1.891,12.544],[-.934,12.422],[1.293,12.419],[3.081,12.255],[4.478,12.199]],4,false)
  breakPaint(s,-9.516,12.42,27.942,1.28)
  s.fill([...P,[4.478,11.856],[-23.51,11.856]],'redPavers',.081)
  s.path(P,.154,'granite',.108,false,0xb9b2af)
  s.path(P.map(([u,v])=>[u,v+.255]),.094,yellow,.089)
  for(let i=1;i<P.length;i++){
    const end=([u,v])=>[u,v+.073]
    s.panel(end(P[i-1]),end(P[i]),-.014,.111,0x746e69)
  }
  s.patch(-10.063,13.518,6.657,.861,'granite',.101)
  s.patch(-10.063,13.518,6.435,.594,'lawn',.116,0xebefde)
  s.patch(-6.982,10.641,.362,6.442,'granite',.114)
  for(const [x,z] of [[-4.321,14.183],[-11.639,14.629],[13.37,12.896]]){
    s.patch(x,z,.802,.531,0xc7a559,.071)
    s.patch(x,z,.749,.476,0x333338,.076)
    for(let j=-4;j<=4;j++)s.patch(x+j*.078,z,.03,.466,0x646568,.081)
  }
  // Square aluminium lamp column, seen nearly end-on from the road.
  s.post(-7.31,13.458,.164,.164,.096,5.281,0xcac9c9)
  s.post(-7.31,13.458,.253,.271,.081,.681,0x97979d)
  s.post(-7.31,13.458,.216,.216,5.268,5.493,0x3a3a40)
  s.post(-7.31,13.464,.227,.234,5.491,5.732,0xcccbca)
  for(const [x,z] of [[-12.39,12.431],[-16.43,12.32],[-22.08,11.266]]){
    flowerTrough(s,x,z,1.826,.559,.076,{colors:[0xdb1d34,0xbc1931,0xed5266,0xc80c27]})
  }
  k.flush('Diligentia · curved entrance kerb and drain grates',false)
}
function forecourts(k){
  const s=site(k,collegeFrame)
  s.patch(-3.33,6,107.46,12.25,'redPavers',.119)
  s.patch(37.22,4.76,29.35,9.38,'terrazzo',.147,0xe1d5c4)
  s.patch(46.21,-13.56,12.1,38.92,'buff',.122,0xf1e3c9,.472)
  s.patch(-61.51,-12.7,4.24,46.9,'redPavers',.122,0xffffff,-.096)
  for(const v of [3.34,7.16,10.91]){
    s.patch(-31.082,v,50.562,.375,'granite',.163)
    s.patch(28.318,v,43.717,.375,'granite',.163)
  }
  for(const x of [-31.2,-8.01,7.48,12.6,16.73,24.46,33.91])s.patch(x,5.1,.463,10.89,'granite',.169)
  // C wing. The short dead-end is the mapped drive, with nose-in bays
  // on its far side, then a footpath running back along the facade.
  const bays=parcelParking(k)
  bays.patch(0,0,6.04,21.35,'redPavers',.213)
  for(let j=0;j<=7;j++){
    bays.patch(.18,2.97*(j-3.5),5.71,.11,chalk,.225)
    if(j<7)bays.post(-1.84,2.97*(j-3),.167,1.31,.14,.311,0x727474,0xede0c1)
  }
  bays.patch(-2.75,0,.124,20.88,chalk,.219)
  s.path([[-60.35,11.65],[-54.9,9.4],[-53.95,6.14]],4.44,'redPavers',.124)
  s.planter(-61.93,2.48,1.68,4.65,.35)
  s.planter(-61.17,8.43,1.64,3.42,.35)
  lamp(s,-63.14,6.31,pi)
  lamp(s,-67.19,-28.184,pi)
  for(let i=0;i<4;i++)s.patch(45.81+i*2.38,-10.36,.37,34.7,'granite',.181,0xffffff,.472)
  for(const x of [-31,-25,-18,26,31.5,36.5,55.4,60.14])s.planter(x,11.14,4.31,1.12,.35)
  for(const x of [-31.18,24.38,37.91,52.85])s.bench(x,9.8,pi)
  for(const [u,v,r] of [[51,1.77,4.34],[60,-5.51,4.74],[56.7,-22.73,4.91],
    [60.4,-34.7,4.24],[61.74,-44.29,4.83],[66.21,-18.8,3.02],
    [39.86,-1.11,3.17],[-43,14,2.53],[-65.621,-30.25,3.21],[-63.24,-3.79,3.23]]){
    s.tree(u,v,r,.27+.52*Math.abs(Math.cos(u*v)))
  }
  const t=site(k,collegeFrame,82.1)
  const f=edge(t,[19,-.38],[35,-.55])
  f.bar(.07,15.63,3.36,4.28,0xd8d0c8,.28,.72)
  f.sign(.6,15.14,3.36,4.29,'I   ♡   D I L I G E N T I A','',{fg:'#856860',font:'400'},1.024)
  for(const x of [20.78,25.89,32.5])s.planter(x,1.92,4.45,1.114,.27)
  const sign=edge(t,[32.92,5.66],[43.1,5.66])
  raised(sign,'I',.231,.477,.275,1.373,.135,.203,0x124193,0x092968,900)
  raised(sign,'♥',.72,1.971,.272,1.412,.135,.202,0xd21e36,0x95192d)
  raised(sign,'DILIGENTIA',2.11,9.88,.274,1.373,.135,.201,0x19488a,0x0f2e77,900)
  t.post(38,5.88,10.11,.52,.019,.28,concrete)
  curvedStop(s,45.12,9.79,0,10.57,'学勤书院')
  curvedStop(s,8.03,24.34,pi,16.88,'思廷书院')
  for(const [u,v] of [[-2,21.88],[18.44,21.86],[-31,22.56],[52.56,10.48]]){
    s.post(u,v,1.13,.89,.127,1.14,0x8e5545)
    s.patch(u,v,1.14,.89,'pink',1.2)
  }
  k.flush('Twin shuttle stops · lettering, brick bands and white roofs')
}

export function upperStreets(k,roads){
  k.art.area('Upper campus roads')
  const g=site(k,origin)
  for(const r of roads){
    const id=r.osmId
    if(![544131080,1204078505,1204078506,1204078508,1204078509,1204078516,1204078519,240371059,
      1204078503,1204078504,1280431246].includes(id)&&r.zone!=='upper'&&
      !(r.name==='大学道'&&r.pts.every(p=>p[0]<-340))&&
      !r.pts.every(([x,z])=>x<-391&&x>-455&&z<-10&&z>-56))continue
    if(id===1204078500||id===1000756759||id===1280431246||r.width<3.7||r.bridge)continue
    const major=[1204078505,1204078506,1204078516].includes(id)
    const w=major?8.89:r.width>5?7.24:r.width<4.2?4.19:5.78
    const a=r.name==='大学道'
    let path=r.pts
    // The bend through the sports grounds uses its own radii and verges.
    if(id===544131080||id===1204078517||id===1280431216||id===1204078515)continue
    if(id===1204078516)path=path.slice(2)
    if(id===1204078506)path=path.slice(0,-2)
    if(id===1280431241){
      const m=site(k,museFrame)
      path=[m.p(-141.52,-51.11),...path.slice(1,-2),[-725.11,-72.61],[-726.37,-69.57],[-726.22,-67.11],path.at(-1)]
    }
    asphalt(g,path,w,major?.203:id%2?.188:.179,major||a?'edge':'dash',major||a)
  }
  const h=site(k,harmoniaFrame)
  h.path(smooth([[-44.3,-28],[-40.16,-25.21],[-38.21,-24.87]],3,false),4.56,'sand',.162)
  h.path(smooth([[-37.24,-19.4],[-32.54,-15.05],[-29.53,-6.17],
    [-31.42,7.56],[-36.82,20.12],[-38.49,30.23]],4,false),2.39,'buff',.146)
  forecourts(k)
  gateKerb(k)
  mailJunction(k)
  junction(k)
  upperCrossings(k,roads)
}
