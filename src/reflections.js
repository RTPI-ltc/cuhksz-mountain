// Reflect the actual model across the nearest visible body of water. There is
// one extra render target even when many connected pools share a drawing pass.
// Reproject a cached frame while orbiting. Small distant pools use sky colour.
import * as T from 'three'

const stoneFinishes=new Set(['foyerMarble','libraryMarble','honedTile','windStone'])
function basins(group){
  const results=new Map(),surfaces=[],materials=new Set(),mirrors=[]
  for(const o of group.children){
    if(o.material?.name==='studioMirror'){
      surfaces.push(o)
      materials.add(o.material)
      const a=o.geometry.attributes.position
      for(let j=0;j<a.count;j+=4){
        const p=new T.Vector3().fromBufferAttribute(a,j),q=new T.Vector3().fromBufferAttribute(a,j+1)
        const r=new T.Vector3().fromBufferAttribute(a,j+2)
        const n=q.clone().sub(p).cross(r.clone().sub(p)).normalize()
        const corners=[p,q,r,new T.Vector3().fromBufferAttribute(a,j+3)]
        const bounds=new T.Box3().setFromPoints(corners)
        const plane=new T.Plane().setFromNormalAndCoplanarPoint(n,p)
        const size=p.distanceTo(q)
        mirrors.push({bounds,plane,size,vertical:true,center:p.lerp(r,.5)})
      }
      continue
    }
    if(!stoneFinishes.has(o.material?.name)&&!['reflection','lagoon','lapPool'].includes(o.material?.name))continue
    surfaces.push(o)
    materials.add(o.material)
    const g=o.geometry,ix=g.index.array,a=g.attributes.position
    for(let j=0;j<ix.length;j+=3){
      const p=ix[j],q=ix[j+1],r=ix[j+2]
      const y=a.getY(p)
      if(Math.max(Math.abs(y-a.getY(q)),Math.abs(y-a.getY(r)))>.029)continue
      const stone=stoneFinishes.has(o.material.name),indoor=stone||o.material.name==='lapPool'
      const key=o.material.name+':'+Math.round(y*10)
      if(!results.has(key))results.set(key,{y,indoor,stone,area:0,bounds:new T.Box3()})
      const pool=results.get(key)
      const u=new T.Vector3().fromBufferAttribute(a,p),v=new T.Vector3().fromBufferAttribute(a,q)
      const w=new T.Vector3().fromBufferAttribute(a,r)
      for(const t of [u,v,w])pool.bounds.expandByPoint(t)
      pool.area+=.5*Math.abs((v.x-u.x)*(w.z-u.z)-(w.x-u.x)*(v.z-u.z))
    }
  }
  return {surfaces,materials,mirrors,pools:[...results.values()].filter(p=>p.area>8)}
}

