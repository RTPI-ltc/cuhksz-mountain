// Teaching A–D, Tu Huilong and Li Xianyi. Setbacks from the podiums,
// teaching bars and upper faculty rooms follow the Phase I roof plan and
// section. The number of individual louvres and window divisions is estimated.
import {bays,teachingCap,ironStair} from './teaching-walk.js'
import {lectureCourt} from './lecture-courts.js'
import {teachingHalls} from './teaching-halls.js'
import {serviceCourt} from './service-court.js'
import {teachingRetail} from './teaching-retail.js'
import {teachingA} from './teaching-a.js'
import {pierced} from './slab.js'
import {site,lowerGrid,rectCorners,pi,signs} from './site.js'
import {campusShops,deckBays} from './campus-shops.js'
import {edge,volume,shell,parapet,roofPlant,frame,milk,metal,concrete} from './envelope.js'
export const teachingIds=new Set([
  544062480,544062481,544063808,544063809,544063810,544063812,
  1551981937,1551981938,1551981946,1551981947,1551981948,1551981949,1551981951,1551981952])
const warm=0xd0c3ab, copper=0xb35c36, teak=0x86513b, ink=0x40444c

// The fins are separate from the frame. From the courtyard the stair,
// windows and beams are visible through them.
export function fins(e,b,t,d=.5,color=copper,step=.426,reach=.625){
  const n=Math.round(e.w/step),interval=e.w/n
  for(let i=0;i<n;i++){
    const x=(i+.5)*interval
    e.l.panel([x,d],[x,d+reach],b,t,i%3?color:teak)
    e.l.panel([x,d+reach],[x+.115,d+reach],b,t,i%5?color:0xce8053)
  }
  for(const y of [b+.15,(b+t)*.5,t-.15])e.panel(0,e.w,y,y+.078,0x745744,d+.116)
}

export function plantedRoof(s,x,z,w,d,y,axis=true){
  s.patch(x,z,w-1.36,d-1.31,'sedum',y+.035,0xc7d6a1)
  parapet(s,rectCorners(x,z,w,d),y,0xc6c2b5,.24,.36)
  const l=axis?w:d,r=axis?d:w,a=axis?0:pi/2
  for(const m of signs)s.patch(...s.k.point(x,z,0,m*(r*.5-1.38),a),l-2,.168,0xc5bca7,y+.066,0xffffff,a)
  const n=Math.ceil(l/10.5)
  for(let i=1;i<n;i++){
    const u=(i/n-.5)*l
    s.patch(...s.k.point(x,z,u,0,a),.277,r-2.7,0xada797,y+.072,0xffffff,a)
    if(i%4===1){
      s.post(...s.k.point(x,z,u,0,a),1.21,2.34,y+.039,y+.65,metal,concrete,a)
      s.post(...s.k.point(x,z,u,1.61,a),.62,1.18,y+.041,y+.41,metal,metal,a)
    }
  }
}

// Open stair with two sloping spandrels. Positive u ascends.
export function stair(s,x,z,lo,rise,len,w,yaw=0,sideColor=milk){
  const {k}=s,N=Math.ceil(rise/.18),step=rise/N,dx=len/N
  const f=site(k,[...s.p(x,z),s.angle+yaw],s.y(x,z))
  k.passage('Stair',f.q(.024,0,lo+step),f.q(len-.024,0,lo+rise))
  for(let j=0;j<N;j++){
    const t=lo+(j+1)*step
    f.post(j*dx+dx/2,0,dx+.012,w,t-step-.197,t,0xa59f94,0xd3d0c8,0,true)
  }
  for(const j of signs){
    const v=j*w/2
    for(const [b,t,col] of [[-.24,.21,sideColor],[.18,1.01,sideColor],[1.01,1.11,metal]]){
      k.quad(f.q(0,v,b+lo),f.q(len,v,b+lo+rise),f.q(len,v,lo+t+rise),f.q(0,v,lo+t),col)
    }
  }
}

