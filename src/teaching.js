// Teaching A–D, Tu Huilong and Li Xianyi. Setbacks from the podiums,
// teaching bars and upper faculty rooms follow the Phase I roof plan and
// section. The number of individual louvres and window divisions is estimated.
import {bays,teachingCap,ironStair} from './teaching-walk.js'
import {lectureCourt} from './lecture-courts.js'
import {teachingHalls} from './teaching-halls.js'
import {serviceCourt} from './service-court.js'
import {teachingRetail} from './teaching-retail.js'
import {teachingSouthA,gateReturn,streetStairs} from './teaching-street.js'
import {teachingA} from './teaching-a.js'
import {pierced} from './slab.js'
import {tuTower,tuCrossing} from './tu-exterior.js'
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
    // The stringer encloses the back of the next tread as well as
    // the 197 mm tread slab. Close the lower diagonal with a soffit.
    const rib=.216+step
    // Cut each end vertically so it fits against a horizontal landing.
    for(const [base,top,width,c] of [[-rib,1.021,.055,sideColor],[1.019,1.116,.071,metal]]){
      const section=(u,y)=>[[v-width,base],[v+width,base],[v+width,top],[v-width,top]].map(([z,h])=>f.q(u,z,y+h))
      const a=section(0,lo),b=section(len,lo+rise)
      for(let i=0;i<4;i++){
        const next=(i+1)%4
        k.quad(a[i],b[i],b[next],a[next],c)
      }
      k.quad(...a,c)
      k.quad(...b.reverse(),c)
    }
  }
  const h=lo-.211-step,v=w/2
  k.quad(f.q(0,-v,h),f.q(len,-v,h+rise),f.q(len,v,h+rise),f.q(0,v,h),sideColor)
}

function academicBlock(s,x,z,w,d,h,rows,entrance=true,top='roof',raise=5.07,endWall=-1,recess=0,well=null,ground={}){
  const E=ground.court?teachingSouthA(s,x,z,w,d,raise,h,ground.table):
    volume(s,x,z,w,d,raise,h,'quartz',top,0xf8f6ee,!well)
  if(well){
    pierced(s,x,z,w-.01,d-.01,raise,raise+.21,concrete,concrete,[well])
    s.post(x,z,w-.03,d-.03,raise+4.11,raise+4.43,milk,concrete,0,true)
  }
  for(let i=0;i<4;i++){
    const wall=E[i],side=i%2===0
    if(wall.w<4.24||ground.court&&i===3||ground.lab&&side)continue
    if(i===endWall){
      gateReturn(wall,i===2,h)
      continue
    }
    if(i===1&&Number.isInteger(ground.street)){
      streetStairs(wall,ground.street)
    }else if(!(ground.court&&i===1)&&(!ground.tu||i!==2)){
      // The west lab has a continuous glass curtain on the court
      // elevation. The other returns stop at their own over-cladding.
      const lo=raise+.22,y=h-.54,n=ground.tu&&i===0?2:rows
      if(!ground.tu||i!==3)wall.windows(lo,lo+(y-lo)*n/rows,n,{bay:2.41,width:side?.44:.387,height:.648,
        margin:1.04,relief:side||wall.w>23,dep:.152,trim:0x675e56,blinds:true,openings:ground.openings?.[i]})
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
      e.curtain(lo,raise-.43,1,1.42,{fins:.061,trim:metal,light:0,
        openings:i===1&&e.w>8.1&&ground.front!==false?[e.doorCut(e.w/2,5.36,3.59,sill)]:[]})
    }
    if(L[1].w>8.1&&ground.front!==false)L[1].door(L[1].w/2,5.36,3.59,sill)
  }
  parapet(s,rectCorners(x,z,w,d),h,warm,.29,.677)
  return E
}

