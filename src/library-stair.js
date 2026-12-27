// Main public stair, the reading steps beside it, and the two hands of
// the stair in the library's tall central book hall. Heights are tied to
// the finished deck planes, with no invisible ramp under the walk.
import {pi,between,signs} from './site.js'
import {milk,frame,metal,edge} from './envelope.js'
import {beam,column} from './spatial.js'
import {levels,floor,inside,eastArc,arcBand,bookVoids,bridgeToe,westHole,westRun,bridgeBay,upperCurve,rareBridge,studyGallery,westReading,eastReading} from './library-plan.js'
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
  const xy=right?(t,b=0)=>eastArc(i===1?1-t:upperCurve+(1-upperCurve)*t,-1.377+b)
    :i===2?(t,b=0)=>[426.349-10.879*t,-60.584+b]
    :(t,b=0)=>[westRun+b,-53.438-8.53*t]
  const q=(t,b,h)=>room.q(...xy(t,b),h)
  const w=i<3?1.11:.962
  const test=[q(-.091,0,0)]
  for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n,h=step*(j+1)
    const P=(u,t)=>q(u,t*w,h),R=(u,t)=>q(u,t*w,h-step-.174)
    k.quad(P(a,-1),P(a,1),P(b,1),P(b,-1),grey)
    k.quad(R(a,-1),R(b,-1),R(b,1),R(a,1),milk)
    const lower=(t,side)=>q(t,w*side,rise*t-step-.202)
    k.quad(lower(a,-1),lower(b,-1),lower(b,1),lower(a,1),0xf2eee7)
    for(const side of signs)k.quad(R(a,side),lower(a,side),lower(b,side),R(b,side),0xe9e5dd)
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
  if(i<5)atriumFlight(s,i,i===4)
  if(i===2){
    const [a,b,c,d]=westHole
    rails(room,[a,d])
    guard(room,[415.496,-59.474],b)
    guard(room,[426.349,-59.474],c)
    guard(room,a,[415.496,-59.474])
    rails(room,[b,c])
    rails(room,arcBand())
    const u=arcBand(-8.53).reverse()
    rails(room,u)
    rails(room,[u.at(-1),bridgeToe,eastArc(0,-2.487)])
    guard(room,u[0],eastArc(1))
    s.k.passage('Library · reading bridge 3',room.q(428.457,-64.71),room.q(427.858,-61.968),
      room.q(427.497,-57.681),room.q(426.985,-53.418),room.q(426.773,-51.543))
    return
  }
  const [A,B]=bookVoids(i)
  const band=(p,e)=>{
    rails(room,p)
    for(let j=1;j<p.length;j++){
      const f=edge(room,p[j-1],p[j])
      f.bar(-.011,f.w+.011,-.647,-.013,ivory,.143,-.07)
    }
    if(e)guard(room,p.at(-1),p[0])
  }
  if(i===3){
    const [u,v]=bridgeBay
    const ax=(u+v)/2
    const p=(shift)=>room.q(...eastArc(ax,shift))
    band([...A.slice(0,-1),[westRun+.962,-53.438]],false)
    guard(room,A.at(-1),[westRun-.962,-53.438])
    guard(room,A.at(-1),[415.496,-59.474])
    band(B,true)
    for(let j=0;j<4;j++)room.diffuser(...eastArc(ax,-.95-2.194*j),-.423,.137,.137,3.45,4.312,1.136)
    s.k.passage('Library · reading bridge 4',p(1.816),p(0),p(-4.113),p(-10.069))
  }else if(i===4){
    const [a,b,c,d]=A
    band([a,b,c,d],false)
    guard(room,a,[westRun-.962,a[1]])
    guard(room,[westRun+.962,a[1]],d)
    band([[B[0][0],B[2][1]],...B.slice(2,7)],false)
    band([...B.slice(7),B[0]],false)
    guard(room,B[7],eastArc(upperCurve,-.416))
    const x=rareBridge.map(([u])=>u)
    const mid=(x[0]+x[3])/2,end=(x[1]+x[2])/2
    for(let j=0;j<4;j++)room.diffuser(mid-(mid-end)*(j+.5)/4,-60.89+2.117*j,-.422,.161,.161,3.441,4.287,1.153)
    s.k.passage('Library · reading bridge 5',room.q(mid,-64.186),room.q(mid,-61.968),room.q(end,-53.548),room.q(end,-51.727))
  }else{
    band([...studyGallery,studyGallery[0]],true)
    const n=A.length/2
    band(A.slice(0,n),false)
    // The books wrap up from 5F past the 6F slab on the far side.
    // There is no railing in front of their upper rows.
    guard(room,A[n-1],eastArc(1,-.416))
    guard(room,A[n],eastArc(1,-2.339))
    guard(room,A[0],A.at(-1))
  }
  if(i===4||i===5){
    const P=i===4?westReading:eastReading
    // On the west two edges terminate in the full-height 4F glass and
    // shelving. A rail here would cross the middle of the gift book wall.
    if(i===4){
      const [a,b,c]=P
      guard(room,a,b,0,0,.131)
      guard(room,b,c,0,0,.131)
      return
    }
    rails(room,[...P,P[0]])
    for(let j=0;j<P.length;j++){
      const e=edge(room,P[j],P[(j+1)%P.length])
      e.bar(0,e.w,-.692,-.017,milk,.131,-.067)
    }
  }
}
function grand(l,panes){
  const {k}=l
  const ground=floor(l,0),lobby=floor(l,1),upper=floor(l,2)
  const strip=inside(lobby,0,0)
  const len=9.591,start=-25.373
  for(const [s,x,w,i] of [[ground,28.41,3.141,0],[lobby,32.78,4.996,1]]){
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
    strip.post(39.359,z,8.12,len/10+.014,-.041,h,0xd6d0c8,0xf3eee1)
    strip.post(39.359,z+.439,8.12,.089,h-.036,h+.006,ivory)
    if(j%2===1){
      const f=inside(strip,35.737,z,h)
      pot(f,0,0,.772)
    }
  }
  // The hand rail splits the narrower treads. The neighbouring marble
  // terraces sit above three treads at a time.
  for(const y of [.934,1.018])beam(k,lobby.q(33.1,start,y),lobby.q(33.1,start-len,rise+y),.069,.073,oak)
  for(let j=0;j<=5;j++){
    const z=start-len*j/5,h=rise*j/5
    lobby.post(33.1,z,.064,.076,h,h+1.037,oak)
    if(j<5){
      const n=j+1,d=start-len*n/5
      panes.push([lobby.q(33.1,z,h+.1),lobby.q(33.1,d,rise*n/5+.1),
        lobby.q(33.1,d,rise*n/5+.991),lobby.q(33.1,z,h+.991)])
    }
    if(j%2===0)pot(inside(lobby,34.863,z-.16,h+.186),0,0,.815)
  }
  for(const x of [26.213,43.557]){
    const s=x<30?-1:1
    // Drop the two picture walls below slab level to form the
    // entrances to the exhibition and reference wings.
    upper.post(x,-24.766,.167,20.365,-2.217,2.073,milk,stone,0,true)
    upper.post(x-s*.084,-24.766,.048,20.347,-1.997,1.711,frame)
    upper.post(x-s*.119,-24.766,.031,20.345,-1.966,1.688,ivory)
    for(let i=0;i<12;i++){
      const z=-15.986-i*1.616
      upper.post(x-s*.507,z,.163,.121,2.712,2.786,milk)
      upper.diffuser(x-s*.514,z,2.711,.14,.115,2.943,3.118,.69)
      if(i%2===0)upper.diffuser(x+s*.417,z,-2.052,.16,.133,2.56,3.84,.821)
    }
  }
  upper.post(39.491,-35.206,8.051,.341,-.019,.333,0xc7c3b4,0x888565)
  guard(upper,[26.227,-35.01],[30.177,-35.01])
  for(const x of [29.508,43.401])column(lobby,x,-35.411,.411,-.028,9.164,milk,14)
  for(let i=0;i<9;i++)pot(inside(upper,35.817+i*.888,-35.206,.333),0,0,.909)
  // The entry glass reaches from the gates to the buff acoustic fins.
  // Stop the slot in the slab at the glass itself, without a balcony.
  for(let j=0;j<83;j++){
    const x=26.33+j*.208
    lobby.post(x,-24.233,.087,21.071,8.291,8.709,0x958e80,milk,0,true)
    if(j%11===3)for(const z of [-17.414,-21.046,-24.777,-28.539,-32.282]){
      lobby.diffuser(x,z,8.279,.096,1.679,5.093,8.77,.871)
    }
  }
  lobby.post(34.857,-24.233,17.246,21.072,8.732,8.837,0x4d4c47,milk,0,true)
  for(let j=0;j<5;j++){
    const x=31.163+j*2.693
    lobby.diffuser(x,-22.681,6.324,0,0,6.412,5.976,1.04)
  }
  k.passage('Library · 2F main entrance to auditorium steps',lobby.q(35.119,-15.168),lobby.q(35.119,-20.828),
    lobby.q(31.752,-23.941))
}
export function libraryStairs(s,l,panes){
  grand(l,panes)
  // At 3F the straight flight climbs towards 4F. Across the same
  // landing a curved flight descends to the printers and the 2F lounge.
  atriumFlight(s,1,true)
  const landing=floor(s,2)
  s.k.passage('Library · 3F double stair landing',landing.q(...eastArc(-.079,-1.377)),
    landing.q(427.464,-60.584),landing.q(427.369,-62.734))
  for(let i=2;i<6;i++)gallery(s,i)
  const d=floor(s,3),u=floor(s,4)
  s.k.passage('Library · between the straight and return stairs',d.q(414.612,-60.584),d.q(414.614,-51.939),
    d.q(westRun,-51.939),d.q(westRun,-52.718))
  const start=upperCurve-(1-upperCurve)*.091
  s.k.passage('Library · approach to 6F',u.q(westRun,-62.763),u.q(westRun,-64.89),
    u.q(426.239,-65.773),u.q(431.248,-65.126),u.q(428.657,-63.161),u.q(428.673,-60.778),u.q(431.44,-60.393),u.q(...eastArc(start,-1.377)))
  s.k.flush('University Library · tiered entrance stair and curved reading bridges')
}
