// Exercise the public walking UI with a real keyboard in Chrome.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const shots=process.env.LIFT_SHOTS
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const snap=async name=>{if(shots)await page.screenshot({path:shots+'/'+name+'.jpg',quality:92})}
    const state=()=>page.evaluate(()=>{
      const {lifts:l,position:p}=window.walking
      return {y:p?.y,place:p?.id,uv:l.active?.lift.local(p.x,p.z),inside:l.ready,doors:l.active?.index}
    })
    await page.goto(root+'?benchmark#minervalift')
    await page.waitForFunction(()=>document.body.classList.contains('ready'),null,{timeout:50000})
    const routes=[['minervalift','B3','B1'],['diligentiafood','1F','LG'],['studentlift','1F','2F'],['letianlift','1F','3F'],['hclift','1F','8F']]
    if(process.argv[3])assert(routes.some(([id])=>id===process.argv[3]),'Unknown lift view '+process.argv[3])
    for(const [id,start,end] of routes){
      if(process.argv[3]&&process.argv[3]!==id)continue
      await page.evaluate(key=>location.hash=key,id)
      await page.waitForTimeout(355)
      await page.keyboard.press('v')
      assert.equal((await state()).place,id)
      await snap(id+'street')
      await page.keyboard.down('w')
      try{
        await page.waitForFunction(()=>window.walking.lifts.ready&&window.walking.lifts.active.v< -1.12,null,{timeout:6500})
      }catch(e){console.error(await state());await snap('blocked');throw e}
      await page.keyboard.up('w')
      await snap(id+'inside')
      const before=await state()
      const locationText=()=>page.textContent('#here')
      assert.ok((await locationText()).endsWith(start),'current floor in the walking guide')
      for(const [i,code] of [end,start].entries()){
        assert.ok((await page.textContent('#liftPanel')).includes(code))
        await page.evaluate(()=>{window.liftStops=[];const rec=()=>{
          window.liftStops.push(window.walking.position.y)
          if(window.walking.lifts.flight||window.liftStops.length<32)requestAnimationFrame(rec)
        };rec()})
        if(!i)await page.keyboard.press(id==='hclift'?'3':id==='letianlift'?'2':'e')
        else await page.locator('#liftPanel').getByRole('button',{name:new RegExp(code)}).click()
        await page.waitForFunction(()=>!!window.walking.lifts.flight,null,{timeout:1900})
        await page.waitForTimeout(1350)
        await snap(id+'ride'+i)
        assert.ok((await locationText()).endsWith('→ '+code),'target floor while travelling')
        await page.waitForFunction(()=>window.walking.lifts.ready,null,{timeout:13000})
        await snap(id+'stop'+i)
        assert.ok((await locationText()).endsWith('· '+code),'walking guide changed without a horizontal step')
        const stop=await state(),values=await page.evaluate(()=>window.liftStops)
        assert.ok(await page.evaluate(()=>{
          const {lift,index}=window.walking.lifts.active
          const parts=[...lift.stops[index].doors,...lift.cabDoors]
          return parts.every(m=>m.parent&&Math.hypot(m.position.x,m.position.z)>.803)&&
            Math.abs(lift.cab.position.y+lift.base-lift.stops[index].y)<.01
        }),'uncoupled moving body or obstructed doors')
        const rise=values.at(-1)-values[0]
        assert.ok(Math.abs(rise)>3.61&&Math.max(...values.map((v,j)=>j?Math.abs(v-values[j-1]):0))<.5,'continuous travel')
        assert.ok(values.every((h,j)=>!j||(h-values[j-1])*rise>=-1e-5))
        if(i)assert.ok(Math.abs(stop.y-before.y)<.02)
        console.log(id,code,stop.y.toFixed(2),values.length+' frames')
      }
      await page.keyboard.down('w')
      await page.waitForFunction(()=>!window.walking.lifts.active||window.walking.lifts.active.v>.748,null,{timeout:2800})
      await page.keyboard.up('w')
      await page.keyboard.press('Escape')
      assert.ok(!await page.isVisible('#liftPanel'))
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
