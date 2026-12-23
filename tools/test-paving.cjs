// Check the approach across the width of every recorded doorway. Use the
// same walking height as the player and sample the baked ground texture only
// when no path or upper deck is present. Turf is a review cue, not proof.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',e=>console.error(e.message))
    await page.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await page.waitForFunction(()=>window.ready,null,{timeout:45000})
    const report=await page.evaluate(async()=>{
      const {footing}=await import(new URL('src/footing.js',document.baseURI))
      const {model,at}=window,foot=footing(model,at)
      const grid=await (await fetch('data/grid.json')).json()
      const texture=model.getObjectByName('Shenxian Ridge · terrain').material.map.image
      const canvas=document.createElement('canvas')
      canvas.width=texture.width;canvas.height=texture.height
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      ctx.drawImage(texture,0,0)
      function coord(x,axis){
        const i=Math.max(1,axis.findIndex(f=>f>x))
        const t=(x-axis[i-1])/(axis[i]-axis[i-1])
        return grid.knots[i-1]+t*(grid.knots[i]-grid.knots[i-1])
      }
      const rows=[]
      for(const [id,{p,angle,width}] of model.thresholds.entries()){
        const [x,y,z]=p,c=Math.cos(angle),s=Math.sin(angle)
        let turf=0,clear=0
        const colors=[]
        for(const side of [-.36,-.18,0,.18,.36]){
          const row=[]
          let h=y
          for(const d of [.42,.82,1.28,1.74]){
            const u=x+side*width*c-d*s,v=z+side*width*s+d*c
            const high=foot.test(u,v,h,.345,.357)
            if(high===null){row.push('x');continue}
            clear++
            h=high
            if(h>at(u,v)+.003){row.push('p');continue}
            const [r,g,b]=ctx.getImageData(Math.floor(coord(u,grid.x)*canvas.width),
              Math.floor(coord(v,grid.z)*canvas.height),1,1).data
            if(g>r*1.03&&g>b*1.17){row.push('g');turf++}else row.push('.')
          }
          colors.push(row.join(''))
        }
        rows.push({id,p,angle,width,turf,clear,colors})
      }
      return rows
    })
    if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(report))
    const check=report.filter(x=>x.turf||x.clear<7)
    console.log(report.length,'doorways,',check.length,'approaches to review. g = turf, x = obstruction, p = platform or paving')
    for(const r of check)console.log(r.id,r.p.map(n=>n.toFixed(2)).join(' '),r.width.toFixed(2),r.colors.join(' '))
    assert(report.length>0,'No registered doors')
    assert.equal(check.length,0,'Review door approaches flagged above')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
