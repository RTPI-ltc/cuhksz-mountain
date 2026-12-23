// Main public stair, the reading steps beside it, and the two hands of
// the stair in the library's tall central book hall. Heights are tied to
// the finished deck planes, with no invisible ramp under the walk.
import {pi,between,signs} from './site.js'
import {milk,frame,metal,edge} from './envelope.js'
import {beam,column} from './spatial.js'
import {levels,floor,inside,eastArc,arcBand,westHole,eastHole,westReading,eastReading} from './library-plan.js'
import {stair} from './teaching.js'
import {pot} from './sports-fixtures.js'
const oak=0xb77b43,ivory=0xf4f2e9,stone=0xece6db,grey=0x62656d

function guard(s,a,b,h=0,H=h,step=.208){
  const w=s.k.dist(a,b)
  if(w<.014)return
  const n=Math.max(1,Math.ceil(w/step))
  for(const [t,d,r,c] of [[.062,.108,.083,ivory],[1.063,.085,.047,milk],[1.116,.111,.083,oak]]){
    beam(s.k,s.q(...a,h+t),s.q(...b,H+t),d,r,c)
  }
  const p=(j,v)=>s.q(...between(a,b,j/n),h+(H-h)*j/n+v)
  for(let j=0;j<n;j++){
    if(j%5===0)beam(s.k,p(j,.016),p(j,1.096),.042,.042,ivory)
    else{
      const x=p(j,.066),y=p(j,1.063)
      const d=.018*(b[0]-a[0])/w,e=.018*(b[1]-a[1])/w
      const A=between(a,b,j/n)
      const m=(sign,t)=>s.q(A[0]+d*sign,A[1]+e*sign,h+(H-h)*j/n+t)
      s.k.quad(m(-1,.061),m(1,.061),m(1,1.071),m(-1,1.071),ivory)
      s.k.quad(x,y,s.q(A[0]+e,A[1]-d,h+(H-h)*j/n+1.063),s.q(A[0]+e,A[1]-d,h+(H-h)*j/n+.073),0xc8c4bf)
    }
  }
}
function rails(s,P){
  for(let i=1;i<P.length;i++)guard(s,P[i-1],P[i])
}
function atriumFlight(s,i,right){
  const room=floor(s,i),{k}=room,rise=levels[i+1]-levels[i],n=Math.ceil(rise/.17)
  const step=rise/n
  // Climb towards the end of the wing. The gently curved flight uses
  // concentric tread edges instead of rotating a straight run.
  const xy=right?(t,b=0)=>eastArc(t,-1.377+b):(t,b=0)=>[426.349-10.879*t,-60.584+b]
  const q=(t,b,h)=>room.q(...xy(t,b),h)
  const w=1.11
  const test=[q(-.091,0,0)]
  for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n,h=step*(j+1)
    const P=(u,t)=>q(u,t*w,h),R=(u,t)=>q(u,t*w,h-step-.174)
    k.quad(P(a,-1),P(a,1),P(b,1),P(b,-1),grey)
    k.quad(R(a,-1),R(b,-1),R(b,1),R(a,1),milk)
    k.quad(P(a,-1),R(a,-1),R(a,1),P(a,1),0x54545c)
    for(const side of signs)k.quad(P(a,side),P(b,side),R(b,side),R(a,side),ivory)
    beam(k,q(a,-w,h-.006),q(a,w,h-.006),.052,.039,0xd7b47e)
    test.push(q((a+b)/2,0,h))
  }
  for(const side of signs){
    const pieces=right?9:1
    for(let j=0;j<pieces;j++){
      const a=j/pieces,b=(j+1)/pieces
      guard(room,xy(a,w*side),xy(b,w*side),a*rise+.041,b*rise+.041,.152)
    }
  }
  test.push(q(1.079,0,rise))
  k.passage(right?'Library · curved stair':'Library · bridge stair '+(i+1),...test)
}

