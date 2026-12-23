// Measure the exposed area of flat paving against the final serrated DEM.
// Centroid-only checks miss single high points at the end of long thin ramps.
// Samples grouped by precinct name and 40 m block make platform errors local.
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage()
    p.on('pageerror',console.error)
    await p.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html')
    await p.waitForFunction(()=>window.ready,undefined,{timeout:35000})
    const result=await p.evaluate(()=>{
      const failures={},groups=new Map()
      let all=0
      const block=name=>groups.get(name)||groups.set(name,{name,samples:0,covered:0,blocks:new Map()}).get(name)
      for(const mesh of model.children){
        if(!mesh.isMesh||mesh.isInstancedMesh)continue
        const floors=mesh.name.endsWith(' · ground')
        const court=mesh.name==='Sport · running track and courts'||mesh.name.match(/basketball|tennis|playfield|sports deck/i)
        if(!floors&&!court)continue
        const g=mesh.geometry,ind=g.index?.array,a=g.attributes.position
        if(!ind)continue
        const group=block(mesh.name.replace(/ · ground$/,''))
        for(let k=0;k<ind.length;k+=3){
          const i=ind[k],j=ind[k+1],h=ind[k+2]
          const x=a.getX(i),y=a.getY(i),z=a.getZ(i),X=a.getX(j),Y=a.getY(j),Z=a.getZ(j)
          const u=a.getX(h),m=a.getY(h),v=a.getZ(h)
          const area=.5*Math.abs((X-x)*(v-z)-(Z-z)*(u-x))
          if(area<.014||!floors&&area<.37||Math.abs(x)>1350||Math.abs(z)>1050)continue
          const r=Math.ceil(Math.sqrt(area/.19))
          const w=area*2/(r*(r+1))
          for(let f=0;f<r;f++)for(let l=0;l<r-f;l++){
            const d=(f+1/3)/r,e=(l+1/3)/r
            const px=x+d*(X-x)+e*(u-x),pz=z+d*(Z-z)+e*(v-z)
            const delta=at(px,pz)-(y+d*(Y-y)+e*(m-y))
            all++
            group.samples+=w
            if(delta<.021)continue
            const key=Math.floor(px/40)+' '+Math.floor(pz/40)
            const value=group.blocks.get(key)??{area:0,depth:0}
            group.blocks.set(key,value)
            value.area+=w
            group.covered+=w
            if(delta>value.depth)Object.assign(value,{depth:delta,x:px,z:pz})
          }
        }
      }
      for(const {name,samples,covered,blocks} of groups.values()){
        if(covered<.3)continue
        const worst=[...blocks.values()].sort((a,b)=>b.area-a.area).slice(0,8)
        failures[name]={m2:Math.round(covered*10)*.1,all:Math.round(samples),
          worst:worst.map(o=>[Math.round(o.area),Math.round(o.x),Math.round(o.z),+o.depth.toFixed(2)])}
      }
      return {samples:all,failures}
    })
    // A lake can intersect its reed-fringed shoreline. Large patches on
    // land indicate a genuine loss of usable paving, steps or a playing field.
    const summary=Object.entries(result.failures).sort((a,b)=>b[1].m2-a[1].m2)
    console.log(result.samples,'samples, areas in square metres')
    for(const [name,o] of summary){
      console.log(name,Math.round(o.m2*10)/10,'/',o.all,o.worst.slice(0,3).map(e=>e.join(',')).join(' | '))
    }
    const blocked=summary.filter(([name,f])=>f.m2>(/lagoon/.test(name)?15:1))
    if(blocked.length||result.samples<1000000){
      console.error('Check terrain clearance',blocked.map(e=>e[0]))
      process.exitCode=1
    }
    if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],JSON.stringify(result,null,2))
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
