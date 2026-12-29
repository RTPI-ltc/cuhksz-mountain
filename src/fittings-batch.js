// Repeated chair fittings share one template. The worktops, risers and
// seat cushions remain in the normal walkable mesh for collision tests.
import * as T from 'three'
import {site} from './site.js'

export function fittings(k,name,list,draw){
  if(!list.length)return
  k.flush(name+' · support')
  draw(site(k,[0,0,0],0))
  const src=k.flush(name,false),parent=src.parent
  const batch=new T.InstancedMesh(src.geometry,src.material,list.length)
  const matrix=new T.Matrix4()
  for(const [i,[s,x,z,y,a=0,scale]] of list.entries()){
    matrix.makeRotationY(-s.angle-a)
    if(scale)matrix.scale(new T.Vector3(...scale))
    matrix.setPosition(...s.q(x,z,y))
    batch.setMatrixAt(i,matrix)
  }
  batch.name=name
  batch.furnishing=true
  batch.receiveShadow=true
  batch.computeBoundingSphere()
  parent.remove(src)
  parent.add(batch)
}
