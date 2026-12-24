// Generate a silent, continuous demo of each route with a synchronised plan.
// Usage: node tools/render-walk.cjs preview folder [parceltea pizza wind]
//        node tools/render-walk.cjs movie tour.mp4 [parceltea pizza wind]
const {chromium}=require('playwright')
const {spawn}=require('node:child_process')
const {once}=require('node:events')
const fs=require('node:fs'),path=require('node:path')
const mode=process.argv[2]||'preview'
const movie=mode==='movie'
const output=process.argv[3]||(movie?'upper-walk.mp4':'walk-previews')
const ids=process.argv.slice(4)
const root=process.env.CAMPUS_URL||'http://127.0.0.1:8764/'
if(!['preview','movie'].includes(mode))throw Error('Unknown mode')
if(!ids.length)ids.push('parceltea','pizza','wind')
if(!movie)fs.mkdirSync(output,{recursive:true})
function encoder(){
  const child=spawn(process.env.FFMPEG||'ffmpeg',[
    '-y','-hide_banner','-loglevel','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','-',
    '-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-an','-c:v','libx264','-threads','6',
    '-preset','medium','-crf','19','-maxrate','4750k','-bufsize','7200k','-movflags','+faststart',output
  ],{stdio:['pipe','ignore','inherit']})
  return child
}
;(async()=>{
  const b=await chromium.launch({channel:'chrome',args:['--enable-gpu',...(process.platform==='darwin'?['--use-angle=metal']:[])]})
  const ff=movie?encoder():null
  let frames=0
  try{
    const p=await b.newPage({viewport:{width:1376,height:1080}})
    p.on('pageerror',e=>console.error(e.message))
    await p.goto(new URL('tools/render.html?people',root).href)
    await p.waitForFunction(()=>window.ready,null,{timeout:64000})
    for(const id of ids){
      await p.evaluate(async key=>{
        const {guideFilm}=await import('./tools/walk-film.js')
        window.trip=guideFilm(key,window)
        window.encode=(movie)=>{
          while(true){
            const s=trip.frame()
            const f=Math.round(s.time*30)
            if(movie||s.change||s.done||f%60===0){
              const frame=s.render(movie?1:.5)
              let image=frame
              if(!movie){
                image=document.createElement('canvas')
                image.width=960;image.height=540
                image.getContext('2d').drawImage(frame,0,0,960,540)
              }
              return {label:s.name,done:s.done,f,changed:s.change,file:image.toDataURL('image/jpeg',movie?.96:.92)}
            }
          }
        }
      },id)
      console.log(id,'starts',frames)
      for(;;){
        const {label,done,f,changed,file}=await p.evaluate(movie=>window.encode(movie),movie)
        if(!file.startsWith('data:image/jpeg;base64,'))throw Error('Frame capture failed')
        const data=Buffer.from(file.split(',')[1],'base64')
        if(changed||done||f%300===0)console.log(id,f,(f/30).toFixed(2),label)
        if(ff){
          if(!ff.stdin.write(data))await once(ff.stdin,'drain')
        }else fs.writeFileSync(path.join(output,id+'-'+String(f).padStart(4,'0')+'.jpg'),data)
        if(done){frames+=f;break}
      }
      await p.evaluate(()=>trip.reset())
    }
    if(ff){
      const exited=once(ff,'exit')
      ff.stdin.end()
      if((await exited)[0])throw Error('Video encode failed')
    }
    console.log(frames+' frames · '+(frames/30).toFixed(2)+' s')
  }finally{
    if(ff&&!ff.stdin.writableEnded)ff.stdin.end()
    await b.close()
  }
})().catch(e=>{console.error(e);process.exitCode=1})
