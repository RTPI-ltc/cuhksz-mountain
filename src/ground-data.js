import {dataURL} from './assets.js'

// The raster stores first differences of IEEE-754 bit patterns, not
// differences of heights. Restore the original bits even at kerb edges.
export function unpackGround(buffer){
  const bytes=new Uint8Array(buffer),head=new DataView(buffer)
  const [magic,side,trees,g,j]=Array.from({length:5},(_,i)=>head.getUint32(i*4,true))
  const samples=side*side,gridEnd=20+4*samples,rows=gridEnd+20*trees
  if(magic!==0x31444c46||side<2||!trees||bytes.length!==rows+g+j)throw Error('Invalid terrain data')
  const text=new TextDecoder()
  const grid=JSON.parse(text.decode(bytes.subarray(rows,rows+g)))
  if(side!==grid.size+1)throw Error('Grid size mismatch')
  const geo=JSON.parse(text.decode(bytes.subarray(rows+g)))
  function residual(k,n){
    const word=bytes[k]|bytes[k+n]<<8|bytes[k+n*2]<<16|bytes[k+n*3]<<24
    return word>>>1^-(word&1)
  }
  const heights=new Float32Array(samples),bits=new Int32Array(heights.buffer)
  for(let i=0;i<samples;i++){
    const left=i?bits[i-1]:0
    const above=i>=side?bits[i-side]:0
    const diagonal=i>side?bits[i-side-1]:0
    bits[i]=left+above-diagonal+residual(20+i,samples)
  }
  // The planted points are rounded to 0.001 by landscape.py. The build
  // checks every decoded float against the original array before publishing.
  const points=new Float32Array(trees*5)
  for(let j=0;j<5;j++){
    const offset=gridEnd+j*4*trees
    for(let i=0;i<trees;i++)points[i*5+j]=residual(offset+i,trees)/1000
  }
  return [grid,heights,points,geo]
}

async function sourceFile(name){
  const res=await fetch(dataURL(name))
  if(!res.ok)throw Error(name+' '+res.status)
  return name.endsWith('.bin')?new Float32Array(await res.arrayBuffer()):res.json()
}

export async function groundData(){
  const field=document.querySelector('link[data-ground]')
  if(field&&globalThis.DecompressionStream){
    try{
      const res=await fetch(field.href)
      if(!res.ok)throw Error('Terrain request '+res.status)
      const stream=res.body.pipeThrough(new DecompressionStream('gzip'))
      return unpackGround(await new Response(stream).arrayBuffer())
    }catch(error){
      // Old HTML, a stale cache or an interrupted download should not
      // turn an otherwise valid campus into a blank scene.
      console.warn('Loading individual terrain files',error)
    }
  }
  return Promise.all(['grid.json','surface.bin','trees.bin','campus.geojson'].map(sourceFile))
}
