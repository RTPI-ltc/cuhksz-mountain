// Images in the dining rooms come from the project itself. The first
// row of the atlas is a static facsimile of an overhead kitchen monitor,
// rendered with the same meshes and with no real CCTV or people.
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
      const {northGrid:[X,Z,angle]}=await import('./src/north.js')
      const c=Math.cos(angle),s=Math.sin(angle)
      const at=(x,z,y)=>[X+c*(x-49.694)-s*(z+17.281),91.85+y,Z+s*(x-49.694)+c*(z+17.281)]
      const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
      sheet.width=1200;sheet.height=544
      ctx.fillStyle='#171e28';ctx.fillRect(0,0,sheet.width,sheet.height)
      const shots=[
        [-4.37,-6.061,1.98,-1.91,-6.336,.88],[3.367,-5.876,2.041,.318,-6.481,.927],
        [6.061,-6.373,2.033,8.256,-6.575,.89],[13.316,-6.188,2.032,9.756,-6.923,.856],
        [4.81,-4.38,2.814,-1.04,-4.384,.574],[-2.385,-2.44,2.991,-4.463,-.15,1.103],
        [-1.427,-4.699,2.767,1.832,-4.94,.993],[13.53,-4.328,2.671,8.153,-3.677,.743],
        [-4.634,-5.25,2.107,-2.538,-6.693,.891]]
      for(const [i,[u,v,y,x,z,h]] of shots.entries()){
        window.pose([...at(u,v,y),...at(x,z,h),68],576,288)
        const l=i%3*192,t=Math.floor(i/3)*96
        ctx.filter='brightness(.49) contrast(1.34) saturate(.69)'
        ctx.drawImage(studio.renderer.domElement,l+1,t+1,190,94)
        ctx.filter='none'
        ctx.fillStyle='rgba(63,94,175,.27)';ctx.fillRect(l+1,t+1,190,94)
        ctx.fillStyle='#fff';ctx.font='bold 8px sans-serif'
        ctx.fillText('0'+(i+1),l+5,t+90)
      }
      const view=(id,x,y,w,h)=>{
        window.pose(positionFor(id,w/h),w*2,h*2)
        ctx.drawImage(studio.renderer.domElement,x,y,w,h)
      }
      view('ridge',576,0,624,288)
      const views=['court','lake','sign','duanball','dilifountain','siconcert','library','wood','music','gate']
      for(const [i,key] of views.entries())view(key,i%5*240,288+128*Math.floor(i/5),240,128)
      return sheet.toDataURL('image/jpeg',.925)
    })
    const data=Buffer.from(img.split(',')[1],'base64')
    if(data.length<34000)throw Error('Check print renders')
    await fs.writeFile('data/wind-prints.jpg',data)
    console.log('Wind, kitchen and prints',data.length,'bytes')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
