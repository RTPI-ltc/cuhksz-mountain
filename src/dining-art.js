// Original low-resolution menu drawings, painted once in the material cache.
const mustard='#f8b937',cream='#fff4d1',charcoal='#263235',lettuce='#7ba43a'
function art(c){
  const oval=(x,y,a,b,tint)=>{
    c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=tint;c.fill()
  }
  const box=(x,y,w,h,color,r=0)=>{
    c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
  }
  const say=(t,x,y,size,tint,align='center')=>{
    c.textAlign=align;c.fillStyle=tint;c.font='700 '+size+'px "PingFang SC",sans-serif';c.fillText(t,x,y)
  }
  const bun=(x,y,r=1)=>{
    c.save();c.translate(x,y);c.scale(r,r)
    oval(3,59,93,17,'#51210836')
    oval(0,45,85,23,'#bf6525')
    oval(0,34,85,22,'#ffd578')
    box(-88,4,176,38,'#5a321f',13)
    for(let j=0;j<16;j++)oval(j*10-74,27+Math.sin(j)*5,9,5,j%2?'#7e3a1a':'#6a3119')
    box(-89,-1,178,18,'#f8a81e',7)
    box(-82,-11,164,15,'#c9462a',7)
    for(let j=0;j<16;j++)oval(j*10-74,-9+6*Math.sin(j*6.93),16,9,j%2?lettuce:'#a1c33d')
    oval(0,-34,85,39,'#e58623')
    oval(0,-41,81,34,'#ffbd52')
    for(let j=0;j<23;j++){
      const a=j*2.391,r=Math.sqrt(j/24)
      oval(70*Math.cos(a)*r,-45+24*Math.sin(a)*r,3.29,1.781,cream)
    }
    c.restore()
  }
  const pie=(x,y,r)=>{
    oval(x,y+8,r,r,'#973714');oval(x,y,r,r,'#db8633')
    oval(x,y,r*.922,r*.922,'#ffdd7a')
    for(let j=0;j<43;j++){
      const a=j*2.391,m=Math.sqrt(j/43)*r*.805
      oval(x+Math.cos(a)*m,y+Math.sin(a)*m,r*(j%2?.091:.053),r*.072,['#c44120',lettuce,'#b23e24','#f4a64d'][j%4])
    }
    c.strokeStyle='#bd6d36';c.lineWidth=2
    for(let i=0;i<8;i++){
      c.beginPath();c.moveTo(x,y);c.lineTo(x+r*Math.cos(i*Math.PI/4),y+r*Math.sin(i*Math.PI/4));c.stroke()
    }
  }
  return {oval,box,say,bun,pie}
}

function menu(c,w,h,kind){
  const {box,say,bun,pie,oval}=art(c)
  c.scale(w/384,h/576)
  const pizza=kind==='pizza',morning=kind==='breakfast',bg=morning?mustard:pizza?'#205343':charcoal
  box(0,0,384,576,bg)
  const color=morning?charcoal:cream
  say(pizza?'现烤比萨':morning?'早安 · 好早餐':'美味汉堡',192,82,47,color)
  say(pizza?'HOT FROM THE OVEN':morning?'A FRESH START':'DELICIOUS BURGERS',192,121,17,color)
  oval(192,301,152,152,morning?'#f9e8c7':pizza?'#0d3023':'#d6933f')
  if(pizza)pie(192,296,134)
  else{
    oval(227,229,87,18,'#99401c')
    box(184,157,81,151,cream,6);box(178,159,94,13,'#f2f2e6',8)
    box(197,207,54,43,'#d03726',5);say('M',224,240,32,mustard)
    if(!morning)for(let j=0;j<8;j++)box(58+9*j,219+23*Math.sin(4*j),7,71,mustard)
    bun(163,331,1.248)
  }
  say(pizza?'La César  乐凯撒':'麦当劳',192,515,32,color)
  box(136,537,112,4,morning?charcoal:mustard)
}

export function foodPoster(e,x,X,y,Y,kind,offset=.049){
  const a=e.l
  a.k.art.illustration('Dining · '+kind,288,432,(g,w,h)=>menu(g,w,h,kind))(
    [a.q(x,offset,y),a.q(X,offset,y),a.q(X,offset,Y),a.q(x,offset,Y)])
}
export function lightbox(e,x,X,y,Y,offset=.102){
  const a=e.l
  a.k.art.illustration('Dining · overhead menu',576,192,(c,w,h)=>{
    const {box,bun,say}=art(c)
    box(0,0,w,h,'#201c18')
    for(const [j,t] of ['香辣鸡腿堡','双层牛肉堡','早餐组合'].entries()){
      const x=96+192*j
      box(x-92,4,184,180,'#342722')
      box(x-79,14,158,27,j===1?'#bd3b1e':mustard)
      say(t,x,35,18,j===1?cream:charcoal)
      bun(x,106,.715)
      box(x-61,170,122,3,mustard)
    }
  })([a.q(x,offset,y),a.q(X,offset,y),a.q(X,offset,Y),a.q(x,offset,Y)])
}
