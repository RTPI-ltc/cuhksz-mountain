// Fast controller tests in campus coordinates. For the actual rendered
// floors, thresholds and walking times run test-campus-pickups.cjs in Chrome.
import test from 'node:test'
import assert from 'node:assert/strict'
import {baySurface,onCampus} from '../src/campus-walk.js'
import {liftOperator,nearby} from '../src/lift-operator.js'

const pos=v=>[v.x,v.y,v.z]
const makeCab=()=>({position:{set(x,y,z){Object.assign(this,{x,y,z})}}})
function shaft(){
  return {
    angle:0,x:7,z:2,base:83,c:1,sn:0,cab:makeCab(),cabDoors:[makeCab(),makeCab()],
    stops:[{y:83,code:'B3'},{y:90,code:'B1'},{y:94,code:'1F'}]
      .map(s=>({...s,doors:[makeCab(),makeCab()]})),local:(x,z)=>[x-7,z-2]
  }
}
const route={pick:25,meta:{shop:'test',side:1},sample:()=>({x:7,y:83,z:7,yaw:0})}
const path=(code,points)=>({code,points})
const fixture=()=>({
  lift:shaft(),preview:1,
  stages:[path('B3',[[7,83,3],[7,83,.9]]),path('B1',[[7,90,.9],[7,90,5],[14,90,5]])]
})
const tread=(x,z)=>z<6.5||x>=16?90:x<=11?83:83+7*(x-11)/5
function foot(height){
  return {
    test:(x,z,y)=>height?height(x,z):y,
    move(v,x,z){v.x+=x;v.z+=z;v.y=this.test(v.x,v.z,v.y)}
  }
}
const onStairs=()=>({
  stairs:['B3',83,'B1',90],
  stages:[path('B1',[[11,83,7],[16,90,7],[18,90,7],[18,90,5],[14,90,5]])]
})
function toStop(scene,hz){
  const v=scene.person
  for(let i=0;i<hz*26;i++){
    const before=pos(v)
    const status=scene.walk({gas:true},1/hz)
    const dx=v.x-before[0],dz=v.z-before[2]
    assert.ok(Math.hypot(dx,dz)<=3.641/hz)
    if(status.command&&status.command!=='riding')return status
  }
  assert.fail('Walker stalled at '+pos(v).join(', '))
}
test('Only the visible landing can be boarded',()=>{
  const shaft1=shaft(),car=liftOperator([shaft1])
  const v={x:7,y:83,z:3,yaw:0,pitch:0}
  assert.equal(nearby([shaft1],7,3,87),null)
  assert.equal(nearby([shaft1],9,.7,83),null)
  car.update(v,1)
  assert.equal(car.ready,false)
  assert.equal(car.start(v,1),false)
  v.z=.88;car.update(v,1)
  assert.ok(car.ready)
  assert.equal(car.start(v,0),false)
  assert.equal(car.start(v,5),false)
  assert.ok(car.start(v,1))
  assert.equal(car.start(v,2),false)
  for(let i=0;i<350;i++){
    const previous=v.y
    car.update(v,1/60)
    assert.ok(v.y>=previous&&v.y-previous<.072)
    assert.equal(shaft1.cab.position.y,v.y-83)
    if(v.y>83.001&&v.y<89.999){
      assert.equal(Math.abs(shaft1.cabDoors[0].position.x),0)
      for(const t of shaft1.stops)assert.equal(Math.abs(t.doors[0].position.x),0)
    }
  }
  assert.equal(v.y,90)
  assert.equal(car.active.index,1)
  assert.ok(Math.abs(shaft1.stops[1].doors[0].position.x)>.8)
  assert.equal(Math.abs(shaft1.stops[2].doors[0].position.x),0)
  car.reset()
  assert.equal(Math.abs(shaft1.stops[1].doors[0].position.x),0)
})
test('Visiting starts at a route point and looking around pauses steering',()=>{
  const room=onCampus(route,fixture(),foot(),true)
  assert.deepEqual(pos(room.person),[7,83,3])
  room.look(45,80)
  assert.equal(room.guided,false)
  room.faceGoal()
  assert.equal(room.guided,true)
  for(let i=0;i<26;i++)room.walk({},1/60)
  assert.deepEqual(pos(room.person),[7,83,3])
})
test('Changing a stair or lift route never moves the feet',()=>{
  const definition={...onStairs(),alternatives:[fixture()]}
  const room=onCampus(route,definition,foot())
  const p=pos(room.person)
  assert.equal(room.walk({},0).via,'改乘电梯')
  assert.equal(room.changeRoute(),true)
  assert.deepEqual(pos(room.person),p)
  assert.equal(room.walk({},0).via,'改走楼梯')
  assert.ok(room.changeRoute())
  assert.deepEqual(pos(room.person),p)
})
for(const hz of [23,50,60,120]){
  test('B3 to B1 requires entering a lift and walking past the landing at '+hz+' Hz',()=>{
    const room=onCampus(route,fixture(),foot())
    assert.equal(room.operate(),false)
    const check=(what,where)=>{
      const hit=toStop(room,hz)
      assert.equal(hit.command,what)
      assert.equal(hit.floor,where)
      return hit
    }
    assert.equal(check('lift','B3').next,'B1')
    assert.ok(room.operate())
    assert.equal(room.action(),'riding')
    check('collect','B1')
    assert.ok(room.person.x>12.75)
    room.person.packed=true
    room.faceGoal()
    assert.equal(check('lift','B1').next,'B3')
    assert.ok(room.operate())
    check('mount','B3')
    room.board({...room.person},1)
    assert.deepEqual(pos(room.person),[7,83,7])
    room.reset()
  })
  test('Stair guidance uses the height under the feet at '+hz+' Hz',()=>{
    const room=onCampus(route,onStairs(),foot(tread))
    let climbed=false
    for(let i=0;i<hz*15;i++){
      const a=room.walk({gas:true},1/hz)
      if(a.stairs){assert.equal(a.floor,'B3 → B1');climbed=true}
      if(a.command==='collect')break
    }
    assert.equal(climbed,true)
    assert.equal(room.action(),'collect')
    assert.equal(room.person.y,90)
    room.person.packed=true;room.faceGoal()
    const roll=toStop(room,hz)
    assert.equal(roll.command,'mount')
    assert.equal(roll.floor,'B3')
  })
}
test('The bay surface leaves other storeys untouched',()=>{
  const pts=Array.from({length:60},(_,i)=>[i,0])
  const y=baySurface({pts,ys:pts.map(()=>60),pick:30})
  assert.equal(y(30,2.1,60),60)
  for(const h of [58,55,64,91])assert.equal(y(30,2.1,h),null)
  assert.equal(y(30,5,60),null)
})
