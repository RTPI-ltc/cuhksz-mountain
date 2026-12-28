// One shared print sheet for the two retreats. Ink landscapes and the
// woven pattern are drawn here, without embedding any pixels from the tour.
import {pi} from './site.js'
import {beam} from './spatial.js'
const width=1152,height=768
function sheet(c){
  const dot=(x,y,r,color)=>{
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()
  }
  const label=(t,x,y,sz,color='#30261e',vertical=true)=>{
    c.save()
    c.font='bold '+sz+'px STKaiti,KaiTi,"Songti SC",serif'
    c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
    for(const [j,v] of [...t].entries()){
      c.fillText(v,x+(vertical?Math.sin(j*3.62)*sz*.067:j*sz),y+(vertical?j*sz:0))
    }
    c.restore()
  }
  const seal=(x,y,s)=>{
    c.fillStyle='#ac3e2b';c.fillRect(x,y,s,s*1.5)
    c.strokeStyle='#ffe4ba';c.lineWidth=s*.062
    c.strokeRect(x+s*.128,y+s*.117,s*.74,s*1.261)
    label('印',x+s/2,y+s*.812,s*.677,'#ffe4bc')
  }
  const ridge=(x,y,w,h,n)=>{
    for(let j=0;j<3;j++){
      c.beginPath();c.moveTo(x,y)
      for(let i=0;i<=63;i++){
        const p=i/63
        c.lineTo(x+w*p,y-h*(.46+.17*Math.sin(p*14+j+n)+.093*Math.sin(p*32+n)+.058*Math.cos(p*81)-j*.088))
      }
      c.lineTo(x+w,y)
      const ink=c.createLinearGradient(x,y-h*.67,x,y)
      ink.addColorStop(0,'rgba(43,47,40,'+(.36+j*.128)+')')
      ink.addColorStop(1,'rgba(92,71,50,0)')
      c.fillStyle=ink;c.fill()
    }
  }
  // Overlapping circular plaque and clock. The edges are also modelled
  // so the profiles hold up when seen almost edge-on from the door.
  for(const [x,y,r] of [[160,160,150],[440,121,111]]){
    dot(x,y,r+3,'#584739')
    dot(x,y,r,'#f3e4cc')
    c.save()
    c.beginPath();c.arc(x,y,r-2,0,2*pi);c.clip()
    if(x===160){
      ridge(10,170,113,63,6);ridge(180,262,143,79,4)
      label('半日閒',153,83,65)
      seal(207,64,14);seal(86,205,13)
    }else{
      for(let i=0;i<12;i++){
        const a=i*pi/6
        dot(x+96*Math.sin(a),y-96*Math.cos(a),i%3?2:4,'#675347')
      }
      ridge(374,163,94,71,2);label('閑',450,125,27);seal(477,147,8)
      dot(x,y,6,'#4d4436')
    }
    c.restore()
  }
  for(const [j,text] of ['自在','隨心','長樂','清閒'].entries()){
    const x=565+j*143
    c.save();c.translate(x,8);c.beginPath();c.rect(0,0,132,310);c.clip()
    const wash=c.createLinearGradient(0,0,65,304)
    wash.addColorStop(0,j===2?'#dc9c8d':'#e1c8bb')
    wash.addColorStop(.29,'#efddd7');wash.addColorStop(.9,'#f6e7d4')
    c.fillStyle=wash;c.fillRect(0,0,132,310)
    ridge(0,172,138,92,j*2.2)
    ridge(0,308,96,118,j*.67)
    label(text,87,j%2?199:43,59)
    seal(101,j%2?93:174,15)
    for(let i=0;i<23;i++){
      c.fillStyle=i%4?'#594034':'#be6457'
      c.fillRect(10,j%2?9+i*4:191+i*4,3+(i*7)%5,2.4)
    }
    c.restore()
  }
  for(const [j,text] of ['平安喜樂','自在','隨心','長樂'].entries()){
    c.save();c.translate(8+j*246,346)
    c.fillStyle=['#f2dfbe','#f47e23','#1d6648','#275234'][j]
    c.fillRect(0,0,216,216)
    if(!j){
      label(text,35,81,47,'#312525',false);seal(34,112,16)
      for(let i=0;i<3;i++)dot(106+i*33,149-i*8,15,'#e46542')
    }else{
      if(j>1){
        c.fillStyle='#ece6d7';c.fillRect(57,0,104,216)
      }
      label(text,113,66,63);seal(147,150,16)
    }
    for(let i=0;i<28;i++){
      c.fillStyle='#56462737';c.fillRect(i*8,6,4,2);c.fillRect(i*8,209,4,2)
    }
    c.restore()
  }
  c.fillStyle='#bd7a3a';c.fillRect(8,584,672,176)
  for(let i=0;i<21;i++)for(let j=0;j<82;j++){
    const x=14+j*8,y=591+i*8
    c.fillStyle=['#d5aa74','#efc485','#ecc385','#ab713a','#dab376'][(j*23+i*17+i*j)%5]
    if((i+j)%2)c.fillRect(x+1,y-3,6,15)
    else c.fillRect(x-3,y+1,15,6)
  }
  c.fillStyle='#f4eadb';c.fillRect(703,591,123,156)
  ridge(703,711,123,71,11)
  label('心齋',787,612,22);seal(796,654,7)
}
export function retreatPrints(s){
  const print=s.k.art.illustration('Minerva · ink and cane',width,height,sheet)
  return (quad,x,y,w,h)=>{
    const a=x/width,b=1-(y+h)/height,A=a+w/width,B=b+h/height
    print(quad,0xffffff,[[a,b],[A,b],[A,B],[a,B]])
  }
}
export function inkWall(left,right,d,print,inset){
  const plate=(e,x,y,z,w,h,...crop)=>{
    const pt=(u,v)=>e.l.q(x+w*u*.5,z,y+h*v*.5)
    print([pt(-1,-1),pt(1,-1),pt(1,1),pt(-1,1)],...crop)
  }
  for(let i=0;i<4;i++){
    const x=d*[.248,.441,.634,.819][i]
    left.bar(x-.198,x+.198,1.334,2.426,0xd2b493,.016,.014+inset)
    plate(left,x,1.88,.039+inset,.401,1.093,566+i*143,9,130,308)
  }
  const {k,q}=right.l
  for(const [x,y,r,z] of [[d*.457,2.027,.334,.038],[d*.524,2.03,.241,.071]]){
    const p=(i,h)=>q(x+r*Math.sin(pi*i/20),h,y+r*Math.cos(pi*i/20))
    for(let i=0;i<40;i++)k.quad(p(i,0),p(i+1,0),p(i+1,z),p(i,z),0x644c38)
  }
  plate(right,d*.457,2.027,.04,.694,.694,3,3,314,314)
  plate(right,d*.524,2.03,.074,.505,.505,322,3,236,236)
  for(const [a,l] of [[5.8,.108],[2.12,.174]]){
    beam(k,q(d*.524,.081,2.03),q(d*.524+l*Math.sin(a),.081,2.03+l*Math.cos(a)),.006,.009,0x413d37)
  }
}
