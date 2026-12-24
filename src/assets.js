// Match the link URL (including its revision) so a preload never causes
// a second transfer. Standalone render and audit pages omit the links.
export function dataURL(name){
  if(typeof __CAMPUS_FILES__!=='undefined')return __CAMPUS_FILES__[name]
  const file='data/'+name
  const link=document.querySelector('link[rel="preload"][href^="'+file+'?"]')
  if(link)return link.href
  const sources=document.getElementById('entry')?.dataset.sources?.split(' ')
  return sources?.find(url=>url.startsWith(file+'?'))||'./'+file
}

// Sharing an offline view should never copy a private filesystem path.
export function shareURL(){
  return location.protocol==='file:'?'https://rtpi-ltc.github.io/cuhksz-mountain/'+location.hash:location.href
}
