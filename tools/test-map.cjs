// Browser geometry regression check. Run against the same HTTP root as benchmark.cjs.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  const errors=[]
  try{
    const page=await browser.newPage({viewport:{width:1280,height:800}})
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
    await require('./open-studio.cjs')(page)
    // Also check the interruption of painted lines where drives cross.
    // Overlapping masks must not restore an already-hidden interval.
    const strokes=await page.evaluate(async()=>{
      const {breakPaint,keepPaint}=await import('./src/road-paint.js')
      const gaps=[]
      const g={angle:0,p:(x,z)=>[x,z],k:{markings:{gaps},point:(x,z,u,v,a)=>
        [x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)]}}
      breakPaint(g,0,0,4,2,Math.PI/2)
      breakPaint(g,1,0,2,1)
      const test=(a,b)=>keepPaint(a,b,gaps)
      const result=[test([-4,0],[4,0]),test([4,0],[-4,0]),
        test([-4,3],[4,3]),test([0,-1],[0,1]),test([2.4,2],[2.4,2])]
      const road={}
      gaps[0].road=road
      result.push(keepPaint([-4,0],[4,0],gaps,road),keepPaint([-.5,-4],[-.5,4],gaps))
      return result
    })
    assert.deepEqual(strokes,[[[0,.375],[.75,1]],[[0,.25],[.625,1]],[[0,1]],[],[],
      [[0,.5],[.75,1]],[[0,1]]])
    const result=await page.evaluate(()=>{
      let vertices=0,triangles=0
      const failures=[],bounds=[],model=window.model
      model.updateMatrixWorld(true)
      for(const o of model.children){
        if(!o.isMesh)continue
        const g=o.geometry
        if(o.isInstancedMesh){
          for(const n of o.instanceMatrix.array)if(!Number.isFinite(n)){failures.push(o.name+' instance');break}
          // The prototype's own bounds say nothing about where the
          // instances actually landed. Include every world transform.
          o.computeBoundingBox()
          const {min,max}=o.boundingBox.clone().applyMatrix4(o.matrixWorld)
          if(min.y<0||max.y>410||Math.max(...min.toArray().map(Math.abs),...max.toArray().map(Math.abs))>9000)
            bounds.push([o.name,min.toArray(),max.toArray()])
        }
        const pos=g.attributes.position
        if(!o.isInstancedMesh){
          vertices+=pos.count
          triangles+=(g.index?.count??pos.count)/3
        }
        for(const [name,attrib] of Object.entries(g.attributes)){
          if(attrib.count!==pos.count)failures.push(o.name+' '+name+' length')
          for(const n of attrib.array)if(!Number.isFinite(n)){failures.push(o.name+' '+name);break}
        }
        if(g.index)for(const i of g.index.array)if(i>=pos.count){failures.push(o.name+' index '+i);break}
        if(o.isInstancedMesh)continue
        g.computeBoundingBox()
        const {min,max}=g.boundingBox.clone().applyMatrix4(o.matrixWorld)
        if(min.y<0||max.y>410||Math.max(...min.toArray().map(Math.abs),...max.toArray().map(Math.abs))>9000)
          bounds.push([o.name,min.toArray(),max.toArray()])
      }
      // Intersect vertical trunk segments with the actual roofs, overhangs
      // and landings. An overhead bridge above the crown clears the tree.
      // Low planters and deliberately planted roof gardens have their own
      // elevation, so test relative to each individual root.
      const bins=new Map(),trees=[],slot=x=>Math.floor(x/7)
      for(const o of model.children){
        if(!o.isInstancedMesh||!o.instanceColor)continue
        const m=o.instanceMatrix.array
        for(let j=0;j<o.count;j++){
          const i=j*16,x=m[i+12],y=m[i+13],z=m[i+14],r=Math.hypot(m[i+4],m[i+5],m[i+6])
          if(Math.abs(x+37)>1214||Math.abs(z+11)>854)continue
          const id=slot(x)*4096+slot(z)
          if(!bins.has(id))bins.set(id,[])
          const data={x,z,y,r,designed:!!o.designedTree,hit:[]}
          bins.get(id).push(data);trees.push(data)
        }
      }
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||o.name.includes("terrain"))continue
        const p=o.geometry.attributes.position.array,idx=o.geometry.index?.array
        if(!idx)continue
        for(let j=0;j<idx.length;j+=3){
          const a=idx[j]*3,b=idx[j+1]*3,c=idx[j+2]*3
          const x=p[a],z=p[a+2],X=p[b],Z=p[b+2],u=p[c],v=p[c+2]
          const dx=X-x,dz=Z-z,du=u-x,dv=v-z,det=dx*dv-dz*du
          if(Math.abs(det)<.038)continue
          const left=slot(Math.min(x,X,u)),right=slot(Math.max(x,X,u)),top=slot(Math.min(z,Z,v)),bottom=slot(Math.max(z,Z,v))
          for(let k=left;k<=right;k++)for(let l=top;l<=bottom;l++){
            const bin=bins.get(k*4096+l)
            if(!bin)continue
            for(const t of bin){
              const i=t.x-x,m=t.z-z
              const fr=(i*dv-m*du)/det,gr=(dx*m-dz*i)/det
              if(fr<0||gr<0||fr+gr>1)continue
              const h=p[a+1]*(1-fr-gr)+p[b+1]*fr+p[c+1]*gr,d=h-t.y
              if(d<-.626||d>Math.min(7,t.r*2.71))continue
              t.hit.push([+d.toFixed(3),+Math.abs(det).toFixed(1),o.name])
            }
          }
        }
      }
      const canopyHits=[]
      for(const t of trees){
        const planted=t.hit.some(([,a,name])=>/hedge|lawn|sedum|flower|bouquet/.test(name))
        for(const [rise,area,name] of t.hit){
          if(area<.4)continue
          const steps=/stair|steps|terrace|staircase/i.test(name)
          if(rise>2.46||steps&&!planted&&rise>.29&&area>3){
            canopyHits.push([name,+t.x.toFixed(1),+t.z.toFixed(1),rise])
            break
          }
        }
      }
      // Count actual chair transforms on each tier, including every
      // fabric colour. A duplicated batch must not pass this check.
      const tiers={}
      for(const name of ['Shaw auditorium','Concert hall','Conference II · 401']){
        const positions=new Set(),counts=[0,0]
        for(const o of model.children){
          if(!o.isInstancedMesh||!o.name.startsWith(name+' · upholstered seats '))continue
          const values=o.instanceMatrix.array
          for(let i=0;i<o.count;i++){
            const p=i*16+12
            const key=[values[p],values[p+1],values[p+2]].map(a=>Math.round(a*50)).join()
            if(positions.has(key))failures.push(name+' duplicate chair '+key)
            positions.add(key)
            // The front two rows of 401 sit on the same low platform.
            const split=name==='Conference II · 401'?71.38:64
            counts[values[p+1]>split?1:0]++
          }
        }
        tiers[name]=counts
      }
      window.pose([546,150,200,537,63,-70],854,480)
      return {meshes:model.children.length,vertices,triangles,tiers,treesChecked:trees.length,failures,bounds,canopyHits}
    })
    console.log(JSON.stringify(result))
    assert.deepEqual(result.failures,[])
    assert.deepEqual(result.bounds,[])
    assert.deepEqual(result.tiers,{'Shaw auditorium':[938,462],'Concert hall':[178,102],'Conference II · 401':[39,178]})
    assert.deepEqual(result.canopyHits,[])
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
