// The film should fit on phones and the order should open without scanning a code.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900}})
    const errors=[]
    page.on('console',m=>{if(m.type()!=='warning')console.log(m.text().slice(0,250))})
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(base,{waitUntil:'domcontentloaded',timeout:90000})
    await page.locator('#play').click({timeout:65000})
    await page.waitForFunction(()=>document.querySelector('video').currentTime>0,null,{timeout:60000})
    // SimpleHTTPServer has no byte ranges. Advance playback if the
    // end of the file isn't seekable yet.
    await page.locator('video').evaluate(v=>v.textTracks[0].mode='hidden')
    await page.waitForFunction(()=>document.querySelector('video').textTracks[0].cues?.length===10)
    await page.locator('video').evaluate(v=>{
      if(v.seekable.length&&v.seekable.end(0)>=34)v.currentTime=33.5
      else v.playbackRate=5
    })
    await page.waitForFunction(()=>document.querySelector('video').currentTime>=33,null,{timeout:90000})
    const info=await page.locator('video').evaluate(v=>{
      v.pause()
      return [v.videoWidth,v.videoHeight,v.duration]
    })
    assert.deepEqual(info,[1920,1080,36])
    await page.waitForFunction(()=>document.querySelector('video').textTracks[0].activeCues?.[0]?.text.includes('二维码'))
    for(const [width,height] of [[1440,900],[375,812],[320,568],[568,320],[667,375],[844,390]]){
      await page.setViewportSize({width,height})
      await page.waitForTimeout(160)
      const bad=await page.evaluate(()=>[...document.querySelectorAll('#film, #film a, #film button, #film video')].filter(e=>{
        const r=e.getBoundingClientRect()
        return !r.width||r.right>innerWidth+.5||r.bottom>innerHeight+.5||r.x<0||r.y<0||e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1
      }).map(e=>e.tagName))
      console.log(width,height,info,bad)
      if(process.env.PLAYER_SHOTS)await page.screenshot({path:process.env.PLAYER_SHOTS+'/film'+width+'.jpg'})
      assert.deepEqual(bad,[])
    }
    await page.setViewportSize({width:375,height:812})
    await page.locator('.film-order').click()
    await page.waitForURL('**/delivery.html#order-2-gate')
    await page.getByText(/老长沙盖码饭/).first().waitFor({timeout:45000})
    assert.deepEqual(errors,[])
    console.log('Player, time track and order checked at',page.url())
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
