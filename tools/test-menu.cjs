// Verify direct links, menu search, visible provenance and the actual
// touch targets at narrow widths. Uses the production controls only.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const shots=process.env.MENU_SHOTS
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,hasTouch:true})
    const errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    const visible=async sel=>{
      const clear=await p.locator(sel).evaluate(el=>{
        const b=el.getBoundingClientRect()
        const x=b.x+b.width/2,y=b.y+b.height/2
        return b.height>10&&b.y>=0&&b.bottom<=innerHeight+1&&b.x>=0&&b.right<=innerWidth+1
          &&el.contains(document.elementFromPoint(x,y))
      })
      assert.ok(clear,sel+' is clipped or obstructed, '+JSON.stringify(p.viewportSize()))
    }
    const snap=async suffix=>{
      if(shots)await p.screenshot({path:shots+'/'+suffix+'.jpg',quality:89})
    }
    await p.goto(root+'delivery.html#order-42',{waitUntil:'commit'})
    await p.waitForSelector('#shops:visible',{timeout:90000})
    await visible('#accept')
    assert.equal(await p.textContent('#from mark'),'全景时期')
    await snap('tea')
    for(const [w,h,query,count,shop,n,status] of [
      [1440,900,'学一',11,'小谷同学',48,'全景时期'],
      [390,844,'学二',6,'哥们铁板饭串烧',53,'全景时期'],
      [844,390,'学一',11,'香脆锅盔',49,'铺位推定'],
      [375,667,'水吧',1,'书亦烧仙草',42,'全景时期'],
      [360,740,'赛百味',1,'赛百味',27,'2024 旧址'],
      [430,932,'凉茶',1,'太清凉茶糖水铺',23,'']
    ]){
      await p.setViewportSize({width:w,height:h})
      await visible('#shops')
      await p.tap('#shops')
      await p.waitForSelector('#chooser[open]')
      await p.fill('#search',query)
      assert.equal(await p.locator('#results button').count(),count,query)
      const target=p.locator('#results button').filter({hasText:shop})
      await target.scrollIntoViewIfNeeded()
      await snap('find'+n)
      await target.tap()
      await p.waitForFunction(n=>location.hash==='#order-'+n,n)
      await visible('#accept')
      await visible('#preview')
      await visible('#places')
      assert.ok((await p.textContent('#from')).startsWith(shop))
      assert.ok((await p.getAttribute('#exit','href')).startsWith('./#'))
      assert.equal(await p.locator('#from mark').allTextContents().then(a=>a.join('')),status)
      await snap('choice'+n)
      console.log(w,h,n,shop,status)
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