function academicBlock(s,x,z,w,d,h,rows,entrance=true,top='roof',raise=5.07,endWall=-1,recess=0,well=null,ground={}){
  const E=volume(s,x,z,w,d,ground.court?9.66:raise,h,'quartz',top,0xf8f6ee,!well)
  if(ground.court){
    // Open gallery visible through the courtyard side of A.
    pierced(s,x,z,w-.034,d-.031,raise,9.66,warm,concrete,[[629.92,645.95,97.81,106.65]])
    E[3].windows(9.87,h-.276,3,{bay:1.83,width:.469,height:.621,margin:.723,dep:.19})
    E[3].bar(0,w,9.369,9.744,warm,.408,-.061)
  }
  if(well){
    pierced(s,x,z,w-.01,d-.01,raise,raise+.21,concrete,concrete,[well])
    s.post(x,z,w-.03,d-.03,raise+4.11,raise+4.43,milk,concrete,0,true)
  }
  for(let i=0;i<4;i++){
    const wall=E[i],side=i%2===0
    if(wall.w<4.24||ground.court&&i===3||ground.lab&&side)continue
    // The teaching blocks facing each other across the South Gate end
    // in unfenestrated masonry. Continue it right down to the driveway.
    if(i===endWall){
      wall.bar(.03,wall.w-.03,-1.74,raise+.14,0xa4a4a1,.38,-.34)
      wall.panel(0,wall.w,-1.65,raise+.19,'terrazza',.075,0xd2d1cf)
      wall.panel(0,wall.w,raise+.17,h,'porcelain',.062,0xe3e0d5)
      for(const y of [1.03,3.47,5.61])wall.panel(.07,wall.w-.07,y,y+.04,0x707477,.093)
      wall.bar(.03,wall.w-.03,h-.078,h+.11,concrete,.215)
      continue
    }
    if(endWall===0&&i===1){
      // Alternating deep vertical bays on the face of Teaching A.
      for(let j=0;j<16;j++){
        const x=wall.w*j/16,d=wall.w/16
        wall.curtain(raise+.08,h-.14,4,d*.499,{left:x+.28,right:x+d-.25,trim:metal,light:0,band:.43})
        wall.bar(x,x+.399,raise,h,0xc7bfb3,.564)
        wall.panel(x+.443,x+1.87,raise+.06,h-.145,'louver',.17,0xcbc7cc)
      }
      for(let j=0;j<=4;j++){
        const t=raise+(h-raise)*j/4
        wall.bar(0,wall.w,t-.276,t+.26,0xd6d0c6,.601)
      }
    }else if(endWall===2&&i===1){
      wall.panel(.018,wall.w-.018,ground.hall?5.03:-1.01,h,'porcelain',.045,0xe2dfde)
      for(const x of [28.86,32.92]){
        wall.bar(x,x+3.29,4.67,h-.81,0x6b3c7c,.115,.06)
        wall.sign(x+.33,x+2.94,5.28,h-1.62,x<31?'博文約禮':'香港中文大學（深圳）','',
          {fg:'#f4e1be',serif:true,vertical:true},.247)
      }
      for(let r=0;r<3;r++){
        const y=6.28+5.21*r
        wall.bar(0,14.6,y,y+.61,0x999692,2.51,.12,0xc3c1bb,true)
        wall.curtain(y+.66,y+4.71,1,1.58,{left:.1,right:14.57,trim:metal})
      }
    }else if(!ground.tu||i!==2){
      // The west lab has a continuous glass curtain on the court
      // elevation. The other returns stop at their own over-cladding.
      const lo=raise+.22,y=h-.54,n=ground.tu&&i===0?2:rows
      if(!ground.tu||i!==3)wall.windows(lo,lo+(y-lo)*n/rows,n,{bay:2.41,width:side?.44:.387,height:.648,
        margin:1.04,relief:side||wall.w>23,dep:.152,trim:0x675e56,blinds:true})
      else wall.windows(16.313,y,3,{bay:2.41,width:.387,height:.648,margin:1.04,dep:.152,trim:0x675e56,blinds:true})
    }
    wall.bar(0,wall.w,h-.12,h+.119,0xc3baa8,.213)
    if(!entrance||ground.hall||recess&&i===3)continue
    const count=Math.ceil(wall.w/7.8)
    for(let j=0;j<count;j++){
      const p=wall.l
      const X=wall.w*(j+.5)/count
      if(recess&&(i===0&&X<9||i===2&&X>wall.w-9))continue
      if(ground.court&&i===1&&(Math.abs(X-24.85)<1.93||Math.abs(X-37.92)<2.448))continue
      if(i===1&&ground.front!==false&&Math.abs(X-wall.w/2)<2.33)continue
      if(p.clear(X,-1.57,.5)){
        const footing=p.k.at(...p.p(X,-1.57))-p.y(X,-1.57)-.53
        p.post(X,-1.57,.835,.853,Math.min(footing,(ground.sill??0)-1.12),raise+.17,concrete)
      }
    }
    wall.bar(0,wall.w,raise-.35,raise+.11,warm,.28,.0,concrete,true)
  }
  // A has two independent door levels with a stair through the podium.
  if(entrance&&!ground.court&&!ground.hall&&Math.min(w,d)>10){
    const inset=well?2.61:0
    const sill=ground.sill??.122
    const L=volume(s,x+inset/2,z+recess/2,w-7.7-inset,d-7.54-recess,Math.min(-1.63,sill-.983),raise-.021,frame,concrete)
    for(const [i,e] of L.entries())if(e.w>2.4&&!(i===1&&ground.court)){
      const lo=i===1?sill-.03:Math.min(.09,sill)
      e.curtain(lo,raise-.43,1,1.42,{fins:.061,trim:metal,light:0})
    }
    if(L[1].w>8.1&&ground.front!==false)L[1].door(L[1].w/2,5.36,3.59,sill)
  }
  parapet(s,rectCorners(x,z,w,d),h,warm,.29,.677)
  return E
}

