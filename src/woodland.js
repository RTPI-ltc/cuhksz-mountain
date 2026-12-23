import * as T from 'three'

// At a distance, the same coloured canopy uses a few crossing planes and a
// sloped crown cap. Normals describe the overall mass, not the flat cards.
export function canopy(n=2,r=1.13,h=2.67){
  const vertices=[],colors=[],normals=[],uv=[],indices=[],shoots=[]
  const add=(x,y,z,u,v,c,cap=false)=>{
    vertices.push(x,y,z);uv.push(u,v)
    const normal=new T.Vector3((cap?1.23:.86)*x,.633+(y-h*.41)*.441,(cap?1.23:.86)*z).normalize()
    normals.push(...normal.toArray())
    colors.push(c,c,c*.95)
    return vertices.length/3-1
  }
  for(let i=0;i<n;i++){
    const theta=i*Math.PI/n,x=r*Math.cos(theta),z=r*Math.sin(theta),f=i%2/2
    const j=add(-x,-.138,-z,f,0,.47)
    add(x,-.138,z,f+.5,0,.51)
    const Y=h*(i===0?.931:.887+.025*i)
    add(x+.043*r,Y-.032*h,z-.044*r,f+.5,.5,1.202)
    add(-x+.043*r,Y+.021*h,-z-.044*r,f,.5,1.174)
    indices.push(j,j+1,j+2,j,j+2,j+3)
  }
  while(shoots.length<4*vertices.length/3)shoots.push(0)
  // The outer contour follows the alpha of separate shoots even from
  // above. A faceted cap would make straight, repeated ridges in a forest.
  // Three inclined crowns add just six triangles in the distant tier.
  const count=n===3?6:n===0?1:3
  for(let i=0;i<count;i++){
    const a=i*2.4+.924,C=Math.cos(a),S=Math.sin(a)
    const g=vertices.length/3
    const high=i===0,large=i<4
    const X=r*(high?.103:large?.553:.653),Y=h*[.783,.716,.653,.735,.531,.51][i]
    const tilt=[.468,.736,.487,.821,1.083,.861][i]
    const w=r*(high?.641:large?.611:.526),d=r*(high?.727:large?.646:.587)
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const R=X-d*v*Math.cos(tilt)
      const x=C*R-S*w*u,z=S*R+C*w*u,y=Y+d*v*Math.sin(tilt)
      const brightness=high?1.365+.196*v:1.211+.32*v+.12*Math.cos(i*4.344)
      add(x,y,z,(large?.75:.25)+.249*u,.75+.249*v,brightness,true)
      if(n===0)shoots.push(0,h*.617,0,r*1.091)
      else shoots.push(C*X,Y,S*X,w)
    }
    indices.push(g,g+2,g+1,g,g+3,g+2)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('shoot',new T.Float32BufferAttribute(shoots,4))
  geo.setIndex(indices)
  return geo
}

export function canopyMaterial(map){
  const m=new T.MeshLambertMaterial({map,side:T.DoubleSide,vertexColors:true,alphaTest:.39})
  m.name='Native broadleaf canopy'
  // Back faces represent the same leaves. Keep their interpolated crown
  // normals pointing up to avoid a bright/dark seam on opposite view angles.
  m.defaultAttributeValues={shoot:[0,0,0,0]}
  m.onBeforeCompile=shader=>{
    // Preserve the crown's three-dimensional branch centres. Each distant
    // spray turns toward the eye, avoiding razor-thin edges on a hillside.
    // Fine branches and the base silhouette keep their full geometry.
    shader.vertexShader='attribute vec4 shoot;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        if(shoot.y>.001){
          mat3 axes=mat3(modelViewMatrix*instanceMatrix);
          vec2 flip=sign(fract(uv*2.)-.5);
          vec3 side=vec3(flip.x,.792*flip.y,0.)*shoot.w;
          vec3 component=vec3(length(axes[0]),length(axes[1]),length(axes[2]));
          transformed=shoot.xyz+(transpose(axes)*side)/max(component,vec3(.001));
        }
      #endif`)
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',
      '#undef DOUBLE_SIDED\n#include <normal_fragment_begin>\n#define DOUBLE_SIDED')
  }
  m.customProgramCacheKey=()=> 'woodland-v2'
  return m
}

