// The upper terrace shared by Minerva and Duan Family colleges. Estimate
// the three datums separately from the south and east entrances. Sections
// below grade are illustrative. The thresholds are deliberately left open.
import {site,pi,signs,smooth,arc,rectCorners,between} from './site.js'
import {shell,edge,volume,parapet,roofPlant,frame,milk,metal,concrete} from './envelope.js'
import {stair} from './teaching.js'
import {arrayRoof} from './residential.js'
import {pebble} from './residences.js'
import {origin,crossing,asphalt} from './streetscape.js'
import {terraceTables,courtMusicWall} from './duan-terrace.js'
import {westInset,staffAxis} from './duan-axis.js'
import {duanCorner,duanWalls,duanBanner} from './duan-walls.js'
import {duanA} from './duan-a.js'
import {duanB,kitchenWell} from './duan-b.js'
import {duanC} from './duan-c.js'
import {minervaNorth} from './minerva-north.js'
import {northShops} from './north-shops.js'
import {plazaDeck,courtPlanting,courtFrame,arcadeGlass} from './north-plaza.js'
import {minervaSlope} from './north-slope.js'
import {gateTerrace} from './minerva-terrace.js'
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
const orange=0xe7702e,azure=0x2349ac,roof=0xb4b5b0
import {upperPlaza as high,lowerPlaza as low,storey} from './north-levels.js'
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
    if(side===1&&(label==='north'&&b<0||label==='gate wing'))return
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
      if(label==='gate wing'&&j===1||label==='south'&&j===3||label==='west'&&j===3||label==='north'&&a< -20)continue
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
    volume(s,right-2.851,z-d*.5+3.657,5.727,7.312,-.24,H-.861,'courtStone')
    s.post(right-4.859,z,9.736,d-.12,H-.981,H-.899,0xe9e8e4,0xecebe7,0,true)
    s.patch(right-5.042,z+1.312,9.97,d-2.683,'granite',.142,0xbdbaba)
    for(const u of [right-1.823,right-5.274,right-8.176]){
      for(const v of [z-.667,z+2.488,z+5.66]){
        s.post(u,v,.226,.25,H-1.053,H-.964,0xe4e1cf)
        s.diffuser(u,v,H-1.064,.154,.158,3.68,3.53,.416)
      }
    }
    s.patch(right-5.201,z+7.072,10.373,.196,'courtStone',.157)
    for(let j=0;j<6;j++)s.post(right-9.218+j*1.752,z+3.351,.053,8.721,H-1.011,H-.96,0xd0cccb)
    terraceTables(s,right,z)
  }
  for(const i of signs){
    for(const [j,u] of piers.entries()){
      if(minervaNorth&&(label==='north-east'||i===-1||u>-2.941))continue
      if(label==='south'||label==='gate wing'&&u<-4.84)continue
      if(label==='spine'&&(u>16||u>-22.912&&u<-18.387))continue
      if(label==='spine'&&i===-1&&u>=-22.912&&u<=11.098)continue
      if(label==='west'&&i===-1&&u<6.65)continue
      if(openCorner&&i===-1&&u>-6.5&&u<19.66)continue
      // The west pier abuts the diagonal glass vestibule of D.
      if(openCorner&&i===1&&u< -25)continue
      const endPier=openCorner&&j>=piers.length-2&&i>0
      const p=z+i*(d*.5-(endPier?.945:.71))
      const offset=openCorner&&i===1&&Math.abs(u)<.031?1.789:0
      const e=volume(s,u+offset,p,endPier?1.328:1.16,endPier?1.811:1.17,-.33,H-.648,endPier?'courtStone':'basalt')
      if(j===0&&i===-1)e[3].panel(0,1.16,.41,H-1.27,0x514644,.065)
    }
  }
  if(label==='gate wing'){
    const facade=edge(s,[x-4.483,z+d/2],[right,z+d/2])
    facade.panel(0,facade.w,0,H-.033,white,.048)
    ribbon(facade,.237,H-.09,1,orange)
  }
  // The isolated boxed-out slab in the public rooms of the west wing
  // used to hide part of the A105 and A103 suspended ceilings. Maintain
  // the first residential floor and the exterior band at their old levels.
  const westRooms=label==='west'?[[-w*.5+.052,-18.127,-8.235,5.98],[-15.099,-10.653,-8.239,-1.604]]:[]
  if(westRooms.length){
    pierced(s,x,z,w+.082,d+.16,H-.936,H-.456,ink,ink,westRooms)
    volume(s,x,z,w+.082,d+.16,H-.456,H+.037,'basalt',ink,0xffffff,true)
    for(const a of [[-w*.5-.041,-d*.5-.08],[w*.5+.041,d*.5+.08]]){
      const [u,v]=a
      edge(s,[u,v],[u,-v]).panel(0,d+.16,H-.936,H-.456,'basalt',.019)
      edge(s,[-u,v],[u,v]).panel(0,w+.082,H-.936,H-.456,'basalt',.019)
    }
  }else if(label==='court'){
    pierced(s,x,z,w+.082,d+.16,H-.936,H+.037,ink,ink,[kitchenWell])
    const corners=rectCorners(x,z,w+.082,d+.16)
    for(const [j,a] of corners.entries())edge(s,a,corners[(j+1)%4]).panel(0,j%2?w+.082:d+.16,H-.936,H+.037,'basalt',.019)
  }else volume(s,x,z,w+.082,d+.16,H-.936,H+.037,'basalt',ink,0xffffff,true)
  // Pale soffit and small entrance downlights.
  for(const i of signs){
    if(label==='gate wing'&&i>0)continue
    const v=z+i*(d/2-1.21)
    if(westRooms.length) pierced(s,x,v,w-.06,2.39,H-1.01,H-.936,0xdad9d2,0xbfc1bf,westRooms)
    else s.post(x,v,w-.06,2.39,H-1.01,H-.936,0xdad9d2,0xbfc1bf,0,true)
    for(let j=0;j<n;j++){
      const u=x+((j+.5)/n-.5)*w
      if(westRooms.some(([l,r,b,f])=>u>l-.173&&u<r+.173&&v>b&&v<f))continue
      s.post(u,z+i*(d/2-1.29),.347,.279,H-1.062,H-.986,0xfbf1d4,white,0,true)
    }
  }
}
// Repeated white window modules. Projecting sills are orange at Minerva
// and cobalt blue at Duan. Air conditioning grilles stand off the plaster,
// half a window bay apart in adjacent rows.
function ribbon(e,h0,h1,n,hue,open=false,balconyOffset=0,occupied=null,valley=false,columns=null){
  const w=e.w,bays=columns??Math.max(1,Math.round(w/3.68)),b=w/bays,H=(h1-h0)/n
  for(let j=0;j<n;j++)for(let i=0;i<bays;i++){
    const x=b*(i+.5),y=h0+j*H,r=b*.274,l=x-r,R=x+r,t=y+H*.851,B=y+H*.167
    if(!j&&occupied&&i>=occupied[0]&&i<=occupied[1])continue
    if(valley==='court'&&j===n-1&&[3,4].includes(i)){
      if(i===4)cornerBalcony(e,b,y,H,4,5)
      else e.reveal(x-.787,x+.805,y+.821,y+2.326,.112,white,navy,2,.116)
      continue
    }
    if(valley===true&&j===n-1&&[1,2].includes(i)){
      if(i===1)cornerBalcony(e,b,y,H)
      continue
    }
    if(balconyOffset&&x+balconyOffset>13.617&&x+balconyOffset<17.793)continue
    // Each sash sits behind a white frame, with a coloured reveal on
    // either side and a deep coloured soffit. The air conditioner spans
    // the sill line in the adjacent strip. VR 190 f, 191 r and 193 f.
    const tint=[0x6a7693,0x697996,0x8d92aa,0x626f8b,0x989eb1,0x8993a0][(i*7+j*5+Math.floor(i/2))%6]
    const shallow=i===0&&open&&j%5===2
    const {q,k}=e.l
    const d=shallow?.204:.626,a=.115,frame=0x202331,glass=.154
    const lo=B+.074,high=t-.068
    const opening=(i*5+3*j+Math.floor(i/3))%11
    const panes=opening<4&&!shallow
    const lip=lo+.256*(high-lo)
    const W=R-l-.214
    e.panel(l+.039,R-.039,B,t,frame,a)
    e.pane(l+.107,R-.107,lo,high,tint,glass,1,1)
    e.panel(l+.066,R-.066,lip-.041,lip+.037,frame,.175)
    e.panel(l+.106,R-.111,lo+.017,lip-.046,0x6b7789,.167)
    for(let group=0;group<3;group++){
      const x0=l+.107+W*group/3,x1=x0+W/3
      if(group)e.panel(x0-.034,x0+.034,lip,high,frame,.187)
      if(panes&&(opening===1&&group>0||opening===2&&group<2||opening===0&&group===2||opening===3&&group===1)){
        const u=x0+.034,U=x1-.033,dep=d+.156
        e.panel(u,U,lip+.036,high-.027,0x171a25,.184)
        const edge=u+(U-u)*.45
        k.quad(q(u,.207,lip+.131),q(edge,dep,lip+.168),q(edge,dep,high-.121),q(u,.207,high-.097),0x475873)
        k.quad(q(u,.207,lip+.055),q(edge,dep,lip+.096),q(edge,dep,lip+.174),q(u,.207,lip+.135),frame)
        k.quad(q(u,.207,high-.095),q(edge,dep,high-.123),q(edge,dep,high-.036),q(u,.207,high-.014),frame)
        e.panel(edge-.033,edge+.032,lip+.093,high-.038,frame,dep+.009)
      }
    }
    for(const u of [l,R]){
      k.quad(q(u,.061,B),q(u,d,B),q(u,d,t),q(u,.061,t),hue)
      e.panel(u-.064,u+.062,B-.142,t+.128,white,d+.009)
    }
    k.quad(q(l,.079,B),q(R,.079,B),q(R,d,B),q(l,d,B),0xd7dadf)
    k.quad(q(l,.079,t),q(R,.079,t),q(R,d,t),q(l,d,t),0xedebee)
    k.quad(q(l-.061,.029,B-.142),q(R+.061,.029,B-.142),q(R+.061,d,B-.142),q(l-.061,d,B-.142),hue)
    e.panel(l-.06,R+.061,B-.138,B+.017,white,d+.009)
    e.panel(l-.062,R+.06,t-.021,t+.129,white,d+.01)
    e.panel(l-.016,R+.016,B-.194,B-.138,hue,d-.024)
    for(const u of [l-.074,R+.074]){
      k.quad(q(u,.024,B-.137),q(u,d,B-.137),q(u,d,t+.109),q(u,.024,t+.109),hue)
    }
    const aboveLobby=h0<6.31&&j===0
    if(i>0&&!aboveLobby){
      const left=x-b*.5-b*.186,right=x-b*.5+b*.186
      const m=y-.342*H,h=y+.077*H
      k.art.skin('acPlant',[q(left,.74,m),q(right,.74,m),q(right,.74,h),q(left,.74,h)],1,1,0xf5f5f7)
      for(const u of [left,right])k.quad(q(u,.069,m),q(u,.733,m),q(u,.733,h),q(u,.069,h),0xcaccce)
      k.quad(q(left,.069,m),q(left,.733,m),q(right,.733,m),q(right,.069,m),0xc6c9ca)
      k.quad(q(left,.069,h),q(left,.733,h),q(right,.733,h),q(right,.069,h),white)
      e.panel(left-.014,right+.012,m-.058,m+.036,0xe0e2e4,.751)
      e.panel(left-.021,left+.012,m-.024,h+.013,white,.749)
      e.panel(right-.016,right+.017,m-.026,h+.019,white,.749)
    }
    if(i>0&&h0<6.31&&j<4){
      const u=l-.229
      e.bar(u-.039,u+.038,y,y+H,0xb3adae,.082,.108)
      e.panel(u-.048,u+.057,t-.488,t-.431,0x675c60,.194)
    }
  }
}
function finTop(s,P,w,d,hA,hB){
  // Tension the sloping screen over each step, including the high point
  // of the C block. A chord between its ends would run below that roof.
  const {k}=s,n=P.length,knots=[]
  for(let i=0;i<=n;i++){
    const h=i===0?hA:i===n?hB:Math.max(P[i-1],P[i])+1.736
    while(knots.length>1){
      const [u,a]=knots.at(-2),[v,b]=knots.at(-1)
      if((b-a)*(i-v)>(h-b)*(v-u)+.0001)break
      knots.pop()
    }
    knots.push([i,h])
  }
  const xAt=i=>w*(i/n-.5)
  for(const j of signs){
    const z=j*d*.5,q=(i,h,r=-.079)=>s.q(xAt(i),z+j*r,h)
    for(let a=1;a<knots.length;a++){
      const [u,b]=knots[a-1],[v,t]=knots[a]
      const rise=i=>b+(t-b)*(i-u)/(v-u)
      for(let i=u;i<v;i++){
        const count=Math.ceil(w/n/.287)
        for(let m=0;m<count;m++){
          const r=i+(m+.31)/count,x=xAt(r),y=rise(r),h=P[i]-.028
          s.panel([x-.061,z-j*.095],[x+.061,z+j*.102],h,y,0xc3c4c8)
          if(m%10===0)s.post(x-.043,z-j*.16,.074,.139,h,y,0x95959b)
        }
        // Three rails follow the incline, with short brackets to each
        // stepped parapet rather than a fourth rail cutting into a room.
        for(const c of [.038,.74,1.477]){
          const low=c===.038?.104:.059
          k.quad(q(i,rise(i)-c),q(i+1,rise(i+1)-c),q(i+1,rise(i+1)-c+low),q(i,rise(i)-c+low),0xb3b5b7)
        }
        k.quad(q(i,P[i]+.471),q(i+1,P[i]+.471),q(i+1,P[i]+.534),q(i,P[i]+.534),0xb3b5b7)
      }
    }
    const x=w*j/2,y=j<0?hA:hB,b=j<0?P[0]:P.at(-1)
    s.panel([x,-d/2],[x,d/2],b-.14,y,'screen',0xededeb)
    s.post(x,0,.122,d+.13,y-.08,y+.083,metal)
  }
}
// The residential tower is set back from the ground-floor west end.
// Extending the whole lobby footprint up to the roof hid the last wave
// balcony in 191 and pushed the face left in both 190 and 192.
function northTower(s,w,d,ribbon){
  const {k}=s
  const x=-9.167,X=11.223,z=-4.989,Z=14.21,y=4.827,H=31.156,h=34.423
  const W=X-x,D=Z-z,m=(X+x)/2,v=(Z+z)/2
  const first=volume(s,m,v,W,D,y-.07,H,white,'roof')
  const face=first[1]
  // A two-bay shoulder with a roof-level gallery beyond it.
  ribbon(edge(s,[x,Z],[x+19.17,Z]),y+.029,H-.283,8,orange,false,false,null,false,6)
  const hat=volume(s,x+13.137,v,13.209,D-.011,H-.04,h,white,'roof')
  ribbon(edge(s,[x+6.587,Z],[x+13.037,Z]),H+.019,h-.231,1,orange,false,false,null,false,2)
  const shade=edge(s,[x+13.178,Z],[X-.114,Z])
  shade.panel(.031,shade.w-.082,H+.033,h-.312,'towerGallery',.072)
  for(const q of [0,1.618,3.234,4.858,6.468])shade.bar(q,q+.112,H,h-.088,milk,.422,-.16)
  for(let j=0;j<11;j++)shade.panel(.017,shade.w-.015,H+.235+.166*j,H+.276+.166*j,0xafa899,.338)
  const side=first[0]
  side.panel(.015,D-.019,y,H,white,.043)
  for(let i=0;i<8;i++){
    const a=y+3.282*i
    side.reveal(5.212,6.128,a+.671,a+2.637,.102,0x737887,navy,1,.089)
    side.reveal(7.712,8.428,a+1.17,a+2.023,.074,0x8b91a4,navy,1,.076)
    side.panel(5.225,6.123,a+1.356,a+1.415,navy,.214)
  }
  for(const slot of [first[3],first[2]])slot.windows(y+.092,H-.204,8,{margin:1.163,bay:3.323,dep:.176,relief:false})
  hat[3].panel(.178,hat[3].w-.173,H+.354,h-.385,'louver',.107)
  // Support the portico on the same row of piers as the light band.
  volume(s,m,11.826,W+.156,5.041,3.753,y,'basalt',ink,0xffffff,true)
  s.post(m,11.954,W+.073,4.846,3.692,3.774,0xeae7e1,milk,0,true)
  for(const u of [x+.68,-3.625,4.532,9.723]){
    volume(s,u,13.437,.938,1.435,.047,3.781,'walkStone')
    for(const b of [10.476,12.876])s.diffuser(u+1.447,b,3.682,.128,.127,3.716,3.611,.352)
  }
  // Slot width, equipment on the recessed roof and the taper of the
  // tilted screen were estimated between the two documented roof edges.
  const screen=[H,H,h,h,h,h],f=site(k,[...s.p(m,v),s.angle],s.y(m,v))
  finTop(f,screen,W,D,H+3.72,h+4.026)
  parapet(s,rectCorners(m,v,W,D),H,0xe3e0d8,.156,.278)
  parapet(s,rectCorners(x+13.14,v,13.217,D),h,0xe7e3df,.158,.407)
  roofPlant(s,x+2.997,v,4.504,4.376,H+.083,3)
  roofPlant(s,m+1.421,v,6.508,6.19,h+.069,4)
  k.flush('Minerva · stepped north tower over the portico')
  return {s,w,d,heights:[h],first}
}
// The two tall bands overlooking the street are B1 and the common
// rooms at plaza height. Both views of the white end have four storeys
// of bedrooms above them. A narrower block is cantilevered over the
// west end, and the black soffit returns to the through passage.
function southBlock(k,s){
  const west=20.064,east=67.748,north=27.319,south=44.235
  const W=east-west,D=south-north
  const f=site(k,[...s.p((west+east)/2,(north+south)/2),s.angle],s.y(0,0))
  const a=site(k,[...s.p(46.619,34.416),s.angle],s.y(0,0))
  const start=5.234,step=3.35,H=start+step*4+.282,screen=H+3.539
  foyer(a,0,0,42.258,19.548,start,null,'south')
  volume(f,-W/2+2.716,0,5.44,D,4.602,start+.019,'basalt',ink,0xffffff,true)
  const bar=volume(f,0,0,W,D,start-.027,H,white,'roof')
  const rear=bar[3],split=W-21.096
  ribbon(edge(rear.l,[split+.01,0],[W-.566,0]),start+.004,H-.259,4,orange,false,false,null,'court',6)
  for(let j=0;j<4;j++){
    const y=start+step*j
    for(const x of [split-4.72,split-1.689]){
      rear.reveal(x-.604,x+.604,y+.824,y+2.273,.092,white,ink,1,.088)
      rear.panel(x-.045,x+.018,y+.916,y+2.219,ink,.202)
    }
  }
  // The wide sixth module from the end has one white casement in
  // the top row beside the open balcony, unlike the street elevation.
  ribbon(edge(bar[1].l,[.183,0],[40.861,0]),start+.028,H-.244,4,orange,false,false,null,true,12)
  ribbon(edge(bar[1].l,[40.891,0],[W,0]),start+.028,H-.244,4,orange,false,false,null,false,2)
  minervaEnd(bar[0],start,H,step)
  parapet(f,rectCorners(0,0,W,D),H,0xd2d2d0,.174,.429)
  roofPlant(f,4.03,1.316,7.831,4.174,H+.228,4)
  arrayRoof(f,0,-D*.29,40.132,4.252,H+.12,0,0xdbe3e4,false)
  finTop(f,[H],W,D,screen,screen)
  roofLetters(bar[1],H,H+3.384)
  frontGallery(k,s)
  frontWindows(s,west,south)
  k.flush('Minerva · A common rooms and double-height street front')
  return {s:a,w:42.258,d:19.548,heights:[H],first:bar}
}

