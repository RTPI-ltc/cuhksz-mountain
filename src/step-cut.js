// Cut horizontal treads where they meet a sloping walk. Work in the
// direction of increasing chainage, from the uphill to the downhill side.
// The nosing should finish over the curb, before it disappears below grade.
export function tread(s,a,b,lo,y,depth,paving=.2,nosing=1){
  const {k}=s
  const n=k.dist(a,b),angle=Math.atan2(b[1]-a[1],b[0]-a[0])
  const at=(d,t=0)=>k.point(...a,d,t,angle)
  const gap=t=>s.y(...a)+y-k.at(...s.p(...at(t)))-paving
  if(gap(n)<-.025)return
  let start=0
  if(gap(0)<-.026){
    let l=0,h=n
    for(let i=0;i<14;i++){
      const m=(l+h)/2
      if(gap(m)>=-.026)h=m
      else l=m
    }
    start=h
  }
  if(n-start<.081)return
  const m=(n+start)*.5
  s.post(...at(m),n-start,depth+.003,lo,y,0x938e89,0xd2d1ca,angle)
  s.patch(...at(m),n-start-.011,depth-.006,'granite',y+.013,0xffffff,angle)
  s.patch(...at(m,(depth*.5-.039)*nosing),n-start-.017,.051,0xddd7cd,y+.023,0xffffff,angle)
}
