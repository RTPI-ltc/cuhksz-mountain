// Metres on the campus model. A pin is the road-side parking bay, not a door
// survey. Its second pair points to the side of the building it serves.
export const pins={
  conference:[726,-319,750,-346],east:[769,-281],admin:[680,-149,665,-192],
  txd:[867,-288,849,-258],teaching:[820,-108,790,-140],td:[658,72,610,30],
  library:[510,-127,532,-86],rear:[418,-29],student:[487.707,33.163,467.127,13.883],cross:[383,166],shaw:[352,77,375,84],
  zhixin:[451,242,422,280],south:[403,203],bell:[307,299,293,288],
  sports:[222,353,233,425],research:[172,373,149,310],field:[111,394,160,483],
  middle:[-177,397],musicJunction:[-178,428],music:[-207,396,-231,404],musicHall:[-105,514,-183,546],
  eighth:[-249,334,-239,401],ling:[-474,7,-508,-46],fork:[-426,-29],
  harmonia:[-399,1,-360,0],diligentia:[-494,-162,-466,-177],
  gate:[-502,-180,-486,-184],dc:[-523,-216,-490,-232],north:[-570,-266],
  muse:[-595,-244,-574,-181],service:[-645,-218,-638,-194],
  minerva:[-552,-282,-530,-386],wind:[-599,-333,-630,-342],duan:[-614,-350,-644,-342]
}
const distance=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export function network(roads){
  const ways=new Map(roads.map(r=>[r.osmId,r.pts]))
  const path=(id,from=0,to=ways.get(id).length-1)=>{
    const line=ways.get(id)
    return from<=to?line.slice(from,to+1):line.slice(to,from+1).reverse()
  }
  const edges=[],adj=new Map()
  function link(from,to,...via){
    const line=[pins[from].slice(0,2),...via,pins[to].slice(0,2)]
    const cost=line.reduce((d,p,i)=>i?d+distance(p,line[i-1]):0,0)
    edges.push(line)
    for(const [a,b,points] of [[from,to,line],[to,from,[...line].reverse()]]){
      if(!adj.has(a))adj.set(a,[])
      adj.get(a).push({to:b,cost,points})
    }
  }
  // Lower campus loop. Bays for TA, TD and TxD have separate approaches.
  link('conference','east')
  // Cross the covered walk between its paired supports.
  link('east','txd',[782,-266],[824,-314],...path(732726586,2,3))
  link('txd','teaching',...path(732726586,4))
  link('teaching','td',[782,-68])
  link('td','zhixin',[558,186],[547,195],[516,184],[482,237])
  link('zhixin','south')
  link('east','admin',[753,-264],[766,-249])
  link('admin','library',[641,-109],[626,-111],[570,-191])
  link('library','rear')
  link('rear','shaw',...path(544022523,5,6))
  // Approach the Student Centre from the plaza, between the covered walk's piers.
  link('student','cross',[471.299,50.677],[443.256,99.771])
  link('shaw','cross',...path(544022523,7,7))
  link('cross','south',...path(544022523,11,13))
  link('south','bell',...path(732726614,7,6))
  link('bell','sports',...path(732726614,4,3))
  link('sports','research')
  link('research','field',[129,390])
  link('field','middle',...path(732726614,0,0),...path(732726615,1),
    ...path(717875656),...path(732726622,1,9))
  // The canteen and concert hall share the entrance off University Avenue.
  link('middle','musicJunction')
  link('musicJunction','music',[-193,428])
  link('musicJunction','musicHall',...path(1551689199,2,7))
  // Keep the uphill carriageway clear of the lower canteen approach.
  link('middle','eighth',[-190,366],[-213,342],...path(732726622,17,18))
  link('eighth','ling',...path(732726622,19),...path(1202271531,20,1),
    ...path(1202271529,8,2),...path(1202271530,1,11))
  link('ling','fork',[-453,-10])
  link('fork','harmonia',[-401,-15])
  link('fork','diligentia',...path(1204078501,0,0),
    ...path(1204078504,3,0),...path(1204078505,17,8))
  link('diligentia','gate')
  link('gate','dc',...path(1204078505,6,4))
  link('dc','north',...path(1204078505,3,2))
  link('north','muse')
  link('muse','service',[-606,-235],[-623,-227])
  link('north','minerva',[-557,-278])
  link('north','wind',[-586,-287],[-601,-305])
  link('wind','duan')
  // Reuse a shortest-path tree for all delivery options at a single site.
  const cache=new Map()
  function paths(start){
    if(cache.has(start))return cache.get(start)
    const open=new Set(adj.keys()),routes=new Map([[start,{length:0,points:[pins[start].slice(0,2)]}]])
    while(open.size){
      let id,best=Infinity
      for(const k of open)if(routes.get(k)?.length<best){best=routes.get(k).length;id=k}
      if(id===undefined)break
      open.delete(id)
      for(const e of adj.get(id)){
        const length=best+e.cost
        if(!open.has(e.to)||routes.get(e.to)?.length<=length)continue
        routes.set(e.to,{length,points:routes.get(id).points.concat(e.points.slice(1))})
      }
    }
    cache.set(start,routes)
    return routes
  }
  return {edges,paths}
}