function inject(material,uniforms){
  const old=material.onBeforeCompile,cache=material.customProgramCacheKey()
  const polished=stoneFinishes.has(material.name)
  if(polished)uniforms.honed={value:material.name==='honedTile'?1:material.name==='windStone'?.88:0}
  material.customProgramCacheKey=()=>cache+(polished?'-polish':'-pond-2')
  material.onBeforeCompile=function(shader,renderer){
    old.call(this,shader,renderer)
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader='varying vec3 lakeP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      lakeP=(modelMatrix*vec4(transformed,1.)).xyz;`)
    shader.fragmentShader=`varying vec3 lakeP;
      uniform mat4 mirrorVP;
      uniform sampler2D basin;
      uniform float surfaceY;
      uniform float sheet;
      uniform float honed;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',polished?`
      // A thin, slightly rough specular layer. Reuse the lake/mirror
      // render target for actual columns and windows on polished stone.
      if(abs(surfaceY-lakeP.y)<.024){
        vec4 p=mirrorVP*vec4(lakeP,1.);
        vec2 st=p.xy*(.5/max(.0001,p.w))+.5;
        vec2 edge=min(st,1.-st);
        float weight=smoothstep(.008,.077,min(edge.x,edge.y))*step(0.,p.w);
        float tilt=abs(normalize(cameraPosition-lakeP).y);
        vec2 dx=vec2(.0019,.0028)*(1.14-.59*tilt)*(1.+honed*2.6);
        vec3 reflected=texture2D(basin,st+dx).rgb+texture2D(basin,st-dx).rgb;
        reflected+=texture2D(basin,st+dx*vec2(-1.,1.)).rgb+texture2D(basin,st-dx*vec2(-1.,1.)).rgb;
        float sheen=(.068+.235*pow(1.-tilt,2.3))*weight*mix(1.,.596-.407*tilt,honed);
        outgoingLight=mix(outgoingLight,.25*reflected,sheen);
      }
      #include <opaque_fragment>`:`
      vec3 toEye=cameraPosition-lakeP;
      float viewDistance=length(toEye);
      float tilt=abs(toEye.y)/max(.01,viewDistance);
      float cloud=1.-pow(1.-min(tilt,1.),3.);
      vec3 reflected=mix(vec3(.53,.641,.705),vec3(.104,.302,.505),cloud);
      vec2 dir=mat2(.917,.399,-.399,.917)*lakeP.xz;
      vec2 stillColor=mix(vec2(.093,.159),vec2(.061,.131),sheet);
      vec2 wave=vec2(texture2D(map,dir*vec2(.061,.104)).g,
                     texture2D(map,lakeP.zx*vec2(-.103,.055)).g)-stillColor.yy;
      wave+=.41*(texture2D(map,dir*vec2(.174,.233)).rg-stillColor);
      float response=1.-smoothstep(.055,.16,abs(lakeP.y-surfaceY));
      if(response>0.){
        vec4 p=mirrorVP*vec4(lakeP,1.);
        vec2 st=p.xy*(.5/max(.0001,p.w))+.5;
        vec2 d=min(st,1.-st);
        response*=smoothstep(.006,.062,min(d.x,d.y))*step(0.,p.w);
        float attenuation=1./(1.+viewDistance*.0036);
        st+=wave*vec2(.065,.159)*attenuation;
        reflected=mix(reflected,texture2D(basin,clamp(st,.002,.998)).rgb,response);
      }
      float fresnel=.123+.72*pow(max(0.,1.-tilt),2.45);
      fresnel+=.047*sheet;
      vec3 silt=mix(vec3(.61,.875,.91),vec3(.67,.894,.81),sheet);
      vec3 color=max(outgoingLight,vec3(.009,.023,.022));
      outgoingLight=mix(color,reflected*silt,fresnel);
      #include <opaque_fragment>`)
  }
}

// Only a wall facing the viewer, within the depth of its own room,
// can use the shared reflection target. A roof view never activates it.
function mirrorSurface(material,uniforms){
  const old=material.onBeforeCompile,cache=material.customProgramCacheKey()
  material.customProgramCacheKey=()=>cache+'-practice-mirror'
  material.onBeforeCompile=function(shader,renderer){
    old.call(this,shader,renderer)
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader='varying vec3 studioPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      studioPoint=(modelMatrix*vec4(transformed,1.)).xyz;`)
    shader.fragmentShader=`varying vec3 studioPoint;
      uniform mat4 mirrorVP;
      uniform sampler2D basin;
      uniform vec4 wallPlane;
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      if(abs(dot(wallPlane,vec4(studioPoint,1.)))<.04){
        vec4 p=mirrorVP*vec4(studioPoint,1.);
        vec2 st=p.xy*(.5/max(.0001,p.w))+.5;
        vec2 d=min(st,1.-st);
        float useReflection=smoothstep(.002,.04,min(d.x,d.y))*step(0.,p.w);
        vec3 reflected=texture2D(basin,clamp(st,.002,.998)).rgb;
        // Dark writing glass only returns a dim reflection. A clear
        // dance studio mirror retains the undimmed live image.
        float silver=1.;
        #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
          silver=mix(.146,1.,smoothstep(.107,.337,vColor.g));
        #endif
        outgoingLight=mix(outgoingLight,reflected*vec3(.965,.99,.986)*silver,.941*useReflection);
      }
      #include <opaque_fragment>`)
  }
}

