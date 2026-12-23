import {clamp} from './courses.js'

// Longitudinal speed and lateral steering in metres along a delivery route.
// No real-world navigation. Only the unpaused simulation consumes the time budget.
export function shift(r){
  r.events.forEach(e=>e.gone=false)
  return {s:r.start,x:0,dx:0,speed:0,carry:false,remaining:r.meta.limit,
    indoors:false,near:false,packed:false,atBike:false,condition:100,coins:0,hits:0,locked:false,stun:0,result:null}
}
export const target=(r,p)=>p.carry?r.stop:r.pick
export function finish(r,p,reason){
  const ok=reason==='delivered'
  const reward=ok?Math.round(r.meta.reward*p.condition/100*10)/10:0
  const bonus=ok?Math.round(p.coins*2)/10:0
  const time=r.meta.limit-p.remaining
  const stars=ok?1+Number(p.condition>=75)+Number(p.condition>=94&&p.remaining>=r.meta.limit*.15&&p.coins>=4):0
  p.speed=p.dx=0
  return p.result={time,ok,reason,reward,bonus,stars,total:Math.round((reward+bonus)*10)/10}
}
export function interact(r,p){
  if(!p.locked||p.result)return false
  if(!p.carry){
    if(!p.indoors){p.indoors=true;return 'dismounted'}
    if(!p.packed){
      if(!p.near)return false
      p.near=false;p.packed=true
      return 'collected'
    }
    if(!p.atBike)return false
    p.indoors=p.packed=p.atBike=p.locked=false;p.carry=true
    return 'mounted'
  }
  finish(r,p,'delivered')
  return 'delivered'
}
export function ride(r,p,keys,dt,notify){
  if(p.result)return
  p.remaining=Math.max(0,p.remaining-dt)
  if(!p.remaining){finish(r,p,'timeout');return}
  p.stun=Math.max(0,p.stun-dt)
  if(p.locked)return
  const d=target(r,p)-p.s
  const grade=r.sample(p.s).pitch
  const control=keys.brake?-13.5:keys.gas?6.5:-1.55
  const accel=control-.009*p.speed*p.speed-5*Math.sin(grade)
  const brake=Math.sqrt(2*6.7*d)
  p.speed=clamp(p.speed+accel*dt,0,Math.min(13.5,brake))
  const steer=Number(!!keys.right)-Number(!!keys.left)
  const lateral=steer*Math.min(4.6,p.speed*.76)
  p.dx+=(lateral-p.dx)*(1-Math.exp(-dt*10))
  const prev=p.s
  p.s=Math.min(p.s+p.speed*dt,target(r,p))
  p.x=clamp(p.x+dt*p.dx,-2.76,2.76)
  if(d<8)p.x*=Math.max(0,1-1.4*(p.s-prev)/(d+.3))
  if(p.s>=target(r,p)-.056){
    p.locked=true;p.s=target(r,p);p.x=p.dx=p.speed=0;notify('stop')
    return
  }
  if(!p.carry)return
  for(const e of r.events){
    if(e.gone||e.s<prev-1.15||e.s>p.s+1.25)continue
    if(e.type==='tip'){
      if(Math.abs(e.s-p.s)<.87&&Math.abs(e.x-p.x)<.89){
        e.gone=true;p.coins++;notify('tip')
      }
    }else if(Math.abs(e.x-p.x)<1.1&&e.s-p.s<1.01&&e.s-p.s>-.86){
      e.gone=true;p.hits++;p.stun=.39
      const damage=Math.round((r.last>800?5:12)*Math.max(.4,p.speed/13.5))
      p.condition=Math.max(0,p.condition-damage)
      p.speed*=.31
      notify('hit',damage)
      if(!p.condition){finish(r,p,'spill');return}
    }
  }
}

// Both the public controls and the offline camera use the same transition
// into the scene and back to the scooter. While the rider is stepping off,
// ignore walking input without moving the pickup point.
export function onFootStep(r,p,room,keys,dt){
  if(room.returning){
    const a=room.returning
    a.time+=dt
    room.board(a,Math.min(1,a.time/.32))
    room.transition=1-Math.max(0,a.time-.32)/.74
    if(room.transition<=0){
      p.atBike=true
      return interact(r,p)
    }
    return
  }
  const ready=room.transition===1
  room.transition=Math.min(1,room.transition+dt/.76)
  room.status=room.walk(ready?keys:{},dt)
  p.near=room.status.command==='collect'
}
