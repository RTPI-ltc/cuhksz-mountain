// Run with node tools/test-walk.mjs. Only the room furniture is simulated.
// Every position and level change goes through the real pedestrian controls.
import test from 'node:test'
import assert from 'node:assert/strict'
import {orders} from '../src/dining.js'
import {BASE,RUN,LAND,TOP,RISE,stairX,halfStair,stairHeight,studentDoors,doorway,layout,pedestrian} from '../src/walk.js'

const studentGround={site:'student',floor:'1F'}
const upstairs={site:'student',floor:'2F'}
const downstairs={site:'td',floor:'下首层'}
const ground={site:'conference',floor:'1F'}
const near=(a,b,epsilon=.0001)=>assert.ok(Math.abs(a-b)<epsilon,`expected ${b}, got ${a}`)

function fixture(meta,options={}){
  const plan=layout(meta)
  const floors=new Map([0,plan.step].map(level=>[level,{
    depth:19,width:28,pickX:0,blocks:[],...options.room
  }]))
  const sim=pedestrian(plan,floors,options.preview)
  const p=sim.person
  function go(axis,goal){
    let n=0
    while(Math.abs(p[axis]-goal)>1e-6){
      const delta=goal-p[axis],before=p[axis]
      const key=axis==='q'?(delta>0?'gas':'brake'):(delta>0?'right':'left')
      const state=sim.walk({[key]:true},Math.min(1/30,Math.abs(delta)/3.64))
      assert.ok(++n<1000&&Math.abs(p[axis]-goal)<Math.abs(before-goal),
        `blocked moving ${key} to ${axis}=${goal} at x=${p.x}, q=${p.q}, level=${p.level}`)
      assert.ok(state.progress>=0&&state.progress<=1&&Number.isFinite(state.remaining))
      assert.equal(state.command,sim.action())
    }
  }
  return {...sim,p,x:v=>go('x',v),q:v=>go('q',v),status:()=>sim.walk({},0)}
}

function stairs(w,back=false){
  const {step}=w.plan,sign=back?-1:1
  assert.ok(step)
  w.q(back?TOP+1.4:BASE-.9)
  w.x(stairX)
  const points=[BASE+RUN/2,BASE+RUN+LAND/2,TOP-RUN/2]
  let previous=w.p.y
  for(const q of back?points.reverse():points){
    w.q(q)
    assert.ok(w.status().stairs)
    assert.equal(w.p.level,back?step:0)
    assert.ok(sign*step*(w.p.y-previous)>0)
    near(w.p.y,RISE*step*stairHeight(q))
    previous=w.p.y
  }
  w.q(back?BASE-.05:TOP+1.4)
  assert.ok(!w.status().stairs)
  assert.equal(w.p.level,back?0:step)
  near(w.p.y,back?0:step*RISE)
  if(back)w.q(BASE-.9)
  w.x(0)
}

function collect(w){
  assert.equal(w.p.level,w.plan.target)
  assert.equal(w.action(),'')
  w.q(w.pickup[1]-1.8)
  assert.notEqual(w.action(),'collect')
  w.q(w.pickup[1])
  w.x(w.pickup[0])
  assert.equal(w.action(),'collect')
  // The delivery controller confirms the pickup after checking the command.
  w.p.packed=true
  assert.equal(w.action(),'')
  w.x(0)
  w.q(w.plan.door-.8)
}

function mount(w){
  assert.equal(w.p.level,0)
  w.q(-1.45)
  assert.equal(w.action(),'')
  w.q(-3.05)
  assert.equal(w.action(),'mount')
  assert.ok(w.p.steps>2*w.pickup[1])
}

test('stair flight gradients and the intermediate landing',()=>{
  for(const [q,h] of [[BASE-1,0],[BASE,0],[BASE+RUN/2,.25],[BASE+RUN,.5],
    [TOP-RUN,.5],[TOP-RUN/2,.75],[TOP,1],[TOP+1,1]])near(stairHeight(q),h)
})

test('every listed restaurant can be reached on foot and the rider can return',()=>{
  const levels=new Set()
  for(const order of orders){
    const w=fixture(order)
    const target=order.floor==='2F'?1:order.floor==='1F'?0:-1
    levels.add(target)
    assert.equal(w.plan.target,target,order.shop)
    assert.equal(w.action(),'')
    assert.equal(w.operate(),false)
    if(target)stairs(w)
    collect(w)
    if(target)stairs(w,true)
    mount(w)
  }
  assert.deepEqual(levels,new Set([0,1,-1]))
})

