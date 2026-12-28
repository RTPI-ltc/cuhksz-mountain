// Paired hanging banners along the Student Centre colonnades. The patterns
// visible in scenes 20 and 21 guide the selection. Tiny emblems and obscured
// banners are approximations. One atlas and two-sided rippled strips.
const key='Covered walk · woven flags'
const order={
  link:[37,36,39,38,16,3,12,17,9,6,2,5,40,41,13,43,22,0,14,8,12,20,15,18],
  library:[13,7,12,4,10,9,3,22,19,8,18,1,17,16,14,5,21,15],
  student:[27,28,25,26,24,24,7,4,15,12,29,10,31,30,33,32]
}
function paint(g){
  const white='#fffbef',red='#ce2333',blue='#152d58',teal='#137452',gold='#ffcf3b'
  function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
  function shape(c,...P){
    g.beginPath();g.moveTo(...P[0]);for(const p of P.slice(1))g.lineTo(...p)
    g.closePath();g.fillStyle=c;g.fill()
  }
  function star(x,y,r,c,n=5){
    shape(c,...Array.from({length:n*2},(_,i)=>{
      const t=i*Math.PI/n,s=i%2?r*.4:r
      return [x+s*Math.sin(t),y-s*Math.cos(t)]
    }))
  }
  function stripes(cols,vert=false){
    cols.forEach((c,i)=>vert?rect(i*144/cols.length,0,144/cols.length+.4,96,c):rect(0,i*96/cols.length,144,96/cols.length+.4,c))
  }
  function british(){
    rect(0,0,72,48,blue)
    for(const [n,c] of [[6,white],[3,red]]){
      shape(c,[0,0],[n,0],[72,48-n],[72,48],[72-n,48],[0,n])
      shape(c,[72,0],[72,n],[n,48],[0,48],[0,48-n],[72-n,0])
    }
    for(const [w,c] of [[13,white],[7,red]]){
      rect(36-w/2,0,w,48,c);rect(0,24-w/2,72,w,c)
    }
  }
  for(let i=0;i<44;i++){
    g.save();g.translate((i%4)*256+8,(i>>2)*176+8)
    g.scale(240/144,160/96)
    g.beginPath();g.rect(0,0,144,96);g.clip()
    const c=[red,blue,'#179eae',white,red,teal,red,blue,red,blue,red,teal,'#167848',white,teal,'#33569e',red,'#247ec5',red,red,red,white,'#00643e',red,'#589fce','#006448',red,red,'#075326',red,blue,red,'transparent',white,white,red,'#066640',red,white,red,blue,red,'#932846',red][i]
    rect(0,0,144,96,c)
    switch(i){
      case 0:rect(62,18,20,60,white);rect(42,38,60,20,white);break
      case 1:rect(44,0,23,96,white);rect(0,35,144,23,white);break
      case 2:
        disc(79,42,14,gold)
        for(let j=0;j<32;j++){
          const t=Math.PI*j/16
          disc(79+17*Math.sin(t),42+17*Math.cos(t),1.32,gold)
        }
        shape(gold,[40,49],[67,65],[79,62],[92,65],[117,49],[98,66],[79,71],[60,66])
        for(let j=0;j<11;j++)star(10,j*8+7,4,gold,4)
        break
      case 3:disc(72,48,27,red);break
      case 4:disc(57,48,23,white);disc(64,48,18,c);star(86,48,11,white);break
      case 5:
        stripes(['#126748',white,'#c42830'],true)
        disc(72,52,15,'#847748');disc(72,48,14,white)
        shape('#896332',[62,35],[77,37],[85,54],[76,49],[74,58],[62,53],[69,47]);break
      case 6:stripes([red,white,blue,blue,white,red]);break
      case 7:
        shape(gold,[0,96],[47,0],[100,0]);shape(red,[0,96],[100,0],[144,0],[144,31])
        shape(white,[0,96],[144,31],[144,64]);shape(teal,[0,96],[144,64],[144,96]);break
      case 8:
        for(const [n,t] of [[24,white],[11,blue]]){
          rect(49-n/2,0,n,96,t);rect(0,48-n/2,144,n,t)
        }break
      case 9:
        british()
        for(const [x,y] of [[108,24],[92,42],[124,37],[108,72]]){
          star(x,y,7,white);star(x,y,5,red)
        }break
      case 10:
        star(72,48,27,teal);star(72,48,17,c);break
      case 11:disc(65,48,29,red);break
      case 12:
        shape(gold,[10,48],[72,8],[134,48],[72,88]);disc(72,48,24,blue)
        g.beginPath();g.arc(57,98,54,4.54,5.46);g.strokeStyle=white;g.lineWidth=4;g.stroke()
        for(let j=0;j<11;j++)disc(58+j*2.72,51+Math.sin(j*2)*4,1,white)
        break
      case 13:rect(0,32,144,32,red);break
      case 14:stripes([teal,white,red],true);break
      case 15:stripes([blue,white,red],true);break
      case 16:stripes([red,white,blue]);break
      case 17:
        stripes(Array.from({length:9},(_,i)=>i%2?white:c));rect(0,0,55,54,c)
        rect(0,21,55,11,white);rect(22,0,11,54,white);break
      case 18:stripes(['#262525',red,gold]);break
      case 19:rect(0,48,144,48,white);break
      case 20:stripes([red,white,red]);break
      case 21:stripes([gold,'#3c71a2',red]);break
      case 22:rect(0,0,34,96,white);disc(88,48,25,white);disc(94,42,22,c);star(100,38,9,white);break
      case 23:star(72,48,29,gold);break
      case 24:
        british()
        shape(white,[84,27],[122,27],[122,56],[103,75],[84,56])
        rect(84,27,38,9,red);rect(101,31,5,41,red);rect(84,48,38,4,red)
        for(const y of [41,57])for(const x of [92,114])disc(x,y,3.4,'#669336')
        break
      case 25:disc(63,48,28,red);break
      case 26:stripes([red,white,'#26212a']);break
      case 27:
        stripes([red,white,'#232529'])
        for(const x of [49,94])star(x,48,11,teal);break
      case 28:
        stripes([teal,gold,red,'#302731',red,gold,teal])
        shape('#302731',[0,0],[59,48],[0,96]);shape(white,[0,0],[54,48],[0,96])
        star(21,48,18,red);disc(21,48,7,gold);break
      case 29:
        rect(48,0,48,96,'#31569a')
        for(const x of [12,32])rect(x,44,4,33,gold)
        for(const y of [44,69])rect(18,y,12,4,gold)
        for(const y of [25,36,58])disc(24,y,y===25?4:6,gold)
        shape(gold,[21,24],[24,14],[27,24]);break
      case 30:
        stripes([blue,white,red,red,white,blue]);disc(39,48,11,white);disc(39,48,7,gold);disc(39,47,6,blue);break
      case 31:
        stripes([red,white,blue])
        for(let y=0;y<5;y++)for(let x=0;x<5;x++){
          if(y===4&&(x===0||x===4))continue
          rect(54+x*7,31+y*8,7,8,(x+y)%2?white:red)
        }
        for(let j=0;j<5;j++)rect(54+j*7,23+Math.abs(j-2)*2,7,8,j%2?blue:'#389ab5')
        break
      case 32:
        shape(blue,[0,0],[0,96],[87,96],[41,48],[87,48])
        shape(red,[3,5],[3,93],[80,93],[35,45],[75,45])
        star(22,71,14,white,10);disc(24,29,10,white);disc(24,25,8,red);break
      case 33:rect(48,0,96,48,red);rect(48,48,96,48,teal);break
      case 34:
        for(let j=0;j<4;j++)rect(j%2*80,(j>>1)*55,64,41,j===0||j===3?blue:red)
        disc(72,48,6,teal);break
      case 35:
        rect(0,22,144,52,white)
        for(let j=0;j<3;j++)shape(teal,[72,22+12*j],[85+j*6,41+12*j],[59-j*6,41+12*j])
        rect(68,61,8,13,teal);break
      // First pairs from the entrance to Youranju, looking towards
      // the lotus pond. Small emblems are simplified at this scale.
      case 36:
        g.fillStyle=white;g.textAlign='center';g.font='700 15px serif'
        g.fillText('لا إله إلا الله محمد رسول الله',72,45,105)
        shape(white,[31,61],[102,61],[103,65],[39,64])
        rect(98,58,3,10,white);rect(101,62,10,3,white)
        break
      case 37:
        rect(0,0,57,96,'#07522d');disc(57,48,26,gold);disc(57,48,23,'#a88425')
        for(let j=0;j<5;j++){
          g.save();g.translate(57,48);g.rotate(j*.587);rect(-25,-1,50,2,gold);g.restore()
        }
        shape(red,[41,30],[73,30],[73,54],[68,64],[57,70],[46,64],[41,54])
        shape(white,[46,35],[68,35],[68,53],[64,61],[57,65],[50,60],[46,53])
        for(const [x,y] of [[57,41],[57,49],[57,57],[50,49],[64,49]])rect(x-2,y-3,4,6,blue)
        break
      case 38:
        rect(0,8,144,10,blue);rect(0,78,144,10,blue)
        for(const d of [-1,1]){
          g.strokeStyle=blue;g.lineWidth=3.8;g.beginPath()
          g.moveTo(72,48-d*24);g.lineTo(93,48+d*12);g.lineTo(51,48+d*12);g.closePath();g.stroke()
        }
        break
      case 39:
        rect(0,48,144,48,blue);shape(white,[144,0],[144,96],[61,48])
        disc(115,48,10,gold);star(115,48,17,gold,8)
        for(const [x,y] of [[79,48],[136,14],[136,82]])star(x,y,5,gold)
        break
      case 43:
        rect(0,48,144,48,white);disc(34,24,19,white);disc(41,24,17,red)
        for(let n=0;n<5;n++)star(42+10*Math.sin(n*1.257),24-10*Math.cos(n*1.257),3.9,white)
        break
      case 40:rect(0,48,144,48,gold);break
      case 42:rect(0,38,144,20,white);break
      case 41:rect(0,24,144,48,gold);rect(33,41,13,17,red);break
    }
    const tone=g.createLinearGradient(0,0,144,0)
    for(let i=0;i<=18;i++)tone.addColorStop(i/18,i%3===0?'#3224252e':'#fff7e707')
    rect(0,0,144,96,tone)
    g.restore()
  }
}
export function flag(s,style,x,side,j){
  if(style==='student'&&(j===4||j===2&&side===-1))return
  const {k,q,post}=s
  // Flag poles are suspended in the span, clear of the wrapped pier.
  // Two flags hang between the camera in scene 21 and the near piers.
  // The following pairs are farther down the walk. Their fabric hangs
  // from ceiling fixings independent of the spacing of the columns.
  if(style==='student')x=[12.108,21.553,31.561,35.159,40.51,42.608,52.33,62.314][j]
  const i=order[style][j*2+Number(side<0)],left=i%4*256+9,top=(i>>2)*176+9
  k.art.illustration(key,1024,1936,paint)
  const short=style==='student'&&j<4,link=style==='link'
  const centre=link?-1.509:short?.011:0
  const width=link?1.193:short?.762:1.79
  const gap=link||short?.096:.26
  const p=(a,b)=>q(x+b*(.073*Math.sin(18*a+j*.82)+.036*Math.sin(9.6*a)+.06),
    centre+side*(gap+a*width)+.046*b*Math.sin(a*10),4.381-1.14*b+b*.074*Math.sin(a*8+j))
  const flip=short?side===1:link&&j<7?side>0:side<0
  const uv=(a,b)=>[(left+238*(flip?1-a:a))/1024,1-(top+158*b)/1936]
  post(x,centre+side*(gap+width*.5),.045,width+.15,4.37,4.418,0xc5bcae)
  for(const d of [gap+.035,gap+width-.057])post(x,centre+side*d,.032,.039,4.399,link||style==='student'?5.041:4.543,0x494441)
  for(let z=0;z<9;z++){
    const a=z/9,t=(z+1)/9
    k.art.put(key,[p(a,1),p(t,1),p(t,0),p(a,0)],[uv(a,1),uv(t,1),uv(t,0),uv(a,0)],0xffffff,undefined,false)
  }
}

