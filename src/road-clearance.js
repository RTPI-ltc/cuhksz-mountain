import * as T from 'three'

// A continuous height and distance field for the active order. Both components
// are measured in the horizontal plane of the campus. Transparent edges of the
// road and levels above the rider (bridges, canopies, etc.) stay untouched.
// No building or tree data is removed from the public model.
export function roadField(r){
  const P=r.pts,interval=.49,limit=6,pad=limit+2
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(const [x,z] of P){
    left=Math.min(left,x);top=Math.min(top,z)
    right=Math.max(right,x);bottom=Math.max(bottom,z)
  }
  left-=pad;top-=pad
  const width=Math.ceil((right+pad-left)/interval),height=Math.ceil((bottom+pad-top)/interval)
  const bytes=new Uint8Array(2*width*height)
  const toX=x=>Math.floor((x-left)/interval),toY=z=>Math.floor((z-top)/interval)
  const distance=255/(limit*limit)
  for(let s=1;s<P.length;s++){
    const [a,b]=P[s-1],[c,d]=P[s],dx=c-a,dz=d-b,w=dx*dx+dz*dz
    const x0=toX(Math.min(a,c)-limit),x1=toX(Math.max(a,c)+limit)
    const z0=toY(Math.min(b,d)-limit),z1=toY(Math.max(b,d)+limit)
    const y=r.ys[s-1],dy=r.ys[s]-y
    for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
      const x=left+(i+.5)*interval-a,z=top+(j+.5)*interval-b
      const along=(x*dx+z*dz)/(w||1)
      if((s===1&&along<.02)||(s===P.length-1&&along>.98))continue
      const t=Math.min(1,Math.max(0,along))
      const margin=Math.round(255-distance*((x-t*dx)**2+(z-t*dz)**2))
      const k=(i+j*width)*2
      if(margin<=bytes[k+1])continue
      bytes[k]=Math.max(0,Math.min(255,Math.round((y+t*dy-42)*255/64)))
      bytes[k+1]=margin
    }
  }
  return {bytes,width,height,rect:[left,top,1/(width*interval),1/(height*interval)]}
}

// Remove a second coat of draped paving inside the active road, even on a
// steep slope or a built terrace. Only the delivery scene uses these uniforms.
export function roadClearance(model,ground){
  const field={value:null},placement={value:new T.Vector4()}
  const seen=new Set()
  for(const mesh of model.children){
    if(mesh===ground||!mesh.isMesh||mesh.isInstancedMesh)continue
    for(const mat of [].concat(mesh.material)){
      if(seen.has(mat))continue
      seen.add(mat)
      const old=mat.onBeforeCompile,cache=mat.customProgramCacheKey()
      mat.customProgramCacheKey=()=>cache+'-delivery-road-1'
      mat.onBeforeCompile=function(shader,renderer){
        old.call(this,shader,renderer)
        shader.uniforms.streetField=field;shader.uniforms.streetRect=placement
        shader.vertexShader='varying vec3 onCampus;\n'+shader.vertexShader.replace('#include <project_vertex>',`
          #include <project_vertex>
          onCampus=(modelMatrix*vec4(transformed,1.)).xyz;`)
        shader.fragmentShader=`varying vec3 onCampus;
          uniform sampler2D streetField;
          uniform vec4 streetRect;
        `+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
          #include <clipping_planes_fragment>
          vec2 coord=(onCampus.xz-streetRect.xy)*streetRect.zw;
          vec2 street=texture2D(streetField,coord).rg;
          float above=onCampus.y-(42.+64.*street.r);
          if(street.g>.412 && above>-.38 && above<3.12)discard;`)
      }
    }
  }
  return route=>{
    const {bytes,width,height,rect}=roadField(route)
    field.value?.dispose()
    const texture=new T.DataTexture(bytes,width,height,T.RGFormat)
    texture.minFilter=texture.magFilter=T.LinearFilter
    texture.needsUpdate=true
    field.value=texture
    placement.value.fromArray(rect)
  }
}
