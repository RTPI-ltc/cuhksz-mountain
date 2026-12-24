// Store the contact point in the same frame as the worktop. Local +z
// points towards the customer. The offset to the floor is filled in when
// the two ends of the walking route have been joined in pickup-routes.js.
// The sign above a tall serving window should stay in the same shot
// as the bag. The ordinary view favours the number on a lower desk.
export const tallWindow={rise:.839,zoom:.5,back:1.828,spread:.962}
export function handoff(s,n,x,z,h,{reverse=false,turn=false,side=1,view,look}={}){
  const {k,q}=s
  const angle=s.angle+(reverse?Math.PI:0)
  const stand=q(x,z+(reverse?-.651:.651))
  if(k.handovers.has(n))throw Error('Duplicate counter surface '+n)
  k.handovers.set(n,{face:q(x,z,h),stand,angle,side,turn,view,look})
}

export function attendant(s,x,z,look,turn=0,floor=0){
  if(!s.k.staff)return
  const [X,y,Z]=s.q(x,z,floor)
  s.k.staff.push({x:X,y,z:Z,angle:s.angle+Math.PI+turn,kind:'cook',look,
    seat:-1,top:0,reach:.502})
}

// A shallow steel pass outside the glass. Keep the bag away from the
// hot food wells, the sneeze guard and the payment reader. The small lip
// and two brackets are part of the architecture, even without an order.
export function pass(s,n,x=0,z=0,h=1.003,options){
  const {post}=s
  post(x,z+.329,.669,.394,h+.015,h+.043,0x90999c,0xe3e2da,0,true)
  post(x,z+.515,.67,.019,h+.043,h+.063,0xb2b5af,0xd3d4d5)
  for(const j of [-1,1]){
    post(x+.294*j,z+.286,.041,.356,h-.021,h+.015,0x85888a)
    post(x+.294*j,z+.263,.041,.163,h-.137,h-.017,0x777b7e)
  }
  handoff(s,n,x,z+.337,h+.043,options)
}