function officeCap(s,x,z,w,d,h,glass=true){
  const E=volume(s,x,z,w,d,h,h+6.4,ink,'roof',0xffffff,true)
  for(let i=0;i<4;i++){
    const wall=E[i]
    wall.panel(0,wall.w,h+.42,h+6.44,'zinc',.041,0x737d90)
    if(glass&&i%2===1)wall.curtain(h+.71,h+6.21,1,1.31,{fins:.086,trim:0x383749,d:.081})
    else wall.pane(0,wall.w,h+1.66,h+3.53,0xb0c1da,.082,Math.round(wall.w/1.21))
    for(let x=.77;x<wall.w;x+=.81)wall.panel(x,x+.042,h+.43,h+6.39,0x444450,.168)
    wall.bar(0,wall.w,h+.08,h+.67,0x4d4f55,.286)
  }
  parapet(s,rectCorners(x,z,w,d),h+6.41,ink,.23,.43)
  s.patch(x,z,w-1.28,d-1.18,'roof',h+6.45,0xe9e4dd)
  roofPlant(s,x+.13*w,z+d*.17,6.64,3.9,h+6.47)
  s.post(x-w*.21,z,5.4,6.6,h+6.48,h+8.25,0x858381,0xb3b0a8)
}

// Along the central avenue the timber deck, double-height screened walk and
// glass office boxes form three successive planes, independently of the W bars.
function teachingArcade(k){
  const s=site(k,lowerGrid,59.45),g=site(k)
  const rows=[
    [240,277,28.42],
    [293.62,345,28.91],
    [345,381,30.16,359.468],
    [381,449,31.05,409.235],
    [449,519,31.94,454.501],
    [519,573,32.84,534.759]
  ]
  for(const [left,right,v,label] of rows){
    const length=right-left,x=(left+right)/2
    if(left>=345){
      s.post(x,v+4.701,length,10.161,-.481,.184,0xafa69a,0xc4baa6,0,true)
      s.patch(x,v+4.701,length,10.157,'oakDeck',.211)
      bays(s,left,right,v,label,fins,plantedRoof)
      continue
    }
    const h=15.71
    const access=left>277,real=site(k,lowerGrid,access?59.08:58.61)
    const depth=9.35
    const facade=edge(real,[right,v],[left,v])
    const n=Math.ceil(length/7.94)
    for(const y of [5.08,10.08,h]){
      const hole=y===5.08?[301.556,312.316,34.12,36.391]:[301.578,312.368,31.257,33.513]
      pierced(real,x,v+depth*.5,length,depth,y-.497,y,concrete,milk,access&&y!==h?[hole]:[])
      real.post(x,v+.122,length,.395,y-.691,y-.463,0xaaa497,0xaaa497,0,true)
    }
    if(!access)g.patch(x,v+depth*.5,length,depth+1.3,'oakDeck',.211)
    else{
      g.patch(300.861,v+depth*.5+.034,52.821,depth+1.311,'oakDeck',.211)
      for(const [u,z,base,rise,a] of [[301.578,35.232,.054,5.026,1],[312.318,32.385,5.08,5,-1]]){
        const t=base+rise
        ironStair(real,u,z,base,rise,10.74,2.024,a===1?0:pi,true)
        real.rail([u-.072*a,z-1.144],[u-.072*a,z+1.144],t,1.119,ink,.981)
        for(const m of signs)real.rail([u-.051*a,z+1.149*m],[u+8.917*a,z+1.149*m],t,1.133,ink,1.155)
      }
    }
    deckBays(real,left,right,v,access)
    for(let i=0;i<n;i++){
      const x=left+(i+.5)*length/n
      if(x<319||x>339){
        real.post(x,v+.867,.786,.817,-1.19,h-.053,milk)
        real.post(x,v+.876,.841,.874,-.32,.44,0x97928b)
      }else real.post(x,v+.867,.766,.802,5.061,h-.053,milk)
      const notch=access&&x>=301.16&&x<=312.598
      real.post(x,v+(notch?2.637:4.76),.34,notch?4.855:9.1,4.16,4.78,0xbab7ad,milk,0,true)
      for(const y of [5.29,10.28]){
        real.post(x,v+1.11,length/n,.13,y+.641,y+.749,metal)
      }
      if(i%3===1&&x<319&&access)real.sign([x+.33,v+.43],[x-.33,v+.43],1.436,3.722,'博文約禮','',{bg:'#724671',fg:'#f7d896',vertical:true})
    }
    if(access)fins(facade,3.76,h+.26,.03,copper,.391,.55)
    else{
      const gable=edge(real,[right,v+depth],[right,v])
      gable.bar(.014,9.344,4.377,h,0xd4d0c5,.211,-.23)
      facade.panel(.03,length,4.316,h,'quartz',.09,0xf5f6ee)
    }
    plantedRoof(real,x,v+depth*.5,length,depth,h)
  }
  // A second screened gallery borders the South Gate approach.
  const wing=edge(s,[573.08,95.8],[573.08,33])
  fins(wing,3.92,15.59,.02,copper,.379,.47)
  for(const y of [5.08,10.08,15.34])s.post(562.74,69.742,20.84,55.01,y-.51,y,concrete,milk,0,true)
  plantedRoof(s,562.74,69.742,20.84,55.01,15.34,false)
  for(let i=0;i<8;i++)s.post(572.523,43.32+i*7.48,.81,.81,-1.83,15.3,concrete)
  g.patch(577,70.12,5.62,87.01,'paving',.103)
  k.flush('Teaching · open ground floor, copper screens and south arcade')
}

