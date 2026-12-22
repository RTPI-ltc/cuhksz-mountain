import * as T from 'three'
import {GLTFExporter} from '../vendor/GLTFExporter.js'

// Bake all instance transforms into plain glTF 2.0 meshes, including canopy colours.
// The web viewer uses richer crowns and a noise shader. The portable file uses
// a 12-vertex crown to avoid tens of thousands of objects in modelling packages.
function bakeWoodland(model) {
  const pieces=model.children.filter(m=>m.isInstancedMesh)
  const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0})
  const unit=new T.IcosahedronGeometry(1,0),coords=[],indices=[],seen=new Map()
  const pos=unit.attributes.position
  for(let j=0;j<pos.count;j++){
    const v=new T.Vector3().fromBufferAttribute(pos,j)
    const key=v.toArray().join(',')
    if(!seen.has(key)){seen.set(key,coords.length);coords.push(v)}
    indices.push(seen.get(key))
  }
  const matrix=new T.Matrix4(),normal=new T.Matrix3(),p=new T.Vector3(),dir=new T.Vector3(),color=new T.Color()
  for(const m of pieces){
    const leaves=!!m.instanceColor
    const vertices=leaves?coords:Array.from({length:m.geometry.attributes.position.count},(_,i)=>new T.Vector3().fromBufferAttribute(m.geometry.attributes.position,i))
    const triangles=leaves?indices:m.geometry.index.array
    const n=vertices.length*m.count
    const xyz=new Float32Array(3*n),norm=new Float32Array(3*n),rgb=new Uint8Array(4*n)
    const faces=new (n>65535?Uint32Array:Uint16Array)(triangles.length*m.count)
    for(let j=0;j<m.count;j++){
      m.getMatrixAt(j,matrix)
      normal.getNormalMatrix(matrix)
      if(leaves)m.getColorAt(j,color)
      else color.copy(m.material.color)
      const start=j*vertices.length
      for(let i=0;i<vertices.length;i++){
        const v=vertices[i]
        p.copy(v).applyMatrix4(matrix).toArray(xyz,3*(start+i))
        if(leaves)dir.copy(v)
        else dir.fromBufferAttribute(m.geometry.attributes.normal,i)
        dir.applyNormalMatrix(normal).toArray(norm,3*(start+i))
        const lum=leaves?.75+.42*v.y:1
        for(let c=0;c<3;c++)rgb[4*(start+i)+c]=Math.min(255,Math.round(255*lum*color['rgb'[c]]))
        rgb[4*(start+i)+3]=255
      }
      for(let i=0;i<triangles.length;i++)faces[triangles.length*j+i]=start+triangles[i]
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(xyz,3))
    g.setAttribute('normal',new T.BufferAttribute(norm,3))
    g.setAttribute('color',new T.BufferAttribute(rgb,4,true))
    g.setIndex(new T.BufferAttribute(faces,1))
    const mesh=new T.Mesh(g,skin)
    mesh.name=m.name
    model.remove(m);model.add(mesh)
  }
}
export async function exportGlb(model) {
  model.userData={attribution:'© OpenStreetMap contributors (ODbL), '+(await (await fetch('./data/terrain.json')).json()).attribution,
    origin:[114.203,22.6915],units:'metres; X east, Y up, Z south',
    note:'Unofficial illustrative approximation, with estimated heights. https://github.com/RTPI-ltc/cuhksz-mountain'}
  const materials=new Map()
  model.traverse(obj=>{
    if(!obj.material||obj.isInstancedMesh)return
    const mat=obj.material
    if(mat.map&&!mat.alphaTest)mat.map.userData.mimeType='image/jpeg'
    if(!materials.has(mat))materials.set(mat,new T.MeshStandardMaterial({color:mat.color,alphaTest:mat.alphaTest,vertexColors:mat.vertexColors,map:mat.map,side:mat.side,roughness:mat.isMeshPhongMaterial?.32:.9}))
    obj.material=materials.get(mat)
    const color=obj.geometry.attributes.color
    if(color){
      const data=new Uint8Array(color.count*4)
      for(let i=0;i<color.count;i++){
        for(let j=0;j<3;j++)data[4*i+j]=Math.max(0,Math.min(255,Math.round(255*color.array[3*i+j])))
        data[4*i+3]=255
      }
      obj.geometry.setAttribute('color',new T.BufferAttribute(data,4,true))
    }
  })
  bakeWoodland(model)
  const buffer=await new GLTFExporter().parseAsync(model,{binary:true})
  window.blob=new Blob([buffer])
  return buffer.byteLength
}
