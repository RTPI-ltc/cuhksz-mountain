// The fence follows a retaining wall. Behind it the ground rises again
// to the return staircase. This is independent of the drive's road level.
import {site,between} from './site.js'
import {beam,column} from './spatial.js'
import {turf} from './grade.js'
import {groundcover} from './border.js'
import {flowers} from './horticulture.js'
import {parkedBikes} from './bike-park.js'
import {kerb} from './north-ramp.js'

const limit=x=>Math.max(0,Math.min(1,x))
const mix=(a,b,t)=>a+(b-a)*t
// x, wall toe z, rail datum, and the independent level by the wall of A.
// The far end turns away from the asphalt, and runs out into the grass
// of the last residence. The last row also closes the end of the bank.
const wall=[[5.332,71.869,84.297,91.684],[8.977,71.025,84.271,92.954],[14.531,69.862,84.156,94.527],
  [18.926,68.884,84.038,94.862],[24.957,67.333,83.881,94.784],[28.733,66.335,83.768,93.371],
  [31.352,65.851,83.626,92.827],[41.184,65.012,83.176,91.834],[54.163,63.684,82.448,90.236],
  [60.41,62.986,81.212,89.71],[64.612,61.131,79.89,88.457],[69.357,58.266,76.27,86.712]]
function earth(k,g,grid){
  const top=(x,z)=>{
    const i=x>=wall.at(-1)[0]?wall.length-1:Math.max(1,wall.findIndex(a=>a[0]>=x))
    const A=wall[i-1],B=wall[i]
    const [,outer,y,back]=between(A,B,limit((x-A[0])/(B[0]-A[0])))
    const t=limit((outer-z)/(outer-52.778))
    // The raised lawn stops at the planter beside the A basement.
    // Do not continue the crest under the paving against the windows.
    const base=mix(y,back,t*t*(2-t))-.04+Math.sin(t*Math.PI)*.369
    const apron=limit((x-31.352)/3.24)*limit((52.778-z)/4.583)
    return mix(base,Math.min(base,91.686),apron)
  }
  const f=site(k,grid,top)
  for(let j=1;j<wall.length;j++){
    const a=wall[j-1],b=wall[j]
    const q=(i,t)=>{
      const [x,z]=between(a,b,i)
      return [x,mix(52.778,z,t)]
    }
    const count=Math.ceil((b[0]-a[0])/2.06)
    for(let i=0;i<count;i++)for(let m=0;m<8;m++){
      const u=i/count,v=(i+1)/count,c=m/8,d=(m+1)/8
      const p=[q(u,c),q(u,d),q(v,d),q(v,c)]
      turf(k,p.map(a=>f.q(...a)),p,0xe4e9c8)
    }
    // Behind the return landing, turn the lawn towards the lower wall.
    // Keep the high vents exposed and bury the concrete plinth.
    if(a[0]>=28.733)for(let i=0;i<8;i++){
      const X=mix(a[0],b[0],i/8),U=mix(a[0],b[0],(i+1)/8)
      const P=[[X,44.51],[X,48.167],[U,48.167],[U,44.51]]
      const slope=[[X,48.167],[X,52.778],[U,52.778],[U,48.167]]
      turf(k,slope.map(p=>f.q(...p)),slope,0xe1e7c1)
      turf(k,P.map(p=>f.q(...p)),P,0xe1e7c1)
    }
  }
  // Stone cheek on the side of the steps. The guard continues around
  // the corner and along the crest of the planted panels.
  for(let j=0;j<12;j++){
    const a=[5.329,71.87-j*1.586],b=[5.329,71.87-(j+1)*1.586]
    const T=f.q(...a),U=f.q(...b)
    k.art.skin('basalt',[g.q(...a,-.462),g.q(...b,-.462),U,T],1.586,T[1]-g.y(...a)+.413,0xc9cbcf)
    f.rail(a,b,-.032,1.176,0x8d9892,1.59)
  }
  for(let i=1;i<wall.length;i++){
    const a=wall[i-1].slice(0,2),b=wall[i].slice(0,2)
    const L=k.dist(a,b),N=Math.ceil(L/.742)
    const base=(v,off)=>g.q(...v,off),high=(v,off)=>f.q(...v,off)
    for(let j=0;j<N;j++){
      const p=between(a,b,j/N),q=between(a,b,(j+1)/N)
      const H=high(p,0)[1]-base(p,0)[1]
      if(H<.384)continue
      const quad=[base(p,-.08),base(q,-.08),high(q,.043),high(p,.043)]
      const light=Math.sin((p[0]+p[1]*.24)*.98)+.33*Math.cos(2.7*p[0])>.083
      k.art.skin(light?'sedum':'hedge',quad,L/N,H,light?0xeaf477:0xcded83)
      beam(k,base(p,.022),high(p,.08),.037,.031,0x797e61)
      for(let m=0;m<17;m++){
        const t=((j*33+m*26)%41)/41,v=between(p,q,t)
        const y=H*(.19+.753*((m*19+j*37)%51)/51)
        const c=light?(m%3?0xb6ce59:0xd2db67):(m%3?0x779137:0x97ad37)
        k.triangle(g.q(v[0]-.106,v[1]+.086,y),g.q(v[0]+.119,v[1]+.075,y+.075),
          g.q(v[0]-.041,v[1]+.164,y-.21),c)
      }
    }
    f.rail(a,b,.016,1.15,0xa8afa8,1.442)
    for(let j=0;j<N*3;j++){
      const p=between(a,b,j/(N*3))
      f.post(...p,.026,.028,.015,1.148,0x979f94)
    }
    beam(k,high(a,.027),high(b,.027),.243,.102,0xacaea2)
    g.kerb(a,b,.384,.021,.311,0x868786,0xc8ccba)
  }
  for(const [x,z,r] of [[8.84,61.75,2.237],[15.04,57.82,3.17],[17.69,65.371,2.085],
    [23.216,59.346,3.54],[29.91,61.385,2.633],[32.71,54.34,3.09],[32.573,59.153,1.925],
    [34.167,52.267,.895],[36.963,51.393,.784],[40.006,56.034,2.046],[47.37,58.491,1.342],[51.863,52.514,.968],[58.167,53.553,1.264]]){
    f.tree(x,z,r,.37+Math.sin(x)*.18,2,-.127)
  }
  // VR 278r. A narrow stone apron and a raised flower border are
  // visible between the full-height glazing and the sloping lawn.
  const trim=site(k,grid,91.76)
  trim.post(41.137,45.646,12.748,2.408,-1.464,.083,0x787572)
  trim.patch(41.137,45.649,12.746,2.408,'northPavers',.112)
  trim.post(38.426,46.871,7.324,.611,-.914,.401,0x73726d)
  trim.patch(38.426,46.871,7.279,.548,'lawn',.417)
  for(let j=0;j<6;j++){
    groundcover(trim,35.436+1.196*j,46.873,1.203,.528,.346,13,.438)
    flowers(trim,35.436+1.196*j,46.866,1.109,.491,.654,14,[0xbc422e,0xba413b,0xff7e69])
  }
  // The directory photograph looks along the paving at an open
  // rail on the east side of this bed and across to the red courts.
  trim.rail([42.062,46.774],[47.459,46.774],.103,.442,0x626b67,.956)
  for(let i=0;i<43;i++)trim.post(42.097+.125*i,46.767,.024,.023,.097,.533,0x495652)
  trim.rail([47.459,46.774],[47.459,44.529],.112,1.076,0x718384)
  for(let j=0;j<15;j++){
    const x=6.867+3.465*j,z=68.231-.218*x-1.139*Math.sin(j*3.89)
    groundcover(f,x,z,2.683,1.871,.711+.193*(j%3),9,-.122)
  }
}
function paving(k,g){
  const points=wall.map(([x,z])=>[x,z])
  const bed=[[5.312,78.303],[12.865,74.462],[25.136,70.858],[35.124,69.681],[41.142,69.168],
    [52.126,67.981],[60.511,67.316],[65.016,66.998],[69.591,66.37]]
  const sidewalk=[...points,...bed.slice().reverse()]
  g.fill(sidewalk,'granite',.217,0xcfcabe)
  const inset=points.map(([x,z])=>[x,z+.599])
  g.path(inset,.264,'grill',.242)
  const road=bed.map(([x])=>[x,kerb(Math.min(28,x))-.131*Math.max(0,x-28)+Math.min(.36,.024*Math.max(0,x-10))])
  g.fill([...bed,...road.slice().reverse()],'lawn',.179,0xe8d2a4)
  for(let i=1;i<road.length;i++){
    const a=road[i-1],b=road[i]
    g.kerb(a,b,.197,.123,.274,0x999a9a,0xc9c5ba)
    g.kerb(bed[i-1],bed[i],.126,.156,.273,0xc2c1ba)
    const n=Math.round(k.dist(a,b)/2.347)
    for(let j=0;j<=n;j++)g.stripe(between(a,b,j/n),between(bed[i-1],bed[i],j/n),.21,'granite',.216)
  }
  // 182 shows bikes beside the first stretch of wall, under the rail.
  // Trees and their green braces sit in the strip between kerb and paving.
  parkedBikes(g,[8.916,72.173],[23.915,68.692],17,.221,22,[2,7,9,14])
  parkedBikes(g,[27.361,67.894],[39.665,66.678],15,.221,4,[3,4,8,12])
  for(let i=1;i<road.length;i++){
    const [x,z]=between(road[i],bed[i],.54)
    const radius=1.647+(i%3)*.316
    g.tree(x,z,radius,.467+.106*i,3,.148)
    for(const j of [-1,1]){
      beam(k,g.q(x+j*.627,z,.151),g.q(x+j*.031,z,1.826),.049,.047,0x328474)
      beam(k,g.q(x,z+j*.603,.151),g.q(x,z+j*.032,1.826),.054,.051,0x38886f)
    }
    groundcover(g,x,z,1.426,1.498,.223,7,.146)
  }
  for(const x of [8.297,34.271,60.321]){
    const z=kerb(Math.min(28,x))-.131*Math.max(0,x-28)-6.231
    column(g,x,z,.061,.087,5.336,0xa8aaac,10,.046)
    column(g,x,z,.108,.082,.461,0x8d9091,8,.087)
    column(g,x,z,.264,5.303,5.426,0xd6d6cd,12,.296)
    column(g,x,z,.306,5.425,5.497,0x77797a,12,.243)
  }
}
export function minervaSlope(k,g,grid){
  earth(k,g,grid)
  paving(k,g)
  k.flush('Minerva · planted retaining wall, footpath and garden above the road')
}
