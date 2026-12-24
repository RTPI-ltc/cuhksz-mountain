// Chrome playback, first-gesture loading, persistence, muting and network loss.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const errors=[]
    const page=await browser.newPage({viewport:{width:1280,height:800}})
    page.on('pageerror',e=>errors.push(e.message))
    const requests=[]
    page.on('request',r=>{if(r.url().includes('ride-foley.wav'))requests.push(r.url())})
    await page.addInitScript(()=>{
      const p=AudioBufferSourceNode.prototype,play=p.start,stop=p.stop
      window.audioEvents=[]
      p.start=function(at,offset,duration){
        const b=this.buffer,from=Math.floor(offset*b.sampleRate)
        const to=Math.floor((offset+duration)*b.sampleRate)
        let peak=0
        for(const s of b.getChannelData(0).subarray(from,to))peak=Math.max(peak,Math.abs(s))
        window.audioEvents.push({offset,duration,peak,remaining:b.duration-offset-duration})
        return play.apply(this,arguments)
      }
      p.stop=function(){window.audioEvents.push('stop');return stop.apply(this,arguments)}
    })
    const url=root+'delivery.html?benchmark'+(process.env.BUNDLE?'&bundle':'')+'#order-4'
    const load=async()=>{
      await page.goto(url)
      await page.waitForFunction(()=>window.bench?.draws>2,null,{timeout:60000})
    }
    const sound=page.locator('#sound')
    await load()
    assert.equal(requests.length,1)
    assert.deepEqual(await page.evaluate(()=>window.audioEvents),[])
    assert.equal(await sound.getAttribute('aria-pressed'),'true')
    await page.click('#accept')
    await page.waitForFunction(()=>window.audioEvents.some(s=>s.duration>1))
    await sound.click()
    assert.equal(await sound.getAttribute('aria-pressed'),'false')
    await page.waitForFunction(()=>window.audioEvents.includes('stop'))
    await sound.click()
    await page.waitForFunction(()=>window.audioEvents.some(s=>s.offset===0))
    const clips=(await page.evaluate(()=>window.audioEvents)).filter(e=>e!=='stop')
    assert.ok(clips.every(s=>s.remaining>-.001&&s.peak>.05&&s.peak<1))
    assert.equal(requests.length,1)
    await sound.click()
    await page.reload()
    await page.waitForFunction(()=>window.bench?.draws>2,null,{timeout:60000})
    await page.click('#accept')
    assert.equal(await sound.getAttribute('aria-pressed'),'false')
    assert.equal(requests.length,1)
    await page.route('**/ride-foley.wav',route=>route.abort())
    await sound.click()
    await page.keyboard.down('w')
    await page.waitForFunction(()=>window.bench?.speed>1)
    await page.keyboard.up('w')
    assert.equal(requests.length,2)
    assert.deepEqual(errors,[])
    console.log('First click, stop, button, muted reload and offline ride passed.',clips)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
