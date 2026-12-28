// Compact electric two-wheelers on the paved strips beside the entrances.
// Keep long runs in the street mesh. No extra draw calls per vehicle.
import {site,pi,signs,arc,between} from './site.js'
import {beam} from './spatial.js'
const tyre=0x25262a,rim=0x858585,frame=0x343435,silver=0xc5c5c0
const paint=[0x4a5b6a,0xefeee6,0x9f3036,0x29353e,0xc4b19c,0x20222a,0x81979f,0x2f3033,0xcfdfd7,
  0x427496,0x83555f,0xd9dbd7,0xa78965,0xcbd5de,0x333644,0xeddfbc,0x2c455b]

export function scooter(row,x,z,yaw,level,n,color){
  const {k}=row
  const s=site(k,[...row.p(x,z),row.angle+yaw],row.y(x,z)+level)
  const {q,post}=s
  const scale=.965+.044*Math.sin(n*.374)
  const hue=color??paint[(n*7+2)%paint.length],seat=n%7===2?0x5a3a2b:0x29272a
  const p=(x,y,z=0)=>q(x*scale,z,y)
  for(const j of signs){
    const c=j*.533,r=.224
    const wheel=(i,w,v)=>p(c+Math.cos(i*pi/6)*w,r+Math.sin(i*pi/6)*w,v)
    for(let i=0;i<12;i++){
      k.quad(wheel(i,r,-.048),wheel(i+1,r,-.048),wheel(i+1,r,.048),wheel(i,r,.048),tyre)
      for(const t of signs){
        const v=t*.049
        k.quad(wheel(i,r,v),wheel(i+1,r,v),wheel(i+1,.164,v),wheel(i,.164,v),tyre)
        k.triangle(p(c,r,t*.064),wheel(i,.164,v),wheel(i+1,.164,v),j<0?rim:(i%2?0x4d5054:silver))
        if(i<7){
          k.quad(wheel(i,.235,.073*t),wheel(i+1,.235,.073*t),wheel(i+1,.266,.073*t),wheel(i,.266,.073*t),hue)
        }
      }
      if(i<7)k.quad(wheel(i,.266,-.074),wheel(i+1,.266,-.074),wheel(i+1,.266,.074),wheel(i,.266,.074),hue)
    }
  }
  // The footboard, battery housing, saddle and contrasting inserts.
  post(-.033,0,.717,.331,.133,.228,hue,frame)
  beam(k,p(-.481,.242),p(-.226,.449),.191,.177,frame,.24,.15)
  beam(k,p(-.457,.58),p(-.18,.361),.34,.284,hue,.257,.204)
  beam(k,p(-.627,.534),p(-.162,.51),.302,.166,hue,.34,.263)
  beam(k,p(-.668,.686),p(-.161,.657),.344,.102,seat,.29,.115)
  post(-.613,0,.093,.245,.54,.596,0xb81b1e)
  post(-.674,0,.033,.169,.39,.462,n%2?0xf0edde:0x728cb1)
  if(n%3===1){
    post(-.633,0,.337,.319,.724,.893,frame)
    post(-.633,0,.351,.335,.89,.962,hue)
    post(-.807,0,.02,.259,.85,.891,0xd93735)
  }
  // Fork, rounded leg shield, handlebar cluster and wing mirrors.
  for(const j of signs){
    beam(k,p(.536,.237,j*.075),p(.423,.707,j*.073),.041,.052,silver)
    beam(k,p(-.173,.19,j*.099),p(-.269,.008,j*.136),.023,.029,frame)
  }
  beam(k,p(.289,.209),p(.477,.645),.291,.11,hue,.357,.194)
  beam(k,p(.477,.582),p(.376,.904),.358,.159,hue,.119,.094)
  const h=.962+.036*(n%3)
  beam(k,p(.405,.839),p(.34,h),.063,.063,frame)
  beam(k,p(.328,h,-.326),p(.328,h,.326),.052,.047,frame)
  beam(k,p(.43,h-.052),p(.523,h+.012),.253,.176,hue,.202,.126)
  post(.524,0,.039,.153,h-.044,h+.037,0xffefd0)
  if(n%3!==0){
    for(const i of signs){
      if(i>0&&n%5===0)continue
      const t=i*.313
      beam(k,p(.357,h,.16*i),p(.431,h+.215,t),.017,.017,frame)
      beam(k,p(.432,h+.233,t-.058),p(.433,h+.24,t+.058),.057,.084,tyre)
      post(.402,t,.012,.097,h+.209,h+.264,0x8897a6)
    }
  }
  if(n%4===3){
    post(.667,0,.25,.366,.611,.657,frame)
    post(.667,0,.253,.372,.813,.84,frame)
    for(const j of signs){
      for(let i=0;i<4;i++)post(.56+.07*i,.175*j,.012,.012,.63,.814,frame)
      for(let i=0;i<6;i++)post(.667+.12*j,(i-2.5)*.07,.012,.012,.63,.814,frame)
    }
  }
  // Contact shadow under the motor, independent of shadow-map resolution.
  s.fill(arc(-.097,0,.692,.167,0,pi*2,10),0x646162,.011)
}

export function parkedBikes(g,a,b,count,h,seed=0,gaps=[],reverse=false){
  const bearing=Math.atan2(b[1]-a[1],b[0]-a[0])
  for(let i=0;i<count;i++){
    if(gaps.includes(i))continue
    const n=i+seed,[x,z]=between(a,b,count===1?.5:i/(count-1))
    const angle=bearing+pi*(reverse?-.5:.5)-.171+.192*Math.sin(n*17.41)+(n%7===1?pi:0)
    scooter(g,x+.057*Math.cos(n*4),z+.081*Math.sin(n*3.519),angle,h,n)
  }
}