// The two series of wraps meet at the crosswalk. Use original drawings in
// place of the full-size photos printed on the southern piers. Markings too
// small to resolve in the tour are represented by bands of colour.
function wrap(c,i){
  const green=i===0,verse=i<2,pale=green||i===2||i===3
  c.fillStyle=['#d9ea79','#582962','#f2e6b1','#f4edcb','#f1ebc4'][i];c.fillRect(0,0,192,1024)
  const ink=pale?'#382743':'#f5da9a'
  c.fillStyle=pale?'#63354d':'#deb565'
  c.beginPath();c.moveTo(74,53);c.lineTo(117,53);c.quadraticCurveTo(117,91,96,100)
  c.quadraticCurveTo(74,89,74,53);c.fill()
  c.strokeStyle='#f0d276';c.lineWidth=2.4
  for(let j=-2;j<=2;j++){
    c.beginPath();c.moveTo(102,88);c.quadraticCurveTo(96+j*13,71,95+j*6,59);c.stroke()
  }
  c.fillStyle=ink;c.textAlign='center';c.font='600 11px Georgia'
  c.fillText('CUHK-SHENZHEN',96,118)
  if(verse){
    c.strokeStyle='#faf0d030';c.lineWidth=4
    for(let j=1;j<8;j++){
      c.beginPath();c.ellipse(20,946,195-j*9,154-j*10,j*.394,0,Math.PI*2);c.stroke()
      c.beginPath();c.ellipse(141,895,9*j,22*j,-.6,0,Math.PI*2);c.stroke()
    }
  }else{
    const sky=c.createLinearGradient(0,175,0,678)
    sky.addColorStop(0,'#56aadd');sky.addColorStop(1,'#f2ede9')
    c.fillStyle=sky;c.fillRect(0,169,192,456)
    c.fillStyle='#dadcda';c.fillRect(11,302,109,265)
    c.fillStyle='#929b9d';c.fillRect(120,339,72,236)
    for(let j=0;j<39;j++){
      c.fillStyle=j%5?'#667278':'#c2ae9c'
      c.fillRect(20+15*(j%6),318+33*Math.floor(j/6),8,26)
    }
    c.fillStyle='#a4ae63';c.fillRect(0,552,192,87)
    for(let j=0;j<165;j++){
      const t=j*2.39,rad=(j%17)*3.83; c.fillStyle=['#93a849','#85a357','#667b46','#7e9855'][j%4]
      c.beginPath();c.arc(i===2?141+rad*Math.cos(t):27+rad*Math.cos(t),501+rad*Math.sin(t),17,0,2*Math.PI);c.fill()
    }
    c.fillStyle=i===2?'#dbbf49':'#572b65';c.fillRect(0,684,192,116)
    c.fillStyle='#f7f7f3';c.font='700 23px Georgia'
    c.fillText(i===2?'Explore':'CUHK',96,728);c.fillText(i===2?'the World':'Shenzhen',96,765)
    c.fillStyle='#e9e6c8';c.fillRect(0,802,192,222)
    c.fillStyle='#99834e';c.font='bold 34px serif';c.fillText('博文約禮',96,931)
  }
}

