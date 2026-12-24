// Chapter boundaries in the published 30 fps cut. Only offer footage
// for a section the camera actually traverses, in the same direction.
const hall=[23.31,23.31,34.21,51.45]
const marks={
  parceltea:[0,0,6.08,14.81],
  tea:[null,null,8,14.81],
  burger:hall,pizza:hall,
  wind:[64.45,64.45,86.74,100.04,111.87]
}
const starts=[marks.parceltea[0],hall[0],marks.wind[0]]
const $=id=>document.getElementById(id)

export function walkFilm(){
  const button=$('mapClip'),dialog=$('walkFilm'),video=dialog.querySelector('video')
  const chapters=[...$('walkChapters').children]
  let cue
  function highlight(seconds){
    const active=starts.findLastIndex(s=>s<=seconds)
    chapters.forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
  }
  function play(seconds){
    if(!video.hasAttribute('src')||video.error)video.src=dialog.querySelector('a').href
    video.currentTime=seconds
    highlight(seconds)
    video.play().catch(()=>{}) // Native controls remain available if autoplay is blocked.
  }
  function close(){
    if(dialog.open){
      video.pause()
      dialog.close()
    }
  }
  chapters.forEach((b,i)=>b.onclick=()=>play(starts[i]))
  video.ontimeupdate=()=>highlight(video.currentTime)
  $('walkPreview').onclick=()=>{
    dialog.showModal()
    play(0)
  }
  button.onclick=()=>{
    if(cue==null)return
    dialog.showModal()
    play(cue)
  }
  dialog.querySelector('.close').onclick=close
  dialog.oncancel=e=>{e.preventDefault();close()}
  dialog.onclick=e=>{if(e.target===dialog)close()}
  return {
    select(key,index,name,back){
      cue=back?null:marks[key]?.[index]
      button.hidden=cue==null
      button.title=cue==null?'':'从「'+name+'」开始看模型演示'
    },
    close
  }
}
