// Run the extracted pages with the browser network explicitly offline.
// Ensure no local path is copied to the clipboard or requested over HTTP.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {resolve}=require('node:path')
const {pathToFileURL}=require('node:url')
const root=resolve(process.argv[2]||'campus-offline')
const address=file=>pathToFileURL(resolve(root,file)).href
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage({viewport:{width:1360,height:860},reducedMotion:'reduce'})
    await p.context().setOffline(true)
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message.slice(0,200)))
    p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('Network '+r.url())})
    p.on('requestfailed',r=>{
      if(r.failure().errorText!=='net::ERR_ABORTED')errors.push('Request failed '+r.url().slice(0,124))
    })
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,120))})
    await p.addInitScript(()=>{
      const start=AudioBufferSourceNode.prototype.start
      AudioBufferSourceNode.prototype.start=function(...args){
        if(this.buffer?.duration>0)window.effectPlayed=true
        return start.apply(this,args)
      }
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.shared=text}}})
    })
    try{
      const hash='#stationwind/walk/wind/map/3'
      await p.goto(address('index.html')+hash,{waitUntil:'domcontentloaded'})
      await p.waitForSelector('body.ready #routeMap[open]',{timeout:45000})
      assert.equal(await p.innerText('#mapPages button[aria-pressed=true]'),'广场 B1')
      await p.click('#mapClip')
      await p.waitForFunction(()=>{
        const v=document.querySelector('#walkFilm video')
        return v.currentTime>100.05&&v.readyState>=2&&!v.seeking
      })
      await p.click('#walkFilm .close')
      await p.click('#copyMap')
      assert.equal(await p.evaluate(()=>window.shared),'https://rtpi-ltc.github.io/cuhksz-mountain/'+hash)
      await p.click('#resumeWalk')
      assert.match(await p.getAttribute('#ride','href'),/delivery\.html#order-4$/)
      await p.click('#ride')
      await p.waitForSelector('#accept:visible',{timeout:40000})
      assert.match(await p.innerText('#from'),/东南西北风/)
      await p.click('#preview')
      await p.waitForSelector('#visit:visible')
      await p.keyboard.down('w')
      await p.waitForTimeout(415)
      await p.keyboard.up('w')
      await p.click('#back')
      await p.click('#accept')
      await p.waitForFunction(()=>window.effectPlayed,null,{timeout:9000})
      await p.click('#pause')
      await p.click('#menu')
      await p.waitForSelector('#accept:visible')
      await p.evaluate(()=>location.hash='order-11')
      await p.locator('#from').filter({hasText:'麦当劳'}).waitFor()
      await p.waitForSelector('#accept:visible',{timeout:40000})
      assert.match(await p.innerText('#from'),/麦当劳/)
      await p.click('#exit')
      await p.waitForSelector('body.ready #play',{timeout:45000})
      assert.equal(p.url().split('#')[0],address('index.html'))
      await p.click('#play')
      for(const tall of [false,true]){
        if(tall)await p.click('#filmSwitch')
        await p.waitForFunction(tall=>{
          const v=document.querySelector('#film video')
          return v.readyState>=2&&v.currentTime>0&&!v.paused&&(v.videoHeight>v.videoWidth)===tall
        },tall,{timeout:14000})
      }
      await p.keyboard.press('Escape')
      await p.click('#guide')
      const [count,files]=await p.evaluate(async()=>{
        const cards=[...document.querySelectorAll('#directory button[data-place] .poster')]
        const all=new Set(cards.map(el=>el.dataset.sheet))
        await Promise.all([...all].map(src=>{const img=new Image();img.src=src;return img.decode()}))
        return [cards.length,all.size]
      })
      assert.ok(count>=920&&files>=60)
      await p.fill('#query','太清')
      await p.click('#directory [data-place=diligentiatea]')
      await p.waitForSelector('body[data-view=diligentiatea]')
      await p.click('#reference')
      await p.click('#shareComparison')
      const url=await p.evaluate(()=>window.shared)
      assert.ok(url.startsWith('https://rtpi-ltc.github.io/cuhksz-mountain/#diligentiatea/compare/'))
      console.log('Decoded '+count+' views across '+files+' sheets')
      assert.deepEqual(errors,[])
      console.log('Chrome offline · B1 map, public share link, delivery, walking indoors, sound, back to campus, three films and reference links passed')
    }catch(e){console.error('Offline diagnostics',errors.slice(0,6),p.url());throw e}
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