function ride(w,cab,to){
  w.q(10.85)
  assert.equal(w.action(),'lift')
  const {x,q,steps,level}=w.p
  assert.equal(w.operate(),true)
  assert.equal(w.operate(),false)
  let prev=cab.y
  for(let tick=0;tick<40;tick++){
    const status=w.walk({brake:true,left:true},.1)
    assert.equal(status.command,'riding')
    assert.equal(w.p.x,x)
    assert.equal(w.p.q,q)
    assert.equal(w.p.steps,steps)
    assert.equal(w.p.moving,false)
    near(w.p.y,cab.y)
    assert.ok((cab.y-prev)*Math.sign(to-level)>=0)
    if(Math.abs(cab.y-prev)>.0001)near(cab.open,0)
    prev=cab.y
  }
  w.walk({},.3)
  assert.equal(cab.at,to)
  assert.equal(w.p.level,to)
  assert.equal(cab.motion,null)
  near(cab.open,1)
  near(w.p.y,RISE*to)
  w.q(8.3)
}

for(const route of [upstairs,downstairs]){
  test(route.floor+' elevator round trip, doors and movement lock',()=>{
    for(const index of route===upstairs?[0,1]:[0]){
      const w=fixture(route),cab=w.cabs[index],bypass=w.cabs[0].x-1.74
      w.q(2.65);w.x(cab.x);w.q(8.3)
      assert.equal(w.operate(),false)
      ride(w,cab,w.plan.target)
      w.x(bypass);w.q(TOP+1.4);w.x(0)
      collect(w)
      w.q(TOP+1.4);w.x(bypass);w.q(8.3);w.x(cab.x)
      ride(w,cab,0)
      w.q(2.65);w.x(0)
      mount(w)
    }
  })

  test(route.floor+' calling a lift from the other floor cannot teleport the pedestrian',()=>{
    const w=fixture(route),cab=w.cabs[0]
    stairs(w)
    collect(w)
    w.q(TOP+1.4);w.x(cab.x-1.74);w.q(8.3);w.x(cab.x)
    assert.equal(w.action(),'call')
    w.walk({gas:true},1.5)
    assert.ok(w.p.q<9.15,'entered an empty shaft')
    assert.equal(w.operate(),true)
    assert.equal(w.action(),'waiting')
    assert.equal(w.operate(),false)
    w.walk({gas:true},2)
    assert.ok(w.p.q<9.15)
    near(w.p.y,w.plan.target*RISE)
    assert.ok(Math.abs(cab.y)>0&&Math.abs(cab.y)<RISE)
    w.walk({},2.4)
    assert.equal(cab.at,w.plan.target)
    ride(w,cab,0)
    w.q(2.65);w.x(0)
    mount(w)
  })
}

test('wrong floor, view-only mode and an empty return never grant delivery actions',()=>{
  const w=fixture(upstairs)
  w.q(w.pickup[1])
  assert.equal(w.p.level,0)
  assert.equal(w.action(),'')
  w.q(-3.05)
  assert.equal(w.action(),'')
  const preview=fixture(ground,{preview:true})
  preview.q(preview.pickup[1])
  assert.equal(preview.action(),'')
  preview.p.packed=true
  preview.q(-3.05)
  assert.equal(preview.action(),'')
})

test('entrance, service door, furniture and counter stop even a long frame',()=>{
  const w=fixture(ground,{room:{blocks:[[-.42,.42,6.1,6.6]]}})
  w.x(2.5)
  w.walk({gas:true},10)
  assert.ok(w.p.q<0)
  w.x(0);w.q(2.65);w.x(2.5)
  w.walk({gas:true},10)
  assert.ok(w.p.q<w.plan.door)
  w.x(0)
  w.walk({gas:true},10)
  assert.ok(w.p.q>w.plan.door&&w.p.q<=w.plan.door+19-2-6.6)
  assert.equal(w.action(),'')
  w.x(1);w.q(w.pickup[1]-2);w.x(0)
  w.walk({gas:true},10)
  assert.ok(w.p.q<=w.plan.door+19-2-1.69)
  assert.equal(w.action(),'collect')
})

test('railings block lateral shortcuts from either side of a stair flight',()=>{
  const w=fixture(upstairs)
  w.q(BASE+RUN/2)
  w.walk({left:true},3)
  assert.ok(w.p.x>stairX+halfStair)
  near(w.p.y,0)
  w.q(BASE-.9);w.x(stairX);w.q(BASE+RUN/2)
  const height=w.p.y
  for(const key of ['left','right']){
    w.walk({[key]:true},3)
    assert.ok(Math.abs(w.p.x-stairX)<halfStair)
    assert.equal(w.p.level,0)
    near(w.p.y,height)
  }
})

test('floor cannot be changed by entering the wrong end of a flight',()=>{
  const w=fixture(upstairs)
  w.q(TOP+1.4)
  w.walk({left:true},3)
  w.walk({brake:true},1)
  assert.ok(!w.status().stairs)
  assert.equal(w.p.level,0)
  near(w.p.y,0)
})

