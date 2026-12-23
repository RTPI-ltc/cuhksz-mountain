// Reusable details are painted once, then batched across all the streets.
// No photos, manufacturer marks or registration numbers are used.
function disc(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function strip(c,top,bottom,...colors){
  const g=c.createLinearGradient(0,top,0,bottom)
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
  c.fillStyle=g
}
function fill(c,color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
function reflect(c,x,y,w,h,bus=false){
  strip(c,y,y+h,'#32435b','#7392a8','#4e6a7c','#334650','#172226')
  c.fillRect(x,y,w,h)
  for(let i=0;i<6;i++)fill(c,'#50657d43',x+w*(.04+i*.16),y+4,w*.137,h*.45)
  c.beginPath();c.moveTo(x,y+h*.87)
  for(let i=0;i<=35;i++){
    const k=.7+.062*Math.sin(i*.414)+Math.cos(3.5*i)*.089+.026*Math.cos(5.52*i)
    c.lineTo(x+w*i/35,y+h*k)
  }
  c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath();c.fillStyle='#1b29286a';c.fill()
  if(bus)for(let i=0;i<3;i++){
    fill(c,'#101e2d65',x+.04*w+i*w*.29,y+h*.69,w*.218,h*.26)
    fill(c,'#c2c3b56c',x+.06*w+i*w*.29,y+h*.664,w*.185,h*.074)
  }
  c.strokeStyle='#ebf6fb1c';c.lineWidth=h*.097
  c.beginPath();c.moveTo(x+w*.31,y+h*.03);c.lineTo(x+w*.12,y+h*.97);c.stroke()
}
export function rubber(c){
  disc(c,128,128,127,'#14191d')
  disc(c,128,128,112,'#25292d')
  disc(c,128,128,105,'#191e23')
  disc(c,128,128,84,'#a8a9ab')
  disc(c,128,128,77,'#22272c')
  disc(c,128,128,54,'#565651')
  c.translate(128,128)
  for(let i=0;i<10;i++){
    c.rotate(Math.PI*.2)
    c.fillStyle='#757879'
    c.beginPath();c.moveTo(3,-19);c.lineTo(15,-17);c.lineTo(21,-77);c.lineTo(6,-76);c.fill()
    strip(c,-71,-16,'#a1a6a9','#ecebdc','#949c9d')
    c.beginPath();c.moveTo(-3,-19);c.lineTo(9,-17);c.lineTo(16,-77);c.lineTo(3,-76);c.fill()
    disc(c,2,-63,2,'#f1f1ed')
    fill(c,'#71777c',-5,-121,10,2)
  }
  disc(c,0,0,27,'#83898b');disc(c,0,0,17,'#b9bdbe');disc(c,0,0,11,'#232c39')
  for(let i=0;i<5;i++){c.rotate(.4*Math.PI);disc(c,0,20,3.5,'#2c3338')}
}
export function windshield(c,w,h){
  fill(c,'#161d22',0,0,w,h)
  reflect(c,9,9,w-18,h-21)
  c.strokeStyle='#161c20';c.lineWidth=4
  for(let j=0;j<2;j++){
    c.beginPath();c.moveTo(w*(.12+j*.43),h-6)
    c.lineTo(w*(.3+j*.43),h-29);c.lineTo(w*(.52+j*.43),h-34);c.stroke()
  }
  fill(c,'#1c2428',w/2-19,6,38,26)
  fill(c,'#1f2226',w/2-44,27,88,12)
}
export function doorWindow(c,w,h){
  fill(c,'#172028',0,0,w,h)
  reflect(c,7,8,w-16,h-19)
  fill(c,'#879da8',6,h-10,w-12,3)
}
export function busWindow(c,w,h){
  fill(c,'#121c28',0,0,w,h)
  reflect(c,6,14,w-13,h-29,true)
  fill(c,'#202931',6,83,w-13,7);fill(c,'#a4b5b8',6,89,w-13,2)
  fill(c,'#202931',w*.423,14,8,71)
}
export function licence(c,w,h){
  fill(c,'#141b29',0,0,w,h);fill(c,'#ffffff',5,5,w-10,h-10)
  fill(c,'#7797b2',8,8,w-16,h-16)
  c.fillStyle='#f7f9ed';c.font='bold 51px "PingFang SC",sans-serif'
  c.textAlign='center';c.textBaseline='middle';c.fillText('粤 B · — — —',w*.5,h*.545,w-28)
}
export function intake(c,w,h){
  fill(c,'#13171b',0,0,w,h)
  for(let i=0;i<6;i++){
    strip(c,i*21,i*21+10,'#91969a','#30373b')
    c.fillRect(8,i*21,w-16,10)
  }
  for(let i=0;i<10;i++)fill(c,'#161b2199',i*52+19,0,5,h)
}
export function light(c,w,h){
  strip(c,0,h,'#464d54','#f8f6ed','#bbcbd4','#535e64')
  c.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){disc(c,44+i*79,52,35,'#afb6b7');disc(c,44+i*79,52,28,'#fffde9')}
  fill(c,'#fffdf7',5,97,w-10,16)
}

export const liveries=[
  ['#f2bf31','#6c3378','#d69c31'],['#19729e','#2d2060','#338ab5'],
  ['#7cced9','#367ea5','#80c7d3'],['#e9dfcd','#d5a75a','#edcb79'],['#edede6','#b42b37','#eee9dc']
]
// Four families of full coach wraps visible in the university's 2023
// student handbook (printed p. 27). The murals below are new illustrations.
export function coachPaint(n){
  return (c,w,h)=>{
    const [paint,band,front]=liveries[n]
    fill(c,paint,0,0,w,h)
    c.save()
    const poly=(color,...points)=>{
      c.fillStyle=color;c.beginPath()
      for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
      c.closePath();c.fill()
    }
    if(n===0){
      poly(band,40,0,148,0,156,144,248,9,310,0,199,217,116,243)
      poly(band,532,0,619,0,612,115,787,0,832,20,630,256,588,256,527,115)
      poly('#0c1521',609,230,714,55,852,0,1016,181,955,171,796,82)
      c.strokeStyle='#2c2033';c.lineWidth=9
      c.beginPath();c.moveTo(16,164);c.bezierCurveTo(105,2,270,174,400,35)
      c.bezierCurveTo(324,174,560,125,509,235);c.stroke()
      for(const [x,y,r] of [[412,119,51],[818,92,35],[219,65,19],[144,79,29],[474,186,19]]){
        for(let k=0;k<4;k++){
          c.save();c.translate(x,y);c.rotate(Math.PI*k/4)
          poly(k%2?'#48274b':'#faf4d0',-6,0,0,-r,5,0,0,r)
          c.restore()
        }
        disc(c,x,y,7,'#fffcdb')
      }
    }else if(n===1){
      const mixed=['#ef9b31','#91467f','#553780','#377d46','#137e9d','#c94c41','#cc5d73','#519a8a','#dfcf50']
      for(let i=0;i<19;i++){
        const a=i*60-136
        poly(mixed[i%9],a,0,a+88,0,a+183,h,a+92,h)
        for(let j=0;j<4;j++){
          c.save();c.translate(a+j*19+36,j*59+13);c.rotate(i*.72-j*.44)
          c.fillStyle=mixed[(5*i+4*j)%9]
          c.beginPath();c.ellipse(0,0,47,21,0,0,Math.PI*2);c.fill()
          disc(c,8,3,11,mixed[(3*i+2*j)%9]);c.restore()
        }
      }
      poly('#413589',288,0,473,0,580,256,353,256)
      for(let i=0;i<8;i++){
        c.save();c.translate(410,123);c.rotate(i*Math.PI/4)
        poly('#ffea8f',0,12,39,82,8,117,-5,100,-15,46);c.restore()
      }
      disc(c,414,121,24,'#ede7da')
    }else if(n===2){
      poly('#5296c4',-1,0,520,0,183,183,0,111)
      poly('#50969b',224,256,608,23,851,256)
      poly('#9bdbd8',336,256,624,54,818,256)
      poly('#4283af',488,0,950,0,711,115)
      for(let j=0;j<22;j++){
        const x=24+j*34,t=41+86*Math.cos(.31*j)**2
        fill(c,j%3?'#317b94':'#d8edd7',x,238-t,32,t)
        for(let b=246-t;b<222;b+=15)for(let i=0;i<3;i++)fill(c,'#e3f4d7',x+4+9*i,b,4,7)
      }
    }else if(n===4){
      // The depot row seen from above in panorama 2 has white roofs
      // and scarlet lower doors. The side graphic is an approximation.
      fill(c,band,0,58,w,h)
      fill(c,'#c23539',0,149,w,68)
      fill(c,'#d4bb84',0,48,w,10)
      fill(c,'#e7e3ce',0,211,w,4)
      poly('#ebede8',678,0,772,0,526,245,481,245)
      poly('#be973f',779,0,801,0,571,245,550,245)
    }else{
      poly(front,0,0,113,0,433,256,0,256)
      poly('#d6a351',220,0,477,0,631,256,402,256)
      for(const [x,y] of [[326,156],[607,117]]){
        c.save();c.translate(x,y)
        for(let i=0;i<13;i++){
          c.rotate(Math.PI*2/13)
          c.fillStyle=i%2?'#b26f57':'#f8efd6';c.strokeStyle='#844438';c.lineWidth=2
          c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-20,48,-61,140,17,157)
          c.bezierCurveTo(34,129,81,52,0,0);c.fill();c.stroke()
        }
        c.restore()
      }
    }
    poly(front,823,256,1008,20,1024,20,1024,256)
    fill(c,'#25313b',0,0,w,6)
    poly('#172332',749,0,1024,0,1024,99)
    poly('#2d4656',832,0,1024,0,1024,68)
    fill(c,'#3a2c3986',0,241,w,9);fill(c,'#eee4c4',0,250,w,3)
    for(let i=0;i<12;i++){
      const x=40+82*i
      fill(c,'#26263080',x,9,1.6,242)
      fill(c,'#f3ecdc6e',x+2,9,1.5,242)
      fill(c,'#e7a450',x,220,11,4)
    }
    for(let i=0;i<14;i++)fill(c,'#171523ad',26,26+i*8,97,3)
    fill(c,'#22334368',0,145,w,3)
    for(let i=0;i<4;i++)fill(c,'#343239',330+i*97,162,19,5)
    fill(c,'#101d2d',912,20,6,230)
    poly('#1a2935',924,94,1008,140,1008,191,925,196)
    c.restore()
  }
}
