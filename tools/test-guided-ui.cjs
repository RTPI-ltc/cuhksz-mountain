// Full-speed Chrome checks, using visible controls only. The optional
// arguments after root select a subset of tours. WALK_SHOTS saves the
// approach, staff desk, lift stop and return for visual inspection.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const output=process.env.WALK_SHOTS
const width=Number(process.env.WALK_WIDTH||1440),height=Number(process.env.WALK_HEIGHT||900)
const names=process.argv.slice(3)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const errors=[]
    const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:width<700?1:2,hasTouch:width<900})
    p.on('pageerror',e=>errors.push(e.message))
    const shot=async file=>{
      if(output)await p.screenshot({path:output+'/'+file+'.jpg',quality:88,scale:'css'})
    }
    const info=()=>p.evaluate(()=>{
      const w=window.walking,r=w.route
      return {h:location.hash,x:w.position?.x,y:w.position?.y,z:w.position?.z,
        back:r?.back,label:r?.label,following:r?.following,choice:r?.choice,waiting:r?.waiting,arrived:r?.arrived}
    })
    await p.goto(root+'?benchmark#stationwind/walk/tea',{waitUntil:'commit'})
    await p.waitForSelector('#trail',{timeout:90000})
    // The G key follows. WASD immediately restores free movement.
    await p.keyboard.press('g')
    await p.waitForFunction(()=>walking.route.at>1)
    await p.keyboard.down('w')
    await p.waitForFunction(()=>!walking.route.following)
    await p.keyboard.up('w')
    await p.click('#leaveTrail')
    assert.equal((await info()).h,'#stationwind')
    assert.ok(await p.isVisible('#walkguide'))
    await p.keyboard.press('Escape')
    await p.click('#guide')
    await p.click('#routeChoice')
    await p.waitForTimeout(400)
    await shot('panel')
    const all=await p.locator('[data-route]').evaluateAll(el=>el.map(t=>t.dataset.route))
    assert.ok(all.length>=16)
    for(const route of (names.length?names:all)){
      assert.ok(all.includes(route))
      if(!await p.isVisible('#routeList')){
        await p.click('#walkguide')
        await p.click('#routeChoice')
      }
      await p.click('[data-route="'+route+'"]')
      const start=await info()
      assert.ok(start.h.endsWith('/walk/'+route))
      await shot(route+'-start')
      const stops=[]
      for(const back of [false,true]){
        await p.click('#follow')
        await p.keyboard.down('Shift')
        for(let j=0;j<4;j++){
          try{
            await p.waitForFunction(()=>{
              const r=walking.route
              return r&&(r.arrived||r.waiting||!r.following)
            },null,{timeout:70000})
          }catch(err){console.error(route,await info());throw err}
          const state=await info()
          assert.equal(state.back,back)
          if(state.arrived)break
          assert.equal(state.waiting,true,JSON.stringify(state))
          await p.keyboard.up('Shift')
          const b=p.locator('#liftPanel .suggested')
          assert.equal(await b.getAttribute('data-floor'),state.choice)
          const clear=await b.evaluate(b=>{
            const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
            return b.contains(document.elementFromPoint(x,y))&&r.bottom<=innerHeight&&r.right<=innerWidth
          })
          assert.ok(clear,'Lift panel clipped or covered, '+route)
          stops.push(state.choice)
          await shot(route+'-'+state.choice)
          await b.click()
          await p.waitForFunction(()=>!walking.lifts.flight&&!walking.route.waiting)
          await p.keyboard.down('Shift')
        }
        await p.keyboard.up('Shift')
        // The last approach may face away from a destination. Allow the
        // camera to finish a 180 degree turn before recording the view.
        await p.waitForTimeout(['mmdesk','mmgreen'].includes(route)&&!back?1750:720)
        const state=await info()
        assert.ok(state.arrived,JSON.stringify(state))
        if(width/height<.75&&['first','second','lift'].includes(route)){
          const framed=await p.evaluate(()=>document.body.classList.contains('at-counter'))
          assert.equal(framed,!back,'Narrow counter framing for '+route)
        }
        await shot(route+(back?'-return':'-arrival'))
        if(back){
          const d=Math.hypot(state.x-start.x,state.y-start.y,state.z-start.z)
          assert.ok(d<.1,JSON.stringify({state,start}))
          console.log(route,stops.join(' → ')||'walk',d.toFixed(3)+' m from start')
        }
      }
      assert.deepEqual(stops,{simupper:['2F','1F'],mmdesk:['B2','B3'],mmgreen:['B2','B3'],wind:['B1','B3'],pizza:['LG','1F'],burger:['LG','1F'],lift:['2F','1F'],workshop:['3F','1F']}[route]||[])
    }
    await p.click('#exitwalk')
    assert.ok(!await p.isVisible('#walkingUI'))
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
