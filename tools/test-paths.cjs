// On the rendered mesh, walk each registered flight, bridge and mapped trail
// both uphill and downhill. Paths are independent of the scripted camera.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',e=>console.error(e.message))
    const root=process.argv[2]||'http://127.0.0.1:8764/'
    // The diagnostic page exercises the source modules over the network.
    page.on('requestfailed',r=>console.error(r.url(),r.failure()?.errorText))
    await page.goto(root+'tools/render.html',{waitUntil:'commit',timeout:60000})
    await page.waitForFunction(()=>window.ready,null,{timeout:root.startsWith('https:')?120000:40000})
    const result=await page.evaluate(async()=>{
      const {footing}=await import(new URL('src/footing.js',document.baseURI))
      const {landing}=await import(new URL('src/landings.js',document.baseURI))
      const {views}=await import(new URL('src/views.js',document.baseURI))
      const {model,at}=window,foot=footing(model,at)
      const faults=[],starts=new Set()
      for(const id of Object.keys(views)){
        const p=landing(id,at,foot)
        if(!p){faults.push({id,blocked:foot.reason});continue}
        starts.add(p.id)
        const r=.06
        let paths=0
        for(let i=0;i<8;i++){
          const a=i*Math.PI/4,q={...p}
          for(let j=0;j<14;j++)foot.move(q,r*Math.cos(a),r*Math.sin(a))
          if(Math.hypot(q.x-p.x,q.z-p.z)>.67)paths++
        }
        if(paths<2)faults.push({id,paths})
      }
      // A plausible-looking facade from the air may still open into a
      // planter, a stair wall, or thin air. Look for a clear approach to
      // each constructed door. This does not imply a modeled interior.
      for(const [i,{p:[x,y,z],angle,width}] of model.thresholds.entries()){
        const c=Math.cos(angle),s=Math.sin(angle)
        let clear=false
        for(const ratio of [0,.24,-.24,.36,-.36]){
          const u=x+width*ratio*c,v=z+width*ratio*s
          let h=y
          for(let d=.38;d<1.19;d+=.073){
            h=foot.test(u-d*s,v+d*c,h,.333,.341)
            if(h===null)break
          }
          if(h!==null){clear=true;break}
        }
        if(!clear)faults.push({door:i,xyz:[x,y,z].map(v=>+v.toFixed(2)),reason:foot.reason})
      }
      // Validate both ends of each prefabricated stair too. Testing the
      // treads alone can miss an open joint to a landing, especially on a
      // curved floor. A half-turn is allowed on the shorter landings.
      let stairEnds=0
      for(const [index,{name,points}] of model.walks.entries()){
        if(name!=='Stair')continue
        for(const reverse of [true,false]){
          const [[x,y,z],[a,,b]]=reverse?points:points.slice().reverse()
          const angle=Math.atan2(z-b,x-a),u=Math.cos(angle),v=Math.sin(angle)
          let h=y,pass=false,reach=0
          for(let t=0;t<1.331;t+=t<.265?.008:.053){
            h=foot.test(x+u*t,z+v*t,h,.338,.338)
            if(h==null||Math.abs(h-y)>.57)break
            reach=t
            if(t>=1.256){pass=true;break}
            if(t<.56)continue
            for(const side of [-1,1]){
              let H=h
              for(let j=1;j<=22;j++){
                H=foot.test(x+u*t-v*side*j*.069,z+v*t+u*side*j*.069,H,.338,.338)
                if(H==null||Math.abs(H-y)>.407)break
                if(j===22)pass=true
              }
              if(pass)break
            }
            if(pass)break
          }
          stairEnds++
          if(!pass)faults.push({index,name,base:reverse,reach,reason:foot.reason})
        }
      }
      let metres=0,samples=0
      for(const [index,{points,name}] of model.walks.entries())for(const reverse of [false,true]){
        const P=reverse?points.slice().reverse():points
        const ground=name.startsWith('Ridge')
        const [sx,h,sz]=P[0]
        let y=foot.test(sx,sz,h,.454,.47)
        route:for(let j=1;j<P.length;j++){
          const [a,b,c]=P[j-1],[d,e,f]=P[j]
          const length=Math.hypot(d-a,f-c),n=Math.ceil(length/.061)
          metres+=length
          for(let i=0;i<=n;i++){
            samples++
            const x=a+(d-a)*i/n,z=c+(f-c)*i/n
            const expected=ground?at(x,z)+.25:b+(e-b)*i/n
            const next=y==null?null:foot.test(x,z,y)
            if(next==null||Math.abs(expected-next)>(ground?2.4:.94)){
              faults.push({index,name,reverse,segment:j,position:[x,expected,z].map(n=>+n.toFixed(2)),
                previous:y==null?null:+y.toFixed(2),reason:foot.reason||'unexpected level '+next})
              break route
            }
            y=next
          }
        }
      }
      return {views:Object.keys(views).length,starts:starts.size,paths:model.walks.length,stairEnds,thresholds:model.thresholds.length,
        samples,metresBothWays:Math.round(metres),faults}
    })
    const {faults,...stats}=result
    console.log(stats)
    for(const e of faults)console.log(JSON.stringify(e))
    assert.equal(faults.length,0,'Blocked walking routes')
    assert.ok(stats.paths>=72&&stats.starts>=95)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