function teachingBars(k){
  const g=site(k),s=site(k,lowerGrid,58.6)
  for(const [i,u,v] of [[0,345.54,30.03],[1,410.77,31.07],[2,480.83,32.13]]){
    const z=v+19.4,x=u+26
    const tower=site(k,lowerGrid,59.45)
    // In plan these three long teaching blocks run obliquely across the site.
    const axis=Math.atan2(55.7,29.32)
    const diagonal=site(k,[...s.p(x+14.63,z+27.85),lowerGrid[2]+axis],58.73)
    const wall=academicBlock(diagonal,0,0,63.22,16.68,25.89,3,true,'roof',10.14,-1,0,null,{hall:true})
    wall[3].pane(8,27,18.72,21.16,0xeff4fc,.485,11)
    wall[3].pane(8,27,13.74,16.37,0xd8e4e8,.485,11)
    roofPlant(diagonal,19.91,2.56,5.67,3.74,25.92,2)
    diagonal.post(-16.89,3.88,6.61,6.64,25.87,27.69,warm)
    const rearX=[412.2,481.79,554.36][i],v2=[104.92,105.28,106.26][i]
    const outer=academicBlock(s,rearX,v2,40.3,18.41,26.16,4,true,'roof',5.07,i===2?2:-1,0,null,{hall:true})
    outer[1].sign(12,28.22,4.15,5.48,['张灵斌楼','教学楼 C','教学楼 B'][i],'',
      {fg:'#544333',serif:true},.38)
    g.patch(rearX,v2+10.78,i===2?38.34:46.28,12.26,'granite',.185)
    // Inset courtyard, green roofs and slender vertical lights.
    if(i<2){
      academicBlock(s,u+75.62,v+44.11,21.22,45.1,15.96,2,true,'roof',5.07,-1,0,null,{hall:true})
      plantedRoof(s,u+75.62,v+44.11,20.55,44.66,16.023,false)
    }
    const core=volume(tower,u+18,v+15.67,32.52,11.35,5.09,23.83,'quartz','roof',0xfff3df,true)
    core[3].curtain(14.483,23.54,2,1.383,{fins:.22,trim:metal,band:.25})
    for(const j of [0,2])core[j].windows(5.33,23.63,4,{bay:2.12})
    // The western return sits above the lobby ceiling. The eastern
    // post continues down under the B overhang to the courtyard slab.
    tower.post(u+1.98,v+12.72,.94,.992,i?3.471:-.026,24.12,warm)
    tower.post(u+31.11,v+12.72,.94,.992,i===2?-.036:3.46,24.12,warm)
    const W=[35.58,37.3,37.41][i]
    teachingCap(tower,u+W*.5-.118,v+7.41,W,22.37,22.374,i)
    roofPlant(tower,u+W*.691,v+10.797,6.64,3.9,28.996)
    tower.post(u+W*.273,v+7.833,5.4,6.6,28.961,30.849,0x858381,0xb3b0a8)
    k.flush(['Teaching D · Zhang Lingbin','Teaching C','Teaching B'][i])
    if(i===0)serviceCourt(k,diagonal)
    lectureCourt(k,i,diagonal,rearX,v2)
    k.art.area('Teaching')
  }
}

