// Shared details of the public interiors. The room datum is the finished
// floor. Walls are split at walkable openings, including their transoms.
import {site,pi,signs,arc} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {beam,column} from './spatial.js'

export const cream=0xf4f1e9,ink=0x393d42,oak=0xb47544

export function wall(s,a,b,w,lo,hi,c=cream){
  const len=s.k.dist(a,b),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
  s.post((a[0]+b[0])/2,(a[1]+b[1])/2,len,w,lo,hi,c,c,yaw,lo>.4)
}
export function lights(s,panes,a,b,n,lo,hi,w=.092,c=ink,rail=true){
  const f=edge(s,a,b),step=f.w/n,{q}=f.l
  for(let i=0;i<=n;i++){
    f.bar(step*i-w*.5,step*i+w*.5,lo,hi,c,.13,-.064)
    if(i>0)panes.push([q(step*(i-1),0,lo),q(step*i,0,lo),q(step*i,0,hi),q(step*(i-1),0,hi)])
  }
  for(const y of [lo,hi])f.bar(0,f.w,y-w*.5,y+w*.5,c,.142,-.074)
  if(rail)f.bar(0,f.w,lo+1.042,lo+1.117,c,.084,-.041)
}

export function entry(s,a,b,gap,width,hi,text='',face=1,colour=cream,height=2.678){
  const f=edge(s,a,b),left=gap-width*.5,right=gap+width*.5
  f.bar(0,left,-.019,hi,colour,.227,-.114)
  f.bar(right,f.w,-.019,hi,colour,.227,-.114)
  f.bar(left,right,height,hi,colour,.227,-.114,colour,true)
  for(const x of [left,right])f.bar(x-.066,x+.065,0,height,frame,.301,-.15)
  f.bar(left-.063,right+.063,height-.091,height+.026,frame,.302,-.151)
  if(text){
    const e=face===1?f:edge(s,b,a),x=face===1?gap:f.w-gap
    const m=Math.min(.92,width*.51)
    e.sign(x-m,x+m,height+.119,height+.462,text,'',{fg:'#f5efe6',bg:'#563b6b'},.159)
  }
}
export function analogClock(e,x,y,r=.29){
  const {q,k}=e.l
  const p=(a,size,d=.073)=>q(x+r*size*Math.sin(a),d,y+r*size*Math.cos(a))
  for(let i=0;i<24;i++){
    const a=i*pi/12,b=a+pi/12
    k.triangle(q(x,.048,y),p(a,.919,.048),p(b,.919,.048),0xfffbeb)
    k.quad(p(a,.913,.047),p(b,.913,.047),p(b,1.036),p(a,1.036),metal)
    k.quad(p(a,1.036),p(b,1.036),p(b,1.036,-.012),p(a,1.036,-.012),frame)
    if(i%2===0)beam(k,p(a,i%6?.797:.656),p(a,.89),r*.048,r*.057,ink)
  }
  for(const [a,l,w] of [[4.82,.51,.07],[1.26,.78,.043]])beam(k,p(a+pi,.136),p(a,l),w*r,.019,frame)
}

export function pot(s,x,z,r=1){
  const {k,q}=s
  column(s,x,z,.147*r,0,.443*r,0xe1e1d5,10,.207*r)
  s.base(arc(x,z,.214*r,.214*r,0,2*pi,10),.421*r,.458*r,cream,0x523f33)
  for(let i=0;i<19;i++){
    const a=i*2.396,leaf=(u,v,y)=>q(...k.point(x,z,u*r,v*r,a),y*r)
    const h=1.45-i*.029+.13*Math.cos(i),w=.16+i*.029
    const tone=[0x3a6528,0x4d743c,0x34533b,0x486234][i%4]
    const P=(d,u)=>leaf(d*w,u,.418+(h-.418)*Math.sin(d*(1.731+.039*i))**.55)
    for(let j=0;j<4;j++){
      const v=j/4,V=(j+1)/4,a=.044*Math.sin(v*pi),b=.044*Math.sin(V*pi)
      k.quad(P(v,-a),P(V,-b),P(V,b+.001),P(v,a+.001),tone)
    }
  }
}
export function ball(s,x,z,h,r=.118,tone=0xc76c37){
  s.k.revolved(7,10,(i,a)=>{
    const t=i*pi/7-pi*.5,d=r*Math.cos(t)
    return [s.q(x+d*Math.cos(a),z-d*Math.sin(a),h+Math.sin(t)*r),i===3?0x65422f:tone]
  })
}
export function ballRack(s,x,z,a){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  for(const j of signs){
    g.post(.762*j,0,.059,.416,.033,1.19,milk)
    for(const i of signs)g.post(.676*j,i*.145,.046,.045,.011,1.163,metal)
  }
  for(let i=0;i<3;i++){
    const h=.115+i*.347
    g.post(0,0,1.53,.412,h-.054,h,frame)
    g.post(0,.196,1.56,.033,h,h+.058,metal)
    for(let j=-2;j<=2;j++){
      if((3*i+j)%5===0)continue
      const tint=[0xdec357,0xeeece0,0xc56534,0x885130,0xdee0d2][(j+7+i)%5]
      ball(g,j*.281,.011,h+.118,.116,tint)
    }
  }
  g.post(0,0,1.553,.455,1.139,1.208,milk)
}

export function tableTennis(s,x,z,num,blue=0x302e65,folding=false){
  const {post,patch}=s
  for(const i of signs){
    post(x,z+i*.69,1.525,1.372,.689,.76,ink,blue,0,true)
    for(const j of signs){
      if(folding){
        const u=x+.612*j,v=z+i*.984
        beam(s.k,s.q(u,v,.091),s.q(u,z+i*.531,.682),.064,.052,0xa43839)
        beam(s.k,s.q(u,v,.091),s.q(u,z+i*1.022,.68),.051,.053,0xc1443e)
        post(u,v,.076,.097,.015,.108,0x292735)
        post(u,v,.081,.099,.115,.157,0xd2af60)
        continue
      }
      post(x+.616*j,z+i*.996,.053,.07,.068,.69,frame)
      post(x+.618*j,z+i*.584,.065,.095,.087,.69,ink)
      post(x+.616*j,z+i*.796,.076,.687,.118,.172,metal)
      post(x+.617*j,z+i*1.038,.092,.1,.015,.112,ink)
    }
    post(x,z+i*(folding?.916:1.013),1.249,.061,.154,.223,folding?0x9d3838:ink)
    patch(x,z+1.356*i,1.515,.024,milk,.764)
    patch(x+.744*i,z,.023,2.697,milk,.764)
    post(x+.819*i,z,.036,.034,.641,.924,metal)
    post(x+.782*i,z,.203,.068,.684,.734,frame)
  }
  patch(x,z,.007,2.70,milk,.764)
  // Short taut net, navy edging, a small card on the aisle side.
  post(x,z,1.657,.013,.785,.902,0x49505d)
  post(x,z,1.668,.016,.902,.915,milk)
  if(num==null)return
  const n=edge(s,[x+.443,z+1.394],[x+.736,z+1.394])
  n.bar(.017,.265,.769,.973,0x272451,.045)
  n.sign(.036,.252,.788,.959,String(num),'',{bg:'#29265b',fg:'#ffffff'},.057)
  if(num%3===1)ball(s,x-.435,z+.863,.789,.021,0xfdf9e7)
}
