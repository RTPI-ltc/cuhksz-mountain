// Temporary fabric and paint in the recent college gallery. Keep this
// batch separate from the plain concrete in the earlier street panorama.
import {edge} from './envelope.js'
import {pi} from './site.js'
import {beam,column} from './spatial.js'

function garland(s,a,b,y,count){
  const {k}=s,{l,w}=edge(s,a,b),pitch=w/count
  for(let j=0;j<count;j++){
    const X=pitch*j
    // The fabric gathers at the two pins. Project the lower edge away
    // from the concrete to give the green and gold folds separate shadows.
    const profile=[0,.17,.226,.272,.337,.46,.505,.522]
    const shade=[0x10352c,0xba8949,0x7a502e,0xc18955,0x133931,0x1c4a40,0x112d27]
    const point=(i,p)=>{
      const t=i/12,f=Math.sin(t*pi)**.68
      const depth=.048+f*(.069+.053*Math.sin(p*2.41))
      return l.q(X+pitch*t,depth,y-.036-profile[p]*(.174+.826*f))
    }
    for(let i=0;i<12;i++)for(let p=0;p<profile.length-1;p++)
      k.quad(point(i,p),point(i,p+1),point(i+1,p+1),point(i+1,p),shade[p])
    if(j%4===0)beam(k,l.q(X+.012,.091,y),l.q(X+.016,.094,y-.098),.066,.065,0xc99453)
  }
}
function bunting(s){
  const {k}=s
  // Colour appears to change between photographs. The warm return round
  // the right corner and the fabric are treated as the same edition.
  const spring=0xd7df74
  s.post(33.021,4.419,14.129,.041,.157,5.48,spring)
  for(let i=0;i<8;i++){
    const h=5.486+(30.53-5.486)*i/8
    s.post(30.708,4.524,1.176,.044,h+.018,h+.533,spring)
  }
  for(const x of [38.436,35.832]){
    const dx=x>38?2.122:2.682
    const z=x>38?25.733:25.711
    s.post(x,z,dx,.062,.172,4.674,0xccd965)
  }
  s.post(39.537,26.485,.054,1.536,.167,4.73,0xd2dc7c)
  garland(s,[25.886,4.478],[40.214,4.478],5.531,10)
  garland(s,[40.397,4.478],[40.397,-13.816],5.209,13)
  garland(s,[39.495,25.678],[34.33,25.678],4.79,4)
  garland(s,[39.621,43.196],[39.621,25.743],4.815,12)
  return k.flush('Muse · green and gold entrance bunting')
}
// In DSC01672 the arrival was roped off for an event. Do not turn a
// photograph's temporary queue barrier into a permanent obstacle.
export function drapes(s){
  const {k}=s
  for(const j of [-1,1]){
    const x=45.856,z=15.226+j*2.442
    for(let i=0;i<6;i++){
      const a=z+j*1.04*i
      column(s,x,a,.13,.186,.204,0x423e41,10,.124)
      column(s,x,a,.069,.201,.256,0x4a4441,8,.024)
      column(s,x,a,.022,.249,.978,0x473937,8,.019)
      column(s,x,a,.037,.949,1.012,0xa58b4b,8,.023)
      if(i===5)continue
      const p=t=>s.q(x,a+j*1.04*t,.912-.338*Math.sin(pi*t))
      for(let n=0;n<8;n++)beam(k,p(n/8),p((n+1)/8),.019,.019,0xbd9658)
    }
    const e=edge(s,[35.104,15.226+j*3.726+.394],[35.104,15.226+j*3.726-.394])
    e.bar(.016,.776,.464,4.878,0xf3eccd,.058)
    for(const i of [.039,.711])e.bar(i,i+.023,.568,4.74,0xe7b750,.047,.054)
    // Small, illegible motifs are represented by unlettered bands.
    for(let i=0;i<6;i++)e.bar(.264,.528,1.38+i*.548,1.44+i*.548,0x456054,.025,.061)
    const u=35.264,v=15.226+j*3.726
    column(s,u,v,.352,.283,.647,0xe0d9bf,12,.411)
    column(s,u,v,.449,.658,.761,0xc39758,14,.441)
    column(s,u,v,.36,.761,.978,0x33553e,10,.297)
    for(let i=0;i<8;i++)column(s,u+.25*Math.cos(i*.78),v+.25*Math.sin(i*.78),.089,.872,1.025+i%3*.046,i%2?0xf8ecde:0xe5c985,7,.073)
  }
  const event=bunting(s)
  event.removeFromParent()
  const everyday=bunting(s)
  everyday.periodGeometry=event.geometry
  everyday.edition='Muse drapes'
}