// Along the central avenue the timber deck, double-height screened walk and
// glass office boxes form three successive planes, independently of the W bars.
function teachingArcade(k){
  const s=site(k,lowerGrid,59.45),g=site(k)
  const rows=[
    [248.524,277,28.42],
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
    const h=left<277?14.107:15.71
    const access=left>277,real=site(k,lowerGrid,access?59.08:58.61)
    const depth=9.35
    const facade=edge(real,[right,v],[left,v])
    const n=Math.ceil(length/7.94)
    for(const y of [5.08,10.08,h]){
      const hole=y===5.08?[301.556,312.316,34.12,36.391]:[301.578,312.368,31.257,33.513]
      const cuts=access&&y!==h?[hole]:[]
      if(access&&y===5.08)cuts.push([293.501,303.779,36.413,40.21])
      pierced(real,x,v+depth*.5,length,depth,y-.497,y,concrete,milk,cuts)
      real.post(x,v+.122,length,.395,y-.691,y-.463,0xaaa497,0xaaa497,0,true)
    }
    if(!access)g.patch(x,v+depth*.5,length,depth+1.3,'washedDeck',.211,0xc5cfdb)
    else{
      g.patch(300.861,v+depth*.5+.034,52.821,depth+1.311,'washedDeck',.211,0xc9d3dd)
      for(const [u,z,base,rise,a] of [[301.578,35.232,.054,5.026,1],[312.318,32.385,5.08,5,-1]]){
        const t=base+rise
        ironStair(real,u,z,base,rise,10.74,2.024,a===1?0:pi,true)
        real.rail([u-.072*a,z-1.144],[u-.072*a,z+1.144],t,1.119,ink,.981)
        for(const m of signs)real.rail([u-.051*a,z+1.149*m],[u+8.917*a,z+1.149*m],t,1.133,ink,1.155)
      }
    }
    deckBays(real,left,right,v,access)
    for(let i=0;i<n;i++){
      let x=left+(i+.5)*length/n
      if(access&&i===2)x=317.862
      if(x<319||x>339){
        // The last bay sits on the retail transfer slab. Extending this
        // column to terrain placed a pier directly in the till in VR 155r.
        const footing=access&&x>339?-.438:Math.min(-1.19,k.at(...real.p(x,v+.867))-real.y()-.43)
        real.post(x,v+.867,.786,.817,footing,h-.053,milk)
        real.post(x,v+.876,.841,.874,-.32,.44,0x97928b)
      }else real.post(x,v+.867,.766,.802,5.061,h-.053,milk)
      const notch=access&&x<=312.598
      real.post(x,v+(notch?2.637:4.76),.34,notch?4.855:9.1,4.16,4.78,0xbab7ad,milk,0,true)
      for(const y of [5.29,10.28]){
        real.post(x,v+1.11,length/n,.13,y+.641,y+.749,metal)
      }
      if(i%3===1&&x<296&&access)real.sign([x+.33,v+.43],[x-.33,v+.43],1.436,3.722,'博文約禮','',{bg:'#724671',fg:'#f7d896',vertical:true})
    }
    if(access){
      fins(facade,3.76,h+.26,.03,copper,.391,.55)
      const e=edge(real,[317.807,27.302],[294.218,27.302])
      fins(e,3.45,5.111,.014,copper,.413,.46)
      real.post(305.932,28.073,23.779,1.804,4.714,5.079,milk,milk,0,true)
    }
    else{
      const gable=edge(real,[right,v+depth],[right,v])
      gable.bar(.014,9.344,4.377,h,0xc3c7c6,.211,-.23)
      const wall=edge(real,[right,v+6.74],[left,v+6.74])
      wall.curtain(5.08,h-.145,2,1.413,{trim:metal,fins:.1,band:.53,light:0})
      for(const Y of [5.117,10.112])facade.bar(.04,length-.048,Y,Y+1.091,concrete,.192,.053)
    }
    if(access)plantedRoof(real,x,v+depth*.5,length,depth,h)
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

// West edge, east edge, north face, soffit. Same datum as the garden.
const teachingCaps=[
  [345.147,378.229,28.944,15.619],
  [411.233,446.25,29.721,19.337],
  [477.318,516.397,31.652,20.099]
]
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
    academicBlock(s,rearX,v2,40.3,18.41,26.16,4,true,'roof',5.07,i===2?2:-1,0,null,{hall:true,street:i})
    g.patch(rearX,v2+10.78,i===2?38.34:46.28,12.26,'granite',.185)
    // Inset courtyard, green roofs and slender vertical lights.
    if(i<2){
      academicBlock(s,u+75.62,v+44.11,21.22,45.1,15.96,2,true,'roof',5.07,-1,0,null,{
        hall:true,openings:i===0?{2:[[42.29,45.11,5.07,10.18]]}:undefined})
      plantedRoof(s,u+75.62,v+44.11,20.55,44.66,16.023,false)
    }
    // Glass projections seen from the lawn and lotus pond (VR 15–17,
    // 20). D sits immediately over the bronze screen. C and B have a
    // recessed band below the glass. The teaching bars behind stay put.
    const [L,R,F,Y]=teachingCaps[i],W=R-L,ceiling=Y+1.148
    const core=volume(tower,u+18,v+15.67,32.52,11.35,5.09,ceiling,'quartz','roof',0xfff3df,true)
    core[3].curtain(14.483,ceiling-.284,i?2:1,1.383,{fins:.22,trim:metal,band:.25})
    for(const j of [0,2])core[j].windows(5.33,ceiling-.2,i?4:3,{bay:2.12})
    tower.post(u+1.98,v+12.72,.94,.992,i?3.471:-.026,ceiling+.117,warm)
    tower.post(u+31.11,v+12.72,.94,.992,i===2?-.036:3.46,ceiling+.117,warm)
    teachingCap(tower,(L+R)/2,F+11.185,W,22.37,Y,i)
    roofPlant(tower,L+W*.691,F+14.572,6.64,3.9,Y+6.622)
    tower.post(L+W*.273,F+11.608,5.4,6.6,Y+6.587,Y+8.475,0x858381,0xb3b0a8)
    k.flush(['Teaching D · Zhang Lingbin','Teaching C','Teaching B'][i])
    if(i===0)serviceCourt(k,diagonal)
    lectureCourt(k,i,diagonal,rearX,v2)
    k.art.area('Teaching')
  }
}

