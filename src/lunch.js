// Dining rooms share a 3D prototype across the map and the game. Seat positions are
// emitted by the same furniture builders used for the campus walk.
import * as T from 'three'
import {server} from './serving.js'
import {diner} from './diners.js'

function figures(){
  const unit=new T.BoxGeometry()
  const cylinders=new Map()
  const obj=new T.Object3D(),v=new T.Vector3(),color=new T.Color(),norm=new T.Matrix3()
  return ({kind,look})=>{
    const pos=[],rgb=[],normal=[],ix=[]
    function piece(g,x,y,z,w,h,d,c,ry=0,rx=0){
      const {position:p,normal:n}=g.attributes,b=pos.length/3
      obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(rx,ry,0,'YXZ')
      obj.updateMatrix()
      norm.getNormalMatrix(obj.matrix)
      color.setHex(c)
      for(let j=0;j<p.count;j++){
        v.fromBufferAttribute(p,j).applyMatrix4(obj.matrix)
        pos.push(v.x,v.y,v.z)
        v.fromBufferAttribute(n,j).applyNormalMatrix(norm)
        normal.push(v.x,v.y,v.z)
        rgb.push(color.r,color.g,color.b)
      }
      for(const index of g.index.array)ix.push(index+b)
    }
    function cylinder(x,y,z,r,h,c,n,ratio){
      const key=n+':'+ratio
      if(!cylinders.has(key))cylinders.set(key,new T.CylinderGeometry(ratio,1,1,n))
      piece(cylinders.get(key),x,y,z,r,h,r,c)
    }
    const shape={box:(...args)=>piece(unit,...args),cylinder}
    if(kind==='cook')server(shape,look)
    else diner(shape,0,0,1,look,kind)
    const g=new T.BufferGeometry()
    for(const [name,a] of [['position',pos],['normal',normal],['color',rgb]])
      g.setAttribute(name,new T.Float32BufferAttribute(a,3))
    g.setIndex(ix)
    return g
  }
}

// Group by hairstyle and meal, not by room. Only nearby instances are
// submitted. A few extra metres of margin allow sparse camera updates.
export function lunchtime(seats,staff=[]){
  const root=new T.Group()
  root.name='Dining rooms · lunchtime'
  const assemble=figures(),variants=new Map()
  const clock={value:0}
  const material=new T.MeshLambertMaterial({vertexColors:true,emissive:0x17100c})
  material.onBeforeCompile=shader=>{
    shader.uniforms.mealClock=clock
    shader.vertexShader='uniform float mealClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      // Fit the seat independently of the table top, preserving contact
      // at all four heights (floor, seat, worktop and head).
      vec3 fit=mealFit;
      float y=position.y;
      float seed=dot(instanceMatrix[3].xz,vec2(2.7341,5.9143));
      float t=mealClock*(1.16+.37*cos(seed))+seed;
      if(fit.x<0.){
        // The lower body stays fixed while the cook checks a bowl,
        // looks up from the pass and pivots between the pans.
        float lift=smoothstep(.974,1.227,y);
        float turn=.086*sin(t*.938)*lift;
        transformed.xz+=vec2(-position.z,position.x)*turn;
        transformed.z+=.019*sin(t*2.23)*lift;
        transformed.y+=.023*sin(t*1.87)*lift*smoothstep(.231,.381,-position.z);
      }else{
      transformed.y=y<.497?y*(fit.x/.497):y<.78?
        fit.x+(y-.497)*(fit.y-fit.x)/.283:fit.y+y-.78;
      transformed.z-=min(0.,position.z)*(1.-fit.z);
      float turn=.141*sin(t*.791)*smoothstep(.974,1.13,y);
      float nod=.043*(sin(t*1.8)+.49*sin(t*.71))*smoothstep(.815,1.01,y);
      // Small head turns and nods carry the cup or chopsticks, while
      // the tray, chair and both elbows remain on their supports.
      vec2 head=transformed.xz+vec2(0.,.13);
      transformed.xz+=vec2(-head.y,head.x)*turn;
      transformed.yz+=vec2(-transformed.z-.082,transformed.y-.884)*nod;
      }
    `)
    shader.vertexShader='attribute vec3 mealFit;\n'+shader.vertexShader
  }
  for(const seat of [...seats,...staff]){
    const {kind,look,angle,x,y,z}=seat,key=kind+'-'+look
    if(!variants.has(key))variants.set(key,[])
    variants.get(key).push({...seat,matrix:new T.Matrix4().makeRotationY(-angle).setPosition(x,y,z)})
  }
  const groups=[]
  for(const [key,batch] of variants){
    const g=assemble(batch[0])
    const field=new T.InstancedBufferAttribute(new Float32Array(batch.length*3),3)
    g.setAttribute('mealFit',field)
    const mesh=new T.InstancedMesh(g,material,batch.length)
    mesh.name='Diners · '+key
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    field.setUsage(T.DynamicDrawUsage)
    mesh.visible=false
    mesh.receiveShadow=true
    root.add(mesh)
    groups.push({mesh,batch,field})
  }
  const last=new T.Vector3(Infinity,Infinity,Infinity)
  let nearby=0
  function update(eye,time){
    clock.value=time
    if(last.distanceToSquared(eye)<2.56)return
    last.copy(eye)
    nearby=0
    for(const {mesh,batch,field} of groups){
      let n=0
      for(const p of batch){
        const dx=p.x-eye.x,dz=p.z-eye.z
        if(Math.abs(eye.y-p.y-1.34)>3.38||dx*dx+dz*dz>50*50)continue
        mesh.setMatrixAt(n,p.matrix)
        field.setXYZ(n,p.seat,p.top,p.reach/.502)
        n++
      }
      mesh.visible=n>0;mesh.count=n
      if(!n)continue
      mesh.instanceMatrix.needsUpdate=field.needsUpdate=true
      mesh.computeBoundingSphere()
      mesh.boundingSphere.radius+=.57
      if(batch[0].kind!=='cook')nearby+=n
    }
  }
  return {root,update,get count(){return nearby}}
}