test('an offset stall requires the correct queue, even at the right room depth',()=>{
  const w=fixture(ground,{room:{pickX:4.35}})
  w.q(w.pickup[1])
  assert.equal(w.action(),'')
  w.x(w.pickup[0]-1.8)
  assert.equal(w.action(),'')
  w.x(w.pickup[0])
  assert.equal(w.action(),'collect')
  w.p.packed=true
  assert.equal(w.action(),'')
  w.x(0);w.q(0)
  w.x(.93);w.q(-2)
  assert.equal(w.action(),'')
  w.x(0);w.q(-3.05)
  assert.equal(w.action(),'mount')
})

for(const [level,route] of [studentGround,upstairs].entries()){
  test(route.floor+' student centre glass doors work in both directions and block gaps',()=>{
    const w=fixture(route)
    if(level)stairs(w)
    const aisle=w.plan.door-1.76
    w.q(aisle)
    const doors=studentDoors[level]
    assert.equal(doors.length,3)
    assert.ok(doors.includes(0))
    for(const x of doors){
      assert.ok(doorway(w.plan,level,x))
      w.x(x)
      w.q(w.plan.door+1.4)
      assert.equal(w.p.level,level)
      assert.equal(w.action(),'')
      w.q(aisle)
    }
    for(const x of studentDoors[1-level].filter(x=>!doors.includes(x))){
      assert.ok(!doorway(w.plan,level,x))
      w.x(x)
      w.walk({gas:true},2)
      assert.ok(w.p.q<w.plan.door,'passed through glass at x='+x)
      w.q(aisle)
    }
  })
}

test('turning to the next waypoint changes the view without moving the courier',()=>{
  const w=fixture(upstairs)
  w.q(BASE-.9)
  const {x,q,steps}=w.p,goal=w.status()
  w.look(384,-80)
  w.faceGoal()
  w.walk({gas:true},.05)
  w.walk({},.5)
  assert.equal(w.p.x,x)
  assert.equal(w.p.q,q)
  assert.equal(w.p.steps,steps)
  near(w.p.pitch,0)
  const angle=Math.atan2(x-goal.x,goal.q-q)
  near(Math.cos(w.p.yaw-angle),1)
  w.walk({gas:true},.25)
  assert.ok(w.status().remaining<goal.remaining)
})

// Turn only when a waypoint is reached or replaced. A reversed hint at the
// last step used to send the courier back up the stairs indefinitely.
function followHints(w){
  for(let waypoint=0;waypoint<24;waypoint++){
    const goal=w.status()
    if(goal.command==='mount'){
      assert.ok(w.p.packed)
      assert.equal(w.p.level,0)
      assert.ok(Math.hypot(w.p.x,w.p.q+3.05)<1.3)
      return
    }
    if(goal.command==='collect'){
      assert.equal(w.p.level,w.plan.target)
      assert.ok(!w.p.packed)
      assert.ok(Math.hypot(w.p.x-w.pickup[0],w.p.q-w.pickup[1])<1.68)
      w.p.packed=true
      continue
    }
    w.faceGoal()
    w.walk({},.45)
    for(let n=0;n<600;n++){
      const next=w.walk({gas:true},1/60)
      if(next.command!==goal.command||next.label!==goal.label||next.remaining<.07)break
      assert.ok(w.p.moving,`blocked following ${goal.label} at ${w.p.x}, ${w.p.q}`)
    }
  }
  assert.fail('did not reach scooter following the waypoints')
}

test('directions lead to the pickup and back without looping at the last step',()=>{
  for(const route of [ground,upstairs,downstairs])followHints(fixture(route))
})

for(const [route,pickX] of [[studentGround,-5.68],[studentGround,5.68],[upstairs,-11.2]]){
  test(route.floor+' directions reach student centre counter x='+pickX+' and return to parking',()=>{
    // Dining tables leave a centre aisle and a cross aisle at the counter.
    const blocks=[[-10.985,-1.755,3.105,9.085],[1.755,10.985,3.105,9.085]]
    const w=fixture(route,{room:{pickX,blocks}})
    assert.equal(w.pickup[0],pickX)
    followHints(w)
    for(const x of studentDoors[w.plan.target].filter(x=>x!==0)){
      const side=fixture(route,{room:{pickX,blocks}})
      if(side.plan.target)stairs(side)
      side.q(side.plan.door-1.76)
      side.x(x)
      side.q(side.plan.door+1.4)
      followHints(side)
    }
  })
}

test('a held direction cannot spend elevator travel time on walking after the doors open',()=>{
  for(const route of [upstairs,downstairs]){
    const w=fixture(route)
    w.q(2.65);w.x(w.cabs[0].x);w.q(10.85)
    const {x,q,steps}=w.p
    assert.ok(w.operate())
    w.walk({brake:true},4.15)
    assert.equal(w.p.level,w.plan.target)
    assert.equal(w.cabs[0].motion,null)
    near(w.p.x,x);near(w.p.q,q);near(w.p.steps,steps)
    followHints(w)
  }
})
