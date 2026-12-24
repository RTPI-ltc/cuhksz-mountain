// Draw the window, nested shield and three shoots in the colours of Muse.
// The same vector motif is sliced into the risers on the approach to the
// public court. It contains no image data from the college web site.
function paint(c,w,h){
  c.scale(w/360,h/480)
  const jade='#145746',ochre='#d1b389',cream='#f4efda',green='#2d684e'
  function shield(x,y,width,curve,color){
    const right=x+width,mid=x+width/2,b=curve+width*.326
    c.beginPath()
    c.moveTo(x,y);c.lineTo(right,y);c.lineTo(right,curve)
    c.bezierCurveTo(right,b-width*.066,mid+width*.092,b-width*.128,mid,b)
    c.bezierCurveTo(mid-width*.092,b-width*.128,x,b-width*.066,x,curve)
    c.closePath();c.fillStyle=color;c.fill()
  }
  function block(x,y,a,b,color=ochre){
    c.fillStyle=color;c.fillRect(x,y,a,b)
  }
  shield(9,10,342,356,ochre)
  block(13,14,334,51,jade)
  for(const i of [-1,1]){
    const x=180+151*i
    block(x-16,53,32,116,jade)
    c.fillStyle=ochre;c.beginPath()
    for(let j=0;j<10;j++){
      const a=(j/5-.5)*Math.PI,r=j%2?5:11.8
      c.lineTo(x+Math.cos(a)*r,39+Math.sin(a)*r)
    }
    c.closePath();c.fill()
    for(let j=0;j<6;j++)for(const side of [-1,1]){
      c.beginPath();c.ellipse(x+5*side,67+j*17.35,3.97,8,-side*.846,0,2*Math.PI);c.fill()
    }
  }
  c.fillStyle=ochre;c.textAlign='center';c.font='bold 23px "Songti SC",serif'
  c.fillText('道器并重 · 兼善天下',180,48,252)
  shield(45,65,270,344,cream)
  shield(51,72,258,342,ochre)
  shield(64,84,232,337,jade)
  block(82,103,196,122)
  for(const x of [99,188])for(const y of [119,172])block(x,y,73,37,jade)
  c.font='bold 23px "Helvetica Neue",Arial,sans-serif';c.fillStyle=ochre
  c.fillText('MUSE COLLEGE',180,251,195)
  c.lineWidth=16;c.strokeStyle=ochre
  for(const i of [-1,1]){
    c.beginPath();c.moveTo(180+i*61,354)
    c.quadraticCurveTo(180+i*90,336,180+i*90,307)
    for(const [x,y] of [[90,268],[55,268],[55,309]])c.lineTo(180+i*x,y)
    c.bezierCurveTo(180+i*55,355,180,361,180,361);c.stroke()
    block(180+145*i,193,11,11,green)
    for(let j=0;j<3;j++){
      c.beginPath();c.ellipse(180+i*14.3,274+j*28,7.5,19.2,-i*.937,0,2*Math.PI);c.fill()
    }
    c.save();c.translate(180+i*148,281);c.rotate(i*Math.PI*.5)
    c.fillStyle=jade;c.font='bold 17px Georgia,serif'
    c.fillText(i===1?'Dedication to Humanity':'Principles and Practice',0,5,148);c.restore()
  }
}
export function museCrest(k){
  return k.art.illustration('Muse College · three shoots',384,512,paint)
}
export function facadeShield(e,x,y,r){
  const w=r*.806,h=r*1.075
  const p=(u,v)=>e.l.q(x+u,.231,y+v)
  museCrest(e.l.k)([p(-w,-h),p(w,-h),p(w,h),p(-w,h)])
}
