import {edge,metal} from './envelope.js'
import {signs} from './site.js'

// One atlas for stocked fridges and the long bookcases, including the
// coloured spines and individual price labels. No shop photos are embedded.
function shelves(g){
  let seed=7643
  const random=()=>{seed=seed*48271%2147483647;return seed/2147483647}
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const colors=['#ded3aa','#664331','#e3ce7c','#7d4341','#a54636','#9a9689','#3d5749','#f3efdd','#5b6898','#f3efe5','#4aa9a4','#d26836']
  const unit=768
  for(let i=0;i<2;i++){
    const off=i*unit
    rect(off,0,unit,512,i?'#514433':'#37494e')
    for(let row=0;row<6;row++){
      const y=83*(row+1)
      rect(off,y,unit,11,i?'#b7814b':'#e3eded')
      rect(off,y+6,unit,4,i?'#835942':'#c98c3d')
      for(let u=off+6;u<off+unit-15;){
        const w=i?7+random()*12:18+random()*17,h=i?43+random()*27:39+random()*31
        const c=colors[Math.floor(random()*colors.length)]
        rect(u,y-h,w,h,c)
        rect(u+1,y-h,w*.097,h,'#ffffff38')
        rect(u+w*.887,y-h,w*.12,h,'#2410104a')
        rect(u+1,y-h*.832,w*.797,i?2:9,random()>.4?'#fef6da':'#333044')
        if(i){
          for(let j=0;j<5;j++)rect(u+w*.33,y-h*.703+4*j,w*.413,2,j%3?'#fcf6e6a1':'#46323675')
          rect(u+w*.19,y-9,w*.6,3,'#f2d8a1')
        }else{
          rect(u+w*.159,y-h-3,w*.69,4,'#dbdad5')
          rect(u+w*.19,y-.491*h,w*.609,h*.217,'#f6e7c3')
          rect(u,y+2,w*.547,5,'#f5f0db')
        }
        u+=w+1.619
      }
    }
    for(let j=0;j<=4;j++)rect(off+j*191,0,8,512,i?'#ce9456':'#3b3939')
  }
}

export function stocked(e,first,last,lo,hi,books,d=.016){
  const {l}=e,k=l.k
  k.art.illustration('Teaching D · shelves',1536,512,shelves)
  const n=Math.ceil((last-first)/3.612)
  for(let i=0;i<n;i++){
    const u=first+(last-first)*i/n,v=first+(last-first)*(i+1)/n
    const h=books?.501:.001
    k.art.put('Teaching D · shelves',[l.q(u,d,lo),l.q(v,d,lo),l.q(v,d,hi),l.q(u,d,hi)],
      [[h,.002],[h+.498,.002],[h+.498,.998],[h,.998]],0xffffff,undefined,false)
  }
}
export function casework(s,x,z,w,d,h,books=true){
  s.post(x,z,w,d,.028,h,books?0xa37751:0x545b60,books?0x78432c:metal)
  for(const m of signs){
    stocked(edge(s,[x-m*w/2,z+m*d/2],[x+m*w/2,z+m*d/2]),.012,w-.012,.144,h-.074,books)
    stocked(edge(s,[x+m*w/2,z+m*d/2],[x+m*w/2,z-m*d/2]),.012,d-.012,.144,h-.074,books)
  }
}
