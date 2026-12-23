// Original paper menu and activity board artwork, one material. Names and
// dishes are illustrations, not reproductions of campus advertising.
const key='Dining gallery · menus'
function print(g){
  const disc=(x,y,w,h,c,a=0)=>{
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,Math.PI*2);g.fill()
  }
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  for(let i=0;i<6;i++){
    g.save();g.translate(i%3*256,Math.floor(i/3)*256)
    const clr=['#79342c','#ae4d24','#452f31','#33706b','#3e4e78','#97385b'][i]
    box(0,0,256,256,i<3?clr:'#eadcbf')
    if(i<3){
      for(let n=0;n<9;n++)box(0,10+n*27,256,2,'#ffcc9a33')
      disc(134,143,113,92,'#32232261')
      disc(128,131,113,93,'#c6b8a4')
      disc(128,124,113,91,'#fff5dc')
      disc(128,124,97,77,i?'#954424':'#f6dfab')
      if(i===0){
        for(let j=0;j<140;j++){
          const a=j*2.488,r=Math.sqrt(j/142)
          disc(128+94*r*Math.cos(a),124+76*r*Math.sin(a),3,7,j%3?'#fffadd':'#dec486',a)
        }
        g.save();g.translate(67,93);g.rotate(-.47)
        for(let j=0;j<6;j++){
          const t=j*17
          disc(t,47,17,42,'#86311f',-.05)
          disc(t+3,46,11,35,'#c35930',-.05)
          disc(t+5,44,4,29,'#ffa36a',-.04)
        }
        g.restore()
      }else{
        const col=i===1?'#ffedac':'#d69c5d'
        for(let j=0;j<47;j++){
          g.strokeStyle=col;g.lineWidth=3.8;g.beginPath()
          const v=j*.78
          g.arc(128+39*Math.sin(v),121+26*Math.cos(v*1.29),22+22*Math.sin(j)**2,.2*v,5+v*.2);g.stroke()
        }
        for(let j=0;j<6;j++){
          const x=76+22*j,y=116+Math.cos(j*1.4)*25
          disc(x,y,23,17,i===1?'#dc772b':'#723626',j)
          disc(x-2,y-4,17,13,i===1?'#eeae53':'#aa5836',j)
        }
      }
      for(let j=0;j<7;j++){
        disc(88+55*Math.cos(j*.46),79+18*Math.sin(j*.46),11,21,j%2?'#6f9c32':'#3f762f',j)
      }
      disc(153,156,31,26,'#fffde8')
      disc(155,153,17,16,'#f69b23')
      for(let j=0;j<30;j++)disc(122+70*Math.sin(j*2.3),117+47*Math.cos(j*3.7),3,5,j%2?'#65ab44':'#e94e2e',j*.5)
    }else{
      g.save();g.translate(128,103)
      for(let j=0;j<9;j++){
        g.rotate(.698);disc(0,56,23,46,clr+'b8')
      }
      disc(0,0,16,16,'#eed958');g.restore()
      box(28,220,195,6,clr)
      box(54,235,143,4,clr)
    }
    g.restore()
  }
}
export function poster(s,a,b,c,d,i){
  s.k.art.illustration(key,768,512,print)
  const x=i%3*256,y=Math.floor(i/3)*256
  const uv=(u,v)=>[(x+4+u*248)/768,1-(y+4+v*248)/512]
  s.k.art.put(key,[a,b,c,d],[uv(0,1),uv(1,1),uv(1,0),uv(0,0)],0xffffff,undefined,false)
}
