// VR 155, looking from the entry aisle through the historical collection.
// A common strip avoids one texture/draw call per book or photo.
import {site,signs,pi,arc} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {beam,column} from './spatial.js'
import {stocked,casework} from './stocked.js'
import {register,displayBooks} from './retail-counter.js'

const oak=0xda9c57,wood=0xa5643a,walnut=0x714329,iron=0x42332f,light=0xfff3ce
const paper=0xf6e5c4,red=0xb74f41
const hues=[0x996041,0x34574c,0xb47b33,0x9e403a,0xeee0c1,0xd89c76]

function history(f){
  const paint=f.k.art.illustration('Uchiyama · illustrated timeline',1280,304,(c,w,h)=>{
    c.fillStyle='#bf5946';c.fillRect(0,0,w,h)
    let state=1917
    const r=()=>((state=state*16807%2147483647)/2147483647)
    // Composed vignettes of archival books, shop windows and the waterfront.
    for(let j=0;j<5;j++){
      c.save();c.translate(j*256,0)
      c.fillStyle=['#613b31','#895445','#59443c','#75473d','#774034'][j]
      c.fillRect(11,13,234,213)
      c.save();c.beginPath();c.rect(11,13,234,213);c.clip()
      if(j%2===0){
        for(let x=6;x<267;x+=44){
          const H=76+108*r()
          c.fillStyle=['#493731','#a67f67','#7e6054'][Math.floor(r()*3)]
          c.fillRect(x,228-H,43,H)
          for(let y=237-H;y<224;y+=19)for(let v=x+4;v<x+33;v+=10){
            c.fillStyle=r()>.48?'#3e2c2a':'#eaccaa'
            c.fillRect(v,y,6,13)
          }
          c.fillStyle='#e6c49c';c.fillRect(x-2,226-H,47,4)
        }
        if(j===2){
          c.fillStyle='#e8c097';c.fillRect(41,115,167,66)
          c.fillStyle='#291b18';c.font='800 32px serif';c.textAlign='center';c.fillText('内山書店',125,159)
          for(let i=0;i<10;i++)c.fillRect(36+i*19,183,4,46)
        }
      }else{
        c.translate(113,118);c.rotate(.19*(j-2))
        c.fillStyle='#ddbb90';c.fillRect(-62,-102,123,213)
        c.fillStyle='#573124';c.fillRect(-48,-91,4,173)
        c.font='700 28px serif'
        const title=j===1?'文學叢書':'書店往事'
        for(let i=0;i<4;i++)c.fillText(title[i],-9,i*33-42)
      }
      for(let i=0;i<2200;i++){
        c.fillStyle=r()>.54?'#26161459':'#f4dcc845'
        c.fillRect(256*r(),222*r(),r()*3,2.5)
      }
      c.restore()
      c.fillStyle='#ffe8c1';c.font='700 18px serif'
      c.fillText(['上海','书与人','内山書店','百年','深圳'][j],18,252)
      for(let i=0;i<3;i++)c.fillRect(21,263+i*9,i!==2?208:137,3)
      c.restore()
    }
  })
  return (g,i,b=2.742,t=3.659,d=.02)=>{
    const j=i%5/5
    paint([[.004,b],[g.w-.004,b],[g.w-.004,t],[.004,t]].map(([x,y])=>g.l.q(x,d,y)),
      0xffffff,[[j,0],[j+.2,0],[j+.2,1],[j,1]])
  }
}

function bookWall(g,n,band){
  const {w}=g
  g.bar(0,w,-.005,3.721,wood,.398)
  g.bar(0,w,.096,.494,oak,.118,.31)
  stocked(g,.021,w-.021,.492,2.671,true,.411)
  g.bar(0,w,2.679,2.734,oak,.132,.342)
  g.bar(0,w,2.651,2.674,light,.087,.393,light,true)
  for(let i=0;i<n;i++){
    const a=i*w/n,b=a+w/n
    const e=edge(g.l,[a,.421],[b,.421])
    band(e,i+3)
    g.bar(a,a+.047,.023,2.701,oak,.102,.371)
    for(let j=0;j<3;j++){
      const u=a+(j+.34)*(b-a)*.297,h=.51+j*.361
      g.bar(u,u+.247,h,h+.318,hues[(j+i*3)%6],.086,.417)
      g.panel(u+.045,u+.19,h+.206,h+.236,light,.509)
    }
  }
}

