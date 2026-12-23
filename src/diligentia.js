import {signpost,postUV} from './sign.js'
import {azalea,flowerTrough} from './horticulture.js'
import {site} from './site.js'
import {collegeFrame} from './dili-facades.js'
import * as T from 'three'

// Local right is parallel to the two flanking wings. The gate looks southwest.
// Forecourt dimensions and the sign are interpretive, not surveyed.
export const gatePoint=(u,v,h)=>[-485.80+.42666*u-.90441*v,82.27+h,-184.34+.90441*u+.42666*v]
export function entrance(group,kit) {
  const {box,flush}=kit
  kit.art.area('Diligentia · gate')
  const s=site(kit,collegeFrame,82.27)
  const yaw=1.13
  const floor=82.27
  const add=(u,v,w,d,b,t,c)=>{
    const [x,,z]=gatePoint(u,v,0)
    box(x,z,w,d,yaw,floor+b,floor+t,c,c,true)
  }
  const white=0xfdfbf8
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
  s.patch(0,1.15,13.69,21.85,'redPavers',.015)
  s.patch(-12.71,6.7,12.09,9.37,'redPavers',.02)
  for(const u of [-6.46,-3.16,.02,3.17,6.42])s.patch(u,1.33,.394,21.47,'granite',.064)
  for(const v of [3.98,7.29])s.patch(-9.92,v,6.42,.33,'granite',.069)
  const redBed={density:66,colors:[0xd72c3b,0xd31023,0xba1729,0xfb4260,0xd30927]}
  for(const j of [-1,1]){
    flowerTrough(s,postUV[0],postUV[1]+j*.614,1.82,.58,.023,redBed)
    azalea(s,4.24*j,.201,.891)
    flowerTrough(s,j*1.98,-1.12,1.07,1.11,.038)
  }
  for(const s of [1,-1]){
    add(s*3.14,0,.76,.82,-.15,8.34,white)
    add(s*5.26,0,.44,.55,0,8.77,white)
    add(s*5.26,0,1.28,.87,8.28,8.83,white)
    add(s*4.18,0,2.45,.72,5.74,6.81,white)
    add(s*3.14,.454,.685,.08,1.03,5.62,0xe2ac52)
    label(s<0?'九萬里融合灣區繼往開來':'五周年求索學勤乘風破浪',gatePoint(s*3.14,.502,3.335),.607,4.49,yaw,'#ad2534','#251419',true,true)
    add(s*5.26,0,.45,.62,8.4,8.97,white)
    add(s*3.14,-.32,.71,1.58,8.11,8.53,white)
    add(s*3.14,-.17,.49,.37,8.33,8.84,white)
  }

  add(0,0,5.65,.86,6.32,7.96,white)
  label('學勤書院',gatePoint(0,.445,7.17),4.56,1.25,yaw,null,'#221e1a',false,true)
  // The A wing is supported on open piers. Its end wall is recessed behind
  // the edge, leaving sky visible between the two sides of the gateway.
  for(const z of [-.89,-8.42,-15.82]){
    add(7.31,z,.88,.9,-.12,9.47,white)
    add(7.31,z,.918,.96,-.05,.57,0xb9b2a6)
  }
  add(7.31,-8.25,.94,15.73,8.96,9.57,white)
  add(-6.82,-7.41,.35,15.6,12.34,12.68,white)
  // The outermost frame of the high arcade bears a separate red banner.
  for(const z of [-.89,-8.42,-15.82])add(12.56,z,1.06,.941,-.1,9.46,white)
  add(12.56,-.388,.976,.065,.201,4.94,0x8c2737)
  for(const side of [-1,1]){
    label(side<0?'趁青春未老只爭朝夕':'當年華正茂聞雞起舞',
      gatePoint(12.56+side*.217,-.349,2.53),.421,4.19,yaw,'#932732','#fdf0d2',true,true)
  }
  flush('學勤書院 · white gateway')
  signpost(group,kit,gatePoint)
}
