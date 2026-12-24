// Verify the compressed field is used once per page, with no duplicate
// transfer. Exercise loose files on a failed request, malformed stream
// and browsers without DecompressionStream.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const live=!/^https?:\/\/(localhost|127\.0\.0\.1)(:|\/)/.test(root)
const tests=[['walk','bundle'],['ride','bundle']]
if(!live)tests.push(['walk','source'],['ride','missing'],['walk','damaged'],['walk','legacy'])
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    for(const [kind,mode] of tests){
      const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
      const fields=[],loose=[],errors=[]
      page.on('pageerror',e=>errors.push(e.message))
      page.on('request',req=>{
        const {pathname}=new URL(req.url())
        if(pathname.endsWith('.field'))fields.push(pathname)
        if(/\/(?:grid\.json|surface\.bin|trees\.bin|campus\.geojson)$/.test(pathname))loose.push(pathname)
      })
      if(mode==='missing')await page.route('**/*.field',r=>r.abort())
      if(mode==='damaged')await page.route('**/*.field',r=>r.fulfill({status:200,body:'short file'}))
      if(mode==='legacy')await page.addInitScript(()=>{window.DecompressionStream=undefined})
      const ride=kind==='ride'
      await page.goto(root+(ride?'delivery.html':'')+'?benchmark&'+(mode==='source'?'source':'bundle')+
        (ride?'#order-11':'#stationwind/walk/tea/map/2'),{waitUntil:'commit',timeout:75000})
      if(ride)await page.waitForFunction(()=>window.bench?.draws>2,null,{timeout:90000})
      else await page.waitForSelector('#routeMap[open]',{timeout:90000})
      const result=await page.evaluate(()=>{
        const stat=performance.getEntriesByType('resource')
        const kib=pattern=>Math.round(stat.filter(t=>pattern.test(t.name)).reduce((n,t)=>n+t.encodedBodySize,0)/1024)
        return {ms:Math.round(performance.now()),fieldKiB:kib(/\.field$/),totalKiB:kib(/./)}
      })
      const compressed=mode==='bundle',attempt=compressed||['missing','damaged'].includes(mode)
      assert.equal(fields.length,Number(attempt))
      assert.equal(loose.length,compressed?0:4)
      assert.equal(new Set(loose).size,loose.length)
      assert.deepEqual(errors,[])
      console.log(kind,mode,result,fields.length+' packed, '+loose.length+' source files')
      await page.close()
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
