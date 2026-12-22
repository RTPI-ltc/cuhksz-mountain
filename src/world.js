import * as T from 'three'
import { architecture } from './architecture.js'

export function randomStream(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}
export function toLocal([lon, lat]) {
  return [(lon - 114.203) * 102751.429, (22.6915 - lat) * 110739.769]
}
const sample = (t, from, to) => {
  const i = t < from[1] ? 0 : t < from[2] ? 1 : 2
  return T.MathUtils.mapLinear(t, from[i], from[i+1], to[i], to[i+1])
}
async function load(name) {
  const res = await fetch('./data/'+name)
  if (!res.ok) throw new Error(name+' '+res.status)
  return name.endsWith('bin') ? new Float32Array(await res.arrayBuffer()) : res.json()
}
function terrain(grid,heights,texture) {
  const {knots,x,z,size:n} = grid
  const plane = new T.PlaneGeometry(1,1,n,n)
  const pos = plane.attributes.position
  for (let j=0;j<=n;j++) for(let i=0;i<=n;i++){
    const k = j*(n+1)+i
    pos.setXYZ(k,sample(i/n,knots,x),heights[k],sample(j/n,knots,z))
  }
  plane.computeVertexNormals()
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  const ground = new T.Mesh(plane, new T.MeshLambertMaterial({map:texture}))
  ground.receiveShadow=true
  ground.name='Shenxian Ridge · terrain'
  function at(e,s) {
    const u = T.MathUtils.clamp(sample(e,x,knots)*n,0,n-.0001)
    const v = T.MathUtils.clamp(sample(s,z,knots)*n,0,n-.0001)
    const i = Math.floor(u), j = Math.floor(v), k = j*(n+1)+i
    return T.MathUtils.lerp(T.MathUtils.lerp(heights[k],heights[k+1],u-i),
               T.MathUtils.lerp(heights[k+n+1],heights[k+n+2],u-i),v-j)
  }
  return {ground,at}
}

function woodland(data,at,model,interactive) {
  const rng=randomStream(15229), dummy=new T.Object3D()
  const palettes=['#49774c','#4c8554','#51885a','#397557','#3d7749','#68984c','#75a446',
    '#52864e','#2c7051','#7fa54d','#457c4a','#538745','#6e9241','#548a4d']
  const bark=new T.CylinderGeometry(.24,.45,1,6,1,true)
  const leafMat=new T.MeshLambertMaterial({vertexColors:true})
  leafMat.onBeforeCompile = shader=>{
    shader.vertexShader='varying vec3 crown;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n crown = position;')
    shader.fragmentShader=`varying vec3 crown;
      float hash(vec3 p){
        p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
      }
      float valueNoise(vec3 p){
        vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i), hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
              mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+1.),f.x),f.y),f.z);
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float n=valueNoise(crown*6.)*.46+valueNoise(crown*14.)*.32+valueNoise(crown*34.)*.22;
      diffuseColor.rgb *= .17+n*1.62;
      
    `)
  }
  const trunkMat=new T.MeshLambertMaterial({color:0x685643})
  // Different crown silhouettes, normals and light from canopy to understory.
  const shapes = [0,1,2,3].map(k=>{
    const g = new T.IcosahedronGeometry(1,k===3?2:0)
    const pos=g.attributes.position, color=[]
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i)
      const r=1+.215*Math.sin(4*y+3*z-k)*Math.cos(5*x-y+k)
      pos.setXYZ(i,x*r,y*r,z*r)
      const f=.62+y*.46+.06*Math.sin(x*42+y*81+z*3)
      color.push(f*(.94+y*.13),f,f*(1-y*.22))
    }
    g.setAttribute('color',new T.Float32BufferAttribute(color,3))
    g.computeVertexNormals()
    for(let i=0;i<pos.count;i++){const normal=new T.Vector3().fromBufferAttribute(pos,i).normalize();g.attributes.normal.setXYZ(i,normal.x,normal.y,normal.z)}
    return g
  })
  // A shared index limits vertex processing on large forest draws.
  function indexed(g){
    const map=new Map(),indices=[],points=[],normals=[],shade=[]
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const v=new T.Vector3().fromBufferAttribute(p,i),key=v.toArray().join(',')
      if(!map.has(key)){
        map.set(key,points.length/3)
        points.push(...v.toArray())
        normals.push(...v.clone().normalize().toArray())
        if(g.attributes.color)shade.push(...new T.Vector3().fromBufferAttribute(g.attributes.color,i).toArray())
        else shade.push(.6+v.y*.41,.65+v.y*.37,.68+v.y*.27)
      }
      indices.push(map.get(key))
    }
    const newGeo=new T.BufferGeometry()
    newGeo.setIndex(indices)
    newGeo.setAttribute('position',new T.Float32BufferAttribute(points,3))
    newGeo.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
    newGeo.setAttribute('color',new T.Float32BufferAttribute(shade,3))
    return newGeo
  }
  const near=shapes.map(indexed),medium=indexed(shapes[1])
  const far=indexed(new T.OctahedronGeometry(1.15,0))
  const chunks=new Map()
  for (let i=0;i<data.length;i+=5) {
    const x=data[i],z=data[i+1],r=data[i+2],q=data[i+3],park=data[i+4]
    const key = [Math.floor(x/580),Math.floor(z/580)].join('_')
    if (!chunks.has(key)) chunks.set(key,[[],[],[],[],[]])
    const group=chunks.get(key)
    const h=at(x,z)
    const type = park||((Math.abs(x)<1250 && Math.abs(z)<790)&&q>.58) ? 3 : Math.floor(rng()*3)
    const sy = r*(park?.99+rng()*.65:.8+rng()*.45)
    const center=park?h+sy*.73+2.7:h+sy*.58
    dummy.position.set(x,center,z)
    dummy.rotation.set((rng()-.5)*.35,rng()*6.28,(rng()-.5)*.4)
    dummy.scale.set(r,sy,r*(.78+rng()*.38))
    dummy.updateMatrix()
    const sector=Math.sin(x*.024+z*.041)+Math.sin(z*.067-x*.023)
    const c=new T.Color(palettes[Math.floor(q*palettes.length)%palettes.length])
    c.multiplyScalar((park?1.27:1.05)+.15*sector)
    if(park && q<.052) c.set(q<.02?0xe99897:0xcb785d)
    group[type].push([dummy.matrix.clone(),c])
    if (park) {
      dummy.rotation.set(0,0,0)
      dummy.position.set(x,(center+h-1)*.5,z)
      dummy.scale.set(.7,center-h+1,.7)
      dummy.updateMatrix()
      group[4].push([dummy.matrix.clone(),null])
    }
  }
  for(const [id,groups] of chunks) groups.forEach((trees,k)=>{
    if(!trees.length)return
    const inst=new T.InstancedMesh(k===4?bark:shapes[k],k===4?trunkMat:leafMat,trees.length)
    inst.name=(k===4?'Trunks ':'Canopy ')+id+' '+k
    trees.forEach(([matrix,c],i)=>{inst.setMatrixAt(i,matrix);if(c)inst.setColorAt(i,c)})
    inst.castShadow=inst.receiveShadow=true
    inst.computeBoundingSphere()
    model.add(inst)
    if(interactive && k!==4){
      inst.geometry=near[k]
      inst.lod=[near[k],medium,far]
    }
  })
}

