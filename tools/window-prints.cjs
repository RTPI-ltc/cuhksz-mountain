// Render an original exhibition strip for the windows at Gratia Lounge.
// The photographs in the source panorama aren't available as open assets.
const {chromium}=require('playwright')
const fs=require('node:fs/promises')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    await p.goto(root+'tools/render.html?prints')
    await p.waitForFunction(()=>window.ready,null,{timeout:52000})
    const img=await p.evaluate(async()=>{
      const {positionFor}=await import('./src/views.js')
      const order=['gate','wood','dilibdoor','court','axis','stadium','sign','bookring','siconcert','garden','hillgazebo']
      const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
      const w=176,h=224
      sheet.width=order.length*w;sheet.height=h
      ctx.fillStyle='#fff9e7';ctx.fillRect(0,0,sheet.width,h)
      ctx.textAlign='left';ctx.font='bold 10px sans-serif'
      for(const [i,key] of order.entries()){
        window.pose(positionFor(key,(w-8)/(h-23)),504,603)
        ctx.drawImage(studio.renderer.domElement,i*w+4,4,w-8,h-23)
        ctx.fillStyle='#4c4336'
        ctx.fillText('DILIGENTIA     /     '+String(i+1).padStart(2,'0'),i*w+7,h-6)
      }
      return sheet.toDataURL('image/jpeg',.905)
    })
    const data=Buffer.from(img.split(',')[1],'base64')
    if(data.length<14500)throw new Error('Check window print renders')
    await fs.writeFile('data/window-prints.jpg',data)
    console.log('Gratia Lounge, 11 prints',data.length,'bytes')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
