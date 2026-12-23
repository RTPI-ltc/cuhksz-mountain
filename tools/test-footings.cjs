// Find free-standing piers where a step down in the DEM could leave a
// visible gap at the base. The centre and four inset corners must all miss
// a contact surface, including floors laid above the DEM. Exclude fins and
// pilasters attached to another wall. This is a visual regression test.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    p.on('pageerror',console.error)
    await p.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await p.waitForFunction(()=>!!window.ready,null,{timeout:45000})
    const result=await p.evaluate(()=>{
      const {model,at}=window
      const cells=new Map(),id=(x,z)=>Math.floor(x/4)*32768+Math.floor(z/4)
      const above=[],out=[]
      for(const col of model.struts){
        const {x,z,w,d,a,lo,hi}=col,c=Math.cos(a),s=Math.sin(a)
        if(lo<at(x,z)+.035||lo-at(x,z)>8.02||hi-lo<Math.min(w,d))continue
        col.floor=-Infinity;col.wall=false
        col.samples=[[0,0],[-1,-1],[-1,1],[1,1],[1,-1]].map(([i,j])=>[x+.434*(i*w*c-j*d*s),z+.434*(j*d*c+i*w*s)])
        for(const [u,v] of col.samples)col.floor=Math.max(col.floor,at(u,v))
        if(col.floor>lo-.084)continue
        above.push(col)
        const key=id(x,z)
        if(!cells.has(key))cells.set(key,[])
        cells.get(key).push(col)
      }
      // A post can be embedded in a deep solid plinth. A surface-only
      // check would miss it, because the top of the plinth is above lo.
      let embedded=0
      for(const m of model.masses){
        const c=Math.cos(m.a),s=Math.sin(m.a)
        const u=Math.abs(m.w*c)+Math.abs(m.d*s),v=Math.abs(m.d*c)+Math.abs(m.w*s)
        for(let i=Math.floor((m.x-u/2)/4);i<=Math.floor((m.x+u/2)/4);i++)
          for(let j=Math.floor((m.z-v/2)/4);j<=Math.floor((m.z+v/2)/4);j++){
            const list=cells.get(i*32768+j)
            if(!list)continue
            for(const q of list){
              if(q.wall||q.lo<m.lo+.006||q.lo>m.hi+.018)continue
              const a=q.x-m.x,b=q.z-m.z
              if(Math.abs(a*c+b*s)>m.w*.5||Math.abs(b*c-a*s)>m.d*.5)continue
              q.wall=true;embedded++
            }
          }
      }
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||/terrain|foliage|mountain/i.test(o.name))continue
        const g=o.geometry,p=g.attributes.position.array,t=g.index?.array
        if(!t)continue
        for(let j=0;j<t.length;j+=3){
          const a=t[j]*3,b=t[j+1]*3,c=t[j+2]*3
          const x=p[a],z=p[a+2],y=p[a+1],u=p[b],v=p[b+2],h=p[b+1],X=p[c],Z=p[c+2],Y=p[c+1]
          const dx=u-x,dz=v-z,du=X-x,dv=Z-z,det=dx*dv-du*dz
          const upright=Math.abs(det)<.0001,ab=Math.min(y,h,Y),cd=Math.max(y,h,Y)
          if(upright&&cd-ab<.149)continue
          const l=Math.floor((Math.min(x,u,X)-1.89)/4),r=Math.floor((Math.max(x,u,X)+1.89)/4)
          const m=Math.floor((Math.min(z,v,Z)-1.89)/4),n=Math.floor((Math.max(z,v,Z)+1.89)/4)
          for(let A=l;A<=r;A++)for(let B=m;B<=n;B++){
            const cols=cells.get(A*32768+B)
            if(!cols)continue
            for(const q of cols){
              if(q.wall||q.floor>=q.lo-.124||ab>q.lo+.34||cd<q.floor-.1)continue
              if(upright){
                if(cd<q.lo+.012||ab>q.lo+.29)continue
                const [i,k]=dx*dx+dz*dz>du*du+dv*dv?[dx,dz]:[du,dv]
                const t=Math.max(0,Math.min(1,((q.x-x)*i+(q.z-z)*k)/(i*i+k*k||1)))
                const a=x+i*t-q.x,b=z+k*t-q.z
                const c=Math.cos(q.a),s=Math.sin(q.a)
                const W=Math.abs(a*c+b*s)-q.w*.5,D=Math.abs(b*c-a*s)-q.d*.5
                if(W>.181||D>.181)continue
                // Ignore the four walls of the support itself.
                if(o.name===q.name&&Math.abs(ab-q.lo)<.001&&Math.abs(cd-q.hi)<.001&&
                  (Math.abs(W)<.001||Math.abs(D)<.001))continue
                q.wall=true
              }else for(const [i,k] of q.samples){
                const r=((i-x)*dv-(k-z)*du)/det,s=((k-z)*dx-(i-x)*dz)/det
                if(r<-.0001||s<-.0001||r+s>1.0001)continue
                const H=y+(h-y)*r+(Y-y)*s
                if(q.bottom&&o.name===q.name&&Math.abs(H-q.lo)<.001)continue
                if(H<q.lo+.195&&H>q.floor){q.floor=H;q.finish=o.name}
              }
            }
          }
        }
      }
      for(const c of above){
        if(c.wall||c.lo-c.floor<.142)continue
        const {samples,wall,...q}=c
        out.push({...q,gap:+(q.lo-q.floor).toFixed(3)})
      }
      out.sort((a,b)=>b.gap-a.gap)
      return {columns:model.struts.length,candidates:above.length,embedded,issues:out}
    })
    if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],JSON.stringify(result))
    const counts={}
    for(const t of result.issues)counts[t.name]=(counts[t.name]||0)+1
    console.log(result.columns,'supports,',result.candidates,'above natural ground,',result.embedded,'embedded,',result.issues.length,'suspect bases')
    for(const [k,v] of Object.entries(counts))console.log(v,k)
    assert(result.columns>1500)
    assert.equal(result.issues.length,0)
  } finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
