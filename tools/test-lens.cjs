// Draw just the volume that orbit mode clips away. A large part of
// a leaflet or a badge here may appear to vanish at a fixed viewpoint.
// This is a conservative test. Both sides of a pane and the full outline
// of a transparent leaf count, even when only part of the texture is solid.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',
    ...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',err=>errors.push(err.message))
    await require('./open-studio.cjs')(page)
    const results=await page.evaluate(async()=>{
      const T=await import('three')
      const {positionFor,order}=await import('./src/views.js')
      const {lensNear}=await import('./src/world.js')
      const {renderer}=window.studio
      const scene=new T.Scene(),cam=new T.PerspectiveCamera()
      scene.background=new T.Color(0)
      scene.overrideMaterial=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide})
      scene.add(model)
      model.updateMatrixWorld(true)
      scene.matrixWorldAutoUpdate=false
      renderer.shadowMap.enabled=false
      const found=[]
      let views=0
      for(const aspect of [1.6,.537]){
        const w=Math.round(72*aspect),h=72
        const target=new T.WebGLRenderTarget(w,h)
        const data=new Uint8Array(w*h*4)
        renderer.setRenderTarget(target)
        cam.aspect=aspect
        cam.near=.103
        for(const key of order){
          const [x,y,z,X,Y,Z,fov]=positionFor(key,aspect)
          if(y>129)continue
          cam.position.set(x,y,z)
          cam.lookAt(X,Y,Z)
          cam.fov=fov
          cam.far=lensNear(y,Math.hypot(x-X,y-Y,z-Z))
          if(cam.far<=cam.near)continue
          for(const door of model.swingDoors){
            door.update(cam.position)
            for(const piece of [door.leaf,door.glass,door.decal])piece?.updateMatrixWorld(true)
          }
          cam.updateProjectionMatrix()
          cam.updateMatrixWorld(true)
          renderer.render(scene,cam)
          renderer.readRenderTargetPixels(target,0,0,w,h,data)
          let pixels=0
          for(let i=0;i<data.length;i+=4)if(data[i])pixels++
          views++
          if(pixels>9)found.push({key,aspect,pixels,near:cam.far})
        }
        renderer.setRenderTarget(null)
        target.dispose()
      }
      return {views,found}
    })
    assert.deepEqual(errors,[])
    console.log(results.views,'landscape and portrait probes,',results.found.length,'close obstructions')
    assert.deepEqual(results.found,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