export function columnWrap(s,x,v,side,j,base=1.027,top=4.681){
  const {k,q,sign}=s
  const north=j>=4
  for(const face of [-1,1])for(const along of [false,true]){
    const i=j===4?Number(side>0&&along):north?Number((side>0)!==along):along?3:2
    const draw=k.art.illustration('Colonnade · wrap '+i,192,1024,c=>wrap(c,i))
    const at=(u,d=.375)=>along?[x+u*face,v+d*face]:[x+d*face,v-u*face]
    const pt=(u,h)=>q(...at(u),h)
    draw([pt(-.367,base),pt(.367,base),pt(.367,top),pt(-.367,top)])
    if(!north)continue
    let words=i===0?['立定腳跟傳承華夏文明','放眼世界學貫中西文化']:['博文約禮','止於至善']
    if(j===4&&side>0)words=along?['虛心受教大心容物','靜心讀書平心論事']:['在創新之都發奮圖強','處網絡時代潛心探索']
    if(j===4&&side<0&&along)words=['龍崗會師集各路英豪','大鵬展翅迎南來紫鳳']
    for(let m=0;m<2;m++){
      const x0=-.257+m*.26
      sign(at(x0,.389),at(x0+.239,.389),base+(j===4?.798:i?1.058:1.034),top-.644,words[m],'',
        {vertical:true,serif:true,font:'700',fg:i?'#ffdd72':'#422d31'})
    }
  }
}

