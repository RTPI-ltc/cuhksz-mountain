// Estimate the timber loop and three landings on the wooded pond. Keep
// the deck clear of both water and hill, with one profile for both edges.
import {site,between,signs} from './site.js'
import {beam} from './spatial.js'
const timber=0x614835,fascia=0x704f3b,rim=0x997558,post=0x514439
const origin=[0,0,0]
function stations(k,P,closed,width){
  const nodes=[],n=P.length-Number(!closed)
  let length=0
  for(let i=0;i<n;i++){
    const a=P[i],b=P[(i+1)%P.length],d=k.dist(a,b)
    if(d<.028)continue
    const parts=Math.ceil(d/1.77)
    for(let j=0;j<parts;j++)nodes.push({p:between(a,b,j/parts),t:length+d*j/parts})
    length+=d
  }
  if(!closed)nodes.push({p:P.at(-1),t:length})
  const N=nodes.length
  for(let i=0;i<N;i++){
    const node=nodes[i],p=node.p
    const a=nodes[i?i-1:closed?N-1:0].p,b=nodes[i<N-1?i+1:closed?0:i].p
    const f=Math.atan2(b[1]-a[1],b[0]-a[0])
    node.side=signs.map(j=>k.point(...p,0,j*width/2,f))
    node.angle=f
    node.y=Math.max(...[...node.side,p].map(q=>k.at(...q)))
  }
  if(closed)nodes.push({...nodes[0],t:length})
  return nodes
}

function draw(k,nodes,masonry,cuts){
  let before
  const handrail=([a,b])=>beam(k,a,b,.096,.089,rim)
  for(let j=0;j<nodes.length;j++){
    const n=nodes[j],prev=nodes[j-1]
    const point=(m,h=0)=>k.lift(n.side[m],n.y+h)
    const dry=masonry&&j>=nodes.length-2
    const gaps=cuts.map(c=>k.dist(n.p,c))
    const gap=dry||gaps.some(d=>d<2.14)
    const rimPos=[point(0),point(1)]
    const rails=[0,1].map(m=>[point(m,.39),point(m,.717),point(m,1.094)])
    for(const m of [0,1]){
      const q=n.side[m]
      if(!gap&&j<nodes.length-1)k.box(...q,.118,.123,n.angle,n.y-.289,n.y+1.116,post,rim)
      if(j%2===0)k.box(...between(q,n.p,.163),.228,.209,n.angle,k.at(...q)-.9,n.y-.11,0x796d5d)
      if(!prev)continue
      const p=prev.side[m]
      k.quad(k.lift(p,prev.y-.239),point(m,-.239),point(m),before.rimPos[m],fascia)
      if(!gap&&!before.gap){
        beam(k,point(m,.036),before.rimPos[m],.164,.091,timber)
        for(const h of [0,1])beam(k,before.rails[m][h],rails[m][h],.053,.072,post)
        handrail([before.rails[m][2],rails[m][2]])
      }
    }
    if(prev){
      k.art.floor(masonry?'granite':'deck',[...before.rimPos,rimPos[1],rimPos[0]],
        [[0,prev.t],[2.64,prev.t],[2.64,n.t],[0,n.t]],masonry?0xded2c6:0xe9dfda,true)
    }
    before={rimPos,gap,rails}
  }
}

export function boardwalk(k,r,level){
  const P=r(1202300522).slice(0,-1)
  const nodes=stations(k,P,true,2.64),length=nodes.at(-1).t
  // Two terrestrial approaches and a short landing from the low side.
  const paths=[r(1202300524),r(1202300525),[...r(1202300526)].reverse()]
  const cuts=paths.map(p=>p[0])
  const upper=nodes.map(n=>Math.max(level+.56,n.y+.25))
  // A circular envelope avoids a hinge at the map's closing vertex.
  for(const n of nodes){
    n.y=Math.max(...nodes.map((m,j)=>{
      const d=Math.abs(n.t-m.t)
      return upper[j]-Math.min(d,length-d)*.096
    }))
  }
  const register=(name,row)=>k.passage(name,...row.map(n=>k.lift(n.p,n.y)))
  draw(k,nodes,false,cuts)
  register('Valley pond · timber circuit',nodes)
  for(const [i,P] of paths.entries()){
    const row=stations(k,P,false,2.16)
    const start=nodes.find(n=>k.dist(n.p,P[0])<.18)
    const stop=row.at(-1),end=k.at(...stop.p)+.211
    for(let j=0;j<row.length;j++){
      const n=row[j],t=n.t/stop.t
      n.y=Math.max(start.y*(1-t)+end*t,n.y+.161)
    }
    row[0].y=start.y;stop.y=end
    for(let i=row.length-2;i>0;i--){
      const a=row[i],b=row[i+1]
      a.y=Math.max(a.y,b.y-(b.t-a.t)*.186)
    }
    draw(k,row,true,[P[0]])
    register('Valley pond · approach '+(i+1),row)
  }
  // Reed tufts stand on short piles beyond the pedestrian line.
  const s=site(k,origin,level)
  for(let j=1;j<nodes.length;j+=3){
    const n=nodes[j]
    if(cuts.some(p=>k.dist(n.p,p)<3.68))continue
    const p=k.point(...n.p,0,2.22,n.angle)
    if(k.at(...p)>level-.18)continue
    for(let i=0;i<5;i++){
      const a=i*2.391,x=p[0]+.43*Math.cos(a),z=p[1]+.43*Math.sin(a),h=.31+.277*Math.cos(j*.43+i)
      k.triangle(s.q(x-.16,z,-.061),s.q(x+.13,z,-.062),
        s.q(x+.14*Math.sin(a),z+.217,h),i%2?0x557139:0x8d993a)
    }
  }
}
