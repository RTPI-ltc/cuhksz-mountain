// Original abstract panels. Only the location, format, direction of
// movement and colour families refer to the paintings in the public VR.
export function foyerArt(s){
  const {k}=s
  for(let i=0;i<4;i++){
    const left=i<2,even=i%2===0
    const ink=left?'#223642':'#131824',tone=left?'#e6d7b5':'#c4c3b9'
    const paint=k.art.illustration('Library · colour study '+(i+1),768,256,c=>{
      const arc=(x,y,r,a,b,tone,w,stretch=1)=>{
        c.strokeStyle=tone;c.lineWidth=w;c.beginPath()
        c.ellipse(x,y,r,r*stretch,.24,a,b)
        c.stroke()
      }
      c.fillStyle=tone;c.fillRect(0,0,768,256)
      const palette=left?['#d19a52','#f7d199','#bd4232','#d9c392','#855338','#467c8c','#486989','#efe1c7',ink]:
        ['#aa2c24','#e6723c','#edddbd','#79899c','#bd372c','#444d5a','#89888c','#f8f7df',ink]
      let seed=92196+i*157
      const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
      if(even){c.translate(768,0);c.scale(-1,1)}
      for(let j=0;j<7;j++){
        const start=65+j*127,peak=j%2?49:178
        arc(start,peak,155,-1.32,4,ink,112,.61)
        for(let l=0;l<19;l++)arc(start,peak,76+5.11*l,-1.43+rng(),3+rng(),
          palette[Math.floor(rng()*palette.length)],.8+rng()*5.48,.656)
      }
      for(let m=0;m<4;m++){
        c.save()
        c.translate(213+m*129,m%2?116:168)
        c.rotate((m%2?.21:-.47)+i*.17)
        for(let j=0;j<19;j++){
          const d=11+j*1.9
          c.beginPath();c.moveTo(-193,-15)
          c.bezierCurveTo(-63,9,-47,-83-j*2,144,3)
          c.bezierCurveTo(123,41+j*3,-9,d*3,-193,-15)
          c.fillStyle=j%3?ink:palette[(j+3*m)%9]
          if(j===0)c.fill()
          c.strokeStyle=j%3?palette[(j+m*4)%9]:'#f4eacd'
          c.lineWidth=.45+rng()*1.39;c.stroke()
        }
        c.restore()
      }
      for(let j=0;j<143;j++){
        c.fillStyle=j%3?'#fff8db':'#322b1f'
        c.beginPath();c.ellipse(740*rng(),256*rng(),.56+1.37*rng(),.94,rng(),0,Math.PI*2);c.fill()
      }
    })
    const x=left?26.361:43.409,z=even?-17.292:-26.033
    const at=(u,y)=>s.q(x,u,y)
    const a=z-8.329,b=z-.075,L=left?b:a,R=left?a:b
    paint([at(L,-1.789),at(R,-1.789),at(R,1.553),at(L,1.553)])
  }
}