// A third row crosses the junction directly overhead. The same
// double-sided atlas supplies the banners and the narrow fabric folds.
export function studentFlags(s){
  const {post,k,q}=s
  const v=-45.398
  post(331.951,v,6.157,.055,4.581,4.638,0xbabbba)
  for(const [j,i] of [42,34,35].entries()){
    const x=331.958+(j-1)*1.978
    for(const side of [-1,1])post(x+.812*side,v,.025,.025,4.597,5.112,0x4e4943)
    const p=(u,d)=>q(x+(u-.5)*1.777,v+d*(.119+.061*Math.sin(21*u+j)),4.593-d*(1.023+.058*Math.sin(8*u)))
    const uv=(u,d)=>[(i%4*256+9+u*238)/1024,1-((i>>2)*176+9+(1-d)*158)/1936]
    for(let n=0;n<11;n++){
      const a=n/11,b=a+1/11
      k.art.put(key,[p(a,1),p(b,1),p(b,0),p(a,0)],[uv(a,1),uv(b,1),uv(b,0),uv(a,0)],0xffffff,undefined,false)
    }
  }
}

// The west face of the north pier at the library crossing is legible
// in VR 17. The couplet is also printed on p.12 of the college guide.
// On the remaining wraps the small writing is only represented in tone.
function libraryFabric(c,w,h,i){
  const [bg,fg,band]=[
    ['#38274f','#ffe587','#5263a2'],['#d2c54f','#342c3b','#615788'],
    ['#ebe8df','#b5aa6f','#65b397'],['#392439','#debb72','#7f606f']
  ][i]
  c.fillStyle=bg;c.fillRect(0,0,w,h)
  c.save()
  c.beginPath()
  c.moveTo(0,h*.895);c.lineTo(w,h*.752);c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.clip()
  c.fillStyle=band;c.fillRect(0,h*.75,w,h*.251)
  c.globalAlpha=.36;c.strokeStyle=i===1?'#dcd6fe':'#cff1ff'
  for(let j=0;j<18;j++){
    c.lineWidth=3+j%3
    c.beginPath();c.ellipse(w*(.47+.47*Math.sin(j)),h*(.88+j*.005),.21*w,.076*h,j*.19,.28,5.59);c.stroke()
  }
  c.restore()
  c.fillStyle=fg;c.strokeStyle=fg;c.lineWidth=3
  c.beginPath();c.arc(w/2,h*.102,w*.102,0,Math.PI*2);c.stroke()
  for(const x of [-1,1]){
    c.beginPath();c.moveTo(w/2,h*.121);c.lineTo(w/2+x*.061*w,h*.101);c.lineTo(w/2,h*.084);c.fill()
  }
  c.fillRect(.311*w,h*.14,.378*w,3)
  c.font='600 48px "STKaiti","Kaiti SC",serif';c.textAlign='center';c.textBaseline='middle'
  const lines=['神仙湖畔聚天下英豪','梧桐樹下藏古今學術']
  for(let n=0;n<2;n++)for(let j=0;j<9;j++){
    const x=w*(.718-.437*n),y=h*(.282+.052*j)
    if(i===0)c.fillText(lines[n][j],x,y,w*.373)
    else{
      const a=j*11+n*31+i*17
      for(let m=0;m<4;m++)c.fillRect(x-11+(a*m)%13,y+m*7-9,11+a*(m+2)%14,4)
      c.fillRect(x-4+a%7,y-11,4,26)
    }
  }
}
export function libraryWrap(s,x,v,side,j){
  const {q,k}=s
  const place=(i,a,b)=>{
    const draw=k.art.illustration('Library gallery · wrap '+i,192,1168,(c,w,h)=>libraryFabric(c,w,h,i))
    draw([q(...a,.894),q(...b,.894),q(...b,5.384),q(...a,5.384)])
  }
  const front=j===4&&side<0?0:j===3?2:j%2?1:3
  place(front,[x+.359,v-.379],[x-.359,v-.379])
  place(front===0?3:front,[x-.359,v+.379],[x+.359,v+.379])
  for(const t of [-1,1])place(j===3?2:j%2?3:1,[x+.372*t,v+.356*t],[x+.372*t,v-.356*t])
}
