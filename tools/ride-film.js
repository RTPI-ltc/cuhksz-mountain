// Replay the actual student centre order, including the walk back to
// the parked scooter. The director only changes which seconds are shown.
// Keep orientation, moving doors, footfalls, steering and food condition.
import {createView} from '../src/dispatch-view.js'
import {shift,interact,ride,onFootStep} from '../src/ride.js'
import {compositor,dimensions} from '../src/film.js'

const view=await createView({capture:true,footroom:.086})
const source=document.querySelector('#world')
const composite=compositor(source)
const rate=60,dt=1/rate,noop=()=>{}
const gas={gas:true}
let r,p,room,tick,hold,events
function start(){
  r=view.select(1,'gate')
  if(r.meta.id!=='gate')throw Error('Route to Diligentia unavailable')
  p=shift(r);room=null;tick=-1;hold=0;events=[]
}
function event(id){events.push([id,tick/rate])}
function step(){
  const keys={gas:true}
  if(room){
    const action=room.action()
    if(room.returning||!action||action==='riding'||action==='taking')hold=0
    else if(++hold>=20){
      hold=0
      if(action==='lift'){
        if(!room.operate())throw Error('Lift call failed')
        event('lift')
      }else if(action==='collect'){
        if(interact(r,p)!=='collected')throw Error('Pickup failed')
        event('collected')
        if(!room.take())throw Error('Counter out of reach')
        room.status=room.walk({},0)
      }else if(action==='mount'){
        room.returning={time:0,...room.person}
        event('back')
      }
    }
    if(onFootStep(r,p,room,gas,dt)==='mounted'){
      view.leave();room=null
      event('mounted')
    }
  }else if(p.locked&&!p.result){
    if(++hold>=13){
      hold=0
      const act=interact(r,p)
      if(act==='dismounted')room=view.enter()
      event(act)
    }
  }else if(p.carry){
    const tip=r.events.find(e=>e.type==='tip'&&!e.gone&&e.s>p.s-1)
    const x=tip?.x??0
    keys.left=p.x>x+.25;keys.right=p.x<x-.25
  }
  const locked=p.locked
  for(let j=0;j<2;j++)ride(r,p,keys,dt/2,noop)
  if(!locked&&p.locked)event(p.carry?'arrived':'parked')
  if(p.result&&!p.result.ok)throw Error('Order failed: '+p.result.reason)
}
function seek(seconds,paint=true){
  if(!Number.isFinite(seconds)||seconds<0||seconds>360)throw Error('Invalid replay time')
  const end=Math.round(seconds*rate)
  if(tick>=end)start()
  while(tick<end){
    tick++
    if(tick)step()
    view.render(p,tick/rate,dt,false,tick<end||!paint)
  }
}
start()
// The inspection mode is also a test that every clip is taken from a
// winnable single order. It never assigns the rider a position or floor.
window.inspectTrip=()=>{
  start()
  const report=[]
  for(let i=0;i<600&&!p.result;i++){
    seek(i/2,false)
    const pose=room?.person||r.sample(p.s,p.x)
    report.push([i/2,room?.status?.label??(p.carry?'ride':'park'),
      ...[pose.x,pose.y,pose.z,pose.yaw].map(v=>+v.toFixed(2)),room?.action()??'',p.coins])
  }
  if(!p.result?.ok)throw Error('Incomplete order')
  return {events,report,receipt:p.result,code:r.meta.code,condition:p.condition,stars:p.result.stars}
}
window.renderRide=({time,seconds,preview,raw})=>{
  seek(seconds)
  const canvas=raw?source:composite(time,true)
  if(!preview)return canvas.toDataURL('image/jpeg',.96)
  const small=document.createElement('canvas')
  ;[small.width,small.height]=dimensions(false,true)
  small.getContext('2d').drawImage(canvas,0,0,small.width,small.height)
  return small.toDataURL('image/jpeg',.94)
}
window.ready=true
