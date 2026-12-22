import {signpost} from './sign.js'
import * as T from 'three'

// Local right is parallel to the two flanking wings. The gate looks southwest.
// Forecourt dimensions and the sign are interpretive, not surveyed.
export const gatePoint=(u,v,h)=>[-485.80+.42666*u-.90441*v,82.27+h,-184.34+.90441*u+.42666*v]
export function entrance(group,kit) {
  const {box,block,quad,oval,flush}=kit
  const yaw=1.13
  const floor=82.27
  const add=(u,v,w,d,b,t,c)=>{
    const [x,,z]=gatePoint(u,v,0)
    box(x,z,w,d,yaw,floor+b,floor+t,c,c,true)
  }
  const white=0xf5f1e4,graphite=0x263036,iron=0x394349
  const groupText=new T.Group()
  groupText.name='Diligentia College · lettering'
  group.add(groupText)
  const font='"Kaiti SC","STKaiti","KaiTi","Songti SC",serif'
  function label(text,location,w,h,angle,bg,ink,vertical=false,brush=false){
    const cv=document.createElement('canvas')
    cv.width=vertical?128:1024
    cv.height=Math.round(cv.width*h/w)
    const g=cv.getContext('2d')
    if(bg){g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height)}
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=ink
    g.font='bold '+Math.floor((vertical?cv.width:cv.height)*(brush?.78:.69))+'px '+(brush?font:'"PingFang SC",sans-serif')
    if(vertical||brush){
      Array.from(text).forEach((s,i)=>g.fillText(s,vertical?cv.width/2:cv.width*(i+.5)/text.length,
        vertical?cv.height*(i+.55)/text.length:cv.height*.53))
    }else g.fillText(text,cv.width/2,cv.height*.53,cv.width*.95)
    const map=new T.CanvasTexture(cv)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=8
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.36,transparent:false}))
    m.name=text
    m.rotation.y=-angle;m.position.set(...location)
    groupText.add(m)
  }
  // Red brick with pale stone borders and two longitudinal bands.
  add(0,-10,14,45,-.54,-.012,0xafa89d)
  // Entrance undercroft and grey stone forecourt.
  add(13.5,-1,13,25,-1,-.003,0xaaa8a3)
  for(let j=0;j<3;j++)add(13,.8-j*.37,12.3,.39,0,.093*(j+1),0x918f89)
  for(let j=-12;j<=12;j++){
    for(let k=-13;k<13;k++){
      const v=1+j*.945,u=(k+.5)*.845
      const tint=[0xb47562,0xbc806e,0xbe8770,0xc78c75,0xbe7e69][(j*j+k*k+52)%5]
      if(Math.abs(u)>6.85)continue
      add(u,v,.839,.937,-.018,0,Math.abs(k+.5)===3.5||j===11||j===-2?0xd4cdc2:tint)
    }
  }
  for(const s of [1,-1]){
    add(s*3.14,0,.76,.82,-.15,8.34,white)
    add(s*5.26,0,.44,.55,0,8.77,white)
    add(s*5.26,0,1.28,.87,8.28,8.83,white)
    add(s*4.18,0,2.45,.72,5.74,6.81,white)
    add(s*3.14,.454,.685,.08,1.03,5.62,0xe2ac52)
    label(s<0?'九萬里融合灣區繼往開來':'五周年求索學勤乘風破浪',gatePoint(s*3.14,.502,3.335),.607,4.49,yaw,'#d84b2d','#291713',true,true)
    for(const v of [-3,1.25,5]){
      const u=s*(v===5?5.96:4.55)
      const [x,,z]=gatePoint(u,v,0)
      block(oval(x,z,.49,.49,0,12),floor,floor+.58,0x62554c,0x392c26)
      add(u,v,.12,.12,.44,1.52,0x755343)
      for(let i=0;i<5;i++){
        const [a,,b]=gatePoint(u+.26*Math.sin(i*2.4),v+.26*Math.cos(i*2.4),0)
        const bush=new T.Mesh(new T.DodecahedronGeometry(.41),new T.MeshLambertMaterial({color:i>2?0xdd6b89:i%2?0x447e46:0x6a993e}))
        bush.position.set(a,floor+1.34+i*.154,b)
        bush.castShadow=bush.receiveShadow=true
        groupText.add(bush)
      }
    }
  }
  label('A',gatePoint(16.96,-36.3,2.62),1.5,1.3,yaw+Math.PI/2,null,'#f0eee5')
  label('Diligentia College',gatePoint(18.94,-45,3.52),6.4,.82,yaw+Math.PI/2,'#a65628','#f4ecdb')
  add(0,0,5.65,.86,6.32,7.96,white)
  label('學勤書院',gatePoint(0,.445,7.17),4.56,1.25,yaw,null,'#221e1a',false,true)
  for(let j=0;j<4;j++){
    add(6.54,-j*4.8,.56,.56,0,9.5,white)
    add(6.54,-j*4.8,.62,.62,0,.5,0xbebaa9)
  }
  add(6.51,-7.45,.88,15,9.5,10,white)
  add(6.64,-7.45,.74,15,10,18,0xe1be76)
  for(let k=0;k<4;k++){
    add(-6.50,-1.45-3.35*k,.25,.29,0,7.72,white)
    add(-6.53,-1.45-3.35*k,.56,3.24,3.35,3.62,white)
    for(let i=0;i<11;i++)add(-6.36,-1.86-3.35*k,.26,.96,4.2+.205*i,4.28+.205*i,white)
  }
  add(6.62,0,.82,.79,0,10,white)
  add(6.63,-7.5,.95,15.83,17.88,18.21,white)
  label('學勤書院',gatePoint(6.63,.435,13.82),.7,4.5,yaw,null,'#233d4d',true,true)
  flush('學勤書院 · white gateway')
  signpost(group,kit,gatePoint)
}
