// School album photos DSC03591 and the three-quarter view show a
// ceremonial pair by the last letter. Build each as one small sculpture.
// All profiles are generated here. No photo billboards or copied meshes.
import {pi,site,signs} from './site.js'
import {column,beam} from './spatial.js'

const linen=0xfffaeb,white=0xfaf7f1,pink=0xe3a4a4,gold=0xdfb334
const dark=0x27262a,cherry=0x9a2225,jade=0x226345,navy=0x142929

function figure(s,j,pebble){
  const {k}=s,A=j>0,c=A?0xc4e2de:0xffe6a6
  const t=site(k,[...s.p(13.634,10.18+j*.557),s.angle-.137*j],82.29)
  const {q}=t,ball=(x,z,y,w,d,h,col,lean=0,n=10)=>pebble(t,x,z,y,w,d,h,col,lean,pi/2,n)
  const rod=(a,b,r,c,R=r)=>beam(k,q(...a),q(...b),r,r,c,R,R)
  const stroke=(points,r,color)=>{
    for(let i=1;i<points.length;i++)rod(points[i-1],points[i],r,color)
  }
  function pleats(profile,colours,steps=24){
    let prev
    for(let i=0;i<profile.length;i++){
      const [h,r,d,v=0]=profile[i]
      const row=Array.from({length:steps},(_,a)=>{
        const w=2*pi*a/steps,f=a%2?.984:1
        return q(r*f*Math.cos(w),d*f*Math.sin(w),h+v*Math.abs(Math.cos(w)))
      })
      if(prev)for(let m=0;m<steps;m++){
        const n=(m+1)%steps,C=colours[i-1]
        k.quad(prev[m],row[m],row[n],prev[n],m%2&&C===linen?0xeee5cd:C)
      }
      prev=row
    }
  }
  for(const i of signs){
    ball(.126,i*.157,.074,.183,.121,.073,A?0x423d38:white)
    if(!A)ball(.029,i*.118,.292,.263,.214,.244,0xe5d899)
  }
  if(A){
    pleats([[.114,.053,.09],[.096,.354,.457],[.139,.347,.456],[.473,.239,.309],[.504,.245,.305],
      [.534,.247,.294],[.859,.212,.244],[.914,.175,.187]],[0x897451,gold,0xf6eac1,linen,gold,linen,white])
    for(const i of signs){
      rod([0,i*.193,.886],[.098,i*.349,.466],.143,linen,.154)
      ball(.097,i*.318,.433,.091,.089,.106,white)
    }
    pleats([[.841,.229,.356,-.265],[.88,.233,.361,-.252],[.89,.245,.372,-.029],
      [1.034,.206,.32,-.023],[1.077,.147,.231]],[0xc39c19,gold,linen,white])
    for(const i of signs){
      rod([.247,0,.851],[.145,i*.344,.61],.056,gold,.039)
      ball(.248,i*.042,.806,.04,.037,.056,cherry,-.629*i,8)
    }
    rod([.252,0,.815],[.252,-.018,.598],.022,cherry)
    rod([.263,-.018,.639],[.266,-.018,.574],.025,cherry,.05)
    rod([.217,.028,.274],[.206,-.626,.558],.035,0x8f4629)
    for(const z of [-.064,-.424,-.591])ball(.22,z,.29-z*.435,.023,.024,.027,0xffd887,0,7)
    rod([.168,-.64,.49],[.19,-.654,.558],.02,cherry,.008)
    ball(.212,-.641,.566,.038,.041,.044,gold)
  }else{
    ball(-.02,0,.661,.23,.229,.341,linen)
    pleats([[.47,.231,.25,-.095],[.792,.21,.21],[.939,.166,.153]],[jade,jade])
    for(const i of signs){
      rod([.003,i*.171,.861],[.081,i*.356,.534],.169,0xdce9df,.148)
      ball(.049,i*.223,.783,.117,.102,.129,0xdce9df)
      ball(.102,i*.356,.509,.094,.084,.089,linen)
      ball(.227,i*.076,.88,.034,.079,.052,navy,-i*.47,8)
    }
    for(const h of [.525,.627,.73,.88])ball(.229,0,h,.031,.029,.028,dark,0,7)
    rod([.137,-.302,.854],[.216,-.39,.444],.092,0x412435)
    rod([.192,-.304,.858],[.267,-.39,.449],.064,0xe4d5c7)
    rod([.21,-.261,.86],[.29,-.344,.452],.019,0x602239)
  }
  // Domed caps, projecting white cheeks, painted inner ear and a pair
  // of glints. The two heads face in slightly different directions.
  ball(-.012,0,1.263,.272,.291,.277,c,0,14)
  for(const i of signs){
    ball(-.041,i*.129,1.692,.072,.103,.291,c,i*.236,12)
    ball(.025,i*.128,1.699,.032,.066,.224,pink,i*.236)
    ball(.093,i*.126,1.118,.242,.213,.201,white,0,12)
    ball(.308,i*.225,1.102,.037,.062,.047,0xf0c3b7,0,8)
    ball(.277,i*.149,1.222,.065,.058,.061,0x252427,0,10)
    ball(.336,i*.132,1.24,.011,.017,.017,0xfffbe8,0,6)
    stroke([[.356,0,1.116],[.351,i*.043,1.09],[.352,i*.09,1.096],[.342,i*.115,1.124]],.012,0x623532)
  }
  ball(.302,0,1.125,.053,.117,.078,0xfff9ed)
  ball(.367,0,1.159,.033,.036,.027,0x943839,0,8)
  rod([.359,0,1.144],[.365,0,1.105],.013,0x522d23)
  ball(.354,0,1.08,.009,.038,.016,0xd46f77,0,7)
  if(!A){
    const D=a=>[.353,.145+.112*Math.cos(a),1.227+.107*Math.sin(a)]
    for(let i=0;i<18;i++)rod(D(pi*i/9),D(pi*(i+1)/9),.017,dark)
    rod([.352,.254,1.227],[.13,.31,1.239],.023,dark)
  }else ball(.23,0,1.397,.021,.016,.026,cherry,0,6)
}
export function pairedSculptures(s,pebble){
  for(const j of signs)figure(s,j,pebble)
  const pole=site(s.k,[...s.p(12.638,11.64),s.angle-pi/2],s.y(12.638,11.64))
  const {post,sign}=pole
  post(0,0,.172,.164,.127,6.147,0x858682)
  post(0,0,.264,.268,.132,.97,0x7f837f)
  post(0,.007,.253,.202,5.921,6.253,0xb5b7b6)
  for(const j of signs){
    const u=j*.449
    post(u,0,.62,.029,4.629,5.9,0x345151)
    for(const y of [4.62,5.888])post(u,0,.756,.065,y,y+.036,0x848886)
    sign([u-.257,.021],[u+.257,.021],4.87,5.608,j===1?'思':'廷','MUSE',
      {fg:'#e9e8da',serif:true})
    post(u-.264*j,0,.034,.038,4.606,5.929,0xc3c4bf)
  }
  column(pole,0,0,.212,.132,.201,0x616562,9)
}
