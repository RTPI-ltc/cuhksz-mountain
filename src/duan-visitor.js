// The two yellow window films and the map at the west end of Duan.
// VR 193 f/r shows the street, 288 b the same visitor window from inside.
// Paired panes use a single printed surface. Lettering reads in reverse
// through the actual glass when viewed from the room.
import {pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {groundcover,flax} from './border.js'
import {room,white} from './community-rooms.js'
import {sill,graphite} from './north-rooms.js'

const stone=0x292a2f
function yellow(s,panes,x,X,word=''){
  const e=edge(s,[X,-8.18],[x,-8.18]),{l,w}=e
  sill(e,panes,0,w,.254,3.275,2)
  e.bar(0,w,2.299,2.379,graphite,.155,-.087)
  e.bar(0,w,-.053,.254,stone,.19,-.095)
  e.bar(0,w,3.275,3.739,stone,.19,-.095)
  const decal=s.k.art.illustration('Duan · yellow '+(word||'film'),384,768,(c,W,H)=>{
    const g=c.createLinearGradient(0,0,W,H)
    g.addColorStop(0,'#f0d633');g.addColorStop(1,'#d9b920')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    if(!word)return
    c.translate(W*.49,H*.49);c.rotate(-pi/2)
    c.fillStyle='#fffef3';c.textAlign='center';c.textBaseline='middle'
    c.font='bold 143px Arial,sans-serif'
    c.fillText(word,-47,-67,557)
    c.font='bold 107px Arial,sans-serif'
    c.fillText('ROOM',119,66,358)
  })
  const plain=s.k.art.illustration('Duan · unprinted gold',16,16,c=>{
    c.fillStyle='#e6cb32';c.fillRect(0,0,16,16)
  })
  for(let i=0;i<2;i++){
    const a=i*w/2+.021,b=(i+1)*w/2-.021
    const paint=i===0&&word?decal:plain
    paint([l.q(a,.011,.254),l.q(b,.011,.254),l.q(b,.011,2.306),l.q(a,.011,2.306)])
  }
}
// Replot the same footprints used by the model on this little freestanding
// board. The printed campus plan in the photograph was not legible.
function guide(k,items,roads){
  return k.art.illustration('Upper campus · pedestrian map',1280,664,(c,w,h)=>{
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
    c.fillStyle='#523257';c.font='bold 39px sans-serif';c.fillText('校园导览',869,67)
    c.font='bold 18px Arial';c.fillText('CAMPUS MAP',872,91)
    for(const [i,[label,x,z]] of marks.entries()){
      const [u,v]=pt([x,z]),Y=137+i*51
      for(const [a,b] of [[u,v],[887,Y]]){
        c.beginPath();c.arc(a,b,i?13:16,0,2*pi)
        c.fillStyle=i?'#59315d':'#be3838';c.fill();c.fillStyle='#ffffff'
        c.textAlign='center';c.textBaseline='middle';c.font='bold 17px Arial';c.fillText(i+1,a,b)
      }
      c.textAlign='left';c.font='bold 25px sans-serif';c.fillStyle='#423a4a'
      c.fillText(label+(i?'':'   ·   当前位置'),921,Y+1)
    }
    c.font='15px Arial';c.fillText('© OpenStreetMap contributors',902,638)
  })
}
function mapBoard(s,items,roads){
  const g=room(s,-23.103,-11.007,pi-.371),{q,post}=g
  for(const i of signs){
    post(1.313*i,0,.103,.096,-.17,2.196,metal)
    post(1.313*i,0,.177,.186,-.171,.057,frame)
  }
  post(0,0,2.582,.156,.786,2.191,milk)
  post(0,.082,2.459,.058,.872,2.132,frame)
  guide(s.k,items,roads)([q(-1.193,.118,.906),q(1.193,.118,.906),q(1.193,.118,2.092),q(-1.193,.118,2.092)])
  post(0,0,2.574,.147,2.183,2.407,0x6d2147)
  for(let i=0;i<15;i++)post((i-7)*.171,0,.172,.156,2.38,2.52-.103*((i-7)/7)**2,0x6d2147)
  g.sign([-.973,.083],[.973,.083],2.194,2.441,'香港中文大学（深圳）','THE CHINESE UNIVERSITY OF HONG KONG, SHENZHEN',{fg:'#fffbed',serif:true})
  const X=-25.952,Z=-10.817
  column(s,X,Z,.069,-.058,4.627,metal,10,.049)
  for(const [a,h] of [[.41,4.255],[-.64,3.532]]){
    const u=X+Math.cos(a)*.67,v=Z+Math.sin(a)*.67
    beam(s.k,s.q(X,Z,h),s.q(u,v,h),.051,.051,metal)
    column(s,u,v,.098,h-.179,h,milk)
    column(s,u,v,.074,h-.244,h-.175,graphite)
  }
}
export function westWindows(s,glass,left,items,roads){
  const {post,k}=s
  const wall=(a,b)=>{
    const e=edge(s,[b,-8.184],[a,-8.184])
    e.bar(0,e.w,-.23,4.565,stone,.154,-.107)
    e.panel(0,e.w,-.068,4.557,'basalt',.054,0xbdbdc2)
    e.bar(0,e.w,.01,3.38,0xe9c793,.03,-.133)
  }
  const large=-18.162,small=-15.093
  for(const [x,X] of [[left,-25.524],[-23.721,-21.748],[-19.908,large],
    [small,-14.423],[-12.728,6.602]])wall(x,X)
  for(const [x,X,name] of [[-25.524,-23.721,''],[-21.748,-19.908,'STUDY'],[-14.423,-12.728,'VISITOR']]){
    yellow(s,glass,x,X,name)
    post((x+X)/2,-8.181,X-x+.009,.17,3.271,4.57,stone)
  }
  const overhead=edge(s,[small,-8.184],[large,-8.184])
  overhead.bar(0,overhead.w,3.066,4.564,stone,.293,-.114)
  overhead.bar(-.301,overhead.w+.305,3.079,3.344,milk,1.664,-.177,milk,true)
  for(const x of [.564,1.534,2.515])overhead.l.diffuser(x,.763,3.06,.15,.15,3.19,2.942,.66)
  for(const [a,b] of [[-12.172,-11.039],[-10.717,-9.705],[-4.761,-3.327],[.09,1.247]]){
    const E=edge(s,[b,-8.189],[a,-8.189])
    E.bar(0,E.w,-.022,2.42,frame,.049,.073)
    E.panel(.045,E.w-.045,.025,2.379,0x77767c,.124)
    E.panel(E.w*.485,E.w*.517,.031,2.371,frame,.129)
    E.panel(.128,.395,1.492,1.621,milk,.132)
  }
  for(const x of [-9.933,-2.195,3.074]){
    const E=edge(s,[x+1.001,-8.184],[x-1.001,-8.184])
    E.reveal(.209,1.724,2.559,3.337,.143,0x91a3a9,graphite,2,.103)
  }
  post(-22.77,-9.316,6.664,1.85,-.122,.307,0x9d998e,white)
  post(-22.77,-9.316,6.454,1.64,.309,.339,0x51452f)
  const plant=room(s,0,0,0,.326)
  groundcover(plant,-22.72,-9.284,6.11,1.466,.456,27)
  for(const i of [-1,0,1])flax(plant,-24.306+i*.576,-9.453,.762,.448)
  mapBoard(s,items,roads)
  k.flush('Duan · gold windows, map board and dark plinth')
}
