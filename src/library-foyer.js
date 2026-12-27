// Principal public spaces of the first three levels. The common core
// follows the lower garden. The entrance stair, gallery and end carrels
// follow the rotated glazed facade (library plan and VR views 112–118).
import {metal,edge,frame} from './envelope.js'
import {wall,lights} from './sports-fixtures.js'
import {floor,levels} from './library-plan.js'
import {ivory,oak,shelf,stacks,readingTable,teaTable,liftBank} from './library-fixtures.js'
import {arrayLights} from './library-reading.js'
import {welcome} from './library-lobby.js'
import {commons} from './library-commons.js'
import {winterGarden} from './library-winter.js'
import {firstBridge} from './library-bridge.js'
import {rearReading} from './library-hall.js'
import {foyerArt} from './library-art.js'

function groupWork(s,panes,x,z,count,w,H,start){
  const d=4.729
  wall(s,[x,z-d],[x+w*count,z-d],.146,0,H)
  for(let j=0;j<=count;j++){
    const X=x+j*w
    wall(s,[X,z-d],[X,z],.104,0,H)
    if(j===count)break
    lights(s,panes,[X,z],[X+w-1.312,z],3,.014,2.715,.061,metal,false)
    wall(s,[X,z],[X+w,z],.144,2.704,H,ivory)
    const e=edge(s,[X,z],[X+w,z])
    e.bar(w-1.367,w,2.309,2.749,frame,.14,-.064)
    e.sign(w-1.331,w-.075,2.349,2.639,String(start+j),'',{fg:'#fff8dc',bg:'#5d3861',font:'600'},.143)
    e.bar(w-1.342,w-1.261,0,2.73,frame,.231,-.127)
    e.panel(.094,w-1.366,1.013,1.149,0xe2dbd3,.045)
    const centre=X+w-.686
    s.k.threshold(s.q(centre,z+.092,.012),s.angle,1.146)
    s.k.passage('Library · seminar '+(start+j),s.q(centre,z+.832),s.q(centre,z-1.063))
    readingTable(s,X+w*(w<4?.349:.465),z-d*.503,w<4?1:2)
    s.diffuser(X+w*.465,z-d*.503,H-.149,1.763,.344,3.536,H+.18,1.131)
  }
}

function second(s,l,panes){
  const g=floor(s,1),e=floor(l,1),H=levels[2]-levels[1]-.373
  const {k}=g
  welcome(g,e,panes)
  groupWork(g,panes,402.16,-77.551,3,5.841,H,210)
  stacks(g,407.478,-73.589,4.186,6,2.131,0,'',6)
  shelf(g,[423.486,-76.373],[423.486,-67.798],7)
  for(const x of [404.717,411.193,417.66]){
    readingTable(g,x,-66.931,4)
  }
  for(const z of [-76.948])readingTable(g,428.872,z,4)
  for(const x of [12.341,18.388,23.083])for(const z of [-5.931,-11.169,-16.41]){
    if(z<-16&&x<15)continue
    teaTable(e,x,z,.2*x,x>17?0xb65532:0x9ea444)
  }
  shelf(e,[10.176,-9.459],[10.176,-16.519],7)
  arrayLights(e,H,12.362,-20.348,3,5,4.589,3.875)
  // Cross the service aisle and approach the first stair from either
  // entrance. The verification route deliberately avoids the open well.
  k.passage('Library · 2F stair transfer',e.q(28.41,-36.009),e.q(24.469,-36.014),
    e.q(24.469,-23.149),e.q(28.41,-23.907),e.q(31.752,-23.941))
  k.passage('Library · reference collections',e.q(24.469,-23.149),e.q(24.47,-26.337),e.q(24.499,-29.037),g.q(438.732,-63.493),
    g.q(430.642,-62.767),g.q(416.933,-63.375))
  k.flush('University Library · check-in, reading area and reference collection')
}
function third(s,l,panes){
  const g=floor(s,2),e=floor(l,2),H=levels[3]-levels[2]-.376
  const {k}=g
  foyerArt(e)
  winterGarden(g,panes)
  rearReading(g,panes)
  firstBridge(s)
  for(const x of [404.921,410.614,416.377])readingTable(g,x,-67.531,4)
  shelf(g,[401.649,-75.704],[401.649,-67.04],8)
  for(const x of [12.546,18.337,23.77]){
    for(const z of [-5.938,-10.744,-15.507])readingTable(e,x,z,4)
  }
  for(const x of [47.229,53.073])for(const z of [-23.059,-28.672])readingTable(e,x,z,4)
  for(const x of [18.376,23.703]){
    for(const z of [-22.294,-28.097])if(x>19||z>-26)readingTable(e,x,z,4)
  }
  arrayLights(g,H,403.037,-75.537,6,4,4.39,3.252)
  arrayLights(g,H,410.017,-60.775,2,2,4.817,4.79,1)
  arrayLights(e,H,10.577,-30.776,5,7,4.313,4.22,0,(x,z)=>z<-26&&x<19)
  arrayLights(e,H,45.537,-31.396,4,3,3.423,3.887)
  arrayLights(e,H,32.175,-35.969,4,1,3.047,3.715,1)
  k.passage('Library · 3F crossing to book hall',e.q(31.752,-36.009),e.q(28.47,-36.48),
    e.q(25.423,-36.48),e.q(25.423,-32.393),g.q(438.178,-65.206),g.q(427.865,-64.118),g.q(427.352,-60.584))
  k.passage('Library · terrace reading room',e.q(28.47,-36.48),g.q(438.989,-73.378),g.q(436.644,-73.337),
    g.q(433.518,-73.547),g.q(430.875,-72.972))
  k.passage('Library · 3F study hall to book bridge',g.q(422.73,-77.539),g.q(422.525,-68.428),g.q(422.36,-64.227),
    g.q(427.865,-64.118))
  k.flush('University Library · glass reading terrace and oak desks')
}
export function libraryRooms(s,l,panes){
  for(let i=0;i<6;i++)liftBank(floor(s,i),i,levels[i+1]-levels[i]-.297)
  s.k.flush('University Library · core')
  commons(s,l,panes)
  second(s,l,panes)
  third(s,l,panes)
}
