// The west passage, wing and bus stop move together. Local distance
// along the upper terrace from the 181/182 roof and street fit (193/194).
// The lower restaurant remains level with the shopping court.
export const westInset=11.26
export const westX=-westInset*Math.cos(-.456),westZ=-westInset*Math.sin(-.456)
export const staffAxis=[-700.21+westX,-299.49+westZ,-1.243]
export const staffRoad=[[-733.16,-210.06],[-732.95,-213.973],[-732.5,-217],
  [-723.82,-252.478],[-704.2+westX,-298.58+westZ],[-674+westX,-387+westZ],[-638,-408]]

// Keep the survey dataset intact. The rider graph, surface paint and
// site guide all follow the same corrected approach, including shared
// endpoints of adjacent ways. East-west valley roads are unaffected.
const approaches=new Set([544131080,1280431216,1280431236,1280431237,1280431239,1280431240])
export function registerApproach(id,pts){
  if(!approaches.has(id))return pts
  return pts.map(([x,z])=>{
    if(x< -733||x> -659||z> -234)return [x,z]
    const t=Math.min(1,(-z-234)/57.6)
    return [x+westX*t,z+westZ*t]
  })
}
