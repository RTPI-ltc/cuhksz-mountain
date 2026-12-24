// A self-contained file:// edition. WebGL may not sample textures loaded
// directly from a file URL. Keep the original bytes in the local script,
// where the browser can decode them without a server or security flags.
import {build} from 'esbuild'
import {copyFileSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {basename,dirname,extname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {sources} from './ground-bundle.mjs'
import {sheets} from '../src/tour-sheets.js'

const out=resolve(process.argv[2]||'campus-offline')
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
if(out===process.cwd())throw Error('Use a separate output directory')
const read=file=>readFileSync(file,'utf8')
const dest=file=>{
  const path=resolve(out,file)
  mkdirSync(dirname(path),{recursive:true})
  return path
}
const save=(file,text)=>writeFileSync(dest(file),text)
const mime={'.jpg':'image/jpeg','.png':'image/png','.wav':'audio/wav'}
const files={}
for(const path of [...sources,'data/skylight.volume','data/ride-foley.wav',
  'data/ground.jpg','data/foliage.png','data/glazing.jpg','data/sky.jpg','data/window-prints.jpg','data/wind-prints.jpg']){
  const type=mime[extname(path)]||'application/octet-stream'
  files[basename(path)]='data:'+type+';base64,'+readFileSync(path).toString('base64')
}

// A single classic script supports both pages and includes Three.js. Local
// HTML files cannot depend on cross-file module imports in Chrome.
const code=await build({
  stdin:{contents:`if(document.getElementById('scene')){
    import('./tools/player.js')
    import('./src/main.js')
  }else import('./src/delivery.js')`,resolveDir:process.cwd()},
  alias:{three:resolve('vendor/three.module.min.js')},
  bundle:true,format:'iife',write:false,metafile:true,target:'es2022',charset:'utf8',minify:true,
  logOverride:{'duplicate-object-key':'error'}
})
if(Object.values(code.metafile.outputs).some(output=>output.imports.length))throw Error('Missing runtime dependency')
save('runtime.js','(()=>{const __CAMPUS_FILES__='+JSON.stringify(files)+';\n'+code.outputFiles[0].text+'\n})()')
const needed=new Set(['LICENSE','NOTICE.md','vendor/three-LICENSE','data/CAMPUS-DATA.md','data/campus.geojson',
  'media/cover.jpg','media/film.vtt','media/film.jpg','media/film-vertical.jpg',
  'media/shenxian.mp4','media/shenxian-vertical.mp4','media/upper-walk.mp4'])
for(const {file} of sheets)needed.add('media/tour/'+file)
for(const file of readdirSync('media'))if(file.endsWith('.svg'))needed.add('media/'+file)
for(const page of ['delivery.html','index.html']){
  let html=read(page)
    .replace(/^<link rel="(?:module)?preload"[^>]+>\s*/gm,'')
    .replace(/^<script type="importmap">.*?<\/script>\s*/gm,'')
    .replace(/<!-- campus:entry -->[\s\S]*?<!-- \/campus:entry -->/,'<script src="runtime.js"></script>')
    .replace('href="./" id="exit"','href="./index.html" id="exit"')
    .replace(/\?v=[0-9a-f]+(?=")/g,'')
  if(!html.includes('src="runtime.js"'))throw Error('No entry for '+page)
  for(const [,path] of html.matchAll(/href="(src\/[^"]+\.css)"/g))needed.add(path)
  save(page,html)
}
for(const path of needed)copyFileSync(path,dest(path))
save('打开校园.txt',`神仙岭下  ·  香港中文大学（深圳）3D 校园
山间速递  ·  校园外卖模拟器

解压整个文件夹，使用桌面版 Chrome 打开 index.html。双击地面或按 V 步行。
从「全校导览」选择步行路线，按 G 跟走，按 M 看分层图，进轿厢后选择楼层。
打开 delivery.html 可以直接接单。骑行时按 E 下车，走到指定窗口核对餐袋。
在上园分层图点「看这段」，会从对应路段播放模型演示。另有横屏和竖屏两版宣传片。
请保留文件夹中的内容。校方资料、实景原图、GitHub、独立模型下载和分享链接需要联网。
这是非官方校园模型。建筑细节、室内距离及部分位置为估计，实地请以现场为准。

网页版 https://rtpi-ltc.github.io/cuhksz-mountain/
源码与取材记录 https://github.com/RTPI-ltc/cuhksz-mountain
版权、地图数据与第三方许可见 NOTICE.md 与 LICENSE。
`)
console.log('Campus and delivery simulator ready at '+resolve(out,'index.html'))