export async function makeModel(interactive=false,prepare=null) {
  const [grid,heights,trees,geo,texture] = await Promise.all([load('grid.json'),load('surface.bin'),
    load('trees.bin'),load('campus.geojson'),new T.TextureLoader().loadAsync('./data/ground.jpg')])
  const model=new T.Group()
  model.name='CUHK-Shenzhen | Shenxian Ridge'
  const {ground,at}=terrain(grid,heights,texture)
  model.add(ground)
  const items=geo.features.filter(f=>f.geometry.type==='Polygon').map(f=>({
    ...f.properties,pts:f.geometry.coordinates[0].slice(0,-1).map(toLocal)
  }))
  const roads=geo.features.filter(f=>f.geometry.type==='LineString').map(f=>({
    ...f.properties,pts:f.geometry.coordinates.map(toLocal)
  }))
  const marks=geo.features.filter(f=>f.properties.kind==='landmark').map(f=>({
    ...f.properties,point:toLocal(f.geometry.coordinates)
  }))
  const forest=prepare?.({items,roads,ground,trees,at})??trees
  architecture(model,items,roads,at,randomStream(2977),forest,!!prepare)
  woodland(forest,at,model,interactive)
  return {model,at,marks}
}

export function studio(canvas,high=false){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:high})
  renderer.setPixelRatio(high?1:Math.min(devicePixelRatio,1.17))
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(42,1,1.2,13800)
  scene.background=new T.Color('#f9ebcb')
  scene.fog=new T.FogExp2('#d3e5e8',.00048)
  const hemi=new T.HemisphereLight(0xaecfff,0xf7d0b8,1.30)
  const sun=new T.DirectionalLight(0xffedcb,4.25)
  sun.position.set(1310,1050,-220)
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
  const sky=new T.Mesh(new T.SphereGeometry(10900,48,28),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;
    float hash(vec2 a){return fract(sin(dot(a,vec2(19.89,78.23)))*31459.0);}
    float noise(vec2 p){
      vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 d=normalize(dir);
      float h=max(0.,d.y);
      vec3 c=mix(vec3(.83,.9,.92),vec3(.31,.65,.89),smoothstep(-.04,.31,h));
      vec2 p=1.5*d.xz/(h+.055);
      float n=.5*noise(p)+.24*noise(p*2.4)+.16*noise(p*4.7)+.1*noise(p*9.);
      c=mix(c,vec3(1.,.97,.92),.82*smoothstep(.49,.75,n)*smoothstep(.012,.12,h));
      float light=max(0.,dot(normalize(vec3(-.9,.32,.6)),d));
      c+=vec3(.23,.155,.07)*pow(light,12.);
      gl_FragColor=vec4(c,1.);
    }`
  }))
  sky.renderOrder=-50
  scene.add(sky)
  const draw=()=>{
    if(!high){
      const group=scene.children.find(o=>o.isGroup)
      if(group)for(const obj of group.children){
        if(!obj.lod)continue
        const dist=camera.position.distanceTo(obj.boundingSphere.center)
        obj.geometry=obj.lod[dist<550?0:dist<1300?1:2]
      }
    }
    hemi.intensity=(hemi.userData.base??1.3)+1.05*T.MathUtils.clamp(1-(Math.hypot(camera.position.x+490,camera.position.z+181)+Math.abs(camera.position.y-86))/90,0,1)
    sky.position.copy(camera.position)
    renderer.render(scene,camera)
  }
  const resize=(w,h)=>{
    renderer.setSize(w,h,false)
    camera.aspect=w/h
    camera.updateProjectionMatrix()
  }
  return {renderer,scene,camera,sun,draw,resize,hemi}
}
