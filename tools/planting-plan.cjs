// Project the actual built model, including footprints absent from the source
// map, to a one metre planting exclusion raster. After changing a building or
// a road: rebuild once, run this tool and then re-run landscape.py.
const {chromium}=require('playwright')
const fs=require('node:fs')
const path=require('node:path')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage()
    p.on('pageerror',console.error)
    await p.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html')
    await p.waitForFunction(()=>window.ready,undefined,{timeout:35000})
    const {png,stats}=await p.evaluate(()=>{
      const canvas=document.createElement('canvas')
      canvas.width=2400;canvas.height=2000
      const ctx=canvas.getContext('2d')
      ctx.translate(1200,1000)
      const {min,max,abs}=Math
      const layers=[new Path2D(),new Path2D(),new Path2D(),new Path2D()]
      let buildings=0,pavement=0,trees=0
      const wide=/asphalt|twoway|highway|serviceLane|avenue|lagoon|reflection/
      const vegetation=/hedge|lawn|earth|sedum|pink|gold|bouquet/
      const hard=/teal|granite|terrazzo|ash|sand|redPavers|paving|slate|piazza|deck|oakDeck|piano|ironwood/
      for(const o of window.model.children){
        if(!o.isMesh)continue
        if(o.isInstancedMesh){
          if(!o.designedTree||!o.instanceColor)continue
          const m=o.instanceMatrix.array
          for(let t=0;t<o.count;t++){
            const i=t*16,x=m[i+12],z=m[i+14],r=Math.hypot(m[i],m[i+1],m[i+2])
            const c=layers[3]
            c.moveTo(x+r,z);c.arc(x,z,Math.max(1.5,r*.94),0,2*Math.PI);trees++
          }
          continue
        }
        if(/terrain|shuttles|lights|benches|Cycles|Wayfinding/i.test(o.name))continue
        const g=o.geometry,idx=g.index?.array,a=g.attributes.position.array
        if(!idx)continue
        const material=o.material.name,street=wide.test(material)
        if(vegetation.test(material))continue
        const paved=hard.test(material),sport=/courts|fields|tennis|basketball|sport|pitch/i.test(o.name)
        for(let j=0;j<idx.length;j+=3){
          const i=idx[j]*3,q=idx[j+1]*3,r=idx[j+2]*3
          const x=a[i],z=a[i+2],X=a[q],Z=a[q+2],u=a[r],v=a[r+2]
          const area=(X-x)*(v-z)-(Z-z)*(u-x)
          if(abs(area)<(street?.03:paved?.63:4))continue
          const h=(a[i+1]+a[q+1]+a[r+1])/3-window.at((x+X+u)/3,(z+Z+v)/3)
          if(h<-.85)continue
          const tier=h>2.17?2:street||sport?1:paved?0:1
          const layer=layers[tier]
          if(tier===2)buildings++;else pavement++
          // All polygons wind in the same direction for a non-zero union.
          layer.moveTo(x,z)
          if(area>0){layer.lineTo(X,Z);layer.lineTo(u,v)}
          else{layer.lineTo(u,v);layer.lineTo(X,Z)}
          layer.closePath()
        }
      }
      ctx.fillStyle='black';ctx.fillRect(-1200,-1000,2400,2000)
      // A hand-placed tree must not erase the structural mask behind it.
      for(const i of [0,3,1,2]){
        ctx.fillStyle=['#444','#aaa','#fff','#999'][i]
        ctx.fill(layers[i])
      }
      return {png:canvas.toDataURL().split(',')[1],stats:{buildings,pavement,trees}}
    })
    fs.writeFileSync(path.join(__dirname,'planting-plan.png'),Buffer.from(png,'base64'))
    console.log(stats)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
