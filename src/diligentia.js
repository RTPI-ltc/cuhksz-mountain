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
  // The outer slab continues into the court. Keep the two pale strips
  // either side of the walk clear from the kerb right through the gate.
  const U=-.143,V=-4.708
  add(0,-10,14,44.83,-.54,-.012,0xafa89d)
  add(11.288,-.956,8.693,25,-1,-.003,0xaaa8a3)
  for(let j=0;j<3;j++)add(11.326,.835-j*.365,8.535,.385,-.067,.098*(j+1),0x918f89)
  s.patch(.02,1.238,13.83,22.302,'diliRed',.082,0xf7e6e2)
  s.patch(-12.71,6.7,12.09,9.37,'diliRed',.076,0xf7e6e2)
  s.patch(11.248,-6.165,8.626,12.902,'diliSlate',.303,0xf5f1ed)
  // The pale bands converge very slightly as they approach the street.
  // Each ends at its own point on the two-radius kerb (187D).
  for(const [x,X,end,w] of [[-6.147,-5.93,15.226,.479],[-2.539,-2.214,12.948,.807],
    [1.619,1.645,12.547,.802],[5.479,5.034,12.417,.464],[9.633,8.896,12.57,.838],
    [14.111,12.735,15.128,.821]]){
    s.stripe([x,x>7?.985:-8.805],[X,end],w,'granite',.119,0xe8e7f4)
  }
  for(const v of [3.98,7.29])s.patch(-9.92,v,6.42,.33,'granite',.105)
  const redBed={density:66,colors:[0xd72c3b,0xd31023,0xba1729,0xfb4260,0xd30927]}
  for(const j of [-1,1]){
    flowerTrough(s,postUV[0],postUV[1]+j*.614,1.82,.58,.048,redBed)
    azalea(s,U+3.691*j,V+.164,.943)
    flowerTrough(s,U+j*1.77,V-1.178,1.01,1.004,.094)
    const inner=U+2.565*j,outer=U+4.832*j
    add(inner,V,.594,.716,-.088,8.234,white)
    add(outer,V,.443,.615,-.082,8.175,white)
    add((inner+outer)/2,V,2.018,.546,5.11,6.279,white)
    for(const [x,w,y] of [[inner,.589,8.366],[outer,.455,8.257]]){
      add(x,V-.172,w,1.392,y-.52,y-.105,white)
      add(x,V-.217,w*.542,.615,y-.286,y,white)
      add(x,V+.356,.117,.068,.112,.206,0x292d34)
      add(x,V+.398,.091,.029,.148,.181,0x575868)
    }
    add(inner,V+.369,.556,.049,1.021,5.224,0xd4a451)
    label(j<0?'九萬里融合灣區繼往開來':'五周年求索學勤乘風破浪',
      gatePoint(inner,V+.401,3.123),.469,4.031,yaw,'#ad2534','#251419',true,true)
  }
  add(U,V,5.129,.636,5.62,7.115,white)
  label('學勤書院',gatePoint(U,V+.334,6.348),3.474,.948,yaw,null,'#221e1a',false,true)

  // A single outer row of piers below A. The red scroll is on the
  // street-facing pier, opposite the blue banners on C (VR 187 and 235).
  for(const z of [-.89,-8.42,-15.82]){
    add(7.31,z,1.105,.991,-.12,12.634,white)
    add(7.31,z,1.119,1.008,-.05,.791,0xb9b2a6)
  }
  add(7.31,-8.354,1.146,15.929,11.985,12.644,white)
  add(7.31,-.357,1.043,.065,.414,5.346,0x8c2737)
  for(const side of [-1,1]){
    label(side<0?'趁青春未老只爭朝夕':'當年華正茂聞雞起舞',
      gatePoint(7.31+side*.235,-.318,2.65),.453,4.047,yaw,'#902835','#fdf0d2',true,true)
  }
  label('學勤書院',gatePoint(7.31,-.316,4.958),.768,.245,yaw,null,'#fdf0d2',false,true)
  kit.passage('Diligentia · between the two gateway planters',s.q(U,11.67,.074),s.q(U,V,.072),s.q(U,-24.71,.083),s.q(U,-37.479,.089))
  kit.passage('Diligentia A · painted arcade to street',s.q(11.461,-22.48,.084),s.q(10.7,-12.783,.085),
    s.q(10.672,-12.503,.29),s.q(10.095,.093,.291),s.q(10.073,.881,.099),s.q(9.817,4.73,.057))
  flush('學勤書院 · white gateway')
  signpost(group,kit,gatePoint)
}