function gallery(s,i){
  const room=floor(s,i)
  // The last step is flush with the free side of the bridge. Guard only
  // the unused end on a floor with an outgoing stair.
  if(i<5)atriumFlight(s,i,i===3)
  if(i<3)return
  const [a,b,c,d]=westHole
  rails(room,[a,d])
  guard(room,[415.496,-59.474],b)
  if(i===3)guard(room,d,c)
  else guard(room,[426.113,-59.474],c)
  if(i===4)guard(room,a,[415.496,-59.474])
  rails(room,[b,c])
  rails(room,arcBand())
  const u=arcBand(-8.53).reverse()
  rails(room,u)
  if(i===3)guard(room,u.at(-1),eastArc(0,-2.487))
  else guard(room,u.at(-1),eastArc(0))
  if(i===4)guard(room,u[0],eastArc(1,-2.487))
  else guard(room,u[0],eastArc(1))
  if(i===4||i===5){
    const P=i===4?westReading:eastReading
    rails(room,[...P,P[0]])
    for(let j=0;j<P.length;j++){
      const e=edge(room,P[j],P[(j+1)%P.length])
      e.bar(0,e.w,-.692,-.017,milk,.131,-.067)
    }
  }
  // Test the slanted bridge in both directions including the transitions
  // to the curved outer bookcase and the lift lobby.
  s.k.passage('Library · reading bridge '+(i+1),room.q(428.457,-64.71),room.q(427.858,-61.968),
    room.q(426.896,-57.681),room.q(426.817,-53.418),room.q(426.654,-51.543))
}
function grand(l,panes){
  const {k}=l
  const ground=floor(l,0),lobby=floor(l,1),upper=floor(l,2)
  const strip=inside(lobby,0,0)
  const len=9.591,start=-25.373
  for(const [s,x,w,i] of [[ground,28.41,3.141,0],[lobby,31.752,3.848,1]]){
    const rise=levels[i+1]-levels[i]
    stair(s,x,start,0,rise,len,w,-pi/2,ivory)
    for(const t of signs){
      const u=x+(w*.5-.081)*t
      beam(k,s.q(u,start,1.135),s.q(u,start-len,1.135+rise),.087,.082,oak)
      for(let j=1;j<5;j++)s.post(u,start-len*j/5,.037,.039,rise*j/5+.984,rise*j/5+1.134,metal)
    }
    k.passage('Library · entry stair '+(i+1),s.q(x,-23.941),s.q(x,start),
      s.q(x,start-len,rise),s.q(x,-36.009,rise))
  }
  for(const x of [26.786,30.029])guard(lobby,[x,-25.382],[x,-34.91])
  guard(lobby,[26.811,-25.328],[30.019,-25.328])
  // Terraced seats are the full rise of three adjacent steps.
  const rise=levels[2]-levels[1]
  for(let j=0;j<10;j++){
    const z=start-(j+.5)*len/10,h=rise*(j+1)/10
    strip.post(38.55,z,9.744,len/10+.014,-.041,h,0xd6d0c8,0xf3eee1)
    strip.post(38.55,z+.439,9.742,.089,h-.036,h+.006,ivory)
    if(j%2===1){
      const f=inside(strip,34.19,z,h)
      pot(f,0,0,.772)
    }
  }
  for(const x of [29.623,43.557]){
    const s=x<30?-1:1
    upper.post(x,-25.045,.153,19.792,-.38,3.564,milk,stone,0,true)
    upper.post(x-s*.084,-25.045,.068,19.817,.051,3.19,frame)
    upper.post(x-s*.124,-25.045,.028,19.614,.087,3.134,0xe4dde0)
    for(let i=0;i<12;i++){
      const z=-15.986-i*1.616
      upper.post(x-s*.512,z,.163,.121,3.442,3.619,milk)
      upper.diffuser(x-s*.52,z,3.429,.14,.115,2.943,3.118,.49)
    }
  }
  // Double-height entrance glazing. A guard covers the front edge on 3F.
  guard(upper,[29.587,-15.177],[43.604,-15.177])
  guard(upper,[33.78,-35.01],[43.59,-35.01])
  for(const x of [29.508,43.401])column(lobby,x,-35.411,.411,-.028,10.763,milk,14)
  // The upper light baffles cover the full width at the stair head.
  for(let j=0;j<55;j++){
    const x=29.79+j*.251
    lobby.post(x,-25.056,.102,19.606,10.779,11.074,0xacaeae,milk,0,true)
    if(j%7===1)for(const z of [-19.341,-24.816,-30.162]){
      lobby.diffuser(x,z,10.746,.091,2.563,6.857,8.63,.812)
    }
  }
  for(let j=0;j<5;j++){
    const x=31.163+j*2.693
    lobby.diffuser(x,-22.681,6.324,0,0,6.412,5.976,1.04)
  }
  k.passage('Library · 2F main entrance to auditorium steps',lobby.q(35.119,-15.168),lobby.q(35.119,-20.828),
    lobby.q(31.752,-23.941))
}
export function libraryStairs(s,l,panes){
  grand(l,panes)
  for(let i=2;i<6;i++)gallery(s,i)
  const d=floor(s,3),u=floor(s,4),end=eastArc(1.079,-1.377)
  s.k.passage('Library · between the straight and curved stairs',d.q(414.612,-60.584),
    d.q(414.614,-64.024),d.q(427.961,-64.024),d.q(427.963,-60.591),d.q(...eastArc(-.091,-1.377)))
  s.k.passage('Library · approach to 6F',u.q(...end),u.q(442.175,-56.035),u.q(442.199,-64.135),
    u.q(427.987,-64.104),u.q(427.955,-60.584),u.q(427.342,-60.584))
  s.k.flush('University Library · tiered entrance stair and curved reading bridges')
}
