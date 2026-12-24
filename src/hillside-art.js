// Original artwork for the inclined wall above the library service road.
// Colours, the stripe at the foot and the break for the narrow stair were
// observed in the university's 18 and 19 panoramas. No photo textures.
const pi=Math.PI
export function hillsideArt(c,w,h){
  c.scale(w/4096,h/384)
  let seed=4162
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  c.lineJoin='round';c.lineCap='round'
  const chalk='#f8f7ee',ink='#524457',gold='#eab051',sky='#78c8d4',lake='#52acc2'
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const disc=(x,y,r,fill,line=null,width=2)=>{
    c.beginPath();c.arc(x,y,r,0,pi*2)
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
  }
  const draw=(path,fill,line=null,size=3)=>{
    const shape=new Path2D(path)
    if(fill){c.fillStyle=fill;c.fill(shape)}
    if(line){c.strokeStyle=line;c.lineWidth=size;c.stroke(shape)}
  }
  rect(0,0,4096,384,sky)
  draw('M0 310 Q600 224 1320 295 T2860 264 T4100 274 V394 H0Z','#f1b697')
  draw('M0 194 L0 0 H4096 V172 L3821 61 L3400 124 L3172 36 L2860 102 L2481 46 L2250 119 L1884 39 L1533 182 L1126 111 L702 143 L214 53Z','#b6dcde')
  draw('M-3 227 Q211 158 378 206 T956 204 Q1300 173 1624 248 T2674 195 T4097 224 L4100 273 Q3297 251 2657 293 T1830 267 Q1370 227 881 257 T0 253Z',lake)
  for(let i=0;i<355;i++){
    const x=random()*4100,y=random()*253,d=1+random()*4
    if(i%6)disc(x,y,d,'#f6f3e6bc')
    else{
      c.save();c.translate(x,y);c.scale(d,d)
      draw('M0 -4 Q.5 -.3 3 0 Q.5 .4 0 4 Q-.5 .3 -3 0 Q-.35 -.3 0 -4Z',chalk)
      c.restore()
    }
  }
  const cloud=(x,y,s)=>{
    c.save();c.translate(x,y);c.scale(s,s)
    draw('M-80 0 Q-83 -16 -59 -19 Q-42 -56 -21 -32 Q15 -84 44 -37 Q82 -49 81 -26 Q110 -30 123 0Z',chalk,'#8099a8',1.2)
    c.restore()
  }
  for(const p of [[92,66,1.61],[557,134,1.23],[1102,73,1.32],[1525,121,1.54],
    [1981,74,1.43],[2278,100,.94],[3162,55,1.17],[3569,79,1.71],[3950,157,1.67]])cloud(...p)
  // Books open against a wooded skyline at the western end.
  for(let j=0;j<13;j++){
    const x=320+j*35,y=217-31*Math.sin(.32*j)
    c.save();c.translate(x,y);c.rotate(.24-.14*Math.sin(j))
    rect(-13,-45,33,131,'#60526c');rect(-10,-43,26,126,[gold,'#94b9bf','#d9d6cf','#d58075'][j%4])
    rect(-9,-37,22,5,chalk);rect(-9,66,22,5,chalk)
    c.restore()
  }
  draw('M130 276 C68 187 150 68 288 101 Q345 107 338 152 Q332 196 260 201 Q220 208 181 268 Z','#334660',ink,4)
  draw('M166 204 C205 177 248 141 302 143 L315 258 Q240 226 166 250 Z',chalk,ink,3)
  draw('M166 204 C142 161 94 144 48 149 L37 251 Q94 222 166 250 Z',chalk,ink,3)
  for(let i=0;i<5;i++)draw('M189 '+(202+8*i)+' q41 -22 98 -26',null,'#a19899',2)
  for(let i=0;i<4;i++)draw('M143 '+(200+7*i)+' q-31 -28 -75 -26',null,'#a19899',2)
  // White bicycle, dark spokes, a scarf and trailing paper.
  c.save();c.translate(1320,252)
  for(const u of [-150,150]){
    for(let j=0;j<14;j++){
      const a=j*pi/7
      draw('M'+u+' 0 l'+(94*Math.cos(a))+' '+(94*Math.sin(a)),null,ink,1.6)
    }
    disc(u,0,97,null,ink,16);disc(u,0,97,null,chalk,11);disc(u,0,8,ink)
  }
  const frame='M-150 0 L-66 -116 L-17 0Z M-17 0 L96 -127 L-66 -116 M150 0 L81 -164 L109 -180 M-66 -116 L-80 -144'
  draw(frame,null,ink,13);draw(frame,null,chalk,8)
  draw('M-111 -146 h62 M71 -160 h44',null,ink,12)
  disc(-17,0,27,'#f7d891',ink,6)
  draw('M-200 -203 Q-85 -185 -88 -151 L-130 -123 L-87 -76 L-41 -103 L-59 -154 Q12 -214 -34 -223 Q-61 -231 -108 -240Z',chalk,ink,5)
  draw('M-66 -118 L-12 -93 L13 -36 L1 -30 L-31 -75 L-89 -82Z',chalk,ink,4)
  draw('M-53 -171 L-15 -144 L71 -164 L81 -149 L-24 -124 L-61 -146Z',chalk,ink,4)
  disc(-18,-227,32,chalk,ink,4);disc(-3,-225,3,ink)
  draw('M-47 -211 Q-87 -196 -136 -231 T-253 -226 Q-183 -179 -121 -202 Q-63 -168 -42 -192Z','#dc7668',ink,4)
  c.restore()
  for(const x of [683,834,990,1792]){
    c.save();c.translate(x,170+random()*110);c.rotate(random()-.6)
    draw('M-54 -19 L56 -22 L-8 33 L-4 6 L-29 13 Z',chalk,ink,2.4)
    draw('M-4 6 L56 -22 L-29 13',null,ink,1.8);c.restore()
  }
  const palette=['#ba8796','#5f6d9b',chalk,'#f3c45f','#efdca1']
  for(let i=0;i<5;i++){
    c.beginPath();c.arc(2370,291,254-18*i,pi,2*pi)
    c.strokeStyle='#586587';c.lineWidth=21;c.stroke()
    c.strokeStyle=palette[i];c.lineWidth=17.6;c.stroke()
  }
  const letters=(str,x,base,size,dx)=>{
    c.font='900 '+size+'px "Arial Black",Helvetica,sans-serif'
    c.textAlign='left';c.textBaseline='alphabetic'
    for(let j=0;j<str.length;j++){
      const a=x+j*dx,y=base+Math.sin(j*3)*21
      for(let z=17;z>=0;z-=2){
        c.fillStyle=z?'#605361':chalk
        c.fillText(str[j],a-z,y+z*.73,dx*1.12)
      }
      c.strokeStyle='#443448';c.lineWidth=3;c.strokeText(str[j],a,y,dx*1.12)
      c.fillStyle=[chalk,'#f6dfac','#e1dbd4','#ffd690'][j%4]
      c.fillText(str[j],a,y,dx*1.12)
    }
  }
  letters('CUHK',1676,303,241,114)
  letters('SHENZHEN',2291,301,154,96)
  cloud(2171,312,.83);cloud(2580,317,.54);cloud(3058,333,.86)
  // Umber hills, a small white clock tower and a sweep of flowering trees.
  draw('M3150 299 L3301 109 L3341 136 L3397 86 L3583 270 L3771 123 L3908 278 L4100 123 L4102 385 H3150Z','#85ad94')
  draw('M3068 385 Q3301 175 3483 264 T3898 155 L4101 201 V390Z','#407d7e')
  for(let i=0;i<61;i++)disc(3298+random()*781,254+random()*118,7+random()*24,i%3?'#b7cb8d':'#e2918b')
  rect(3496,43,95,280,chalk);rect(3512,48,65,259,'#be8864')
  for(let i=0;i<9;i++)rect(3477,86+27*i,134,7,chalk)
  rect(3513,20,60,43,'#e5b453');disc(3543,41,16,chalk,ink,2)
  draw('M3543 28 v13 l10 5',null,ink,2.5)
  draw('M3662 141 L3906 79 L3775 252 L3739 176Z',chalk,ink,4)
  draw('M3739 176 L3906 79 L3726 208Z','#c8d2db',ink,3)
  // Patchy pigment and rain traces on the concrete.
  for(let j=0;j<3600;j++){
    const x=random()*4096,y=random()*384
    rect(x,y,.45+random()*2,2+random()*31,j%2?'#79595619':'#fffff821')
  }
  for(let i=0;i<66000;i++)rect(random()*4096,random()*384,random()*3,.45+random()*2,i%3?'#f6efda4b':'#62585331')
}

