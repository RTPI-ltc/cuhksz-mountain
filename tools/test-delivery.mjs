// Headless test of the same routes and simulation used in the Chrome game.
// Run from the repository root with node tools/test-delivery.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {registerApproach} from '../src/duan-axis.js'
import {plan} from '../src/courses.js'
import {orders,destinations,pickupView,pickupOrder} from '../src/dining.js'
import {studentIslands,studentLines} from '../src/student-menu.js'
import {shift,interact,ride} from '../src/ride.js'
const read=name=>readFileSync(new URL('../data/'+name,import.meta.url))
const terrain=JSON.parse(read('terrain.json'))
const bytes=read('surface.bin')
const grid=JSON.parse(read('grid.json'))
const surface=new Float32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
const roads=JSON.parse(read('campus.geojson')).features.filter(p=>p.properties.kind==='road').map(r=>({
  ...r.properties,pts:registerApproach(r.properties.osmId,r.geometry.coordinates.map(([lon,lat])=>[(lon-114.203)*terrain.metersPerLon,(22.6915-lat)*terrain.metersPerLat]))
}))
const position=(v,bounds)=>grid.size*(grid.knots[1]+(v-bounds[1])/(bounds[2]-bounds[1])*(grid.knots[2]-grid.knots[1]))
function at(x,z){
  const u=position(x,grid.x),v=position(z,grid.z)
  const a=Math.floor(u),b=Math.floor(v)
  const s=u-a,t=v-b,k=b*(grid.size+1)+a,n=grid.size
  return s+t<=1?surface[k]*(1-s-t)+surface[k+1]*s+surface[k+n+1]*t:
    surface[k+n+2]*(s+t-1)+surface[k+n+1]*(1-s)+surface[k+1]*(1-t)
}
const {trip,options}=plan({roads,trees:[],at})
const courses=[],doors=new Set(),sites=new Set()
assert.equal(new Set(orders.map(o=>o.shop)).size,orders.length)
for(const [level,bays] of studentLines.entries()){
  for(const [n,name,id] of level?bays:[...bays,...studentIslands]){
    const order=orders[n-1]
    assert.equal(order.floor,level?'2F':'1F',name)
    assert.equal(pickupOrder(id),order,id+' opens a different shop')
    if(n>2)assert.equal(order.shop,name,id)
  }
}
let count=0
for(const o of orders){
  assert.equal(pickupOrder(pickupView(o.index)),o,o.shop+' map link')
  const d=options(o.index)
  assert.ok(d.some(v=>v.id===o.dest),o.shop+' missing '+o.dest)
  for(const dest of d){
    count++
    const r=trip(o.index,dest.id)
    assert.equal(r.meta.id,dest.id)
    assert.equal(r.meta.shop,o.shop)
    doors.add(dest.id)
    const key=o.site+'.'+dest.id
    if(!sites.has(key))courses.push(r)
    sites.add(key)
  }
}
assert.equal(doors.size,destinations.length)
console.log(orders.length,'venues,',doors.size,'destinations,',count,'orders,',sites.size,'distinct road routes')
const noop=()=>{}
for(const r of courses){
  for(let s=1;s<r.last;s++){
    const a=r.sample(s-1),b=r.sample(s)
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<1.01)
    assert.ok(Math.abs(a.y-b.y)<.17,r.meta.shop+' to '+r.meta.id+' elevation at '+s)
  }
  const p=shift(r)
  assert.ok(r.stop-r.pick>95)
  assert.equal(interact(r,p),false)
  for(let i=0;i<r.meta.limit*120&&!p.result;i++){
    const token=r.events.find(e=>e.type==='tip'&&!e.gone&&e.s>p.s-1)
    const x=token?.x||0
    ride(r,p,{gas:true,left:p.x>x+.25,right:p.x<x-.25},1/120,noop)
    if(p.locked){
      if(!p.carry){
        assert.equal(interact(r,p),'dismounted')
        assert.equal(interact(r,p),false)
        ride(r,p,{},14,noop)
        assert.ok(p.indoors&&!p.carry)
        p.near=true
        assert.equal(interact(r,p),'collected')
        assert.ok(p.indoors&&p.packed&&!p.carry)
        assert.equal(interact(r,p),false)
        ride(r,p,{},14,noop)
        p.atBike=true
        assert.equal(interact(r,p),'mounted')
        assert.ok(p.carry&&!p.indoors)
      }else assert.equal(interact(r,p),'delivered')
    }
  }
  assert.equal(p.result?.stars,3,r.meta.shop+' to '+r.meta.id+' '+(r.stop-r.pick)+' metres')
  assert.equal(p.s,r.stop)
  assert.equal(p.hits,0)
  assert.equal(p.coins,r.events.filter(e=>e.type==='tip').length)

  const slow=shift(r)
  ride(r,slow,{},r.meta.limit,noop)
  assert.equal(slow.result.reason,'timeout')
  assert.equal(slow.result.total,0)
  const crash=shift(r)
  crash.carry=true;crash.condition=1
  const hazard=r.events.find(e=>e.type==='barrier')
  crash.s=hazard.s-1;crash.x=hazard.x;crash.speed=12
  ride(r,crash,{gas:true},1/120,noop)
  assert.equal(crash.result.reason,'spill')
  assert.equal(crash.result.total,0)
  shift(r)
  assert.ok(r.events.every(e=>!e.gone))
}
console.log('All deliveries, timers, indoor pickups, spills and restarts passed.')
