// One mono PCM recording, assembled from short Sound Foley clips.
// Values are start and length in seconds, then relative playback level.
// The single tap and arrival chime share the same handlebar bell.
const cues={
  button:[0,.3,.79],
  stand:[.3,.38,.76],
  lock:[.68,.28,.87],
  bell:[.96,1.56,.64],
  coin:[.96,.187,.32],
  arrival:[1.18,.831,.46],
  buzz:[2.52,.9,.72],
  bag:[3.42,1.6,.87],
  bump:[5.02,.25,.94]
}

export function rideFoley(){
  let ctx,buffer,pending,enabled=false,generation=0
  const sources=new Set()
  function silence(){
    generation++
    for(const source of sources)source.stop()
    sources.clear()
  }
  function enable(value){
    enabled=value
    if(!value)silence()
  }
  const hidden=()=>{if(document.hidden)silence()}
  document.addEventListener('visibilitychange',hidden)
  function unlock(){
    if(!enabled||!window.AudioContext)return
    try{
      ctx??=new AudioContext()
      if(ctx.state==='suspended')ctx.resume().catch(()=>{})
      if(!pending&&!buffer){
        pending=fetch(new URL('../data/ride-foley.wav',import.meta.url))
          .then(r=>r.ok?r.arrayBuffer():Promise.reject())
          .then(bytes=>ctx.decodeAudioData(bytes))
          .then(data=>{buffer=data})
          .catch(()=>{}).finally(()=>{pending=null})
      }
    }catch{}
  }
  function cue(name){
    if(!enabled||!ctx||document.hidden)return
    if(!buffer){
      // A slow first download must never replay a backlog during a ride.
      const epoch=++generation,until=performance.now()+420
      pending?.then(()=>{
        if(buffer&&epoch===generation&&performance.now()<until)cue(name)
      })
      return
    }
    const [offset,duration,level]=cues[name]
    const source=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime
    source.buffer=buffer
    gain.gain.setValueAtTime(0,now)
    gain.gain.linearRampToValueAtTime(level,now+.005)
    gain.gain.setValueAtTime(level,now+duration-.033)
    gain.gain.linearRampToValueAtTime(0,now+duration)
    source.connect(gain).connect(ctx.destination)
    sources.add(source)
    source.onended=()=>{sources.delete(source);source.disconnect();gain.disconnect()}
    source.start(now,offset,duration)
  }
  return {enable,unlock,cue}
}
