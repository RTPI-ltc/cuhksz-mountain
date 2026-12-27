// Ling College, adjoining the four-way junction. The two longer wings
// rotate relative to the shuttle road. Their lower storeys face the courtyard.
import {raised} from './cast-type.js'
import {site,rectCorners,pi,signs,arc} from './site.js'
import {edge,volume,shell,parapet,roofPlant,frame,metal,milk,concrete} from './envelope.js'
import {arrayRoof} from './residential.js'
import {museFrame} from './streetscape.js'
const grid=[-509.6,-53.22,-.69],white=0xf4f3ef,blue=0x395273,silver=0xd0d3d8,shale=0x807e79
const bordeaux=0x814f45
// Folded window surrounds shared with the newer residences. The two
// return faces and the ledge are separate even at street level.
export function bay(e,x,y,w,h,trim=0xdfe1e1,reach=.461,tint=0xf3f1ef,hue=0xaeb9bf,side=false){
  const {q,k}=e.l
  const x1=x-w*.5,x2=x+w*.5,t=y+h,z=.089,d=z+reach
  e.pane(x1,x2,y,t,tint,z,3)
  e.panel(x1,x2,y+.156*h,y+.186*h,silver,z+.023)
  for(const a of [x1,x2]){
    const shade=side&&a===x1?hue:trim
    k.quad(q(a,z,y),q(a,d,y),q(a,d,t),q(a,z,t),shade)
    e.panel(a-.061,a+.062,y-.16,t+.14,shade,d+.022)
  }
  for(const a of [y,t]){
    const col=a===y?trim:0xb3b4b6
    k.quad(q(x1-.061,z,a),q(x1-.061,d,a),q(x2+.062,d,a),q(x2+.062,z,a),col)
    e.panel(x1-.062,x2+.062,a-.115,a+.109,a===t&&side?hue:trim,d+.025)
  }
  e.panel(x1+.08,x2-.06,y,y+.08,0x60676d,d-.014)
  for(const a of [.322,.659])e.panel(x+w*(a-.5)-.033,x+w*(a-.5)+.036,y,t,trim,z+.04)
}
function windows(e,b,h,n,mode='street'){
  const num=Math.max(2,Math.round(e.w/3.47))
  const dx=e.w/num,dy=(h-b)/n
  for(let i=0;i<num;i++)for(let j=0;j<n;j++){
    const x=(i+.5)*dx,y=b+dy*(j+.199)
    const tint=[0xeaf2ff,0xc7d7e8,0xd8e5f4,0xfffffa,0xced8e7][(i*7+j*2)%5]
    const outside=mode==='outer'&&(i<3||i>=num-2)
    const middle=mode==='spine'&&Math.abs(i+.5-num/2)<2
    if(middle||outside||mode==='flat'){
      e.pane(x-dx*.272,x+dx*.272,y+.19,y+dy*.571,tint,.083,3)
      e.panel(x-dx*.274,x+dx*.274,y-.085,y+.152,'louver',.111)
      continue
    }
    const ac=i%3===1||i%4===2
    const r=ac?.666:.58
    bay(e,x,y,dx*r,dy*(ac?.613:.551),0xeaeced,.41,tint)
    if(ac){
      e.panel(x-dx*.184,x+dx*.331,y+dy*.62,y+dy*.748,'louver',.33)
      e.panel(x-dx*.33,x-dx*.184,y+dy*.62,y+dy*.748,blue,.33)
    }
    if((i*5+j*9)%13===4){
      const {q,k}=e.l,x0=x+dx*(r/2-.22)
      k.quad(q(x0,.127,y+.31),q(x0+.32,.76,y+.31),q(x0+.32,.76,y+1.647),q(x0,.127,y+1.647),0x6a8295)
    }
  }
}
// Broad white wall as seen from the upward trail, panorama 195. Each
// room has a projecting white hood, a dark inset frame and an AC grille.
// A blue return at the first column marks the change to the ground floor.
function westWindows(e){
  const dy=3.141,n=13,dx=(e.w-.811)/n
  e.panel(.01,e.w-.01,-.92,41.47,'porcelain',.032)
  e.panel(.01,e.w-.01,.18,3.064,'granite',.071)
  e.panel(.571,3.541,.227,6.527,0x395d85,.076)
  e.panel(2.923,5.316,.216,3.482,0x21558d,.093)
  for(let i=0;i<n;i++){
    const x=.409+(i+.5)*dx
    if(i>0)e.pane(x-1.074,x+1.074,.71,2.713,0xc7d5db,.111,3)
    for(let j=0;j<12;j++){
      const h=j*dy+3.539
      const tint=[0xc3cfde,0xe4e6ee,0xc8d2e1,0xd7e0e9,0xf1f4ef][(3*i+2*j)%5]
      const blueBand=i===0&&j===0
      const hue=blueBand?0x3662ae:0xf8f9f5
      bay(e,x,h,2.273,1.785,hue,.592,tint)
      e.panel(x-.673,x+.689,h+2.091,h+2.87,'louver',.112,0xc3c5c9)
      e.panel(x-.69,x+.711,h+2.04,h+2.107,silver,.226)
      e.panel(x-1.073,x+1.074,h+.59,h+.659,0x3a3c40,.158)
      if((i*11+j*3)%7===3)e.panel(x-.323,x+.309,h+.712,h+1.635,0x8193a6,.152)
    }
  }
}
function volumes(k){
  const s=site(k,grid,82.1),m=site(k,museFrame,82.1)
  // The western end uses the original road alignment.
  const west=[[-43.5,65.94],[-43.5,109.92],[-28.11,105.78],[-28.11,66.31]]
  const W=shell(m,west,-9.8,41.83,white,'roof')
  westWindows(W[0])
  windows(W[2],.38,41.02,12,'spine')
  for(const e of [W[1],W[3]]){
    e.panel(0,e.w,-1.79,41.17,'porcelain',.027,0xfdffff)
    for(let j=0;j<12;j++)e.pane(e.w*.12,e.w*.269,1.52+j*3.23,3.14+j*3.23,0xf3f2fa,.071,2)
  }
  W[1].sign(10.22,11.72,18.614,31.845,'道揚書院','',{vertical:true,serif:true,fg:'#303239'},.168)
  W[3].sign(9.13,11.54,20.57,36.78,'道揚書院','',{fg:'#222f3c',serif:true,vertical:true},.14)
  for(const x of [4.27,6.02])W[3].sign(x,x+1.61,13.51,38.21,'道揚書院','',{bg:'#1a7077',vertical:true},.162)
  parapet(m,west,41.83,silver,.29,.62)
  arrayRoof(m,-35.65,71.985,10.14,9.18,41.89,pi/2)
  m.post(-35.7,91.73,15.31,28.54,41.83,45.76,white,metal)
  for(let i=0;i<18;i++)m.post(-35.7,77.62+i*1.615,15.34,.154,45.73,46.28,white)
  for(const x of [-43.33,-39.52,-35.68,-31.92,-28.18])m.post(x,91.73,.173,28.58,45.79,46.34,silver)
  k.flush('Ling · high white west wing and screened services')
  const U=volume(s,8.2,-6.42,59.41,12.87,-4.99,30.45,white,'roof')
  for(const j of [1,3])windows(U[j],2.63,29.41,8,j===3?'outer':'street')
  windows(U[2],3.52,28.03,7,'street')
  U[2].panel(.23,U[2].w-.24,-4.73,3.51,'greyBrick',.076)
  parapet(s,rectCorners(8.2,-6.42,59.41,12.87),30.45,white,.22,1.49)
  arrayRoof(s,7.31,-7.95,52.16,6.14,30.48)
  arrayRoof(s,-5.61,-3.24,19.09,3.88,30.48)
  for(const x of [14,19,24,29])roofPlant(s,x,-3.24,4.3,3.48,30.46)
  for(let i=0;i<25;i++)s.post(-21.15+i*2.426,-12.91,.083,.148,30.44,32.31,metal)
  U[3].panel(0,U[3].w,30.46,32.21,'screen',.078,0xededed)
  const base=U[3]
  base.panel(.1,base.w-.1,-.34,3.61,'porcelain',.127)
  base.panel(1.42,37.3,-.18,3.6,'greyBrick',.171)
  base.door(14.21,6.42,2.92,.15,4,.275)
  base.sign(2.1,8.84,1.7,2.87,'道揚書院','LING COLLEGE',{fg:'#f7f0df',serif:true},.229)
  k.flush('Ling · road wing with projecting boxes and grille strip')
  const south=rectCorners(4.8,27.42,52.42,15.94)
  const V=shell(s,south,-5.66,40.28,white,'roof')
  for(const j of [1,3])windows(V[j],1.45,39.17,11,j===3?'street':'spine')
  for(const j of [0,2])windows(V[j],.4,38.69,11,'flat')
  parapet(s,south,40.31,silver,.39,.96)
  s.post(5.61,27.53,38.63,15.13,40.13,44.5,white,0x919698)
  for(let x=-13.4;x<25.1;x+=1.336)s.post(x,27.52,.13,15.29,44.51,44.93,milk)
  for(let z=20.22;z<35.14;z+=3.43)s.post(5.61,z,38.69,.19,44.51,44.93,silver)
  // A stepped return to the lower frontage and a passage at plaza level.
  const side=volume(s,33.72,26.82,6.47,13.97,-5.3,34.98,'porcelain','roof')
  windows(side[2],4.19,34.24,9,'flat')
  const cross=volume(s,31.26,9.64,13.28,19.92,13.37,30.42,white,'roof',0xffffff,true)
  windows(cross[2],13.91,30.39,5,'outer')
  windows(cross[0],13.91,30.39,5)
  parapet(s,rectCorners(31.26,9.64,13.28,19.92),30.43,white,.29,.8)
  arrayRoof(s,34.1,9.36,17.81,5.91,30.49,pi/2)
  for(const z of [3.5,9.4,15.2])roofPlant(s,28.24,z,3.98,3.94,30.52)
  s.post(29.75,16.41,1.22,1.84,.066,13.39,0xbda488)
  s.post(33.81,1.99,1.24,1.17,-.9,13.42,0xbea88d)
  s.post(30.18,9.61,4.21,19.92,9.44,10.89,0x323e54,0x979a9e,0,true)
  for(const x of [28.12,32.28]){
    s.panel([x,0],[x,19.67],10.88,11.29,0x677983)
    s.rail([x,0],[x,19.67],10.86,1.23,metal,2.4)
  }
  k.flush('Ling · high south block and bridge over courtyard')
}

