// Requires a Chrome installation, Playwright, ffmpeg and a local static server.
const { chromium }=require('playwright')
const fs=require('node:fs'),{spawn}=require('node:child_process'),{once}=require('node:events')
const mode=process.argv[2]||'preview'
const file=process.argv[3]||('mountain.'+(mode==='model'?'glb':'mp4'))
const fps=30
async function run(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--disable-background-timer-throttling',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  try{
    const page=await browser.newPage()
    page.on('pageerror',console.error)
    page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,200))})
    await page.goto('http://127.0.0.1:8764/tools/render.html')
    await page.waitForFunction(()=>window.ready,undefined,{timeout:40000})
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
    }else if(mode==='movie'){
      const ff=spawn(process.env.FFMPEG||'ffmpeg',['-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-i',process.argv[4]||'score.wav','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','6','-preset','fast','-crf','17','-maxrate','15M','-bufsize','22M','-c:a','aac','-b:a','224k','-movflags','+faststart','-t','36',file],{stdio:['pipe','ignore','inherit']})
      const exit=once(ff,'exit')
      try{
        for(let i=0;i<36*fps;i++){
          const data=await page.evaluate(t=>window.renderFrame(t),i/fps)
          if(!ff.stdin.write(Buffer.from(data.split(',')[1],'base64')))await once(ff.stdin,'drain')
          if(i%60===0)console.log(i,'/ 1080',new Date().toISOString())
        }
      }finally{ff.stdin.end()}
      if((await exit)[0]!==0)throw new Error('Encoding failed')
    }else{
      const times=process.argv[3]?JSON.parse(process.argv[3]):[1,5.4,8.5,11.8,15,17.6,20.6,23.5,26.4,30,34]
      for(const t of times){
        const data=await page.evaluate(t=>window.renderFrame(t,true),t)
        fs.writeFileSync('test-'+t+'.jpg',Buffer.from(data.split(',')[1],'base64'))
      }
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
