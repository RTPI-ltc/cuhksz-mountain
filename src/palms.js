import {pi,signs} from './site.js'
import {randomStream} from './random.js'

// Reuse a single hand-plotted pinnate leaf. Stem and pinnules fold across
// two curved ribbons, so the underside still reads from a pedestrian's view.
function leaf(c,w,h){
  const rng=randomStream(21915)
  const root=h*.5
  for(const sign of signs)for(let i=0;i<79;i++){
    const t=.037+.95*i/79
    const x=t*w,breadth=(.35+.65*Math.cos((t-.38)*2.35))*(1-t**5)
    const d=h*(.352+.122*rng())*breadth
    const tip=x+(21+91*t)*(1-t*t)+7*rng()
    const reach=root+sign*d,s=4+rng()*3
    c.beginPath();c.moveTo(x-s,root)
    c.bezierCurveTo(x+d*.042,root+sign*d*.24,tip-d*.41,reach,tip,reach+sign*4)
    c.bezierCurveTo(tip-d*.32,reach-sign*d*.15,x+s+17,root+sign*d*.36,x+s,root);c.closePath()
    const v=Math.floor(181+rng()*70)
    c.fillStyle='rgb('+Math.round(v*.94)+','+v+','+Math.round(v*.75)+')';c.fill()
    c.strokeStyle='#d9dfbd';c.lineWidth=1.2;c.stroke()
  }
  c.fillStyle='#e1d787';c.beginPath();c.moveTo(0,root-7);c.lineTo(w-5,root)
  c.lineTo(0,root+7);c.fill()
}
function bark(c,w,h){
  const rng=randomStream(1773)
  c.fillStyle='#a29477';c.fillRect(0,0,w,h)
  for(let y=0;y<h;y+=1.27){
    c.fillStyle=rng()<.4?'#33291a29':'#f3e9cf30'
    c.fillRect(0,y,w,1.21)
  }
  for(let i=0;i<13;i++){
    const y=i*h/13
    c.beginPath();c.moveTo(-6,y);c.bezierCurveTo(35,y+2,98,y-8,w+5,y)
    c.strokeStyle='#635948';c.lineWidth=2.9;c.stroke()
    c.fillStyle='#eadcbc';c.fillRect(0,y+2,w,1.97)
    for(let j=0;j<34;j++){
      c.fillStyle=rng()<.48?'#3b37294d':'#eee9da69'
      c.fillRect(rng()*w,y+rng()*17,2+rng()*10,1.91)
    }
  }
}
export function featherPalm(s,u,v,h,seed,r=1){
  const {k}=s,rng=randomStream(seed)
  if(!s.clear(u,v,.481))return
  k.art.illustration('Palm sheaths',256,256,bark)
  k.art.illustration('Palm leaf',1024,512,leaf)
  const root=s.y(u,v),lean=rng()*.35-.18,dx=rng()*.27-.11
  function point(x,z,y){
    return k.lift(s.p(u+x+dx*y/h,v+z+lean*y/h),root+y)
  }
  const rings=[[-.15,.272],[.544,.204],[h*.33,.166],[h*.76,.162],[h-.98,.208],[h-.71,.192],[h,.13]]
  for(let j=1;j<rings.length;j++)for(let i=0;i<10;i++){
    const q=(n,l)=>point(Math.cos(n*pi*.2)*rings[l][1]*r,Math.sin(n*pi*.2)*rings[l][1]*r,rings[l][0])
    const p=[q(i,j-1),q(i,j),q(i+1,j),q(i+1,j-1)]
    if(j===6)k.quad(...p,0x72884a)
    else k.art.put('Palm sheaths',p,[[0,0],[0,1],[1,1],[1,0]],j===1?0xd1c7b5:0xffffff)
  }
  for(let n=0;n<19;n++){
    const yaw=seed+n*2.4+rng()*.37
    const a=Math.cos(yaw),b=Math.sin(yaw),rise=n/19
    const start=h-.314+.547*rise
    const length=(2.814+rng()*1.227)*r
    const span=length*(.706+.267*Math.sin(rise*pi*1.58)-.198*rise)
    const d=(.429+rise*.981)*length
    const tip=(.626-.47*rise)*length
    const scale=(.494+rng()*.317)*r
    const color=[0x4b6d39,0x2c5834,0x3b703a,0x558134,0x457441,0x366133,0x738944][n%7]
    function q(t,m){
      const u=span*(1-(1-t)**1.254),v=scale*m
      const y=start+t*d-t*t*(.54*length+tip)-.452*Math.abs(m)*Math.sin(t*2.56)
      return point(a*u-b*v,b*u+a*v,y)
    }
    for(const side of signs)for(let i=0;i<5;i++){
      const t=i/5,T=(i+1)/5,b=.5+side*.5
      k.art.put('Palm leaf',[q(t,0),q(T,0),q(T,side),q(t,side)],[[t,.5],[T,.5],[T,b],[t,b]],color)
    }
  }
}

// Potted cycads at the clinic and the white lobby pots. Each frond uses
// both halves of the feather atlas and curls over the edge of its pot.
export function cycad(s,x,z,b,seed=0,r=1){
  const {k,q}=s,rng=randomStream(296+seed)
  k.art.illustration('Palm leaf',1024,512,leaf)
  for(let i=0;i<17;i++){
    const angle=seed+i*2.399+.117*rng(),a=Math.cos(angle),c=Math.sin(angle)
    const upright=i/17,reach=r*(.63+.191*rng())*(1-upright*.563)
    const w=(.084+rng()*.085)*r
    const green=[0x739641,0x3d742d,0x457642,0x226135,0x67944f][(i+seed)%5]
    function p(t,m){
      const u=reach*(.043+t),v=m*w
      const level=r*t*(.691+.291*upright+.16*rngByLeaf)-r*t*t*(.65-.544*upright)
      return q(x+a*u-c*v,z+c*u+a*v,b+level-w*.272*Math.abs(m))
    }
    const rngByLeaf=rng()
    for(let j=0;j<3;j++){
      const t=j/3,h=t+1/3
      for(const m of signs)k.art.put('Palm leaf',[p(t,0),p(h,0),p(h,m),p(t,m)],
        [[t,.5],[h,.5],[h,.5+m*.5],[t,.5+m*.5]],green)
    }
  }
}

export function timberPot(s,x,z,seed=0,h=.028,w=.698){
  if(!s.clear(x,z,.496))return
  const {post}=s,r=.5*w,top=h+.571
  post(x,z,w,w,h+.047,top,0x623624,0x36251b)
  for(const m of signs){
    for(const n of signs)post(x+r*m,z+r*n,.069,.068,h-.02,top+.039,0x48241f)
    for(const t of [h+.094,top-.064]){
      post(x+r*m,z,.073,w,t,t+.062,0x4d2821)
      post(x,z+r*m,w,.073,t+.001,t+.065,0x4d2821)
    }
    for(let j=0;j<5;j++){
      const u=r*(j-2)*.392
      post(x+r*m,z+u,.031,.012,h+.128,top-.05,0x45201b)
      post(x+u,z+r*m,.012,.031,h+.129,top-.051,0x45201b)
    }
  }
  cycad(s,x,z,top-.01,seed,w/.719)
}
