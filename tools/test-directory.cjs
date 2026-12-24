// Check a direct map link before the visitor opens the full directory.
// Compare the thumbnail sheets to the same view order used by tools/tour.cjs.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
    const errors=[],requests=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
    p.on('request',q=>requests.push(new URL(q.url()).pathname))
    await p.goto(root+'#eighth',{waitUntil:'commit',timeout:60000})
    await p.waitForSelector('body.ready[data-view="eighth"]',{timeout:90000})
    const initial=await p.evaluate(async()=>{
      const frames=[...document.querySelectorAll('#destinations .poster')]
      const files=[...new Set(frames.map(el=>el.dataset.sheet))]
      await Promise.all(files.map(src=>{const im=new Image();im.src=src;return im.decode()}))
      const timing=performance.getEntriesByType('resource')
      return {readyMs:Math.round(performance.now()),files,
        sheetBytes:timing.filter(r=>r.name.includes('/media/tour/')).reduce((s,r)=>s+r.encodedBodySize,0)}
    })
    console.log('Initial map',initial)
    assert.equal(new Set(requests.filter(s=>s.includes('/media/tour/'))).size,initial.files.length)
    assert.ok(!requests.some(s=>/\/(?:film(?:-vertical)?\.jpg|tour\.webp|shenxian(?:-vertical)?\.mp4|cuhksz\.glb)$/.test(s)))
    const data=requests.filter(s=>s.includes('/data/'))
    assert.equal(data.length,new Set(data).size,'Shared map assets downloaded twice')
    await p.click('#guide')
    await p.waitForFunction(()=>document.querySelector('#directory .poster').style.backgroundImage!=='')
    const sheetInfo=await p.evaluate(async()=>{
      const {sheets,thumbnails,thumbWidth,thumbHeight}=await import('./src/tour-sheets.js')
      const {order}=await import('./src/views.js')
      const seen=[...document.querySelectorAll('#directory button[data-place]')]
      if(seen.length!==order.length||thumbnails.size!==order.length)throw Error('Missing previews')
      const files=new Map()
      for(const [i,el] of seen.entries()){
        const id=el.dataset.place,pic=el.querySelector('.poster'),{sheet,x,y}=thumbnails.get(id)
        if(order[i]!==id||sheet.keys[sheet.cols*y+x]!==id||!pic.dataset.sheet.includes('/'+sheet.file+'?'))throw Error(id)
        files.set(pic.dataset.sheet,sheet)
      }
      await Promise.all([...files].map(async([src,s])=>{
        const img=new Image()
        img.src=src
        await img.decode()
        if(img.naturalWidth!==thumbWidth*s.cols||img.naturalHeight!==thumbHeight*s.rows)throw Error(s.file)
      }))
      return {sheets:sheets.length,cameras:order.length}
    })
    console.log('Decoded previews',sheetInfo)
    for(const [w,h,q,id] of [[1440,900,'伦敦','signlondon'],
      [390,844,'B202','eightpiano'],[844,390,'太清','teapatio']]){
      await p.setViewportSize({width:w,height:h})
      await p.fill('#query',q)
      const sel='#directory button[data-place="'+id+'"]'
      await p.locator(sel).scrollIntoViewIfNeeded({timeout:8000})
      await p.waitForFunction(sel=>!!document.querySelector(sel+' .poster').style.backgroundImage,sel,{timeout:8000})
      await p.click(sel)
      await p.waitForSelector('body[data-view="'+id+'"]',{timeout:8000})
      await p.click('#guide')
    }
    await p.fill('#query','A202')
    await p.press('#query','Enter')
    await p.waitForSelector('body[data-view^="eight"]',{timeout:8000})
    assert.deepEqual(errors,[])
    console.log('Search, keyboard targets and click selection checked')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
