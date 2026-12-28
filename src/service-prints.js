// Original lettering and graphic layouts from the 2025 campus tour.
// Do not publish a guessed price list, working code or contact details.
function cloth(c,x,y,s,tint){
  c.save()
  c.translate(x,y);c.scale(s,s)
  c.fillStyle=tint
  c.beginPath()
  for(const [u,v] of [[-14,-16],[-6,-20],[-3,-14],[4,-14],[7,-20],[14,-16],[22,-4],[14,1],[12,-5],[12,18],[-12,18],[-12,-5],[-14,1],[-22,-4]])c.lineTo(u,v)
  c.fill()
  c.restore()
}

function laundryMark(c,x,y,r){
  c.save()
  c.translate(x,y);c.scale(r/100,r/100)
  c.strokeStyle='#438b2b';c.lineWidth=14
  c.beginPath();c.arc(0,0,88,Math.PI*.968,Math.PI*1.985);c.stroke()
  for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(-70+38*i,4);c.lineTo(-34+38*i,-47);c.lineTo(-13+38*i,-18);c.stroke()
  }
  c.strokeStyle='#1c4579';c.lineWidth=16
  for(let i=0;i<3;i++){
    const v=27+i*23,u=85-i*14
    c.beginPath();c.moveTo(-u,v+6);c.bezierCurveTo(-u*.58,v-7,u*.41,v+4,u,v-9);c.stroke()
  }
  c.restore()
}

function label(c,x,y,sz,wide){
  c.textAlign='center';c.fillStyle='#183262';c.font='900 '+sz+'px sans-serif'
  c.fillText('美家洁洗衣',x,y,wide)
  c.font='bold '+.348*sz+'px sans-serif'
  c.fillText('M E I  J I A  J I E  L A U N D R Y',x,y+.53*sz,wide)
}

function front(c,w,h){
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,'#8ec8d6');g.addColorStop(.56,'#bbe8f7');g.addColorStop(1,'#d5f9ff')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  laundryMark(c,151,121,91)
  label(c,531,142,99,502)
}

function counter(c,w,h){
  c.fillStyle='#ddeeed';c.fillRect(0,0,w,h)
  laundryMark(c,61,73,41);label(c,208,79,42,211)
  for(const [j,ch] of [...'增值服务'].entries()){
    const x=418+j*75
    c.fillStyle='#197579';c.beginPath();c.arc(x,63,32,0,2*Math.PI);c.fill()
    c.fillStyle='#fff';c.textAlign='center';c.font='bold 36px sans-serif';c.fillText(ch,x,76)
  }
  const names=['衣物护理','家纺清洗','衣物换季','洗护服务','鞋靴清洁','衣物保养','皮具护理','箱包清洁','干洗护理','服装整烫']
  for(const [j,title] of names.entries()){
    const x=26+j%2*365,y=122+58*Math.floor(j/2)
    c.fillStyle=['#30368d','#38835a','#297fb5','#314391','#c3523c','#89438b','#118880','#2784a0','#148b9e','#273e97'][j]
    c.beginPath();c.roundRect(x,y,347,44,22);c.fill()
    c.font='bold 23px sans-serif';c.fillStyle='#fff';c.textAlign='left';c.fillText(title,x+22,y+31)
    for(let i=0;i<4;i++)c.fillRect(x+148+43*i,y+22,32,3)
  }
}

function display(c,w,h){
  c.fillStyle='#e5f3ff';c.fillRect(0,0,w,h)
  for(let m=0;m<3;m++){
    const x=m*256
    c.fillStyle='#3164a9';c.fillRect(x,0,255,57)
    c.font='bold 28px sans-serif';c.fillStyle='#fff';c.textAlign='center'
    c.fillText(['衣物清洗','美家洁洗衣','家居洗护'][m],x+128,39)
    c.fillStyle='#5f7985'
    for(let i=0;i<12;i++){
      const y=62+i*25
      c.fillStyle=i%2?'#d3e1fa':'#eff4ff'
      c.fillRect(x,y,255,24)
      c.fillStyle='#627890'
      for(let j=0;j<3;j++){
        c.fillRect(x+6+83*j,y+12,31+(i*13+j*18)%24,5)
        c.fillRect(x+69+83*j,y+12,11,5)
      }
    }
  }
}

