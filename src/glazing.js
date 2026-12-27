// Approximate local surroundings for street-facing glazing. These positions
// are in the model’s east/up/south frame, on public walks and in courtyards.
// Four horizontal views per position in a single square atlas.
import * as T from 'three'
import {windowSection,roomShader} from './interior-light.js'
export const viewpoints=[
  [784.2,63.8,-246.4],[760.5,63.8,-249.1],[840.8,63.8,-213.7],[829.6,63.8,-349.1],
  [685,63.4,-139],[641,68.6,-200],[626,63.4,-94],[640,64,-33],
  [573.2,63.8,-37.9],[559,63.4,12],[504,63.4,-46],[657,63.4,-106],
  [490.6,63.8,25.3],[416,62.5,128],[455.6,63.8,89.1],[397,62.5,144],
  [414.4,63.8,375.7],[284,62,290],[344,60.3,200],[347.6,63.8,233.9],
  [398,60,321],[252.3,63.8,332.5],[160.2,63.8,492.6],[292,62.5,150],
  [-500.7,87,-177.3],[-463,86,-195],[-513.8,87,-204.3],[-472.6,86.7,-226.8],
  [-562.3,87,-126.4],[-491,87,-152],[-479.4,87,-104.4],[-465,87,-114],
  [-371.2,87,-57.8],[-369.5,87,-35.7],[-461,86,-79],[-502.6,87,-46.8],
  [-549,87.3,-249],[-594.7,95.6,-337.2],[-558.7,101,-359.3],[-553,100,-388],
  [-580.4,101,-378.4],[-617.3,101,-316.1],[-681,100.2,-356],[-457,74.71,-350.1],
  [-720,101,-250],[-650,86.25,-137],[-597.4,87,-212.8],[-532,87,-231],
  [-148.4,61.1,583.9],[-171.9,61.1,540.8],[-174,60.3,496],[-183,60.2,473],
  [-165.9,61.1,451.1],[-166,60.3,392],[-112.6,61.5,617],[-255,60.3,412],
  [-252.8,61.1,478.2],[-242.5,61.1,425.9],[-320,61.1,449.3],[-290,60.3,445],
  [-384,60.3,413],[-707,72.5,251],[-733,73.6,444],[221,59.7,388],
  [221.7,59.18,364.18],[184.45,59.19,377.97],[189.26,58.47,465.46],[238.66,60.06,387.58],
  [245.78,59.34,348.52],[206.68,59.64,353.11],[165.49,69.36,341.21],[403.74,59.86,343.78],
  [351.81,60.52,238.69],[267.72,60.61,180.05],[283.31,68.4,84.29],[337.91,62.9,88.87],
  [-552.16,100.47,-375.16],[504.47,63.24,92.97],[523.88,63.27,76.81],[591.5,63.54,4.61],
  [611.55,63.49,-78.96],[595.12,63.46,-62.87],[595.64,63.36,-100.39],[604.6,76.05,-169.04],
  [719.59,63.91,-329.35],[626.87,58.28,72.53],[545.12,62.84,71.89],[634.6,63.68,-16.73],
  [791.85,62.03,-64.32],[-582.92,87.65,-266.32],[-693.59,100.45,-339.1],[-644.37,86.66,-215.83],
  [584.82,58.26,53.52],[-577.15,86.22,-157.72],[-378.73,83.81,-65.43],[-605.27,85.74,-37.49],
  [-462.32,86.36,-76.51],[295.28,60.37,155.11],[-593.61,100.44,-386.38],[-720,97.51,-84]
]
export const probePixels=192
export const atlasSide=4*Math.ceil(Math.sqrt(viewpoints.length/4))

// Select the nearest clear position in front of a complete pane. Avoid
// switching probes inside a quad, particularly on the curved music pavilions.
function associate(g,nProbes){
  const a=g.attributes.position,n=g.attributes.normal
  const data=new Float32Array(a.count*4)
  for(let p=0;p<a.count;p+=4){
    let x=0,y=0,z=0,count=0
    for(let i=p;i<Math.min(a.count,p+4);i++){
      x+=a.getX(i);y+=a.getY(i);z+=a.getZ(i);count++
    }
    x/=count;y/=count;z/=count
    const nx=n.getX(p),nz=n.getZ(p)
    let best=Infinity,j=0
    for(let i=0;i<nProbes;i++){
      const at=viewpoints[i]
      const dx=at[0]-x,dz=at[2]-z
      const ortho=dx*nx+dz*nz
      const across=dx*nz-dz*nx
      const loss=(ortho-12)**2+across*across*1.34+.2*(y-at[1])**2+(ortho<-1.6?1500:0)
      if(loss<best){best=loss;j=i}
    }
    const value=viewpoints[j]
    for(let i=p;i<p+count;i++){
      data[i*4]=value[0];data[i*4+1]=value[1];data[i*4+2]=value[2];data[i*4+3]=j
    }
  }
  g.setAttribute('streetPoint',new T.BufferAttribute(data,4))
}

const properties=new Map([
  ['clearGlass',.215],['glass',.237],['portal',.323],['foyer',.314],['lightBay',.164],['roomBay',.152],['shawBay',.178],['openBay',.123]
])

