import {rubber,windshield,doorWindow,busWindow,licence,intake,light,liveries,coachPaint} from './vehicle-art.js'
import {signs} from './site.js'

const steel=0xc5c7c6,black=0x1b2126,trim=0x3b444b,painted=0xe9ebeb

// Coordinates are measured along a line joining the axles. The caller
// supplies a ground contact plane fitted at the two wheel centres.
export function coachwork(k,p,axle,width,length,shade,coach,variant,tweak){
  const {quad,triangle,art}=k,w=width/2,a=length/2
  art.area('Campus shuttles and cars')
  const decal=(id,fn,u=256,v=128)=>art.illustration(id,u,v,fn)
  const tyre=decal('Alloy wheels',rubber,256,256)
  const screen=decal('Windscreens',windshield,512,256)
  const window=coach?decal('Coach windows',busWindow,256,256):decal('Door lights',doorWindow)
  const plate=decal('Plate without serial number',licence,256,88)
  const grille=decal('Intakes',intake,512)
  const lamp=decal('Main beams',light)
  function ring(lo,hi,r,h,bevel){
    const b=bevel
    return [[lo+b,-r],[lo,-r+b],[lo,r-b],[lo+b,r],[hi-b,r],[hi,r-b],[hi,-r+b],[hi-b,-r]].map(([x,z])=>p(x,z,h))
  }
  function belt(bot,top,tint,roof=false){
    for(let i=0;i<8;i++){
      const j=(i+1)%8
      quad(bot[i],bot[j],top[j],top[i],tint)
    }
    if(roof)for(let i=1;i<7;i++)triangle(top[0],top[i],top[i+1],tint)
  }
  function block(x,z,l,d,h,H,color,top=color){
    const lower=[],upper=[]
    for(const [u,v] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
      lower.push(p(x+u*l/2,z+v*d/2,h));upper.push(p(x+u*l/2,z+v*d/2,H))
    }
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      quad(lower[i],lower[j],upper[j],upper[i],color)
    }
    quad(...upper,top)
  }
  const face=(u,v,V,h,H)=>[p(u,v,h),p(u,V,h),p(u,V,H),p(u,v,H)]
  const end=(s,v,V,h,H,d=.01)=>face((a+d)*s,-s*v,-s*V,h,H)
  // The same decal has to read from outside on both sides of the coach.
  const flip=(points,s)=>s>0?points:[points[1],points[0],points[3],points[2]]
  const onSide=(s,x,X,h,H,z)=>flip([p(x,z*s,h),p(X,z*s,h),p(X,z*s,H),p(x,z*s,H)],s)
  const model=variant,SUV=model===2||model===3
  const color=coach?parseInt(liveries[model][2].slice(1),16):shade
  const sill=coach?1.46:SUV?1.023:.887,roof=coach?3.19:SUV?1.664:1.41
  const radius=coach?.48:SUV?.349:.318
  const base=ring(-a+.093,a-.063,w-.081,.18,.198)
  const bumper=ring(-a,a,w,.32,.14)
  const hip=ring(-a,a,w,sill-.156,.14)
  const ledge=ring(-a+.047,a-(coach?.047:.145),w-.027,sill,.177)
  belt(base,bumper,coach?color:trim)
  belt(bumper,hip,color);belt(hip,ledge,color,true)
  const back=coach?-a+.053:SUV?-1.998:-1.776
  const nose=coach?a-.054:1.276
  const rearTop=coach?-a+.117:SUV?-1.729:-1.145
  const frontTop=coach?a-.364:SUV?.726:.56
  const lower=ring(back,nose,w-.07,sill+.005,.086)
  const upper=ring(rearTop,frontTop,w-(coach?.085:.189),roof,.091)
  belt(lower,upper,black)
  const finish=ring(rearTop+.105,frontTop-.104,w-(coach?.158:.263),roof+.086,.108)
  belt(upper,finish,coach?painted:color,true)
  for(const s of signs){
    const j=s===1?5:1
    const lift=v=>[v[0],v[1]+.009,v[2]]
    screen([lower[j],lower[j+1],lift(upper[j+1]),lift(upper[j])].map(q=>{
      const t=p(s*.012,0,0),o=p(0,0,0)
      return [q[0]+t[0]-o[0],q[1],q[2]+t[2]-o[2]]
    }),s>0?0xffffff:0xb7c3c0)
    const z=s*(w+.034)
    for(const e of signs){
      const r=radius,x=e*axle,y=r-.018+s*e*tweak
      const at=(i,b)=>p(x+r*Math.cos(i*Math.PI/6),b,y+r*Math.sin(i*Math.PI/6))
      for(let i=0;i<12;i++)quad(at(i,z),at(i+1,z),at(i+1,z-s*.192),at(i,z-s*.192),black)
      tyre(onSide(s,x-r*1.017,x+r*1.017,y-r*1.017,y+r*1.017,w+.04))
      const glass=(u,t)=>p(u,s*(w-.059-(coach?.015:.119)*t),sill+.006+(roof-sill-.006)*t)
      if(!coach){
        const lo=e<0?back+.176:-.118,hi=e<0?-.232:nose-.163
        window(flip([glass(lo,.011),glass(hi,.011),glass(e<0?-.234:frontTop-.073,.97),glass(e<0?rearTop+.082:-.12,.97)],s))
        const h=sill-.223
        quad(...onSide(s,lo+.085,lo+.289,h,h+.039,w+.008),0x8a8d90)
        quad(...onSide(s,lo+.065,lo+.073,.345,h+.048,w+.005),trim)
      }
      const sign=e===1?1:-1
      const u=coach?.838:.491
      const Lamp=[p(e*(a+.011),s*u,sill-.409),p(e*(a+.011),s*(w-.15),sill-.413),
        p(e*(a+.011),s*(w-.15),sill-.206),p(e*(a+.011),s*(u-.091),sill-.269)]
      if(e>0)lamp(flip(Lamp,-s))
      else{
        quad(...Lamp,0xbd2e3b)
        quad(...end(-1,s*(u-.028),s*(w-.186),sill-.36,sill-.334,.018),0xf8c9a6)
      }
      quad(...onSide(s,e*(a-.385),e*(a-.143),sill-.341,sill-.254,w+.008),sign===1?0xffdcb3:0x9d2833)
    }
    if(coach){
      const X=back+.086,Y=nose-.086,L=rearTop+.091,R=frontTop-.091
      for(let i=0;i<8;i++){
        const at=(i,up)=>p(up?L+i*(R-L)/8:X+i*(Y-X)/8,s*(w-(up?.071:.057)),up?roof-.012:sill+.007)
        window(flip([at(i,false),at(i+1,false),at(i+1,true),at(i,true)],s))
      }
      const mural=decal('Shuttle '+model,coachPaint(model),1024,256)
      mural([...onSide(s,-a+.139,a-.139,.324,sill+.03,w+.006)])
      block(a-.34,s*(w+.204),.116,.659,roof-.087,roof+.024,0x293b5c)
      block(a-.32,s*(w+.451),.192,.128,roof-.648,roof-.047,0x273b5a)
      quad(...face(a-.426,s*(w+.402),s*(w+.509),roof-.617,roof-.086),0x9eb4c7)
    }else{
      block(1.01,s*(w-.012),.131,.285,sill+.069,sill+.158,black)
      block(.964,s*(w+.12),.172,.217,sill+.105,sill+.215,trim,color)
      quad(...face(.871,s*(w+.04),s*(w+.20),sill+.13,sill+.193),0x95b0be)
      if(SUV)block(-.38,s*(w-.287),2.014,.042,roof+.084,roof+.15,0xb8b9b6)
    }
    const x=coach?.702:.401
    const h=coach?.459:.378,H=coach?.665:.525
    if(s>0){
      grille(end(1,-x,x,coach?.867:.339,sill-(coach?.313:.193),.012))
      if(coach){
        quad(...end(1,-.888,.888,1.144,1.199,.018),steel)
        quad(...end(1,-.526,.526,.395,.562,.018),black)
        for(const e of signs){
          quad(...end(1,e*.88,e*1.037,.446,.592,.014),steel)
          quad(...end(1,e*.93,e*1.016,.485,.559,.018),0xfef0bf)
          for(let j=0;j<2;j++)quad(...onSide(e,4.198+j*.898,4.214+j*.898,.345,1.411,w+.017),black)
        }
      }
    }
    else quad(...end(-1,-x,x,H+.047,H+.091,.008),steel)
    plate(end(s,-.234,.234,h,H,.023),coach||model===2?0x91f1a1:0x558fff)
  }
  if(coach){
    block(-.95,0,3.69,1.764,roof+.066,roof+.35,0xd0d2d1,0xeeeedd)
    for(const dir of signs)for(let i=0;i<9;i++)
      quad(...onSide(dir,-2.64,-.19,roof+.107+i*.023,roof+.116+i*.023,.89),trim)
    for(const t of [-1.9,.03])block(t,0,.905,1.42,roof+.348,roof+.38,steel,0x7c8188)
    // The wrap steps down at the front passenger door.
    const led=(v,h)=>p(a-.033-.31*(h-sill)/(roof-sill),v,h)
    art.sign([led(.667,2.682),led(-.667,2.682),led(-.667,2.967),led(.667,2.967)],'校 園 穿 梭 巴 士','',{bg:'#161c22',fg:'#ffc16c',font:'500'})
  }
}
