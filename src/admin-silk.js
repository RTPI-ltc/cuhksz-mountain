// Administration at the time of VR 1 / 10 / 11 / 14. The distant
// ceremonial couplets are condensed to their legible phrases. The
// feather mark, damask and lettering are drawn here, without photos.
const gold='#ffe78f',paper='#fffdf1'
const face='"Kaiti SC","STKaiti","KaiTi","Noto Serif CJK TC","Songti TC",serif'
function fabric(c,w,h,wide){
  const shade=c.createLinearGradient(0,0,w,.31*h)
  for(const [i,color] of [[0,'#50286b'],[.36,'#71378b'],[.57,'#643277'],[1,'#48215e']])
    shade.addColorStop(i,color)
  c.fillStyle=shade;c.fillRect(0,0,w,h)
  c.strokeStyle='#d0a0e518'
  const r=wide?64:39
  c.lineWidth=r*.19
  for(let j=0;j<14;j++)for(let i=0;i<(wide?10:4);i++){
    const x=i*2.35*r+(j%2)*r,y=j*2.14*r
    c.beginPath()
    c.moveTo(x-r,y)
    c.bezierCurveTo(x-r,y-r*1.23,x+.71*r,y-r*.89,x+.69*r,y)
    c.bezierCurveTo(x+.62*r,y+.92*r,x-r*.47,y+r*.77,x-r*.46,y+.14*r)
    c.bezierCurveTo(x-r*.43,y-.19*r,x,y-.19*r,x,y+.24*r)
    c.stroke()
  }
  for(let i=0;i<w;i+=3){
    const light=.5+.36*Math.cos(.037*i)+.14*Math.cos(.089*i)
    c.fillStyle='rgba(253,228,246,'+(.044*light)+')'
    c.fillRect(i,0,3,h)
  }
  c.textAlign='center';c.textBaseline='middle'
}
function letters(c,text,x,y,step,size,angle=0){
  c.save()
  c.translate(x,y);c.rotate(angle)
  c.fillStyle=gold;c.font='bold '+size+'px '+face
  c.shadowColor='#3d1454';c.shadowBlur=1.26;c.shadowOffsetY=2.5
  Array.from(text).forEach((letter,i)=>c.fillText(letter,Math.cos(1.86*i)*1.59,i*step,size*.96))
  c.restore()
}
function stamp(c,plume,x,y,scale){
  c.save();c.translate(x,y);c.scale(scale,scale)
  c.fillStyle='#ebce7a';c.beginPath();c.moveTo(-45,-47);c.lineTo(45,-47)
  c.quadraticCurveTo(48,36,0,49);c.quadraticCurveTo(-48,36,-45,-47);c.fill()
  c.translate(-40,-42);c.fillStyle='#723259'
  c.fillRect(0,0,80,57)
  c.beginPath();c.moveTo(0,56);c.lineTo(40,84);c.lineTo(80,56);c.fill()
  plume(c,80,80)
  c.fillStyle=paper;c.font='bold 15px '+face
  c.fillText('香港中文大學（深圳）',40,104,174)
  c.font='9px serif'
  c.fillText('The Chinese University of Hong Kong, Shenzhen',40,123,213)
  c.restore()
}
function hang(e,key,a,b,lo,hi,w,h,paint){
  const d=.409,q=e.l.q
  for(const y of [lo,hi])e.bar(a-.036,b+.036,y-.043,y+.043,0xaeaaad,.085,d-.075)
  e.l.k.art.illustration(key,w,h,paint)([q(a,d,lo),q(b,d,lo),q(b,d,hi),q(a,d,hi)])
}
export function couplets(west,plume){
  for(const [side,near,far] of [[0,9.201,15.421],[1,13.09,25.037]]){
    const lines=[['大鵬展翅','龍崗會師'],['今日桃李芬芳','明日國家棟樑']]
    for(let j=0;j<2;j++){
      const x=j!==side?near:far,msg=lines[j]
      hang(west[side],'Administration · '+msg[0],x,x+2.527,5.263,15.542,256,1024,(c,w,h)=>{
        fabric(c,w,h,false)
        stamp(c,plume,128,68,.973)
        const n=msg[0].length,step=681/n
        for(let a=0;a<2;a++)letters(c,msg[a],169-a*86,231+step*.47,step,74)
      })
    }
  }
}
// The same banner is visible under the bridge and from the flower basket.
export function calligraphy(end,plume){
  hang(end,'Administration · 一腔熱血',4.82,17.333,5.475,16.348,1024,896,(c,w,h)=>{
    fabric(c,w,h,true)
    const rows=['一腔熱血','百年大學','千載品牌','萬世良心']
    for(let j=0;j<4;j++)letters(c,rows[j],844-j*222,118+j%2*46,142,119,.013*(j-2))
    c.fillStyle='#f5f5f2';c.fillRect(0,708,w,188)
    stamp(c,plume,208,787,1.031)
    c.fillStyle='#534656';c.font='32px '+face;c.fillText('香港中文大學（深圳）',697,783)
    c.font='17px serif';c.fillText('The Chinese University of Hong Kong, Shenzhen',697,831)
    c.strokeStyle='#b0a294';c.lineWidth=2;c.beginPath();c.moveTo(437,808);c.lineTo(957,808);c.stroke()
  })
}

// The character sequence is picked from the banner pair facing the
// auditorium, independent of the shorter design on the west facade.
export function bridgeScrolls(e,plume){
  const pair=[[3.262,'不忘明天係國家棟梁'],[8.867,'諸位今天是桃李芬芳']]
  for(const [a,text] of pair){
    hang(e,'Administration · Shaw view · '+text,a,a+2.19,5.214,16.874,256,1360,(c,w,h)=>{
      fabric(c,w,h,false)
      stamp(c,plume,128,79,1.091)
      letters(c,text,128,258,121.86,114)
    })
  }
}
