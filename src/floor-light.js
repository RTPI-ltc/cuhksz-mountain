// Local, rough highlights from actual ceiling fixtures. Project a
// reflected ray onto the lamp plane. The small mask carries only the
// luminous apertures that clip to white in the planar reflection pass.
// It can also run during a delivery, which has no second view of the room.
import * as T from 'three'

export function lampSheen(base,{spots,contacts=[],height,tint,gain,spread=1}){
  if(!spots.length&&!contacts.length)return base
  const bounds=new T.Box3()
  for(const [x,,z] of spots)bounds.expandByPoint(new T.Vector3(x,0,z))
  for(const [x,z] of contacts)bounds.expandByPoint(new T.Vector3(x,0,z))
  bounds.expandByScalar(2.37)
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
    g.scale(spread*(.685+width*.619),spread*(.685+depth*.619))
    const beam=g.createRadialGradient(0,0,0,0,0,1)
    beam.addColorStop(0,'#f00')
    beam.addColorStop(.179,'#920000')
    beam.addColorStop(.413,'#360000')
    beam.addColorStop(.726,'#100000')
    beam.addColorStop(1,'#000')
    g.fillStyle=beam;g.globalAlpha=Math.min(1,energy*.91)
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  // Pack a second, stationary footprint mask in green. It is read at
  // the floor position, independently of the reflected light ray.
  for(const [u,v,width,depth,turn,weight] of contacts){
    g.save()
    g.translate(u-x,v-z);g.rotate(turn)
    g.scale(width*.713+.164,depth*.713+.164)
    const shade=g.createRadialGradient(0,0,0,0,0,1)
    shade.addColorStop(0,'#00ff00')
    shade.addColorStop(.416,'#00cd00')
    shade.addColorStop(.676,'#005600')
    shade.addColorStop(1,'#000')
    g.fillStyle=shade;g.globalAlpha=weight
    g.fillRect(-1,-1,2,2)
    g.restore()
  }
  const mask=new T.CanvasTexture(canvas)
  mask.flipY=false
  const mat=base.clone()
  mat.name=base.name
  mat.customProgramCacheKey=()=>contacts.length?'diffuser-sheen-feet':'diffuser-sheen'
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
      ${contacts.length?`float occlusion=texture2D(ceilingSpots,(tilePoint.xz-spotUV.xy)*spotUV.zw).g;
      outgoingLight*=1.-occlusion*.81;`:''}
      #include <opaque_fragment>`)
  }
  mat.addEventListener('dispose',()=>mask.dispose())
  return mat
}

// Soft glare around the bright tubes. The rectangle is tangent to the
// tube, so it becomes a spot when viewed end-on. It is drawn once per
// room, with depth testing, outside the solid geometry and the export.
export function tubeGlare(section,battens){
  const xyz=[],offset=[],axis=[],ix=[]
  for(const [p,length,turn,spread,gain] of battens){
    const start=xyz.length/3
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      xyz.push(...p)
      axis.push(-Math.sin(turn)*length/2,0,Math.cos(turn)*length/2)
      offset.push(u,v,spread,gain)
    }
    ix.push(start,start+1,start+2,start+2,start+3,start)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('axis',new T.Float32BufferAttribute(axis,3))
  geometry.setAttribute('offset',new T.Float32BufferAttribute(offset,4))
  geometry.setIndex(ix)
  geometry.computeBoundingSphere()
  geometry.boundingSphere.radius+=2
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 axis;
      attribute vec4 offset;
      varying vec3 local;
      varying float shine;
      void main(){
        vec3 c=(modelViewMatrix*vec4(position,1.)).xyz;
        vec3 along=mat3(modelViewMatrix)*axis;
        vec3 look=normalize(c);
        vec3 projected=along-dot(look,along)*look;
        float w=length(projected);
        vec3 t=w>.001?projected/w:vec3(1.,0.,0.);
        vec3 b=cross(t,look);
        vec2 xy=offset.xy*vec2(w+.79*offset.z,.79*offset.z);
        local=vec3(xy,w)/offset.z;
        vec3 ray=c+xy.x*t+xy.y*b;
        ray+=look*offset.x*dot(look,along);
        shine=offset.w*(1.-smoothstep(10.,19.,length(c)))*smoothstep(-.01,.28,(position.y-cameraPosition.y)/length(c));
        gl_Position=projectionMatrix*vec4(ray,1.);
      }`,
    fragmentShader:`
      varying vec3 local;
      varying float shine;
      void main(){
        vec2 uv=vec2(max(0.,abs(local.x)-local.z),local.y);
        float r=dot(uv,uv);
        float a=.31*exp(-r*68.)+.118*exp(-r*11.);
        gl_FragColor=vec4(1.,.871,.608,shine*a);
      }`
  })
  mat.forceSinglePass=true
  const mesh=new T.Mesh(geometry,mat)
  mesh.name=section+' · tube glare'
  mesh.renderOrder=55
  return mesh
}
