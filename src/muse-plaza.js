// The broad treads at the north corner of Muse turn with the paving.
// A lower brick path follows the kerb and bypasses the raised wedge.
import {site,between,smooth} from './site.js'
import {museFrame} from './streetscape.js'
import {groundcover} from './border.js'

export function northPlaza(k){
  const g=site(k,museFrame),s=site(k,museFrame,0)
  // A level cap at the east end leaves a half-metre kerb at the
  // western parking bay. Follow the fall of the north road instead.
  const grade=x=>82.503+.02091*(x+4.989)
  const A=[[-7.085,-103.018],[24.947,-86.186],[35.65,-86.21]]
  const B=[[-4.989,-110.813],[25.396,-95.149],[32.739,-95.116]]
  const patch=[[-9.836,-104.644],A[1],A[2],[40.473,-78.193],[44.263,-66.024],[48.993,-51.774],
    [44.113,-44.127],[8.972,-60.329],[-16.241,-74.871]]
  g.fill(patch,'honey',.139,0xe9e1d5)
  for(let i=0;i<8;i++){
    const x=-9.401+i*6.943
    g.stripe([x,-101.54+i*3.751],[x,-71.743+i*3.966],.286,'granite',.153)
  }
  g.stripe([-23.79,-80.35],[43.121,-45.271],.41,'granite',.152)
  for(let j=0;j<8;j++)g.patch(45.219,-45.327+6.68*j,11.045,.283,'granite',.162)
  const tiles=[...B,[28.125,-106.647],[16.687,-112.008],[4.333,-108.738]]
  const raise=site(k,museFrame,grade)
  for(let j=0;j<tiles.length;j++)raise.panel(tiles[j],tiles[(j+1)%tiles.length],-1.431,-.007,0x857e76)
  raise.fill(tiles,'ash',0)
  const floor=(segment,t)=>between(A[segment],A[segment+1],t)
  const path=(segment,t,i)=>between(floor(segment,t),between(B[segment],B[segment+1],t),i/5)
  const level=(a,b,i)=>grade(b[0])-(1-i/5)*(grade(b[0])-g.y(...a)-.166)
  for(let m=0;m<2;m++){
    const n=m?7:18
    for(let j=0;j<n;j++){
      const x=j/n,y=(j+1)/n,a=floor(m,x),b=floor(m,y)
      for(let i=1;i<=5;i++){
        const p=path(m,x,i-1),q=path(m,y,i-1),r=path(m,x,i),t=path(m,y,i)
        const h=level(a,path(m,x,5),i),H=level(b,path(m,y,5),i),L=s.q(...p,h),R=s.q(...q,H)
        k.quad(L,R,s.q(...q,level(b,path(m,y,5),i-1)-.02),s.q(...p,level(a,path(m,x,5),i-1)-.02),0x8a8177)
        const run=[L,s.q(...r,h),s.q(...t,H),R]
        k.art.floor('ash',run,[p,r,t,q],0xede8e0,true)
        const nose=(u,v,y)=>s.q(...between(u,v,.061),y+.006)
        k.quad(s.q(...p,h+.006),s.q(...q,H+.006),nose(q,t,H),nose(p,r,h),0xbcb6ab)
        if(m===1&&j===n-1||m===0&&j===0){
          const [p0,p1,Y]=m?[q,t,H]:[p,r,h]
          k.quad(s.q(...p0,Y),s.q(...p1,Y),s.q(...p1,Y-1.2),s.q(...p0,Y-1.2),0x938c85)
        }
      }
    }
    for(const t of [.23,.703]){
      const lower=floor(m,t),upper=path(m,t,5)
      const points=[g.q(lower[0],lower[1]+1.421,.141)]
      for(let j=1;j<=5;j++)points.push(s.q(...path(m,t,j-.5),level(lower,upper,j)))
      k.passage('Muse · north plaza steps '+m+'-'+t,...points,s.q(upper[0],upper[1]-.828,grade(upper[0])))
    }
  }
  const lane=smooth([[43.145,-69.67],[39.521,-79.83],[36.851,-88.522],[33.983,-97.351],
    [31.038,-105.74],[28.38,-109.782],[24.749,-111.874],[20.388,-112.356],[14.385,-111.564]],5,false)
  g.path(lane,2.743,'granite',.181)
  g.path(lane,2.448,'redPavers',.197,false,0xf0ddda)
  for(const [x,z] of [[34.851,-79.411],[27.563,-106.234],[23.471,-109.015],[18.121,-110.578]]){
    if(z< -100){
      raise.tree(x,z,2.794,.41,2,.015)
      groundcover(raise,x,z,1.365,1.555,.58,11,.046)
    }else g.tree(x,z,3.419,.423,2,.068)
  }
  k.flush('Muse · broad stone steps and red path towards the parcel junction')
}