function physicalGlass(material,atlas,sky,side){
  const transparent=material.name==='clearGlass'
  const color=properties.get(material.name)
  const opening=['foyer','glass','portal'].includes(material.name)
  const tint=transparent?material.userData.exteriorTint||0:0
  material.customProgramCacheKey=()=> 'street-glass-'+material.name+'-'+tint
  material.onBeforeCompile=shader=>{
    shader.uniforms.streets={value:atlas}
    shader.uniforms.dome={value:sky}
    shader.vertexShader=`
      ${opening?'attribute vec4 section; varying vec4 room;':''}
      attribute vec4 streetPoint;
      varying vec4 district;
      varying vec3 surfacePoint;
    `+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      ${opening?'room=section;':''}
      district=streetPoint;
      surfacePoint=(modelMatrix*vec4(transformed,1.)).xyz;
    `)
    shader.fragmentShader=`
      varying vec4 district;
      varying vec3 surfacePoint;
      ${opening?roomShader:''}
      uniform sampler2D streets;
      uniform sampler2D dome;
      vec3 streetReflection(vec3 r,float d){
        if(d>637.)return vec3(.19,.246,.309);
        vec3 b=surfacePoint-district.xyz;
        float dist=length(b.xz);
        // Approximate parallax for a streetscape on the far side of the walk.
        vec3 dir=normalize(r*(26.+min(49.,dist*.85))+b*min(.93,25./max(1.,dist)));
        float m=max(abs(dir.x),abs(dir.z));
        float f=abs(dir.x)>=abs(dir.z)?(dir.x>0.?0.:2.):(dir.z>0.?1.:3.);
        vec2 uv=vec2((f==0.?dir.z:f==1.?-dir.x:f==2.?-dir.z:dir.x),dir.y)/max(.0001,m);
        float cell=floor(district.w+.5);
        const float slices=${(side/4).toFixed(1)};
        vec2 base=vec2(mod(cell,slices)*4.+f,slices*4.-1.-floor(cell/slices));
        vec2 tile=clamp(.5+.5*uv,.025,.975);
        float lod=clamp(.55+log2(1.+d*.0137),.6,2.78);
        vec3 image=textureLod(streets,(tile+base)/(4.*slices),lod).rgb;
        vec2 skyUV=vec2(atan(dir.z,dir.x)*.15915494+.5,asin(clamp(dir.y,.0,1.))*.63661977);
        vec3 air=textureLod(dome,skyUV,lod+.58).rgb;
        float blend=smoothstep(.661,1.014,uv.y);
        image=mix(image,air,blend);
        image=mix(image,vec3(.262,.256,.244),1.-smoothstep(-1.13,-.77,uv.y));
        return mix(image,vec3(.19,.246,.309),smoothstep(240.,637.,d));
      }
    `+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye=surfacePoint-cameraPosition;
      vec3 incident=normalize(eye);
      vec3 outward=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=reflect(incident,outward);
      float edge=pow(1.-min(1.,abs(dot(incident,outward))),3.);
      vec2 localXY=${transparent?'vec2(.5)':'fract(vMapUv)'};
      float reflective=${transparent?'1.':opening?'smoothstep(.002,.021,min(localXY.x,1.-localXY.x))':
        'smoothstep(.013,.064,diffuseColor.b-diffuseColor.r)*(1.-smoothstep(.36,.65,diffuseColor.g))'};
      float amount=reflective*(${color.toFixed(3)}+.379*edge);
      vec3 bounce=streetReflection(ray,length(eye));
      vec3 silver=bounce*vec3(.619,.768,.91)+vec3(.009,.013,.021);
      ${opening?`
      float span=length(eye);
      if(span<161.&&room.y>0.){
        vec3 inside=transmitted(surfacePoint,incident,outward,outgoingLight,span,
          abs(dot(incident,outward)),${material.name==='portal'?'1.':'0.'});
        float rails=1.-smoothstep(.012,.027,min(abs(localXY.y-.867),abs(localXY.y-.30)));
        float mask=reflective*(1.-.73*rails);
        ${material.name==='portal'?'mask*=smoothstep(.014,.029,abs(localXY.y-.387));':''}
        outgoingLight=mix(outgoingLight,inside,mask);
      }`:''}
      ${transparent?`
        // Keep nearby views into a room transparent. On the opposite side
        // of a plaza the same glazing picks up sky and street reflections.
        float across=smoothstep(4.,41.,length(eye));
        diffuseColor.a=clamp(.146+.414*across+edge*.294,.12,.821);
        vec3 lowIron=silver*vec3(.743,.91,1.026)+vec3(.009,.022,.038);
        outgoingLight=mix(outgoingLight,lowIron,.59+.35*across);
        ${tint?`
          // For outward-wound shopfronts under a deep canopy the camera
          // sees bright trees against the darker interior. The same pane
          // transmits daylight on the room side. Uses the shared probe.
          if(gl_FrontFacing){
            float shade=${tint.toFixed(3)}*(1.-smoothstep(37.,114.,length(eye)));
            diffuseColor.a=mix(diffuseColor.a,${tint>.9?'.982+.014*edge':'.82+.15*edge'},shade);
            outgoingLight=mix(outgoingLight,silver*${tint>.9?'vec3(.189,.234,.251)':'vec3(.322,.427,.48)'},shade);
          }
        `:''}
      `:'outgoingLight=mix(outgoingLight,silver,amount);'}
      #include <opaque_fragment>`)
  }
}
export function glazing(model,atlas,at){
  if(!atlas)return
  atlas.colorSpace=T.SRGBColorSpace
  // Retain compatibility with an older cached atlas after a Pages update.
  const side=Math.round(atlas.image.width/probePixels)
  if(side<4||side%4||atlas.image.height!==atlas.image.width)return
  const nProbes=Math.min(viewpoints.length,side*side/4)
  const done=new Set()
  for(const mesh of model.children){
    const mat=mesh.material
    if(!properties.has(mat?.name))continue
    associate(mesh.geometry,nProbes)
    if(['foyer','glass','portal'].includes(mat.name))windowSection(mesh.geometry,mesh.name,at)
    if(done.has(mat))continue
    physicalGlass(mat,atlas,model.skyTexture,side)
    done.add(mat)
  }
}
