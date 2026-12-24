// Lossless transport for the DEM, planting records and campus polygons.
// Keep the editable source files, including the original GeoJSON, public.
import {readFileSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {deepStrictEqual,ok} from 'node:assert'
import {unpackGround} from '../src/ground-data.js'

export const sources=['grid.json','surface.bin','trees.bin','campus.geojson'].map(name=>'data/'+name)
export function packGround(){
  const originals=sources.map(file=>readFileSync(file))
  const [grid,surface,planting,geo]=originals
  const side=JSON.parse(grid).size+1,trees=planting.length/20
  const n=side*side
  ok(Number.isInteger(trees)&&surface.length===4*n)
  const raw=Buffer.alloc(20+surface.length+planting.length+grid.length+geo.length)
  const words=[0x31444c46,side,trees,grid.length,geo.length]
  words.forEach((word,i)=>raw.writeUInt32LE(word,4*i))
  function put(k,stride,d){
    const word=d<<1^d>>31
    for(let i=0;i<4;i++)raw[k+i*stride]=word>>>(8*i)
  }
  const bits=i=>i<0?0:surface.readInt32LE(4*i)
  for(let i=0;i<n;i++){
    put(20+i,n,bits(i)-bits(i-1)-bits(i-side)+bits(i-side-1))
  }
  for(let col=0;col<5;col++){
    const base=20+surface.length+col*trees*4
    for(let i=0;i<trees;i++)put(base+i,trees,Math.round(planting.readFloatLE(i*20+col*4)*1000))
  }
  const next=20+surface.length+planting.length
  grid.copy(raw,next)
  geo.copy(raw,next+grid.length)
  const name='ground-'+createHash('sha256').update(raw).digest('hex').slice(0,12)+'.field'
  const verify=data=>{
    const restored=gunzipSync(data)
    ok(raw.equals(restored),'Ground package does not match editable data')
    const result=unpackGround(restored.buffer.slice(restored.byteOffset,restored.byteOffset+restored.byteLength))
    originals.forEach((file,i)=>{
      if(result[i] instanceof Float32Array)ok(file.equals(Buffer.from(result[i].buffer)),'Changed bits in '+sources[i])
      else deepStrictEqual(result[i],JSON.parse(file))
    })
  }
  const payload=gzipSync(raw,{level:9})
  verify(payload)
  console.log(name,originals.reduce((n,b)=>n+b.length,0),'→',payload.length,'bytes')
  return {name,payload,verify}
}
