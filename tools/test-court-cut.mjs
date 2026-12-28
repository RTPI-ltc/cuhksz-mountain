// Compare the subdivided hill to the actual runtime walking surface and
// a strip of paving. The rest of the mountain must retain its original grade.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {PlaneGeometry} from '../vendor/three.core.min.js'
import {refineBank,courtGrade} from '../src/court-cut.js'
import {lingFrame} from '../src/ling-grid.js'
import {museFrame} from '../src/muse-grid.js'
import {terrainPanels} from '../src/grade.js'
const read=file=>readFileSync(new URL('../data/'+file,import.meta.url))
const grid=JSON.parse(read('grid.json')),buf=read('surface.bin')
const H=new Float32Array(buf.buffer,buf.byteOffset,buf.length/4),n=grid.size,N=n+1
const sample=(d,l,r)=>{
  const i=d<l[1]?0:d<l[2]?1:2
  return r[i]+(r[i+1]-r[i])*(d-l[i])/(l[i+1]-l[i])
}
const land=new PlaneGeometry(1,1,n,n)
for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const k=j*N+i
  land.attributes.position.setXYZ(k,sample(i/n,grid.knots,grid.x),H[k],sample(j/n,grid.knots,grid.z))
}
function height(x,z){
  const u=sample(x,grid.x,grid.knots)*n,v=sample(z,grid.z,grid.knots)*n
  const i=Math.floor(u),j=Math.floor(v),k=j*N+i,a=u-i,b=v-j
  return (a+b<=1?H[k]*(1-a-b)+H[k+1]*a+H[k+N]*b:
    H[k+N+1]*(a+b-1)+H[k+N]*(1-a)+H[k+1]*(1-b))
}
const old=land.index.count
refineBank(land,n)
let max=0,probes=0,added=land.index.count/3-old/3,before=0,after=0
function face([a,b,c],dy=0){
  let area=((a[0]-b[0])*(a[2]-c[2])-(a[0]-c[0])*(a[2]-b[2]))*.5
  assert(area<.00001,'reversed face')
  for(const weights of [[.2,.4,.4],[.7,.1,.2],[.1,.8,.1],[.2,.06,.74]]){
    const [x,y,z]=a.map((v,i)=>v*weights[0]+b[i]*weights[1]+c[i]*weights[2])
    const e=Math.abs(y-dy-courtGrade(x,z,height(x,z)))
    max=Math.max(max,e)
    probes++
  }
  return area
}
const p=land.attributes.position,ix=land.index.array
const P=i=>[p.getX(i),p.getY(i),p.getZ(i)]
for(let i=0;i<ix.length;i+=3){
  if(i<old){
    const [x,,z]=P(ix[i])
    if((x<-742||x>-612||z<-240||z>-99)&&(x<-575||x>-482||z<-93||z>0))continue
  }
  const tri=[ix[i],ix[i+1],ix[i+2]]
  if(i<old&&tri.every(k=>k<N*N))continue
  if(i<old)before-=7.5*6.171875/2
  after+=face(tri.map(P))
}
assert(added>0&&added<1400)
assert(Math.abs(before-after)<.02,'surface area mismatch '+[before,after])
const [X,Z,a]=museFrame,c=Math.cos(a),s=Math.sin(a),pt=(u,v)=>[X+c*u-s*v,Z+s*u+c*v]
for(let u=-118;u<=-84;u+=.25)for(let v=-100.41;v<=-58.4;v+=.25){
  const [x,z]=pt(u,v)
  assert(courtGrade(x,z,height(x,z))<87.013)
}
for(let u=-142;u<=-80;u+=.25){
  const [x,z]=pt(u,-106.33)
  assert.equal(courtGrade(x,z,height(x,z)),height(x,z))
}
const strip=[[-121,-104.3],[-121,-98],[-80,-98],[-80,-104.3]]
terrainPanels(grid,H)(strip.map(p=>pt(...p)),strip,.15,(v,uv,t)=>{
  for(const tri of t)face(tri.map(j=>v[j]),.15)
})
const [L,B,b]=lingFrame,Q=(u,v)=>[L+Math.cos(b)*u-Math.sin(b)*v,B+Math.sin(b)*u+Math.cos(b)*v]
for(let u=-31.68;u<1;u+=.175){
  for(let v=-14.05;v<2.5;v+=.169){
    const [x,z]=Q(u,v)
    assert(courtGrade(x,z,height(x,z))<77.445)
  }
  const [x,z]=Q(u,-14.93)
  assert.equal(courtGrade(x,z,height(x,z)),height(x,z))
}
const wall=[[-32.5,-15],[-32.5,1],[3,1],[3,-15]]
terrainPanels(grid,H)(wall.map(p=>Q(...p)),wall,.066,(v,uv,t)=>{
  for(const tri of t)face(tri.map(j=>v[j]),.066)
})
assert(max<.0005,'height mismatch '+max)
console.log({added,probes,worstMillimetres:+(max*1000).toFixed(4)})
