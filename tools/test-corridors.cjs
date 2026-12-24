// Start from the public links and walk forward without steering. These
// views must line up with the openings, even when the camera is in portrait.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const dir=process.env.WALK_SHOTS
const tests=[
  ['liwenfront',75.64,0],
  ['liwenwest',44.84,0],
  ['liwensteps',13.83,5.5],
  ['swansteps',19.375,-5.074],
  ['swancourt',19.462,5.074],
  ['gatewalk',44.399,0],
  ['diliarch',25.49,0],
  ['diliaentry',15.67,.337],
  ['diliahall',20.084,0],
  ['diliaeast',27.226,0],
  ['diligentiac',25.37,0],
  ['dilicolonnade',29.683,0],
  ['dilicpass',24.391,0],
  ['dilibentrance',10.38,.304],
  ['dilicentry',10.69,0]
]
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-crashpad-for-testing','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const snap=async name=>{if(dir)await page.screenshot({path:dir+'/'+name+'.jpg',quality:91})}
    const state=()=>page.evaluate(()=>window.walking.position)
    await page.goto(root+'?benchmark#'+tests[0][0])
    await page.waitForSelector('.ready',{timeout:50000})
    for(const [key,distance,rise] of tests){
      if(process.argv.length>3&&!process.argv.slice(3).includes(key))continue
      await page.evaluate(k=>location.hash=k,key)
      await page.waitForTimeout(400)
      await page.keyboard.press('v')
      await page.waitForFunction(()=>window.walking.active)
      const p=await state()
      assert.equal(p.id,key)
      const forward=[-Math.sin(p.yaw),-Math.cos(p.yaw)]
      const offset=q=>(q.x-p.x)*forward[0]+(q.z-p.z)*forward[1]
      await page.keyboard.down('Shift')
      for(const [code,d] of [['w',distance],['s',.312]]){
        await page.keyboard.down(code)
        try{
          await page.waitForFunction(([a,b,dx,dz,d,n])=>{
            const q=window.walking.position
            return ((q.x-a)*dx+(q.z-b)*dz-d)*n>=0
          },[p.x,p.z,...forward,d,code==='w'?1:-1],{timeout:4000+distance*222})
        }catch(e){
          const q=await state()
          console.error(key,code,q,offset(q))
          await snap(key+'-blocked')
          throw e
        }finally{await page.keyboard.up(code)}
        await page.waitForTimeout(320)
        const q=await state()
        await snap(key+'-'+code)
        const shift=Math.abs((q.x-p.x)*forward[1]-(q.z-p.z)*forward[0])
        console.log(key,code,offset(q).toFixed(2),'m, rise',(q.y-p.y).toFixed(2),'m, side',shift.toFixed(2))
        assert.ok(Math.abs(q.y-p.y-(code==='w'?rise:0))<.364,'wrong landing')
        assert.ok(shift<.42,'diverted from opening')
      }
      await page.keyboard.up('Shift')
      await page.keyboard.press('Escape')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
