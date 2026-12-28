// Draw a prefix of each triangle list during motion. This is a render-only
// optimisation. Collision, exported geometry, stationary frames, the film
// and the survey tools continue to use all of the original triangles.
import * as T from 'three'
import {combineWoodland} from './woodland.js'

// Approximate projected area, with an extra allowance for long thin strips.
// Short edges on architectural details should recede before handrails and
// continuous bands of white trim. Georeferenced paving is never simplified.
const cuts=[0,.001,.002,.004,.008,.016,.032,.064,.128,.256,.512,1.024,2.048,4.096,8.192]
function batches(g){
  const original=g.index
  const index=original.array,p=g.attributes.position.array
  const n=index.length,m=cuts.length
  const tier=new Uint8Array(n/3),totals=new Uint32Array(m)
  for(let i=0,t=0;i<n;i+=3,t++){
    const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2]
    const U=p[c]-p[a],V=p[c+1]-p[a+1],W=p[c+2]-p[a+2]
    const x=v*W-w*V,y=w*U-u*W,z=u*V-v*U
    const span=Math.max(u*u+v*v+w*w,U*U+V*V+W*W,(u-U)**2+(v-V)**2+(w-W)**2)
    const area=Math.max(.5*Math.sqrt(x*x+y*y+z*z),span*.0167)
    let j=0
    while(j+1<m&&area>=cuts[j+1])j++
    tier[t]=j
    totals[j]+=3
  }
  if(totals[m-1]>.947*n)return null
  const sorted=new index.constructor(n)
  const at=new Uint32Array(m)
  for(let j=m-2;j>=0;j--)at[j]=at[j+1]+totals[j+1]
  for(let i=0,t=0;i<n;i+=3,t++){
    const j=tier[t],to=at[j]
    sorted[to]=index[i];sorted[to+1]=index[i+1];sorted[to+2]=index[i+2]
    at[j]+=3
  }
  const compact=new T.BufferAttribute(sorted,1)
  g.computeBoundingBox()
  return {original,compact,ends:at,g,box:g.boundingBox.clone()}
}
export function drawingBudget(model){
  const list=[],identity=new T.Matrix4()
  for(const mesh of model.children){
    if(!mesh.isMesh||mesh.isInstancedMesh||mesh.renderOnly||!mesh.geometry.index||mesh.geometry.index.count<114||
      mesh.name.endsWith(' · ground')||mesh.material.transparent||
      mesh.name==='Shenxian Ridge · terrain'||!mesh.matrixWorld.equals(identity))continue
    const row=batches(mesh.geometry)
    if(row)list.push(row)
  }
  return (camera,still,height)=>{
    const scale=2*Math.tan(camera.fov*Math.PI/360)/Math.max(540,height)
    for(const row of list){
      const {g,box,compact,original,ends}=row
      const distance=box.distanceToPoint(camera.position)
      if(still||distance<66){
        if(g.index!==original){g.setIndex(original);g.setDrawRange(0,Infinity)}
        continue
      }
      const maxArea=.512*(distance*scale)**2
      let k=0
      while(k+1<cuts.length&&cuts[k+1]<=maxArea)k++
      if(g.index!==compact)g.setIndex(compact)
      g.setDrawRange(0,ends[k])
    }
  }
}

// Retain the surveyed height field, triangulation and continuous normals.
// Sharing the same attribute buffers lets the GPU reject offscreen quadrants
// without seams along the edge of a street or an extra copy of the terrain.
function splitTerrain(model,ground){
  const {geometry:g,material,name}=ground
  const nx=g.parameters.widthSegments,nz=g.parameters.heightSegments
  const indices=g.index.array,pos=g.attributes.position
  const v=new T.Vector3()
  for(let j=0;j<nz;j+=64)for(let i=0;i<nx;i+=64){
    const w=Math.min(64,nx-i),h=Math.min(64,nz-j)
    const index=new indices.constructor(w*h*6)
    const box=new T.Box3()
    for(let y=0;y<=h;y++){
      const a=((j+y)*nx+i)*6
      if(y<h)index.set(indices.subarray(a,a+6*w),y*w*6)
      for(let x=0;x<=w;x++)box.expandByPoint(v.fromBufferAttribute(pos,(j+y)*(nx+1)+i+x))
    }
    const panel=new T.BufferGeometry()
    for(const [key,attr] of Object.entries(g.attributes))panel.setAttribute(key,attr)
    panel.setIndex(new T.BufferAttribute(index,1))
    panel.boundingBox=box
    panel.boundingSphere=box.getBoundingSphere(new T.Sphere())
    const mesh=new T.Mesh(panel,material)
    mesh.receiveShadow=ground.receiveShadow
    mesh.name=name
    model.add(mesh)
  }
  model.remove(ground)
}

// Authoring groups are deliberately small so a doorway or a path can be
// audited on its own. In the interactive map, nearby like finishes can share
// a WebGL submission. Keep large walls separate for frustum culling.
export function clusterFinishes(model){
  combineWoodland(model)
  const ground=model.children.find(m=>m.geometry?.type==='PlaneGeometry'&&m.name==='Shenxian Ridge · terrain')
  if(ground)splitTerrain(model,ground)
  const buckets=new Map(),identity=new T.Matrix4()
  for(const m of model.children){
    // Door leaves and moving cabs have individual transforms at runtime.
    if(!m.isMesh||m.isInstancedMesh||m.renderOnly||m.periodGeometry||m.edition||m.material.transparent||
      !m.material.isMeshLambertMaterial||!m.matrixWorld.equals(identity)||!m.geometry.index||
      m.geometry.index.count>(m.material.map?6474:13128)||m.material.name==='studioMirror')continue
    const g=m.geometry
    g.computeBoundingSphere()
    const {x,z}=g.boundingSphere.center
    const l=m.material.map?(g.index.count<300?967:431):(g.index.count<1119?248:125)
    const zone=Math.floor((x+178)/l)+' '+Math.floor((z+148)/l)
    const key=m.material.id+' '+m.castShadow+' '+zone+' '+m.name.endsWith(' · ground')+' '+Object.keys(g.attributes).join(',')
    if(!buckets.has(key))buckets.set(key,[])
    buckets.get(key).push(m)
  }
  for(const batch of buckets.values()){
    if(batch.length<2)continue
    const mesh=batch[0],attributes=mesh.geometry.attributes
    const g=new T.BufferGeometry()
    const vertices=batch.reduce((n,m)=>n+m.geometry.attributes.position.count,0)
    const length=batch.reduce((n,m)=>n+m.geometry.index.count,0)
    const indices=vertices>=65535?new Uint32Array(length):new Uint16Array(length)
    for(const [name,a] of Object.entries(attributes)){
      const buf=new a.array.constructor(a.itemSize*vertices)
      let offset=0
      for(const m of batch){
        const p=m.geometry.attributes[name].array
        buf.set(p,offset)
        offset+=p.length
      }
      g.setAttribute(name,new T.BufferAttribute(buf,a.itemSize,a.normalized))
    }
    let v=0,i=0
    for(const m of batch){
      const a=m.geometry.index.array
      for(let j=0;j<a.length;j++)indices[i++]=a[j]+v
      v+=m.geometry.attributes.position.count
      if(m!==mesh)model.remove(m)
    }
    g.setIndex(new T.BufferAttribute(indices,1))
    mesh.geometry=g
  }
}
