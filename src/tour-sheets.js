// The camera catalogue and its renderer share this layout. Small sheets
// let the dock fetch only the nearby neighbourhoods at startup.
import {chapters} from './places.js'

export const thumbWidth=268,thumbHeight=168
export const sheets=[]
export const thumbnails=new Map()
for(const [,,ids] of chapters){
  for(let offset=0;offset<ids.length;offset+=24){
    const keys=ids.slice(offset,offset+24)
    const cols=Math.min(keys.length,Math.ceil(Math.sqrt(.68*keys.length)))
    const rows=Math.ceil(keys.length/cols)
    const file=keys[0]+'.webp'
    const sheet={file,keys,cols,rows}
    sheets.push(sheet)
    keys.forEach((id,i)=>thumbnails.set(id,{sheet,x:i%cols,y:Math.floor(i/cols)}))
  }
}
