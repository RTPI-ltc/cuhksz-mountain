// Full browser playthrough: public keyboard bindings including the lift,
// collection, return and riding. No debug controller moves the character.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const ids=process.argv.slice(3)
const shots=process.env.RIDER_SHOTS
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const snap=async name=>{if(shots)await page.screenshot({path:shots+'/'+name+'.jpg',quality:92,scale:'css'})}
  const wait=(fn,n=14000,arg=null)=>page.waitForFunction(fn,arg,{timeout:n})
  const press=code=>page.keyboard.press(code)
  const advance=async(fn,n=12000)=>{
    await page.keyboard.down('w')
    try{await wait(fn,n)}
    finally{await page.keyboard.up('w')}
  }
  try{
    for(const id of ids.length?ids:['4','11','12','23']){
      await page.goto(root+'delivery.html?benchmark#order-'+id)
      await wait(()=>window.bench?.draws>2,60000)
      await page.click('#accept')
      await advance(()=>bench.locked)
      await snap('order'+id+'park')
      await press('e')
      await wait(()=>bench.native&&bench.transition===1)
      const events=[]
      let previous=await page.evaluate(()=>[bench.draws,performance.now()])
      for(let i=0;i<6;i++){
        await advance(()=>['collect','lift','mount'].includes(bench.command),75000)
        const [cmd,floor,draws,t,w,h]=await page.evaluate(()=>[bench.command,bench.deck,bench.draws,
          performance.now(),world.width,world.height])
        const fps=1000*(draws-previous[0])/(t-previous[1])
        const name=id+' '+floor+' '+cmd
        console.log(name,Math.round(fps*10)/10+' fps',w,h)
        events.push(cmd)
        await snap('order'+name.replaceAll(' ',''))
        assert.ok(!(await page.locator('#action').isHidden()))
        await press('e')
        if(cmd==='mount'){
          await wait(()=>bench.carry&&!bench.indoor)
          break
        }
        if(cmd==='collect')await wait(()=>bench.packed&&!bench.near)
        else{
          await wait(()=>bench.command==='riding')
          await wait(()=>bench.command!=='riding')
          await snap('order'+id+'from'+floor)
        }
        previous=await page.evaluate(()=>[bench.draws,performance.now()])
      }
      assert.deepEqual(events,events.includes('lift')?['lift','collect','lift','mount']:['collect','mount'])
      await advance(()=>bench.carry&&bench.locked,310000)
      await snap('order'+id+'door')
      await press('e')
      await wait(()=>document.getElementById('modal').open)
      const receipt=await page.textContent('#body')
      assert.ok(receipt.includes('★'),receipt)
      console.log(id,receipt)
      await snap('order'+id+'final')
      await page.click('#menu')
      assert.deepEqual(errors,[])
    }
  }catch(e){
    await snap('orderBlocked')
    console.log(await page.evaluate(()=>window.bench),errors)
    throw e
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
