// Match the link URL (including its revision) so a preload never causes
// a second transfer. Standalone render and audit pages omit the links.
export function dataURL(name){
  const file='data/'+name
  const link=document.querySelector('link[rel="preload"][href^="'+file+'?"]')
  return link?.href||'./'+file
}
