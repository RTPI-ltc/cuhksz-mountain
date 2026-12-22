// Closed game courses derived from the same local metre coordinates as the campus.
// Corner fillets, surface grades and finish bays are for gameplay only.
export const orders=[
 {food:'照烧鸡腿饭',shop:'山间小厨',to:'大学图书馆',route:'下园短送',from:'逸夫书院旁',level:'轻松',reward:8,limit:50,side:-1,finish:-1,
  note:'午饭到了！放在图书馆旁的取餐柜就好。'},
 {food:'芋泥鲜奶茶',shop:'球场茶铺',to:'逸夫书院',route:'钟楼转角',from:'田径场旁',level:'进阶',reward:12,limit:72,side:1,finish:1,
  note:'少冰那杯是我的，过钟楼时别把奶茶洒啦。'},
 {food:'山笋牛肉面',shop:'钟楼面馆',to:'学勤书院',route:'翻山长单',from:'钟楼旁',level:'挑战',reward:26,limit:160,side:-1,finish:-1,
  note:'沿大学道上山，看到世界路牌就快到啦。'}
]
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
  const raw=pts.map(p=>at(...p))
  const ys=raw.map((_,i)=>{
    let sum=0,w=0
    for(let j=-16;j<=16;j++){
      const k=Math.exp(-j*j/83)
      sum+=raw[clamp(i+j,0,last)]*k;w+=k
    }
    return sum/w+.12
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
  const stop=last-endPad,start=pick-23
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

export function plan({roads,at,trees}){
  const ways=new Map(roads.map(r=>[r.osmId,r.pts]))
  const path=(id,from=0,to=ways.get(id).length-1)=>{
    const line=ways.get(id)
    return from<=to?line.slice(from,to+1):line.slice(to,from+1).reverse()
  }
  const courses=[
    course([[316,119],...path(544022523,7,5),[522,-141]],at,orders[0],46,25),
    course([...path(732726614),...path(544022523,13,7),[313,123]],at,orders[1],68,47),
    course([[291,313],...path(732726614,4,0),...path(732726615),...path(717875656),
      ...path(732726622),...path(1202271531,21,1),...path(1202271529,8,2),...path(1202271530,1),
      ...path(1204078498,6,2),...path(1204078501,5,0),...path(1204078504,4,0),...path(1204078505,18,5)],at,orders[2],43,28)
  ]
  // Suppress occluding crowns in the delivery version, keep the original tour intact.
  const cells=new Map()
  for(const r of courses){
    for(let i=0;i<=r.last;i+=2){
      const p=r.sample(i)
      for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
        const key=(Math.floor(p.x/18)+a)*10000+Math.floor(p.z/18)+b
        if(!cells.has(key))cells.set(key,[])
        cells.get(key).push(p)
      }
    }
  }
  const forest=[]
  for(let i=0;i<trees.length;i+=5){
    const x=trees[i],z=trees[i+1],r=trees[i+2]
    if(Math.abs(x)>1450||Math.abs(z)>1420)continue
    const near=cells.get(Math.floor(x/18)*10000+Math.floor(z/18))
    if(near?.some(p=>(x-p.x)**2+(z-p.z)**2<(r*1.13+4.35)**2))continue
    forest.push(x,z,r,trees[i+3],trees[i+4])
  }
  return {courses,forest:new Float32Array(forest)}
}
