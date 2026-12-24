import * as T from 'three'
import {along} from './pedestrian-path.js'

// Small depth-tested chevrons at the actual level of the walkable surface.
// A single dynamic mesh, built only on a manual walk. Following, using a
// lift, hiding the controls or leaving the tour gives a clear view.
export function footMarks(scene){
  const geometry=new T.BufferGeometry()
  const colors=[],green=new T.Color(0x103f38),ivory=new T.Color(0xffe5ac)
  const shape=[[-1,-.51],[0,.43],[1,-.51],[1,-.94],[0,-.07],[-1,-.94]]
  const chevron=[0,1,5,5,1,4,1,2,3,1,3,4]
  const count=7
  for(let j=0;j<count;j++)for(const tint of [green,ivory]){
    for(let i=0;i<chevron.length;i++)colors.push(tint.r,tint.g,tint.b)
  }
  const vertices=new T.BufferAttribute(new Float32Array(colors.length),3)
  geometry.setAttribute('position',vertices.setUsage(T.DynamicDrawUsage))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
  mesh.name='Walk · turn markers'
  mesh.visible=false
  mesh.frustumCulled=false
  scene.add(mesh)
  let lastStage=null,lastFirst=0,lastDir=0
  function update(h,foot){
    const {at,dir,stage}=h||{}
    mesh.visible=!!(h&&!h.following&&!h.hold&&!h.wrong&&!h.arrived&&!h.flight)
    if(!mesh.visible)return
    const spacing=1.56
    const first=Math.ceil((dir*at+.86)/spacing)*spacing
    if(lastStage===stage&&lastFirst===first&&lastDir===dir)return
    lastStage=stage;lastFirst=first;lastDir=dir
    let v=0
    for(let i=0;i<count;i++){
      const d=dir*(first+i*spacing)
      if(d<stage.lengths[0]||d>stage.end)break
      const [x,y,z]=along(stage,d)
      const height=foot.test(x,z,y,.26,.35)
      if(height==null)continue
      const [a,b,c]=along(stage,d+.53*dir)
      const length=Math.hypot(a-x,c-z)
      if(length<.16)continue
      const ux=(a-x)/length,uz=(c-z)/length
      const steep=Math.abs(b-y)/length>.27
      const span=steep?.169:.241
      for(const rim of [true,false]){
        const width=span*(rim?1:.774)
        const depth=width*(steep?.51:.88)
        for(const j of chevron){
          const u=shape[j][0]*width
          const t=(shape[j][1]+.26)*depth
          vertices.setXYZ(v++,x+uz*u+ux*t,height+(rim?.048:.052),z-ux*u+uz*t)
        }
      }
    }
    geometry.setDrawRange(0,v)
    vertices.needsUpdate=true
  }
  return {update,get mesh(){return mesh}}
}