function inside(k){
  const s=site(k,grid,82.1)
  // A real cut in the terrain creates a continuous view beneath both decks.
  s.post(.33,9.71,61.3,19.59,-5.31,-4.339,0xa5a49f)
  s.patch(.16,9.71,30.21,19.52,'ash',-4.314)
  s.patch(.11,9.71,29.87,11.06,'granite',-4.297)
  s.patch(.15,9.71,29.2,10.71,'lawn',-4.269)
  for(const j of signs){
    const z=j<0?.024:19.403
    const e=edge(s,j<0?[-21.1,z]:[22.14,z],j<0?[22.14,z]:[-21.1,z])
    e.panel(0,e.w,-4.37,.37,'greyBrick',.105,0xf1ebe3)
    e.panel(0,e.w,.37,1.68,'porcelain',.119)
    // The return stairs occupy the ends of this wall. Recess the doors
    // between supports, with pale mullions and lights in the soffit (VR 184).
    const x0=j<0?21.1:22.14
    e.panel(x0-14.68,x0+14.68,-4.35,-.397,'paleBrick',.142,0xbfb9bd)
    e.bar(x0-14.68,x0+14.68,-4.34,-4.075,metal,.133,.041)
    for(const [r,width] of [[-11.22,1.91],[-.72,2.34],[10.25,2.27]]){
      const x=x0+r,a=x-width/2,b=x+width/2
      e.door(x,width,2.741,-4.32,2,.243,false)
      for(const u of [a,x,b])e.bar(u-.039,u+.039,-4.33,-.627,milk,.067,.266)
      e.pane(a,b,-1.554,-.658,0x99aab6,.237,2)
      for(const y of [-1.62,-.705])e.panel(a,b,y,y+.082,milk,.287)
      e.sign(b+.24,b+.83,-2.82,-2.513,'道扬书院','',{bg:'#f0efdb',fg:'#635755'},.211)
    }
    for(const x of [x0-6.08,x0+4.49]){
      e.curtain(-3.821,-.676,1,1.32,{left:x-2.859,right:x+2.857,trim:white,band:.106,fins:.076,d:.185})
      e.panel(x-2.861,x+2.858,-1.539,-1.46,white,.288)
    }
    for(let i=0;i<11;i++)for(const t of [-1,1])
      e.l.post(x0-13.58+2.671*i+t*.117,1.516,.092,.898,-.532,-.475,0xf9f8dd,metal,0,true)
    e.l.patch(x0,3.502,29.31,.14,'louver',-4.276,0x6c7173)
    e.bar(0,e.w,-.478,-.138,0xe5e3de,2.64,0,0xcccbc8,true)
    e.bar(0,e.w,-.494,1.37,0xd3d3d2,.188,2.541,0xc3c6c7)
    e.panel(0,e.w,-.482,1.37,'porcelain',2.76,0xf0f5fa)
    e.panel(0,e.w,1.34,1.51,j<0?bordeaux:metal,2.764)
    for(let i=0;i<8;i++){
      const x=x0-18.53+5.31*i
      e.bar(x-.26,x+.306,-4.53,-.36,silver,.534,1.99)
      e.bar(x+.73,x+.86,-.594,-.473,0xfdf0df,1.63,.334,milk,true)
    }
    e.l.rail([0,2.68],[e.w,2.68],1.365,.43,metal,2.16)
    s.post(j*11.85,9.72+j*5.83,.186,.171,-4.36,-1.04,0x616363)
    s.post(j*11.85,9.72+j*5.83,.239,.236,-1.31,-.53,milk)
  }
  // Each broad timber seat corresponds to three narrow stair treads.
  for(const j of signs){
    const begin=j<0?14.69:14.94,run=j<0?8.76:9.36
    const end=begin+run,steps=27
    for(let i=0;i<steps;i++){
      const x=j*(begin+run*(i+.5)/steps),t=-4.31+(i+1)*4.481/steps
      s.post(x,9.714,run/steps+.018,19.5,-4.46,t,0x969897,0xbcbdbb)
      for(const v of [5.31,14.01])s.post(x,v,run/steps+.018,.81,t,t+.027,metal,0x616970)
    }
    for(let i=0;i<9;i++){
      const x=j*(begin+run*(i+.5)/9),h=-4.28+(i+1)*4.48/9
      s.post(x,9.69,run/9+.019,5.27,h-.57,h,shale,shale)
      s.post(x,9.69,run/9-.094,5.19,h-.32,h+.035,0x8b4e34,0xb57850)
      for(const z of [4.12,15.17]){
        s.post(x,z,run/9+.006,1.92,h-.58,h+.122,shale,0x55704a)
        s.patch(x,z,run/9,1.88,'hedge',h+.145)
      }
    }
    s.post(j*(end+2.85),9.72,5.97,19.58,-5.22,.16,0xaeaba5,0xd3cfc0)
    for(const v of [1.64,17.81]){
      const up=site(k,grid,(x,z)=>82.1-4.31+(Math.abs(x)-begin)/run*4.481)
      up.rail([j*begin,v],[j*end,v],.116,1.07,silver)
    }
  }
  // Tie the outside of the stair to the uphill retaining wall. The crest is
  // accessible by the short stepped path from the back of the college.
  s.post(-31.29,12.48,8.32,14.46,-8.27,.137,0x918d88,0xc2bfb9)
  s.post(-29.87,21.76,16.88,6.9,-9.36,.15,0x928f87,0xadaaa6)
  s.post(-30.53,4.04,12.31,3.31,-8.54,.157,0xb7b4ac,0xbebcad)
  s.post(-34.93,9.61,2.24,19.65,-7.85,.165,0xaca6a0,concrete)
  s.patch(-29.42,11.33,11.95,13.91,'granite',.182)
  s.rail([-35.85,.19],[-35.85,15.08],.183)
  s.rail([-28.41,24.95],[-21.43,24.95],.184,.98)
  for(let j=0;j<10;j++){
    s.post(-36.08-.35*j,18.5,.358,6.62,-8.65,.163-.138*j,0xaaa59e,0xcac6be)
  }
  for(const j of signs)for(let i=0;i<9;i++){
    const x=j*(15.33+i*.987)
    const y=-3.73+.498*i
    s.post(x,9.71,.819,5.01,y-.111,y+.028,0x8f5944,0xae7754)
  }
  s.post(-1,-6.4,49,12.9,-7.32,-4.12,0x959089)
  s.post(4.8,27.42,52.41,15.94,-9.9,-4.53,0xb7b6b0)
  k.flush('Ling · sunken lawn, nine seating tiers, side stairs and low gallery')
}

