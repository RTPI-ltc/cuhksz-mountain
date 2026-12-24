import * as T from 'three'
import {gatePoint} from './diligentia.js'
import {makeLocker} from './locker.js'
import {roadClearance} from './road-clearance.js'
import {clamp,kerb} from './courses.js'

// Shape only the game copy of the terrain beneath the smoothed road surface.
export function landscape(model,ground){
  const pos=ground.geometry.attributes.position,source=pos.array.slice()
  const prepare=roadClearance(model,ground)
  const hidden=['Campus shuttles and cars','Avenue and promenade lights','Crosswalks','Avenues']
  for(const child of model.children)if(hidden.includes(child.name))child.visible=false
  return r=>{
    prepare(r)
    pos.array.set(source)
    const nearest=new Map()
    r.pts.forEach(([x,z],s)=>{
      const u=Math.round((x+1620)/7.5)+64,v=Math.round((z+1260)*384/2370)+64
      for(let i=u-3;i<=u+3;i++)for(let j=v-3;j<=v+3;j++){
        const k=j*513+i,d=Math.hypot(x-pos.getX(k),z-pos.getZ(k))
        if(d<20&&(!nearest.has(k)||nearest.get(k).d>d))nearest.set(k,{d,s})
      }
    })
    for(const [k,{d,s}] of nearest){
      const falloff=clamp((20-d)/7,0,1)
      const y=r.ys[s]-.34
      // Only trim high ground under the ribbon. A street on a built
      // terrace can run beside a stair or a shop one storey below.
      const groundY=source[3*k+1]
      if(groundY>y)pos.setY(k,T.MathUtils.lerp(groundY,y,falloff))
    }
    pos.needsUpdate=true
    ground.geometry.computeVertexNormals()
  }
}

