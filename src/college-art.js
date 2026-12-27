// Original illustrations of the motifs visible on the campus walk, scenes
// 186/187. Simplified forms keep the signs legible a few metres away.
import {porticoBays} from './dili-court.js'

function brush(c){
  const stroke=(color,w)=>{
    c.strokeStyle=color
    c.lineCap='round'
    c.lineJoin='round'
    c.lineWidth=w
    c.stroke()
  }
  const fill=color=>{c.fillStyle=color;c.fill()}
  const path=(p,color,line=null,w=1)=>{
    c.beginPath()
    for(const a of p){
      if(a===p[0])c.moveTo(...a)
      else if(a.length===2)c.lineTo(...a)
      else if(a.length===4)c.quadraticCurveTo(...a)
      else c.bezierCurveTo(...a)
    }
    if(color)fill(color)
    if(line)stroke(line,w)
  }
  const disc=(x,y,w,h,ink,tilt=0,line=null)=>{
    c.beginPath()
    c.ellipse(x,y,w,h,tilt,0,Math.PI*2)
    fill(ink)
    if(line)stroke(line,2)
  }
  return {path,disc}
}

function wings(c){
  const {path}=brush(c)
  for(const i of [-1,1]){
    c.save();c.translate(256,211);c.scale(i,1)
    for(let k=0;k<4;k++){
      for(let j=0;j<7-k;j++){
        const x=71+j*22-k*14,y=-4-j*(17-k*3)-k*8,s=41+j*5-k*4
        const g=c.createLinearGradient(x-46,y-8,x+32,y-35)
        g.addColorStop(0,'#7e4c28');g.addColorStop(.53,'#ac7438');g.addColorStop(1,'#d59e61')
        path([[x-s*.85,y+26],[x-15,y+14,x+15,y+7,x+s*.57,y-s],[x+s*.58,y+12,x-13,y+26,x-s*.85,y+26]],g,'#86542e',2)
        path([[x-s*.62,y+22],[x+8,y+11,x+s*.41,y-s*.52]],null,'#efc58b',1.9)
      }
    }
    path([[11,19],[14,-4,21,-25,46,-38],[131,-63,186,-131,203,-158],
      [161,-81,112,-58,48,-15],[27,-4,39,7,11,19]],'#b87b3d','#75411e',2.7)
    c.restore()
  }
}

