// Pre-integrated hemispherical visibility. Each active 16 m cube includes
// samples on both sides of the boundary, so trilinear filtering crosses
// from a street into a portico without changing scale or material.
import * as T from 'three'

export async function skyField(){
  if(location.search.includes('bake')||location.search.includes('noSky')||!globalThis.DecompressionStream)return null
  try{
    const response=await fetch('./data/skylight.volume')
    if(!response.ok)return null
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
    const data=await new Response(stream).arrayBuffer()
    const [nx,ny,nz,s,h,d,pitch,n,x,y,z,version]=new Int16Array(data,0,12)
    const offset=nx*ny*nz*4+24
    if(version!==2||data.byteLength<offset||data.byteLength>offset+s*h*d)throw Error('Light volume dimensions')
    const grid=new T.Data3DTexture(new Uint8Array(data,24,offset-24),nx,ny,nz)
    // Bricks travel consecutively in the compressed file. Restore the
    // single 3D atlas once, before the first frame.
    const src=new Uint8Array(data,offset),packed=new Uint8Array(s*h*d)
    const stride=n*n*n
    for(let b=0;b*stride<src.length;b++){
      const addr=n*((b%32)+s*(Math.floor(b/32)%16+h*Math.floor(b/512)))
      let p=b*stride
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const k=addr+s*(j+i*h)
        for(let r=0;r<n;r++)packed[k+r]=src[p++]
      }
    }
    const values=new T.Data3DTexture(packed,s,h,d)
    values.format=T.RedFormat
    values.minFilter=values.magFilter=T.LinearFilter
    grid.needsUpdate=values.needsUpdate=true
    return {grid,values,pitch,n,origin:new T.Vector3(x,y,z)}
  }catch(error){
    console.warn('Using uniform skylight',error)
    return null
  }
}

export function skylight(model,field){
  if(!field)return
  const {grid,values,pitch,n,origin}=field
  const seen=new Set()
  for(const mesh of model.children){
    const mat=mesh.material
    if(mesh.isInstancedMesh||!mat?.isMeshLambertMaterial||mat.transparent||seen.has(mat))continue
    seen.add(mat)
    const before=mat.onBeforeCompile,key=mat.customProgramCacheKey()
    mat.customProgramCacheKey=()=>key+'-sky-volume'
    mat.onBeforeCompile=function(shader,renderer){
      before.call(this,shader,renderer)
      shader.uniforms.skyMap={value:grid}
      shader.uniforms.skyCells={value:values}
      shader.uniforms.skyOrigin={value:origin}
      shader.vertexShader='varying vec3 lightPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        #include <project_vertex>
        lightPoint=(modelMatrix*vec4(transformed,1.)).xyz;`)
      shader.fragmentShader=`
        varying vec3 lightPoint;
        uniform highp sampler3D skyMap;
        uniform highp sampler3D skyCells;
        uniform vec3 skyOrigin;
        float visibilityAt(vec3 pos){
          vec3 p=(pos-skyOrigin)*(1./${pitch}.);
          ivec3 cell=ivec3(floor(p));
          if(any(lessThan(cell,ivec3(0)))||any(greaterThanEqual(cell,textureSize(skyMap,0))))return 1.;
          vec4 value=texelFetch(skyMap,cell,0);
          if(value.a<.5)return 1.;
          vec3 uvw=floor(value.rgb*255.+.5)*${n}.+fract(p)*${n-1}.+.5;
          return texture(skyCells,uvw/vec3(textureSize(skyCells,0))).r;
        }
      `+shader.fragmentShader.replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        vec3 localNormal=inverseTransformDirection(normal,viewMatrix);
        float daylightAtSurface=visibilityAt(lightPoint+localNormal*.88+vec3(0.,.136,0.));
        vec3 ambientTint=mix(vec3(.544,.515,.498),vec3(1.274,1.25,1.235),sqrt(.026+.974*daylightAtSurface));
        // On facades, the remaining hemisphere receives bounce from
        // the bright paving and from neighbouring ceramic-clad walls.
        float vertical=1.-abs(localNormal.y);
        float diffuseWallBounce=vertical*sqrt(daylightAtSurface)*.516;
        reflectedLight.indirectDiffuse*=ambientTint+vec3(.971,1.,1.052)*diffuseWallBounce;`)
    }
  }
}
