// Street surfaces are cut to the same terrain triangles as the building sites.
// Lane markings use continuous run length, so dashes do not restart at bends.
// The major public roads also provide visual scale when seen from the hill.
import {site,signs,pi,arc} from './site.js'
import {origin,crossing} from './streetscape.js'
import {footway,trailClearance} from './trail.js'
import {gateDrive,libraryDrive} from './avenue-drive.js'
import {meshFence} from './upper-sports.js'
import {courtLight} from './public-courts.js'
import {rearFork} from './conference-drive.js'

const auxiliary=new Set([1280431246,1204078496,330013780,330013779,
  330013784,330013789,330013796,1202271522,255515881,1430761780])
const upperDrives=new Set([1204078498,1204078499,1204078500,1204078501,1204078502,
  1204078518,1204078519,1202271529,1202271530,1280431246,1202271546])
const hillsideWalks=new Set([1280431237,1280431239,1280431240])

export function paving(k,roads){
  const g=site(k,origin)
  const row=id=>roads.find(r=>r.osmId===id).pts
  function line(g,P,width,type,h,base=0xffffff){
    // Ignore near-coincident map points at the joins between ways.
    const clean=P.filter((q,i)=>!i||k.dist(q,P[i-1])>.015)
    const loop=clean.length>3&&k.dist(clean[0],clean.at(-1))<.008
    if(loop)clean.pop()
    if(clean.length>=2)g.path(clean,width,type,h,loop,base)
  }
  const clear=trailClearance(roads.filter(o=>o.approach))
  for(const r of roads){
    if(r.tunnel||r.bridge||r.zone!=='context')continue
    const {osmId:id,width:w,pts:P}=r
    if(r.approach){
      k.art.area('Approaches · '+r.approach)
      const height=.127+(id%13)*.002
      if(r.type==='steps'||r.type==='path'){
        footway(k,P,w,r.type==='steps',r.type==='path',clear)
      }else if(r.type==='footway'){
        line(g,P,w+.41,'granite',.092+(id%7)*.003)
        line(g,P,w,'paving',height,0xf1ede6)
      }else if(r.type==='cycleway'){
        line(g,P,w+.76,'granite',.083)
        line(g,P,w,'redPavers',.111,0xdba9a3)
      }else{
        line(g,P,w,r.type==='service'?'asphalt':'serviceLane',.105+(id%11)*.003)
      }
      continue
    }
    if(id===240371058){
      // The feeder starts beside the planted turn at the Upper Gate.
      k.art.area('Transport · North')
      line(g,P,5.15,'serviceLane',.161)
      continue
    }
    if(id===1280431223||upperDrives.has(id)||r.name==='明德道'||w<6&&!auxiliary.has(id))continue
    const [x,z]=k.mid(P)
    k.art.area('Transport · '+(z<-445?'North':x<-320?'Western':z>455?'Southern':'Eastern'))
    const avenue=r.name==='大学道',rotary=id===717875657
    if(r.type==='cycleway'){
      line(g,P,w+.42,'granite',.083)
      line(g,P,w,'redPavers',.102,0xd0a8a5)
    }else if(w>=10){
      line(g,P,w,w>=12?'highway':'avenue',.122+(id%9)*.002)
    }else if(rotary){
      line(g,P,8.26,'serviceLane',.187)
      const [a,b]=k.mid(P.slice(1))
      const f=site(k,[a,b,0],k.at(a,b))
      for(const [r,h,c] of [[8.81,.18,0xb7b7b2],[8.46,.33,0x626444],[6.73,.85,0x577b3e]]){
        f.base(arc(0,0,r,r,0,pi*2,30),-1.14,h,c)
      }
      f.patch(.3,-.33,7.22,7.22,'hedge',.856)
      f.tree(-1.58,.28,3.35,.68,2)
      f.tree(2.14,-1.74,2.73,.46,2)
    }else{
      const wide=avenue||id===330000557||id===732726615||r.name==='国际大学园路'
      const width=wide?Math.max(7.56,w):w
      if(wide)line(g,P,width+2.14,'granite',.083)
      line(g,P,width,'twoway',.129+(id%6)*.003)
    }
  }
  k.art.area('Upper · park paths')
  for(const r of roads){
    if(r.zone!=='upper'||!hillsideWalks.has(r.osmId)||r.width>3)continue
    line(g,r.pts,2.09,'sand',.135)
  }
  // Gravel walk on the east side of the stream, leading to the courts.
  line(g,row(1204078511),2.41,'granite',.13)
  line(g,row(1280431223),5.14,'serviceLane',.159)
  k.flush('Planted traffic islands')
  lowerDrives(k,line,row)
}

