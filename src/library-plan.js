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
export const westHole=[[415.496,-61.968],[415.496,-53.438],[425.984,-53.438],[426.349,-61.968]]
export const bridgeToe=[427.992,-53.438]
export const eastHole=[...arcBand(),...arcBand(-8.53).reverse(),bridgeToe,eastArc(0,-2.487)]
// The flights at the lift end change direction twice. The first and
// second bridges cross at opposite ends of the atrium. Align the guards
// with the actual slab cut rather than a repeated set of floor plates.
export const westRun=416.738
export const upperCurve=.302
export const studyGallery=box(425.181,437.243,-72.774,-63.036)
export const rareBridge=[[425.473,-61.968],[421.582,-53.438],[423.962,-53.438],[427.863,-61.968]]
export const bridgeBay=[.417,.669]
export function bookVoids(i){
  if(i===2)return [westHole,eastHole]
  const fan=(a,b)=>{
    const at=j=>a+(b-a)*j/12
    const row=d=>Array.from({length:13},(_,j)=>eastArc(at(j),d))
    return [...row(0),...row(-8.53).reverse()]
  }
  if(i===3){
    const [a,b]=bridgeBay
    return [[westHole[0],...fan(0,a),westHole[1]],fan(b,1)]
  }
  if(i===5)return [[westHole[0],...fan(0,1),westHole[1]],studyGallery]
  const [a,b,c,d]=rareBridge
  return [[westHole[0],westHole[1],b,a],[d,[d[0],-59.629],
    ...Array.from({length:5},(_,j)=>eastArc(upperCurve*j/4,-2.339)),...fan(upperCurve,1),
    ...Array.from({length:4},(_,j)=>eastArc(upperCurve*(3-j)/4,-8.53)),c]]
}
// The high stacks and the curtain wall rise past 5F. Only the other
// two sides are balconies. Keep the glazing and casework inside the slab.
export const giftOrigin=[415.82,-95.16,.078367]
export const giftFrame=s=>inside(s,giftOrigin[0],giftOrigin[1],0,giftOrigin[2])
export const westReading=[[-4.28,-9.042],[-4.28,11.684],[10.441,11.684],[10.441,-9.042]].map(
  ([u,v])=>[giftOrigin[0]+u*Math.cos(giftOrigin[2])-v*Math.sin(giftOrigin[2]),
            giftOrigin[1]+v*Math.cos(giftOrigin[2])+u*Math.sin(giftOrigin[2])])
export const eastReading=[[461.42,-89.879],[472.734,-77.859],[480.733,-81.45],[467.201,-96.863]]
// Service podium and the north wall of the reading room share an edge.
export const rearPodium=[[403.91,-102.74],[402.501,-95.422],[401.552,-88.562],
  [407.37,-86.533],[415.7,-85.63],[425.94,-86.355],[428.38,-101.35]]
// 3F glass roof and outdoor reading platform. Express both in a
// single frame so the door, glass line and deck share their endpoints.
export const winterOrigin=[436.341,-79.591,.30999]
export const winterFrame=s=>inside(s,...winterOrigin.slice(0,2),0,winterOrigin[2])
export const terraceRim=[[-10.372,-5.19],[-10.372,-11.682],[4.757,-11.682],[4.757,-5.19]]
const roofLight=[[405.9,-67.58],[421.85,-67.27],[439.76,-67.06],[452.97,-54.46],
  [445.24,-47.32],[435.91,-56.08],[421.441,-57.02],[405.51,-57.3]]

export function libraryDecks(s,l,bottom,top,panes){
  const toMain=onGrid(s,l)
  const stone=0xe4dfd5
  piercedPlan({...s,landscaped:true},box(383.128,485.149,-99.42,-30.892),[forecourt],.034,'limestone',.33,stone,0xf5f5f4)
  const first=floor(s,0)
  piercedPlan(s,well,[],levels[0],'libraryFelt',.247,stone,0xfff7de)
  for(let j=0;j<well.length;j++){
    if(j===3)continue
    const e=edge(first,well[j],well[(j+1)%well.length])
    e.bar(-.057,e.w+.057,-.343,4.736,milk,j===2?.169:.211,-.143)
    e.panel(.02,e.w-.02,.055,3.97,j===2||j===4?'libraryCork':0xf3efe6,-.15)
  }
  // The seating stair in the tall entrance hall and the short stair to
  // the lower foyer occupy different bays.
  const h1=box(26.83,29.99,-34.924,-25.387).map(toMain)
  const h2=box(26.177,43.599,-34.924,-13.679).map(toMain)
  piercedPlan(s,bottom.outline,[h1],levels[1],'libraryMarble',.373,stone,0xfff3d9)
  const garden=winterFrame(s)
  const outside=terraceRim.map(onGrid(s,garden)).reverse()
  const western=bottom.third.findIndex(([x,z])=>x===439.096&&z===-82.147)
  if(western<0)throw Error('Missing reading terrace')
  const third=bottom.third.slice()
  // The 3F reading room continues over the service podium. Leaving
  // the 2F rear edge here would put a wall across the reading desks.
  third.splice(western,3,...outside,[426.19,-86.281],rearPodium[6],...rearPodium.slice(0,2))
  piercedPlan(s,third,[h2,westHole,eastHole],levels[2],'carpet',.373)
  for(let i=3;i<6;i++){
    const voids=bookVoids(i)
    let outline=top
    if(i===4){
      // Use an open notch at the curtain wall. Even a thin web of slab
      // between this cut and the glazing would be visible from both sides.
      const start=top.findIndex(([x,z])=>x===428.305&&z===-103.35)
      if(start<0)throw new Error('Missing west window in the library outline')
      outline=[...top.slice(0,start+1),...westReading.slice().reverse(),...top.slice(start+5)]
    }
    if(i===5)voids.push(eastReading)
    piercedPlan(s,outline,voids,levels[i],'carpet',.376)
  }
  piercedPlan(s,top,[roofLight],levels[6],'roof',.304)
  // At the inside elbow the lower wing extends past the reading floors.
  // The edge of its high glass ceiling follows the folded outer skin.
  const trapezoid=[[396.58,-64.584],[396.977,-64.565],[397.107,-67.123]]
  const lip=[[467.659,-66.621],[468.762,-69.594],[467.84,-68.371],[466.819,-66.814],[465.93,-65.228],[465.82,-64.993]]
  for(const P of [trapezoid,lip])piercedPlan(s,P,[],14.19,'roof',.345)
  // Attach the roof directly to the folded ribbon overhead.
  const index=top.findIndex(([x])=>Math.abs(x-425.781)<.00001)
  const frame=top.slice(index-18,index+4).map(onGrid(garden,s))
  returnWalls(garden,panes,frame)
  s.k.flush('University Library · six floors, sunken vestibule and gallery openings')
}

