// Inline this module at the end of each page to avoid a bootstrap request.
const {source,bundle,shared,field,sources}=document.getElementById('entry').dataset
const local=['127.0.0.1','localhost','[::1]'].includes(location.hostname)
const params=new URLSearchParams(location.search)
const raw=params.has('source')||(local&&!params.has('bundle'))
// Local editing always reads the loose files. Release pages share one
// cacheable request between the campus walk and the delivery simulator.
const packed=!raw&&field&&globalThis.DecompressionStream
for(const href of packed?[field]:sources.split(' ')){
  const link=document.createElement('link')
  link.rel='preload'
  link.as='fetch'
  link.crossOrigin='anonymous'
  link.href=href
  if(packed)link.dataset.ground=''
  document.head.append(link)
}
async function start(){
  if(raw)return import(source)
  try{
    // Fetch the small page entry while the shared world is in flight.
    // Only evaluate it once that common dependency is available.
    const link=document.createElement('link')
    link.rel='preload'
    link.as='script'
    link.crossOrigin='anonymous'
    link.href=bundle
    document.head.append(link)
    await import(shared)
    return await import(bundle)
  }catch(error){
    // An older cached page may still refer to a file replaced on Pages.
    // Only retry a missing module. Never initialise the interface twice.
    if(!/fetch|importing a module|loading module|module script/i.test(String(error)))throw error
    return import(source)
  }
}
start().catch(error=>{
  console.error(error)
  document.querySelector('#loadtext, #status').textContent='校园程序加载失败，请刷新重试。'
})
