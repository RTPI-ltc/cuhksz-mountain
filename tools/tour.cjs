// Regenerate the visitor directory from the same renderer and source camera
// order as the site. Optionally save every inspection view to a scratch path.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path')
const root=process.argv[2]||'http://127.0.0.1:8764/'
const scratch=process.argv[3]
const jpgs={home:'home',lower:'lower',lake:'lake',upper:'upper',gate:'gate'}
const full={home:'cover',gate:'diligentia',sign:'sign',court:'court',garden:'garden',
  signlondon:'sign-london',diliaentry:'dili-a',diliblobby:'dili-b',diligentiac:'dili-c',
  conference:'conference',siauditorium:'auditorium',siconcert:'concert',sifoyer:'ic-foyer',
  cx2front:'meeting-ii',cx2401:'meeting-401',cx2101:'meeting-101',cx2lobby:'meeting-lobby',
  sugarden:'sunken-garden',giftshop:'gift-shop',giftshelf:'gift-shelf',subway:'sandwiches',campuscard:'campus-card',
  arcade:'retail-walk',salon:'salon',theplace:'the-place',uchiyama:'uchiyama',bookring:'book-ring',bookcoffee:'book-coffee',
  southaxis:'south-axis',tafront:'teaching-a',tbfront:'teaching-b',tcfront:'teaching-c',tdfront:'teaching-d',
  mushigh:'music-bridge',musdeck:'music-channel',musicpond:'music-water',musleaf:'music-light',
  musfront:'music-dining',musvenue:'music-court',muslawn:'music-lawn',eighth:'eighth',
  eightread:'eighth-a202',eightpiano:'eighth-b202',eighthview:'eighth-front',eightgarden:'eighth-garden',
  qixian:'qi-xian',qixianroof:'qi-xian-roof',
  axis:'axis',axisplan:'axis-plan',wood:'boardwalk',canopy:'music',north:'north',harmoniacourt:'harmonia',
  canteen:'yyr-entry',shxside:'shx-entry',youranju:'dining',shxrice:'shx',studentsteps:'stairs'}
const jpeg=data=>Buffer.from(data.split(',')[1],'base64')

;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const p=await b.newPage()
    p.on('pageerror',console.error)
    await p.goto(root+'tools/render.html')
    await p.waitForFunction(()=>window.ready,undefined,{timeout:45000})
    const ids=await p.evaluate(async()=>{
      const {views,order,positionFor,nearby}=await import('./src/views.js')
      if(new Set(order).size!==Object.keys(views).length)throw Error('Incomplete visitor directory')
      const atlas=document.createElement('canvas')
      const w=268,h=168,cols=12
      atlas.width=w*cols;atlas.height=h*Math.ceil(order.length/cols)
      const ctx=atlas.getContext('2d')
      ctx.imageSmoothingQuality='high'
      const canv=document.querySelector('canvas')
      window.grab=(id,i,large,debug)=>{
        const pose=positionFor(id,1.6)
        if(!pose.every(Number.isFinite)||!nearby(id).every(k=>views[k]))throw Error('Invalid camera '+id)
        window.pose(pose,large?1920:960,large?1200:600)
        ctx.drawImage(canv,w*(i%cols),h*Math.floor(i/cols),w,h)
        let full=large||debug?canv.toDataURL('image/jpeg',large?.934:.889):null
        const small=document.createElement('canvas')
        small.width=w;small.height=h
        small.getContext('2d').drawImage(atlas,-w*(i%cols),-h*Math.floor(i/cols))
        const [x,y,z]=pose
        return {full,thumb:small.toDataURL('image/jpeg',.91),height:y-at(x,z)}
      }
      window.save=()=>atlas.toDataURL('image/webp',.871)
      return order
    })
    if(scratch)fs.mkdirSync(scratch,{recursive:true})
    // Limit individual JPEG exports during local changes. Rebuild
    // the complete atlas so offsets still match the visitor directory.
    const selected=new Set(process.argv.slice(4))
    const save=(key,raw)=>fs.writeFileSync(path.join(__dirname,'..','media',key),jpeg(raw))
    for(const [i,id] of ids.entries()){
      const {full:pic,thumb,height}=await p.evaluate(args=>window.grab(...args),[id,i,!!full[id],!!scratch])
      if(height<1.61)console.log('Close to ground',id,height.toFixed(3))
      if(jpgs[id]&&(!selected.size||selected.has(id)))save(jpgs[id]+'.jpg',thumb)
      if(full[id]&&(!selected.size||selected.has(id)))save(full[id]+'.jpg',pic)
      if(scratch)fs.writeFileSync(path.join(scratch,id+'.jpg'),jpeg(pic))
    }
    save('tour.webp',await p.evaluate(()=>window.save()))
    console.log('Generated',ids.length,'views')
  }finally{await b.close()}
})().catch(error=>{console.error(error);process.exitCode=1})