function murals(c){
  const {path,disc}=brush(c)
  const black='#362f3a',cream='#fffcf0'
  for(const [x,y,r] of [[39,265,39],[71,322,32],[128,216,45],[180,286,44],
    [436,238,49],[487,284,29],[548,215,32],[594,257,30],[778,294,42]]){
    path([[x,512],[x-19,y+70,x,y]],null,'#588837',4)
    for(let j=0;j<6;j++){
      const v=j%2?-1:1
      disc(x+v*13-7,y+(j+2)*22,24,8,j%3?'#649954':'#879d39',-v*.71)
    }
    for(let j=0;j<17;j++){
      const a=j*6.283/17
      disc(x+.75*r*Math.cos(a),y+.75*r*Math.sin(a),r*.54,r*.141,j%3?'#ffc731':'#f9a91d',a)
    }
    disc(x,y,r*.52,r*.52,'#683d23')
    for(let j=0;j<28;j++)disc(x+Math.sqrt(j)*r*.071*Math.cos(j*2.4),y+Math.sqrt(j)*r*.071*Math.sin(j*2.4),1.2,1.5,'#ce9b30')
  }
  // Air balloons and a small gondola.
  const pigment=['#cb372f','#192e72','#ecc537','#f3a844','#508ecd','#74355d']
  for(let j=0;j<23;j++){
    const a=j*2.4,r=Math.sqrt(j)*16,x=1094+r*Math.cos(a),y=152+r*1.37*Math.sin(a)
    path([[x,y],[1096,345]],null,'#77553f',1.1)
    disc(x,y,14+j%6,21+j%8,pigment[j%6],a*.053,'#382d3a')
    disc(x-7,y-9,3,7,'#ffffff99',.34)
  }
  path([[1050,342],[1140,342],[1120,387],[1064,387],[1050,342]],'#b24b30',black,4)
  for(let j=0;j<3;j++)disc(1072+23*j,357,6,6,cream)
  path([[1100,490],[1187,458,1211,223,1283,289],[1241,302,1291,401,1382,414],
    [1547,331,1651,511,1791,425],[1884,356,1939,219,2048,424],[2048,512],[1092,512]],'#3c6eb3',black,3)
  for(let j=0;j<4;j++){
    path([[1140,485+j*7],[1331,345+j*17,1405,591,1572,415+j*17],
      [1645,411+j*14,1765,521,1840,426+j*14],[1953,310+j*9,1993,465+j,2045,463+j*11]],null,j%2?'#8fc6d5':'#b4c6ee',3)
  }
  for(const [x,y,z] of [[1273,279,1],[1814,372,1.21],[1961,340,1.1]]){
    for(let i=0;i<11;i++)disc(x+(i-5)*z*13,y+19*Math.cos(i*1.14),20*z,19*z,i%2?'#ecebf1':'#d8deec')
  }
  c.save();c.translate(1490,345);c.rotate(-.28)
  for(const i of [-1,1])path([[0,-114],[49*i,91]],null,'#664336',9)
  path([[-51,-97],[48,-97],[48,7],[-51,7],[-51,-97]],'#6091ab',black,8)
  disc(24,-77,11,12,'#fbd548')
  path([[-46,-19],[-21,-68],[21,0],[-46,0]],'#2f744f')
  c.restore()
  path([[1812,283],[1940,283],[1912,324],[1839,324],[1812,283]],'#a1372e',black,5)
  path([[1878,280],[1878,156],[1811,267],[1876,267]],'#f1e3cd',black,4)
  path([[1885,173],[1944,265],[1885,265]],'#b94b41',black,4)
  for(let i=0;i<3;i++)disc(1850+27*i,300,5,5,cream)
}
function print(paint,face,a,b,y,Y,d){
  const q=face.l.q
  paint([q(a,d,y),q(b,d,y),q(b,d,Y),q(a,d,Y)])
}
// The letters on the street wall are bent wire with a long horizontal
// return. Stroke each letter in place so both ends remain attached.
function bentWire(c,w,h){
  const {path}=brush(c)
  const font='900 162px Helvetica,Arial,sans-serif'
  c.lineJoin='round';c.lineCap='round'
  for(const [color,weight,dy] of [['#765b5263',3.183,2],['#926f60',2.761,0],['#d6b7a4',1.109,-1]]){
    c.save();c.translate(0,dy)
    path([[1,176],[72,51],[132,51],[52,176],[148,51],[178,51],[102,176],[217,176]],null,color,weight)
    path([[309,96],[309,52,283,50,274,85],[256,135,308,171,311,178],[330,148,373,109,351,71],[337,48,309,69,309,96]],null,color,weight)
    c.strokeStyle=color;c.lineWidth=weight;c.font=font
    const word='DILIGENTIA'
    c.strokeText('I',209,174)
    c.save();c.translate(412,0);c.scale(1097/c.measureText(word).width,1)
    c.strokeText(word,0,174);c.restore()
    path([[417,179],[1391,178]],null,color,weight)
    path([[1503,97],[1860,97],[1968,94,1951,26,1843,30],[1750,30,1807,144,1875,144],[2023,144,2010,185,1956,185],[1510,185]],null,color,weight)
    c.restore()
  }
}
// The aerial view 182D shows a pair of long, blue-to-red hangings
// towards the parking end of C. Their text is read from right to left.
// Repainted lettering and a small gold device replace the event artwork.
export function streetCouplet(k,e){
  const cloth=k.art.illustration('Diligentia C · couplet',384,2048,(c,w,h)=>{
    const fill=c.createLinearGradient(0,0,0,h)
    fill.addColorStop(0,'#07518f');fill.addColorStop(.18,'#194d90')
    fill.addColorStop(.48,'#62346d');fill.addColorStop(.78,'#98113a');fill.addColorStop(1,'#af0d29')
    c.fillStyle=fill;c.fillRect(0,0,w,h)
    const {path,disc}=brush(c)
    for(const [j,text] of ['半城書香步青雲','一湖碧水馳龍馬'].entries()){
      c.save();c.translate(w*(j*.5+.25),0)
      for(let i=-89;i<93;i+=3){
        c.fillStyle='rgba(255,246,215,'+(.025+.015*Math.sin(i*.17)+.01*Math.sin(i*.4))+')'
        c.fillRect(i,0,3,h)
      }
      c.fillStyle='#fff9ef';c.textBaseline='middle';c.textAlign='center'
      c.font='bold 133px STKaiti, KaiTi, "Songti SC", serif'
      for(let i=0;i<text.length;i++)c.fillText(text[i],0,396+208*i,156)
      for(const z of [142,1826]){
        c.save();c.translate(0,z)
        disc(0,0,46,44,'#ebb85b')
        disc(0,0,38,36,j?'#922f31':'#324a7a')
        for(const d of [-1,1])path([[2*d,23],[15*d,-12,52*d,2,63*d,-29],[45*d,-6,11*d,-7,2*d,23]],'#e1a056','#f5db94',3)
        path([[0,25],[-4,-6,9,-11,4,-29]],null,'#f8d77f',4)
        c.restore()
      }
      c.restore()
    }
  })
  for(const [j,x] of [1.167,5.197].entries()){
    const X=x+1.944,q=e.l.q
    e.bar(x-.087,X+.087,29.703,29.779,0x90918b,.131,.839)
    e.bar(x-.035,X+.035,7.192,7.258,0x797c7e,.075,.873)
    for(const u of [x+.16,X-.16]){
      e.bar(u-.035,u+.036,29.659,29.783,0x6a6b6b,.926,.008)
      e.bar(u-.026,u+.024,7.206,7.287,0x969797,.931,.006)
    }
    const a=.5*j+.002,b=a+.496
    cloth([q(x,.923,7.238),q(X,.923,7.238),q(X,.923,29.731),q(x,.923,29.731)],0xffffff,[[a,0],[b,0],[b,1],[a,1]])
  }
}