export function reflections(renderer,scene,source,sky,group,high){
  const {surfaces,materials,pools,mirrors}=basins(group)
  const mirror=new T.PerspectiveCamera(),direction=new T.Vector3()
  const plane=new T.Plane(),clip=new T.Vector4(),q=new T.Vector4()
  const view=new T.Matrix4(),frustum=new T.Frustum(),up=new T.Vector3(0,1,0)
  const vp={value:new T.Matrix4()},height={value:-180},texture={value:null}
  const wallPlane={value:new T.Vector4(0,0,0,9)}
  for(const mat of materials){
    if(mat.name==='studioMirror')mirrorSurface(mat,{mirrorVP:vp,basin:texture,wallPlane})
    else inject(mat,{mirrorVP:vp,surfaceY:height,basin:texture,sheet:{value:mat.name==='lagoon'?0:1}})
  }
  const cameraPoint=new T.Vector3(),rotation=new T.Quaternion()
  const omitted=[],savedMeshes=[],bounds=new T.Sphere()
  const centreRay=new T.Ray(),hit=new T.Vector3()
  function hide(m){
    if(!m.visible)return
    omitted.push(m)
    m.visible=false
  }
  // A reflection is sampled by a small part of the frame. While orbiting,
  // reserve that pass for the lake bank or the room that encloses the mirror.
  // Do not change the camera's far plane as it would also clip the sky dome.
  function trim(pool){
    const range=pool.vertical?59:pool.indoor?93:Math.max(275,pool.bounds.distanceToPoint(source.position)+232)
    for(const o of group.children){
      if(!o.visible||!o.isMesh)continue
      const b=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere
      if(!b)continue
      bounds.copy(b).applyMatrix4(o.matrixWorld)
      const d=bounds.center.distanceTo(mirror.position)-bounds.radius
      if(d>range||d>103&&o.geometry.drawRange.count<162){hide(o);continue}
      // The 512 px reflection texture cannot resolve individual twigs.
      // The intermediate leaves include their own trunk silhouettes.
      if(o.detail&&o.geometry===o.detail.levels[0]){
        const crown=o.detail.levels[1]
        if(crown){savedMeshes.push(o);o.geometry=crown}
        else hide(o)
      }
    }
  }
  let renderTarget=null,previous=null,last=-Infinity,complete=false
  function choose(){
    view.multiplyMatrices(source.projectionMatrix,source.matrixWorldInverse)
    frustum.setFromProjectionMatrix(view)
    // Adjacent studio walls share one render target. Prefer the one
    // through the centre of the view, then the most face-on surface.
    centreRay.origin.copy(source.position)
    source.getWorldDirection(centreRay.direction)
    let wall=null,score=-1
    for(const s of mirrors){
      if(Math.abs(source.position.y-s.center.y)>1.662||!frustum.intersectsBox(s.bounds))continue
      const distance=s.plane.distanceToPoint(source.position)
      if(distance<.09||distance>Math.min(16,s.size+1.8))continue
      if(source.position.distanceToSquared(s.center)>distance*distance+(s.size*.5+1.922)**2)continue
      const facing=-s.plane.normal.dot(centreRay.direction)
      if(facing<.003)continue
      const inFrame=centreRay.intersectPlane(s.plane,hit)&&s.bounds.distanceToPoint(hit)<.001
      const priority=(inFrame?3:0)+facing+(s===previous?.048:0)
      if(priority>score){score=priority;wall=s}
    }
    if(wall)return wall
    const maxArea=high?.005:.017
    let best=null,weight=maxArea
    for(const s of pools){
      const dy=source.position.y-s.y
      if(dy<.15||dy>(high?485:255)||!frustum.intersectsBox(s.bounds))continue
      const d=Math.max(1,s.bounds.distanceToPoint(source.position))
      // The enclosed pool is hidden by an opaque roof from the sky.
      if(s.indoor&&(dy>12.9||d>18.5))continue
      if(s.stone&&(d>8.651||dy>8.901))continue
      const total=Math.min(2.48,s.area/(d*d))*Math.min(1.04,.094+dy/d)
      if(total>weight){best=s;weight=total}
    }
    return best
  }
  function prepare(pool){
    const v=source.position
    if(pool.vertical)plane.copy(pool.plane)
    else plane.set(up,-pool.y)
    const distance=plane.distanceToPoint(v)
    mirror.position.copy(v).addScaledVector(plane.normal,-2*distance)
    source.getWorldDirection(direction)
    direction.reflect(plane.normal)
    mirror.up.set(0,1,0).applyQuaternion(source.quaternion).reflect(plane.normal)
    mirror.lookAt(direction.add(mirror.position))
    mirror.fov=source.fov
    mirror.aspect=source.aspect
    mirror.far=source.far
    mirror.near=Math.max(.06,Math.min(source.near,distance*.75))
    mirror.updateProjectionMatrix()
    const m=mirror.projectionMatrix.elements
    // A little overscan keeps the reflection valid under small changes in yaw.
    m[0]*=.87;m[5]*=.87
    mirror.updateMatrixWorld()
    // Clip to the water plane in homogeneous space, excluding even the
    // thin stone lining directly below a reflecting surface.
    plane.constant-=.009
    plane.applyMatrix4(mirror.matrixWorldInverse)
    clip.set(plane.normal.x,plane.normal.y,plane.normal.z,plane.constant)
    q.set((Math.sign(clip.x)+m[8])/m[0],(Math.sign(clip.y)+m[9])/m[5],-1,(1+m[10])/m[14])
    clip.multiplyScalar(2/clip.dot(q))
    m[2]=clip.x;m[6]=clip.y;m[10]=clip.z+1;m[14]=clip.w
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
    vp.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  }
  return function update(still=false){
    source.updateMatrixWorld()
    const pool=choose()
    if(!pool){height.value=-180;wallPlane.value.set(0,0,0,9);previous=null;return}
    const now=performance.now()
    if(pool===previous&&!high){
      const movement=cameraPoint.distanceTo(source.position)
      const angle=rotation.angleTo(source.quaternion)
      if(still&&complete&&movement<.01&&angle<.002)return
      const hold=pool.vertical?42:pool.stone?85:167
      if(!still&&angle<.107&&movement<(pool.vertical?.487:pool.stone?.69:4)&&now-last<hold)return
    }
    previous=pool;last=now;complete=high||still
    if(!renderTarget){
      const size=high?1024:innerWidth<750?320:512
      renderTarget=new T.WebGLRenderTarget(size,Math.floor(size*.67),{depthBuffer:true})
      texture.value=renderTarget.texture
    }
    height.value=pool.vertical?-180:pool.y
    if(pool.vertical)wallPlane.value.copy(pool.plane.normal).setW(pool.plane.constant)
    else wallPlane.value.set(0,0,0,9)
    prepare(pool)
    cameraPoint.copy(source.position);rotation.copy(source.quaternion)
    const savedTarget=renderer.getRenderTarget()
    const savedPos=sky.position.clone()
    sky.position.copy(mirror.position)
    try{
      for(const m of surfaces)hide(m)
      if(!complete&&!renderer.shadowMap.needsUpdate)trim(pool)
      renderer.setRenderTarget(renderTarget)
      renderer.render(scene,mirror)
    }finally{
      renderer.setRenderTarget(savedTarget)
      sky.position.copy(savedPos)
      for(const m of omitted)m.visible=true
      omitted.length=0
      for(const m of savedMeshes)m.geometry=m.detail.levels[0]
      savedMeshes.length=0
    }
  }
}
