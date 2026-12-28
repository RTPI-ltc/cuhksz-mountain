// Record the real reflection passes. Mirror cameras must stay out of
// the primary frame, use an oblique clip, and never feed back into the
// render target being sampled. Run on the unbundled renderer.
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage(),errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{
      if(/feedback loop|invalid_operation|shader error/i.test(m.text()))errors.push(m.text().slice(0,256))
    })
    await require('./open-studio.cjs')(page)
    const result=await page.evaluate(async()=>{
      const {renderer,camera,scene}=studio
      const {places}=await import('./src/places.js')
      const render=renderer.render,targets=new Map(),out={}
      let seen
      renderer.render=function(s,c){
        const target=renderer.getRenderTarget()
        if(s===scene&&c!==camera&&target&&c.isPerspectiveCamera){
          if(!targets.has(target))targets.set(target,targets.size+1)
          const p=c.projectionMatrix.elements
          if(!p.every(Number.isFinite)||Math.abs(p[2])+Math.abs(p[6])<.00001&&Math.abs(p[10]+1)<.00001)
            throw Error('Missing mirror clipping plane')
          // Water and polished floors also use a reflection pass, but
          // only upright mirrors preserve eye height.
          if(Math.abs(c.position.y-camera.position.y)<.002)seen.push(targets.get(target))
        }
        return render.call(this,s,c)
      }
      try{
        for(const name of ['hd206','hd206return','hd206bar','hd206low','hd208','hb205']){
          seen=[]
          pose(places[name][3],755,441)
          if(renderer.getRenderTarget()!==null)throw Error('Reflection framebuffer was not released')
          const gl=renderer.getContext()
          if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL error at '+name)
          out[name]=seen.slice()
        }
      }finally{renderer.render=render}
      return out
    })
    console.log(result)
    for(const name of ['hd206','hd206return','hd206low']){
      const seen=result[name]
      assert.ok(seen.length>=2&&seen.length<=3,name)
      assert.equal(new Set(seen).size,seen.length)
    }
    assert.ok(result.hd206bar.length>=1)
    assert.ok(!result.hd208.length&&!result.hb205.length)
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
