// Shaw College, seen across both the old zone and the basketball courts.
// Reference: college plan / aerial views, university panoramas 22–25 and 94.
import {site,lowerGrid,signs,arc,rectCorners,pi} from './site.js'
import {volume,parapet,edge,frame,roofPlant,concrete,metal,milk} from './envelope.js'
import {beam} from './spatial.js'
import {shawHouse} from './shaw-east.js'
import {shawHall} from './shaw-hall.js'
import {westCommons} from './shaw-commons.js'
import {practiceWall} from './shaw-climbing.js'
import {shield} from './admin.js'
import {shawGround,westSteps,lemonBays} from './shaw-west.js'

const steel=0x838992, trim=0xbfc2c2, warm=0xeac553, stone=0x666970
const towerData={
  675768172:['A',216.27,-39.81,37.48,30.46,.032],
  675768171:['B',206.19,-73.34,43.54,15.81,.039],
  675768170:['C',172.86,-47.45,43.93,15.94,pi/2+.029],
  544062479:['D',173.17,-133.52,34.18,15.21,pi/2+.009],
  675768168:['E',133.41,-159.77,33.91,16.78,.087],
  675768169:['F',125.07,-182.36,25.72,15.24,pi/2+.036]
}
export function isShaw(o){return Object.hasOwn(towerData,o.osmId)}
export function dormStrip(e,material,a,b,y,t,n=1,h=1,color=0xffffff,d=.066){
  const P=e.l.q
  e.l.k.art.skin(material,[P(a,d,y),P(b,d,y),P(b,d,t),P(a,d,t)],n,h,color)
}
function projects(e,x,X,y,t){
  const {q,k}=e.l
  const a=.09,b=.625
  const r=(X-x)*.212,left=x+(X-x)*.215,right=X-r
  const l=y+(t-y)*.148,h=y+(t-y)*.872
  e.pane(left,right,l,h,0xb9c4d1,b,2)
  for(const d of [left,right]){
    k.quad(q(d,a,l),q(d,b,l),q(d,b,h),q(d,a,h),steel)
    e.panel(d-.057,d+.057,l,h,0xd0d3d1,b+.04)
  }
  k.quad(q(left,a,l),q(left,b,l),q(right,b,l),q(right,a,l),trim)
  k.quad(q(left,a,h),q(left,b,h),q(right,b,h),q(right,a,h),trim)
  for(const s of [l,h])e.panel(left-.1,right+.1,s-.068,s+.079,0xbbc0be,b+.05)
  e.panel(left+.11,right-.11,h-.42,h-.055,'screen',b+.056)
}
function skyTerrace(e,l,r,b,t){
  e.panel(l,r,b,t,0x383d46,.14)
  e.panel(l+.12,l+1.26,b,t,0xd29b35,.16)
  e.panel(r-.36,r,b,t,0xe9bb46,.16)
  e.bar(l,r,b-.16,b+.11,0xb4b5b3,.62,.06)
  e.bar(l,r,t-.156,t+.07,0xbfbbb5,.56,.06)
  e.panel(l+.21,r-.22,b+.04,b+.97,0x6b3750,.41)
  e.panel(l+.13,r-.15,b+1,b+1.08,trim,.49)
}

