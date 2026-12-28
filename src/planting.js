import * as T from 'three'

// Fine-detail crown. A single limb, split branch and leaf prototype is
// instanced by precinct. All tree sizes share the same procedural atlas.
import {canopy,canopyMaterial,division} from './woodland.js'

export function specimen(rng,young,tiered=false,park=false){
  const stem=[],bark=[],coord=[],normal=[],shade=[],uv=[],tri=[],indices=[]
  const vec=(x,y,z)=>new T.Vector3(x,y,z)
  function branch(p,q,r,s){
    const dir=q.clone().sub(p).normalize()
    const across=vec(dir.y,-dir.x,0).normalize(),end=across.clone().cross(dir).normalize()
    const n=r>.03?6:4,first=stem.length/3
    for(let i=0;i<n;i++){
      const u=Math.sin(i*Math.PI*2/n),v=Math.cos(i*Math.PI*2/n)
      for(const [c,a] of [[p,r],[q,s]]){
        const t=c.clone().addScaledVector(across,u*a).addScaledVector(end,v*a)
        stem.push(...t.toArray())
        const l=.8+.18*Math.sin(i*47)
        bark.push(.142*l,.098*l,.068*l)
      }
      const j=first+i*2,k=first+(i+1)%n*2
      indices.push(j,k,k+1,j,k+1,j+1)
    }
  }
  function tuft(c,width,theta,elev){
    const s=width
    const up=vec(-Math.cos(theta)*Math.sin(elev),Math.cos(elev),-Math.sin(theta)*Math.sin(elev))
    const right=vec(-Math.sin(theta),0,Math.cos(theta))
    const start=coord.length/3
    for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      const p=c.clone().addScaledVector(up,s*j).addScaledVector(right,s*i)
      coord.push(...p.toArray())
      const n=vec(p.x,1.7+(p.y-1.62)*.69,p.z).normalize()
      normal.push(...n.toArray())
      const l=.84+c.y*.29-.11*(j<0)+rng()*.23
      shade.push(l,l,l*.89);uv.push((i+1)/4,.5+(j+1)/4)
    }
    tri.push(start,start+1,start+2,start,start+2,start+3)
  }
  // Slender avenue specimens with clear trunks and flat, separated tiers.
  // Keep the axial branches visible through the sparse outer leaves.
  if(park){
    const foot=vec(0,-.206,0),fork=vec(.016,.762,-.021)
    branch(foot,fork,.041,.032)
    for(let i=0;i<4;i++){
      const a=i*2.39,dx=Math.cos(a),dz=Math.sin(a)
      const elbow=vec(.125*dx,1.07+rng()*.26,.126*dz)
      const stem=vec(.261*dx,1.836+.051*i,.282*dz)
      branch(fork,elbow,.019,.015)
      branch(elbow,stem,.017,.009)
      for(let j=0;j<4;j++){
        const theta=a+(j-.986)*.749,r=.313+.091*(4-j)+rng()*.17
        const tip=vec(Math.cos(theta)*r,1.669+.267*j+rng()*.267,Math.sin(theta)*r)
        const join=elbow.clone().lerp(stem,.3+.161*j)
        const b=tip.clone().lerp(join,.42)
        b.y+=.205
        branch(join,b,.011,.006)
        for(let t=0;t<3;t++){
          const v=theta+2.094*t
          const end=tip.clone().add(vec(.159*Math.cos(v),rng()*.406,.18*Math.sin(v)))
          branch(b,end,.005,.0022)
          for(let k=0;k<3;k++)tuft(end,.111+.101*rng(),v+1.276*k,k===0?1.51:rng()*.87)
        }
      }
    }
  }else if(tiered){
    const axis=y=>vec(.013*Math.sin(4*y),y,.006*Math.cos(5*y))
    branch(axis(-.13),axis(1.46),.028,.02)
    branch(axis(1.46),axis(2.59),.02,.005)
    for(let t=0;t<6;t++){
      const y=1.014+t*.275,n=t===5?4:6,angle=t*1.745
      for(let j=0;j<n;j++){
        const a=angle+2*Math.PI*(j+.271*rng())/n
        const r=(.937-.067*t-.034*Math.max(0,t-3)**2)*(.82+.236*rng())
        const limb=(a,r,h)=>axis(y).add(vec(Math.cos(a)*r,h,Math.sin(a)*r))
        const elbow=limb(a,r*.426,.067+rng()*.041),end=limb(a,r,.138+.108*rng())
        branch(axis(y),elbow,.012,.009);branch(elbow,end,.009,.003)
        for(let m=0;m<3;m++){
          const tip=m===0?end:limb(a+(m===1?-.322:.331),r*(.72+.131*rng()),.13+rng()*.104)
          if(m)branch(elbow,tip,.006,.002)
          tuft(tip,.061+rng()*.079,a+.82,1.34)
          tuft(tip,.058+rng()*.055,a+2.91,.812)
        }
      }
    }
  }else{
    const waist=young?1.07:.88
    const foot=vec(0,-.21,0),fork=vec(.045,waist,0),top=vec(-.032,2.13,.09)
    branch(foot,fork,.064,.043)
    branch(fork,top,.04,.015)
    const n=young?8:11
    for(let i=0;i<n;i++){
      const a=i*2.395+rng()*.4,r=i<n-3?(young?.31:.64)+rng()*.21:.2
      const tip=vec(Math.cos(a)*r,waist+.4+i/n*.79+rng()*.19,Math.sin(a)*r)
      const join=fork.clone().lerp(top,i/n*.65)
      const elbow=join.clone().lerp(tip,.57);elbow.y+=.12
      branch(join,elbow,.026,.019)
      branch(elbow,tip,.019,.009)
      for(let j=0;j<3;j++){
        const theta=a+j*2.09
        const t=tip.clone().add(vec(.211*Math.cos(theta),rng()*.39,.235*Math.sin(theta)))
        branch(elbow,t,.012,.004)
        for(let v=0;v<3;v++)tuft(t,(young?.327:.524)*(.72+rng()*.49),theta+v*1.153,v===2?1.41:rng()*.8-.41)
      }
    }
  }
  const trunk=new T.BufferGeometry(),leaf=new T.BufferGeometry()
  trunk.setAttribute('position',new T.Float32BufferAttribute(stem,3))
  trunk.setAttribute('color',new T.Float32BufferAttribute(bark,3))
  trunk.setIndex(indices);trunk.computeVertexNormals()
  leaf.setAttribute('position',new T.Float32BufferAttribute(coord,3))
  leaf.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  leaf.setAttribute('color',new T.Float32BufferAttribute(shade,3))
  leaf.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  leaf.setIndex(tri)
  return [trunk,leaf]
}