function lowerDrives(k,line,row){
  const s=site(k)
  const pts=id=>row(id).map(p=>s.uv(p))
  k.art.area('Lower · drives')
  const rear=(P,w,h=.154,dash=false)=>{
    line(s,P,w+1.92,'granite',h-.051)
    line(s,P,w,dash?'twoway':'serviceLane',h)
  }
  // The avenue ends at the clock. Two carriageways pass its north and
  // south sides. North of the older four buildings is another short loop.
  const north=pts(330013797)
  rear(north.slice(0,14),6.1,.129)
  rear(pts(732726614).slice(0,6),8.21,.176,true)
  // These shared drives are actually red pavers in the start-up district.
  // The asphalt loop begins behind Le Tian, at the foot of the hill.
  line(s,pts(732726575),4.19,'clay',.137,0xe9d2c4)
  const leTian=pts(732726576)
  line(s,leTian.slice(0,2),5.41,'clay',.128,0xf6dad2)
  rear(leTian.slice(1),5.41,.128)
  line(s,pts(732726574),5.61,'clay',.124,0xf6dad2)
  rear([[16.25,-24.71],[65.21,-22.53],[134.73,-19.48]],4.42,.119)
  rear([[135.82,25.87],[136.602,4.157],[137.815,-2.65],[139.641,-7.024],[142.215,-11.751],
    [148.651,-19.364],[151.436,-22.262],[153.321,-25.779],[154.32,-30.302]],7.451,.166,true)
  // Back road below the wooded slope. The north turn is above the
  // Library's reflecting pool and outside its retaining walls.
  rear([[154.23,-92.89],[243.81,-96.48],[247.37,-99.18],
    [259.83,-113.57],[263.11,-114.94],libraryDrive.at(-1)],6.73,.15,true)
  rear(libraryDrive.slice(1),6.758,.161,true)
  rear(gateDrive.slice(0,-1),6.197,.178,true)
  rear([gateDrive[0],[750.61,-20.48]],5.76,.135)
  // Below the paved street between Li Wen and Conference II. The
  // straight part passes under the entrance terrace before the bend.
  const lakeRoad=pts(732726590)
  rear([[745.61,-107.192],[745.61,-149.332],[745.877,-154.79],
    [745.512,-157.916],[744.233,-160.916],[742.121,-163.504],...lakeRoad.slice(4,6)],5.62,.148)
  rearFork(s,lakeRoad[5])
  rear([[650.39,-113.39],...lakeRoad.slice(9)],5.62,.148)
  // The outer service lane is behind the teaching courtyards.
  rear([[135.88,27.72],[135.56,91.07],[134.43,127.16]],6.65,.143,true)
  rear(pts(732726571),7.11,.168,true)
  // The south gate roundabout is drawn from the four approach views.
  rear(pts(1162754687),6.85,.15,true)
  rear(pts(732726586).slice(3),7.12,.183,true)
  for(const [x,z,a,w] of [[136.3,35.86,pi/2,6.42],[145.44,90.82,0,6.76],
    [226.22,90.69,0,6.64],[535.53,-68.17,1.71,6.38],
    [787.21,134.17,0,6.9],[-81.3,-2.97,.469,7.84],[-172.18,-49.26,.47,7.77]]){
    crossing(s,x,z,w,3.15,a)
  }
  // VR 23 l/r. Two double masts and waste bins in the red strip
  // between the playing rectangles. The midcourt gates stay open.
  const f=site(k,[...s.p(161.257,61.683),s.angle],56.997)
  const w=17.883,d=17.143
  for(const j of signs){
    const x=w*j,z=d*j
    for(const m of signs){
      meshFence(f,[x,m*d],[x,1.183*m],3.657,.008,2.732,0x274940)
      courtLight(f,x-.199*j,m<0?-.408:13.076,-j,7.866,pi/2)
      f.post(.37*j,(m<0?-.829:14.636),.426,.516,-.081,.694,0x505454)
      f.post(.37*j,(m<0?-.829:14.636),.482,.576,.668,.76,0x333638)
      for(let n=0;n<2;n++)f.post(.37*j,(m<0?-.829:14.636)+.236*(2*n-1),.055,.047,.756,.859,0x999894)
    }
    for(const h of [2.44,3.649])f.post(x,0,.081,2.476,h-.086,h,0x274940)
    f.panel([x,-1.181],[x,1.181],2.44,3.654,'chain')
    meshFence(f,[-w,z],[w,z],3.626,.007,2.725,0x274940)
    courtLight(f,0,j<0?-.313:14.203,-1,8.414,pi/2)
    for(let n=0;n<5;n++)f.patch(x-j*.119,j*(2.678+2.811*n),.192,2.791,'louver',.071,0x8e918f)
    f.bench(-w+.563,j*5.43,pi/2,false)
  }
  k.passage('Shaw · basketball courts',...[[152.328,64.792],[152.329,61.683],[157.783,64.32],
    [161.257,64.32],[170.185,61.683],[170.185,53.481],[170.185,49.508],[174.616,49.521],
    [177.883,54.549],[177.883,61.683],[179.742,61.683]].map(v=>s.q(...v,.201)))
  k.flush('Lower · court gates, lights and wire fences')
}
