// Render the Gratia exhibition strip, the Symposium bulletin board and the two A Cup of Tea monitors.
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
      const reflected=188,tea=248
      sheet.width=order.length*w;sheet.height=h+reflected+tea
      ctx.fillStyle='#a4b3c2';ctx.fillRect(0,h+reflected,sheet.width,tea)
      ctx.fillStyle='#fff9e7';ctx.fillRect(0,0,sheet.width,h)
      ctx.textAlign='left';ctx.font='bold 10px sans-serif'
      for(const [i,key] of order.entries()){
        window.pose(positionFor(key,(w-8)/(h-23)),504,603)
        ctx.drawImage(studio.renderer.domElement,i*w+4,4,w-8,h-23)
        ctx.fillStyle='#4c4336'
        ctx.fillText('DILIGENTIA     /     '+String(i+1).padStart(2,'0'),i*w+7,h-6)
      }
      // The noticeboard in front of Symposium reflects the bar opposite.
      // Render the actual 3D counter from a virtual eye behind the board.
      // Shift the frustum so its edges touch the four panel corners. The
      // near plane clips away the solid wall between the eye and the bar.
      const {lowerGrid}=await import('./src/site.js')
      const [x,z,a]=lowerGrid,c=Math.cos(a),s=Math.sin(a)
      const eyeX=-.767,eyeY=1.789,face=5.721,dist=face-3.558
      const u=771.16-eyeX,v=48.31-face-dist
      const {camera,renderer,resize,draw}=studio
      resize(sheet.width,reflected)
      camera.position.set(x+u*c-v*s,58.45+eyeY,z+u*s+v*c)
      const to=camera.position.clone()
      to.x-=s*7;to.z+=c*7
      camera.lookAt(to)
      const near=dist+.087,r=near/dist
      camera.near=near
      camera.projectionMatrix.makePerspective((-5.769-eyeX)*r,(6.405-eyeX)*r,
        (2.434-eyeY)*r,(1.252-eyeY)*r,near,camera.far)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      draw(true,to)
      ctx.save()
      ctx.translate(sheet.width,h);ctx.scale(-1,1)
      ctx.drawImage(renderer.domElement,0,0)
      ctx.restore()

      // A Cup of Tea. Both screens look back through the same door, with
      // their reflection separated by the gap and the two narrow bezels.
      // The monitors pitch down a little. Shift the virtual eye upwards
      // until the lintel crosses the reflected screens as in view 55.
      const px=407.987,pz=41.668,plane=43.094,d=plane-pz,py=2.481
      resize(846,tea)
      camera.position.set(x+px*c-(plane+d)*s,59.661+py,z+px*s+(plane+d)*c)
      to.copy(camera.position);to.x+=s*7;to.z-=c*7
      camera.lookAt(to)
      camera.near=d+.083
      const t=camera.near/d
      camera.projectionMatrix.makePerspective((406.9535-px)*t,(408.6455-px)*t,
        (2.661-py)*t,(2.165-py)*t,camera.near,camera.far)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      draw(true,to)
      ctx.save()
      ctx.translate(846,h+reflected);ctx.scale(-1,1)
      ctx.drawImage(renderer.domElement,0,0)
      ctx.restore()
      return sheet.toDataURL('image/jpeg',.905)
    })
    const data=Buffer.from(img.split(',')[1],'base64')
    if(data.length<14500)throw new Error('Check window print renders')
    await fs.writeFile('data/window-prints.jpg',data)
    console.log('Gratia Lounge, 11 prints, Symposium and A Cup of Tea reflections',data.length,'bytes')
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
