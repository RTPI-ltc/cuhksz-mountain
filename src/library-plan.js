// Elevations from the sections. The entrance wing turns away from
// the lower-campus grid. Only the main stair uses that second frame.
import {site,pi} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {pivot} from './teaching-halls.js'
import {beam} from './spatial.js'
import {lights} from './sports-fixtures.js'

export const levels=[-2.181,2.796,8.106,14.236,18.848,23.435,27.94]
export const floor=(s,i)=>site(s.k,[...s.p(0,0),s.angle],s.y(0,0)+levels[i])
export const inside=(s,x,z,h=0,yaw=0)=>site(s.k,[...s.p(x,z),s.angle+yaw],s.y(x,z)+h)
export const onGrid=(s,l)=>([x,z])=>s.uv(l.p(x,z))
export const box=(x,X,z,Z)=>[[x,z],[x,Z],[X,Z],[X,z]]
const well=[[401.136,-85.439],[399.943,-64.46],[407.635,-64.057],[407.68,-53.963],[426.32,-53.963],
  [431.58,-53.963],[440.95,-54.672],[445.37,-57.821],[455.13,-62.399],[464.46,-72.025],[464.584,-82.183],
  [456.14,-84.974],[443.6,-79.44],[436,-81.5],[426.002,-85.63],[419.67,-82.31]]
const forecourt=[...well.slice(0,3),[407.68,-53.963],[406.731,-53.963],[406.731,-45.293],[432.691,-45.293],
  [432.691,-53.963],[431.58,-53.963],...well.slice(6)]
// The upper bridge fans out towards the east. Two separate holes leave a
// load-bearing strip between them. Its ends open into the book wall.
export const eastArc=(t,d=0)=>[429.179+(16.21+d)*Math.sin(.835*t),-45.758-(16.21+d)*Math.cos(.835*t)]
export const arcBand=(d=0,n=15)=>Array.from({length:n+1},(_,j)=>eastArc(j/n,d))
export const westHole=[[415.496,-61.968],[415.496,-53.438],[424.887,-53.438],[426.62,-61.968]]
export const eastHole=[...arcBand(),...arcBand(-8.53).reverse()]
export const westReading=[[408.14,-102.88],[407.511,-84.138],[424.508,-83.037],[426.783,-101.404]]
export const eastReading=[[461.42,-89.879],[472.734,-77.859],[480.733,-81.45],[467.201,-96.863]]
const roofLight=[[405.9,-67.58],[421.85,-67.27],[439.76,-67.06],[452.97,-54.46],
  [445.24,-47.32],[435.91,-56.08],[421.441,-57.02],[405.51,-57.3]]

export function libraryDecks(s,l,bottom,top,panes){
  const toMain=onGrid(s,l)
  const stone=0xe4dfd5
  piercedPlan({...s,landscaped:true},box(383.128,485.149,-99.42,-30.892),[forecourt],.034,'limestone',.33,stone,0xf5f5f4)
  const first=floor(s,0)
  piercedPlan(s,well,[],levels[0],'carpet',.247,stone,0xffebce)
  for(let j=0;j<well.length;j++){
    if(j===3)continue
    const e=edge(first,well[j],well[(j+1)%well.length])
    e.bar(-.057,e.w+.057,-.343,4.736,milk,j===2?.169:.211,-.143)
    e.panel(.02,e.w-.02,.055,3.97,j===2||j===4?'oakDeck':0xf3efe6,-.15)
  }
  // The seating stair in the tall entrance hall and the short stair to
  // the lower foyer occupy different bays.
  const h1=box(26.83,29.99,-34.924,-25.387).map(toMain)
  const h2=box(29.58,43.599,-34.924,-15.231).map(toMain)
  piercedPlan(s,bottom,[h1],levels[1],'polished',.373)
  piercedPlan(s,bottom,[h2],levels[2],'carpet',.373)
  for(let i=3;i<6;i++){
    const voids=[westHole,eastHole]
    if(i===4)voids.push(westReading)
    if(i===5)voids.push(eastReading)
    piercedPlan(s,top,voids,levels[i],'carpet',.376)
  }
  piercedPlan(s,top,[roofLight],levels[6],'roof',.304)
  // At the inside elbow the lower wing extends past the reading floors.
  // The edge of its high glass ceiling follows the folded outer skin.
  const trapezoid=[[396.58,-64.584],[396.977,-64.565],[397.107,-67.123]]
  const lip=[[467.659,-66.621],[468.762,-69.594],[467.84,-68.371],[466.819,-66.814],[465.93,-65.228],[465.82,-64.993]]
  for(const P of [trapezoid,lip])piercedPlan(s,P,[],14.19,'roof',.345)
  const index=top.findIndex(([x])=>Math.abs(x-425.781)<.00001)
  const path=[[426.471,-86.191],...top.slice(index-18,index+1).reverse(),[447.857,-82.062]]
  const back=[[426.471,-86.191],[439.096,-82.147],[443.677,-79.747],[447.857,-82.062]]
  const rear=x=>{
    let ix=1
    while(ix<back.length-1&&x>back[ix][0])ix++
    const [a,h]=back[ix-1],[b,H]=back[ix]
    return [x,h+(H-h)*(x-a)/(b-a)]
  }
  const p=(a,h=13.88)=>s.q(...a,h)
  const trim=(a,b,h,r,c=milk)=>beam(s.k,p(a,h),p(b,h),r,r,c)
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],u=rear(a[0]),v=rear(i===path.length-1?b[0]-.153:b[0])
    if(i===1)continue
    const A=i===2?back[0]:u
    const t=(P,Q,d)=>P.map((x,j)=>x+(Q[j]-x)*d)
    // A slight overlap hides the joint against each side of the reveal.
    panes.push([p(a),p(b),p(v),p(A)])
    for(const d of [.04,.324,.694,.958])trim(t(a,A,d),t(b,v,d),13.796,.132)
    if(i%2===0){
      trim(a,A,13.675,.243)
      trim(a,A,13.502,.058,0x8d3437)
    }
    trim(a,b,13.88,.163)
  }
  trim(path[1],back[0],13.783,.218)
  for(let i=1;i<back.length;i++)trim(back[i-1],back[i],13.767,.268)
  s.k.flush('University Library · six floors, sunken vestibule and gallery openings')
}

// The two glazed doors lie in different facade frames and on separate levels.
export function libraryDoor(s,panes,x,z,y,left,right,h){
  const P=inside(s,x,z,y,pi)
  pivot(P,panes,true)
  const g=(u,v,a,b,n,rail=true)=>lights(P,panes,[x-u,0],[x-v,0],n,a,b,.098,frame,rail)
  g(left,x-2.021,0,3.276,Math.round((x-left-2.021)/1.751))
  g(x+2.021,right,0,3.276,Math.round((right-x-2.021)/1.751))
  const tall=h-y>6,top=tall?4.7:h-y
  g(left,right,3.276,top,Math.round((right-left)/1.889),false)
  if(tall)g(left,right,top,h-y,Math.round((right-left)/1.889),false)
  P.post(0,.087,4.187,.63,-.22,.012,metal)
  P.patch(0,1.342,3.836,2.288,0x565356,.023)
  P.post(0,-.205,6.992,.256,3.402,4.13,frame)
  P.k.passage(tall?'Library · front gate':'Library · court gate',P.q(0,-1.128),P.q(0,0,.04),P.q(0,2.94))
}
