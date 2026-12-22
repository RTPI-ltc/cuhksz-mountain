// Headless test of the same routes and simulation used in the Chrome game.
// Run from the repository root with node tools/test-delivery.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {plan} from '../src/courses.js'
import {shift,interact,ride} from '../src/ride.js'
const read=name=>readFileSync(new URL('../data/'+name,import.meta.url))
const terrain=JSON.parse(read('terrain.json'))
const bytes=read('surface.bin')
const grid=JSON.parse(read('grid.json'))
const surface=new Float32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
const roads=JSON.parse(read('campus.geojson')).features.filter(p=>p.properties.kind==='road').map(r=>({
  ...r.properties,pts:r.geometry.coordinates.map(([lon,lat])=>[(lon-114.203)*terrain.metersPerLon,(22.6915-lat)*terrain.metersPerLat])
}))
const position=(v,bounds)=>grid.size*(grid.knots[1]+(v-bounds[1])/(bounds[2]-bounds[1])*(grid.knots[2]-grid.knots[1]))
function at(x,z){
  const u=position(x,grid.x),v=position(z,grid.z)
  const a=Math.floor(u),b=Math.floor(v)
  const row=j=>surface[j*513+a]*(a+1-u)+surface[j*513+a+1]*(u-a)
  return row(b)*(b+1-v)+row(b+1)*(v-b)
}
const {courses}=plan({roads,trees:[],at})
const noop=()=>{}
for(const r of courses){
  for(let s=1;s<r.last;s++){
    const a=r.sample(s-1),b=r.sample(s)
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<1.01)
    assert.ok(Math.abs(a.y-b.y)<.4)
  }
  const p=shift(r)
  assert.equal(interact(r,p),false)
  for(let i=0;i<r.meta.limit*120&&!p.result;i++){
    const token=r.events.find(e=>e.type==='tip'&&!e.gone&&e.s>p.s-1)
    const x=token?.x||0
    ride(r,p,{gas:true,left:p.x>x+.25,right:p.x<x-.25},1/120,noop)
    if(p.locked)interact(r,p)
  }
  assert.equal(p.result?.stars,3)
  assert.equal(p.s,r.stop)
  assert.equal(p.hits,0)
  assert.equal(p.coins,r.events.filter(e=>e.type==='tip').length)
  console.log(r.meta.to,r.stop-r.pick,'m',p.coins,'coins',p.result.total,'earnings')
  const slow=shift(r)
  for(let i=0;i<=r.meta.limit*120;i++)ride(r,slow,{},1/120,noop)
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
