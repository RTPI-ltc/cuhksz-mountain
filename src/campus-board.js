// Draw the diagram from the same roads and footprints as the scene.
import {pi} from './site.js'

export function guide(k,items,roads,here=0){
  return k.art.illustration('Upper campus · pedestrian map'+(here?' · '+here:''),1280,664,(c,w,h)=>{
    c.fillStyle='#f5f2ec';c.fillRect(0,0,w,h)
    const pt=([x,z])=>[414+x*.404,307+z*.404]
    const path=P=>{
      c.beginPath()
      for(const p of P)c.lineTo(...pt(p))
    }
    c.save();c.beginPath();c.rect(14,19,817,618);c.clip()
    c.fillStyle='#cedcc4';c.fillRect(14,19,817,618)
    for(const p of items.filter(x=>x.kind==='water')){
      path(p.pts);c.fillStyle='#7096ae';c.fill()
    }
    c.lineCap='round'
    for(const r of roads){
      path(r.pts);c.lineWidth=r.width>5?6:2.3;c.strokeStyle='#fffdf7';c.stroke()
    }
    for(const b of items.filter(x=>x.kind==='building'&&!x.background)){
      path(b.pts);c.closePath()
      c.fillStyle=b.zone==='upper'?'#68556a':b.zone==='music'?'#c38a5f':'#788086'
      c.fill();c.strokeStyle='#fefcfb';c.lineWidth=.93;c.stroke()
    }
    c.restore()
    const marks=[['永平书院',-684,-314],['厚含书院',-545,-387],['学勤书院',-483,-188],
      ['书院站',-562,-249],['神仙湖',-697,263],['音乐学院',-266,513],
      ['学生中心',448,-8],['大学图书馆',558,58],['钟楼',294,287],['南大门',847,-218]]
    if(here===3)marks[3]=['上园快递点',-551,-271]
    c.fillStyle='#523257';c.font='bold 39px sans-serif';c.fillText('校园导览',869,67)
    c.font='bold 18px Arial';c.fillText('CAMPUS MAP',872,91)
    for(const [i,[label,x,z]] of marks.entries()){
      const [u,v]=pt([x,z]),Y=137+i*51
      for(const [a,b] of [[u,v],[887,Y]]){
        c.beginPath();c.arc(a,b,i===here?16:13,0,2*pi)
        c.fillStyle=i===here?'#be3838':'#59315d';c.fill();c.fillStyle='#ffffff'
        c.textAlign='center';c.textBaseline='middle';c.font='bold 17px Arial';c.fillText(i+1,a,b)
      }
      c.textAlign='left';c.font='bold 25px sans-serif';c.fillStyle='#423a4a'
      c.fillText(label+(i===here?'  ·  当前位置':''),921,Y+1)
    }
    c.font='15px Arial';c.fillText('© OpenStreetMap contributors',902,638)
  })
}