// High-resolution planting pass for individual specimens. Forest exclusions
// also use this as input, so the two sets of trees cannot repopulate a road
// when an entrance moves. Use the actual road triangles at trunk height.
// A walkway on another level can cross over the same x,z coordinate.
export function clearRoutes(data,model){
  const bins=new Map(),blocked=new Set()
  const cell=x=>Math.floor(x/8)
  for(let n=0;n<data.length;n+=6){
    const key=cell(data[n])*4096+cell(data[n+1])
    if(!bins.has(key))bins.set(key,[])
    bins.get(key).push(n)
  }
  const gap=.235
  function near(x,z,dx,dz){
    const t=Math.max(0,Math.min(1,(x*dx+z*dz)/(dx*dx+dz*dz||1)))
    return (x-t*dx)**2+(z-t*dz)**2<gap*gap
  }
  for(const o of model.children){
    if(!o.isMesh||!/^(twoway|serviceLane|avenue|highway|asphalt)$/.test(o.material.name))continue
    const p=o.geometry.attributes.position.array,idx=o.geometry.index?.array
    if(!idx)continue
    for(let t=0;t<idx.length;t+=3){
      const a=idx[t]*3,b=idx[t+1]*3,c=idx[t+2]*3
      const x=p[a],z=p[a+2],X=p[b],Z=p[b+2],u=p[c],v=p[c+2]
      const dx=X-x,dz=Z-z,du=u-x,dv=v-z,det=dx*dv-dz*du
      if(Math.abs(det)<1e-6)continue
      const left=cell(Math.min(x,X,u)-gap),right=cell(Math.max(x,X,u)+gap)
      const top=cell(Math.min(z,Z,v)-gap),bottom=cell(Math.max(z,Z,v)+gap)
      for(let j=left;j<=right;j++)for(let k=top;k<=bottom;k++){
        const bin=bins.get(j*4096+k)
        if(!bin)continue
        for(const n of bin){
          const l=data[n]-x,m=data[n+1]-z,s=(l*dv-m*du)/det,r=(dx*m-dz*l)/det
          const h=p[a+1]*(1-s-r)+p[b+1]*s+p[c+1]*r
          if(Math.abs(h-data[n+5])>1.28)continue
          if(s>=0&&r>=0&&s+r<=1||near(l,m,dx,dz)||near(l,m,du,dv)||near(l-dx,m-dz,du-dx,dv-dz))blocked.add(n)
        }
      }
    }
  }
  return data.filter((_,i)=>!blocked.has(i-i%6))
}

