// Actual rendered frames on the walk from the bay to the pickup counter.
// node tools/benchmark-walk.cjs [website URL] [order numbers, e.g. 4 11 23 2L]
// Each order starts in a new document. No screenshots or renderer readbacks.
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const url=process.argv[2]||'http://127.0.0.1:8764/'
    const list=process.argv.slice(3)
    const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2})
    const errors=[]
    page.on('pageerror',e=>errors.push(e))
    console.log('Chrome',browser.version(),url)
    let pass=0
    for(const id of list.length?list:['4','11','23','2','2L','3']){
      await page.goto(url+'delivery.html?benchmark='+(++pass)+'#order-'+parseInt(id)+'/inside')
      await page.waitForFunction(()=>window.bench?.native&&bench.draws>=8,null,{timeout:60000})
      if(id.endsWith('L'))await page.keyboard.press('f')
      await page.evaluate(()=>{
        const frames=[],tasks=[]
        if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame')){
          new PerformanceObserver(list=>{
            for(const e of list.getEntries())tasks.push({time:Math.round(e.startTime),duration:Math.round(e.duration),
              js:e.scripts.map(s=>[s.sourceURL.split('/').pop(),s.sourceFunctionName,Math.round(s.duration)])})
          }).observe({type:'long-animation-frame'})
        }
        let draws=bench.draws,diners=0
        const record=t=>{
          if(draws!==bench.draws){
            draws=bench.draws
            diners=Math.max(diners,bench.diners||0)
            frames.push([t,draws,bench.waypoint,bench.deck,bench.command,performance.now()-t])
          }
          if(bench.command!=='collect')requestAnimationFrame(record)
        }
        requestAnimationFrame(record)
        window.readout=()=>{
          const first=frames[0],last=frames.at(-1)
          const times=[],delays=[]
          for(let i=1;i<frames.length;i++){
            const [t,n,waypoint,deck,action]=frames[i],prev=frames[i-1],gap=t-prev[0]
            times.push(gap)
            if(gap>25)delays.push({time:Math.round(t),gap:+gap.toFixed(1),draw:n,waypoint,deck,action,prevWork:Math.round(prev[5])})
          }
          times.sort((a,b)=>a-b)
          const tile=document.getElementById('world')
          const pct=f=>+times[Math.ceil(times.length*f)-1].toFixed(1)
          return {size:[tile.width,tile.height],diners,draws:last[1]-first[1],ms:Math.round(last[0]-first[0]),
            fps:+((last[1]-first[1])*1000/(last[0]-first[0])).toFixed(2),
            p95:pct(.95),p99:pct(.99),max:pct(1),slow:delays.length,
            delays:delays.sort((a,b)=>b.gap-a.gap).slice(0,6),tasks:tasks.slice(0,6)}
        }
      })
      try{
        await page.keyboard.down('w')
        while(true){
          const state=await page.waitForFunction(()=>['collect','lift'].includes(bench.command)&&bench.command,null,{timeout:55000})
          if(await state.jsonValue()==='collect')break
          await page.keyboard.up('w')
          await page.keyboard.press('e')
          await page.waitForFunction(()=>!['lift','riding'].includes(bench.command),null,{timeout:15000})
          await page.keyboard.down('w')
        }
      }finally{await page.keyboard.up('w')}
      console.log(id,JSON.stringify(await page.evaluate(()=>window.readout())))
      if(errors.length)throw errors[0]
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
