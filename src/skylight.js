// Pre-integrated hemispherical visibility. Each active 16 m cube includes
// samples on both sides of the boundary, so trilinear filtering crosses
// from a street into a portico without changing scale or material.
import * as T from 'three'
import {dataURL} from './assets.js'

export async function skyField(){
  if(location.search.includes('bake')||location.search.includes('noSky')||!globalThis.DecompressionStream)return null
  try{
    const response=await fetch(dataURL('skylight.volume'))
    if(!response.ok)return null
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
    const data=await new Response(stream).arrayBuffer()
    const [nx,ny,nz,s,h,d,pitch,n,x,y,z,version]=new Int16Array(data,0,12)
    const offset=nx*ny*nz*4+24
    const count=(data.byteLength-offset)/(n*n*n)
    const columns=s/n,rows=h/n,plane=columns*rows
    const depth=Math.ceil(count/plane)*n
    if(![2,3].includes(version)||s!==32*n||h!==(version===3?24:16)*n||d%n||!Number.isInteger(count)||
      (version===2?depth!==d:depth<d||depth>3*d||(depth-d)%(n*2)))throw Error('Light volume dimensions')
    const grid=new T.Data3DTexture(new Uint8Array(data,24,offset-24),nx,ny,nz)
    // Bricks travel consecutively in the compressed file. Restore the
    // single 3D atlas once, before the first frame.
    const src=new Uint8Array(data,offset),packed=new Uint8Array(s*h*depth)
    const stride=n*n*n
    for(let b=0;b*stride<src.length;b++){
      const addr=n*((b%columns)+s*(Math.floor(b/columns)%rows+h*Math.floor(b/plane)))
      let p=b*stride
      for(let i=0;i<n;i++)for(let j=0;j<n;j++){
        const k=addr+s*(j+i*h)
        for(let r=0;r<n;r++)packed[k+r]=src[p++]
      }
    }
    const values=new T.Data3DTexture(packed,s,h,depth)
    values.format=T.RedFormat
    values.minFilter=values.magFilter=T.LinearFilter
    grid.needsUpdate=values.needsUpdate=true
    return {grid,values,pitch,n,lampOffset:version===3?d:0,amberOffset:(depth+d)/2,origin:new T.Vector3(x,y,z)}
  }catch(error){
    console.warn('Using uniform skylight',error)
    return null
  }
}

export function skylight(model,field){
  if(!field)return
  const {grid,values,pitch,n,lampOffset,amberOffset,origin}=field
  const seen=new Set()
  for(const mesh of model.children){
    const mat=mesh.material
    if((mesh.isInstancedMesh&&!mesh.furnishing)||!mat?.isMeshLambertMaterial||mat.transparent||seen.has(mat))continue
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
        #ifdef USE_INSTANCING
          lightPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
        #else
          lightPoint=(modelMatrix*vec4(transformed,1.)).xyz;
        #endif`)
      shader.fragmentShader=`
        varying vec3 lightPoint;
        uniform highp sampler3D skyMap;
        uniform highp sampler3D skyCells;
        uniform vec3 skyOrigin;
        vec3 lightingAt(vec3 pos){
          vec3 p=(pos-skyOrigin)*(1./${pitch}.);
          ivec3 cell=ivec3(floor(p));
          if(any(lessThan(cell,ivec3(0)))||any(greaterThanEqual(cell,textureSize(skyMap,0))))return vec3(1.,0.,0.);
          vec4 value=texelFetch(skyMap,cell,0);
          if(value.a<.5)return vec3(1.,0.,0.);
          vec3 uvw=floor(value.rgb*255.+.5)*${n}.+fract(p)*${n-1}.+.5;
          vec3 inverseSize=1./vec3(textureSize(skyCells,0));
          float neutral=0.,warm=0.;
          if(value.a>.75&&${lampOffset}.>0.){
            neutral=texture(skyCells,(uvw+vec3(0.,0.,${lampOffset}.))*inverseSize).r;
            warm=texture(skyCells,(uvw+vec3(0.,0.,${amberOffset}.))*inverseSize).r;
          }
          return vec3(texture(skyCells,uvw*inverseSize).r,neutral,warm);
        }
      `+shader.fragmentShader.replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        vec3 localNormal=inverseTransformDirection(normal,viewMatrix);
        vec3 ambient=lightingAt(lightPoint+localNormal*.88+vec3(0.,.136,0.));
        float daylightAtSurface=ambient.x;
        vec3 ambientTint=mix(vec3(.544,.515,.498),vec3(1.274,1.25,1.235),sqrt(.026+.974*daylightAtSurface));
        // Soft fluorescent light is warmer than the open sky. Its
        // footprint stays in world space when the camera turns indoors.
        ambientTint+=vec3(.384,.349,.291)*ambient.y+vec3(1.024,.64,.112)*ambient.z;
        // On facades, the remaining hemisphere receives bounce from
        // the bright paving and from neighbouring ceramic-clad walls.
        float vertical=1.-abs(localNormal.y);
        float diffuseWallBounce=vertical*sqrt(daylightAtSurface)*.516;
        reflectedLight.indirectDiffuse*=ambientTint+vec3(.971,1.,1.052)*diffuseWallBounce;`)
    }
  }
}
