// Shaw College, seen across both the old zone and the basketball courts.
// Reference: college plan / aerial views, university panoramas 22–25 and 94.
import {site,lowerGrid,signs,rectCorners,pi} from './site.js'
import {volume,parapet,frame,roofPlant,milk} from './envelope.js'
import {beam} from './spatial.js'
import {shawWalk} from './shaw-walk.js'
import {eastCourt} from './colleges.js'
import {eastTowers} from './shaw-towers.js'
import {shawHouse} from './shaw-east.js'
import {shawHall} from './shaw-hall.js'
import {westCommons} from './shaw-commons.js'
import {practiceWall} from './shaw-climbing.js'
import {westTower} from './shaw-sky.js'
import {shawGround,westSteps,lemonBays} from './shaw-west.js'

const steel=0x838992, trim=0xbfc2c2, warm=0xeac553
const towerData={
  675768172:['A',216.27,-39.81,37.48,30.46,.032],
  675768171:['B',206.19,-73.34,43.54,15.81,.039],
  675768170:['C',172.86,-47.45,43.93,15.94,pi/2+.029],
  544062479:['D',173.17,-133.52,34.18,15.21,pi/2+.009],
  675768168:['E',137.592,-151.644,33.91,16.78,.018],
  675768169:['F',125.07,-182.36,25.72,15.24,pi/2+.036]
}
export function isShaw(o){return Object.hasOwn(towerData,o.osmId)}
export function dormStrip(e,material,a,b,y,t,n=1,h=1,color=0xffffff,d=.066){
  const P=e.l.q
  e.l.k.art.skin(material,[P(a,d,y),P(b,d,y),P(b,d,t),P(a,d,t)],n,h,color)
}
function rearWindows(e,lo,h,n,open=-1){
  const bays=Math.max(2,Math.round(e.w/3.56)),dx=e.w/bays,dy=(h-lo)/n
  for(let j=0;j<n;j++)for(let i=0;i<bays;i++){
    if(!j&&i===open)continue
    const x=i*dx,y=lo+j*dy
    const tint=[0xe5e7e9,0xffffff,0xf5f4f2,0xe6e2e0,0xe4e6ea][(i*5+j*3+i%4)%5]
    dormStrip(e,'roomBay',x,x+dx,y,y+dy,1,1,tint)
    e.panel(x,x+.149,y,y+dy,0xe0e1e0,.138)
    e.panel(x,x+dx,y,y+.18,trim,.173)
    if(j<3)e.panel(x+.12,x+.76,y+.02,y+dy,warm,.16)
  }
}
function solar(s,x,z,w,d,H){
  s.patch(x,z,w-1,d-1,'roof',H+.087)
  const n=Math.max(2,Math.round(d/2.53)),p=d/n
  for(let j=0;j<n;j++){
    const y=z+(j-(n-1)*.5)*p
    const width=w-4.21-(j===0?5:0)
    const pt=(t,v,h)=>s.q(x+t,y+v,H+h)
    s.k.quad(pt(-width/2,-.92,.25),pt(-width/2,.92,.55),pt(width/2,.92,.55),pt(width/2,-.92,.25),0x435363)
    s.post(x,y+.865,width,.12,H+.19,H+.61,trim)
    for(let u=-width/2;u<width/2;u+=3.7){
      s.k.quad(pt(u,-.92,.28),pt(u,.92,.58),pt(u+.054,.92,.58),pt(u+.054,-.92,.28),0x9faeb4)
    }
  }
}
export function shawTower(k,o){
  const [name,x,z,w,d,yaw]=towerData[o.osmId],west='DEF'.includes(name)
  const origin=site(k).p(x,z),s=site(k,[...origin,lowerGrid[2]+yaw],west?64.35:58.55)
  if(!west){
    if(name==='B')shawHall(s,flight)
    if(name==='A')shawHouse(s)
    return eastTowers(s,name,w,d)
  }
  const H=name==='D'?41.856:name==='E'?44.114:42.84,base=4.41
  // Third-floor commons on D, E and F are open through the tower.
  // Stop both the skin and the core at each side of the occupied band.
  const E=westTower(s,name,w,d,H)
  // E has an external stair notch in the 2F deck (eCourt).
  volume(s,0,0,w,d,base,8.372,'zinc','roof',0xc3c3c7,name!=='E')
  westCommons(s,name,w,d)
  lemonBays(E[1],name)
  rearWindows(E[3],base,8.275,1)
  rearWindows(E[3],12.53,H-.53,9,name==='D'?8:-1)
  solar(s,0,0,w,d,H)
  parapet(s,rectCorners(0,0,w,d),H,steel)
  shawGround(s,name,w,d,flight)
  roofPlant(s,-w/2+4.17,d/2-2.72,5.87,3.17,H+.67,2)
  k.flush('Shaw '+name+' · projecting bays and solar terraces')
}
export function shawCourts(k){
  const g=site(k),s=site(k,lowerGrid,58.55)
  // The entrance is on the west road, around the corner from the south walk.
  g.patch(197,-55,89.1,72.81,'granite',.084)
  g.patch(161.15,-46,9.46,54,'paving',.113)
  g.patch(150.16,-61.78,1.37,61.211,'granite',.152)
  eastCourt(s,flight)
  shawWalk(s,g)
  g.patch(135.91,-156,49.84,52.14,'paving',.135)
  g.patch(166.21,-135.978,32.12,40.464,'granite',.079)
  const west=site(k,lowerGrid,64.35)
  shawLanding(s,west,g)
  practiceWall(k)
  k.flush('Shaw entrances · road, court and footbridge')
}

