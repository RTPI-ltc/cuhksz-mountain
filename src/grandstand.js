// Combined sports building, between the track and the separate indoor hall.
// The two façades face different publics. The high folded end shelters both
// the open viewing gallery and the smaller, projecting box behind it.
// Reference: university panoramas 0, 33, 34 and the university photo gallery.
import {raised} from './cast-type.js'
import {pierced} from './slab.js'
import {site,lowerGrid,pi,signs,between} from './site.js'
import {volume,edge,concrete,milk,metal,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {stair} from './teaching.js'
import {shield} from './admin.js'
import {lights} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {sportsCourts} from './grandstand-courts.js'
import {secondStorey} from './grandstand-training.js'
import {boxOffice,stands} from './grandstand-foyer.js'

const dark=0x48454a,white=0xf4f2ef,blue=0x367ba2
function foldedRoof(s){
  const {q,k}=s
  // Positions are measured on the long axis from the clock tower crossroad.
  // Successive triangles are intentionally non-coplanar.
  const A=[-30.14,19.45,19.73],B=[-5.52,20.74,22.22]
  const C=[11.19,23.39,24.35],D=[31.38,21.36,18.49]
  const E=[96.48,21.92,18.37],F=[115.89,22.18,15.39]
  const a=[-17.91,-12.87,21.46],b=[-6.37,-8.91,25.16]
  const c=[12.44,-10.3,20.27],d=[32.05,-7.23,18.18]
  const e=[95.53,-7.38,18.01],f=[115.32,-10.65,15.47]
  function span(x,y,w,t,color){beam(k,q(...x),q(...y),w,t,color)}
  function lift([x,z,h],y){return [x,z,h+y]}
  const face=(V,tint,top=true)=>{
    const points=V.map(p=>q(...p))
    const uv=V.map(([x,z])=>[x*.21,z*.31])
    const triangles=points.length===4?[[0,1,2],[2,3,0]]:[[0,1,2]]
    k.art.put('folded',points,uv,tint,triangles)
    if(top)face(V.map(p=>lift(p,-.61)),0x85634a,false)
  }
  face([A,B,a],0xe95632)
  face([B,b,a],0xd54928)
  face([B,c,b],0xf56d40)
  face([B,C,c],0xfaa569)
  face([C,D,c],0xffb775)
  face([D,d,c],0xffbf74)
  face([D,E,e,d],0xf8c686)
  face([E,F,f,e],0xffe4af)
  const outside=[A,B,C,D,E,F,f,e,d,c,b,a,A]
  for(let j=1;j<outside.length;j++){
    const l=outside[j-1],r=outside[j]
    span(lift(l,-.27),lift(r,-.27),.68,.67,frame)
    span(lift(l,-.74),lift(r,-.74),.58,.29,white)
    span(lift(l,-.943),lift(r,-.943),.46,.19,0xb7bbbd)
  }
  for(const [l,r] of [[B,a],[B,b],[B,c],[C,c],[D,c],[D,d],[E,e]]){
    span(l,r,.115,.092,0xe0a766)
    span(lift(l,-1.02),lift(r,-1.02),.24,.42,0xa69d89)
  }
  for(const [l,r,p,t] of [[D,E,d,e],[E,F,e,f]]){
    const n=Math.round((r[0]-l[0])/.514)
    for(let i=0;i<n;i++){
      const v=(i+.25)/n
      span(lift(between(l,r,v),.016),lift(between(p,t,v),.016),.061,.081,0xddaa72)
    }
  }
  // Silver folded sidewall, returned onto the raking concrete end post.
  const corner=(pt,xx,y)=>[pt[0]+xx,pt[1],y]
  const AH=corner(A,.28,11.14),aH=corner(a,.099,6.27)
  const foot=[-20.4,18.53,.211],toe=[-15.75,-13.94,.24]
  for(const [l,r,p,t] of [[A,a,aH,AH],[AH,aH,toe,foot]]){
    const portal=l===AH
    function fill(u,U,v,V,c=0xaaa7a1){
      const P=(x,z)=>q(...between(between(l,r,x),between(t,p,x),z))
      k.quad(P(u,v),P(U,v),P(U,V),P(u,V),c)
    }
    if(portal){
      fill(0,.499,0,1)
      fill(.771,1,0,1)
      fill(.499,.771,0,.334)
      for(const u of [.499,.771])span(between(l,r,u),between(t,p,u),.314,.302,metal)
      const jamb=u=>between(between(l,r,u),between(t,p,u),.335)
      span(jamb(.499),jamb(.771),.319,.319,metal)
    }else fill(0,1,0,1)
    for(const [v,w] of [[l,t],[r,p]])span(v,w,.72,1.09,0x777778)
    for(let j=1;j<23;j++){
      const u=j/23
      const start=between(l,r,u),stop=between(t,p,u)
      span(start,between(start,stop,portal&&u>.499&&u<.771?.331:1),.073,.108,0x9a999a)
    }
  }
  span(A,AH,1.06,.91,milk)
  span(AH,foot,1.06,.91,metal)
  for(const [x,z,y] of [[-5.95,-9.64,15.21],[10.69,11.21,15.5]]){
    span([x,z,y],[x,z,y+4.08],.65,.65,metal)
    for(const j of signs)span([x,z,y+3.06],[x+j*4.12,z+3.31,y+6.6],.43,.45,0xbac3cd)
  }
  k.flush('Sports hall · folded vermilion, amber and cream roof')
}

function supports(s,panes){
  const k=s.k
  // Cores, escape stairs and exposed floor structure at track level.
  for(const [x,w] of [[12.11,13.43],[74.22,12.98],[103.17,24.41]]){
    const E=volume(s,x,2.09,w,22.96,-.51,5.79,x>90?'porcelain':'timber','roof')
    E[1].door(w*.48,1.94,2.58,[.568,.825,1.043][x<27?0:x>90?2:1],2,.115)
    E[3].door(w*.269,2.14,2.81,.93,2,.15)
  }
  for(const [x,c] of [[5.64,blue],[67.98,0x953c6e]]){
    for(let j=0;j<23;j++)s.post(x-j*.425,15.563-j*.041,.436,.28,.19+j*.222,5.74,c,c)
    stair(s,x-10.87,12.637,x<20?.821:1.026,x<20?4.999:4.794,9.747,3.03,0,c)
  }
  for(const j of signs){
    const d=j<0?1:-1,x=j<0?18.03:67.51
    beam(k,s.q(x,10,.046),s.q(x+d*6.73,10,4.67),1.41,1.08,concrete)
    for(let v=-8;v<11;v+=3.49){
      beam(k,s.q(x,v,.286),s.q(x+d*6.73,v,4.67),.81,.93,0xbfc0bf)
    }
    const z=14.58
    const P=(a,b)=>s.q(x+a*d,z,b)
    k.quad(P(0,.31),P(7.58,4.66),P(7.58,5.48),P(0,5.67),0xc6c4bb)
  }
  for(const p of [[-18.56,10.84],[-16.37,-8.13],[113.98,13.25],[107.72,-8.51]]){
    column(s,...p,.67,-.31,5.84,0xbdbdba,10,.84)
  }
  const wells=[5.64,67.98].map(x=>[x-10.94,x-1.148,11.093,14.201])
  // The staircase seen through the triangular grille from the plaza
  // rises in the opposite direction to the two track-side flights.
  wells.push([-5.22,4.766,-12.004,-9.073])
  stair(s,4.696,-10.54,.888,4.932,9.952,2.874,pi,0x4b545b)
  for(const [x,X,z,Z] of wells){
    const entry=x<0&&z<0?X:x
    s.rail([entry,z],[entry,Z],5.82,1.14,metal)
    for(const v of [z,Z])s.rail([x,v],[X,v],5.82,1.16,metal)
  }
  wells.push([21.2,56.966,12.424,18.54])
  for(let x=-20.3;x<113;x+=5.18)pierced(s,x,.12,.274,25.93,5.014,5.41,0x8e8982,0xa7a6a1,wells)
  pierced(s,47.2,.666,136.45,27.82,5.32,5.82,0x858584,0xbebdb3,wells)
  pierced(s,47.2,16.029,136.45,2.971,5.34,5.82,0x9d9d98,concrete,wells)
  s.post(-6.43,-13.85,21.925,2.113,5.363,5.818,metal,concrete,0,true)
  // The stepped viewing box dips below the long gallery, with an angular
  // edge beam extending beyond the glass line at both ends.
  const edgeLine=[[-28.72,5.56],[17.56,5.56],[23.34,3.94],[59.87,3.94],[65.77,5.56],[115.11,5.56]]
  for(let j=1;j<edgeLine.length;j++){
    const [x,y]=edgeLine[j-1],[X,Y]=edgeLine[j]
    beam(k,s.q(x,17.8,y),s.q(X,17.8,Y),.66,.68,white)
    k.quad(s.q(x,17.57,y+.172),s.q(X,17.57,Y+.172),s.q(X,17.57,Y+.469),s.q(x,17.57,y+.469),0xaab7b9)
    k.quad(s.q(x,17.65,y),s.q(X,17.65,Y),s.q(X,14.575,5.52),s.q(x,14.575,5.52),concrete)
  }
  stands(s,panes)
  const grand=edge(s,[-21.03,17.56],[115.24,17.56])
  grand.bar(.23,136.19,10.47,10.97,white,.74,-.376,milk,true)
}
function glazing(s,panes){
  const {q,k}=s
  // Compare the narrow vertical slot windows of the southeast wing
  // with the glazed end overlooking the pedestrian crossing (VR 33).
  const F=[[-17.17,-14.773],[-17.17,16.877],[113.58,16.877],
    [114.94,9.28],[114.94,-11.92],[6.7,-11.92],[4.41,-14.773]]
  const body=F.map((a,i)=>edge(s,a,F[(i+1)%F.length]))
  const well=[[-13.726,-10.406,-3.649,6.646]]
  pierced(s,48.862,1.482,131.938,26.87,9.964,10.357,0xc3bfb9,0xb5afa3,well)
  s.post(-6.31,-13.207,21.776,2.846,9.966,10.357,metal,concrete,0,true)
  s.post(48.862,15.905,131.938,2.62,10.038,10.357,concrete,concrete,0,true)
  for(const [i,f] of body.entries()){
    if(i===1)continue
    if(i===4){
      const n=23,dx=f.w/n
      for(let j=0;j<n;j++){
        const a=dx*j,b=dx*(j+1)
        f.bar(a,b-1.457,5.87,10.012,0xccc8be,.298,-.271)
        f.panel(a+.006,b-1.468,5.89,9.993,'porcelain',.037)
        lights(f.l,panes,[b-1.429,0],[b-.018,0],1,5.87,9.988,.068,frame,true)
        f.bar(b-1.46,b-.02,8.844,9.062,metal,.108)
      }
      for(let x=.46;x<f.w;x+=1.414)f.bar(x-.066,x+.066,10.55,14.926,0x565b62,.447,.069)
    }else lights(s,panes,f.a,f.b,Math.max(1,Math.round(f.w/1.322)),5.91,10.014,.084,frame,false)
    lights(s,panes,f.a,f.b,Math.max(1,Math.round(f.w/1.326)),10.442,14.91,.093,frame,false)
    if(i===6||i===0){
      const n=Math.round(f.w/1.326)
      for(const b of [5.93,10.52]){
        for(let j=1;j<n;j+=5)f.bar(f.w*j/n-.046,f.w*(j+1)/n+.046,b+2.881,b+2.975,metal,.14)
      }
    }
    for(const b of [5.54,9.964,14.85])f.bar(-.048,f.w+.043,b,b+.586,white,.594,-.172,milk,true)
  }
  // The ridge of the badminton court is considerably higher than the
  // shallow ceiling over the outdoor gallery at the folded end.
  s.post(-6.191,.923,22.81,31.68,14.876,15.176,milk,0xabb4b4,0,true)
  s.post(58.816,15.15,108.533,3.65,14.853,15.113,metal,0x939b9a,0,true)
  s.rail([-17.16,-14.774],[4.41,-14.774],15.173,1.115,metal)
  // A slender sawtooth strip of exhausts and north-facing rooflights.
  for(let i=0;i<26;i++){
    const x=18.03+3.58*i
    s.post(x,-9.36,2.87,2.12,15.16,15.36,0x6b777c,0x46616b)
    s.post(x,-9.36,.14,2.37,15.22,15.421,milk)
    if(i%2===1)s.post(x,-6.972,2.89,1.73,15.14,15.88,0x999996,concrete)
  }
  for(let x=-13.77;x<15;x+=1.418){
    s.post(x,-10.42,1.361,7.16,15.17,15.321,0x305953,0x336660)
    s.post(x,-10.31,.067,7.36,15.26,15.532,metal)
  }
  // Projecting fins across the field elevation, taking their top line
  // from each fold of the soffit. They expose the glazed rooms between.
  function screen(a,b,bottom,l,r,shade,step=.77,depth=16.787){
    const n=Math.max(1,Math.round((b-a)/step))
    for(let j=0;j<n;j++){
      const x=a+(b-a)*(j+.5)/n,h=l+(r-l)*(j+.5)/n
      s.post(x,depth,.147,.97,bottom,h,shade)
    }
  }
  screen(-1.8,11.09,10.99,21.21,23.1,0x9b6749,.82)
  screen(11.09,31.27,10.99,23.07,17.21,0xb57639,.81)
  screen(12.48,16.47,5.81,10.55,10.56,0xcea630,.86,17.1)
  screen(31.27,62.8,10.98,17.22,17.11,0xdb9941,.87)
  screen(62.8,74.46,10.98,17.11,17.07,0xe9b75a,.96)
  screen(75.53,87.12,10.96,17.11,17.1,0xd05b26,.92)
  screen(87.12,96.91,10.96,17.13,17.12,0xadb33b,.94)
  screen(96.91,114.06,10.97,17.12,14.4,0xb9c66a,.965)
  screen(69.59,92.9,5.93,10.38,10.42,0xc4562b,.92,17.44)
  screen(95.82,109.87,5.89,10.61,10.61,0xc23a21,.997,17.43)
  const gallery=edge(s,[-1.83,17.57],[114.94,17.57])
  for(const h of [11.68,13.087])gallery.bar(36.136,65.502,h,h+.127,0x97552f,.631,-.136)
  raised(gallery,'CUHK-Shenzhen',36.1,65.54,11.38,13.653,.488,.184,0xfffaf0,0xcabeac)
  shield(gallery,13.45,18.26,2.086,.75)
  gallery.bar(0,33.04,15.11,15.59,milk,.51,.012)
  const bay=edge(s,[-1.81,16.76],[11.04,16.76])
  bay.curtain(11.01,15.13,1,1.64,{fins:.072,trim:0xbacacc,light:2,d:.31})
  s.post(65.82,15.2,99.42,2.75,15.11,16.45,0xa87447)
  k.flush('Sports hall · east glass box, raking columns and multicolour screens')
}
export function grandstand(k){
  k.art.area('Athletics · grandstand')
  const s=site(k,[...site(k).p(-144,0),lowerGrid[2]+pi/2],54.11)
  foldedRoof(s)
  const panes=[]
  supports(s,panes)
  glazing(s,panes)
  boxOffice(s,panes)
  secondStorey(s,panes)
  sportsCourts(s,panes)
  entranceGlass(k,panes,'Combined Sports Hall · curtain walls and track balustrade')
  const g=site(k)
  g.patch(-139.21,46.862,19.602,135.722,'granite',.082,0xe8d8cc)
  g.patch(-164.2,46.6,13.6,141.35,'rubber',.063,0xd2c2b5)
  g.patch(-153.07,44.38,9.17,121.41,'granite',.089)
}
