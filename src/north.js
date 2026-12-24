// The upper terrace shared by Minerva and Duan Family colleges. Estimate
// the three datums separately from the south and east entrances. Sections
// below grade are illustrative. The thresholds are deliberately left open.
import {site,pi,signs,smooth,arc,rectCorners,between} from './site.js'
import {shell,edge,volume,parapet,roofPlant,frame,milk,metal,concrete} from './envelope.js'
import {stair} from './teaching.js'
import {arrayRoof} from './residential.js'
import {pebble} from './residences.js'
import {origin,crossing,asphalt} from './streetscape.js'
import {terraceTables} from './duan-terrace.js'
import {duanCorner,duanWalls} from './duan-walls.js'
import {duanA} from './duan-a.js'
import {duanB,kitchenWell} from './duan-b.js'
import {duanC} from './duan-c.js'
import {minervaNorth} from './minerva-north.js'
import {northShops} from './north-shops.js'
import {plazaDeck,courtPlanting} from './north-plaza.js'
import {minervaSlope} from './north-slope.js'
import {forecourt,kerb} from './north-ramp.js'
import {northBank} from './north-bank.js'
import {northLift,northOpening} from './north-lift.js'
import {pierced} from './slab.js'
import {orders} from './dining.js'
import {windHall} from './wind-hall.js'
import {minervaA} from './minerva-a.js'
import {minervaB} from './minerva-b.js'
import {cornerBalcony,couplets,minervaEnd,roofLetters,frontWindows,northCorner,northLogoEntrance,frontGallery,foreStair} from './north-front.js'
import {minervaObjects,duanGarden} from './north-gardens.js'
export const northGrid=[-590,-364,-.456]
const white=0xf7f7f5,ink=0x333338,navy=0x27313e,grey=0xb9babb
const orange=0xe77a49,azure=0x355dc2,roof=0xb4b5b0
const high=96.37,low=91.76
// Office-height black tiled galleries with accessible bays between the
// supporting walls. The high glass line is recessed several metres.
function foyer(s,x,z,w,d,H,gap=null,label){
  const left=x-w/2,right=x+w/2
  const openCorner=label==='north'
  const minervaNorth=label==='north-west'||label==='north-east'
  const P=minervaNorth||label==='spine'||label==='south'?[]:label==='gate wing'?[[-4.371,right]]:gap?[[left,gap[0]],[label==='court'?-1.839:gap[1],openCorner?right-9.626:right]]
    :[[left,right]]
  const n=Math.max(2,Math.floor(w/7.3))
  const piers=Array.from({length:n+1},(_,j)=>x+(j/n-.5)*(w-1.42))
    .filter(u=>!gap||u<gap[0]-.47||u>gap[1]+.47)
  function bay(a,b,side){
    // Center door leaves in clear spans. A nominally symmetrical door
    // can otherwise meet the centre of a column, or the adjacent wing.
    // Two corners abut transverse halls. Keep the pocket entry next to
    // the passage and leave the shared wall free of door leaves.
    if(side===1&&label==='north'&&b<0)return
    const bounds=[a,...piers.filter(u=>u>a&&u<b),b]
    const options=[]
    for(let i=1;i<bounds.length;i++){
      const lo=bounds[i-1],hi=bounds[i]
      if(hi-lo<5.89)continue
      const u=(lo+hi)*.5
      const score=Math.abs(u-(a+b)/2)+u*(label==='gate wing'?-.0003:.0003)
      options.push([score,[side===1?u-a:b-u,4.16]])
    }
    return options.sort(([r],[t])=>r-t)[0]?.[1]
  }
  for(const [a,b] of P){
    if(b-a<2.1||label==='west'&&a===left||openCorner&&a>left)continue
    const E=volume(s,(a+b)/2,z,b-a,d-4.46,-.43,H-.516,'basalt')
    for(const j of [1,3]){
      const e=E[j]
      if(label==='south'&&j===3||label==='west'&&j===3||label==='north'&&j===3&&a< -20)continue
      const span=e.w>13&&label!=='south'&&bay(a,b,j)
      const openings=span?[e.doorCut(...span,3.07,.146)]:[]
      e.curtain(.21,H-.77,1,1.937,{trim:0x49525a,band:.29,fins:.103,light:0,openings})
      if(span)e.door(...span,3.07,.146,4,.291)
    }
    for(const j of [0,2]){
      const e=E[j]
      if(gap&&!openCorner)e.panel(0,e.w,.24,H-.73,j===0?0xb6ac99:'basalt',.104)
      if(openCorner&&j===2&&a>left)e.curtain(.232,H-.99,1,1.49,{light:0,trim:frame,d:.109,band:.14})
      if(j===0)e.panel(.88,e.w-1.49,.854,H-1.1,'louver',.135,0x787b81)
    }
  }
  if(openCorner){
    // The eastern end is a roofed seating area, open to the stair and
    // the upper court. The dark return occupies only the last north bay.
    volume(s,right-2.851,z-d*.5+2.513,5.676,5.01,-.24,H-.861,'basalt')
    s.post(right-4.859,z,9.736,d-.12,H-.981,H-.899,0xe9e8e4,0xecebe7,0,true)
    s.patch(right-5.042,z+1.312,9.97,d-2.683,'granite',.142,0xbdbaba)
    for(const u of [right-1.823,right-5.274,right-8.176]){
      for(const v of [z-.667,z+2.488,z+5.66]){
        s.post(u,v,.226,.25,H-1.053,H-.964,0xe4e1cf)
        s.diffuser(u,v,H-1.064,.154,.158,3.68,3.53,.416)
      }
    }
    terraceTables(s,right,z)
  }
  for(const i of signs){
    for(const [j,u] of piers.entries()){
      if(minervaNorth&&(label==='north-east'||i===-1||u>-2.941))continue
      if(label==='south'||label==='gate wing'&&u<-4.84)continue
      if(label==='spine'&&(u>16||u>-22.912&&u<-18.387))continue
      if(label==='spine'&&i===-1&&Math.abs(u+12.56)<5.36||label==='south'&&i===-1)continue
      if(label==='west'&&i===-1&&u<6.65)continue
      if(openCorner&&i===-1&&u>-6.5&&u<19.66)continue
      const p=z+i*(d*.5-.71)
      const offset=openCorner&&i===1&&Math.abs(u)<.031?1.789:0
      const e=volume(s,u+offset,p,1.16,1.17,-.33,H-.648,'basalt')
      if(j===0&&i===-1)e[3].panel(0,1.16,.41,H-1.27,0x514644,.065)
    }
  }
  if(label==='court'){
    pierced(s,x,z,w+.082,d+.16,H-.936,H+.037,ink,ink,[kitchenWell])
    const corners=rectCorners(x,z,w+.082,d+.16)
    for(const [j,a] of corners.entries())edge(s,a,corners[(j+1)%4]).panel(0,j%2?w+.082:d+.16,H-.936,H+.037,'basalt',.019)
  }else volume(s,x,z,w+.082,d+.16,H-.936,H+.037,'basalt',ink,0xffffff,true)
  // Pale soffit and small entrance downlights.
  for(const i of signs){
    s.post(x,z+i*(d/2-1.21),w-.06,2.39,H-1.01,H-.936,0xdad9d2,0xbfc1bf,0,true)
    for(let j=0;j<n;j++)s.post(x+((j+.5)/n-.5)*w,z+i*(d/2-1.29),.347,.279,H-1.062,H-.986,0xfbf1d4,white,0,true)
  }
}
// Repeated white window modules. Projecting sills are orange at Minerva
// and cobalt blue at Duan. Air conditioning grilles stand off the plaster,
// half a window bay apart in adjacent rows.
function ribbon(e,h0,h1,n,hue,open=false,balcony=false,occupied=null,valley=false){
  const w=e.w,bays=Math.max(1,Math.round(w/3.68)),b=w/bays,H=(h1-h0)/n
  for(let j=0;j<n;j++)for(let i=0;i<bays;i++){
    const x=b*(i+.5),y=h0+j*H,r=b*.303,l=x-r,R=x+r,t=y+H*.826,B=y+H*.266
    if(!j&&occupied&&i>=occupied[0]&&i<=occupied[1])continue
    if(valley&&j===n-1&&[1,2].includes(i)){
      if(i===1)cornerBalcony(e,b,y,H)
      continue
    }
    if(balcony&&x>13.617&&x<17.793)continue
    const tint=[0x919eaf,0xa5afc3,0x848fa6,0x869aae,0xbfc4d5,0x9dabbc][(i*7+j*5+Math.floor(i/2))%6]
    const skip=i===0&&open&&j%5===2
    const {q,k}=e.l
    const d=skip?.123:.464,a=.092
    e.panel(l-.092,R+.096,B-.124,t+.137,navy,.063)
    e.pane(l,R,B,t,tint,a,2)
    e.panel(x-.041,x+.043,B,t,navy,.118)
    e.panel(l,R,B+.375,B+.493,navy,.117)
    // Bright lintel, painted reveals and projecting sill. A white
    // picture frame surrounds them when viewed from the street.
    e.panel(l-.047,R+.047,t+.094,t+.368,hue,.158)
    e.panel(l-.012,R+.043,B-.315,B+.017,hue,.173)
    if(!skip){
      for(const u of [l,R]){
        k.quad(q(u,a,B),q(u,d,B),q(u,d,t),q(u,a,t),hue)
        e.panel(u-.06,u+.06,B-.362,t+.361,white,d+.034)
      }
      for(const [v,c] of [[B,hue],[t,hue]]){
        k.quad(q(l-.068,a,v),q(l-.068,d,v),q(R+.071,d,v),q(R+.071,a,v),v===B?0xdcdadb:hue)
        e.panel(l-.07,R+.07,v-.082,v+.087,v===B?white:hue,d+.046)
        if(v===B)e.panel(l-.071,R+.07,v-.324,v-.083,c,d-.043)
        else e.panel(l-.064,R+.069,v+.066,v+.322,c,d-.056)
      }
      k.quad(q(R+.069,a,B-.315),q(R+.069,d,B-.315),q(R+.069,d,t+.077),q(R+.069,a,t+.077),hue)
      k.quad(q(l-.069,a,B-.315),q(l-.069,d,B-.315),q(l-.069,d,t+.077),q(l-.069,a,t+.077),hue)
      if((i*5+3*j+Math.floor(i/3))%7<2){
        e.panel(x+.032,R-.05,B+.492,t-.099,0x1e2530,.117)
        k.quad(q(x+.047,.142,B+.489),q(R-.21,.677,B+.489),q(R-.21,.677,t-.037),q(x+.047,.142,t-.037),0x415269)
        e.panel(R-.25,R-.182,B+.492,t-.053,navy,.693)
      }
    }
    // Cages sit between storeys. The first residential row over the
    // dark pedestrian fascia has a continuous sill, never a low cage.
    const aboveLobby=h0<5.2&&j===0
    if(i>0&&!aboveLobby){
      const left=x-b*.5-.596,right=x-b*.5+.596
      const m=y-.198*H,h=y+.291*H
      e.l.k.art.skin('acPlant',[q(left,.73,m),q(right,.73,m),q(right,.73,h),q(left,.73,h)],1,1)
      for(const u of [left,right])k.quad(q(u,.069,m),q(u,.733,m),q(u,.733,h),q(u,.069,h),0xcaccce)
      k.quad(q(left,.069,m),q(left,.733,m),q(right,.733,m),q(right,.069,m),0xc6c9ca)
      k.quad(q(left,.069,h),q(left,.733,h),q(right,.733,h),q(right,.069,h),white)
      e.panel(left-.038,right+.038,m-.068,m+.056,0xe0e2e4,.746)
      e.panel(left-.021,left+.012,m-.024,h+.013,white,.749)
      e.panel(right-.016,right+.017,m-.026,h+.019,white,.749)
    }
  }
}
function finTop(s,P,w,d,hA,hB){
  // Independent sawtooth concrete roof and inclined open aluminium screen.
  const {k}=s
  for(const j of signs){
    const z=j*d*.5
    const xAt=t=>t*w-w/2
    const hAt=t=>hA+(hB-hA)*t
    for(let i=0;i<=Math.floor(w/.472);i++){
      const t=i/Math.floor(w/.472),x=xAt(t)
      const n=Math.min(P.length-1,Math.floor(P.length*t))
      const b=P[n]-.09,H=hAt(t)
      if(H>b)s.panel([x,z],[x+.148,z+j*.167],b,H,0xb0b3b8)
    }
    for(const c of [.04,.714,1.32,2.79]){
      const v=j*(d*.5-.078)
      k.quad(s.q(-w/2,v,hA-c),s.q(w/2,v,hB-c),s.q(w/2,v,hB-c+.119),s.q(-w/2,v,hA-c+.119),0xa4a8a8)
    }
  }
  for(const j of signs){
    const x=w*j/2,y=j<0?hA:hB,b=j<0?P[0]:P.at(-1)
    s.panel([x,-d/2],[x,d/2],b-.14,y,'screen',0xededeb)
    s.post(x,0,.122,d+.13,y-.08,y+.083,metal)
  }
}
function residence(k,s,a,b,d,rows,hue,options={}){
  const w=k.dist(a,b),theta=Math.atan2(b[1]-a[1],b[0]-a[0]),center=between(a,b,.5)
  const f=site(k,[...s.p(...center),s.angle+theta],s.y(...center))
  const {gap,overhang=0,ground=4.76,name='',step=3.22,main=true,screen=true,outside=false}=options
  const levels=Array.isArray(rows)?rows:[rows]
  const start=ground,span=w/levels.length
  // At the valley end the upper rooms run out over the glass gallery.
  // The ground-floor room frame stays at the service passage.
  foyer(f,overhang/2,0,w-overhang,d,start,gap,options.label)
  if(overhang)volume(f,-w/2+overhang*.5,0,overhang-.017,d-.201,start-.756,start+.051,'basalt',ink,0xffffff,true)
  const heights=levels.map(h=>start+h*step+.227)
  const low=Math.min(...heights)
  const occupied=options.label==='court'
  const first=volume(f,0,0,w,d,occupied?start+step:start-.037,low,white,'roof')
  // Two dormitory bays open into B211. The street elevation has a
  // real opening, leaving the double windows free on both sides.
  if(occupied){
    for(const i of [0,1,2])first[i].panel(0,first[i].w,start-.037,start+step,white,0)
    for(const [a,b] of [[0,5*w/13],[7*w/13,w]])first[3].panel(a,b,start-.037,start+step,white,0)
  }
  for(const i of [1,3]){
    const e=first[i]
    if(i===1&&options.label==='south'){
      frontWindows(e,start,start+step)
      ribbon(e,start+step+.132,low-.231,4,hue,false,false,null,true)
    }else if(i===3&&options.label==='south'){
      const split=23.876
      ribbon(edge(e.l,[split,0],[e.w,0]),start+.13,low-.231,5,hue)
      e.panel(.012,split,start,low,white,.077)
      for(let j=0;j<5;j++)for(const x of [19.425,22.493]){
        const y=start+j*step
        e.reveal(x,x+1.245,y+.911,y+2.449,.119,0xbac4d1,ink,1,.138)
      }
    }else if(i===3&&occupied){
      ribbon(e,start+.13,low-.231,Math.min(...levels),hue,false,false,[5,6])
    }else if(i===1&&options.label==='north-west'){
      ribbon(edge(e.l,[.017,0],[e.w-10.06,0]),start+.13,low-.231,levels[0],hue)
    }else ribbon(e,start+.13,low-.231,Math.min(...levels),hue,!main,i===1&&options.label==='north')
  }
  for(let j=0;j<levels.length;j++){
    if(heights[j]<=low)continue
    const x=(j+.5)*span-w*.5
    const upper=volume(f,x,0,span,d,low,heights[j],white,'roof')
    for(const n of [1,3])ribbon(upper[n],low,heights[j],levels[j]-Math.min(...levels),hue)
  }
  for(const j of [0,2]){
    const e=first[j],n=j===0?0:levels.length-1,H=heights[n]
    e.panel(.014,d-.014,start,H,'porcelain',.038,0xfdfefe)
    if(options.label==='south'&&j===0)minervaEnd(e,start,H)
    else if(j===2&&options.label==='west'){
      for(let i=0;i<7;i++){
        const h=start+i*step
        e.reveal(3.31,5.764,h+.692,h+2.544,.134,white,navy,2,.091)
        e.reveal(7.352,8.719,h+.737,h+2.472,.124,white,navy,1,.091)
      }
    }else if(j===2&&options.label==='gate wing'){
      // The end visible from the stone gate is a plaster wall pierced by
      // small square vents and a stack of paired stair windows (VR 189).
      for(let floor=0;floor<levels[n];floor++){
        const y=start+floor*step
        e.reveal(8.61,11.233,y+.771,y+2.382,.116,white,navy,2,.078)
        e.reveal(13.748,14.457,y+1.14,y+2.012,.117,white,navy,1,.078)
      }
    }else if(options.label==='north'&&j===0){
      // The painted return is inside the splayed west block.
    }else if(options.label==='west'&&j===0){
      // The first level is faced with dark basalt at the gate.
      for(let r=1;r<levels[0];r++){
        const y=start+r*step
        e.reveal(8.998,10.193,y+.743,y+2.241,.122,0x707989,navy,1,.134)
        e.reveal(12.643,13.281,y+.984,y+1.959,.137,0x8c8e8f,navy,1,.142)
      }
    }else if(main){
      e.windows(start,H,levels[n],{bay:3.17,margin:3.94,width:.316,height:.38,dep:.147,relief:false})
    }else{
      e.curtain(start,H,levels[n],3.92,{left:6.23,right:d-3.72,trim:metal,light:2,band:.66})
      e.panel(2.38,5.54,start,H,0xe2e2da,.115)
    }
    if(name&&(options.end??0)===j){
      e.sign(options.label==='west'?11.11:1.51,options.label==='west'?13.55:3.54,Math.max(ground+3.21,H-16.33),H-1.94,name,'',{fg:'#303139',vertical:true,serif:true},.16)
      if(outside)e.sign(d-3.51,d-1.26,start+2,H-2.1,outside,'',{bg:hue===orange?'#86405d':'#b69943',vertical:true,serif:true},.161)
    }
  }
  const highA=heights[0],highB=heights.at(-1)
  for(let i=0;i<heights.length;i++){
    const x=-w/2+span*(i+.5),h=heights[i]
    parapet(f,rectCorners(x,0,span,d),h,0xd4d4ce,.159,.42)
    if(span>8.76)roofPlant(f,x,1,Math.min(6.52,span*.69),3.66,h+.29,3)
    if(span>23)arrayRoof(f,x,-d*.31,span-3.03,4.37,h+.1,0,0xdbe3e4,false)
  }
  if(screen)finTop(f,heights,w,d,highA+3.13,highB+3.13)
  k.flush((hue===orange?'Minerva':'Duan Family')+' · stepped residence '+(options.label||''))
  const hall=overhang?site(k,[...f.p(overhang*.5,0),f.angle],s.y(0,0)):f
  return {s:hall,w:w-overhang,d,heights,first}
}

