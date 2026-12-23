import * as T from 'three'

// The buildings and trees are static in the viewer. Centre the sun camera on
// the visited precinct only after a substantial move, keeping the entire slope
// in frame at altitude and spending more shadow texels on pedestrian details.
export function localShadows(renderer,sun,camera,high){
  const direction=sun.position.clone().sub(sun.target.position)
  let extent=0
  const p=new T.Vector3()
  return function focus(focus){
    if(focus)p.copy(focus)
    else{
      camera.getWorldDirection(p)
      p.multiplyScalar(Math.max(21,Math.min(330,(camera.position.y-64)/Math.max(.32,-p.y))))
      p.add(camera.position)
    }
    const distance=p.distanceTo(camera.position)
    const width=distance<80?184:distance<240?395:distance<565?798:1540
    if(width>=1500)p.set(-40,52,0)
    if(Math.abs(extent-width)<1&&p.distanceToSquared(sun.target.position)<width*width*.213)return
    extent=width
    sun.target.position.copy(p)
    sun.position.copy(p).add(direction)
    const c=sun.shadow.camera
    Object.assign(c,{left:-width,right:width,top:width,bottom:-width})
    c.updateProjectionMatrix()
    const texel=width*2/sun.shadow.mapSize.x
    sun.shadow.normalBias=Math.min(.36,.018+texel*.53)
    sun.shadow.bias=-Math.max(.0000032,texel*.000113)
    sun.shadow.radius=high?1.72:1.34
    renderer.shadowMap.needsUpdate=true
  }
}

// Ground detail is locked to world metres. Fade each size by its own mip
// chain; screen space noise would appear to slide during navigation.
export function turf(material,rng){
  const values=new Uint8Array(256*256*4)
  for(let n=0;n<values.length;n+=4){
    const l=rng()*.59+rng()*.41
    values[n]=l*255
    values[n+1]=rng()*255
    values[n+2]=rng()*255
    values[n+3]=255
  }
  const grain=new T.DataTexture(values,256,256)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.generateMipmaps=true
  grain.minFilter=T.LinearMipmapLinearFilter
  grain.magFilter=T.LinearFilter
  grain.needsUpdate=true
  material.customProgramCacheKey=()=> 'grass-grain'
  material.onBeforeCompile=shader=>{
    shader.uniforms.grassNoise={value:grain}
    shader.vertexShader='varying vec2 turfUV;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      turfUV=position.xz;`)
    shader.fragmentShader='varying vec2 turfUV;\nuniform sampler2D grassNoise;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 grains=texture2D(grassNoise,turfUV/vec2(5.11,9.2)).rgb-.5;
      vec3 mottling=texture2D(grassNoise,turfUV/vec2(48.12,26.71)).rgb-.5;
      vec3 clump=texture2D(grassNoise,turfUV/134.).rgb-.5;
      float green=smoothstep(.006,.053,diffuseColor.g-diffuseColor.b);
      float intensity=grains.x*.83+mottling.z*.107+clump.x*.227;
      diffuseColor.rgb*=1.+vec3(intensity+.132*mottling.x,intensity,intensity-.186*grains.z)*mix(.37,1.,green);
    `)
  }
}
