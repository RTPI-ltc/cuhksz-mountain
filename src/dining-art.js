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

// Campus shop pillar, VR 277r. The pairing of eight breakfast items
// and a drawing of the college is specific to this location.
function pillarMenu(c,kind){
  const {box,oval,bun,say}=art(c)
  const coffee='#3e231c',red='#c03427'
  const wash=c.createLinearGradient(0,0,104,576)
  wash.addColorStop(0,'#ffdb65');wash.addColorStop(.68,'#f6b230');wash.addColorStop(1,'#ed9d1e')
  box(0,0,384,576,wash)
  if(kind==='college'){
    say('在深圳，每一份热爱',192,65,27,coffee)
    say('都有回响',192,105,24,coffee)
    const sky=c.createLinearGradient(0,152,0,576)
    sky.addColorStop(0,'#fff1cd');sky.addColorStop(1,'#96cbba')
    for(let j=0;j<7;j++)oval(65*j,242+50*Math.sin(j*3.121),81,56,sky)
    box(0,240,384,336,sky)
    // The red square, dorm windows, yellow portals and overhead walk.
    c.save();c.translate(51,269);c.transform(1,-.119,.029,1,0,0)
    box(0,0,262,163,'#344043')
    for(let i=0;i<4;i++){
      box(0,41*i,262,8,'#faf3dc')
      for(let j=0;j<10;j++){
        box(6+j*26,8+41*i,4,35,'#ece5cb')
        box(11+j*26,9+41*i,11,16,'#86b0a6')
        box(12+j*26,11+41*i,3,14,'#495d62')
      }
    }
    box(82,83,103,82,'#f8ce56')
    box(99,102,68,61,'#30494c')
    box(0,164,282,18,'#b2604b')
    box(80,183,130,8,'#a34937')
    box(23,-31,139,30,'#764332')
    say('學 勤 書 院',91,-9,16,'#fff7d9')
    c.restore()
    for(const [x,y,r] of [[42,241,29],[340,255,38],[59,451,43],[333,427,21]]){
      box(x-3,y,6,r*1.4,'#574934')
      oval(x,y,r,r*1.19,'#35634f');oval(x-8,y-3,r*.74,r,'#6b9673')
    }
    for(const [x,y,r] of [[264,164,22],[132,211,13]]){
      oval(x,y,r,r*1.18,red);oval(x,y,r*.66,r*1.18,'#fff3df')
      oval(x,y,r*.233,r*1.18,red);box(x-5,y+r+8,11,9,'#473e33')
    }
    // Cropped outlined arches at the foot of the campus illustration.
    c.strokeStyle='#c48e1a';c.lineWidth=17
    c.beginPath();c.moveTo(132,589);c.bezierCurveTo(177,393,252,403,244,557)
    c.bezierCurveTo(311,344,385,404,386,583);c.stroke()
    c.strokeStyle='#f8cc50';c.lineWidth=7;c.stroke()
    return
  }
  say('现磨咖啡早餐',192,65,49,coffee)
  say('天天15元',100,111,34,coffee)
  box(201,78,151,37,red,19);say('套餐任选',276,105,21,'#fff6e8')
  for(const [r,col] of [[46,'#d8b056'],[39,'#fff6d6'],[28,'#f4d86b']])oval(84,183,r,r,col)
  say('McCafé',84,190,14,coffee)
  function cup(x,y,r,cold){
    c.save();c.translate(x,y);c.scale(r,r)
    oval(-12,78,67,14,'#56280457')
    const side=c.createLinearGradient(-38,0,43,0)
    for(const [i,l] of ['#8d4915','#ce8534','#efb85a','#efaa44','#894813'].entries())side.addColorStop(i/4,l)
    c.fillStyle=side
    c.beginPath();c.moveTo(-41,-44);c.lineTo(-29,73);c.quadraticCurveTo(0,87,29,73);c.lineTo(41,-44);c.fill()
    for(const [i,r] of [42,40,36].entries())oval(0,-44,r,17-i*2,['#9e620f','#fff5ce',cold?'#3a1b0e':'#603018'][i])
    if(cold)for(let j=0;j<7;j++)box(-33+8*j,-54+Math.cos(j*4)*6,12,9,'#ca875b',4)
    else{
      oval(0,-43,30,11,'#e4ae77');oval(5,-42,20,8,'#ffefd0')
    }
    c.font='italic 900 19px Georgia,serif';c.fillStyle=coffee;c.textAlign='center';c.fillText('McCafé',0,13)
    c.restore()
  }
  for(const [i,[x,y]] of [[238,185],[90,268],[203,341],[56,438]].entries()){
    oval(x+58,y+39,90,17,'#803a1e36')
    bun(x+74,y+1,.576)
    cup(x,y,.867+(i%2)*.124,i%2===0)
  }
  c.font='italic 900 34px Georgia,serif';c.fillStyle=coffee;c.textAlign='right';c.fillText('McCafé',352,505)
  say('麦咖啡',296,541,23,coffee)
}

function menu(c,w,h,kind){
  const {box,say,bun,pie,oval}=art(c)
  c.scale(w/384,h/576)
  if(kind==='morningCoffee'||kind==='college')return pillarMenu(c,kind)
  if(kind==='promoAmber'||kind==='promoRed'){
    const gold=kind==='promoAmber'
    box(0,0,384,576,gold?'#eea334':'#891c12')
    say(gold?'餐点组合':'欢迎光临',192,71,56,'#fff2dc')
    box(24,93,336,68,'#f9e0b4')
    say(gold?'汉堡 · 小食':'麦当劳',192,138,36,'#5d2b14')
    oval(199,399,154,55,'#5d291b')
    box(67,181,84,181,gold?'#8b220e':'#af3b27')
    oval(109,188,41,11,'#fce5b8')
    for(let j=0;j<11;j++)box(200+11*j,194+26*Math.sin(j),12,93,'#f5bf3c')
    bun(211,334,1.185)
    box(0,451,384,125,'#f5e3c5')
    for(let j=0;j<3;j++)box(21,472+j*24,291-(j*37%55),8,'#725141')
    return
  }
  if(kind==='benefits'||kind==='coffeeBoard'){
    const coffee=kind==='coffeeBoard'
    box(0,0,384,576,'#20312f')
    const fade=c.createLinearGradient(0,124,0,576)
    fade.addColorStop(0,'#20312f');fade.addColorStop(1,'#ba8739')
    box(0,124,384,452,fade)
    say(coffee?'早餐时光':'会员礼遇',181,61,40,'#ede0b8')
    for(let i=0;i<2;i++){
      const x=161+i*24,y=175+i*241
      box(x-130,y+54,263,73,'#e5c792')
      box(x-130,y+111,263,35,'#b69260')
      box(x-73,y-52,69,111,i?'#eddfb7':'#c13820',8)
      oval(x-38,y-48,36,13,'#efe4b3')
      oval(x-38,y-48,31,9,i?'#754029':'#251f17')
      if(coffee&&!i)bun(x+58,y+43,.819)
      else{
        box(x+17,y-27,61,103,'#e9d3a6',8)
        oval(x+47,y-27,33,11,'#fff0c4')
        oval(x+47,y-27,28,8,'#4b3121')
      }
    }
    return
  }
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