function drum(f,band){
  const {k,q,post}=f,x=-3.661,z=-6.553,r=3.222,n=26
  const p=(i,R=r)=>[x+R*Math.sin(2*pi*i/n+.081),z+R*Math.cos(2*pi*i/n+.081)]
  const outer=Array.from({length:n},(_,i)=>p(i,r-.114))
  f.base(outer,-.007,3.718,wood)
  for(const [R,b,t,c] of [[r+.192,0,.043,light],[r+.062,.042,.127,oak],[r+.04,2.617,2.735,oak],
    [r+.019,3.621,3.749,light],[r+.231,3.724,3.793,paper]]){
    f.base(arc(x,z,R,R,0,2*pi,n*2),b,t,c,c,true)
  }
  for(let j=0;j<n;j++){
    const g=edge(f,p(j),p(j+1)),w=g.w
    g.bar(-.007,w+.009,.124,3.686,wood,.112,-.136)
    band(g,j,2.735,3.666,.017)
    g.bar(-.024,.024,.122,2.719,oak,.177,-.146)
    if(j!==1){
      const u=.501+(j%4)*.124
      k.art.put('Teaching D · shelves',[g.l.q(.024,-.019,.128),g.l.q(w-.024,-.019,.128),
        g.l.q(w-.024,-.019,2.632),g.l.q(.024,-.019,2.632)],[[u,.001],[u+.122,.001],[u+.122,.996],[u,.996]],0xffffff,undefined,false)
      for(let t=0;t<7;t++)g.bar(.009,w-.017,.127+.41*t,.158+.41*t,oak,.098,-.061)
      for(let t=j%3;t<6;t+=3){
        const a=.137+.061*((j+t)%4),h=.162+t*.41
        g.bar(a,a+.209,h,h+.302,hues[(t+j)%6],.057,-.012)
        g.panel(a+.049,a+.168,h+.213,h+.241,paper,.052)
      }
      continue
    }
    // Keepsake rack at the centre of the visible arc.
    g.panel(0,w,.118,2.607,0xefd49f,.005)
    g.bar(0,w,2.493,2.626,0x5c8968,.212,.038)
    g.sign(.012,w-.014,2.109,2.425,'文创小铺','',{fg:'#6b3e22',serif:true},.033)
    for(let i=0;i<7;i++)for(let t=0;t<3;t++){
      const u=.048+t*.217,y=.217+i*.246
      g.bar(u,u+.206,y,y+.212,hues[(i+t)%6],.089,.018)
      g.panel(u+.056,u+.152,y+.046,y+.161,light,.109)
      g.bar(u-.013,u+.213,y,y+.034,milk,.031,.119)
    }
    for(const t of signs)g.bar(w*.5+t*.35-.024,w*.5+t*.35+.024,.111,1.971,metal,.171,.104)
    g.bar(.034,w-.042,.066,.137,iron,.526,.087)
  }
  // The blades are ruled directly to the axis of the case. The
  // concrete deck above remains visible between adjacent members.
  for(let i=0;i<144;i++){
    const a=pi*i/72
    const at=(r,y)=>q(x+r*Math.cos(a),z+r*Math.sin(a),y)
    const end=Math.min(4.551,(-11.102-z)/Math.min(-.001,Math.sin(a)))
    beam(k,at(1.026,3.827),at(end,3.827),.039,.107,0xd59a5d,.055,.109)
    if(i%12===0)beam(k,at(3.821,3.841),at(3.821,4.132),.023,.023,iron)
    if(i%9===0){
      const u=x+3.838*Math.cos(a),v=z+3.838*Math.sin(a)
      f.diffuser(u,v,3.583,0,0,3.518,3.426,1.18)
    }
  }
  column(f,x,z,.57,3.735,4.221,wood,18)
}