export function gatewayArt(k,s,banner,side,C,A){
  const letters=k.art.illustration('I love Diligentia · bent wire',2048,208,bentWire)
  print(letters,C,.11,13.32,3.235,4.611,1.043)
  print(letters,A,.236,15.494,3.071,4.072,.801)
  print(k.art.illustration('Bronze wings',512,256,wings),banner,.12,3.31,.55,2.063,.25)
  print(k.art.illustration('Arcade murals',2048,512,murals),side,.13,15.27,.314,4.12,.296)
}

// Removable fabric banners and the small landscape prints wrapped
// around the colonnade. Motifs are redrawn, with no borrowed photo pixels.
export function courtyardPrints(s){
  const {k,q}=s
  k.art.illustration('Diligentia · garden prints',896,896,(c,w,h)=>{
    for(let i=0;i<4;i++){
      const f=w/4
      c.save();c.translate(f*i,0)
      c.beginPath();c.rect(0,0,f,h);c.clip()
      c.fillStyle='#f9f6eb';c.fillRect(0,0,f,h)
      const {path,disc}=brush(c)
      const sky=['#efa831','#69a5c4','#428bb9','#e6bf58'][i]
      c.fillStyle=sky;c.fillRect(0,0,f,531)
      disc(i%2?151:61,118,53,53,'#fbf6de')
      for(let p=0;p<4;p++){
        const y=p*47+198
        path([[-2,y+44],[53,y-23+i*25,136,y+19-i*13],[187,y+25,226,y-28],
          [226,544],[-2,544]],['#cedccd','#a8c5b0','#729d8c','#40715d'][p])
      }
      if(i===1||i===3){
        for(let j=0;j<10;j++)path([[0,381+j*16],[98,339+j*16,184,409+j*16,224,364+j*16],
          [224,550],[0,550]],['#3763a3','#f5edde','#547fa9','#579cb7'][j%4])
      }else if(i===0){
        for(let j=0;j<10;j++){
          const x=j*31-22,y=201+89*Math.cos(j*2.4)
          path([[x,514],[x-25,y+102,x+6,y]],null,'#72554a',8)
          disc(x+6,y,31,67,j%2?'#a94321':'#db602e')
        }
      }else{
        path([[12,562],[131,328],[221,562]],'#b79564')
        for(let j=0;j<9;j++){
          const y=359+j*21
          path([[128-j*10,y],[128+j*8,y]],null,'#f9ebda',4)
        }
      }
      c.font='bold 25px "Songti SC",serif';c.fillStyle='#373131'
      c.fillText('學勤書院',23,627)
      c.font='14px Georgia,serif';c.fillText('Diligentia College',24,662)
      for(let j=0;j<5;j++)c.fillRect(26,699+j*13,j===4?106:163,2)
      c.fillStyle=sky;c.fillRect(0,839,f,57)
      c.restore()
    }
  })
  const paper=k.art.illustration('Diligentia · street cloth',96,576,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h)
    g.addColorStop(0,'#194a98');g.addColorStop(.45,'#323878')
    g.addColorStop(.93,'#a62744');c.fillStyle=g;c.fillRect(0,0,w,h)
    c.strokeStyle='#f1b94c';c.lineWidth=4
    for(const y of [32,h-44]){
      c.beginPath();c.arc(w/2,y,w*.208,0,Math.PI*2);c.stroke()
      c.fillStyle='#ffe3ac';c.font='bold 24px serif';c.fillText('勤',w/2-11,y+8)
    }
  })
  for(const [j,txt] of ['修己以善群','力行致良知'].entries()){
    const a=-57.498+j*3.431
    paper([q(a,1.702,4.544),q(a+1.688,1.702,4.544),q(a+1.688,1.702,25.121),q(a,1.702,25.121)])
    s.sign([a+.138,1.729],[a+1.557,1.729],7.643,22.371,txt,'',{fg:'#f6f1ec',serif:true,vertical:true})
    for(const h of [4.515,25.109])s.post(a+.844,1.319,1.828,.801,h,h+.104,0x87858c)
  }
  for(const [i,v] of porticoBays.entries()){
    for(const [j,u] of [-19.3,-6.93].entries()){
      const sign=j?-1:1
      const x=u+sign*.359
      const pts=[q(x,v+.356*sign,.411),q(x,v-.356*sign,.411),q(x,v-.356*sign,3.751),q(x,v+.356*sign,3.751)]
      // Use a four-column atlas. Each face gets one print.
      const idx=j?i:3-i
      k.art.put('Diligentia · garden prints',pts,[[idx/4,0],[(idx+1)/4,0],[(idx+1)/4,1],[idx/4,1]],0xffffff)
    }
  }
}
