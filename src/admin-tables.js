// Two concentric timber desks, radial swivel seats and the four
// rising rows around them. The outer bank is interrupted on its axis.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {fittings} from './fittings-batch.js'
import {chair,ring} from './meeting-boards.js'

export const x=-.108,z=-5.788
const wood=0xbc742b,gold=0xf8cd76,amber=0xe6a74f,walnut=0x733915,hide=0xfff3e2,metal=0x282424
const rho=(a,r)=>[x+Math.cos(a)*r,z+Math.sin(a)*r]
const back=[4.419,4.641,5.192,5.406,6.167,6.431,7.302,7.574]

function microphone(s){
  const {q,k,post}=s
  post(0,0,.098,.155,.001,.021,metal)
  post(0,-.054,.063,.032,.019,.025,0x842914)
  beam(k,q(0,0,.017),q(.018,.007,.107),.011,.011,metal)
  beam(k,q(.018,.007,.107),q(.019,.19,.187),.011,.011,metal)
  beam(k,q(.019,.163,.175),q(.019,.223,.202),.022,.022,ink)
}
function desks(s){
  const {k,post,q}=s,chairs=[],mics=[]
  for(const [j,r,R,d,n] of [[0,1.114,1.537,1.771,17],[1,2.693,3.037,3.191,32]]){
    // A service gap behind the far run leaves both rings reachable.
    const gap=j?.165:.309,a=-pi/2+gap,b=3*pi/2-gap
    ring(s,x,z,r,r+.071,.017,.609,wood,88,a,b)
    ring(s,x,z,r-.009,r+.069,.009,.067,walnut,88,a,b)
    ring(s,x,z,r-.013,R,.609,.675,amber,88,a,b)
    ring(s,x,z,R-.037,R+.011,.643,.68,gold,88,a,b)
    ring(s,x,z,r-.014,r+.018,.672,.686,wood,88,a,b)
    for(let i=0;i<n;i++){
      const t=a+(i+.5)*(b-a)/n,yaw=t-pi*.5
      const [u,v]=rho(t,d+.031*Math.cos(i*13.1))
      const w=yaw+.047*Math.sin(i*2.086)
      post(u,v,.457,.383,.402,.455,hide,hide,w)
      post(u-.213*Math.sin(w),v+.213*Math.cos(w),.449,.051,.508,.913,hide,hide,w)
      k.art.contact(s,u,v,.631,.584,w,.531)
      chairs.push([s,u,v,0,w,[.952,.935,.919]])
      mics.push([s,...rho(t,r+.057),.682,yaw])
      const ray=(r,h)=>q(...rho(t-(b-a)*.5/n,r),h)
      beam(k,ray(r+.028,.678),ray(R-.031,.678),.003,.004,0xcc8338)
      if(i%2===0)post(...rho(t,r+.155),.066,.221,.027,.621,wood,wood,yaw)
    }
  }
  fittings(k,'W201 · ivory swivel chairs',chairs,chair)
  fittings(k,'W201 · gooseneck microphones',mics,microphone)
}

function seat(s){
  const {q,k,post}=s
  for(const m of signs){
    const v=.262*m
    post(v,0,.047,.421,.002,.049,metal)
    beam(k,q(v,0,.023),q(v,.087,.562),.057,.061,metal)
    post(v,.018,.047,.435,.341,.617,wood)
    post(v,.024,.063,.473,.607,.652,amber)
    post(v,-.002,.053,.383,.413,.588,hide)
    beam(k,q(v,-.213,.363),q(v,-.213,.634),.031,.037,walnut)
  }
  post(0,.041,.498,.427,.31,.422,wood)
  post(0,.013,.495,.378,.416,.477,hide)
  beam(k,q(0,.149,.433),q(0,.258,1.024),.514,.122,hide)
  beam(k,q(0,.094,.481),q(0,.159,.778),.452,.069,0xf2e1c7)
  beam(k,q(0,.175,.81),q(0,.205,.989),.448,.047,0xfff1cb)
  beam(k,q(0,.231,.479),q(0,.32,.967),.509,.041,wood)
  // Punched timber seat pan and the contrasting row of holes.
  for(let u=-3;u<=3;u++)for(let j=0;j<3;j++){
    const X=u*.058,h=.334+j*.033
    k.quad(q(X-.009,-.175,h),q(X+.009,-.175,h),q(X+.009,-.175,h+.012),q(X-.009,-.175,h+.012),walnut)
  }
}

const end=-8.521
export const contour=[[-9.949,end],[-9.949,-4.701],[-9.145,-1.871],[-5.127,3.852],
  [4.851,3.852],[8.836,-1.854],[9.251,-4.903],[9.251,end]]
function curve(r){
  const a=Math.asin((end-z)/r),N=66
  return Array.from({length:N+1},(_,i)=>rho(a+(pi-2*a)*i/N,r))
}
function risers(s){
  const {k}=s
  for(let i=0;i<8;i++){
    const a=back[i],h=.105*(i+1),start=Math.asin((end-z)/a)
    const points=curve(a).concat(i===7?contour:curve(back[i+1]).reverse())
    s.base(points,-.076,h-.011,0x8d7861,0x8a7a69)
    s.fill(points,'forumWool',h,0xf9efe6)
    ring(s,x,z,a-.006,a+.038,h-.016,h+.005,gold,66,start,pi-start)
  }
  k.passage('W201 · centre stair between the two banks',
    ...[-1.88,...back.map(r=>r+z+.067).slice(0,4),0,...back.map(r=>r+z+.067).slice(4),2.886]
      .map((v,i)=>s.q(.004,v,Math.min(i-(i>4?1:0),8)*.105)))
  k.flush('W201 · radiating carpet steps and brass nosings')
}

function gallery(s){
  const {k}=s,places=[]
  for(const [i,r] of [4.947,5.864,6.944,8.082].entries()){
    const h=(i+1)*.21
    for(const m of signs){
      const start=Math.asin((i===3?2.56:i===2?1.877:1.136)/r),end=Math.acos(-2.24/r)
      const aisle=1.243,gap=.455/r
      for(const [u,v] of [[start,aisle-gap],[aisle+gap,end]]){
        const n=Math.floor((v-u)*r/.568)
        for(let j=0;j<n;j++){
          const a=u+(v-u)*(j+.5)/n,b=-m*a
          const X=x+r*Math.sin(a)*m,Z=z+r*Math.cos(a)
          if(X< -9.42||X>8.968)continue
          const t=room(s,X,Z,b,h)
          t.post(0,.002,.477,.367,.387,.451,hide)
          t.post(0,.217,.479,.059,.461,.818,hide)
          places.push([s,X,Z,h,b,[.966,.886,.936]])
        }
      }
      const cut=Math.asin(1.028/4.476),a=m>0?-.65:pi*.5+cut,b=m>0?pi*.5-cut:pi+.65
      if(i===0){
        ring(s,x,z,4.334,4.409,.021,.941,wood,58,a,b)
        ring(s,x,z,4.321,4.659,.934,.998,amber,58,a,b)
        ring(s,x,z,4.341,4.414,.007,.088,walnut,58,a,b)
        ring(s,x,z,4.318,4.341,.962,1.017,gold,58,a,b)
      }
    }
  }
  fittings(k,'W201 · upholstered folding seats',places,seat)
}

export function forum(s){
  risers(s)
  desks(s)
  gallery(s)
}
