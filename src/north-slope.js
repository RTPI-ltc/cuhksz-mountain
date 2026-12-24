// The fence follows a retaining wall. Behind it the ground rises again
// to the return staircase. This is independent of the drive's road level.
import {site,between} from './site.js'
import {beam,column} from './spatial.js'
import {turf} from './grade.js'
import {groundcover} from './border.js'
import {kerb} from './north-ramp.js'

const limit=x=>Math.max(0,Math.min(1,x))
const mix=(a,b,t)=>a+(b-a)*t
const wall=[[5.332,71.869,88.005,91.684],[8.977,71.025,87.984,92.954],[14.531,69.862,88.193,94.527],
  [18.926,68.884,88.448,94.862],[24.957,67.333,88.52,94.784],[28.733,66.335,88.468,93.371],
  [31.352,65.684,88.417,92.827],[41.184,63.135,88.49,92.516],[54.163,59.243,87.831,91.814],
  [60.41,57.725,86.872,90.483],[64.612,56.234,85.095,85.059]]
function earth(k,g,grid){
  const top=(x,z)=>{
    const i=Math.max(1,wall.findIndex(a=>a[0]>=x))
    const A=wall[i-1],B=wall[i]
    const [,outer,y,back]=between(A,B,limit((x-A[0])/(B[0]-A[0])))
    const t=limit((outer-z)/(outer-52.859))
    return mix(y,back,t*t*(2-t))-.04+Math.sin(t*Math.PI)*.369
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
    if(a[0]>=28.733)for(let i=0;i<3;i++){
      const X=mix(a[0],b[0],i/3),U=mix(a[0],b[0],(i+1)/3)
      const P=[[X,44.51],[X,52.778],[U,52.778],[U,44.51]]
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
      const quad=[base(p,.112),base(q,.112),high(q,.043),high(p,.043)]
      const light=(j+i*7)%5<2
      k.art.skin(light?'sedum':'hedge',quad,L/N,H,light?0xe6f0c6:0xf4f7a7)
      beam(k,base(p,.022),high(p,.08),.037,.031,0x797e61)
      for(let m=0;m<5;m++){
        const t=((j*33+m*26)%41)/41,v=between(p,q,t)
        const y=H*(.19+.753*((m*19+j*37)%51)/51)
        const c=light?0xa6b94f:0x688739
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
    [23.216,59.346,3.54],[29.91,61.385,2.633],[32.71,54.34,3.09],[38.613,59.483,2.492],
    [41.856,51.976,3.727],[48.88,56.965,3.118],[52.252,50.769,2.764],[57.643,51.06,2.88]]){
    f.tree(x,z,r,.37+Math.sin(x)*.18,2,-.127)
  }
  for(let j=0;j<15;j++){
    const x=6.867+3.465*j,z=68.231-.218*x-1.139*Math.sin(j*3.89)
    groundcover(f,x,z,2.683,1.871,.711+.193*(j%3),9,-.122)
  }
}
function paving(k,g){
  const points=wall.map(([x,z])=>[x,z])
  const sidewalk=[...points,[64.63,59.647],[58.91,60.843],[35.118,67.665],[12.861,74.471],[5.312,78.318]]
  g.fill(sidewalk,'granite',.217,0xcfcabe)
  const inset=points.map(([x,z])=>[x,z+.599])
  g.path(inset,.264,'grill',.242)
  const bed=[[5.312,78.303],[12.865,74.462],[35.124,67.649],[58.917,60.84],[64.621,59.641]]
  const road=bed.map(([x])=>[x,kerb(x)+Math.max(0,Math.min(.653,(x-10)*.021))])
  g.fill([...bed,...road.slice().reverse()],'lawn',.179,0xe8d2a4)
  for(let i=1;i<road.length;i++){
    const a=road[i-1],b=road[i]
    g.kerb(a,b,.197,.123,.274,0x999a9a,0xc9c5ba)
    g.kerb(bed[i-1],bed[i],.126,.156,.273,0xc2c1ba)
    const n=Math.round(k.dist(a,b)/2.347)
    for(let j=0;j<=n;j++)g.stripe(between(a,b,j/n),between(bed[i-1],bed[i],j/n),.21,'granite',.216)
  }
  for(const x of [7.11,12.282,17.471,26.549,31.861,43.216,52.5]){
    const z=kerb(x)-3.084
    groundcover(g,x,z,2.768,2.928,.584,9,.174)
  }
  for(const x of [8.297,34.271,60.321]){
    const z=kerb(x)-6.231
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
