// Measure actual rendered frames during a complete guided walk, reporting
// the moving approaches, the elevator ride and the interior independently.
// Waiting for an elevator button or an idle camera is not movement.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const ids=process.argv.slice(3)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2})
    p.on('pageerror',e=>console.error(e.message))
    const entry=new URL(root)
    entry.searchParams.set('benchmark','')
    await p.goto(entry.href,{waitUntil:'commit'})
    await p.waitForSelector('body.ready',{timeout:90000})
    console.log(browser.version(),await p.evaluate(()=>{
      const gl=document.querySelector('#scene').getContext('webgl2')
      const ext=gl.getExtension('WEBGL_debug_renderer_info')
      return ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)
    }))
    const origins=await p.evaluate(async()=>{
      const {routes}=await import('./src/walk-routes.js')
      return Object.fromEntries(routes.map(r=>[r.key,r.view]))
    })
    for(const key of (ids.length?ids:['wind','pizza','tea','second'])){
      const from=origins[key]
      assert.ok(from,'Unknown walking route '+key)
      await p.evaluate(id=>{location.hash=id},from+'/walk/'+key)
      await p.waitForSelector('#follow:visible')
      await p.waitForTimeout(640)
      await p.keyboard.down('Shift')
      await p.click('#follow')
      const result=await p.evaluate(async()=>{
        const next=()=>new Promise(requestAnimationFrame)
        const frames={},sizes=new Set()
        let t0=await next(),last=t0,draws=window.drawCount
        while(last-t0<110000){
          const t=await next(),r=walking.route
          if(r.arrived){
            const readings={}
            for(const [label,v] of Object.entries(frames)){
              const total=v.reduce((n,dt)=>n+dt,0)
              const p95=v.sort((a,b)=>a-b)[Math.floor(v.length*.95)]
              readings[label]={n:v.length,fps:+(v.length*1000/total).toFixed(2),p95:+p95.toFixed(1)}
            }
            return {sizes:[...sizes],readings}
          }
          if(r.waiting){
            document.querySelector('#liftPanel button.suggested').click()
            last=t;draws=window.drawCount
          }else if(window.drawCount>draws){
            if(t-t0>960){
              sizes.add(window.motionSize.join('×'))
              const segment=r.flight?'lift':r.level?'after':r.metres<24?'counter':'approach'
              ;(frames[segment]??=[]).push(t-last)
            }
            last=t;draws=window.drawCount
          }else if(!r.following)throw Error(r.label)
        }
        throw Error('Walk did not finish')
      })
      console.log(key,JSON.stringify(result))
      assert.ok(Object.keys(result.readings).length>0)
      await p.keyboard.up('Shift')
      await p.click('#exitwalk')
    }
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