export function division(batch,levels,close,far){
  const sphere=batch.boundingSphere
  // Use the distance to the tree clump, not to the world origin. All three
  // representations share transforms and the same conservative bounds.
  sphere.radius+=10
  // A sphere overestimates the near range along the long sides of a
  // precinct. Verify close candidates against the actual treeline. This
  // keeps a distant wooded hillside from drawing thousands of fine stems
  // when the viewer is in an adjacent, open courtyard.
  batch.computeBoundingBox()
  batch.detail={levels,near:(close+sphere.radius)**2,far:(far+sphere.radius)**2,
    bounds:batch.boundingBox,close:close+4}
}

export function woodland(data,at,model,atlas,prototype,rng){
  const dummy=new T.Object3D()
  const leaf=canopyMaterial(atlas)
  const bark=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const palette=[0x4a7152,0x587b46,0x608253,0x486f46,0x547b56,0x698448,
    0x789152,0x5a8155,0x3f6746,0x818c4c,0x547b4a,0x627b41,0x73894e,0x557449].map(c=>new T.Color(c))
  const mid=canopy(3),far=canopy(2),distant=canopy(0),chunks=new Map()
  distant.boundingSphere=new T.Sphere(new T.Vector3(0,1.341,0),2.155)
  const box=([x,z])=>Math.abs(x+145)<1300&&Math.abs(z+26)<928
  for(let i=0;i<data.length;i+=5){
    const x=data[i],z=data[i+1],r=data[i+2],q=data[i+3],park=!!data[i+4]
    const scale=box([x,z])?178:640
    const key=scale+' '+Math.floor(x/scale)+' '+Math.floor(z/scale)
    if(!chunks.has(key))chunks.set(key,[])
    const h=at(x,z)
    const wide=r*(park?.886:.968+rng()*.147)
    const sy=r*(park?.9+rng()*.21:.734+rng()*.232)
    dummy.position.set(x,h-.09,z)
    dummy.rotation.set(.09*(rng()-.5),rng()*6.28,.081*(rng()-.5))
    dummy.scale.set(wide,sy,r*((park?.86:.913)+rng()*.17))
    dummy.updateMatrix()
    const sector=Math.sin(x*.024+z*.041)+Math.sin(z*.067-x*.023)
    const color=palette[Math.floor(q*palette.length)%palette.length].clone()
    color.multiplyScalar((park?1.09:.97)+.102*sector)
    if(park&&q<.035)color.set(q<.018?0xf2a8a9:0xc4805e)
    chunks.get(key).push([dummy.matrix.clone(),color])
  }
  for(const [key,trees] of chunks){
    const natural=new T.InstancedMesh(far,leaf,trees.length)
    natural.name='Canopy '+key
    trees.forEach(([matrix,c],j)=>{natural.setMatrixAt(j,matrix);natural.setColorAt(j,c)})
    natural.castShadow=natural.receiveShadow=true
    natural.computeBoundingSphere()
    const local=key.startsWith('178 ')
    // Only allow the expensive 3D twigs close to the viewer. Distant ridges
    // keep colour variation and canopy shape even in the minimal tier.
    division(natural,[local?prototype[1]:mid,mid,far],68,345)
    natural.detail.horizon=(771+natural.boundingSphere.radius)**2
    natural.detail.simplest=distant
    model.add(natural)
    if(local){
      const trunk=new T.InstancedMesh(prototype[0],bark,trees.length)
      trunk.name='Trunks '+key
      trunk.instanceMatrix=natural.instanceMatrix
      trunk.boundingSphere=natural.boundingSphere.clone()
      trunk.castShadow=trunk.receiveShadow=true
      // Bark has no crown texture or instance tint. Beyond the close tier
      // never substitute the horizon canopy on this second, opaque mesh.
      const {near,far,bounds,close}=natural.detail
      trunk.detail={near,far,bounds,close,levels:[prototype[0],null,null]}
      natural.timber=trunk
      model.add(trunk)
    }
  }
}

