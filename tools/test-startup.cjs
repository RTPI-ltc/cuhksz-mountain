// Check the public entry URLs, the unbundled development pages and the
// previous-HTML / missing-chunk case with a separate Chrome profile per run.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const modes=process.argv.slice(3)
const local=['localhost','127.0.0.1','[::1]'].includes(new URL(root).hostname)
async function probe(browser,delivery,mode){
  const context=await browser.newContext({viewport:{width:1408,height:880},reducedMotion:'reduce'})
  try{
    const p=await context.newPage()
    const errors=[],traffic=[]
    const fallback=mode==='fallback'
    const bundle=mode==='bundle'||mode==='default'&&!local
    const test=new URL(delivery?'delivery.html':'./',root)
    test.search=mode==='default'?'':mode==='source'?'?source':'?bundle'
    test.hash=delivery?'order-4/inside':'minervaroad'
    if(fallback)await p.route('**/build/shared-*.js',r=>r.fulfill({status:404,body:'Simulated previous release'}))
    p.on('pageerror',e=>errors.push(e.message))
    p.on('response',r=>{
      const path=new URL(r.url()).pathname
      if(r.status()>=400&&!(fallback&&path.includes('/build/shared-')))errors.push(path+' '+r.status())
      traffic.push(path)
    })
    await p.addInitScript(()=>performance.setResourceTimingBufferSize(2000))
    await p.goto(test.href,{waitUntil:'commit',timeout:90000})
    await p.waitForSelector(delivery?'body[data-state="visit"]':'body.ready[data-view="minervaroad"]',{timeout:125000,state:'attached'})
    const stats=await p.evaluate(async()=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      const urls=performance.getEntriesByType('resource')
      const bytes=urls.reduce((s,e)=>s+e.encodedBodySize,0)
      return {ms:Math.round(performance.now()),MiB:+(bytes/1048576).toFixed(2)}
    })
    const js=traffic.filter(f=>f.endsWith('.js'))
    const data=traffic.filter(f=>f.includes('/data/')||f.endsWith('.field'))
    console.log(mode,delivery?'delivery':'map',{...stats,requests:traffic.length,js:js.length,assets:data.length})
    assert.deepEqual(errors,[])
    const packed=bundle||fallback
    const required=['ground.jpg','glazing.jpg','skylight.volume','foliage.png','sky.jpg','window-prints.jpg','wind-prints.jpg']
    const sources=['grid.json','surface.bin','trees.bin','campus.geojson']
    for(const file of required)assert.ok(data.some(f=>f.endsWith('/'+file)),file)
    assert.equal(data.filter(f=>f.endsWith('.field')).length,Number(packed))
    for(const file of sources)assert.equal(data.some(f=>f.endsWith('/'+file)),!packed,file)
    assert.equal(data.length,new Set(data).size,'duplicate map downloads')
    const duplicates=js.filter((file,i)=>i!==js.indexOf(file))
    assert.deepEqual(duplicates,[],'duplicate modules '+duplicates.join(', '))
    assert.equal(js.some(f=>f.includes('/src/world.js')),!bundle)
    if(bundle||fallback)assert.ok(js.some(f=>f.includes('/build/shared-')))
    if(bundle)assert.ok(js.length<=6,'unexpected script fan-out')
    if(delivery){
      assert.ok(await p.locator('#back').isVisible())
    }else{
      await p.keyboard.press('v')
      await p.waitForSelector('#exitwalk:visible',{timeout:7000})
      await p.keyboard.press('Escape')
      await p.keyboard.press('r')
      await p.waitForSelector('#comparison[open]',{timeout:7000})
      assert.match(await p.getAttribute('#sourcePhoto','href'),/69984771\/imgs\/mobile_f.jpg/)
    }
    assert.deepEqual(errors,[])
  }finally{await context.close()}
}
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    for(const mode of modes.length?modes:local?['default','bundle','fallback']:['default','source']){
      for(const delivery of [false,true])await probe(b,delivery,mode)
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
