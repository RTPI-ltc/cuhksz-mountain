// Original illustrations of the motifs visible on the campus walk, scenes
// 186/187. Simplified forms keep the signs legible a few metres away.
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
export function gatewayArt(k,s,banner,side){
  print(k.art.illustration('Bronze wings',512,256,wings),banner,.12,3.31,.55,2.063,.25)
  print(k.art.illustration('Arcade murals',2048,512,murals),side,.13,15.27,.314,4.12,.296)
}
