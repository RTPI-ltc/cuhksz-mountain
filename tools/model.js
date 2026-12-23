import * as T from 'three'
import {GLTFExporter} from '../vendor/GLTFExporter.js'

// Keep the same silhouettes and foliage atlas as the web viewer. Bake each
// woodland cell as a single mesh. The middle and far canopy cards already
// include a trunk, so the separate near-camera branch mesh can be omitted.
function bakeWoodland(model) {
  const matrix=new T.Matrix4(),normal=new T.Matrix3(),p=new T.Vector3(),color=new T.Color()
  const materials=new Map()
  for(const m of model.children.filter(m=>m.isInstancedMesh)){
    model.remove(m)
    if(!m.instanceColor&&!m.furnishing)continue
    const src=m.furnishing?m.geometry:m.detail.levels[m.designedTree?1:2]
    const {position,normal:direction,color:tone,uv}=src.attributes,triangles=src.index.array
    const n=position.count*m.count
    const xyz=new Float32Array(3*n),norm=new Float32Array(3*n),rgb=new Uint8Array(4*n)
    const st=new Float32Array(n*2),faces=new (n>65535?Uint32Array:Uint16Array)(triangles.length*m.count)
    for(let j=0;j<m.count;j++){
      m.getMatrixAt(j,matrix)
      if(m.instanceColor)m.getColorAt(j,color)
      else color.setHex(0xffffff)
      normal.getNormalMatrix(matrix)
      const start=j*position.count
      if(uv)st.set(uv.array,start*2)
      for(let i=0;i<position.count;i++){
        const b=start+i
        p.fromBufferAttribute(position,i).applyMatrix4(matrix).toArray(xyz,3*b)
        p.fromBufferAttribute(direction,i).applyNormalMatrix(normal).toArray(norm,3*b)
        rgb[4*b]=byte(tone.getX(i)*color.r)
        rgb[4*b+1]=byte(tone.getY(i)*color.g)
        rgb[4*b+2]=byte(tone.getZ(i)*color.b)
        rgb[4*b+3]=255
      }
      for(let i=0;i<triangles.length;i++)faces[triangles.length*j+i]=start+triangles[i]
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(xyz,3))
    g.setAttribute('normal',new T.BufferAttribute(norm,3))
    if(uv)g.setAttribute('uv',new T.BufferAttribute(st,2))
    g.setAttribute('color',new T.BufferAttribute(rgb,4,true))
    g.setIndex(new T.BufferAttribute(faces,1))
    const map=m.material.map
    if(!materials.has(map))materials.set(map,new T.MeshStandardMaterial({
      name:'Woodland',map,alphaTest:.39,side:T.DoubleSide,vertexColors:true,roughness:1
    }))
    const mesh=new T.Mesh(g,m.furnishing?m.material:materials.get(map))
    mesh.name=m.name
    model.add(mesh)
  }
}

const byte=x=>Math.max(0,Math.min(255,Math.round(255*x)))

// The normal download retains instancing. A separate baked option allows
// import into programs without EXT_mesh_gpu_instancing. The trees planted
// on the campus itself retain full, three-dimensional branches on export.
function exportInstances(model){
  const leaf=new Map()
  for(const m of [...model.children]){
    if(!m.isInstancedMesh||m.furnishing)continue
    if(!m.designedTree&&!m.instanceColor){model.remove(m);continue}
    const geometry=m.detail.levels[m.designedTree?0:2]
    if(!geometry)throw new Error('Missing tree geometry '+m.name)
    m.visible=true
    geometry.deleteAttribute('shoot')
    m.geometry=geometry
    if(!m.instanceColor)continue
    // Readers which ignore custom colours should still see green leaves.
    // Store an average tint on the material and relative colours per tree.
    if(!leaf.has(m.material)){
      const base=m.material.clone()
      base.name='Woodland'
      base.color.setHex(0x74925b)
      leaf.set(m.material,base)
    }
    m.material=leaf.get(m.material)
    const v=m.instanceColor.array,c=m.material.color
    for(let i=0;i<v.length;i+=3){
      v[i]/=c.r;v[i+1]/=c.g;v[i+2]/=c.b
    }
  }
}

export async function exportGlb(model,bake=false) {
  model.userData={attribution:'© OpenStreetMap contributors (ODbL), '+(await (await fetch('./data/terrain.json')).json()).attribution,
    origin:[114.203,22.6915],units:'metres; X east, Y up, Z south',
    note:'Unofficial illustrative approximation, with estimated heights. https://github.com/RTPI-ltc/cuhksz-mountain'}
  if(bake)bakeWoodland(model)
  else exportInstances(model)
  const materials=new Map()
  model.traverse(obj=>{
    if(!obj.material)return
    const mat=obj.material
    if(mat.map&&!mat.alphaTest)mat.map.userData.mimeType='image/jpeg'
    if(!materials.has(mat))materials.set(mat,new T.MeshStandardMaterial({name:mat.name,color:mat.color,alphaTest:mat.alphaTest,vertexColors:mat.vertexColors,map:mat.map,side:mat.side,
        transparent:mat.transparent,opacity:mat.opacity,depthWrite:mat.depthWrite,emissive:mat.emissive??0,roughness:mat.isMeshPhongMaterial?.32:.9}))
    obj.material=materials.get(mat)
    obj.geometry.deleteAttribute('streetPoint')
    obj.geometry.deleteAttribute('section')
    const color=obj.geometry.attributes.color
    if(color&&color.array instanceof Float32Array){
      const data=new Uint8Array(color.count*4)
      for(let i=0;i<color.count;i++){
        data[4*i]=byte(color.getX(i))
        data[4*i+1]=byte(color.getY(i))
        data[4*i+2]=byte(color.getZ(i))
        data[4*i+3]=255
      }
      obj.geometry.setAttribute('color',new T.BufferAttribute(data,4,true))
    }
  })
  const buffer=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:false})
  window.blob=new Blob([buffer])
  return buffer.byteLength
}