// The grid is cut at the actual rim, including the two skew returns.
// No pane projects through the upper bookshelves or past the parapet.
function returnWalls(g,panes,frame){
  const h=levels[2],top=h+4.005,rim=[...frame,terraceRim[0],terraceRim[3],[6.942,-2.387]]
  const {q,k}=g
  const pt=(p,y=top)=>q(...p,y)
  const bar=(a,b,y,w,d,c)=>beam(k,pt(a,y),pt(b,y),w,d,c)
  for(let i=0;i<rim.length;i++){
    const a=rim[i],b=rim[(i+1)%rim.length]
    const half=a.map((v,j)=>(v+b[j])/2)
    const prev=rim[(i+rim.length-1)%rim.length]
    panes.push([pt(a),pt(half),q(0,0,top),pt(a.map((v,j)=>(v+prev[j])/2))])
    bar(a,b,top-.082,.213,.184,0xcfcfc9)
    if(i<frame.length-1){
      k.quad(pt(a,h+3.057),pt(b,h+3.057),pt(b,levels[3]-.163),pt(a,levels[3]-.163),0xfffaf1)
      bar(a,b,h+3.189,.111,.143,0x858680)
      bar(a,b,h+3.044,.209,.084,0xc5c2ba)
    }
  }
  // Pair successive intersections along a grid line.
  function cut(axis,X,fn){
    const hits=[]
    for(let i=0;i<rim.length;i++){
      const a=rim[i],b=rim[(i+1)%rim.length],n=1-axis
      if((a[axis]<X)===(b[axis]<X))continue
      hits.push(a[n]+(b[n]-a[n])*(X-a[axis])/(b[axis]-a[axis]))
    }
    hits.sort((a,b)=>a-b)
    const p=t=>axis?[t,X]:[X,t]
    for(let j=0;j<hits.length;j+=2)if(hits[j+1]-hits[j]>.027)fn(p(hits[j]),p(hits[j+1]))
  }
  for(const axis of [0,1]){
    const pitch=axis?1.754:1.971
    for(let j=-5;j<=5;j++)cut(axis,j*pitch-.378,(a,b)=>{
      bar(a,b,top-.196,.183,.264,milk)
      for(const d of [-.172,.172])bar(a.map((t,i)=>i===axis?t+d:t),b.map((t,i)=>i===axis?t+d:t),top-.024,.035,.032,0x45464a)
    })
    for(let j=-2;j<=2;j++)cut(axis,2*j*pitch+.432,(a,b)=>{
      bar(a,b,top-.484,.073,.077,0x912d27)
      const n=Math.ceil(k.dist(a,b)/2.014)
      for(let l=0;l<n;l++){
        const [x,z]=a.map((v,i)=>v+(b[i]-v)*(l+.5)/n)
        g.post(x,z,.019,.022,top-.476,top-.014,metal)
        if((j+l)%2===0)g.post(x,z,.079,.078,top-.528,top-.433,0x393b3d)
      }
    })
  }
}

// The two glazed doors lie in different facade frames and on separate levels.
export function libraryDoor(s,panes,x,z,y,left,right,h){
  const P=inside(s,x,z,y,pi)
  pivot(P,panes,true)
  const g=(u,v,a,b,n,rail=true)=>lights(P,panes,[x-u,0],[x-v,0],n,a,b,.098,frame,rail)
  g(left,x-2.021,0,3.276,Math.round((x-left-2.021)/1.751))
  g(x+2.021,right,0,3.276,Math.round((right-x-2.021)/1.751))
  const tall=h-y>6,top=tall?5.274:h-y
  g(left,right,3.276,top,Math.round((right-left)/1.889),false)
  if(tall)g(left,right,top,h-y,Math.round((right-left)/1.889),false)
  P.post(0,.087,4.187,.63,-.22,.012,metal)
  P.patch(0,1.342,3.836,2.288,0x565356,.023)
  P.post(0,-.205,6.992,.256,3.402,4.13,frame)
  if(tall){
    P.post(-.996,.122,15.503,.212,4.92,5.361,0x36383b)
    // The deep uprights carry both storeys of the entrance glazing.
    for(let j=-3;j<=3;j++)P.post(-.821+1.811*j,.115,.149,.293,.04,8.41,0x313236)
  }
  P.k.passage(tall?'Library · front gate':'Library · court gate',P.q(0,-1.128),P.q(0,0,.04),P.q(0,2.94))
}
