// Usage: node tools/benchmark.cjs [site URL] [device scale factor] [list of view ids]
// Includes only WebGL render calls during continuous keyboard navigation.
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:Number(process.argv[3]||2)})
    page.on('pageerror',e=>console.error(e))
    const url=process.argv[2]||'http://127.0.0.1:8764/'
    const entry=new URL(url)
    entry.searchParams.set('benchmark','')
    await page.goto(entry.href,{waitUntil:'commit',timeout:90000})
    await page.waitForSelector('.ready',{timeout:45000})
    console.log(browser.version(),await page.evaluate(()=>{
      const gl=document.querySelector('canvas').getContext('webgl2')
      const ext=gl.getExtension('WEBGL_debug_renderer_info')
      return ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
    }))
    const samples=process.argv.slice(4)
    for(const name of samples.length?samples:['home','lower','gate','court','mountain','pond','wood','musicpond']){
      await page.evaluate(name=>{location.hash=name},name)
      await page.waitForFunction(id=>document.body.dataset.view===id,name,{timeout:5000})
      await page.waitForTimeout(name==='home'?1250:1900)
      console.log(name,await page.evaluate(async()=>{
        const c=document.querySelector('#scene')
        const frame=()=>new Promise(requestAnimationFrame)
        let start,count,previous,elapsed=0
        const times=[]
        for(let i=0;i<=228;i++){
          const t=await frame()
          if(i%18===0)document.dispatchEvent(new KeyboardEvent('keydown',{key:i%36?'ArrowLeft':'ArrowRight',bubbles:true}))
          if(i===48){start=previous=t;count=window.drawCount}
          if(i>48 && window.drawCount>count+times.length){times.push(t-previous);previous=t}
          elapsed=t-start
        }
        const draws=window.drawCount-count
        return {size:window.motionSize??[c.width,c.height],draws,ms:Math.round(elapsed),fps:+(draws*1000/elapsed).toFixed(2),
          p95:+times.sort((a,b)=>a-b)[Math.floor(.95*times.length)].toFixed(1)}
      }))
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
