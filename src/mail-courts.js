// Upper-campus aerials 181 / 182. One net court, a basketball key and
// backboards, with a double row of high wire panels separating them.
import {site,between} from './site.js'
import {museFrame} from './streetscape.js'
import {turf} from './grade.js'
import {gateFrame} from './stone-gate.js'
import {groundcover} from './border.js'

const H=81.253
export function mailCourts(k,g,courtSite){
  const s=site(k,museFrame,H),gate=site(k,gateFrame)
  const left=110.718,right=154.351,front=-128.926
  const platform=[[left,front],[left,-89.14],[right,-89.14],[right,front]]
  s.base(platform,-10.117,.062,0x817d75,0xbfbfb7)
  s.fill(platform,'ash',.119,0xe3d6bd)
  k.region?.(s,platform,[],.119)
  courtSite(museFrame,122.536,-109.731,36.19,18.24,H,'tennis',0xbc5752,0x8eac7a)
  courtSite(museFrame,141.668,-109.731,36.19,18.84,H,'basketball',0xc4514e,0x479e7b)
  // Path at the service end of the two courts, including the yellow
  // pavers and the shallow steps from the car park.
  const edgeZ=-89.161
  for(let i=0;i<5;i++){
    const z=edgeZ+i*.452,y=.117+i*.181
    s.post(132.49,z,43.541,.461,-.79,y-.013,0x989287)
    s.patch(132.49,z,43.54,.458,'granite',y)
    for(let j=0;j<8;j++)s.patch(113.476+j*5.398,z,.687,.455,'sand',y+.014,0xe5b868)
  }
  for(const x of [110.917,153.718])s.patch(x,-109.589,.363,38.31,'guideBrick',.167)
  // The ground drops away from the far baseline. Clad the retaining
  // plinth behind a continuous planted bank ending at the lower path.
  const p=(x,t)=>{
    const end=gate.uv(s.p(x,front))
    // Widen around the three yellow meal cabinets, behind the left pier.
    const verge=Math.max(0,Math.min(1,(end[1]+18.6)/18.4))
    const toe=s.uv(gate.p(-8.09-4.672*verge,end[1]-.57))
    return between([x,front],toe,t)
  }
  const y=(x,t)=>{
    const a=H+.106,b=g.y(...p(x,1))+.033
    return a+(b-a)*(t*t*(3-2*t)*.55+.45*t)
  }
  const n=38
  for(let i=0;i<n;i++){
    const x=left+(right-left)*i/n,u=left+(right-left)*(i+1)/n
    for(let j=0;j<7;j++){
      const t=j/7,v=(j+1)/7
      const P=[[x,t],[x,v],[u,v],[u,t]]
      const uv=P.map(([a,b])=>p(a,b))
      const pts=P.map(([a,b],h)=>g.q(...uv[h],y(a,b)-g.y(...uv[h])))
      turf(k,pts,uv,0xc7d294)
    }
    if(i%4===0){
      const t=(i>24?.918:.832)+.024*Math.sin(i*4.132),pt=p(x,t)
      const trees=site(k,museFrame,Math.max(y(x,t),g.y(...pt))-.172)
      trees.tree(...pt,Math.min(i>24?2.996:3.333,1.993+i*.084)+.146*Math.cos(i),.464+.018*i,2,0)
    }
    for(const t of [.28,.58,.79]){
      const pt=p(x,t)
      const bed=site(k,museFrame,Math.max(y(x,t),g.y(...pt)))
      groundcover(bed,...pt,2.397,2.302,.755+.318*Math.sin(i),11,-.153)
    }
  }
  // Return the bank round the small exercise pad at the end fence.
  for(const [x,z,r] of [[107.63,-95.79,3.716],[107.138,-102.254,3.474],[106.454,-108.256,3.814],
    [105.911,-113.027,3.591],[106.513,-118.243,3.862],[107.21,-122.741,3.529],
    [104.674,-126.112,3.261],[159.437,-126.442,3.534],[157.243,-118.922,3.617],
    [157.736,-109.129,3.924],[157.655,-103.006,3.891],[155.996,-94.278,3.575]]){
    g.tree(x,z,r,.569+x*.002,3)
  }
  const far=[right,front]
  s.panel(far,[right,-89.216],-8.66,.114,'basalt',0xc8bdb0)
  for(const i of [0,1,2,3]){
    s.bench(152.664,-116.426+i*5.047,Math.PI/2,false)
    s.patch(152.673,-116.426+i*5.047,1.667,2.201,'granite',.153)
  }
  k.flush('Upper Gate · tennis, basketball and planted bank')
}
