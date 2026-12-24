// The repository is also the static site. Keep its two entry points and
// shared code in sync without imposing a build step on local contributors.
import {build,transform} from 'esbuild'
import {readFileSync,writeFileSync,readdirSync,mkdirSync,rmSync} from 'node:fs'
import {basename,resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {sheets} from '../src/tour-sheets.js'
import {packGround,sources} from './ground-bundle.mjs'

process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const check=process.argv.includes('--check')
const digest=path=>createHash('sha256').update(readFileSync(path)).digest('hex').slice(0,12)
const thumbs=Object.fromEntries(sheets.map(({file})=>[file,digest('media/tour/'+file)]))
const outdir='build'
const entries={main:'index.html',delivery:'delivery.html'}
const modules=await build({
  entryPoints:Object.keys(entries).map(n=>'src/'+n+'.js'),bundle:true,write:false,metafile:true,
  outdir,entryNames:'[name]-[hash]',chunkNames:'shared-[hash]',splitting:true,format:'esm',
  external:['three','../vendor/OrbitControls.js'],minify:true,charset:'utf8',target:'es2022',
  define:{__CAMPUS_THUMBS__:JSON.stringify(thumbs)},logOverride:{'duplicate-object-key':'error'}
})
const startup=readFileSync('tools/startup.js','utf8')
const player=readFileSync('tools/player.js','utf8')
const terrain=packGround()
const field=outdir+'/'+terrain.name
const revisions=sources.map(file=>file+'?v='+digest(file)).join(' ')
const next=new Map([[field,terrain.payload]])
for(const file of modules.outputFiles){
  if(dirname(file.path)!==resolve(outdir))throw new Error('Unexpected bundle path')
  const path=outdir+'/'+basename(file.path)
  console.log(path,(file.contents.length/1024).toFixed(1)+' KiB')
  next.set(path,Buffer.from(file.contents))
}
for(const [name,html] of Object.entries(entries)){
  const inline=await transform((name==='main'?player+'\n':'')+startup,{
    format:'esm',target:'es2022',charset:'utf8',minify:true
  })
  const src='src/'+name+'.js'
  const [bundle,info]=Object.entries(modules.metafile.outputs).find(([,output])=>output.entryPoint===src)
  const chunks=info.imports.filter(x=>!x.external)
  if(chunks.length!==1)throw new Error('Expected one shared campus chunk for '+src)
  const tag='<script type="module" id="entry" data-source="./'+src+
    '" data-bundle="./'+bundle+'" data-shared="./'+chunks[0].path+
    '" data-field="./'+field+'" data-sources="'+revisions+'">'
  const input=readFileSync(html,'utf8')
  const markers=/<!-- campus:entry -->[\s\S]*?<!-- \/campus:entry -->/
  if(!markers.test(input))throw new Error('Missing entry markers in '+html)
  const page=input.replace(markers,()=>[
    '<!-- campus:entry -->',tag,inline.code.trim(),'</script>','<!-- /campus:entry -->'
  ].join('\n')).replace(/href="(data\/[^"?]+|src\/[^"?]+\.css)(?:\?v=[^"]+)?"/g,
    (_,file)=>'href="'+file+'?v='+digest(file)+'"')
  next.set(html,Buffer.from(page))
}
if(!check)mkdirSync(outdir,{recursive:true})
const old=readdirSync(outdir).filter(name=>/^(?:(?:main|delivery|shared)-[A-Z0-9]{8}\.js|ground-[a-f0-9]{12}\.field)$/.test(name))
for(const [path,contents] of next){
  if(check){
    // Different zlib versions can produce different lossless streams.
    if(path===field)terrain.verify(readFileSync(path))
    else if(!readFileSync(path).equals(contents))throw new Error('Run npm run build to update '+path)
  }else writeFileSync(path,contents)
}
for(const name of old){
  const path=outdir+'/'+name
  if(next.has(path))continue
  if(check)throw new Error('Stale output '+path)
  rmSync(path)
}
