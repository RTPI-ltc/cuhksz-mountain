// Bind the film controls with the page, even while the 3D files are loading.
{
const $=id=>document.getElementById(id)
const film=$('film'),player=film.querySelector('video')
const filmSwitch=$('filmSwitch'),filmSave=film.querySelector('[download]')
function chooseFilm(tall){
  const next=tall?'横屏':'竖屏'
  const url=tall?player.dataset.tall:player.dataset.wide
  film.classList.toggle('tall',tall)
  filmSwitch.textContent='切'+next
  filmSwitch.setAttribute('aria-label','切换到'+next+'版')
  filmSave.href=url
  filmSave.download='山间速递-'+(tall?'竖屏':'横屏')+'.mp4'
  player.poster=tall?player.dataset.portrait:player.dataset.poster
  player.preload='auto'
  player.src=url
}
$('play').onclick=()=>{
  // Decide when opened so that the page never preloads either movie.
  if(!player.hasAttribute('src'))chooseFilm(innerHeight>innerWidth)
  film.showModal()
  player.play().catch(()=>{})
}
filmSwitch.onclick=()=>{
  const playing=!player.paused,position=player.ended?0:player.currentTime
  const speed=player.playbackRate
  player.pause()
  chooseFilm(!film.classList.contains('tall'))
  // Setting currentTime before metadata is loaded establishes the target
  // start position. It also survives rapid changes of orientation.
  if(position>0)player.currentTime=position
  player.playbackRate=speed
  if(playing)player.play().catch(()=>{})
}
film.oncancel=film.onclose=()=>player.pause()
film.querySelector('.close').onclick=()=>film.close()
film.onclick=e=>{if(e.target===film)film.close()}
}
