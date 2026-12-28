import {refineBank,courtGrade} from './court-cut.js'
import * as T from 'three'
import {registerApproach} from './duan-axis.js'
import {dataURL} from './assets.js'
import {groundData} from './ground-data.js'
import { localShadows,turf } from './daylight.js'
import { tubeGlare } from './floor-light.js'
import { skyField,skylight } from './skylight.js'
import { glazing } from './glazing.js'
import { obscurance } from './obscurance.js'
import { reflections } from './reflections.js'
import { terrainPanels } from './grade.js'
import { drawingBudget,clusterFinishes } from './draw-budget.js'
import { woodland,updateDetail } from './woodland.js'
import { plantings,specimen,clearRoutes } from './planting.js'
import { architecture } from './architecture.js'

import { randomStream } from './random.js'
export {randomStream}
export function toLocal([lon, lat]) {
  return [(lon - 114.203) * 102751.429, (22.6915 - lat) * 110739.769]
}
const sample = (t, from, to) => {
  const i = t < from[1] ? 0 : t < from[2] ? 1 : 2
  return T.MathUtils.mapLinear(t, from[i], from[i+1], to[i], to[i+1])
}
function terrain(grid,heights,texture) {
  const {knots,x,z,size:n} = grid
  const plane = new T.PlaneGeometry(1,1,n,n)
  const pos = plane.attributes.position
  for (let j=0;j<=n;j++) for(let i=0;i<=n;i++){
    const k = j*(n+1)+i
    pos.setXYZ(k,sample(i/n,knots,x),heights[k],sample(j/n,knots,z))
  }
  refineBank(plane,n)
  plane.computeVertexNormals()
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  const ground = new T.Mesh(plane, new T.MeshLambertMaterial({map:texture}))
  turf(ground.material,randomStream(879))
  ground.receiveShadow=true
  ground.name='Shenxian Ridge · terrain'
  function at(e,s) {
    const u = T.MathUtils.clamp(sample(e,x,knots)*n,0,n-.0001)
    const v = T.MathUtils.clamp(sample(s,z,knots)*n,0,n-.0001)
    const i = Math.floor(u), j = Math.floor(v), k = j*(n+1)+i
    // Use the same diagonal as the ground mesh and the draped road panels.
    const a=u-i,b=v-j
    return courtGrade(e,s,a+b<=1?heights[k]*(1-a-b)+heights[k+1]*a+heights[k+n+1]*b:
      heights[k+n+2]*(a+b-1)+heights[k+n+1]*(1-a)+heights[k+1]*(1-b))
  }
  at.drape=terrainPanels(grid,heights)
  return {ground,at}
}

export async function makeModel(interactive=false,prepare=null,surfaceAudit=false,people=interactive) {
  const [[grid,heights,trees,geo],texture,atlas,dome,streets,sky,prints,windPrints] = await Promise.all([
    groundData(),new T.TextureLoader().loadAsync(dataURL('ground.jpg')),new T.TextureLoader().loadAsync(dataURL('foliage.png')),
    new T.TextureLoader().loadAsync(dataURL('sky.jpg')),location.search.includes('panels')?null:
    new T.TextureLoader().loadAsync(dataURL('glazing.jpg')).catch(()=>null),surfaceAudit?null:skyField(),
    location.search.includes('prints')?null:new T.ImageLoader().loadAsync(dataURL('window-prints.jpg')).catch(()=>null),
    location.search.includes('prints')?null:new T.ImageLoader().loadAsync(dataURL('wind-prints.jpg')).catch(()=>null)])
  atlas.colorSpace=T.SRGBColorSpace
  atlas.anisotropy=2
  const model=new T.Group()
  model.surfaceAudit=surfaceAudit
  model.people=people
  model.prints=prints
  model.windPrints=windPrints
  dome.colorSpace=T.SRGBColorSpace
  dome.wrapS=T.RepeatWrapping
  model.skyTexture=dome
  model.name='CUHK-Shenzhen | Shenxian Ridge'
  const {ground,at}=terrain(grid,heights,texture)
  model.add(ground)
  const items=geo.features.filter(f=>f.geometry.type==='Polygon').map(f=>({
    ...f.properties,pts:f.geometry.coordinates[0].slice(0,-1).map(toLocal)
  }))
  const roads=geo.features.filter(f=>f.geometry.type==='LineString').map(f=>({
    ...f.properties,pts:registerApproach(f.properties.osmId,f.geometry.coordinates.map(toLocal)),approach:grid.paving?.[f.properties.osmId]
  }))
  const marks=geo.features.filter(f=>f.properties.kind==='landmark').map(f=>({
    ...f.properties,point:toLocal(f.geometry.coordinates)
  }))
  const prepared=prepare?.({items,roads,ground,trees,at})
  const forest=prepared?.forest??prepared??trees
  const designed=[]
  function plant(x,z,r,tone=.38,type=2,y=at(x,z)){
    if(!prepared?.clear||prepared.clear(x,z,r*.91))designed.push(x,z,r,tone,type,y)
  }
  architecture(model,items,roads,at,forest,!!prepare,prepared?.clear,plant)
  delete model.prints
  delete model.windPrints
  glazing(model,streets,at)
  skylight(model,sky)
  woodland(forest,at,model,atlas,specimen(randomStream(29711),false),randomStream(15229))
  plantings(clearRoutes(designed,model),at,model,atlas)
  if(interactive&&!prepare)clusterFinishes(model)
  if(interactive)model.reduceDetail=drawingBudget(model)
  return {model,at,marks}
}