function display(f){
  const {post}=f
  // Long front table and low stools along its reader side.
  const booth=site(f.k,[...f.p(1.672,-5.198),f.angle+pi/2],f.y())
  for(const x of [-2.328,0,2.328]){
    displayBooks(booth,x,0)
    booth.post(x,.057,2.32,1.213,.692,.793,wood,oak)
    booth.post(x,.572,2.319,.116,.082,.683,oak)
    booth.post(x,.744,2.285,.369,.349,.419,wood,oak)
    for(const t of signs)booth.post(x+t*1.105,.745,.061,.368,.033,.351,wood)
  }
  for(const x of [3.598,5.115])for(const v of [-4.235,-7.683]){
    post(x,v,1.317,3.018,.799,.879,wood,oak)
    for(const m of signs)post(x,v+1.35*m,1.258,.111,.024,.806,wood)
    for(let i=0;i<9;i++){
      const z=v-1.269+i*.309
      post(x-.324,z,.348,.212,.879,1.047,hues[i%6])
      post(x+.142,z,.214,.146,.878,1.261,hues[(i+2)%6])
    }
  }
  // Small book island in the centre of the path toward the light box.
  casework(f,-4.035,-.088,2.227,.777,.758)
  displayBooks(f,-4.038,-.081)
  for(const z of [-4.813,-3.844,-2.876])displayBooks(f,-10.785,z)
  casework(f,-10.281,-9.697,4.144,.773,1.221)
  for(const [x,z,a] of [[-3.974,1.862,0],[2.001,1.51,0],[3.146,-1.167,pi/2]]){
    const table=site(f.k,[...f.p(x,z),f.angle+a],f.y())
    casework(table,0,0,1.817,.759,x>3?.743:1.01)
    for(let i=0;i<6;i++){
      const u=-.741+i*.294
      const h=x>3?.74:1.004
      table.post(u,0,.238,.206,h,h+.308,hues[i%6])
      table.post(u,.055,.195,.129,h+.267,h+.297,paper)
    }
  }
  // Curved, ribbed checkout. A pair of low trays faces the central aisle.
  const till=arc(5.182,2.207,2.032,1.324,0,2*pi,32)
  f.base(till,.012,1.012,0x837366,0xc5b4a2)
  f.base(arc(5.182,2.207,2.116,1.405,0,2*pi,32),1.009,1.104,0xe9e0cf,0xf6f0e2)
  register(site(f.k,[...f.p(3.714,2.237),f.angle+pi/2],f.y()),0,0,1.105)
  for(let i=0;i<4;i++)post(4.113+i*.284,1.331,.211,.168,1.104,1.316,hues[i])
}

export function collection(f){
  const band=history(f),{post}=f
  bookWall(edge(f,[6.562,-11.091],[6.562,2.961]),13,band)
  bookWall(edge(f,[-12.548,-11.077],[6.198,-11.077]),17,band)
  drum(f,band)
  display(f)
  for(const [i,x,z,a] of [[0,3.197,-3.541,pi/2],[1,1.377,-5.536,0],[2,-7.62,-5.518,0]]){
    const g=edge(f,[x-.361*Math.cos(a),z-.361*Math.sin(a)],[x+.361*Math.cos(a),z+.361*Math.sin(a)])
    g.bar(.001,.721,2.104,3.829,i===1?red:milk,.026)
    for(const m of signs)post(x+m*.322*Math.cos(a),z+m*.322*Math.sin(a),.012,.012,3.758,4.202,iron)
    g.panel(.032,.691,2.168,2.852,i%2?0x654133:0x523668,.036)
    g.sign(.134,.52,2.906,3.781,['百年书店','人文社科','以书会友'][i],'',
      {vertical:true,fg:'#432d24',serif:true},.042)
  }
}
