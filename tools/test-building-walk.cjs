// Walk continuous multi-floor routes in the public app. Move only by
// keyboard and by dragging the canvas. Page state is read for wayfinding,
// never assigned to. Local coordinates in each route are in metres.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const output=process.env.WALK_SHOTS
const lower=[293.5,287.5,-.8468]
const base=61.376
const stair=[0,1,2].flatMap(j=>{
  const y=base+4.8*j
  return [[703.094,-133.069,y],[703.094,-126.349,y+2.4],
    [700.861,-126.349,y+2.4],[700.861,-133.073,y+4.8,(2+j)+'F']]
})
const main=60.492,balcony=main+8.948,foyer=main+5.972
const paths={
  substeps:{frame:lower,nodes:[
    [344.021,-10.38,59.562],[344.021,-15.97,56.997,'landing'],[344.021,-22.57,54.432,'lower'],
    [347.62,-22.57,54.552],[347.62,-34.43,54.552,'deck'],[347.62,-36.954,54.432],
    [345.597,-36.954,54.432],[345.597,-42.66,54.456,'inside'],
    [349.401,-42.66,54.456,'counter']
  ],reverse:true},
  giftroom:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [359.328,-8.16,54.432],[359.328,9.613,54.33,'arcade'],[353.909,9.613,54.374,'lounge'],
    [367.799,9.613,54.374,'salon'],[359.328,9.613,54.33],[359.328,21.206,54.33,'sky'],
    [355.626,21.206,54.33],[355.626,30.845,54.362,'books'],[355.626,36.51,54.362,'coffee'],
    [355.626,30.845,54.362],[364.352,30.845,54.33,'side'],[364.352,41.548,54.33],
    [364.352,51.248,54.33],[364.352,52.911,54.348],[365.234,52.911,54.348],
    [365.234,54.294,54.348],[361.59,54.294,54.348],[361.59,57.864,54.348],
    [364.012,60.112,54.348,'stairs'],[368.82,62.61,54.35],[366.789,61.329,54.359],
    [370.832,59.202,54.363,'shop'],[379.612,54.58,54.361,'meals']
  ],reverse:true},
  giftshop:{frame:lower,nodes:[
    [337.601,-4.523,54.459,'window'],[339.998,-4.523,54.459],[339.998,-1.412,54.459],
    [339.331,.057,54.459],[335.573,.057,54.459,'display'],
    [335.004,-.982,54.459],[335.004,-4.523,54.459],[337.601,-4.523,54.459],
    [337.601,-8.16,54.432],[349.047,-8.16,54.432,'cards'],
    [349.047,-3.177,54.459],[345.72,-3.177,54.459,'lobby']
  ],reverse:true},
  sustairs:{frame:lower,nodes:[
    [384.112,-37.50,59.562,'top'],[384.112,-15.077,59.562],
    [347.884,-15.078,59.562,'bridge'],[347.884,-8.296,59.562],
    [344.021,-8.296,59.562],[344.021,-22.64,54.432,'lower'],
    [347.62,-22.64,54.552],[347.62,-36.904,54.432],[370.123,-37.508,54.432]
  ]},
  suway:{frame:lower,nodes:[
    [329.991,-12.861,54.432],[319.237,-12.925,54.796,'canopy'],
    [289.489,-13.294,56.276],[246.321,-13.833,58.427,'ramp']
  ],reverse:true},
  sisteps:{frame:lower,nodes:[
    [711.409,-14.311,main-.016,'bridge'],[711.409,-41.682,main-.016],
    [704.571,-41.682,main-.016],[704.574,-56.691,main,'lobby'],
    [712.19,-56.69,main],[712.19,-61.718,main],[713.498,-61.718,main],
    [713.498,-68.23,main+1.656,'stalls'],[716.883,-68.23,main+1.656],
    [716.883,-94.092,main+.022,'first-row'],[725.601,-94.092,main+.022],
    [725.601,-96.81,main+1.047],[711.476,-96.811,main+1.047,'stage'],
    [711.476,-101.971,main+1.047]
  ],reverse:true},
  siweststeps:{frame:lower,nodes:[
    [695.705,-61.821,foyer,'return'],[695.818,-65.082,foyer],
    [702.629,-65.088,balcony,'upper-door'],[702.629,-68.214,balcony],
    [704.462,-68.214,balcony],[704.462,-78.157,main+5.553,'balcony'],
    [704.462,-68.214,balcony],[711.185,-68.214,balcony],
    [711.185,-65.118,balcony],[717.515,-65.115,foyer,'east'],
    [717.515,-48.43,foyer],[714.735,-48.431,foyer],
    [714.735,-61.417,main,'floor'],[712.21,-61.417,main],[712.21,-56.268,main],
    [704.582,-56.271,main],[704.578,-48.243,main],[695.693,-48.243,main]
  ]},
  siwest:{frame:lower,nodes:[
    [706.984,-56.693,main],[689.913,-56.691,main-.027,'side'],
    [689.91,-75.236,main-.027],[690.299,-80.022,main-.027],
    [690.299,-86.135,main+1.24,'landing'],[681.095,-86.135,main+1.24],
    [680.822,-87.942,main+1.24],[680.822,-95.863,main+.021,'front'],
    [678.088,-95.861,main+.024],[678.088,-98.874,main+.812],
    [684.117,-99.411,main+.812,'concert-stage'],[684.117,-102.917,main+.812]
  ],reverse:true},
  simdoor:{frame:lower,nodes:[
    [690.3,-82.995,main],[689.346,-82.995,main],[688.888,-83.303,main],
    [677.276,-83.302,main+6.278,'upper'],[677.276,-85.93,main+6.278],
    [687.087,-85.93,main+6.278],[687.405,-87.933,main+6.278],
    [687.405,-92.514,main+4.675,'railing']
  ],reverse:true},
  cx2steps:{frame:lower,nodes:[
    [736.238,-128.191,base,'landing'],[706.885,-128.191,base,'foyer'],
    [706.87,-133.06,base],...stair,
    [710.39,-133.33,base+14.4,'gallery'],[710.39,-136.036,base+14.4,'rear'],
    [723.018,-136.036,base+14.4,'aisle'],[723.018,-150.231,base+9.6,'stage'],
    [716.521,-150.241,base+9.6],[711.981,-151.214,base+9.6],
    [703.161,-151.214,base+9.6,'return'],[703.161,-133.094,base+9.6],
    ...stair.slice(0,8).reverse(),
    [706.867,-133.071,base],[706.874,-128.191,base],
    [736.238,-128.191,base],[736.238,-113.452,59.903,'street']
  ]},
  cx2101door:{frame:lower,nodes:[
    [720.554,-137.058,base],[721.957,-137.189,base],
    [721.974,-144.061,base,'hall'],[706.229,-144.063,base,'screen']
  ],reverse:true}
}
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a))
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',
    ...process.platform==='darwin'?['--use-angle=metal']:[]]})
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800},reducedMotion:'reduce'})
    const state=()=>page.evaluate(()=>window.walking.position)
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    const ids=process.argv.slice(3).length?process.argv.slice(3):Object.keys(paths)
    await page.goto(root+'?benchmark#'+ids[0])
    await page.waitForSelector('.ready',{timeout:65000})
    for(const id of ids){
      const {frame:[x,z,a],nodes,reverse}=paths[id],c=Math.cos(a),s=Math.sin(a)
      const route=nodes.map(([u,v,y,label])=>({x:x+c*u-s*v,z:z+s*u+c*v,y,label}))
      await page.evaluate(id=>location.hash=id,id)
      await page.waitForTimeout(540)
      await page.keyboard.press('v')
      await page.waitForFunction(()=>window.walking.active)
      const first=await state()
      assert.equal(first.id,id)
      if(reverse)route.push(...route.slice(0,-1).reverse(),first)
      let total=0
      for(const [i,target] of route.entries()){
        let here=await state(),len=distance(here,target)
        const yaw=Math.atan2(here.x-target.x,here.z-target.z)
        const dx=norm(here.yaw-yaw)/.00395
        await page.mouse.move(640-dx/2,389)
        await page.mouse.down()
        await page.mouse.move(640+dx/2,389+(here.pitch+.029)/.00395,{steps:Math.max(1,Math.ceil(Math.abs(dx)/243))})
        await page.mouse.up()
        assert.ok(Math.abs(norm((await state()).yaw-yaw))<.014,id+' turn '+i)
        const run=len>3
        if(run)await page.keyboard.down('Shift')
        await page.keyboard.down('w')
        try{
          await page.waitForFunction(({x,z})=>{
            const q=window.walking.position
            return Math.hypot(x-q.x,z-q.z)<.128
          },target,{timeout:Math.ceil(3100+len*198)})
        }catch(err){
          console.error('Blocked',id,i,await state(),target)
          if(output)await page.screenshot({path:output+'/'+id+'-blocked.jpg'})
          throw err
        }finally{
          await page.keyboard.up('w')
          if(run)await page.keyboard.up('Shift')
        }
        const q=await state()
        assert.ok(Math.abs(q.y-target.y)<.268,id+' unexpected floor on leg '+i+' at '+q.y)
        total+=distance(q,here)
        if(target.label){
          console.log(id,i,target.label,q.y.toFixed(3),'m')
          if(output){
            await page.waitForTimeout(305)
            await page.screenshot({path:output+'/'+id+'-'+i+'-'+target.label+'.jpg',quality:88})
          }
        }
      }
      const end=await state()
      assert.ok(distance(first,end)<.32 && Math.abs(first.y-end.y)<.13)
      console.log(id,'returned to start',total.toFixed(2),'m',route.length,'legs')
      await page.keyboard.press('Escape')
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
