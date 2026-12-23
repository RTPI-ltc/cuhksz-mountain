// Test the pedestrian approach to glass doors and signs, including bilingual
// panels and illustrated placards. A double-sided material can look correct
// from far away while showing reversed text to pedestrians at street level.
const fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',console.error)
    await page.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await page.waitForFunction(()=>window.ready,null,{timeout:45000})
    // Project the actual blade geometry, including both folds in the shutters.
    // A raised rim must never cross the painted face, even on its reverse.
    const signpost=await page.evaluate(async()=>{
      const T=await import('three')
      const {positionFor}=await import('./src/views.js')
      const paint=model.getObjectByName('Window · destination plates')
      const body=model.getObjectByName('Window · metal edges')
      const count=paint.userData.destinations.length
      model.updateMatrixWorld(true)
      const points=paint.geometry.getAttribute('position')
      const point=i=>new T.Vector3().fromBufferAttribute(points,i).applyMatrix4(paint.matrixWorld)
      const ray=new T.Raycaster()
      let crossed=0
      for(let i=0;i<points.count;i+=3){
        const t=new T.Triangle(point(i),point(i+1),point(i+2))
        const n=t.getNormal(new T.Vector3()),p=new T.Vector3()
        for(const w of [[.34,.33,.33],[.98,.01,.01],[.01,.98,.01],[.01,.01,.98]]){
          p.copy(t.a).multiplyScalar(w[0]).addScaledVector(t.b,w[1]).addScaledVector(t.c,w[2])
          ray.set(p.clone().addScaledVector(n,.006),n.clone().negate())
          if(ray.intersectObject(body).some(hit=>hit.distance<.006))crossed++
        }
      }
      const outside=[]
      for(const [id,rows] of Object.entries({signwindow:[0,1,2,3],signlondon:[4,5],signsouth:[8,9],signrome:[7,10,11]})){
        for(const a of [2,1.6,1.3,1.1,1,.74,.465,.4]){
          const [x,y,z,tx,ty,tz,fov]=positionFor(id,a)
          const camera=new T.PerspectiveCamera(fov,a,.03,100)
          camera.position.set(x,y,z);camera.lookAt(tx,ty,tz)
          camera.updateMatrixWorld()
          for(const row of rows){
            const start=row?36+(row-1)*12:0,end=start+(row?12:36)
            let xcut=0,ycut=0
            for(let j=start;j<end;j++){
              const p=point(j).project(camera)
              xcut=Math.max(xcut,Math.abs(p.x))
              ycut=Math.max(ycut,Math.abs(p.y))
            }
            if(xcut>1.01||ycut>1.01)outside.push([id,a,row,xcut.toFixed(3),ycut.toFixed(3)])
          }
        }
      }
      return {count,faces:points.count/3,crossed,outside}
    })
    console.log('Diligentia signpost',signpost)
    assert.equal(signpost.count,12)
    assert.equal(signpost.crossed,0)
    assert.deepEqual(signpost.outside,[])
    const checks=await page.evaluate(async()=>{
      const T=await import('three')
      const {model}=window
      const byCell=new Map(),cell=x=>Math.floor(x/6),bucket=(x,z)=>cell(x)*4096+cell(z)
      const results=[]
      // The same ray test across the width of each door catches pillars
      // obscuring a single leaf even when its neighbours are reachable.
      const entries=model.thresholds.map(({p:[x,y,z],angle,width},i)=>{
        const c=Math.cos(angle),d=Math.sin(angle),w=width*.477
        const p=(u,h)=>[x+u*c,y+h,z+u*d]
        return {pts:[p(-w,.12),p(w,.12),p(w,2.44),p(-w,2.44)],door:true,section:'threshold '+i}
      })
      for(const [id,{section,text,pts,art,door}] of [...model.lettering,...entries].entries()){
        const [a,b,c,d]=pts.map(p=>new T.Vector3(...p))
        const normal=b.clone().sub(a).cross(d.clone().sub(a)).normalize()
        if(!normal.lengthSq()||Math.abs(normal.y)>.321)continue
        const W=a.distanceTo(b),H=a.distanceTo(d)
        const item={id,section,text,art,door,W,H,pts,probes:[]}
        results.push(item)
        // Sample tightly enough to pick up a thin mullion or central post.
        const steps=door?21:art?5:Math.min(35,11+2*Math.ceil(W*2))
        for(let i=0;i<steps;i++)for(const v of [.18,.514,.832]){
          const u=(i+.5)/steps
          const O=a.clone().lerp(b,u).lerp(d.clone().lerp(c,u),v)
          const ray=new T.Ray(O.clone().addScaledVector(normal,-1.5),normal)
          const key=bucket(O.x,O.z)
          const p={ray,F:8,B:8,item,u,v}
          item.probes.push(p)
          if(!byCell.has(key))byCell.set(key,[])
          byCell.get(key).push(p)
        }
      }
      const A=new T.Vector3(),B=A.clone(),C=A.clone(),out=A.clone(),R=1.498
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||/terrain|Wayfinding|foliage|sprig|chain|pickets/.test(o.name))continue
        const p=o.geometry.attributes.position,idx=o.geometry.index?.array
        if(!idx)continue
        for(let t=0;t<idx.length;t+=3){
          A.fromBufferAttribute(p,idx[t]);B.fromBufferAttribute(p,idx[t+1]);C.fromBufferAttribute(p,idx[t+2])
          const top=Math.max(A.y,B.y,C.y),bottom=Math.min(A.y,B.y,C.y)
          if(top-bottom<.021)continue
          const left=cell(Math.min(A.x,B.x,C.x)-R),right=cell(Math.max(A.x,B.x,C.x)+R)
          const near=cell(Math.min(A.z,B.z,C.z)-R),far=cell(Math.max(A.z,B.z,C.z)+R)
          for(let i=left;i<=right;i++)for(let j=near;j<=far;j++){
            const group=byCell.get(i*4096+j)
            if(!group)continue
            for(const p of group){
              const {origin,direction}=p.ray
              if(origin.y>top+.5||origin.y<bottom-.5)continue
              if(o.material.name===p.item.text&&p.item.art)continue
              if(!p.ray.intersectTriangle(A,B,C,false,out))continue
              const d=out.sub(origin).dot(direction)-1.5
              // Ignore the door's own handles and frame. Continue beyond
              // them in case a support blocks the approach.
              if(d>(p.item.door?.132:.002)&&d<p.F){p.F=d;p.front=o.name}
              if(d<-.002&&-d<p.B){p.B=-d;p.back=o.name}
            }
          }
        }
      }
      return results.map(({probes,...other})=>{
        const n=probes.length
        const report=side=>probes.map(p=>p[side]).sort((a,b)=>a-b).map(v=>+v.toFixed(3))
        const front=report('F'),back=report('B')
        const countA=probes.filter(p=>p.F<.61&&p.B>.82).length
        const countB=probes.filter(p=>p.F<.21).length
        const affected=probes.filter(p=>p.F<(other.door?1.26:.57))
        const blockers=Array.from(new Set(affected.map(p=>p.front)))
        const partial=affected.map(p=>[+p.u.toFixed(3),p.v,+p.F.toFixed(3),p.front])
        return {...other,front,back,blockers,countA,countB,n,partial}
      })
    })
    if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(checks))
    const signs=checks.filter(s=>!s.door),doors=checks.filter(s=>s.door)
    const reverse=signs.filter(s=>s.countA>=s.n*.64),blocked=signs.filter(s=>s.art?s.countB>=s.n*.69:s.partial.length)
    const obstructed=doors.filter(s=>s.partial.length)
    console.log(signs.length,'upright surfaces,',signs.filter(s=>!s.art).length,'lettered,',reverse.length,'rear-facing,',blocked.length,'obscured,',doors.length,'doorways,',obstructed.length,'obstructed')
    assert(doors.length>0&&signs.length>0)
    for(const x of new Set([...reverse,...blocked,...obstructed]))console.log(x.id,x.section,x.text,x.front[x.n>>1],x.back[x.n>>1],x.blockers[0])
    assert.equal(reverse.length,0)
    assert.equal(blocked.length,0)
    assert.equal(obstructed.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
