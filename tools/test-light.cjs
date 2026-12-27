// Verify that the sparse volume is dense within each bank and seamless.
// Each active cell stores its own copy of each shared border sample.
const assert=require('node:assert/strict')
const raw=require('node:zlib').gunzipSync(require('node:fs').readFileSync(process.argv[2]||'data/skylight.volume'))
const [nx,ny,nz,s,h,d,,n,,,,version]=Array.from({length:12},(_,i)=>raw.readInt16LE(i*2))
assert.equal(version,3)
const cells=nx*ny*nz,size=n**3
const grid=raw.subarray(24,24+4*cells),values=raw.subarray(24+4*cells)
const lamp=(values.length-s*h*d)/2
assert.ok(lamp>0&&lamp%(s*h*n)===0)
const offsets=[0,s*h*d,s*h*d+lamp]
const spans=[s*h*d,lamp,lamp]
for(let bank=0;bank<offsets.length;bank++){
  const active=new Set()
  let pairs=0,edges=0
  const outside=bank?0:255
  function cell(i){
    const p=4*i
    if(!grid[p+3]||bank&&grid[p+3]!==255)return -1
    const b=grid[p]+s/n*(grid[p+1]+h/n*grid[p+2])
    assert.ok(b*size<spans[bank])
    return b*size+offsets[bank]
  }
  for(let i=0;i<cells;i++){
    const a=cell(i)
    if(a<0)continue
    assert.ok(!active.has(a))
    active.add(a)
    for(const [dim,inc,stride,du,dv] of [[nx,1,1,n,n*n],[ny,nx,n,1,n*n],[nz,nx*ny,n*n,1,n]]){
      const index=Math.floor(i/inc)%dim
      const b=index===dim-1?-1:cell(i+inc)
      const start=a+(n-1)*stride
      // A bank can end before the sky data. No neighbouring cell
      // means zero lamp contribution or full daylight, respectively.
      for(const edge of [index&&cell(i-inc)>=0?-1:a,b<0?start:-1]){
        if(edge<0)continue
        for(let x=0;x<n;x++)for(let z=0;z<n;z++){
          if(values[edge+du*x+dv*z]!==outside)throw Error('Exposed seam in bank '+bank+' at cell '+i)
          edges++
        }
      }
      if(b<0)continue
      for(let x=0;x<n;x++)for(let z=0;z<n;z++){
        const j=du*x+dv*z
        if(values[start+j]!==values[b+j])throw Error('Discontinuous bank '+bank+' at cell '+i+' towards '+(i+inc))
        pairs++
      }
    }
  }
  assert.ok(pairs>0&&edges>0&&active.size>0)
  assert.ok(active.has(offsets[bank]+size*(active.size-1)))
  console.log(['sky','neutral','warm'][bank],active.size,'cells,',pairs,'shared values match,',edges,'exposed values match')
}