function towers(k,s,items,roads){
  // Blocks are measured to the centrelines of the taller bars. Adjacent
  // bars have unequal heights at the hinge. Keep the lower public passage.
  const Y=residence(k,s,[-115.01,9.74],[-66.24,31.21],16.39,7,azure,
    {name:'永平書院',end:2,label:'west',gap:[-18.162,6.674]})
  roofLetters(Y.first[1],Y.heights[0],Y.heights[0]+3.063,true)
  const D=residence(k,s,[-73.36,23.17],[-49.81,-18.12],15.97,[7,8,9,10,11],azure,
    {name:'永平書院',end:0,label:'court',gap:[-17,-10]})
  const C=residence(k,s,[-60.54,-24.81],[-1.94,-24.68],16.14,[11,12,11,10,9],azure,
    {main:true,label:'north',gap:[-10.44,-6.368]})
  duanCorner(k,s,ribbon)
  duanWalls(k,Y,D,C)
  duanA(Y,items,roads)
  duanB(D)
  duanC(C)
  // Connect the individual tests at pedestrian height, including the
  // outside of the yellow rooms and the passage between the two bars.
  const A=Y.s,B=D.s,E=C.s
  k.passage('Duan · west visitor glazing to court portal',
    A.q(-16.627,-12.324,.124),A.q(-1.684,-12.677,.124),B.q(-13.53,-10.904,.124),
    B.q(-13.53,-6.386,.124),B.q(-13.53,10.552,.124),B.q(-4.879,11.321,.142))
  k.passage('Duan · court portal to stair via east entrance',B.q(-4.879,11.321,.142),
    B.q(1.42,10.707,.129),B.q(22.622,10.617,.123),E.q(-6.375,10.593,.124),
    E.q(17.176,10.152,.124),E.q(30.987,10.586,.124),s.q(10.112,-14.568,.136))
  const courtSide=D.first[1]
  courtSide.bar(.833,courtSide.w-.911,3.835,4.831,0x4e4c4a,.784,.076,white,true)
  courtSide.sign(7.322,27.731,3.926,4.734,'Empower Your Journey','',
    {fg:'#ffe4ca',font:'700'},.884)
  courtSide.sign(27.979,37.56,4.019,4.659,'Duan Family College','',{fg:'#ffdfba'},.891)

  const overhang=9.734
  const start=k.point(27.913,32.901,-overhang,0,-.02427716)
  const wall=residence(k,s,start,[70.249,31.873],19.548,5,orange,
    {label:'south',step:3.513,overhang,gap:[-11.319,-5.814]})
  roofLetters(wall.first[1],wall.heights[0],wall.heights[0]+3.067)
  frontGallery(k,s)
  const elevation=edge(s,[28.07,44.412],[67.139,44.412])
  // The two large rows read from the street are the actual A study
  // rooms and the first floor of the projecting block. The plinth only
  // has high-set service vents beside the planting.
  elevation.panel(.013,elevation.w-.01,-11.757,.026,'basalt',.114,0xb2adab)
  for(let i=0;i<6;i++){
    const x=1.038+i*6.443
    elevation.panel(x,x+3.416,-2.631,-1.149,'louver',.176,0x58616a)
    elevation.bar(x-.18,x+3.581,-1.149,-1.07,0xa3a4a1,.289,.042)
  }
  const SE=residence(k,s,[65.01,30.03],[92.5,42.61],18.45,[5,5,4],orange,
    {main:false,label:'gate wing',name:'厚含書院',end:2})
  const outer=edge(s,[67.11,44.48],[88.658,51.857])
  outer.panel(.05,outer.w-.052,-12.27,.08,'basalt',.117)
  outer.curtain(-9.51,-1.05,2,2.53,{d:.193,fins:.43,step:3,trim:0x606363,band:.451})
  const base=volume(SE.s,0,0,SE.w-.05,SE.d,-12.93,-.13,'basalt')
  const face=base[2]
  face.panel(.021,face.w-.025,-10.22,4.32,'basalt',.712,0xa7a7a7)
  face.panel(1.517,7.223,.18,3.884,'louver',.755,0x5b5c5e)
  face.pane(8.97,11.02,.247,3.467,0x7b8284,.764,2)
  face.panel(13.36,14.605,1.16,2.817,'louver',.752,0x666766)
  face.bar(.114,face.w-.114,4.267,4.493,ink,.862,-.04,metal,true)
  base[1].curtain(-6.11,-.29,1,2.69,{left:.52,right:SE.w-1.46,step:3,fins:.29,trim:0x414348,light:0})
  const spine=residence(k,s,[60.48,24.05],[62.76,-33.87],18.18,[6,8,9,11,12],orange,{main:true,label:'spine'})
  const angleWing=residence(k,s,[35.81,-43.41],[62.27,-31.66],19.71,12,orange,
    {main:true,label:'north-west',gap:[-7.4,-.16]})
  const eastWing=residence(k,s,[69.18,-31.63],[100.71,-31.83],17.39,[11,10,9,8],orange,
    {main:false,label:'north-east',name:'厚含書院',end:2})
  northCorner(k,s,angleWing,spine)
  northLogoEntrance(k,spine,wall)
  minervaA(wall,spine,s)
  minervaB(spine,eastWing,couplets)
  return minervaNorth(angleWing,eastWing)
}