function advert(c,w,h){
  const g=c.createLinearGradient(0,0,0,h)
  g.addColorStop(0,'#ffedf0');g.addColorStop(.55,'#edb2c7');g.addColorStop(1,'#fff3ed')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(const [x,y,r] of [[343,29,46],[393,116,23],[34,532,32],[429,574,72],[81,606,27]]){
    for(let j=0;j<7;j++){
      const a=2.4*j
      c.fillStyle=j%2?'#bd255c':'#e24579'
      c.beginPath();c.ellipse(x+.68*r*Math.cos(a),y+.68*r*Math.sin(a),.77*r,.42*r,a,0,2*Math.PI);c.fill()
    }
  }
  laundryMark(c,42,49,23);label(c,128,56,24,144)
  c.textAlign='center'
  c.fillStyle='#cb3566';c.fillRect(27,104,w-54,85)
  c.fillStyle='#fff5ea';c.font='bold 55px serif';c.fillText('女神节美礼',w*.5,167)
  c.fillStyle='#752340';c.font='bold 22px sans-serif';c.fillText('2025.3.8   —   3.31',w*.5,222)
  for(let i=0;i<2;i++){
    const y=246+i*86
    c.fillStyle='#e67191';c.fillRect(22,y,127,68)
    c.fillStyle='white';c.font='23px sans-serif';c.fillText('活动'+(i?'二':'一'),85,y+42)
    c.fillStyle='#853857'
    for(let j=0;j<3;j++)c.fillRect(169,y+12+j*18,231-31*j,6)
  }
  c.fillStyle='#fff5ed';c.fillRect(152,431,126,126)
  cloth(c,215,494,2.37,'#bc4271')
}

function prices(c,w,h){
  c.fillStyle='#fadeda';c.fillRect(0,0,w,h)
  c.fillStyle='#4b3148';c.textAlign='center';c.font='bold 34px sans-serif';c.fillText('Q 发屋',w/2,51)
  c.font='bold 18px sans-serif';c.fillText('QC HOUSE   ·   SERVICE LIST',w/2,81)
  for(let i=0;i<2;i++){
    const x=23+i*241
    c.fillStyle='#6b4756';c.font='bold 20px sans-serif';c.fillText(i?'造型护理':'洗剪吹',x+113,132)
    for(let j=0;j<11;j++){
      const y=165+33*j
      if(i===1&&j>=6)continue
      c.fillStyle=j%3?'#813c55':'#9a575c';c.fillRect(x,y,106+j*91%47,5)
      c.fillRect(x+171,y,42,5)
    }
  }
  c.fillStyle='#327576';c.beginPath()
  for(const [x,y] of [[291,381],[381,381],[381,353],[463,401],[381,449],[381,419],[291,419]])c.lineTo(x,y)
  c.fill()
  c.font='bold 20px sans-serif';c.fillText('Q C   H O U S E',375,501)
}

// A blue hair-style lightbox is visible through the doors in 275f.
// Use a drawn profile, without copying the photograph in the original.
function hairlight(c,w,h){
  const g=c.createLinearGradient(0,0,w,h)
  g.addColorStop(0,'#28275b');g.addColorStop(.53,'#324393');g.addColorStop(1,'#1e2353')
  c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#858ed9';c.beginPath();c.arc(241,251,177,0,Math.PI*2);c.fill()
  const profile=new Path2D('M74 436 Q114 358 223 355 L214 284 Q166 208 238 136 Q357 99 334 200 L329 230 L358 272 L337 278 Q339 346 287 328 Q271 382 335 389 L389 436 Z')
  c.fillStyle='#cadcff';c.fill(profile)
  c.fillStyle='#d6eafa'
  c.fill(new Path2D('M209 344 C86 366 53 185 158 105 Q260 19 372 127 Q342 142 351 167 Q302 173 260 151 Q216 179 239 238 Q192 226 226 275 Z'))
  for(let j=0;j<15;j++){
    c.strokeStyle=j%2?'#92aade':'#a1bce3';c.lineWidth=4
    c.beginPath();c.moveTo(157+4*j,309-j*4)
    c.bezierCurveTo(18+7*j,213-5*j,207,64+4*j,335,112+3*j);c.stroke()
  }
  c.textAlign='center';c.fillStyle='#f3f7ff';c.font='bold 43px sans-serif'
  c.fillText('Q C   H O U S E',w/2,519)
  c.fillRect(87,546,305,2)
  c.font='23px sans-serif';c.fillText('Q 发屋    ·    造型',w/2,602)
}
export function shopPrint(s,name){
  const [W,H,draw]={
    laundry:[864,244,front],services:[768,426,counter],menu:[768,372,display],
    spring:[432,606,advert],salon:[512,596,prices],hairlight:[480,682,hairlight]
  }[name]
  return s.k.art.illustration('North court · '+name,W,H,draw)
}
export function onWall(e,name,x,X,y,Y,d){
  const q=e.l.q
  shopPrint(e.l,name)([q(x,d,y),q(X,d,y),q(X,d,Y),q(x,d,Y)])
}
