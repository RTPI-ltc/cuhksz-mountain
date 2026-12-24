// Inline only model renders, metadata and local UI. References open on request.
const fs=require('node:fs'),path=require('node:path')
const sections=require('./sections.cjs')
const folder=process.argv[2]||'album-cache'
const output=process.argv[3]||'campus-album.html'
const text=name=>fs.readFileSync(path.join(__dirname,name),'utf8').trim()
const data=JSON.parse(fs.readFileSync(path.join(folder,'cameras.json'),'utf8'))
const {order,list,chapters,routes}=data
if(order.length!==new Set(order).size||order.length!==Object.keys(list).length)throw Error('Missing camera data')
for(const section of sections){
  for(const key of section.keys)if(!list[key])throw Error('Unknown scene '+key)
  for(const k of section.routes)if(!routes.some(route=>route.key===k))throw Error('Unknown tour '+k)
}
const images=order.map(id=>{
  if(!/^[a-z0-9_-]+$/i.test(id))throw Error('Invalid identifier '+id)
  const buffer=fs.readFileSync(path.join(folder,id+'.webp'))
  if(buffer.toString('ascii',8,12)!=='WEBP')throw Error('Invalid WebP '+id)
  return '<script type="application/x-webp" id="pic-'+id+'">'+buffer.toString('base64')+'</script>'
})
const maps=process.argv[4]
const pages=maps?JSON.parse(fs.readFileSync(path.join(maps,'sheets.json'),'utf8')):[]
for(const page of pages){
  if(!/^[a-z]+-\d+\.webp$/.test(page.file))throw Error('Unexpected sheet '+page.file)
  const route=routes.find(r=>r.key===page.key)
  if(!route||!page.hash.startsWith('#'+route.view+'/walk/'+route.key+'/map/'))throw Error('Route mismatch')
  const buffer=fs.readFileSync(path.join(maps,page.file))
  if(buffer.toString('ascii',8,12)!=='WEBP')throw Error('Invalid route WebP')
  images.push('<script type="application/x-webp" id="pic-'+page.file+'">'+buffer.toString('base64')+'</script>')
}
const record=JSON.stringify({...data,sections,pages}).replace(/</g,'\\u003c')
const content=text('layout.html')
  .replace('/* style */',()=>text('style.css'))
  .replace('<!-- renders -->',()=>images.join('\n'))
  .replace('/* state */',()=>'const record='+record)
  .replace('/* viewer */',()=>text('viewer.js'))
fs.writeFileSync(output,content+'\n')
console.log(order.length,'scenes,',chapters.length,'chapters,',Math.round(fs.statSync(output).size/1048576),'MiB')