function lab(k){
  const g=site(k),s=site(k,lowerGrid,58.61)
  k.art.area('Tu Huilong and Lee Yin Yee')
  const main=academicBlock(s,258.33,69.92,35.98,82.1,29.09,5,true,'roof',5.07,-1,5.88,[243.22,246,43.33,52.71],{sill:-2.04,tu:true})
  // The back of the long laboratory block faces a lower service road.
  g.patch(258.77,110.62,34.71,9.827,'paving',.182)
  s.post(259.61,107.861,8.29,1.545,-3.651,-2.097,metal,concrete)
  s.patch(259.61,107.87,8.277,1.536,'granite',-2.078)
  for(let i=0;i<4;i++){
    const e=main[i]
    if(i===0){
      for(let r=0;r<3;r++)e.curtain(16.24+r*4.08,19.42+r*4.08,1,1.59,{left:8,right:e.w-8,d:.428,fins:.127,trim:0xa69d86})
    }
  }
  officeCap(s,259.01,38.93,38.56,22.18,27.41,true)
  roofPlant(s,255.61,88.36,11.13,4.22,29.12,4)
  const east=academicBlock(s,304.52,67.26,21.06,61.6,24.41,4,true,'roof',5.07,-1,0,null,{hall:true,lab:true})
  east[3].sign(1.38,17.17,8.45,10.43,'李贤义楼','LI XIANYI BUILDING',{bg:'#cabfa8',fg:'#403934'},.478)
  academicBlock(s,328.77,104.26,70.36,16.18,23.84,4,true,'roof',5.07,-1,0,null,{sill:-3.012})
  g.patch(285.15,71.84,17.98,81.18,'paving',.108)
  // Seen from the promenade (tour 69), the first three metal bridges
  // step back as they rise. The fourth spans the far end of the court.
  for(const [z,t,d] of [[75.44,6.238,4.49],[79.44,11.21,4.411],[83.12,15.931,4.588],[108.14,11.08,6.8]]){
    const x=285.11
    s.post(x,z,18.34,d-.127,t-.813,t,0x454952,0x92928e,0,true)
    for(const m of signs){
      const v=z+(d*.5-.056)*m
      for(const y of [t-.854,t-.12])s.post(x,v,18.326,.291,y,y+.146,0x2f343b,metal,0,true)
      s.post(x,v,18.32,.063,t+1.058,t+1.13,0x383941)
      for(let i=1;i<12;i++)s.post(x+(i-6)*1.519,v,.052,.064,t-.044,t+1.101,0x282c37)
      s.panel([276.093,v],[294.074,v],t+.018,t+1.074,'pickets',0x414553)
    }
  }
  for(let i=0;i<10;i++){
    const v=65.3+i*3.81
    s.post(285.17,v,18.52,.277,21.012,21.408,0x464d55,0x656b73,0,true)
    for(const x of [277.327,293.435])s.post(x,v,.178,.42,20.83,21.562,frame)
  }
  // Connect the laboratory half-flight to the lower footpath. Its
  // base datum is slightly below the landing of the surrounding arcade.
  s.post(244.61,42.24,2.713,2.471,-.48,.059,0xa5a39d)
  s.patch(244.61,42.24,2.704,2.471,'granite',.079)
  s.patch(244.61,41.086,2.691,.059,0xf1ede0,.091)
  stair(s,244.61,43.47,.11,4.96,9.24,2.6,pi/2)
  g.patch(233.37,67.34,11.09,74.55,'granite',.105)
  for(let i=0;i<7;i++){
    g.tree(228.28,42.66+i*8.95,3.46,.13+(i%4)*.138)
    g.tree(213.32,48.41+i*6.87,3.6,.38)
    if(i%2===1)g.light(237.69,51.33+i*7.95)
  }
  k.flush('Laboratory complex · Tu Huilong and Li Xianyi')
}

export function teaching(k){
  k.art.area('Teaching')
  teachingArcade(k)
  teachingBars(k)
  teachingHalls(k)
  lab(k)
  teachingA(k,{stair,fins,plantedRoof,academicBlock})
  campusShops(k)
  teachingRetail(k)
}