function lab(k){
  const g=site(k),s=site(k,lowerGrid,58.61)
  k.art.area('Tu Huilong and Lee Yin Yee')
  academicBlock(s,258.33,74.832,35.98,72.276,14.116,2,true,'roof',5.07,-1,.221,[243.22,246,43.33,52.71],{sill:-2.04,tu:true})
  // The back of the long laboratory block faces a lower service road.
  g.patch(258.77,110.62,34.71,9.827,'paving',.182)
  s.post(259.61,107.861,8.29,1.545,-3.651,-2.097,metal,concrete)
  s.patch(259.61,107.87,8.277,1.536,'granite',-2.078)
  tuTower(s)
  tuCrossing(s,g)
  academicBlock(s,304.52,69.483,21.06,57.154,24.41,4,true,'roof',5.07,-1,0,null,{hall:true,lab:true})
  // Cut back the lowest slab above the new western stair to match
  // the glazed bay. The upper three storeys run over the recess.
  const gable=volume(s,304.52,38.635,21.06,4.553,10.213,24.412,'quartz','roof',0xf8f6ee,true)
  gable[3].windows(11.056,23.731,3,{bay:2.41,height:.651,width:.387,margin:1.04,dep:.152})
  gable[3].sign(1.38,17.17,11.483,13.463,'李贤义楼','LEE YIN YEE BUILDING',{bg:'#cabfa8',fg:'#403934'},.478)
  const stairSite=site(k,lowerGrid,59.08)
  ironStair(stairSite,293.546,38.33,-.237,5.317,10.246,3.672,0,true)
  stairSite.post(306.317,39.614,5.126,2.674,4.813,5.08,concrete,milk,0,true)
  stairSite.rail([293.731,36.111],[303.736,36.111],5.091,1.11,frame,.971)
  academicBlock(s,328.77,104.26,70.36,16.18,23.84,4,true,'roof',5.07,-1,0,null,{
    sill:-3.012,openings:{3:[[14.58,33.98,18.64,23.41]]}})
  g.patch(285.15,71.84,17.98,81.18,'paving',.108)
  // Lee Yin Yee, downhill side. Skirt the three trees on the slope.
  g.patch(328.77,110.951,6.631,4.928,'granite',.121)
  g.path([[328.77,113.155],[331.79,117.759],[332.21,124.06],[329.033,127.622]],2.547,'paving',.109)
  g.patch(328.77,112.844,6.138,.169,'louver',.136)
  k.passage('Lee Yin Yee · downhill path',...[[328.77,109.433],[328.77,113.155],[331.79,117.759],
    [332.21,124.06],[329.033,127.622]].map(v=>g.q(...v,.12)))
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
