// The film should fit on phones and the order should open without scanning a code.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const base=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900}})
    const errors=[],requests=[]
    page.on('request',r=>{if(/\.mp4\b/.test(r.url()))requests.push(r.url())})
    page.on('console',m=>{if(m.type()!=='warning')console.log(m.text().slice(0,250))})
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(base,{waitUntil:'domcontentloaded',timeout:90000})
    assert.equal(requests.length,0)
    await page.locator('#play').click({timeout:65000})
    await page.waitForFunction(()=>document.querySelector('#film video').currentTime>0,null,{timeout:60000})
    // Use tools/preview.py or a server that supports byte ranges so the
    // browser can seek to the same frame across encodes.
    await page.locator('#film video').evaluate(v=>v.textTracks[0].mode='hidden')
    await page.waitForFunction(()=>document.querySelector('#film video').textTracks[0].cues?.length===11)
    await page.locator('#film video').evaluate(v=>{
      if(v.seekable.length&&v.seekable.end(0)>=34)v.currentTime=33.5
      else v.playbackRate=5
    })
    await page.waitForFunction(()=>document.querySelector('#film video').currentTime>=33,null,{timeout:90000})
    const info=await page.locator('#film video').evaluate(v=>{
      v.pause()
      return [v.videoWidth,v.videoHeight,v.duration]
    })
    assert.deepEqual(info,[1920,1080,36])
    await page.waitForFunction(()=>document.querySelector('#film video').textTracks[0].activeCues?.[0]?.text.includes('二维码'))
    assert.ok(requests.every(url=>!url.includes('vertical')))
    const checkSize=async tall=>{
      for(const [width,height] of [[1440,900],[375,812],[320,568],[568,320],[667,375],[844,390]]){
        await page.setViewportSize({width,height})
        await page.waitForTimeout(160)
        const bad=await page.evaluate(()=>[...document.querySelectorAll('#film, #film a, #film button, #film video')].filter(e=>{
          const r=e.getBoundingClientRect()
          return !r.width||r.right>innerWidth+.5||r.bottom>innerHeight+.5||r.x<0||r.y<0||e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1
        }).map(e=>e.tagName))
        console.log(width,height,tall?'tall':'wide',bad)
        if(process.env.PLAYER_SHOTS)await page.screenshot({path:process.env.PLAYER_SHOTS+'/film'+(tall?'tall':'wide')+width+'.jpg'})
        assert.deepEqual(bad,[])
      }
    }
    await checkSize(false)
    await page.setViewportSize({width:375,height:812})
    const flip=async (w,h)=>{
      await page.locator('#filmSwitch').click()
      await page.waitForFunction(([w,h])=>{
        const v=document.querySelector('#film video')
        return v.videoWidth===w&&v.videoHeight===h&&v.readyState>=2&&!v.seeking
      },[w,h],{timeout:90000})
      const state=await page.locator('#film video').evaluate(v=>[v.paused,v.currentTime,v.duration,v.currentSrc===document.querySelector('#film [download]').href])
      console.log('Switched',state)
      assert.ok(state[0]&&state[2]===36&&state[3])
      assert.ok(state[1]>32.9&&state[1]<36)
    }
    await flip(1080,1920)
    await checkSize(true)
    await flip(1920,1080)
    await page.keyboard.press('Escape')
    await page.setViewportSize({width:375,height:812})
    await page.reload({waitUntil:'domcontentloaded',timeout:90000})
    await page.locator('#play').click({timeout:65000})
    await page.waitForFunction(()=>document.querySelector('#film video').videoHeight===1920&&document.querySelector('#film video').currentTime>.05,null,{timeout:80000})
    const switchWhilePlaying=async height=>{
      const video=page.locator('#film video')
      const position=await video.evaluate(v=>v.currentTime)
      await page.locator('#filmSwitch').click()
      await page.waitForFunction(([height,pos])=>{
        const v=document.querySelector('#film video')
        return v.videoHeight===height&&v.readyState>=2&&!v.paused&&!v.seeking&&v.currentTime>pos
      },[height,position],{timeout:80000})
      const filename=await page.getAttribute('#film [download]','download')
      assert.equal(filename,'山间速递-'+(height===1920?'竖屏':'横屏')+'.mp4')
    }
    await switchWhilePlaying(1080)
    await switchWhilePlaying(1920)
    await page.locator('.film-order').click()
    await page.waitForURL('**/delivery.html#order-2-gate')
    await page.getByText(/老长沙盖码饭/).first().waitFor({timeout:45000})
    assert.deepEqual(errors,[])
    console.log('Player, time track and order checked at',page.url())
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
