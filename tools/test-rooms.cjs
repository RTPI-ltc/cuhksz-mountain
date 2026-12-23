// Exercise the horizontal extent of furniture and ceiling lights against
// real, perforated floor outlines. Not all floors have plan data. Also
// report overlapping furniture, independent of how desks were oriented.
const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const inside=([x,z],P)=>{
  let v=false
  for(let j=0,i=P.length-1;j<P.length;i=j++){
    const [a,b]=P[i],[c,d]=P[j]
    if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))v=!v
  }
  return v
}
function overlap(A,B){
  let d=Infinity
  for(const P of [A,B])for(let j=0;j<2;j++){
    const [x,z]=P[j],[a,b]=P[j+1],len=Math.hypot(a-x,b-z)
    const project=([u,v])=>((a-x)*u+(b-z)*v)/len
    const p=A.map(project),q=B.map(project)
    d=Math.min(d,Math.max(...p)-Math.min(...q),Math.max(...q)-Math.min(...p))
    if(d<=0)return 0
  }
  return d
}
async function sample(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage()
    p.on('pageerror',console.error)
    await p.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await p.waitForFunction(()=>window.ready,null,{timeout:40000})
    return await p.evaluate(async()=>{
      const {ShapeUtils,Vector2}=await import('three')
      const pts=P=>P.map(([x,z])=>new Vector2(x,z))
      // A floor may clear the driveway and still have soil poking up
      // through an interior shelf. Triangulate each registered floor with
      // its holes, then clip to the actual ground mesh. The maximum on
      // each planar fragment necessarily occurs at a clipped vertex.
      let fragments=0
      const terrain=[]
      for(const [i,{outer,holes,y}] of model.rooms.entries()){
        const ring=pts(outer),cuts=holes.map(pts)
        const tris=ShapeUtils.triangulateShape(ring,cuts)
        const all=[ring,...cuts].flat().map(p=>[p.x,p.y])
        let height=-Infinity,peak
        for(const indices of tris){
          const tri=indices.map(j=>all[j])
          if(!at.drape(tri,tri,0,(poly)=>{
            fragments++
            for(const [x,h,z] of poly)if(h>height){
              height=h
              peak=[+x.toFixed(3),+z.toFixed(3)]
            }
          }))throw Error('Outside terrain grid at deck '+i)
        }
        if(!peak)throw Error('Empty deck '+i)
        if(height>y+.018)terrain.push(['terrain',i,+y.toFixed(3),...peak,+(height-y).toFixed(3)])
      }
      return {rooms:model.rooms,spans:model.spans,terrain,fragments}
    })
  }finally{await browser.close()}
}
async function main(){
  const {rooms,spans,terrain,fragments}=await sample()
  const faults=[...terrain]
  const norm=p=>[p.kind,+p.x.toFixed(3),+p.z.toFixed(3),+p.y.toFixed(3)]
  const seats=p=>!['pier','recess'].includes(p.kind)
  let checked=0,fixtures=0
  for(const [i,p] of spans.entries()){
    if(p.kind==='pier')continue
    const light=p.kind==='recess'
    if(light)fixtures++
    const eligible=rooms.filter(r=>light?Math.abs(r.y-p.y-.35)<.165:Math.abs(r.y-p.y)<.128)
    if(eligible.length){
      const P=p.corners
      const outside=P.some(([x,z],i)=>{
        const [u,v]=P[(i+1)%P.length]
        for(const t of [0,.25,.5,.75]){
          const a=[x+t*(u-x),z+t*(v-z)]
          if(!eligible.some(r=>inside(a,r.outer)&&!r.holes.some(h=>inside(a,h))))return true
        }
        return false
      })
      const near=eligible.some(r=>r.outer.some(([a,b])=>Math.abs(a-p.x)<100&&Math.abs(b-p.z)<100))
      if(near){
        checked++
        if(outside)faults.push(['edge',norm(p)])
      }
    }
    if(light)continue
    for(const [j,q] of spans.entries()){
      if((i>=j&&q.kind!=='pier')||q.kind==='recess'||Math.abs(q.y-p.y)>.169)continue
      if(Math.abs(p.x-q.x)>26||Math.abs(p.z-q.z)>26)continue
      const d=overlap(p.corners,q.corners)
      if(d<=.075)continue
      faults.push(['overlap',norm(p),norm(q),+d.toFixed(3)])
    }
  }
  const result={decks:rooms.length,fragments,checked,furniture:spans.filter(seats).length,fixtures,faults}
  const summary={...result,faults:faults.length}
  if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(result))
  console.log(summary)
  for(const fault of faults.slice(0,12))console.log(JSON.stringify(fault))
  assert.equal(faults.length,0,'Ground or furniture intersections')
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