export function plantings(data,at,model,atlas){
  let seed=351
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const bark=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const leaf=canopyMaterial(atlas)
  const mid=[canopy(3,1.16,2.65),canopy(3,.84,2.57),canopy(2,.877,2.784),canopy(3,.923,2.99)]
  const prototypes=[specimen(rng,false),specimen(rng,true),specimen(rng,true,true),specimen(rng,true,false,true)]
  const groups=new Map()
  const dummy=new T.Object3D()
  const colors=[0x9eaca0,0x557941,0x628a3d,0x729140,0x789a45,0x749743,0x68944e,
    0x528448,0x456e3e,0x547839,0x59793d,0x829a4b,0x66883c,0x5e813e]
  for(let j=0;j<data.length;j+=6){
    const x=data[j],z=data[j+1],r=data[j+2],c=data[j+3],slender=data[j+4]===6,young=data[j+4]===3
    const type=(slender||data[j+4]===5)?3:data[j+4]===4?2:young?1:0
    const key=[Math.floor(x/280),Math.floor(z/280),type].join(' ')
    if(!groups.has(key))groups.set(key,{trees:[],type})
    // Derive the orientation, secondary scales and tint from position.
    // Inserting another sapling across campus must not rotate branches
    // through a window that has already been checked for clearance.
    let keySeed=Math.imul(Math.round(x*100),0x1f123bb5)^Math.imul(Math.round(z*100),0x5f356495)
    keySeed=Math.imul(keySeed^(keySeed>>>16),0x45d9f3b)
    seed=(keySeed^(keySeed>>>16))>>>0
    dummy.position.set(x,data[j+5]-.015,z)
    dummy.rotation.set(.06*(rng()-.5),rng()*Math.PI*2,.06*(rng()-.5))
    dummy.scale.set(r,r*((slender?1.436:.869)+.22*rng()),r*(.83+.33*rng()))
    dummy.updateMatrix()
    const tone=new T.Color(type===2?[0xb6a36e,0x9d984e,0x99914c,0x9ca65b,0xc3ae75][Math.floor(c*7)%5]:c<.05?(c<.025?0xde8f9e:0xdb7642):colors[Math.floor(c*colors.length)%colors.length])
    groups.get(key).trees.push([dummy.matrix.clone(),tone.multiplyScalar(1.02+rng()*.28)])
  }
  for(const [key,{trees,type}] of groups){
    prototypes[type].forEach((geo,m)=>{
      const batch=new T.InstancedMesh(geo,m?leaf:bark,trees.length)
      batch.name=(m?'Avenue foliage ':'Avenue branches ')+key
      batch.designedTree=true
      trees.forEach(([matrix,c],i)=>{
        batch.setMatrixAt(i,matrix)
        if(m)batch.setColorAt(i,c)
      })
      batch.castShadow=batch.receiveShadow=true
      batch.computeBoundingSphere()
      division(batch,m?[geo,mid[type],mid[type]]:[geo,null,null],245,710)
      model.add(batch)
    })
  }
}