// A 178 m cell bordering an indoor camera used to switch all its trees
// to individual twigs. Partition only nearby cells by actual tree distance.
// Keep immutable instance data on the source meshes for ground collision.
// The renderer reuses the two lists until a tree crosses a distance band.
function splitGrove(model,source){
  const pair=source.timber,cap=source.count
  const data=source.instanceMatrix.array,shades=source.instanceColor.array
  function stream(mesh,geo,tint){
    const batch=new T.InstancedMesh(geo,mesh.material,cap)
    batch.name='View · '+mesh.name
    batch.visible=false
    batch.castShadow=batch.receiveShadow=true
    batch.boundingSphere=source.boundingSphere.clone()
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
    if(tint)batch.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3),3).setUsage(T.DynamicDrawUsage)
    batch.renderOnly=true
    model.add(batch)
    return batch
  }
  const leaves=stream(source,source.detail.levels[0],true)
  const bark=stream(pair,pair.detail.levels[0],false)
  const other=stream(source,source.detail.levels[1],true)
  bark.instanceMatrix=leaves.instanceMatrix
  const last=new T.Vector3(Infinity,0,0),near=new Uint8Array(cap)
  const upload=batch=>{
    for(const a of [batch.instanceMatrix,batch.instanceColor]){
      a.clearUpdateRanges()
      if(batch.count)a.addUpdateRange(0,batch.count*a.itemSize)
      a.needsUpdate=true
    }
  }
  function place(pos){
    if(pos.distanceToSquared(last)<1.21)return
    last.copy(pos)
    let dirty=false
    for(let j=0;j<cap;j++){
      const i=j*16
      const d2=(data[i+12]-pos.x)**2+(data[i+13]+5-pos.y)**2+(data[i+14]-pos.z)**2
      const value=+(d2<(near[j]?96*96:88*88))
      if(value!==near[j]){dirty=true;near[j]=value}
    }
    if(!dirty&&bark.count+other.count===cap)return
    other.count=leaves.count=0
    for(let j=0;j<cap;j++){
      const to=near[j]?leaves:other,n=to.count++,a=to.instanceMatrix.array,c=to.instanceColor.array
      for(let k=0;k<16;k++)a[16*n+k]=data[16*j+k]
      for(let k=0;k<3;k++)c[3*n+k]=shades[3*j+k]
    }
    bark.count=leaves.count
    upload(leaves);upload(other)
  }
  return (pos,active)=>{
    if(active)place(pos)
    leaves.visible=bark.visible=active&&leaves.count>0
    other.visible=active&&other.count>0
    if(active)source.visible=pair.visible=false
  }
}

// At a distance, several adjacent cells often have the exact same crown
// template. Draw the strip once, only while all its cells are in that tier.
// The source matrices stay available to pedestrian collision and export.
export function combineWoodland(group){
  group.individualTrees=group.children.filter(item=>item.timber)
  const patches=new Map()
  for(const cell of group.children){
    if(!cell.detail?.simplest)continue
    const c=cell.boundingSphere.center
    const block=cell.timber?656:1536
    const key=block+' '+Math.floor((c.x+41)/block)+' '+Math.floor((c.z+29)/block)
    if(!patches.has(key))patches.set(key,[])
    patches.get(key).push(cell)
  }
  group.strips=[]
  for(const cells of patches.values()){
    if(cells.length<2)continue
    const m=cells[0],n=cells.reduce((total,c)=>total+c.count,0)
    const batch=new T.InstancedMesh(m.detail.levels[2],m.material,n)
    batch.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3)
    let k=0
    const bounds=new T.Box3()
    for(const cell of cells){
      batch.instanceMatrix.array.set(cell.instanceMatrix.array,k*16)
      batch.instanceColor.array.set(cell.instanceColor.array,k*3)
      bounds.union(cell.detail.bounds)
      k+=cell.count
    }
    batch.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
    batch.boundingSphere.radius+=15
    batch.name='Distant forest'
    batch.visible=false
    batch.renderOnly=batch.castShadow=batch.receiveShadow=true
    group.add(batch)
    group.strips.push({cells,batch})
  }
}

export function updateDetail(group,camera,moving=false){
  for(const item of group.children){
    if(!item.detail)continue
    const d2=camera.position.distanceToSquared(item.boundingSphere.center)
    const {levels,near,far,horizon,simplest,bounds,close}=item.detail
    const fine=d2<near&&(!bounds||bounds.distanceToPoint(camera.position)<close)
    const geo=moving&&horizon&&d2>horizon?simplest:levels[fine?0:d2<far?1:2]
    item.visible=!!geo
    if(geo)item.geometry=geo
  }
  if(group.individualTrees){
    for(const {cells,batch} of group.strips){
      const a=cells[0],g=a.geometry
      const combine=moving&&(g===a.detail.simplest||g===a.detail.levels[2])&&cells.every(c=>c.geometry===g)
      if(combine){
        for(const c of cells)c.visible=false
        batch.geometry=g
      }
      batch.visible=combine
    }
    for(const source of group.individualTrees){
      const active=moving&&source.geometry===source.detail.levels[0]
      if(active&&!source.partition)source.partition=splitGrove(group,source)
      source.partition?.(camera.position,active)
    }
  }
}