function road(r,at){
  const xyz=[],colors=[],idx=[],cache=new Map()
  function point(s,lat,elevation){
    const p=r.sample(s,lat)
    return [p.x,p.y+elevation,p.z]
  }
  function quad(a,b,c,d,color){
    const first=xyz.length/3
    xyz.push(...a,...b,...c,...d)
    if(!cache.has(color))cache.set(color,new T.Color(color).toArray())
    const col=cache.get(color)
    colors.push(...col,...col,...col,...col)
    idx.push(first,first+1,first+2,first,first+2,first+3)
  }
  function strip(s,w1,y1,w2,y2,col){
    quad(point(s,w1,y1),point(s,w2,y2),point(s+1,w2,y2),point(s+1,w1,y1),col)
  }
  for(let s=0;s<r.last;s++){
    strip(s,-3.39,0,3.39,0,0x777f81)
    if(s%6<3)strip(s,-.059,.013,.059,.013,0xffdd91)
    for(const k of [-1,1]){
      strip(s,2.98*k,.011,3.07*k,.011,0xf6f4e8)
      const y=(a,u)=>kerb(s+a-r.pick,u)
      function bevel(u,v,color,low=false,high=false){
        const edge=(a,b,h)=>{
          const p=point(s+a,b*k,h??y(a,b))
          if(high&&h!=null)p[1]=Math.min(p[1],at(p[0],p[2])-.366)
          return p
        }
        quad(edge(0,u,low?0:null),edge(0,v,high?-1.95:null),edge(1,v,high?-1.95:null),edge(1,u,low?0:null),color)
      }
      bevel(3.39,3.39,0x878b86,true)
      bevel(3.39,3.68,s%3===0?0xd8d5c8:0xe2ddcd)
      bevel(3.68,4.64,s%3===0?0xbdb8ac:0xc7c3b9)
      bevel(4.64,4.64,0x898984,false,true)
    }
  }
  // Road markings at the two bays.
  for(const target of [r.pick,r.stop]){
    for(let s=target-5;s<target+5;s++)for(const k of [-1,1])
      strip(s,k*2.77,.018,k*2.89,.018,target===r.pick?0xff9b3d:0x42c395)
    for(const s of [target-5,target+4])for(let x=-2.72;x<2.62;x+=.7)
      quad(point(s,x,.02),point(s,x+.4,.02),point(s+.72,x+.4,.02),point(s+.72,x,.02),0xf4efdb)
  }
  for(let s=1;s<r.last-1;s+=16){
    if(Math.min(Math.abs(s-r.pick),Math.abs(s-r.stop))<8)continue
    for(const k of [-1,1]){
      const a=-1.54
      quad(point(s,a+.07*k,.011),point(s,a+.12*k,.011),point(s+.83,a+.12*k,.011),point(s+.83,a+.07*k,.011),0xf5f2d8)
      quad(point(s+.4,a+.46*k,.011),point(s+.4,a+.19*k,.011),point(s+1.05,a,.011),point(s+.84,a,.011),0xf5f2d8)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(idx);g.computeVertexNormals()
  const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 surfacePos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n surfacePos=position;')
    shader.fragmentShader='varying vec3 surfacePos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 p=fract(floor(surfacePos.xzx*34.)*.1031);
      p+=dot(p,p.yzx+33.33);
      float grain=fract((p.x+p.y)*p.z);
      diffuseColor.rgb*=1.+(grain-.5)*.18*(1.-smoothstep(5.,21.,length(vViewPosition))); `)
  }
  const mesh=new T.Mesh(g,mat)
  mesh.receiveShadow=true
  return mesh
}

// A pool of instanced game props keeps draw calls independent of order length.
export function makeTrack(scene,at){
  const assets=new T.Group()
  scene.add(assets)
  const stops=new Map()
  const pickup=new T.Object3D()
  const unitBox=new T.BoxGeometry(),pieces=[]
  const box=(x,y,z,w,h,d,c)=>pieces.push({x,y,z,w,h,d,c})
  for(const k of [-1,1]){
    box(k*.49,.08,0,.22,.16,.8,0x353d3d)
    box(k*.49,.4,0,.105,.74,.11,0xe8832b)
    box(k*.49,1,0,.135,.15,.14,0xffbb3d)
  }
  box(0,.61,0,1.5,.49,.15,0xe85227)
  box(0,.61,.081,1.48,.42,.022,0xfff3dd)
  const barriers=new T.InstancedMesh(unitBox,new T.MeshLambertMaterial(),pieces.length*52)
  const stripes=new T.InstancedMesh(unitBox,new T.MeshBasicMaterial({color:0xf36c29}),52*5)
  const token=new T.CylinderGeometry(.327,.327,.112,24)
  token.rotateX(Math.PI/2)
  const coins=new T.InstancedMesh(token,new T.MeshPhongMaterial({color:0xf7a115,emissive:0x914300,shininess:44}),160)
  const ring=new T.InstancedMesh(new T.TorusGeometry(.261,.026,6,20),new T.MeshBasicMaterial({color:0xffec93}),160)
  const spark=new T.Shape()
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5,d=j%2?.099:.194
    spark[j?'lineTo':'moveTo'](Math.sin(a)*d,Math.cos(a)*d)
  }
  spark.closePath()
  const stars=new T.InstancedMesh(new T.ShapeGeometry(spark),new T.MeshBasicMaterial({color:0xfff4ad,side:T.DoubleSide}),160)
  const shade=new T.InstancedMesh(new T.CircleGeometry(1,16).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({color:0x12211d,transparent:true,opacity:.23,depthWrite:false}),220)
  for(const prop of [barriers,stripes,coins,ring,stars,shade]){
    prop.frustumCulled=false
    assets.add(prop)
  }
  const mesh=(g,c,o=1)=>{
    const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide}))
    assets.add(m);return m
  }
  const beacon=mesh(new T.RingGeometry(1.92,2.06,48).rotateX(-Math.PI/2),0xffda59)
  const glow=mesh(new T.CylinderGeometry(2.05,2.05,.35,48,1,true),0xffb030,.28)
  let active,stations,pavement
  function set(r){
    active=r
    if(pavement){assets.remove(pavement);pavement.geometry.dispose();pavement.material.dispose()}
    pavement=road(r,at);assets.add(pavement)
    for(const obj of stops.values())obj.visible=false
    stations=[r.pick,r.stop].map((s,i)=>{
      const name=i?r.meta.to:r.meta.shop,side=i?r.meta.finish:r.meta.side
      const p=r.sample(s,side*(i?5.36:5.68))
      if(!i){
        pickup.position.set(p.x,p.y+.113,p.z)
        return pickup
      }
      if(!stops.has(name)){
        const obj=makeLocker(name)
        stops.set(name,obj)
        assets.add(obj)
        const deck=new T.Mesh(new T.BoxGeometry(5.1,1.6,3.23),new T.MeshLambertMaterial({color:0xaca99c}))
        deck.position.set(0,-.806,0)
        deck.receiveShadow=true;obj.add(deck)
      }
      const obj=stops.get(name)
      obj.visible=true;obj.position.set(p.x,p.y+.113,p.z)
      obj.rotation.y=p.yaw-side*Math.PI/2
      if(i&&r.meta.to==='学勤书院'){
        obj.position.set(...gatePoint(-11.63,9.687,.08))
        obj.rotation.y=-1.13
      }
      return obj
    })
  }
  const pose=new T.Object3D(),local=new T.Object3D(),combined=new T.Matrix4(),color=new T.Color()
  function update(state,t,menu){
    const r=active
    let b=0,h=0,n=0,q=0
    for(const e of r.events){
      if(menu||e.s<state.s-6||e.s>state.s+118||e.gone)continue
      const p=r.sample(e.s,e.x)
      pose.position.set(p.x,p.y+.019,p.z)
      pose.rotation.set(p.pitch,p.yaw,0,'YXZ')
      pose.scale.setScalar(1);pose.updateMatrix()
      function part(inst,i,x,y,z,w=1,a=1,d=1,rotation=0){
        local.position.set(x,y,z);local.scale.set(w,a,d)
        local.rotation.z=rotation;local.updateMatrix()
        inst.setMatrixAt(i,combined.multiplyMatrices(pose.matrix,local.matrix))
      }
      if(e.type==='tip'){
        part(shade,q++,0,0,0,.32,1,.23)
        pose.position.y+=.96+.115*Math.sin(3.6*t+e.s*.48)
        pose.rotation.y+=.68*Math.sin(t*3.8+e.s*.12);pose.updateMatrix()
        coins.setMatrixAt(n,pose.matrix)
        part(ring,n,0,0,.066);part(stars,n,0,0,.068)
        n++
      }else{
        part(shade,q++,0,0,0,.91,1,.44)
        for(const o of pieces){
          part(barriers,b,o.x,o.y,o.z,o.w,o.h,o.d)
          barriers.setColorAt(b++,color.setHex(o.c))
        }
        for(let j=-2;j<=2;j++)part(stripes,h++,j*.277,.61,.102,.146,.446,.025,-.4)
      }
    }
    for(const [m,count] of [[barriers,b],[stripes,h],[coins,n],[ring,n],[stars,n],[shade,q]]){
      m.count=count
      if(count){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
    }
    const target=r.sample(state.carry?r.stop:r.pick)
    for(const m of [beacon,glow]){
      m.visible=!menu;m.position.set(target.x,target.y+(m===beacon?.055:.19),target.z)
      m.rotation.set(target.pitch,target.yaw,0,'YXZ');m.scale.setScalar(1+.058*Math.sin(t*4))
      m.material.color.setHex(state.carry?0x49ffc3:0xffcb48)
    }
    return stations[state.carry?1:0]
  }
  return {set,update}
}
