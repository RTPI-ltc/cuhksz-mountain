// Exercise the horizontal extent of furniture and ceiling lights against
// real, perforated floor outlines. Not all floors have plan data. Also
// report overlapping furniture, independent of how desks were oriented.
const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const inside=([x,z],P)=>{
  let v=false
  for(let j=0,i=P.length-1;j<P.length;i=j++){
    const [a,b]=P[i],[c,d]=P[j]
    if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))v=!v
  }
  return v
}
function overlap(A,B){
  let d=Infinity
  for(const P of [A,B])for(let j=0;j<2;j++){
    const [x,z]=P[j],[a,b]=P[j+1],len=Math.hypot(a-x,b-z)
    const project=([u,v])=>((a-x)*u+(b-z)*v)/len
    const p=A.map(project),q=B.map(project)
    d=Math.min(d,Math.max(...p)-Math.min(...q),Math.max(...q)-Math.min(...p))
    if(d<=0)return 0
  }
  return d
}
async function sample(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await browser.newPage()
    p.on('pageerror',console.error)
    await require('./open-studio.cjs')(p,undefined,'?grade')
    return await p.evaluate(async()=>{
      const {ShapeUtils,Vector2,Vector3,Matrix4,Box3}=await import('three')
      const pts=P=>P.map(([x,z])=>new Vector2(x,z))
      // A floor may clear the driveway and still have soil poking up
      // through an interior shelf. Triangulate each registered floor with
      // its holes, then clip to the actual ground mesh. The maximum on
      // each planar fragment necessarily occurs at a clipped vertex.
      // Clip visible patches of landscape planting against the occupied
      // volume. Vertical green walls and pots intentionally use leaf
      // textures as trim. Only actual lawn and hedge tops are tested.
      const covers=[],checked=new Set()
      model.traverse(obj=>{
        // A malformed face can poison an entire batch's bounding sphere
        // even if no walking path or registered desk touches the panel.
        const geom=obj.geometry
        if(obj.isMesh&&geom&&!checked.has(geom)){
          checked.add(geom)
          for(const attr of ['position','normal','uv']){
            const values=geom.attributes[attr]?.array
            if(!values)continue
            for(let i=0;i<values.length;i++){
              const value=values[i]
              if(!Number.isFinite(value))throw new Error('Non-finite '+attr+' in '+obj.name+' at '+i)
              // An omitted depth can put a hexadecimal paint value into
              // the height slot. Such spikes remain finite, yet project
              // through every storey. This includes off-campus scenery.
              if(attr==='position'&&Math.abs(value)>(i%3===1?320:5000))
                throw new Error('Out-of-range coordinate '+value+' in '+obj.name+' at '+i)
            }
          }
        }
        if(!obj.isMesh||!obj.name.endsWith(' · ground')||!['hedge','lawn'].includes(obj.material?.name))return
        const {index,attributes:{position:p}}=obj.geometry
        for(let i=0;i<(index?.count??p.count);i+=3){
          const tri=[i,i+1,i+2].map(k=>new Vector3().fromBufferAttribute(p,index?index.getX(k):k).applyMatrix4(obj.matrixWorld))
          const box=['x','z','y'].map(key=>tri.map(p=>p[key])).flatMap(a=>[Math.min(...a),Math.max(...a)])
          if(box[5]-box[4]>Math.hypot(box[1]-box[0],box[3]-box[2])*.72)continue
          const contains=(P,p)=>P.every(([a,b],j)=>{
            const [c,d]=P[(j+1)%P.length]
            return (c-a)*(p.z-b)-(d-b)*(p.x-a)<=.0001
          })
          const lawn=obj.material.name==='lawn'
          if(!lawn&&model.indoorBeds.some(({y,corners})=>Math.abs(y-box[4])<.002&&tri.every(p=>contains(corners,p))))continue
          covers.push({tri,box,lawn,name:obj.name})
        }
      })
      const planting=[]
      function intersect(i,y,tri){
        const [x,z]=[0,1].map(j=>tri.map(p=>p[j]))
        const a=Math.min(...x),b=Math.max(...x),c=Math.min(...z),d=Math.max(...z)
        const [p,q,r]=tri
        const side=([u,v],[U,V],x,z)=>(U-u)*(z-v)-(V-v)*(x-u)
        const orientation=Math.sign(side(p,q,...r))
        if(!orientation)return
        for(const {tri:t,box:[x,X,z,Z,h,H],name,lawn} of covers){
          if(lawn&&model.rooms[i].landscaped)continue
          if(H<y+.033||h>y+2.819||x>b||X<a||z>d||Z<c)continue
          let poly=t
          for(let j=0;poly.length&&j<5;j++){
            const dist=j===3?p=>p.y-y-.033:j===4?p=>y+2.819-p.y:
              p=>orientation*side(tri[j],tri[(j+1)%3],p.x,p.z)
            const next=[]
            let A=poly.at(-1),da=dist(A)
            for(const B of poly){
              const db=dist(B)
              if((db<0)!==(da<0))next.push(A.clone().lerp(B,da/(da-db)))
              if(db>=0)next.push(B)
              A=B;da=db
            }
            poly=next
          }
          let area=0
          for(let j=2;j<poly.length;j++){
            const {x,z}=poly[0],v=poly[j-1],w=poly[j]
            area+=Math.abs((v.x-x)*(w.z-z)-(w.x-x)*(v.z-z))/2
          }
          if(area>.006)planting.push(['planting',i,name,...['x','z','y'].map(k=>+poly[0][k].toFixed(2)),+area.toFixed(3)])
        }
      }
      let fragments=0
      const terrain=[]
      for(const [i,{outer,holes,y}] of model.rooms.entries()){
        const ring=pts(outer),cuts=holes.map(pts)
        const tris=ShapeUtils.triangulateShape(ring,cuts)
        const all=[ring,...cuts].flat().map(p=>[p.x,p.y])
        let height=-Infinity,peak
        for(const indices of tris){
          const tri=indices.map(j=>all[j])
          intersect(i,y,tri)
          if(!at.drape(tri,tri,0,(poly)=>{
            fragments++
            for(const [x,h,z] of poly)if(h>height){
              height=h
              peak=[+x.toFixed(3),+z.toFixed(3)]
            }
          }))throw Error('Outside terrain grid at deck '+i)
        }
        if(!peak)throw Error('Empty deck '+i)
        if(height>y+.018)terrain.push(['terrain',i,+y.toFixed(3),...peak,+(height-y).toFixed(3)])
      }
      // A tree can clear the slab and still put branches through a window
      // on the next storey. Test the near crown, using inset leaf cards
      // to avoid flagging the transparent border of their alpha texture.
      let crowns=0
      const M=new Matrix4(),point=new Vector3(),box=new Box3()
      const decks=model.rooms.map(({outer,holes,y,landscaped},i)=>{
        const bounds=new Box3()
        for(const [x,z] of outer)bounds.expandByPoint(point.set(x,y+.138,z))
        bounds.max.y=y+2.81
        return {i,bounds,outer,holes,landscaped}
      }).filter(r=>!r.landscaped)
      function contains(p,P){
        let ok=false
        for(let j=0,i=P.length-1;j<P.length;i=j++){
          const [a,b]=P[i],[c,d]=P[j]
          if((b>p.z)!==(d>p.z)&&p.x<a+(p.z-b)*(c-a)/(d-b))ok=!ok
        }
        return ok
      }
      for(const tree of model.children){
        if(!tree.isInstancedMesh||!tree.instanceColor||!tree.designedTree)continue
        const geo=tree.detail?.levels[0]??tree.geometry
        if(!geo.boundingBox)geo.computeBoundingBox()
        const p=geo.attributes.position
        const samples=[]
        for(let i=0;i<p.count;i+=4){
          const a=[0,1,2,3].map(j=>new Vector3().fromBufferAttribute(p,i+j))
          const c=a[0].clone().lerp(a[2],.5)
          samples.push(c,...a.map(v=>v.lerp(c,.283)))
        }
        for(let j=0;j<tree.count;j++){
          tree.getMatrixAt(j,M)
          M.premultiply(tree.matrixWorld)
          box.copy(geo.boundingBox).applyMatrix4(M)
          crowns++
          for(const {i,bounds,outer,holes} of decks){
            if(!box.intersectsBox(bounds))continue
            let hits=0
            for(const v of samples){
              point.copy(v).applyMatrix4(M)
              if(bounds.containsPoint(point)&&contains(point,outer)&&!holes.some(r=>contains(point,r)))hits++
            }
            if(hits){
              const a=M.elements
              planting.push(['tree',i,tree.name,+a[12].toFixed(3),+a[14].toFixed(3),+a[13].toFixed(3),+M.getMaxScaleOnAxis().toFixed(2),hits])
            }
          }
        }
      }
      return {rooms:model.rooms,spans:model.spans,terrain,fragments,planting,crowns,covers:covers.length}
    })
  }finally{await browser.close()}
}
async function main(){
  const {rooms,spans,terrain,fragments,planting,crowns,covers}=await sample()
  const faults=[...terrain,...planting]
  const norm=p=>[p.kind,+p.x.toFixed(3),+p.z.toFixed(3),+p.y.toFixed(3)]
  const seats=p=>!['pier','recess'].includes(p.kind)
  let checked=0,fixtures=0
  for(const [i,p] of spans.entries()){
    if(p.kind==='pier')continue
    const light=p.kind==='recess'
    if(light)fixtures++
    const eligible=rooms.filter(r=>light?Math.abs(r.y-p.y-.35)<.165:Math.abs(r.y-p.y)<.128)
    if(eligible.length){
      const P=p.corners
      const outside=P.some(([x,z],i)=>{
        const [u,v]=P[(i+1)%P.length]
        for(const t of [0,.25,.5,.75]){
          const a=[x+t*(u-x),z+t*(v-z)]
          if(!eligible.some(r=>inside(a,r.outer)&&!r.holes.some(h=>inside(a,h))))return true
        }
        return false
      })
      const near=eligible.some(r=>r.outer.some(([a,b])=>Math.abs(a-p.x)<100&&Math.abs(b-p.z)<100))
      if(near){
        checked++
        if(outside)faults.push(['edge',norm(p)])
      }
    }
    if(light)continue
    for(const [j,q] of spans.entries()){
      if((i>=j&&q.kind!=='pier')||q.kind==='recess'||Math.abs(q.y-p.y)>.169)continue
      if(Math.abs(p.x-q.x)>26||Math.abs(p.z-q.z)>26)continue
      const d=overlap(p.corners,q.corners)
      if(d<=.075)continue
      faults.push(['overlap',norm(p),norm(q),+d.toFixed(3)])
    }
  }
  const result={decks:rooms.length,fragments,covers,crowns,checked,furniture:spans.filter(seats).length,fixtures,faults}
  const summary={...result,faults:faults.length}
  if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(result))
  console.log(summary)
  for(const fault of faults.slice(0,12))console.log(JSON.stringify(fault))
  assert.equal(faults.length,0,'Ground, planting or furniture intersections')
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
