// Local, rough highlights from actual ceiling fixtures. Project a
// reflected ray onto the lamp plane. The small mask carries only the
// luminous apertures that clip to white in the planar reflection pass.
// It can also run during a delivery, which has no second view of the room.
import * as T from 'three'

export function lampSheen(base,{spots,height,tint,gain}){
  if(!spots.length)return base
  const bounds=new T.Box3()
  for(const [x,,z] of spots)bounds.expandByPoint(new T.Vector3(x,0,z))
  bounds.expandByScalar(1.8)
  const {x,z}=bounds.min,size=bounds.getSize(new T.Vector3())
  const w=Math.ceil(size.x*16),h=Math.ceil(size.z*16)
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  const g=canvas.getContext('2d')
  g.fillStyle='#000';g.fillRect(0,0,w,h)
  g.scale(w/size.x,h/size.z)
  g.globalCompositeOperation='lighter'
  for(const [u,,v,width,depth,turn,energy] of spots){
    g.save()
    g.translate(u-x,v-z);g.rotate(turn)
    // Finite luminaires have an elongated lobe. The outer falloff
    // describes the satin finish, the centre the polished aggregate.
    g.scale(.685+width*.619,.685+depth*.619)
    const beam=g.createRadialGradient(0,0,0,0,0,1)
    beam.addColorStop(0,'#fff')
    beam.addColorStop(.179,'#929292')
    beam.addColorStop(.413,'#363636')
    beam.addColorStop(.726,'#101010')
    beam.addColorStop(1,'#000')
    g.fillStyle=beam;g.globalAlpha=Math.min(1,energy*.91)
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  const mask=new T.CanvasTexture(canvas)
  mask.flipY=false
  const mat=base.clone()
  mat.name=base.name
  mat.customProgramCacheKey=()=>'diffuser-sheen-v1'
  mat.onBeforeCompile=shader=>{
    shader.uniforms.ceilingSpots={value:mask}
    shader.uniforms.spotUV={value:new T.Vector4(x,z,1/size.x,1/size.z)}
    const {r,g,b}=new T.Color(tint)
    shader.uniforms.lampPlane={value:new T.Vector4(r*gain,g*gain,b*gain,height)}
    shader.vertexShader='varying vec3 tilePoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      tilePoint=(modelMatrix*vec4(transformed,1.)).xyz;`)
    shader.fragmentShader=`
      varying vec3 tilePoint;
      uniform sampler2D ceilingSpots;
      uniform vec4 lampPlane;
      uniform vec4 spotUV;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 fromEye=tilePoint-cameraPosition;
      float gloss=1.-smoothstep(7.6,15.,length(fromEye));
      vec2 hit=tilePoint.xz+fromEye.xz*(lampPlane.a/max(.24,-fromEye.y));
      vec2 spot=(hit-spotUV.xy)*spotUV.zw;
      float aperture=texture2D(ceilingSpots,spot).r;
      outgoingLight+=lampPlane.rgb*aperture*gloss*step(.08,-fromEye.y);
      #include <opaque_fragment>`)
  }
  mat.addEventListener('dispose',()=>mask.dispose())
  return mat
}
