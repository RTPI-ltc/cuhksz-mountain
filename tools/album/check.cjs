// This check deliberately keeps the browser offline. Only the generated
// HTML is needed for viewing, selecting, and searching every model image.
const {chromium}=require('playwright')
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const album=pathToFileURL(path.resolve(process.argv[2]||'campus-album.html')).href
const dir=process.argv[3]
if(dir)fs.mkdirSync(dir,{recursive:true})
;(async()=>{
  const browser=await chromium.launch({channel:'chrome'})
  try{
    const p=await browser.newPage({viewport:{width:1440,height:900},offline:true})
    const errors=[]
    p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
    p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
    p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,120))})
    const shot=async id=>{
      await p.locator('#mainPhoto').evaluate(img=>img.decode())
      await p.waitForTimeout(170)
      if(dir)await p.screenshot({path:path.join(dir,id+'.jpg'),type:'jpeg',quality:91,fullPage:true})
    }
    await p.goto(album)
    console.log('Opened and interactive',await p.evaluate(()=>Math.round(performance.now())),'ms')
    await shot('home')
    await p.getByText('太清凉茶',{exact:true}).first().click()
    await p.locator('#strip [data-view=diligentiatea]').click()
    await shot('tea')
    assert.ok(p.url().endsWith('#tea/diligentiatea'))
    await p.keyboard.press('f')
    await p.keyboard.press('ArrowRight')
    await p.waitForSelector('#lightbox[open]')
    assert.ok(p.url().endsWith('#tea/teaentrance'))
    await p.keyboard.press('Escape')
    await p.keyboard.press('/')
    await p.waitForSelector('#catalog[open]')
    await p.locator('#reference').check()
    const total=await p.locator('#results button').count()
    assert.equal(total,await p.evaluate(()=>Object.values(record.list).filter(v=>v.reference).length))
    await p.fill('#query','厚含')
    await p.selectOption('#region',{label:'上园'})
    await shot('catalog')
    await p.locator('#results [data-view=minervalift]').click()
    assert.match(await p.getAttribute('#open','href'),/#minervalift$/)
    await shot('lift')
    for(const [width,height] of [[1440,900],[1111,795],[1024,768],[844,390],[768,1024],[390,844],[320,640]]){
      await p.setViewportSize({width,height})
      await p.locator('#tabs [data-key=wind]').click()
      await p.locator('#strip [data-view=minervawayout]').click()
      await shot('wind'+width)
      const n=await p.evaluate(()=>{
        const bad=[]
        for(const el of document.querySelectorAll('body, main, #stage, .below, header, aside, .actions'))
          if(el.scrollWidth>el.clientWidth+1)bad.push(el.tagName+'.'+el.className)
        return bad
      })
      assert.deepEqual(n,[],width+'px '+n)
      if(await p.isVisible('#allFloors')){
        await p.click('#allFloors')
        await p.locator('#floorTabs button').nth(3).click()
        assert.equal(await p.locator('#layerCaption').textContent(),'电梯 → 餐厅门口')
        assert.ok((await p.locator('#layerOut a').first().getAttribute('href')).endsWith('/wind/map/3'))
        await p.locator('#routePhoto').evaluate(img=>img.decode())
        assert.equal(await p.locator('#layers').evaluate(el=>el.scrollWidth>el.clientWidth+1),false)
        if(width===390||width===1440)await shot('layers'+width)
        await p.selectOption('#tourName','pizza')
        await p.locator('#floorTabs button').last().click()
        assert.equal(await p.locator('#layerCaption').textContent(),'电梯 → 乐凯撒')
        await p.keyboard.press('Escape')
      }
      await p.click('#search')
      await p.fill('#query','学二')
      if(width===390)await shot('campus'+width)
      await p.keyboard.press('Enter')
      assert.ok(!await p.locator('#catalog').isVisible())
    }
    const info=await p.evaluate(async()=>{
      let done=0
      for(const key of [...record.order,...record.pages.map(s=>s.file)]){
        const im=new Image()
        im.src=src(key)
        await im.decode()
        const ratio=key.endsWith('.webp')?1:1.6
        if(!im.naturalWidth||im.naturalWidth!==im.naturalHeight*ratio)throw Error('Wrong dimensions '+key)
        done++
      }
      return done
    })
    assert.equal(info,await p.evaluate(()=>record.order.length+record.pages.length))
    assert.deepEqual(errors,[])
    console.log('Decoded',info,'renders.',total,'views with source links. Offline checks passed.')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