export function shuttleCourt(s,x,z,w=6.1,d=13.42,c=0x347ab2,a=0,y=.15){
  const u=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+y)
  u.patch(0,0,w+2.6,d+2.8,c,0)
  u.patch(0,0,w+.13,d+.13,0x339e91,.024)
  for(const j of signs){
    for(const i of [w/2,w*.411])u.patch(j*i,0,.073,d+.056,milk,.058)
    for(const i of [d/2,d*.433,1.986])u.patch(0,j*i,w+.06,.068,milk,.059)
    u.patch(0,j*(d/4+.99),.051,d/2-1.98,milk,.061)
    u.post(j*w*.507,0,.071,.071,.03,1.55,metal)
  }
  u.post(0,0,w+.16,.084,1.44,1.53,milk)
  for(let j=0;j<=26;j++)u.post((j/26-.5)*w,0,.026,.026,.81,1.45,0x45443f)
  for(let j=0;j<5;j++)u.panel([-w/2,0],[w/2,0],.806+j*.133,.833+j*.133,frame)
}
function plaza(k){
  const g=site(k,museFrame),s=site(k,museFrame,82.1)
  const exterior=site(k,grid,82.1)
  // A light granite forecourt, inset strips and an angled dark basin at the gate.
  const P=[[-47,65.01],[48.12,64.79],[56.56,73],[65.08,94.84],[63.94,113.5],[43.91,128.33],[22,132.12],[21.71,110.3],[32.67,82.11],[-46.2,87.12]]
  // Keep the public way at datum only outside the cut.
  s.fill(P,'paving',.108)
  s.patch(-11,69.3,31.17,9.31,'granite',.129)
  for(let i=0;i<9;i++)s.patch(-31.6+i*3.92,69.94,.49,10.53,'ash',.138)
  shuttleCourt(s,-17.42,71.73,5.93,12.91,0x29519b,-.886,.173)
  for(let i=0;i<6;i++){
    const x=i*4.32
    s.patch(26.45+x,120.6,3.83,12.22,'granite',.145)
    for(let j=0;j<3;j++)s.patch(26.45+x,116.7+j*3.97,3.37,3.21,'terrazzo',.166)
  }
  const Q=[[39.4,2.8],[48.83,4.87],[49.01,13.89],[39.35,12.54]]
  exterior.base(Q,-4.48,.264,0x8e9290,0xb4b4aa)
  exterior.fill([[39.68,3.21],[48.5,5.04],[48.72,13.55],[39.69,12.22]],'reflection',.297,0x898984)
  for(const a of [42.2,46.4])for(const b of [6.44,10.27]){
    exterior.base(arc(a,b,.339,.339),.28,.322,silver)
    exterior.post(a,b,.041,.039,.306,.984,0xa6d2d5)
  }
  for(const [u,v,w,d] of [[35.22,75.45,6.8,6.5],[45.06,98.92,3.684,4.08],[52.94,77.03,4.76,6.3],
     [59.17,94.63,3.32,10.04],[49.45,116.36,2.41,4.93]]){
    s.planter(u,v,w,d,.23)
  }
  for(const [x,z,r] of [[37.11,75.23,2.14],[47,72.77,3.23],[53.41,73.891,2.637],[54.84,110.49,3.71],
    [52.93,116.62,3.5],[44.09,130.83,3.8],[29.47,134.43,2.61],[18.52,140.16,3.56],[-52.2,85.71,4.31]]){
    g.tree(x,z,r,.58)
  }
  // The separate low room under the corner of the overhanging block.
  const room=volume(exterior,40.6,21.42,14.83,13.11,-4.16,4.62,'redBrick','granite')
  room[2].curtain(.32,4.44,1,2.27,{left:.54,right:12.37})
  room[2].door(5.66,4.53,2.68,.18,4,.187)
  room[2].sign(7.9,12.83,2.77,4.33,'道揚書院','LING COLLEGE',{bg:'#694842',serif:true},.35)
  room[3].curtain(.26,4.24,1,1.588,{left:1.34,right:10.43,trim:metal})
  roofPlant(exterior,39.6,23.03,6.4,2.3,4.69,2)
  for(let i=0;i<4;i++){
    const m=edge(exterior,[48.88,13.78-i*2.23],[48.88,11.61-i*2.23])
    const colour=[0xe26547,0x2577aa,0xeab748,0x4b897b][i]
    raised(m,'LING'[i],i===1?.748:.17,i===1?1.264:1.931,.446,2.279,.132,.233,colour,colour,900)
    m.bar(.07,1.99,.14,.45,concrete,.49,.019)
  }
  for(const v of [98.25,101.07,109.23])s.bench(48.62,v,pi/2)
  // An apron of parking bays across from the entrance, below Muse A.
  for(let j=0;j<=15;j++)g.patch(-9.84+j*3.1,51.84,.11,5.71,0xf2e5cd,.168)
  // The independent garden bounded by the branches of the uphill lane.
  const t=site(k,[ -431,-121,-.31])
  t.patch(0,0,24,18,'honey',.11)
  for(const i of signs){
    for(let j=-1;j<2;j++){
      const x=i*7.13,z=4.57*j
      t.planter(x,z,2.95,3.23,.26)
      t.tree(x,z,2.21,.315+.1*j,3)
    }
    t.bench(i*3.57,0,pi/2)
  }
  k.flush('Ling · badminton, arrival basin and shuttle plaza')
}

export function ling(k){
  k.art.area('Ling')
  volumes(k)
  inside(k)
  plaza(k)
}
