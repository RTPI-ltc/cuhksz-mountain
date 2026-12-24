// Check the staff aisle against the shipping meshes. Feet must stand on
// the floor. Check the moving head, torso, hands and sleeves in the same
// local frame as the skinned serving pose.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const root=process.argv[2]||'http://127.0.0.1:8764/'
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',e=>console.error(e))
    await page.route('**/test-controller',r=>r.fulfill({contentType:'text/html',
      body:'<script type="importmap">{"imports":{"three":"./vendor/three.module.min.js"}}</script>'}))
    await page.goto(root+'test-controller')
    const result=await page.evaluate(async()=>{
      const {makeModel}=await import('./src/world.js')
      const T=await import('three')
      const {model}=await makeModel(false,null,true)
      const cell=n=>Math.floor(n/3), key=(j,k)=>2048*j+k
      const cells=new Map()
      const {server}=await import('./src/serving.js')
      const parts=[]
      // Sample limb cross sections near each joint and the centre of the
      // short rigid pieces. Rotation is YXZ as in the renderer.
      const ball=(x,y,z,r,kind)=>{
        const shift=y<.87?0:y>1.09&&z<-.32?.019:.004
        parts.push({ball:new T.Sphere(new T.Vector3(x,y,z),r+shift),kind})
      }
      const staff=model.staff.map(({x,y,z,angle,look},i)=>{
        parts.length=0
        server({
          box(x,y,z,w,h,d,c,ry=0,rx=0){
            const r=Math.min(w,d,h)*.42
            if(r<.011)return
            for(const m of [-1,0,1]){
              const off=new T.Vector3(0,m*(h/2-r),0).applyEuler(new T.Euler(rx,ry,0,'YXZ'))
              ball(x+off.x,y+off.y,z+off.z,r,y<.1?'shoes':y<.87?'legs':y>1.38?'head':'body')
            }
          },
          cylinder(x,y,z,r,h){
            if(r>.027)ball(x,y,z,Math.min(r,h*.49),z<-.27?'hands':'head')
          }
        },look)
        for(const m of [-1,1])ball(m*.082,1.097,-.09,.104,'chest')
        const local=new T.Matrix4().makeRotationY(-angle).setPosition(x,y,z).invert()
        const item={i,x,y,z,look,local,parts:parts.slice(),feet:[-1,1].map(m=>new T.Vector3(.125*m,.071,-.042*m-.033)),block:new Set()}
        const k=key(cell(x),cell(z))
        if(!cells.has(k))cells.set(k,[])
        cells.get(k).push(item)
        return item
      })
      const low=Math.min(...staff.map(t=>t.y))-.05,high=Math.max(...staff.map(t=>t.y))+1.805
      const tri=new T.Triangle(),p=new T.Vector3(),ray=new T.Ray()
      const down=new T.Vector3(0,-1,0)
      const a=new T.Vector3(),b=a.clone(),c=a.clone()
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||!o.geometry.index)continue
        const v=o.geometry.attributes.position,I=o.geometry.index.array
        for(let i=0;i<I.length;i+=3){
          a.fromBufferAttribute(v,I[i])
          b.fromBufferAttribute(v,I[i+1])
          c.fromBufferAttribute(v,I[i+2])
          const top=Math.max(a.y,b.y,c.y),bottom=Math.min(a.y,b.y,c.y)
          if(top<low||bottom>high)continue
          const l= Math.min(a.x,b.x,c.x)-.735,r=Math.max(a.x,b.x,c.x)+.735
          const f= Math.min(a.z,b.z,c.z)-.735,g=Math.max(a.z,b.z,c.z)+.735
          for(let j=cell(l);j<=cell(r);j++)for(let k=cell(f);k<=cell(g);k++){
            const matches=cells.get(key(j,k))
            if(!matches)continue
            for(const s of matches){
              if(s.x<l||s.x>r||s.z<f||s.z>g||s.y>top+.051||s.y<bottom-1.805)continue
              tri.set(a,b,c)
              for(const t of [tri.a,tri.b,tri.c])t.applyMatrix4(s.local)
              for(const {kind,ball} of s.parts){
                if(ball.containsPoint(tri.closestPointToPoint(ball.center,p)))s.block.add(kind+' '+o.name)
              }
              for(let h=s.feet.length-1;h>=0;h--){
                ray.set(s.feet[h],down)
                if(ray.intersectTriangle(tri.a,tri.b,tri.c,false,p)&&Math.abs(p.y)<.032)
                  s.feet.splice(h,1)
              }
            }
          }
        }
      }
      return {staff:staff.length,probes:staff.reduce((a,t)=>a+t.parts.length,0),
        issues:staff.filter(t=>t.feet.length||t.block.size)
          .map(({i,x,y,z,look,feet,block})=>({i,x:+x.toFixed(2),y,z:+z.toFixed(2),look,missing:feet.length,block:[...block]}))}
    })
    console.log(JSON.stringify(result,null,2))
    assert.ok(result.staff>0)
    assert.deepEqual(result.issues,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