function residence(k,s,a,b,d,rows,hue,options={}){
  const length=k.dist(a,b),theta=Math.atan2(b[1]-a[1],b[0]-a[0]),center=between(a,b,.5)
  const hall=site(k,[...s.p(...center),s.angle+theta],s.y(...center))
  // The lowest four bays of B turn over the south porch. Its
  // inhabited floor stops at the mitred link to A.
  const spine=options.label==='spine'
  // The first strip of C overlaps the angled end block and the end of B.
  // Retain the occupied ground footprint. Continuing a rectangular tower
  // down it produces a second white end wall in front of B in VR 193.
  const northWing=options.label==='north'
  const trim=northWing?length/5-westInset:0
  const w=length+(spine?1.968:0)-trim
  const f=trim||spine?site(k,[...hall.p(spine?-.984:trim/2,0),hall.angle],hall.y(0,0)):hall
  const {gap,ground=4.76,name='',step=3.22,main=true,screen=true,outside=false}=options
  const levels=Array.isArray(rows)?rows:[rows]
  const start=ground,span=w/levels.length
  foyer(hall,0,0,length,d,start,gap,options.label)
  if(options.label==='north-west')return northTower(f,w,d,ribbon)
  const heights=levels.map(h=>start+h*step+(spine?1.033:.227))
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
    if(spine){
      ribbon(e,start+.021,low-1.029,4,hue,false,false,null,false,18)
    }else if(i===3&&occupied){
      ribbon(e,start+.13,low-.231,Math.min(...levels),hue,false,false,[5,6])
    }else ribbon(e,start+.13,low-.231,Math.min(...levels),hue,!main,northWing&&i===1?trim+8.06:0)
  }
  for(let j=0;j<levels.length;j++){
    if(heights[j]<=low)continue
    const x=(j+.5)*span-w*.5
    const upper=volume(f,x,0,span,d,low,heights[j],white,'roof')
    for(const n of [1,3]){
      if(spine)ribbon(upper[n],low-1.031,heights[j]-1.031,levels[j]-4,hue,false,false,null,false,2)
      else ribbon(upper[n],low,heights[j],levels[j]-Math.min(...levels),hue)
    }
  }
  for(const j of [0,2]){
    const e=first[j],n=j===0?0:levels.length-1,H=heights[n]
    e.panel(.014,d-.014,start,H,'porcelain',.038,0xfdfefe)
    if(j===2&&options.label==='west'){
      for(let i=0;i<levels[n];i++){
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
    }else if(options.label==='north'&&j===2){
      // The small square opening is on the garden side. The taller
      // window, immediately beyond it, lines up with the lobby pier.
      e.panel(.008,d-.01,start-.113,H,white,.054)
      for(let r=0;r<levels[n];r++){
        const y=start+step*r
        e.reveal(4.262,5.341,y+1.023,y+2.061,.094,white,navy,1,.106)
        e.reveal(7.069,8.701,y+.692,y+2.287,.081,white,navy,2,.112)
        e.panel(7.076,8.707,y+1.953,y+2.777,'louver',.157,0x9196a1)
        e.panel(7.111,7.173,y+.807,y+1.971,navy,.223)
        if(r%3!==1){
          const q=e.l.q
          for(const h of [y+.756,y+1.874]){
            k.quad(q(7.18,.204,h),q(7.538,.573,h),q(7.538,.573,h+.055),q(7.18,.204,h+.055),navy)
          }
          k.quad(q(7.18,.212,y+.79),q(7.538,.568,y+.79),q(7.538,.568,y+1.863),q(7.18,.212,y+1.863),0x58617a)
          e.panel(7.51,7.566,y+.751,y+1.934,navy,.581)
        }
      }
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
  // Courtyard details are still dimensioned from the ground-floor corner.
  if(trim)first[1]=edge(hall,[-length/2,d/2],[length/2,d/2])
  return {s:hall,w:length,d,heights,first}
}

function westBlock(s){
  return site(s.k,[...s.p(-westInset,0),s.angle],high)
}
function towers(k,s,items,roads){
  // Blocks are measured to the centrelines of the taller bars. Adjacent
  // bars have unequal heights at the hinge. Keep the lower public passage.
  const west=westBlock(s)
  const Y=residence(k,west,[-115.01,9.74],[-66.24,31.21],16.39,5,azure,
    {step:4.154,name:'永平書院',end:2,label:'west',gap:[-18.162,6.674]})
  roofLetters(Y.first[3],Y.heights[0],Y.heights[0]+3.063,true)
  duanBanner(Y.first[1],Y.heights[0])
  const D=residence(k,west,[-73.36,23.17],[-49.81,-18.12],15.97,[5,5,6,7,8],azure,
    {step:4.027,name:'永平書院',end:0,label:'court',gap:[-17,-10]})
  const court=courtFrame(s)
  const C=residence(k,court,[-59.064,-19.463],[-.464,-19.333],16.14,[11,12,11,10,9],azure,
    {main:true,label:'north',ground:5.336,gap:[-10.44,-6.368]})
  courtMusicWall(C.s)
  duanCorner(k,west,ribbon)
  duanWalls(k,Y,D,C)
  duanA(Y,items,roads)
  duanB(D)
  duanC(C)
  // Connect the individual tests at pedestrian height, including the
  // outside of the yellow rooms and the passage between the two bars.
  const A=Y.s,B=D.s,E=C.s
  const street=site(k,staffAxis),paved=site(k,staffAxis,high)
  // From the queue, stay behind the wooden planters until the marked
  // crossing. The shortcut across the speed table has no stripes.
  k.passage('Duan · stop to visitor glazing at the zebra crossing',
    street.q(33.441,-11.828,.236),street.q(32.107,-11.373,.236),street.q(10.452,-11.373,.236),
    street.q(10.452,-7.802,.236),street.q(10.175,.483,.236),paved.q(10.175,3.388,.144),
    paved.q(24.937,3.388,.144),paved.q(26.644,10.719,.144),A.q(-16.627,-12.324,.124))
  k.passage('Duan · west visitor glazing to court portal',
    A.q(-16.627,-12.324,.124),A.q(-1.684,-12.677,.124),B.q(-13.53,-10.904,.124),
    B.q(-13.53,-6.386,.124),B.q(-13.53,10.552,.124),B.q(-4.879,11.321,.142))
  k.passage('Duan · court portal to stair via east entrance',B.q(-4.879,11.321,.142),
    B.q(1.42,10.707,.129),s.q(-53.398,-10.109,.124),s.q(-42.287,-10.109,.124),
    s.q(-42.287,-13.889,.124),E.q(-6.375,5.523,.124),
    E.q(17.176,5.523,.124),E.q(30.987,5.523,.124),court.q(10.112,-14.568,.136))
  const courtSide=D.first[1]
  courtSide.bar(.833,courtSide.w-.911,3.835,4.831,0x4e4c4a,.784,.076,white,true)

  const wall=southBlock(k,s)
  // The outline on the map includes a projecting lower terrace. The
  // orange wing stands a full terrace width back from the front railing.
  const SE=residence(k,s,[71.28,27.227],[90.185,36.257],18.45,[7,6,5,4],orange,
    {main:false,label:'gate wing',name:'厚含書院',end:2})
  gateTerrace(k,s,SE)
  const spine=residence(k,s,[57.632,26.838],[59.266,-32.752],18.18,[4,4,5,6,7,8,9,10,11],orange,{main:true,label:'spine',ground:5.819,step:3.316})
  const angleWing=residence(k,court,[35.81,-43.41],[62.27,-31.66],19.71,12,orange,
    {main:true,label:'north-west',gap:[-7.4,-.16]})
  const eastWing=residence(k,court,[69.18,-31.63],[100.71,-31.83],17.39,[11,10,9,8],orange,
    {main:false,label:'north-east',name:'厚含書院',end:2})
  northCorner(k,court,angleWing,spine)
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
  const up=courtFrame(s),lowCourt=courtFrame(l)
  northShops(lowCourt)
  courtPlanting(up,lowCourt,l)
  k.passage('Duan · B1 court to the canteen',lowCourt.q(10.112,7.951,.09),
    l.q(5.976,14.642,.12),l.q(-8.33,13.71,.12),l.q(-27.723,16.934,.12),
    l.q(-30.441,20.035,.112),l.q(-34.812,20.035,.111),counters.find(c=>c.n===4).points[0])
  k.passage('Duan · canteen to supermarket apron',
    l.q(-33.064,20.749,.11),l.q(-20.14,20.893,.109),l.q(-2.16,14.41,.098),
    lowCourt.q(16.554,11.101,.107),lowCourt.q(17.243,6.228,.087),lowCourt.q(26.106,2.127,.09),
    lowCourt.q(28.273,.183,.092),lowCourt.q(28.716,-6.702,.141),lowCourt.q(24.511,-7.558,.152))
  // Galleries on each side of the opening continue along the terrace.
  for(const [a,b,v,h,d] of [[-68.34-westInset,6.15,38.79,.061,9.38]]){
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
      // Leave the B2 garden on the uphill end open to daylight.
      if(x>0){
        s.post(x,v,1.047,d*.72,-14.1,-9.796,0x797870)
        s.post(x,v,1.047,d*.72,-5.962,-.56,0x797870)
      }else s.post(x,v,1.047,d*.72,-14.1,-.56,0x797870)
    }
  }
  // A white wall with small, square windows is visible above both
  // entrances. It stands a full pavement width back from the darker wall.
  for(const [a,b] of [[-69.26,-47.168],[-34.794,-23.867],[-4.063,5.179]]){
    const w=b-a,u=(a+b)/2
    if(b>0){
      s.post(u,38.817,w,9.149,-13.97,-9.804,0x9c9698)
      s.post(u,38.817,w,9.149,-6.017,-.714,0x9c9698,0x9c9698,0,true)
    }else s.post(u,38.817,w,9.149,-13.97,-.714,0x9c9698)
    const below=edge(l,[b,34.105],[a,34.105])
    below.panel(.013,w-.011,.13,storey-.999,'basalt',.071)
    if(a> -45&&w>10)arcadeGlass(below,.165,3.117)
  }
  const facade=edge(l,[-69.16,43.855],[5.311,43.855])
  facade.bar(.01,facade.w,-.351,storey-.642,0xe9e7e3,.101,-.135)
  facade.panel(.01,facade.w,.071,storey-.697,'porcelain',.151,0xf8f7f3)
  facade.panel(.019,facade.w,.042,.365,'louver',.169,0x929398)
  for(let i=0;i<13;i++){
    const x=2.218+5.674*i
    facade.reveal(x,x+2.306,2.192,4.448,.217,0x768898,0x393a43,2,.204)
    facade.bar(x-.123,x+2.425,2.13,2.23,0x6d6870,.427,.103)
    facade.panel(x-.123,x+2.425,2.016,2.128,0x9a9da0,.203)
  }
  facade.bar(.056,facade.w,storey-.726,storey-.432,0xe3e0d8,.37,-.175)
  for(let j=0;j<8;j++){
    const x=-67.678+j*11.348
    if(x>5)continue
    l.post(x,44.087,.07,.074,.147,storey-.736,metal)
  }
  facade.panel(.012,74.392,storey-.514,storey+1.036,'porcelain',.186,0xfafafa)
  facade.bar(.011,74.404,storey+1.022,storey+1.149,0xdbdedb,.241,-.687)
  for(let x=.48;x<74.37;x+=2.473)facade.panel(x,x+.026,storey-.483,storey+1.054,0xb9b9b5,.193)
  // The upper walk is roofed, but remains open to the valley.
  s.post(-31.36-westInset/2,39.31,73.28+westInset,9.42,4.73,5.27,0x66666a,0xc3beb2,0,true)
  s.patch(-31.36-westInset/2,39.31,73.12+westInset,9.32,'sand',5.304)
  // West of the plaza the garden model supplies both lines of columns.
  for(let i=4;i<=8;i++){
    const x=-67.36+i*8.83
    s.post(x,35.23,.814,.84,.163,4.91,0x575553)
    s.post(x,43.14,.89,.99,.134,4.8,0x525459)
  }
  s.rail([-67.76-westInset,43.89],[5.19,43.89],5.31,.96)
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
  duanGarden(k,westBlock(s))
  minervaObjects(k,up,lowCourt)
  k.flush('Minerva and Duan · open portico, underpass, restaurant level and stair')
}
export function northernCampus(k,items,roads){
  const s=site(k,northGrid,high),g=site(k,northGrid)
  k.art.area('Northern residences')
  const wells=towers(k,s,items,roads)
  concourse(k,s,g,wells)
}
