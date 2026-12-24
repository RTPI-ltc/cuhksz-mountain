// Requires a Chrome installation, Playwright, ffmpeg and a local static server.
const { chromium }=require('playwright')
const fs=require('node:fs'),{spawn}=require('node:child_process'),{once}=require('node:events')
const mode=process.argv[2]||'preview'
const file=process.argv[3]||('mountain.'+(mode==='model'?'glb':'mp4'))
const fps=30
const tall=process.env.FILM_VERTICAL==='1',suffix=tall?'?tall':''
// Both presets use native 1080p frames. Keep download size below 50 MB
// on Pages and leave a higher ceiling for local screening copies.
const screening=process.env.FILM_SCREENING==='1'
const rate=screening?['-crf','17','-maxrate','13M','-bufsize','21M']:['-crf','18','-maxrate','8650k','-bufsize','14M']
const viewport=preview=>{
  const [x,y]=preview?[1152,648]:[1920,1080]
  return tall?{width:y,height:x}:{width:x,height:y}
}
async function run(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',console.error)
    page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
    await page.goto('http://127.0.0.1:8764/tools/render.html'+suffix)
    await page.waitForFunction(()=>window.ready,undefined,{timeout:40000})
    let rider
    async function renderFrame(time,preview=false,at){
      const seconds=at??await page.evaluate(t=>window.rideTime(t),time)
      if(seconds==null)return page.evaluate(([t,v])=>window.renderFrame(t,v),[time,preview])
      if(!rider){
        rider=await browser.newPage({viewport:viewport(preview)})
        rider.on('pageerror',console.error)
        await rider.goto('http://127.0.0.1:8764/tools/ride-film.html'+suffix)
        await rider.waitForFunction(()=>window.ready,null,{timeout:60000})
        if(mode==='movie'){
          const trip=await rider.evaluate(()=>window.inspectTrip())
          const pickup=trip.events.find(([e])=>e==='collected')?.[1]
          const end=trip.events.find(([e])=>e==='delivered')?.[1]
          if(trip.stars!==3||trip.receipt.time.toFixed(1)!=='180.3'||String(trip.code)!=='440'||
            !(pickup>21.8&&pickup<23.1&&end>179.9&&end<180.35))
            throw Error('Replay changed. Check delivery time, bag number and cuts.')
          console.log('Verified replay',trip.events,trip.receipt)
        }
      }
      return rider.evaluate(args=>window.renderRide(args),{seconds,time,preview})
    }
    if(mode==='model'){
      const size=await page.evaluate(bake=>window.exportGlb(bake),process.argv.includes('--bake-trees'))
      fs.writeFileSync(file,'')
      for(let i=0;i<size;i+=1024*1024){
        const data=await page.evaluate(async i=>{
          const part=window.blob.slice(i,i+1024*1024)
          return new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result.split(',')[1]);r.readAsDataURL(part)})
        },i)
        fs.appendFileSync(file,Buffer.from(data,'base64'))
      }
      console.log('Exported GLB',size)
    }else if(mode==='poster'){
      const data=await renderFrame(1.161,false,2.243)
      fs.writeFileSync(file,Buffer.from(data.split(',')[1],'base64'))
    }else if(mode==='movie'){
      const ff=spawn(process.env.FFMPEG||'ffmpeg',['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-i',process.argv[4]||'data/trailer.flac','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','6','-preset','slow',...rate,'-c:a','aac','-b:a','224k','-movflags','+faststart','-t','36',file],{stdio:['pipe','ignore','inherit']})
      const exit=once(ff,'exit')
      try{
        for(let i=0;i<36*fps;i++){
          const data=await renderFrame(i/fps)
          if(!ff.stdin.write(Buffer.from(data.split(',')[1],'base64')))await once(ff.stdin,'drain')
          if(i%60===0)console.log(i,'/ 1080',new Date().toISOString())
        }
      }finally{ff.stdin.end()}
      if((await exit)[0]!==0)throw new Error('Encoding failed')
    }else{
      const times=process.argv[3]?JSON.parse(process.argv[3]):[1,3.6,4.8,7.9,10.1,11.8,13.4,14.9,16.2,17.8,19.19,21,23,24.9,26.5,28.8,30.3,31.7,34]
      for(const t of times){
        const data=await renderFrame(t,true)
        fs.writeFileSync('test-'+t+'.jpg',Buffer.from(data.split(',')[1],'base64'))
      }
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
