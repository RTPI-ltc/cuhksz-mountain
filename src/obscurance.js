// Screen-space contact shadows. Estimate the hemisphere from view-space depth
// at the pixel and its four neighbours. Use a short scale for window reveals,
// plus a slower, metre-scale term for colonnades and feet of buildings.
// Bilateral upsampling prevents the foreground from bleeding into the sky.
import * as T from 'three'

const vertexShader=`
  varying vec2 t;
  void main(){t=uv;gl_Position=vec4(position.xy,0.,1.);}
`
const common=`
  varying vec2 t;
  uniform sampler2D zBuffer;
  uniform vec2 depthTerms;
  uniform vec2 frameStep;
  uniform vec2 halfStep;
  uniform vec2 lens;
  float depthAt(vec2 p){
    float d=texture2D(zBuffer,p).r;
    return depthTerms.y/max(.00001,1.-depthTerms.x*d);
  }
  vec3 positionAt(vec2 p){
    float z=depthAt(p);
    return vec3((p-.5)*lens*z,-z);
  }
`
const horizon=common+`
  uniform float count;
  vec3 tangent(vec2 uv,vec3 P,vec2 axis){
    vec3 a=P-positionAt(uv-axis),b=positionAt(uv+axis)-P;
    return abs(a.z)<abs(b.z)?a:b;
  }
  void main(){
    // Nearest depth and the view-space ray must use the same pixel.
    // Otherwise the fractional shading grid leaves bands on flat water.
    vec2 center=(floor(t/frameStep)+.5)*frameStep;
    vec3 P=positionAt(center);
    float z=-P.z;
    if(z>1850.){gl_FragColor=vec4(0.);return;}
    vec3 N=cross(tangent(center,P,vec2(frameStep.x,0.)),tangent(center,P,vec2(0.,frameStep.y)));
    N*=inversesqrt(max(1e-14,dot(N,N)));
    float radius=min(19.,1.71+.017*z);
    float pitch=lens.y*z*frameStep.y;
    float r=clamp(radius/pitch,4.,94.);
    float hash=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    float angle=hash*6.283185;
    vec2 unit=vec2(cos(angle),sin(angle));
    const mat2 turn=mat2(-.73736888,.67549029,-.67549029,-.73736888);
    float shade=0.;
    for(int i=0;i<32;i++){
      if(float(i)>=count)break;
      float h=(float(i)+.51+.47*hash)/count;
      // A spiral with more samples near contact.
      vec2 uv=center+(1.41+r*h*(.17+.83*h))*frameStep*unit;
      unit=turn*unit;
      if(uv.x>.9999||uv.x<.0001||uv.y>.9999||uv.y<.0001)continue;
      vec2 dx=(floor(uv/frameStep)+.5)*frameStep;
      vec3 v=positionAt(dx)-P;
      float vv=dot(v,v);
      float w=max(0.,1.-vv/(radius*radius));
      float distInv=inversesqrt(vv+.0001);
      float cosTheta=(dot(v,N)-.009-pitch*.053)*distInv;
      shade+=max(0.,cosTheta-.094)*w;
    }
    shade*=1.-smoothstep(880.,1830.,z);
    gl_FragColor=vec4(min(.827,shade*(3.19/count)),0.,0.,1.);
  }
`
// A small, scene-referred exposure meter. Reduce log luminance entirely
// on the GPU. A shaded colonnade and a sunny plaza often share the frame.
// Four taps per texel keep railings and foliage from changing the reading
// abruptly as the eye moves. The result is independent of camera history.
const meter=`
  varying vec2 t;
  uniform sampler2D colorBuffer;
  float brightness(vec2 p){
    vec3 c=texture2D(colorBuffer,p).rgb;
    return log2(.03125+dot(c,vec3(.2126,.7152,.0722)));
  }
  void main(){
    vec2 d=vec2(.00429,.00291);
    float mean=.25*(brightness(t+d)+brightness(t-d)+brightness(t+vec2(d.y,-d.x))+brightness(t-vec2(d.y,-d.x)));
    gl_FragColor=vec4((mean+5.)/5.05,0.,0.,1.);
  }
`
const compose=common+`
  uniform sampler2D reading;
  uniform sampler2D colorBuffer;
  uniform sampler2D shading;
  uniform float strength;
  void main(){
    vec3 color=texture2D(colorBuffer,t).rgb;
    float z=depthAt(t);
    if(z<1860.){
      float dist=.039+z*lens.y*halfStep.y*2.35;
      float total=.0,s=0.;
      vec2 c=(floor(t/halfStep)+.5)*halfStep;
      for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
        vec2 p=c+vec2(float(i),float(j))*halfStep;
        vec2 diff=(p-t)/halfStep;
        float dz=(z-depthAt(p))/dist;
        float w=max(.001,1.-.214*dot(diff,diff))/(1.+dz*dz);
        total+=w;
        s+=w*texture2D(shading,p).r;
      }
      color*=1.-strength*vec3(1.,.957,.92)*(s/max(.001,total));
    }
    float average=exp2(textureLod(reading,vec2(.5),6.).r*5.05-5.);
    float lift=clamp(.309/(average+.004)-1.,0.,1.87);
    // Shoulder held at display white so that sky and pale masonry retain detail.
    color=color*(1.+lift)/(1.+color*lift);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }
`
export function obscurance(renderer,camera,scene,high){
  // The map resolves to a screen quad. Only the world target needs MSAA.
  // Keep the two depth buffers alive across pauses so switching between a
  // moving and a settled camera doesn't reallocate full-screen attachments.
  function targets(samples){
    const depth=new T.DepthTexture(1,1,T.UnsignedIntType)
    depth.minFilter=depth.magFilter=T.NearestFilter
    const beauty=new T.WebGLRenderTarget(1,1,{
      depthTexture:depth,samples,colorSpace:T.SRGBColorSpace,generateMipmaps:false
    })
    const shade=new T.WebGLRenderTarget(1,1,{depthBuffer:false,format:T.RedFormat,
      minFilter:T.NearestFilter,magFilter:T.NearestFilter})
    return {beauty,shade,depth}
  }
  const detail=targets(Math.min(4,renderer.capabilities.maxSamples)),motion=high?null:targets(0)
  const level=new T.WebGLRenderTarget(64,64,{depthBuffer:false,format:T.RedFormat,
    minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true})
  const uniforms={
    reading:{value:level.texture},
    zBuffer:{value:null},colorBuffer:{value:null},shading:{value:null},
    count:{value:20},strength:{value:.91},depthTerms:{value:new T.Vector2()},
    frameStep:{value:new T.Vector2()},halfStep:{value:new T.Vector2()},lens:{value:new T.Vector2()}
  }
  const pass=fragmentShader=>new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,depthTest:false,depthWrite:false})
  const ao=pass(horizon),output=pass(compose),measure=pass(meter)
  const surface=new T.Mesh(new T.PlaneGeometry(2,2),ao)
  surface.frustumCulled=false
  const screenCamera=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const size=new T.Vector2()
  return function finish(still,scale=1){
    renderer.getDrawingBufferSize(size)
    const quality=high||still
    const w=Math.round(size.x*(quality?1:scale)),h=Math.round(size.y*(quality?1:scale))
    if(w===0||h===0)return
    const {beauty,shade,depth}=quality?detail:motion
    uniforms.zBuffer.value=depth
    uniforms.colorBuffer.value=beauty.texture
    uniforms.shading.value=shade.texture
    const fraction=high?.9:quality?.79:.53
    const W=Math.ceil(w*fraction),H=Math.ceil(h*fraction)
    beauty.setSize(w,h)
    shade.setSize(W,H)
    uniforms.count.value=high?32:quality?24:12
    uniforms.frameStep.value.set(1/w,1/h)
    uniforms.halfStep.value.set(1/W,1/H)
    uniforms.depthTerms.value.set(1-camera.near/camera.far,camera.near)
    const lens=camera.projectionMatrix.elements
    uniforms.lens.value.set(2/lens[0],2/lens[5])
    const current=renderer.getRenderTarget()
    try{
      renderer.setRenderTarget(beauty)
      renderer.render(scene,camera)
      renderer.setRenderTarget(level)
      surface.material=measure
      renderer.render(surface,screenCamera)
      renderer.setRenderTarget(shade)
      surface.material=ao
      renderer.render(surface,screenCamera)
    }finally{renderer.setRenderTarget(current)}
    surface.material=output
    renderer.render(surface,screenCamera)
  }
}