function concourse(k,s,g,wells){
  k.art.area('North court')
  // An open ring of galleries with three distinct circulation levels.
  const l=site(k,northGrid,low)
  plazaDeck(k,s,l,wells)
  k.art.area('Duan · Wind',1)
  const counters=windHall(l)
  k.art.area('North court')
  northShops(l)
  courtPlanting(s,l)
  k.passage('Duan · B1 court to the canteen',l.q(-28.062,18.657,.108),
    l.q(-30.441,20.741,.112),l.q(-34.812,20.744,.111))
  k.passage('Duan · canteen to supermarket apron',
    l.q(-33.064,20.749,.11),l.q(-20.14,20.893,.109),l.q(-2.16,14.41,.098),
    l.q(16.554,11.101,.107),l.q(17.243,6.228,.087),l.q(26.106,2.127,.09),
    l.q(28.273,.183,.092),l.q(28.716,-6.702,.141),l.q(24.511,-7.558,.152))
  // Galleries on each side of the opening continue along the terrace.
  for(const [a,b,v,h,d] of [[-68.34,6.15,38.79,.061,9.38]]){
    const w=b-a,u=(a+b)/2
    pierced(s,u,v,w,d,h-.724,h,0x292c32,0xc9c4bc,[northOpening])
    const [left,right,,limit]=northOpening
    for(const [from,to,z1] of [[a,left,v-d/2],[right,b,v-d/2],[left,right,limit]])
      s.patch((from+to)/2,(z1+v+d/2)/2,to-from,v+d/2-z1,'granite',.141)
    for(const i of signs){
      const z=v+i*(d/2-.205)
      const left=i<0?-35.684:a
      s.rail([left+.29,z],[b-.3,z],.14,1.243,metal,2.11)
      s.panel([left,z],[b,z],.13,.84,'basalt')
    }
    for(let j=0;j<=Math.floor(w/8.3);j++){
      const x=a+.38+j*8.3
      if(x>-54&&x< -4||x<a+.1)continue
      s.post(x,v,1.047,d*.72,-14.1,-.56,0x797870)
    }
  }
  // A white wall with small, square windows is visible above both
  // entrances. It stands a full pavement width back from the darker wall.
  for(const [a,b] of [[-69.26,-47.168],[-34.794,-23.867],[-4.063,5.179]]){
    const w=b-a,u=(a+b)/2
    s.post(u,38.817,w,9.149,-13.97,-.714,0x9c9698)
    const below=edge(l,[b,34.105],[a,34.105])
    below.panel(.013,w-.011,.13,3.611,'basalt',.071)
    if(a> -45&&w>10)below.curtain(.165,3.117,1,1.44,{d:.147,trim:frame,light:0})
  }
  const facade=edge(l,[-69.16,43.855],[5.311,43.855])
  facade.bar(.01,facade.w,-.351,3.968,0xe9e7e3,.101,-.135)
  facade.panel(.01,facade.w,.071,3.913,'porcelain',.151,0xf8f7f3)
  facade.panel(.019,facade.w,.042,.365,'louver',.169,0x929398)
  for(let i=0;i<13;i++){
    const x=2.218+5.674*i
    facade.reveal(x,x+2.306,1.308,3.564,.217,0x768898,0x393a43,2,.204)
    facade.bar(x-.123,x+2.425,1.246,1.346,0x6d6870,.427,.103)
    facade.panel(x-.123,x+2.425,1.132,1.244,0x9a9da0,.203)
  }
  facade.bar(.056,facade.w,3.884,4.178,0xe3e0d8,.37,-.175)
  for(let j=0;j<8;j++){
    const x=-67.678+j*11.348
    if(x>5)continue
    l.post(x,44.087,.07,.074,.147,3.845,metal)
  }
  facade.panel(.012,74.392,4.096,5.646,'porcelain',.186,0xfafafa)
  facade.bar(.011,74.404,5.632,5.759,0xdbdedb,.241,-.687)
  for(let x=.48;x<74.37;x+=2.473)facade.panel(x,x+.026,4.127,5.664,0xb9b9b5,.193)
  // The upper walk is roofed, but remains open to the valley.
  s.post(-31.36,39.31,73.28,9.42,4.73,5.27,0x66666a,0xc3beb2,0,true)
  s.patch(-31.36,39.31,73.12,9.32,'sand',5.304)
  for(let i=0;i<=8;i++){
    const x=-67.36+i*8.83
    s.post(x,35.23,.814,.84,.163,4.91,0x575553)
    s.post(x,43.14,.89,.99,.134,4.8,0x525459)
  }
  s.rail([-67.76,43.89],[5.19,43.89],5.31,.96)
  const approach=forecourt(k,g,northGrid)
  const {lift,entry,exit}=northLift(k,s,l,northGrid)
  const approachPath=[g.q(-32.717,96.957,.21),approach.q(-31.477,kerb(-31.477)-.833),
    approach.q(-22.61,89.624),approach.q(-13.931,86.588),approach.q(-13.926,76.325),
    approach.q(-14.924,65.669),approach.q(-14.768,56.062),...entry]
  k.passage('Minerva · roadside to B3 approach',...approachPath.slice(0,8))
  for(const {n,label,points} of counters)k.pickups.set(orders[n-1].shop,{lift,stages:[
    {code:'B3',points:approachPath,signs:[[3,'走花带右边，左边是车库'],[7,'沿弧形花池进入厚含 B3'],[10,'进 B3 电梯，按 E 上 B1']],
      back:[[3,'沿路边回到停车处'],[7,'沿花池和迎新横幅下坡'],[10,'从 B3 大门离开']]},
    {code:'B1',points:[...exit,...points],signs:[[2,'出电梯右转，走向玻璃门'],[4,'穿过玻璃门，左转沿树池走'],[6,'绕过树池右转，走进下沉广场'],
      [8,'从玻璃门进入餐厅'],[11,'沿过道去'+label],[13,'到'+label+'取餐']],
      back:[[3,'进入 B1 电梯厅'],[6,'绕过树池，走回电梯厅'],[9,'从玻璃门走向广场']]}
  ]})
  northBank(k,l,g,approach,northGrid)
  foreStair(k,s,l,approach,northGrid)
  minervaSlope(k,g,northGrid)
  g.patch(60.13,53.14,49.4,12.07,'banded',.19)
  for(let i=0;i<13;i++){
    const x=-57+i*11.36
    // West of the passage the same row sits on northBank's raised lawn.
    if(x<64)continue
    g.tree(x,64.3+i%2*1.69,2.46+i%3*.32,.11+.065*i,3)
  }
  duanGarden(k,s)
  minervaObjects(k,s,l)
  k.flush('Minerva and Duan · open portico, underpass, restaurant level and stair')
}
export function northernCampus(k,items,roads){
  const s=site(k,northGrid,high),g=site(k,northGrid)
  k.art.area('Northern residences')
  const wells=towers(k,s,items,roads)
  concourse(k,s,g,wells)
}
