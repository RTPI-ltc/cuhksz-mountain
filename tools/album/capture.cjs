// Capture each model camera directly. No linked photographs are requested.
// Run from the project root with a local preview server and a scratch folder.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path')
const folder=process.argv[2]||'album-cache'
const base=process.argv[3]||'http://127.0.0.1:8764/'
const selected=new Set(process.argv.slice(4))
const high=new Set(('stationair collegeair diliair teasky parcellane parcellockers parcelroof northfront csky bsky asky servicetrees museplaza upperridge home mountain lake gate court garden sign basket eastgate adminmosaic teastart tealane diligentiatea teabar dilibdoor diligentiafood diligentialg diliburger dilipizza parcelmap stationwind minervasplit minervalift minervab1 wind winddoors nanyang studentsteps canteen youranju studentlanding terrace shxrice library pond lotus pondportal musicpond wood upper lower').split(' '))
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    p.on('pageerror',e=>console.error(e.message))
    await p.goto(new URL('tools/render.html?people',base).href)
    await p.waitForFunction(()=>window.ready,undefined,{timeout:60000})
    const data=await p.evaluate(async()=>{
      const {views,order,chapters,positionFor}=await import('./src/views.js')
      const {cards}=await import('./src/reference-cards.js')
      const {routes}=await import('./src/walk-routes.js')
      const list={}
      for(const [i,[region,chapter,ids]] of chapters.entries()){
        for(const id of ids){
          const [title,label,,,target,keywords]=views[id]
          const card=cards.get(id)
          const photo=card?.shots[card.side]||card?.shots[0]
          list[id]={title,label,keywords,chapter:i}
          if(photo)list[id].reference={name:card.title,side:card.side||0,caption:photo.caption,
            photo:photo.url,details:card.note,source:card.sources?.[0]}
        }
      }
      const scene=document.querySelector('canvas')
      window.albumPhoto=(id,large)=>{
        const pose=positionFor(id,1.6)
        if(!pose.every(Number.isFinite))throw Error('Invalid camera '+id)
        window.pose(pose,large?1440:896,large?900:560)
        return scene.toDataURL('image/webp',large?.88:.81)
      }
      return {list,order,chapters,routes}
    })
    fs.mkdirSync(folder,{recursive:true})
    fs.writeFileSync(path.join(folder,'cameras.json'),JSON.stringify(data))
    let bytes=0,i=0
    const ids=data.order.filter(id=>!selected.size||selected.has(id))
    for(const id of ids){
      const url=await p.evaluate(pair=>window.albumPhoto(...pair),[id,high.has(id)])
      if(!url.startsWith('data:image/webp;base64,'))throw Error('Encoding error '+id)
      const buffer=Buffer.from(url.split(',')[1],'base64')
      if(buffer.length<=900)throw Error('Empty image '+id)
      bytes+=buffer.length
      fs.writeFileSync(path.join(folder,id+'.webp'),buffer)
      if(++i%60===0||i===ids.length)console.log(i+'/'+ids.length,(bytes/1048576).toFixed(1)+' MiB')
    }
  }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
