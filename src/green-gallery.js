// Grass-facing teaching gallery, seen head-on in 70040618 and from the
// centre's forebridge in 70040621. The rear row and services are estimates.
import {column} from './spatial.js'
import {edge,milk,metal} from './envelope.js'
import {pierced} from './slab.js'
import {stair,plantedRoof} from './teaching.js'
import {entranceGlass} from './teaching-halls.js'
import {clearRail} from './clear-rail.js'

function boards(s){
  for(let j=0;j<3;j++){
    const x=703.515+j*1.101,z=35.327
    s.post(x,z,1.039,.098,.851,2.508,0x25252a)
    s.post(x,z-.051,.908,.019,1.274,2.436,[0xa3bbcb,0xd2d6d6,0xa8c582][j])
    s.post(x+.137,z-.065,.597,.021,2.027,2.364,0xeee9da)
    const ink=[0x6b89a0,0x82954f,0x457568][j]
    s.post(x+.127,z-.079,.493,.014,2.225,2.302,ink)
    s.post(x-.276,z-.074,.17,.015,1.917,2.389,0xf7f4ed)
    s.post(x+.066,z-.088,.359,.011,2.109,2.143,ink)
    for(let i=0;i<4;i++){
      const v=x-.313+(i%2)*.324,w=1.354+.289*Math.floor(i/2)
      s.post(v+.148,z-.076,.299,.023,w,w+.264,0xece8df)
      s.post(v+.148,z-.092,.223,.013,w+.109,w+.222,i===j?ink:0xacb888)
      s.post(v+.123,z-.092,.171,.013,w+.037,w+.059,ink)
    }
    for(const f of [-1,1]){
      s.post(x+f*.42,z,.051,.063,.243,.869,0x333336)
      s.post(x+f*.42,z,.092,.555,.226,.304,0x36373b)
    }
  }
}

export function greenGallery(s,g){
  const {post,k}=s,panes=[]
  for(let i=0;i<10;i++)post(668.11+i*8.67,40.66,.723,.723,-2.24,14.47,milk)
  for(let j=-3;j<=4;j++)column(s,706.098+j*12.004,34.413,.304,-1.26,14.473,milk,20)
  // Finish the final tread inside the landing, leaving no unsupported
  // strip between its outer edge and the cut in the suspended floor.
  const hole=[701.15,712.061,35.823,38.286]
  for(const y of [5.25,10.12,14.65])pierced(s,716.75,38.67,99.28,9.61,y-.54,y,milk,milk,
    y===5.25?[hole]:[])
  plantedRoof(s,716.75,38.67,99.28,9.61,14.69)
  for(const h of [5.25,10.12])clearRail(s,panes,[667.13,33.739],[766.329,33.739],h)
  const e=edge(s,[766.21,33.86],[667.23,33.86])
  // Slim copper screens hang below the landing, exposing the first
  // treads below. The upper tier has clear balustrades and no screen.
  const n=222
  for(let i=0;i<n;i++){
    const x=e.w*(i+.5)/n
    e.l.panel([x,.117],[x,.491],3.348,9.594,i%3?0x8c4d3d:0x834034)
    e.bar(x-.049,x+.047,3.348,9.594,0xa0553d,.062,.474)
  }
  for(const y of [3.672,5.187,9.297])e.bar(0,e.w,y,y+.053,0x724435,.114,.296)
  e.bar(0,e.w,9.488,10.237,milk,.084,.526)
  e.bar(0,e.w,14.064,14.788,milk,.526,.314)
  e.bar(0,e.w,14.772,15.524,0xb6b8c0,.441,.395)
  e.bar(0,e.w,15.486,15.583,metal,.497,.394)
  stair(s,701.231,37.05,.21,5.05,10.86,2.41,0,milk)
  const [x,X,z,Z]=hole
  for(const v of [z,Z])clearRail(s,panes,[x-.081,v],[X,v],5.25)
  clearRail(s,panes,[x-.081,z],[x-.081,Z],5.25)
  k.passage('East lawn · gallery stairs',g.q(698.687,37.05,.143),
    s.q(701.106,37.05,.326),s.q(701.249,37.05,.384),s.q(712.063,37.05,5.26),
    s.q(713.553,37.05,5.264),s.q(715.845,36.942,5.264))
  boards(s)
  entranceGlass(k,panes,'East lawn · glass along teaching gallery')
}
