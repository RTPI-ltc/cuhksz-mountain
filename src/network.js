// Metres on the campus model. A pin is the road-side parking bay, not a door
// survey. Its second pair points to the side of the building it serves.
import {adminStop,gateDrive,libraryDrive} from './avenue-drive.js'
// Local coordinates of the vehicular lane under the east gate bridge.
const lower=(u,v)=>[293.5+Math.cos(.8468)*u+Math.sin(.8468)*v,287.5-Math.sin(.8468)*u+Math.cos(.8468)*v]
export const studentPlazaHeight=u=>58.548+.902*Math.min(1,Math.max(0,(u-249)/18))
export const pins={
  conference:[726,-319,750,-346],east:[769,-281],admin:[...lower(...adminStop),...lower(595.53,-29.389)],
  txd:[867,-288,849,-258],teaching:[820,-108,790,-140],td:[658,72,610,30],
  library:[510,-127,532,-86],rear:[418,-29],student:[487.707,33.163,467.127,13.883],cross:lower(147.416,-17.924),shaw:[352,77,375,84],
  zhixin:[451,242,422,280],south:[403,203],bell:[307,299,293,288],
  labTurn:lower(375.62,130.58),
  sports:[222,353,233,425],science:[172,373,149,310],research:[...lower(328.23,50.65),...lower(314.48,50.65)],field:[111,394,160,483],
  middle:[-177,397],musicJunction:[-174.72,421.16],music:[-207,396,-231,404],musicHall:[-105,514,-183,546],
  eighth:[-249,334,-239,401],ling:[-474,7,-508,-46],fork:[-426,-29],
  harmoniaC:[-399,1,-360,0],harmonia:[-423.923,-52.24,-400.2,-60.5],
  museGate:[-490,-154,-516,-143],diligentia:[-500.314,-176.387,-485.8,-184.34],
  gate:[-502,-180,-486,-184],dc:[-531.73,-227.3,-509.1,-236.8],north:[-570,-266],
  muse:[-595,-244,-574,-181],service:[-623.429751,-227.833342,-613.920519,-197.974561],
  minerva:[-552,-282,-530,-386],wind:[-582.162,-254.459,-584.3,-289.1],duan:[-607.674,-234.261,-632,-312]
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
  // The main stair belongs to the pedestrian plaza. Use the vehicle gate
  // on its north side and turn past the covered passage at the barrier.
  link('east','txd',lower(786,-20.5),lower(810,-20),...path(732726586,2,3))
  link('txd','teaching',...path(732726586,4))
  link('teaching','td',lower(620,128.6),lower(609,119.5),lower(578,119.5),lower(568,130.46))
  // The café faces the passage from the Student Centre, west of Teaching D.
  // Leave the raised café terrace on the same level as the avenue.
  // The laboratory courtyard on the other side is a whole storey down.
  link('research','zhixin',lower(327.59,23.08),lower(234.13,21.96),lower(231.614,90.843),[516,184],[482,237])
  link('td','labTurn')
  link('labTurn','zhixin',[558,186],[547,195],[516,184],[482,237])
  link('zhixin','south')
  const lane=P=>P.slice(1,-1).map(p=>lower(...p))
  link('east','admin',...lane(gateDrive))
  link('admin','library',...lane(libraryDrive))
  link('library','rear')
  link('rear','shaw',...path(544022523,5,6))
  // Approach the Student Centre from the plaza, between the covered walk's piers.
  // Keep the rider on the upper side of the rail. The west ramp below
  // the shade trees is for pedestrians and joins the sunken court.
  link('student','cross',[471.299,50.677],lower(249.22,-23.666),lower(238.041,-22.102),lower(237.899,-13.951),lower(231.504,-13.621),lower(168.431,-13.764),lower(155.621,-15.461))
  link('shaw','cross',lower(154.32,-94.611),lower(154.32,-30.303),lower(153.321,-25.779),lower(151.436,-22.262))
  link('cross','south',lower(142.215,-11.751),lower(139.641,-7.024),lower(137.815,-2.65),...path(544022523,11,13))
  link('south','bell',...path(732726614,7,6))
  link('bell','sports',...path(732726614,4,3))
  link('sports','science')
  link('science','field',[129,390])
  link('field','middle',...path(732726614,0,0),...path(732726615,1),
    ...path(717875656),...path(732726622,1,9))
  // The canteen and concert hall share the entrance off University Avenue.
  // The red gates flank a small splitter island. Cross the eastern lane
  // and follow the outside of the planted circle, in either direction.
  link('middle','musicJunction',[-174.21,406.56],[-174.62,416.2])
  link('musicJunction','music',[-181.23,418.66],[-189.53,419.12],[-196.12,418.7])
  link('musicJunction','musicHall',[-173,429],...path(1551689199,2,7))
  // Keep the uphill carriageway clear of the lower canteen approach.
  link('middle','eighth',...path(732726622,12,18))
  link('eighth','ling',...path(732726622,19),...path(1202271531,20,1),
    ...path(1202271529,8,2),...path(1202271530,1,11))
  link('ling','fork',[-453,-10])
  // The gate for Haroma is on the main road, down the steps by A.
  // A delivery to C still uses the separate street behind the residence.
  link('fork','harmoniaC',[-401,-15])
  link('fork','harmonia',...path(1204078501,2,0))
  link('harmonia','museGate',...path(1204078504,3,0),...path(1204078505,17,8))
  link('museGate','diligentia',...path(1204078505,7,7))
  link('diligentia','gate')
  link('gate','dc',...path(1204078505,6,3))
  link('dc','north',...path(1204078505,2,1))
  // All the parking bays stay on the street. Minerva B3 is a pedestrian
  // entrance. No rideable link crosses the upper dining court.
  link('north','wind')
  link('wind','muse')
  link('muse','duan')
  link('duan','service')
  link('north','minerva',[-557,-278])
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
