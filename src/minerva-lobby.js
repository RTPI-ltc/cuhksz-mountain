// Reception and notice screens shown in the college's 生活空间 gallery.
// The two lobbies share a visual vocabulary. Their counter footprints,
// furniture and the placement of the TV wall are estimates.
import {pi,signs} from './site.js'
import {metal,frame,milk} from './envelope.js'
import {room,white} from './community-rooms.js'
import {analogClock} from './sports-fixtures.js'
import {column,beam} from './spatial.js'
import {flax,groundcover} from './border.js'
import {flowers} from './horticulture.js'
import {ochre,finishWall,graphite,tv} from './north-rooms.js'

function display(s,x,z){
  const f=room(s,x,z),{post,q,k}=f
  post(0,0,.833,.486,.007,.11,ink)
  post(0,-.031,.765,.163,.091,2.143,graphite)
  post(0,-.021,.769,.189,.671,2.109,0x16161a)
  const image=k.art.illustration('Minerva · digital board',256,448,(c,w,h)=>{
    const bg=c.createLinearGradient(0,0,w,h)
    bg.addColorStop(0,'#fff8cc');bg.addColorStop(.72,'#b8daf4');bg.addColorStop(1,'#dabbef')
    c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='#38507a';c.font='bold 22px Georgia'
    c.fillText('Warden and Tutors',18,35,w-25)
    for(let i=0;i<6;i++){
      const y=49+66*i,x=i%2?27:184,u=i%2?82:23
      c.fillStyle=i%2?'#7bb8ce':'#72899a';c.fillRect(x,y,42,52)
      c.fillStyle=i%3?'#424f70':'#89648d'
      c.beginPath();c.arc(x+21,y+48,18,pi,2*pi);c.fill()
      c.beginPath();c.arc(x+21,y+18,10,0,pi*2);c.fill()
      c.fillStyle='#44548b';c.fillRect(u,y+4,71,9)
      c.fillStyle='#6f89a1';c.fillRect(u,y+26,122,4);c.fillRect(u,y+36,94,4)
    }
  })
  image([q(-.348,.081,.702),q(.348,.081,.702),q(.348,.081,2.079),q(-.348,.081,2.079)])
}
const ink=0x323132,plum=0x4d3746
function maple(s,x,z){
  const f=room(s,x,z),{k,q}=f
  column(f,0,0,.554,.035,.394,white,16,.603)
  column(f,0,0,.572,.392,.419,0x624c37)
  column(f,0,0,.033,.374,1.331,0x806049,6,.022)
  groundcover(f,0,0,.81,.742,.609,19,.397)
  flax(f,.334,.073,.409,.51)
  flowers(f,-.173,.197,.577,.301,.28,15,[0xf6d0d7,0xfffcff,0xa68eca])
  for(let j=0;j<13;j++){
    const a=j*2.416,r=.404*(.523+j%4*.179),h=1.304+(j*17%7)*.079
    const u=Math.cos(a)*r,v=Math.sin(a)*r
    beam(k,q(0,0,.836),q(u,v,h),.022,.026,0x6b3f25,.009,.01)
    for(let i=0;i<12;i++){
      const d=i*3.716+j,c=d+.776,x=u+.181*Math.cos(d),z=v+.177*Math.sin(d)
      const y=h+.105*Math.sin(j+i*.816)
      const leaf=(a,r,t)=>q(x+Math.cos(a)*r,z+Math.sin(a)*r,y+t)
      for(let m=-1;m<=1;m++){
        const b=c+m*.747
        k.quad(leaf(b,0,.03),leaf(b-.439,.077,.016),leaf(b,.18,-.026),leaf(b+.359,.081,.032),
          [0xc15333,0xdc782c,0xe99d5c,0xbc4836][(i+7*j)%4])
      }
    }
  }
}
export function minervaDesk(g,x,z,yaw=0,H=3.448){
  const s=room(g,x,z,yaw),{post}=s
  const wall=finishWall(s,[0,0],[6.349,0],H,ochre)
  const type={fg:'#432337',serif:true}
  wall.sign(3.135,5.536,1.491,2.167,'Minerva','College',type,.021)
  for(const [u,v,cap,zh] of [[2.729,2.369,'CREATIVITY','创新'],[2.697,1.314,'KINDNESS','仁厚'],
      [5.571,2.407,'DILIGENCE','敬业'],[5.604,1.234,'INCLUSION','包容']]){
    wall.sign(u-.428,u+.478,v,v+.298,cap,zh,{fg:'#584043'},.024)
  }
  analogClock(wall,2.774,3.035,.204)
  tv(s,1.217,.093,2.482,1.372,0,false,'MINERVA')
  maple(s,.789,.932)
  display(s,1.809,.39)
  post(4.146,1.557,3.648,.758,.015,.947,0xba8457)
  post(4.15,1.567,3.77,.805,.934,.999,0xe9bc85)
  post(2.682,.69,.707,1.266,.021,.961,0xd8a56c)
  post(2.681,.691,.784,1.273,.948,.995,0xf0c493)
  s.panel([2.353,1.948],[5.932,1.948],.087,.906,'acousticOak',0xd7b79b)
  post(4.136,1.971,3.407,.031,.079,.134,0xa07953)
  for(const j of signs){
    const u=4.276+j*.801
    post(u,1.422,.209,.223,1.004,1.026,metal)
    post(u,1.492,.041,.045,1.011,1.217,frame)
    post(u,1.521,.587,.059,1.117,1.427,ink)
    post(u,1.557,.176,.02,1.236,1.277,plum)
  }
  for(let i=0;i<3;i++)post(2.643,.671,.447,.271,1+.047*i,1.044+.047*i,[0x856f55,milk,0x89a77b][i])
  post(5.627,1.688,.452,.217,1,1.174,milk)
  s.sign([5.419,1.805],[5.838,1.805],1.015,1.161,'服务台','',{fg:'#4d3941'})
}