function pixels(e,lo,h,n,west=false,breaks=[],insets=[]){
  const bays=Math.max(2,Math.round(e.w/3.56)),dx=e.w/bays,dy=(h-lo)/n
  for(let j=0;j<n;j++){
    for(let i=0;i<bays;i++){
      const x=i*dx,y=lo+j*dy
      if(insets.some(([x1,x2,y1,y2])=>x+dx*.5>x1&&x+dx*.5<x2&&y+dy*.5>y1&&y+dy*.5<y2))continue
      if(breaks.some(([a,b,c,d])=>i>=a&&i<b&&j>=c&&j<d))continue
      const tint=[0xe5e7e9,0xffffff,0xf5f4f2,0xe6e2e0,0xe4e6ea][(i*5+j*3+i%4)%5]
      dormStrip(e,west?'roomBay':'shawBay',x,x+dx,y,y+dy,1,1,tint)
      if(!west&&(i+j)%2===0)projects(e,x,x+dx,y,y+dy)
      if(west){
        e.panel(x,x+.149,y,y+dy,0xe0e1e0,.138)
        e.panel(x,x+dx,y,y+.18,trim,.173)
        if(j<3)e.panel(x+.12,x+.76,y+.02,y+dy,warm,.16)
      }
    }
  }
  for(const [a,b,c,d] of breaks)skyTerrace(e,a*dx,b*dx,lo+c*dy,lo+d*dy)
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
  const {post}=s
  const H=west?42.84:40.35,base=west?4.41:4.5
  const split=['B','C'].includes(name)
  // Third-floor commons on D, E and F are open through the tower.
  // Stop both the skin and the core at each side of the occupied band.
  const occupied=name==='A'||name==='B'
  const podium=occupied?8.407:base
  if(name==='B')shawHall(s)
  if(name==='A')shawHouse(s)
  const E=volume(s,0,0,w,d,west?12.455:podium,split?26.5:H,'zinc','roof',0xc3c3c7,true)
  if(west){
    // E has an external stair notch in the 2F deck (eCourt).
    volume(s,0,0,w,d,base,8.372,'zinc','roof',0xc3c3c7,name!=='E')
    westCommons(s,name,w,d)
  }
  if(split){
    // The notch goes all the way up to the parapet on the eastern set.
    const a=name==='C'?-7.92:-3.36,b=a+11.5
    const side=1
    for(const [lo,hi] of [[-w/2,a],[b,w/2]]){
      const upper=volume(s,(lo+hi)/2,0,hi-lo,d,26.5,H,'zinc','roof',0xbcbdc6,true)
      for(const j of [1,3])pixels(upper[j],26.51,H-.54,4)
      const gap=upper[lo===a||hi===a?2:0]
      gap.panel(0,d,26.54,H,warm,.06)
      solar(s,(lo+hi)/2,0,hi-lo,d,H)
      parapet(s,rectCorners((lo+hi)/2,0,hi-lo,d),H,steel)
    }
    const spine=volume(s,(a+b)/2,-d*.31,b-a,d*.38,26.46,H,'zinc','roof')
    spine[side].windows(26.8,H-.5,4,{bay:2.98,dep:.12,width:.49})
    for(const j of [1,3])pixels(E[j],podium,26.38,occupied?5:6,false,[],
      name==='C'&&j===1?[[1.7,11.5,4.59,11.81]]:[])
    post(0,0,w,d,26.32,26.55,steel,concrete)
  }else{
    for(const j of [1,3]){
      if(west&&j===1){
        lemonBays(E[j],name)
        pixels(E[j],12.57,H-.53,9,false,name==='F'?[[2,4,5,7]]:[])
      }else if(west){
        pixels(E[j],base,8.275,1,true)
        pixels(E[j],12.53,H-.53,9,true)
      }else pixels(E[j],podium,H-.53,occupied?10:11)
    }
    solar(s,0,0,w,d,H)
    parapet(s,rectCorners(0,0,w,d),H,steel)
  }
  for(const j of [0,2]){
    const face=edge(s,j===0?[-w/2,-d/2]:[w/2,d/2],j===0?[-w/2,d/2]:[w/2,-d/2])
    face.panel(.01,d-.01,west?12.456:podium,H,'zinc',.041,0xb6b9bf)
    if(west)face.panel(.01,d-.01,base,8.368,'zinc',.041,0xb6b9bf)
    // F abuts the back of E. The narrow joint has no outward-facing windows.
    if(name==='F'&&j===2)continue
    if(name==='A'&&j===2)pixels(face,podium,H-.64,10,true)
    else{
      face.windows(west?12.456:podium,H-1,west?9:occupied?10:11,{bay:3.17,width:.262,height:.34,dep:.06,margin:4.8,relief:false})
      for(let i=0;i<5;i++)for(let m=0;m<2;m++)face.panel(1.37+.53*i,1.56+.53*i,18.6+m*3.87,21.07+m*3.87,0x3e444b,.19)
    }
    if((name==='A'||name==='C'||name==='D')&&j===2){
      shield(face,d*.77,13,1.33,.28)
      face.sign(d*.37,d*.65,6.22,8.73,'逸夫書院','SHAW COLLEGE',{fg:'#f2f3ea',serif:true},.4)
    }
    if(west&&j===2)face.sign(2.2,4.38,21.52,H-.91,'逸夫書院','',{fg:'#f1f1e4',vertical:true,serif:true},.412)
  }
  if(name==='C'){
    const f=E[1]
    f.panel(1.7,11.5,4.59,11.81,0x362f33,.74)
    f.bar(1.5,2.88,4.46,12.28,0xe4b444,.55,.67)
    f.bar(1.51,11.54,11.75,12.35,0xe6b444,.58,.67)
  }
  if(name==='C'){
    E[1].bar(32.44,35.21,12.214,26.042,0x4f424e,.729,.025,metal,true)
    E[1].sign(32.56,35.09,12.43,25.89,'逸夫書院','',{fg:'#f8f1de',vertical:true,serif:true},.801)
  }
  if(name==='A'){
    for(let j=0;j<6;j++)post(w/2-1.5,1.8+j*1.78,.31,.5,H+.34,H+1.64,metal)
  }
  if(west)shawGround(s,name,w,d,flight)
  roofPlant(s,-w/2+4.17,d/2-2.72,5.87,3.17,H+.67,2)
  k.flush('Shaw '+name+' · projecting bays and solar terraces')
}
export function shawCourts(k){
  const g=site(k),s=site(k,lowerGrid,58.55)
  // The entrance is on the west road, around the corner from the south walk.
  g.patch(197,-55,89.1,72.81,'granite',.084)
  g.patch(161.15,-46,9.46,54,'paving',.113)
  g.patch(154.32,-53.8,5.92,76.26,'asphalt',.154)
  g.patch(150.16,-53.8,1.37,72.41,'granite',.152)
  for(let i=0;i<6;i++)g.tree(158.23,-29.15-i*8.77,2.45,.28+.12*(i%5))
  for(let i=0;i<8;i++)g.planter(157.67,-40-i*5.87,1.17,3.62,.37)
  for(let i=0;i<7;i++){
    // The projecting study hall is closer to these four trees than
    // the entrance beneath it. Use the slender crowns along the rail.
    const tree=i<4?[238.548-.131*i,2.161,3]:[237.22,3.15,2]
    g.tree(tree[0],-27.43-i*8.61,tree[1],.137+.18*(i%4),tree[2])
    g.light(232.8,-28.3-i*8.1,4.11)
  }
  g.rail([238.6,-69.56],[239.31,-23.28],.129)
  g.patch(135.91,-156,49.84,52.14,'paving',.135)
  g.patch(166.21,-135.978,32.12,40.464,'granite',.079)
  // The driveway gives way to a narrower pedestrian spine below D.
  g.path([[156.5,-92.32],[154.833,-100.43],[153.171,-109.36],[152.742,-118.83]],5.84,'asphalt',.186)
  g.path([[152.742,-118.77],[152.88,-122.37],[150.6,-133.97],[150.64,-144.54],[149.64,-149.56]],2.427,'sand',.197)
  const west=site(k,lowerGrid,64.35)
  shawLanding(s,west,g)
  practiceWall(k)
  for(let i=0;i<5;i++){
    const x=186.6+i*2.2
    s.post(x,-24.84,.237,1.68,.13,5.21,0x86624a)
  }
  s.post(189.2,-24.84,17.46,2.17,5.02,5.48,0xb59267,milk,0,true)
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
    const height=(u,v)=>63.945+4.824*Math.min(1,Math.max(0,(-at(u,v)[1]-98.65)/16.07))
    const f=site(w.k,[...w.p(x,z),w.angle+a],height)
    const n=Math.ceil(len/6.11)
    for(let i=0;i<=n*2;i++){
      const u=i*len/(n*2),v=(i+1)*len/(n*2)
      f.post(u,0,.103,3.9,-.43,-.247,0x4e5559)
      if(i===n*2)break
      w.k.quad(f.q(u,-1.857,-.246),f.q(u,1.857,-.246),f.q(v,1.857,-.246),f.q(v,-1.857,-.246),0x8b9391)
      for(const m of signs)f.kerb([u,1.822*m],[v,1.822*m],.128,-.54,-.128,0x444b50)
    }
    for(const m of signs){
      for(let i=0;i<=n;i++){
        const [u,v]=at(i*len/n,m*1.72)
        if(v>-99.48&&v<-90.61||Math.abs(u-176.86)<1.31&&v>-115.85&&v<-114||!g.clear(u,v,.3))continue
        g.post(u,v,.205,.211,-.53,height(i*len/n,m*1.72)-g.y(u,v)-.31,0x566065)
      }
    }
  }
  canopy(167.2,-116.74,176.84,-116.74)
  canopy(176.84,-114.88,176.84,-87.42)
  canopy(178.74,-89.33,191.93,-89.33)
  canopy(190.055,-87.43,190.055,-81.01)
  // Use the two landing levels instead of draping each nosing over
  // the hillside. Equal risers, a rest halfway up and closed cheek walls
  // give the walker a continuous and predictable elevation.
  const x=176.86,b=98.51,t=115.33,mid=106.92,half=.916,n=17
  const low=g.y(x,-b)+.213,high=g.y(x,-t)+.231
  const f=site(w.k,lowerGrid,0),width=3.352
  const slope=(high-low)/(2*n)
  const steps=[[b,low],[mid-half,low+slope*n],[mid+half,low+slope*n],[t,high]]
  g.patch(x,-96.93,width,3.348,'paving',.204)
  g.patch(x,-116.51,width,2.431,'paving',.217)
  w.k.passage('Shaw link',g.q(x,-94,.2),...steps.map(([u,h])=>f.q(x,-u,h)),g.q(x,-116.19,.216))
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
  g.patch(167.828,-115.3,13.39,7.751,'paving',.211)
  g.patch(176.949,-117.15,4.853,4.071,'paving',.211)
  g.patch(206.41,-86.66,49.377,10.317,'paving',.152)
  for(const z of [-111.31,-102.781,-88.34])g.light(173.33,z,4.04)
  // A narrow stair at B reaches the dining level from the lower court.
  flight(s,[184.85,-60.74],[193.17,-60.74],.162,4.521,2.114)
  s.post(194.321,-60.74,2.306,2.334,4.19,4.521,milk,concrete,0,true)
  s.post(194.297,-63.889,2.41,4.117,4.197,4.526,milk,concrete,0,true)
  for(const j of signs)s.rail([194.318+1.18*j,-65.85],[194.318+1.18*j,-61.835],4.527,1.031,frame,.48)
  const door=edge(s,[188.491,-65.701],[199.864,-65.701])
  s.post(194.318,-65.65,2.393,.854,4.178,4.525,milk,concrete,0,true)
  s.k.passage('Shaw dining stair',s.q(183.57,-60.74,.182),s.q(184.82,-60.74,.17),s.q(193.15,-60.74,4.523),
    s.q(194.31,-60.74,4.521),s.q(194.31,-67.457,4.539))
  door.bar(1.703,9.81,7.54,8.386,0x50382e,.517,.438,milk,true)
  door.sign(1.759,9.746,7.58,8.338,'逸帆风顺  ·  逸夫书院餐厅','',{fg:'#fff6da',bg:'#50382e'},.998)
}