// Public stair flights hang outside the block. Keeping the soffit open
// lets the garden and drive show through below the upper landing (VR 94).
function flight(s,from,to,height,H,w){
  const n=Math.round((H-height)/.17)
  const {k}=s,length=k.dist(from,to)
  const a=site(k,[...s.p(...from),s.angle+Math.atan2(to[1]-from[1],to[0]-from[0])],s.y(...from))
  const step=length/n,h=(H-height)/n
  k.passage('Stair',a.q(.019,0,height+h),a.q(length-.019,0,H))
  for(let j=0;j<n;j++){
    const y=height+h*(j+1)
    a.post((j+.5)*step,0,step+.006,w,y-.276,y,0xbab9b6,0xddd9ce,0,true)
    a.post(j*step+.051,0,.064,w-.066,y,y+.008,0x6c685e)
  }
  for(const m of signs){
    const z=m*w/2
    const strip=(t,b,c)=>k.quad(a.q(0,z,height+t),a.q(length,z,H+t),a.q(length,z,H+b),a.q(0,z,height+b),c)
    strip(-.415,.179,milk)
    strip(1.091,1.164,0xb3915e)
    strip(.975,1.04,frame)
    for(let j=0;j<=n*2;j++){
      const y=height+(H-height)*j/(n*2)
      a.post(j*step*.5,z,.024,.039,y+.143,y+1.098,0x5c6061)
    }
    const t=-.389
    k.quad(a.q(0,z,height+t),a.q(length,z,H+t),a.q(length,0,H+t),a.q(0,0,height+t),0xaaa8a4)
  }
}
function shawLanding(s,w,g){
  const {post,patch}=w
  westSteps(w,g,flight)
  // An open-sided, flat canopy crosses the road and turns towards B. The
  // steel ribs are above the clear height of the service lane, not a path
  // ending in mid-air. Dimensions are estimated from VR 2 and 25.
  function canopy(x,z,X,Z){
    const P=[x,z],Q=[X,Z],len=w.k.dist(P,Q),a=Math.atan2(Z-z,X-x)
    const at=(u,v)=>w.k.point(x,z,u,v,a)
    const height=(u,v)=>63.365+5.547*Math.min(1,Math.max(0,(-at(u,v)[1]-90.09)/9.491))
    const f=site(w.k,[...w.p(x,z),w.angle+a],height)
    const n=Math.ceil(len/6.11)
    for(let i=0;i<=n*2;i++){
      const u=i*len/(n*2),v=(i+1)*len/(n*2)
      f.post(u,0,.122,3.9,-.428,-.241,0x484c51)
      if(i===n*2)break
      for(const m of signs){
        const p=(a,h)=>f.q(a,h*m,-.246)
        w.k.quad(p(u,.021),p(u,1.857),p(v,1.857),p(v,.021),0xacb9c3)
        for(const j of [.19,1.613])beam(w.k,p(u,j),p(v,j),.067,.076,frame)
      }
      for(const m of signs)f.kerb([u,1.822*m],[v,1.822*m],.128,-.54,-.128,0x444b50)
    }
    for(const m of signs){
      for(let i=0;i<=n;i++){
        const [u,v]=at(i*len/n,m*1.72)
        if(v>-99.48&&v<-90.61||Math.abs(u-176.86)<1.31||v>-112.631&&v<-105.22||!g.clear(u,v,.3))continue
        g.post(u,v,.289,.298,-.34,height(i*len/n,m*1.72)-g.y(u,v)-.31,m===1?0xb1b3b7:0x4c525d)
      }
    }
  }
  canopy(165.174,-114.552,176.84,-114.552)
  canopy(176.84,-112.71,176.84,-87.42)
  canopy(178.74,-89.33,191.93,-89.33)
  canopy(190.055,-87.43,190.055,-81.01)
  // Use the two landing levels instead of draping each nosing over
  // the hillside. Equal risers, a rest halfway up and closed cheek walls
  // give the walker a continuous and predictable elevation.
  const x=176.86,b=97.226,t=105.041,mid=101.18,half=.611,n=11
  const low=g.y(x,-b)+.213,high=g.y(x,-t)+.231
  const f=site(w.k,lowerGrid,0),width=3.352
  const slope=(high-low)/(2*n)
  const steps=[[b,low],[mid-half,low+slope*n],[mid+half,low+slope*n],[t,high]]
  g.patch(x,-96.314,width,2.541,'paving',.204)
  g.patch(x,-115.291,width,3.191,'paving',.217)
  w.k.passage('Shaw link',g.q(x,-94,.2),...steps.map(([u,h])=>f.q(x,-u,h)),g.q(x,-109.241,.214),g.q(x,-115.181,.216))
  for(let j=1;j<steps.length;j++){
    const [u,h]=steps[j-1],[v,y]=steps[j],count=j===2?1:n,depth=(v-u)/count
    for(let l=0;l<count;l++){
      const z=-u-(l+.5)*depth,Y=h+(l+1)*(y-h)/count
      f.post(x,z,width,depth+.003,Math.min(Y-.414,g.y(x,z)-1.1),Y,0xb4b0a6,0xddd9d1)
      f.patch(x,z,width-.007,depth-.007,'granite',Y+.009)
      if(count>1)f.patch(x,z+depth*.5-.041,width-.16,.051,0x7b7972,Y+.017)
    }
    for(const side of signs){
      const at=(l,d)=>f.q(x+side*(width/2-.041),-u-l*(v-u),h+(y-h)*l+d)
      const spans=Math.ceil((v-u)/1.391)
      for(let l=0;l<spans;l++)for(let i=0;i<7;i++){
        const r=(l+i/7)/spans,sz=i?.024:.06
        beam(w.k,at(r,-.046),at(r,1.073),sz,sz,frame)
      }
      if(j===3)beam(w.k,at(1,-.04),at(1,1.074),.06,.06,frame)
      for(const y of [.192,.918,1.061])beam(w.k,at(0,y),at(1,y),.069,.069,y>1?steel:frame)
    }
  }
  g.patch(183.73,-87.62,19.82,7.416,'paving',.204)
  g.patch(171.672,-115.112,13.975,3.934,'paving',.211)
  g.patch(176.949,-117.15,4.853,4.071,'paving',.211)
  g.patch(206.41,-86.66,49.377,10.317,'paving',.152)
  for(const z of [-102.781,-88.34])g.light(173.33,z,4.04)
  w.k.flush('Shaw West · covered walkway to B')
}
