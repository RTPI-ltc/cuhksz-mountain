// Produce 100 four-sided street reflections entirely from the 3D scene.
// Run with the local HTTP server at the project root, after planting-plan.
const {chromium}=require('playwright')
const fs=require('node:fs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage({viewport:{width:1024,height:768}})
    page.on('pageerror',e=>console.error(e))
    page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
    await page.goto('http://127.0.0.1:8764/tools/render.html?panels')
    await page.waitForFunction(()=>window.ready,undefined,{timeout:45000})
    const str=await page.evaluate(async()=>{
      const {viewpoints,probePixels:b,atlasSide:n}=await import('./src/glazing.js')
      const cv=document.createElement('canvas')
      cv.width=cv.height=n*b
      const g=cv.getContext('2d'),frame=document.querySelector('canvas')
      let j=0
      for(const [x,y,z] of viewpoints){
        for(const [u,v] of [[1,0],[0,1],[-1,0],[0,-1]]){
          window.pose([x,y,z,x+u*18,y,z+v*18,90,.0014],b,b)
          g.drawImage(frame,b*(j%n),b*Math.floor(j/n))
          j++
        }
      }
      return cv.toDataURL('image/jpeg',.823)
    })
    fs.writeFileSync(process.argv[2]||'data/glazing.jpg',Buffer.from(str.split(',')[1],'base64'))
    console.log('Reflection atlas',Math.round(str.length*.75),'bytes')
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
