// Probe each occupied chair and its actual table. Tall objects such as
// dividers, columns and tray returns must stay outside seated head space.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    await page.goto((process.argv[2]||'http://127.0.0.1:8764/')+'tools/render.html?grade')
    await page.waitForFunction(()=>window.ready,null,{timeout:50000})
    const stats=await page.evaluate(async()=>{
      const T=await import('three')
      const list=window.model.chairs,issues=[],bins=new Map()
      const cell=x=>Math.floor(x/3),at=(x,z)=>x*4096+z
      for(const [id,p] of list.entries()){
        const {x,y,z,top,angle,reach,seat,kind}=p,c=Math.cos(angle),s=Math.sin(angle)
        const pt=(u,h,d)=>new T.Vector3(x+c*u+s*d,y+h,z+s*u-c*d)
        const probes=[pt(0,seat,0),pt(0,top,reach)]
        if(kind==='rice'||kind==='fast')
          for(const j of [-1,1])for(const k of [-1,1])probes.push(pt(.176*j,top,reach+.104*k))
        p.points=probes
        p.probes=probes.map(point=>new T.Ray(point.clone().add(new T.Vector3(0,.034,0)),new T.Vector3(0,-1,0)))
        p.hits=probes.map(()=>false)
        p.head=pt(0,1.224,.13)
        p.torso=pt(0,.934,.045)
        p.id=id
        const key=at(cell(x),cell(z))
        if(!bins.has(key))bins.set(key,[])
        bins.get(key).push(p)
        for(let i=0;i<id;i++){
          const u=list[i]
          if(Math.hypot(u.x-x,u.z-z,u.y-y)<.51)issues.push({id,other:i,kind,reason:'spacing'})
        }
      }
      const tri=new T.Triangle(),{a,b,c}=tri,out=new T.Vector3()
      for(const obj of model.children){
        if(!obj.isMesh||obj.isInstancedMesh||obj.renderOnly||/terrain|Wayfinding|sprig/.test(obj.name))continue
        const pos=obj.geometry.attributes.position,ix=obj.geometry.index?.array
        if(!ix)continue
        for(let i=0;i<ix.length;i+=3){
          a.fromBufferAttribute(pos,ix[i]);b.fromBufferAttribute(pos,ix[i+1]);c.fromBufferAttribute(pos,ix[i+2])
          const lo=Math.min(a.y,b.y,c.y),hi=Math.max(a.y,b.y,c.y)
          if(hi<54.57||lo>93.39)continue
          const l=Math.min(a.x,b.x,c.x)-.771,r=Math.max(a.x,b.x,c.x)+.771,
            n=Math.min(a.z,b.z,c.z)-.771,f=Math.max(a.z,b.z,c.z)+.771
          for(let X=cell(l);X<=cell(r);X++)for(let Z=cell(n);Z<=cell(f);Z++){
            const group=bins.get(at(X,Z))
            if(!group)continue
            for(const p of group){
              const {x,y,z}=p
              if(hi<y+.394||lo>y+1.428||x<l||x>r||z<n||z>f)continue
              if(!p.collision&&((hi>y+1.057&&tri.closestPointToPoint(p.head,out).distanceTo(p.head)<.153)||
                 (hi>y+.805&&tri.closestPointToPoint(p.torso,out).distanceTo(p.torso)<.123)))
                p.collision=[obj.name,...out.toArray()]
              if(lo>y+.876||hi-lo>.16)continue
              for(let j=0;j<p.probes.length;j++){
                if(p.hits[j])continue
                if(p.probes[j].intersectTriangle(a,b,c,false,out)&&Math.abs(out.y-p.points[j].y)<(j?.016:.031))
                  p.hits[j]=true
              }
            }
          }
        }
      }
      let points=0
      for(const {x,y,z,id,kind,hits,collision} of list){
        points+=hits.length
        if(collision||hits.includes(false))issues.push({id,x,y,z,kind,collision,hits})
      }
      // Check the total against the 2023 handbook independently of the
      // subset of chairs occupied on a given run.
      const {lowerGrid:[x0,z0,yaw0]}=await import('../src/site.js')
      const sandwiches=list.filter(({x,y,z})=>{
        const i=(x-x0)*Math.cos(yaw0)+(z-z0)*Math.sin(yaw0)
        const j=(z-z0)*Math.cos(yaw0)-(x-x0)*Math.sin(yaw0)
        return Math.abs(y-54.456)<.08&&i>343.58&&i<357.87&&j>-46.03&&j<-40.42
      }).length
      return {points,places:list.length,guests:model.seats.length,issues,sandwiches}
    })
    console.log(stats.guests+' seated, '+stats.places+' places, '+stats.points+' supports, '+stats.issues.length+' issues')
    if(process.argv[3])require('node:fs').writeFileSync(process.argv[3],JSON.stringify(stats))
    for(const issue of stats.issues.slice(0,12))console.log(JSON.stringify(issue))
    assert.ok(stats.guests>0)
    assert.equal(stats.sandwiches,29,'Seats in the 2024 Subway scene')
    assert.equal(stats.issues.length,0)
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
