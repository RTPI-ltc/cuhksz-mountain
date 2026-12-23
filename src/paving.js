// Street surfaces are cut to the same terrain triangles as the building sites.
// Lane markings use continuous run length, so dashes do not restart at bends.
// The major public roads also provide visual scale when seen from the hill.
import {site,signs,pi,arc} from './site.js'
import {origin,crossing} from './streetscape.js'
import {footway,trailClearance} from './trail.js'
import {meshFence} from './upper-sports.js'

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
  rear([[135.82,25.87],[136.84,3.87],[139.54,-2.89],[143.15,-7.29],
    [150.16,-13.56],[154.32,-17.3],[154.32,-25.14]],6.88,.139)
  // Back road below the wooded slope. The north turn is above the
  // Library's reflecting pool and outside its retaining walls.
  rear([[154.23,-92.89],[243.81,-96.48],[247.37,-99.18],
    [259.83,-113.57],[263.11,-114.94],[538.2,-111.68],[543.78,-106.64],
    [538.71,-74.06],[531.63,-16.97],[536.92,-10.36]],6.73,.15,true)
  rear([[538.31,-10.13],[570.26,-9.97],[577.32,-7.28]],6.41,.124)
  rear([[605.26,-7.02],[617.91,-6.37],[720.16,-5.94],[723.44,-8.31],[724.3,-17.53],[727.48,-20.54],[750.61,-20.48]],5.76,.135)
  // Below the paved street between Li Wen and Conference II. The
  // straight part passes under the entrance terrace before the bend.
  rear([[745.61,-107.192],[745.61,-149.332],[745.877,-154.79],
    [745.512,-157.916],[744.233,-160.916],[742.121,-163.504],...pts(732726590).slice(4)],5.62,.148)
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
  // Close the ball court fence in short runs, leaving entrances at midcourt.
  for(const j of signs){
    meshFence(s,[161.48+18.68*j,44.71],[161.48+18.68*j,59.77],4,.163)
    meshFence(s,[161.48+18.68*j,62.12],[161.48+18.68*j,78.43],4,.163)
    const z=j<0?44.71:78.43
    meshFence(s,[142.8,z],[180.16,z],4,.163)
    for(const x of [146.21,161.81,176.51])s.light(x,z+j*.78,8.36)
  }
  k.flush('Lower · courtyard fencing')
}
