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
  // Aim for the next coin with lateral keypresses. Holding just W on
  // long courses will eventually spill the order and open a result sheet.
  async function steer(){
    let key=''
    const start=Date.now()
    await page.keyboard.down('w')
    try{
      while(Date.now()-start<310000){
        const {x,nextCoin,locked,result}=await page.evaluate(()=>bench)
        if(locked)return
        assert.ok(!result,result)
        const delta=(nextCoin??0)-x
        const next=delta>.27?'d':delta<-.27?'a':''
        if(next!==key){
          if(key)await page.keyboard.up(key)
          key=next
          if(key)await page.keyboard.down(key)
        }
        await page.waitForTimeout(36)
      }
      throw Error('Delivery did not stop')
    }finally{
      if(key)await page.keyboard.up(key)
      await page.keyboard.up('w')
    }
  }
  try{
    for(const id of ids.length?ids:['4','11','12','23']){
      const order=id.replace(/^(\d+)L$/,'$1')
      assert.match(order,/^\d+(-[a-zA-Z]+)?$/)
      await page.goto(root+'delivery.html?benchmark#order-'+order)
      await wait(()=>window.bench?.draws>2,60000)
      await page.click('#accept')
      await advance(()=>bench.locked)
      await snap('order'+id+'park')
      await press('e')
      await wait(()=>bench.native&&bench.transition===1)
      await snap('order'+id+'start')
      if(id.endsWith('L')){
        await page.waitForSelector('#via:visible')
        await press('f')
        await wait(()=>document.querySelector('#via').textContent.includes('楼梯'))
      }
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
        if(cmd==='collect'&&shots)await page.waitForTimeout(550)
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
      if(id.endsWith('L'))assert.ok(events.includes('lift'))
      assert.deepEqual(events,events.includes('lift')?['lift','collect','lift','mount']:['collect','mount'])
      await steer()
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
