// Test the rider's active bag in the shipping geometry. The glass is
// included. A top somewhere under the centre of a parcel is insufficient
// if the bag straddles a food well or projects past the edge of the pass.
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
      const {orders}=await import('./src/dining.js')
      const {model}=await makeModel(true)
      const {pickupBag,makeWalker}=await import('./src/rider.js')
      const parcel=pickupBag(new T.Group()),walker=makeWalker(parcel.bag)
      const cells=new Map(),all=[]
      const cell=x=>Math.floor(x/6),key=(x,z)=>x*2048+z
      const bag=new T.Box3(new T.Vector3(-.123,.002,-.106),new T.Vector3(.123,.429,.119))
      const hand=new T.Box3(new T.Vector3(-.067,.393,-.024),new T.Vector3(.067,.502,.591))
      const tri=new T.Triangle(),p=new T.Vector3(),ray=new T.Ray()
      const down=new T.Vector3(0,-1,0)
      let frames=0
      // Evaluate the actual gloved hand and the mesh in front of a walker
      // who approaches square to the counter. Include both stopping limits.
      function lift(desk){
        const sweep=[]
        const h=desk.face[1]-desk.stand[1]
        for(const d of [.651,.788]){
          parcel.set(desk,'123')
          const actor=walker.root
          for(let j=0;j<=60;j++){
            const t=j/60
            walker.update(0,false,false,{t,d,height:h+.429,swivel:0})
            const held=parcel.bag.parent===actor
            if(held!==(t>=.49))throw Error('Early or late pickup')
            if(!held)continue
            const a=parcel.bag.position
            const bottom=a.y-h-.429
            const z=a.z+d
            if(j===30&&Math.hypot(a.x,z,bottom)>.001)throw Error('Jump from counter to hand')
            if(j===60&&(a.x<.33||a.y>.78||a.z<-.08))throw Error('Not carried at hip')
            frames++
            // The folded top is wider than the paper below. Only the
            // two loops continue up to the fingers.
            sweep.push(new T.Box3(new T.Vector3(a.x-.122,bottom+.002,z-.106),
                                  new T.Vector3(a.x+.122,bottom+.312,z+.118)))
          }
        }
        return sweep
      }
      for(const {shop} of orders){
        const venue=model.pickups.get(shop)
        for(const desk of venue.desks||[venue.handoff]){
          const {angle,face:[x,y,z],stand,digit}=desk
          const local=new T.Matrix4().makeRotationY(-angle).setPosition(x,y,z).invert()
          const at=new T.Vector3(...stand).applyMatrix4(local)
          if(Math.abs(at.x)>.002||at.z>.76||at.z<.44||at.y>-.715||at.y< -1.25)
            throw Error('Unreachable counter '+shop)
          const points=[]
          for(const u of [-.114,0,.114])for(const v of [-.098,0,.098])
            points.push(new T.Vector3(u,.003,v))
          const item={shop,digit,points,local,x,y,z,sweep:lift(desk),block:new Set()}
          all.push(item)
          const k=key(cell(x),cell(z))
          if(!cells.has(k))cells.set(k,[])
          cells.get(k).push(item)
        }
      }
      const a=new T.Vector3(),b=a.clone(),c=a.clone()
      for(const o of model.children){
        if(!o.isMesh||o.isInstancedMesh||!o.geometry.index)continue
        const v=o.geometry.attributes.position,I=o.geometry.index.array
        for(let i=0;i<I.length;i+=3){
          a.fromBufferAttribute(v,I[i])
          b.fromBufferAttribute(v,I[i+1])
          c.fromBufferAttribute(v,I[i+2])
          const top=Math.max(a.y,b.y,c.y),bottom=Math.min(a.y,b.y,c.y)
          if(top<54.8||bottom>100)continue
          const l= Math.min(a.x,b.x,c.x)-1.015,r=Math.max(a.x,b.x,c.x)+1.015
          const f= Math.min(a.z,b.z,c.z)-1.015,g=Math.max(a.z,b.z,c.z)+1.015
          for(let j=cell(l);j<=cell(r);j++)for(let k=cell(f);k<=cell(g);k++){
            const matches=cells.get(key(j,k))
            if(!matches)continue
            for(const s of matches){
              if(s.x<l||s.x>r||s.z<f||s.z>g||s.y>top+.961||s.y<bottom-.503)continue
              tri.set(a,b,c)
              for(const t of [tri.a,tri.b,tri.c])t.applyMatrix4(s.local)
              if(bag.intersectsTriangle(tri)||hand.intersectsTriangle(tri))
                s.block.add(o.name+' '+(bag.intersectsTriangle(tri)?'parcel':'handle'))
              const collision=s.sweep.findIndex(q=>q.intersectsTriangle(tri))
              if(collision!==-1)s.block.add(o.name+' lift')
              for(let h=s.points.length-1;h>=0;h--){
                ray.set(s.points[h],down)
                if(ray.intersectTriangle(tri.a,tri.b,tri.c,false,p)&&Math.abs(p.y)<.001)
                  s.points.splice(h,1)
              }
            }
          }
        }
      }
      return {places:all.length,frames,issues:all.filter(t=>t.points.length||t.block.size)
        .map(({shop,digit,points,block})=>({shop,digit,missing:points.length,block:[...block]}))}
    })
    console.log(JSON.stringify(result,null,2))
    assert.deepEqual(result.issues,[])
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