// Tight depth precision on a 3 km landscape matters for sub-centimetre
// track markings, steps and letter insets. Keep the lens near for interiors.
export function lensNear(height,distance){
  // The closest street views need half a metre of free space. Pull the
  // near plane forward smoothly as the target recedes, so relief a few
  // centimetres deep survives on the other side of a courtyard.
  const close=Math.min(1.94,.55+distance*.006,distance*.183)
  return Math.max(.097,close,Math.min(32,Math.max(0,height-129)*.065))
}

export function studio(canvas,high=false,delivery=false){
  const renderer=new T.WebGLRenderer({canvas,antialias:delivery,powerPreference:'high-performance',preserveDrawingBuffer:high})
  renderer.setPixelRatio(high?1:Math.min(devicePixelRatio,1.17))
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(42,1,1.2,13800)
  scene.background=new T.Color('#f9ebcb')
  scene.fog=new T.FogExp2('#c9daea',.00048)
  const hemi=new T.HemisphereLight(0xc3dcff,0xe9e0dc,1.97)
  const sun=new T.DirectionalLight(0xfff3e3,3.65)
  sun.position.set(1173,1673,502)
  sun.target.position.set(-60,35,0)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  sun.castShadow=true
  sun.shadow.mapSize.setScalar(Math.min(renderer.capabilities.maxTextureSize,high?8192:innerWidth<750?2048:4096))
  Object.assign(sun.shadow.camera,{near:80,far:3900,top:1400,bottom:-1400,left:-1450,right:1450})
  sun.shadow.normalBias=.32
  sun.shadow.bias=-.000073
  sun.shadow.radius=1.4
  scene.add(hemi,sun,sun.target)
  const daylight={value:null}
  const sky=new T.Mesh(new T.SphereGeometry(10900,48,28),new T.ShaderMaterial({
    uniforms:{daylight},
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;
    uniform sampler2D daylight;
    void main(){
      vec3 d=normalize(dir);
      float v=asin(max(0.,d.y))*.63661977;
      vec2 uv=vec2(atan(d.z,d.x)*.159154943+.5,v);
      // Longitude wraps at the western meridian. Across it implicit
      // gradients span the entire atlas and produce a one-pixel streak.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=floor(dx.x+.5);
      dy.x-=floor(dy.x+.5);
      vec3 c=textureGrad(daylight,uv,dx,dy).rgb;
      gl_FragColor=vec4(mix(vec3(.584,.701,.823),c,smoothstep(-.02,.041,d.y)),1.);
      #include <colorspace_fragment>
    }`
  }))
  // All opaque surfaces write depth. Draw the distant dome last so
  // covered pixels need neither trigonometry nor a sky texture lookup.
  sky.renderOrder=50
  scene.add(sky)
  let water,tubes
  const shade=!delivery&&obscurance(renderer,camera,scene,high)
  const focusSun=localShadows(renderer,sun,camera,high)
  const draw=(still=false,focus=null,scale=1)=>{
    if(!delivery&&(still||high||renderer.shadowMap.needsUpdate))focusSun(focus)
    const group=scene.children.find(o=>o.isGroup)
    if(group?.battens){
      if(!tubes){
        tubes=Array.from(group.battens,([group,lamps])=>tubeGlare(group,lamps))
        scene.add(...tubes)
      }
      for(const set of tubes)set.visible=set.geometry.boundingSphere.distanceToPoint(camera.position)<19
    }
    if(group?.swingDoors)for(const door of group.swingDoors)door.update(camera.position)
    if(group)updateDetail(group,camera,!high&&!still)
    if(group?.reduceDetail)group.reduceDetail(camera,still,renderer.domElement.height*scale)
    hemi.intensity=hemi.userData.base??1.97
    daylight.value=group?.skyTexture
    sky.position.copy(camera.position)
    if(group&&!delivery){
      water??=reflections(renderer,scene,camera,sky,group,high)
      water(still)
    }
    if(shade)shade(still,scale)
    else renderer.render(scene,camera)
  }
  const resize=(w,h)=>{
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
  }
  return {renderer,scene,camera,sun,draw,resize,hemi}
}
