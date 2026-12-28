import {network,pins,studentPlazaHeight} from './network.js'
import {destinations,orders} from './dining.js'

export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const mix=(a,b,k)=>a+(b-a)*k
function length(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function lerp(a,b,t){return [mix(a[0],b[0],t),mix(a[1],b[1],t)]}
function rounded(path){
  const pts=path.filter((q,i)=>!i||length(q,path[i-1])>.25)
  const curve=[pts[0]]
  for(let i=1;i<pts.length-1;i++){
    const a=pts[i-1],b=pts[i],c=pts[i+1]
    const d=length(a,b),e=length(b,c),r=Math.min(11,d*.48,e*.48)
    const l=lerp(b,a,r/d),h=lerp(b,c,r/e)
    curve.push(l)
    for(let j=1;j<=10;j++){
      const t=j/10
      curve.push(lerp(lerp(l,b,t),lerp(b,h,t),t))
    }
  }
  curve.push(pts.at(-1))
  const total=[0]
  for(let k=1;k<curve.length;k++)total.push(total[k-1]+length(curve[k-1],curve[k]))
  const out=[]
  for(let k=1,i=0;i<=total.at(-1);i++){
    while(total[k]<i)k++
    out.push(lerp(curve[k-1],curve[k],(i-total[k-1])/(total[k]-total[k-1])))
  }
  return out
}

function course(path,at,meta,pick,endPad){
  const pts=rounded(path),last=pts.length-1
  const raw=pts.map(([x,z])=>{
    const u=(x-293.5)*Math.cos(.8468)-(z-287.5)*Math.sin(.8468)
    const v=(x-293.5)*Math.sin(.8468)+(z-287.5)*Math.cos(.8468)
    // Use the built gallery above the cut in the elevation mesh.
    if(u>734&&u<747&&v<-51&&v>-125)return 59.7
    if(u>324&&u<341.55&&v>-49&&v<-5)return 59.45
    if(u>=241.21&&u<=324&&v<=-19.078&&v>-33.16)return studentPlazaHeight(u)
    return at(x,z)
  })
  const ys=raw.map((_,i)=>{
    let sum=0,w=0
    // Smooth the grade along the hillside lane outside the colleges.
    const plaza=pts[i][0]<-540&&pts[i][1]<-220
    const span=plaza?28:16
    for(let j=-span;j<=span;j++){
      const k=Math.exp(-j*j/(plaza?325:83))
      sum+=raw[clamp(i+j,0,last)]*k;w+=k
    }
    return sum/w+.292
  })
  // A regular chain of centreline samples lets the scooter's longitudinal position
  // stay independent of sideways steering. Positive offset is rider's right.
  function sample(m,offset=0){
    const s=clamp(m,0,last),i=Math.min(last-1,Math.floor(s)),t=s-i
    const a=pts[Math.max(0,i-1)],b=pts[Math.min(last,i+1)],c=pts[Math.min(last,i+2)]
    const dx=mix(b[0]-a[0],c[0]-pts[i][0],t),dz=mix(b[1]-a[1],c[1]-pts[i][1],t)
    const d=Math.hypot(dx,dz),fx=dx/d,fz=dz/d
    const x=mix(pts[i][0],pts[i+1][0],t)-fz*offset,z=mix(pts[i][1],pts[i+1][1],t)+fx*offset
    const y=mix(ys[i],ys[i+1],t)
    return {x,z,y,fx,fz,yaw:Math.atan2(-fx,-fz),pitch:Math.atan(ys[i+1]-ys[i])}
  }
  const stop=last-endPad,start=Math.max(5,pick-23)
  const dist=stop-pick
  meta.level=dist<365?'轻松':dist<935?'进阶':'挑战'
  meta.reward=Math.ceil(4+dist*.016)
  // Allow for walking from the street, two lift rides and the return trip.
  // The coffee stop includes a round trip from the service yard through
  // the entire lower arcade to the side door, then around the bookcase.
  const teaching=meta.floor==='1F'?127:meta.kind==='cafe'?140:102
  const walkTime=({student:meta.floor==='1F'?100:125,wind:165,diligentia:150,dc:108,
    conference:155,shaw:93,muse:132,harmonia:132,td:teaching,txd:103})[meta.site]??(meta.floor==='1F'?65:90)
  meta.limit=Math.ceil((walkTime+dist/9)/5)*5
  function facing(s,id){
    const {x,z,fx,fz}=sample(s)
    const [,,u,v]=pins[id]
    return (v-z)*fx-(u-x)*fz>0?1:-1
  }
  meta.side=facing(pick,meta.site)
  meta.finish=facing(stop,meta.bay)
  const events=[]
  let j=0
  for(let d=pick+27;d<stop-21;d+=meta.level==='轻松'?47:meta.level==='进阶'?39:32){
    const lane=[1.65,-1.75,1.65,0,-1.6,1.7,0,1.7,-1.65][j%9]
    const block=lane===0?(j%2?2:-2):lane>0?-.96:1
    if(j||meta.level!=='轻松')events.push({s:d,x:block,type:'barrier'})
    for(let i=-1;i<=1;i++)events.push({s:d+i*3.1,x:lane,type:'tip'})
    j++
  }
  return {sample,pts,ys,last,meta,start,pick,stop,events}
}

// Park beside the requested building, walk to the indoor counter, then leave
// along the selected road. Build only the active trip's 1 m samples.
export function plan({roads,at,trees}){
  const {edges,paths}=network(roads)
  function options(n){
    const q=paths(orders[n].site)
    return destinations.filter(d=>q.get(d.bay)?.length>=108)
  }
  function trip(n,id){
    const o=orders[n],available=options(n)
    const end=available.find(d=>d.id===id)||available.find(d=>d.id===o.dest)||available[0]
    const pts=paths(o.site).get(end.bay).points
    const route=o.zone===end.zone?o.region+'配送':o.region+' → '+end.region
    const note=o.from+'取餐，送到'+end.to+' · '+end.spot+'。'
    const pad=(a,b,d)=>lerp(a,b,-d/length(a,b))
    // The upper-level student plaza ends at the rail round the sunken
    // garden. A shorter lead-in keeps the scooter on the upper pavement.
    const lead=o.site==='student'||o.site==='wind'||o.site==='research'||o.site==='harmonia'?17:32
    const path=[pad(pts[0],pts[1],lead),...pts,pad(pts.at(-1),pts.at(-2),11)]
    // A shared challenge always leads to the same numbered pickup table.
    // Preserve the original code on the default McDonald's order.
    const shift=o.shop==='麦当劳'?available.indexOf(end)-available.findIndex(d=>d.id===o.dest):0
    const code=shift?String(100+((+o.code-100+shift*37)%900+900)%900):o.code
    return course(path,at,{...o,...end,code,region:o.region,route,note},lead,11)
  }
  const cells=new Map()
  function add(x,z,extra){
    const key=Math.floor(x/18)*10000+Math.floor(z/18)
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
      const k=key+10000*a+b
      if(!cells.has(k))cells.set(k,[])
      cells.get(k).push({x,z,extra})
    }
  }
  for(const line of edges)for(const [x,z] of rounded(line))add(x,z,5.2)
  for(const [key,[x,z]] of Object.entries(pins)){
    // Each end may also be approached from the reverse direction.
    add(x,z,10.8)
    if(!orders.some(o=>o.site===key))continue
    for(const {points} of paths(key).values())if(points.length>1){
      const d=length(points[0],points[1])
      for(let i=5;i<=32;i+=4)add(...lerp(points[0],points[1],-i/d),5.1)
    }
  }
  const forest=[]
  for(let i=0;i<trees.length;i+=5){
    const x=trees[i],z=trees[i+1],r=trees[i+2]
    if(Math.abs(x)>1450||Math.abs(z)>1420)continue
    const near=cells.get(Math.floor(x/18)*10000+Math.floor(z/18))
    if(near?.some(p=>(x-p.x)**2+(z-p.z)**2<(r*1.13+p.extra)**2))continue
    forest.push(x,z,r,trees[i+3],trees[i+4])
  }
  const clear=(x,z,r=.1)=>{
    const near=cells.get(Math.floor(x/18)*10000+Math.floor(z/18))
    return !near?.some(p=>(x-p.x)**2+(z-p.z)**2<(r+p.extra)**2)
  }
  return {trip,options,clear,forest:new Float32Array(forest)}
}
// The red parking bay has a flush kerb and a short bevel to the footway.
// This profile is shared by the rendered triangles and pedestrian physics.
export function kerb(along,across){
  const raised=clamp((Math.abs(along)-1.75)/1.6,0,1)
  if(across<3.39)return 0
  if(across<3.68)return mix(.01,.115,raised)
  return mix(.01-.142*clamp((across-3.68)/.96,0,1),.082,raised)
}
