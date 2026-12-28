// Court-side details shared by both groups of outdoor pitches.
// The transparent part of the backboard is open geometry. The white
// rectangle, tinted edge, diagonal braces and net draw in a single batch.
import {site,signs,pi} from './site.js'
import {beam,column} from './spatial.js'

export function basket(s,baseline,rim,dir,paint,shaw=false){
  const {k,q}=s
  const back=rim+dir*.377,pole=baseline+dir*.54,c=shaw?0x486b84:paint?0x288b79:0x22779d
  const chalk=0xe8ece6,dark=0x3b6462,red=0xd74c2d
  const solid=(x,z,w,d,y,Y,color)=>s.post(x,z,w,d,y,Y,color,color,0,true)
  column(s,pole,0,.121,-.022,3.314,c,9,.097)
  column(s,pole,0,.169,0,.395,c,9,.137)
  solid(pole,0,.443,.451,-.072,.105,c)
  if(shaw){
    const blue=0x22489b
    solid(pole+.38*dir,0,1.861,1.083,-.029,.806,blue)
    solid(pole,0,.743,.747,.71,2.153,blue)
    for(const side of signs){
      beam(k,q(pole-dir*.41,side*.469,.392),q(pole,side*.258,1.439),.187,.098,blue)
      beam(k,q(pole,.286*side,2.117),q(back,.337*side,3.692),.094,.099,chalk)
    }
    solid(pole-dir*.383,0,.029,.452,.771,1.071,0x22448c)
  }
  solid((back+pole)*.5,0,Math.abs(pole-back),.163,3.174,3.362,c)
  for(const side of signs){
    beam(k,q(pole,0,2.467),q(back,.388*side,3.362),.057,.063,dark)
    beam(k,q(pole-dir*.343,0,3.261),q(back,.826*side,3.863),.039,.041,c)
    solid(back,.893*side,.075,.068,2.895,3.999,c)
    solid(back-dir*.039,.869*side,.012,.041,2.926,3.966,chalk)
    solid(back,.289*side,.031,.042,3.042,3.499,chalk)
  }
  for(const y of [2.908,3.943]){
    solid(back,0,.065,1.818,y-.02,y+.054,c)
    solid(back-dir*.04,0,.018,1.777,y,y+.037,0xf2f5f0)
  }
  for(const y of [3.046,3.458])solid(back,0,.037,.596,y,y+.041,chalk)
  solid(rim+dir*.26,0,.224,.093,2.994,3.063,red)
  const p=(i,r,y)=>q(rim+Math.cos(i*pi/6)*r,Math.sin(i*pi/6)*r,y)
  for(let i=0;i<12;i++){
    const a=p(i,.23,3.046),b=p(i+1,.23,3.046)
    beam(k,a,b,.028,.025,red)
    const low=p(i+.5,.114,2.652),high=p(i+.5,.17,2.867)
    for(const point of [a,b])beam(k,point,high,.009,.011,chalk)
    beam(k,high,low,.011,.012,0xd1ccc1)
    beam(k,low,p(i+1.5,.114,2.652),.008,.009,0xd1ccc1)
  }
}

// Loosely model the movement of a player planting a foot or running.
// A slight rotation of the shoulders counter-balances the stride.
export function athlete(s,x,z,shirt,running){
  const g=site(s.k,[...s.p(x,z),s.angle+(x>0?pi:0)+(running?.09:.36)],s.y(x,z))
  const {q,k}=g,skin=0xd29975,hair=0x312d2f,shorts=0x303843,sock=0xece9de
  const r=Math.abs(Math.sin(x*21.7+z*7.21))
  const scale=.938+r*.126
  const joint=(u,v,h)=>q(u,v,h*scale+.021)
  const join=(a,b,d,e,color,t=d,u=e)=>beam(k,a,b,d,t,color,e,u)
  function oval(x,z,y,w,d,h,c,n=7){
    k.revolved(4,n,(i,phi)=>{
      const a=pi*(i/4-.5),b=Math.cos(a)
      return [joint(x+Math.cos(phi)*b*w,z-Math.sin(phi)*b*d,y+h*Math.sin(a)),c]
    })
  }
  const lean=running?.18:.114,H=running?.878:.91
  const waist=joint(0,0,H),upper=joint(lean,0,H+.528)
  join(waist,upper,.303,.411,shirt,.237,.217)
  join(joint(-.027,0,H-.087),joint(.019,0,H+.064),.319,.311,shorts,.218,.206)
  join(upper,joint(lean+.026,0,H+.613),.117,.11,skin)
  oval(lean+.041,0,H+.707,.121,.107,.15,skin,8)
  oval(lean+.024,0,H+.767,.128,.114,.112,hair,8)
  if(r>.67)oval(lean-.102,0,H+.794,.066,.071,.069,hair,6)
  for(const side of signs){
    const drive=side*(running?.302:.089),bias=side*r*.043
    const hip=joint(0,.088*side,H)
    const knee=joint(.09+drive*.719,.106*side,H-.42+(side>0&&running?.079:0))
    const heel=joint((side>0?1.1:1.55)*drive,(running?.113:.206)*side,side<0&&running?.306:.105)
    const split=(a,b,t)=>a.map((p,i)=>p+(b[i]-p)*t)
    join(hip,split(hip,knee,.697),.194,.139,shorts,.221,.176)
    join(split(hip,knee,.703),knee,.124,.091,skin)
    join(knee,heel,.107,.072,skin)
    join(split(knee,heel,.702),heel,.087,.082,sock)
    const toe=[heel[0]+.147*Math.cos(g.angle),heel[1]+(running&&side<0?-.127:-.041),heel[2]+.147*Math.sin(g.angle)]
    join(heel,toe,.09,.113,sock,.142,.111)
    join([heel[0],heel[1]-.059,heel[2]],[toe[0],toe[1]-.049,toe[2]],.095,.115,shirt,.036,.033)
    const a=joint(lean-bias,.159*side,H+.489)
    const b=joint(.011-.823*drive,.247*side,H+.219+Math.abs(drive)*.22)
    const c=joint(.193-drive,.219*side,H+(running?.214-.68*drive:.122+bias))
    join(a,b,.111,.083,skin)
    join(a,split(a,b,.391),.148,.117,shirt)
    join(b,c,.089,.058,skin)
    join(c,split(b,c,1.32),.071,.056,skin)
  }
}