// The panels round the far elbow, seen straight on at the end of the
// tree-lined drive. A cool wave breaks at the second narrow stair and
// turns into a row of book spines. All these shapes are newly drawn.
export function cornerArt(c,w,h){
  c.scale(w/1792,h/384)
  c.lineCap='round'
  const shape=(d,fill,edge=null,b=4)=>{
    const p=new Path2D(d)
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(edge){c.strokeStyle=edge;c.lineWidth=b;c.stroke(p)}
  }
  const chalk='#fff9ee',teal='#477e83'
  c.fillStyle='#bcdae2';c.fillRect(0,0,1792,384)
  shape('M0 0 L212 110 L438 34 L667 168 L913 121 L1143 28 L1251 91 L1397 0 H1792 V384 H0 Z','#f0e4e0')
  shape('M0 136 L125 38 Q157 131 393 109 L673 154 L759 363 H0Z','#7daba3')
  shape('M0 384 V235 Q160 68 295 158 L373 92 L482 181 L537 137 L719 268 Q821 87 927 385Z','#4d8c89')
  shape('M0 373 Q296 208 451 260 L657 186 L1089 290 L1194 356 L1644 238 L1800 272 V388Z','#efbd84')
  shape('M60 283 L231 169 L139 303 L381 105 L276 302 L588 42 L486 221 L737 90',null,chalk,24)
  shape('M289 199 L184 117 L236 106 L242 35 L272 104 L373 112Z','#f4f2ea',teal)
  shape('M230 90 L290 178 L351 126 L464 118 L324 154 L290 195Z','#7692b7')
  for(let i=0;i<4;i++){
    c.save();c.translate(637+206*i,41+(i%2)*18);c.scale(.955,.954);c.rotate(.053*(i-1))
    shape('M-39 155 Q-156 -66 45 30 Q244 -44 237 93 Q198 143 168 104 C128 81 198 166 251 115 Q310 241 170 258 Q49 317 -28 216Z',
      i===2?'#a8ceda':'#81b2c9','#678697',8)
    shape('M1 122 Q-51 31 55 57 Q182 1 211 73 Q110 43 108 121 Q116 199 213 161 Q175 231 33 220 Q134 155 44 123Z','#b9dce7')
    c.restore()
  }
  shape('M1402 303 L1395 70 Q1446 17 1543 20 L1578 249 Q1542 332 1402 303Z','#936355','#664741',5)
  shape('M1430 265 L1437 103 L1504 82 L1511 248Z','#cb9085')
  shape('M1472 299 L1534 24 L1644 19 L1597 307Z','#d69154','#804d3a',5)
  shape('M1492 280 L1547 50 L1629 49 L1580 285Z','#ffe1b1')
  shape('M1537 238 Q1541 153 1595 78 M1581 108 L1596 128 M1574 128 L1560 106 M1568 152 L1585 173 M1559 170 L1542 145 M1550 192 L1569 215',null,'#c78c51',7)
  shape('M1610 275 Q1658 140 1652 11 L1734 9 L1710 319Z','#668874')
  shape('M1660 335 Q1698 87 1792 66 L1792 384 H0 V354 Q787 381 1114 323 Q1403 360 1660 335Z',chalk)
  shape('M1692 309 Q1711 172 1792 159',null,'#8a85ae',12)
  for(let i=0;i<8243;i++){
    c.fillStyle=i%3?'#f7f5e43e':'#6446622e'
    c.fillRect(Math.sin(i*3.42)*898+897,Math.cos(i*2.663)*191+192,2,i%16===0?21:2)
  }
}
