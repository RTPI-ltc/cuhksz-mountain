// The two public boardrooms in the west wing. VR 139 and 140 each
// show two doors and a second row of desks behind the central table.
// Registration to the corridor on the upper floor is approximate.
import {edge,metal,frame,milk} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pi,signs} from './site.js'
import {column,beam} from './spatial.js'
import {pot,analogClock} from './sports-fixtures.js'
import {pair} from './shaw-room.js'
import {fittings} from './fittings-batch.js'
import {boardCeiling} from './meeting-ceilings.js'

const oak=0xd38d37,amber=0xdca458,russet=0x8f471a,ivory=0xede3d1
const rooms=[
  [687.111,-127.757,0,4.875,3.539,2.657],
  [687.276,-129.811,4.8,5.037,5.648,2.578]
]

export function plaque(e,x,y,w=1){
  // Original stylisation of the two-tone shield and curled motto ribbon.
  // The foliage is built from tapered strips. It is not the official seal.
  const {q,k}=e.l,p=(a,b,d=.096)=>q(x+a*w,d,y+b*w)
  const gilt=0xefbc52,purple=0x502340,cream=0xf3d79a,trim=0x553a2b
  const stroke=(line,width,c,d=.143)=>{
    for(let j=0;j+1<line.length;j++){
      const [a,b]=line[j],[u,v]=line[j+1],r=width*.5/Math.hypot(a-u,b-v),dx=(v-b)*r,dy=(a-u)*r
      k.quad(p(a-dx,b-dy,d),p(u-dx,v-dy,d),p(u+dx,v+dy,d),p(a+dx,b+dy,d),c)
    }
  }
  for(const m of signs){
    const fill=m>0?purple:gilt,accent=m>0?gilt:purple
    const rim=[[0,.364],[.24*m,.345],[.252*m,.103],[.221*m,-.031],[.148*m,-.119],[0,-.204]]
    for(let i=0;i+1<rim.length;i++)k.triangle(p(0,.091),p(...rim[i]),p(...rim[i+1]),fill)
    stroke(rim,.022,trim,.114)
    for(let j=0;j<4;j++){
      const h=-.074+.069*j
      const leaf=[[.015*m,h],[.079*m,h+.028],[.137*m,h+.062],[.197*m,h+.149]]
      stroke(leaf,.022,accent,.116)
      k.triangle(p(.062*m,h+.02,.118),p(.145*m,h+.046,.118),p(.197*m,h+.149,.118),accent)
    }
    stroke([[.199*m,-.11],[.253*m,-.186],[.232*m,-.306],[.446*m,-.314]],.087,cream)
    stroke([[.336*m,-.301],[.335*m,-.269]],.098,0x9b793c,.158)
    stroke([[0,-.262],[.148*m,-.242],[.353*m,-.249]],.091,cream,.176)
  }
  stroke([[-.028,-.129],[-.006,.074],[-.094,.115],[-.181,.199],
    [-.169,.267],[-.105,.306],[-.051,.271],[-.071,.219],[-.132,.211]],.032,purple)
  stroke([[.007,.035],[.028,.195],[.111,.287],[.177,.323]],.022,gilt)
  if(w>1.5)e.sign(x-.277*w,x+.277*w,y-.29*w,y-.219*w,'博   文   約   禮','',{fg:'#533925',serif:true},.192)
}

export function chair(s){
  const {k,post,q}=s
  column(s,0,0,.041,.056,.434,metal,8)
  for(let i=0;i<5;i++){
    const t=i*pi*.4,Z=.292*Math.cos(t),X=.292*Math.sin(t)
    beam(k,q(0,0,.134),q(X,Z,.085),.043,.034,0x665646)
    post(X,Z,.046,.066,.012,.079,ink)
  }
  post(0,-.014,.496,.463,.381,.429,0x7d4b23)
  post(0,-.016,.524,.454,.424,.511,ivory)
  for(const m of signs){
    const x=m*.255
    beam(k,q(x,-.139,.43),q(x,-.157,.622),.024,.031,0x7a461f)
    beam(k,q(x,-.18,.626),q(x,.216,.641),.057,.043,0xae6b2f)
    beam(k,q(x,.154,.638),q(x,.22,.416),.037,.04,0x964d1d)
  }
  beam(k,q(0,.16,.467),q(0,.237,.908),.498,.085,ivory)
  post(0,.211,.464,.089,.793,.856,0xd7c6b5)
  const profile=[[-.235,.847],[-.251,.873],[-.25,.997],[-.226,1.031],[-.142,1.047],
    [.141,1.047],[.226,1.032],[.252,1.014],[.252,.88],[.233,.85],[0,.874]]
  for(let i=0;i<profile.length;i++){
    const [x,y]=profile[i],[X,Y]=profile[(i+1)%profile.length]
    for(const z of [.154,.281])k.triangle(q(0,z,.941),q(x,z,y),q(X,z,Y),ivory)
    k.quad(q(x,.154,y),q(X,.154,Y),q(X,.281,Y),q(x,.281,y),ivory)
  }
}

function seating(s,id){
  const places=[]
  return {
    add(x,z,a){
      // Preserve walking collisions at seat and headrest height.
      s.post(x,z,.482,.401,.412,.467,ivory,ivory,a)
      s.post(x-.215*Math.sin(a),z+.215*Math.cos(a),.442,.056,.483,.987,ivory,ivory,a)
      places.push([s,x,z,0,a])
    },
    finish(r,d,H){
      const {k}=s,round=id==='203'
      fittings(k,'Conference II · '+id+' swivel chairs',places,chair)
      k.art.sheen('meetingCloth',H,0xffeddf,0)
      s.patch(0,0,r*2,d*2,'meetingCloth',0,round?0xcbb9bb:0xffe9d3)
      if(round){
        for(let j=0;j<24;j++){
          const a=j*pi/12
          k.art.contact(s,1.692*Math.cos(a),1.692*Math.sin(a),.646,.557,a,.326)
          if(j>=3&&j<=21)k.art.contact(s,3.647*Math.cos(a),3.647*Math.sin(a),.724,1.011,a,.349)
        }
        k.art.contact(s,2.751,-2.302,.55,.447,.789,.772)
        k.art.contact(s,-1.231,0,.42,1.19,0,.573)
      }else{
        for(const z of [2.24,-2.24,.204])k.art.contact(s,0,z,6.086,Math.abs(z)>1?.719:1.826,0,.511)
      }
      for(const [,x,z,,a] of places)k.art.contact(s,x,z,.743,.578,a,.478)
    }
  }
}

// The gallery of seats and the central conference table share an axis.
// Light strips run along that axis, not across it.
function longTable(s,seats){
  const {post}=s
  for(const m of signs){
    post(-.078,2.259*m,6.056,.536,.684,.748,russet,oak)
    post(-.078,2.043*m,6.05,.066,.048,.693,0xb26424)
    for(let j=0;j<4;j++)post(-3.071+j*1.99,2.262*m,.064,.501,.018,.709,russet)
    for(let j=0;j<9;j++)seats.add(-2.849+j*.687,2.791*m,m>0?0:pi)
  }
  // In the photograph the socket trough runs under the lens, slightly
  // off the centreline of the room, with the seats offset to match.
  const table=room(s,0,.204),bar=table.post,sheet=table.patch
  bar(.006,0,6.116,1.525,.673,.752,0xac591a,0xdb9027)
  bar(.006,0,5.975,1.568,.693,.752,0xbf7220,0xd7922f)
  for(const x of [-2.654,-1.258,.253,1.836,2.611]){
    bar(x,0,.106,1.218,0,.718,0x914916)
    bar(x,0,.135,1.262,0,.062,frame)
  }
  for(const m of signs)sheet(.006,.409*m,6.102,.705,'boardMaple',.754,0xfff4e2)
  sheet(.006,0,6.093,.116,'boardMaple',.754,0xffedcc)
  bar(.004,0,5.092,.121,.747,.757,0xac826a,0xb4a29b)
  for(const m of signs){
    for(let j=0;j<8;j++)seats.add(-2.705+j*.731,.204+1.097*m,m>0?0:pi)
    seats.add(-3.384,.204+m*.522,pi/2)
  }
  // Hinged connector tins, paper inserts and the dark sockets.
  for(const x of [-2.165,-.673,.673,2.132]){
    bar(x,0,.273,.157,.754,.78,0xc5b6a7)
    bar(x,0,.224,.089,.781,.791,0x322826)
    for(const z of [-.063,.063]){
      bar(x,z,.243,.019,.777,.861,0xe0d2c5)
      sheet(x,z,.203,.019,0x725841,.863)
    }
  }
  for(const x of [-1.539,.115,1.124,2.454])bar(x,0,.194,.117,.754,.762,0xa78b71)
}

export function ring(s,x,z,r,R,h,H,c,n=76,start=0,end=2*pi){
  const {k,q}=s
  const p=(a,d,v)=>q(x+Math.cos(a)*d,z+Math.sin(a)*d,v)
  const quad=(a,b,A,B)=>k.quad(a,b,A,B,c)
  for(let j=0;j<n;j++){
    const a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n
    quad(p(a,r,H),p(b,r,H),p(b,R,H),p(a,R,H))
    quad(p(a,r,h),p(b,r,h),p(b,r,H),p(a,r,H))
    quad(p(a,R,h),p(b,R,h),p(b,R,H),p(a,R,H))
    if(!j||j===n-1){
      const angle=j?b:a
      quad(p(angle,r,h),p(angle,R,h),p(angle,R,H),p(angle,r,H))
    }
  }
}

function roundTable(s,seats){
  const {post,q,k}=s
  const x=.058,r=1.394
  ring(s,x,0,r,r+.148,.048,.732,0xa15018)
  ring(s,x,0,r+.06,2.018,.703,.753,0xd9993c)
  for(let i=0;i<76;i++){
    const p=(j,r)=>[x+Math.cos(j*pi/38)*r,Math.sin(j*pi/38)*r]
    s.fill([p(i,r+.058),p(i,2.018),p(i+1,2.018),p(i+1,r+.058)],'boardMaple',.757,0xfff4d7)
  }
  ring(s,x,0,r-.006,r+.08,.743,.809,0xad611d)
  ring(s,x,0,r+.006,r+.079,.807,.82,0xe49c38)
  ring(s,x,0,1.797,1.875,.075,.708,0xbb7223)
  for(let i=0;i<17;i++){
    const a=i*2*pi/17,c=Math.cos(a),v=Math.sin(a)
    seats.add(x+c*2.016,v*2.016,a-pi/2)
    if(i%3===2)column(s,x+c*1.684,v*1.684,.044,.752,.767,frame,10)
  }
  // Additional desks wrap around three sides. Their open ends face the
  // two doors beside the shield. A low monitor sits inside the ring.
  const a=.781,b=2*pi-a
  ring(s,-.084,0,3.421,3.514,.008,.713,0xa36221,66,a,b)
  ring(s,-.084,0,3.394,3.917,.705,.756,0xde9b43,66,a,b)
  for(let j=0;j<26;j++){
    const t=a+(b-a)*(j+.44)/26
    seats.add(-.084+4.219*Math.cos(t),4.219*Math.sin(t),t-pi/2)
    if(j%3===0)post(-.084+3.686*Math.cos(t),3.686*Math.sin(t),.494,.061,0,.721,0x99521c,oak,t)
  }
  for(const m of signs)post(2.484,2.578*m,.496,.062,.006,.725,0x915222,oak,m*a)
  post(-1.224,0,.095,1.063,.112,.736,ink)
  post(-1.173,0,.013,.997,.148,.698,0x171419)
  post(-1.213,0,.246,.264,.018,.159,0x423d38)
  post(-1.215,0,.394,.477,.016,.058,0x35323a)
  for(const m of signs){
    post(-1.186,m*.442,.118,.044,.049,.146,0x373232)
    column(s,-1.167,m*.451,.029,0,.057,metal,8)
  }
  // Two pairs of brass floor plates on the approach to the south door.
  for(const dx of [0,.094])for(const dz of [0,.132]){
    post(3.018+dx,1.394+dz,.088,.12,.001,.005,0x775a3d,0xb39069)
    post(3.018+dx,1.394+dz,.079,.111,.005,.008,0xc99069,0xd7b78e)
  }
  // Portable lectern at the right-hand opening.
  const desk=room(s,2.751,-2.302,pi*.251)
  desk.post(0,0,.493,.327,.009,.119,0x6e3014,oak)
  desk.post(0,0,.433,.273,.117,.891,0x843e17)
  desk.post(0,0,.512,.371,.889,1.134,0xa85821,0xd78c43)
  desk.post(0,0,.539,.379,.893,.939,0x713310)
  const logo=edge(desk,[-.239,.149],[.239,.149])
  plaque(logo,.239,.702,.215)
  logo.sign(.029,.45,.457,.552,'香港中文大学（深圳）','',{fg:'#ffe3a1',serif:true},.019)
  beam(k,q(2.746,-2.281,1.146),q(2.862,-2.243,1.281),.014,.014,ink)
}

// Vertical grooves, fine horizontal seams and the pools of light just
// below the wall washers. UVs continue through the individual strips.
function lining(e,a,b,H,round,spots=[],offset=.026){
  const wash=round&&spots.length>0
  const key=wash?'conferenceLights':round?'conferenceWalnut':'conferenceOak'
  const {k,q}=e.l
  const cuts=[.046,.96,1.714,2.086,H-.141,H]
  const n=spots.length?Math.ceil((b-a)/.167):1
  const shade=(x,y)=>{
    let w=0
    for(const u of spots)w+=Math.exp(-((x-u)**2)/(.092+.222*(H-y))-((y-H+.493)**2)/.65)
    const v=Math.min(255,Math.round((wash?119:round?159:183)+(wash?154:129)*w+13*y/H))
    return Math.min(255,v+9)*65536+Math.min(255,v+6)*256+Math.min(255,v+1)
  }
  for(let i=0;i<n;i++)for(let j=1;j<cuts.length;j++){
    const x=a+(b-a)*i/n,X=a+(b-a)*(i+1)/n,y=cuts[j-1],Y=cuts[j]
    const corners=[[x,y],[X,y],[X,Y],[x,Y]]
    k.art.skin(key,corners.map(([u,h])=>q(u,offset,h)),X-x,Y-y,
      corners.map(p=>shade(...p)),x/2.19,y/2.697)
  }
  e.bar(a,b,.004,.052,0x302322,.025,offset-.018)
  e.bar(a,b,H-.761,H-.754,0x72371d,.007,offset)
}

function windows(s,r,d,H,round){
  const e=edge(s,[-r,d],[-r,-d])
  const bays=round?[[.249,2.308],[5.993,10.082]]:[[2.214,6.232]]
  e.bar(0,2*d,-.049,4.533,0x8c613b,.146,-.152)
  let cursor=0
  for(const [a,b] of bays){
    lining(e,cursor,a,H,round)
    const wide=b-a>3,n=wide?4:2
    const sill=.506,top=H-.078
    e.panel(a,b,sill,top,0xc4e4ee,.032)
    e.bar(a,b,.005,sill,0x9a5f32,.083,-.014)
    e.bar(a-.039,b+.039,sill-.05,sill,0x8c633c,.121,-.019)
    for(let j=0;j<n;j++){
      const u=a+(b-a)*j/n,v=a+(b-a)*(j+1)/n
      for(const x of [u,v])e.bar(x-.019,x+.019,sill,top,metal,.079,.034)
      e.bar(u,v,1.332,1.369,metal,.071,.041)
      if(wide?j===1||j===2:j===0){
        e.pane(u+.011,v-.011,sill+.02,top-.033,0xbac4d8,.048)
        // The staggered openings in the dark outer screen show through.
        for(let i=0;i<4;i++)for(let t=0;t<5;t++){
          const m=u+.132+(v-u)*i/4
          const h=.625+t*.29+(i%2)*.102
          e.bar(m-.045,m+.045,h,h+.143,0xa8beca,.009,.066)
        }
      }
    }
    if(wide){
      e.panel(a-.034,b+.034,H-.723,top+.086,round?0xd8d4cc:0xd4cec0,.138)
      for(let i=0;i<=4;i++){
        const x=a+(b-a)*i/4
        e.bar(x-.012,x+.012,H-.725,H,metal,.023,.139)
      }
      e.bar(a,b,H-.731,H-.71,white,.066,.081)
    }
    cursor=b
  }
  lining(e,cursor,2*d,H,round)
  if(round)analogClock(e,d-.461,2.119,.152)
  for(const m of signs)pot(s,-r+.559,m*(d-.645),1.32)
}

function roomWalls(s,id,r,d,H,round){
  const {post,k,q}=s
  const face=round?4.043:r,door=round?4.747:2.616,W=round?1.666:1.684
  const inside=door-W/2,outside=door+W/2
  const color=round?0x8e572b:0x995117
  for(const m of signs){
    // For +z the wall runs east to west, for -z west to east.
    const plane=m>0?edge(s,[face,d],[-r,d]):edge(s,[-r,-d],[face,-d])
    plane.bar(0,plane.w,.002,4.43,color,.172,-.18)
    const lights=round?[-3.471,-1.846,-.322,1.293,3.033]:[-2.32,1.263]
    lining(plane,0,plane.w,H,round,lights.map(x=>m>0?face-x:x+r))
    if(!round&&m<0)analogClock(plane,r-.143,2.258,.162)
    if(!round)plane.bar(r+2.218,r+2.235,.032,H,0x612d17,.009,.031)
    if(round){
      plane.bar(1.422,1.596,1.139,1.94,0x282325,.179,.053)
      plane.bar(1.389,1.531,1.342,1.685,0x21191b,.289,.083)
    }
    const here=m>0?.514:plane.w-1.026
    plane.bar(here-.219,here+.219,1.262,1.442,0x835034,.047,.033)
    plane.bar(here-.19,here+.19,1.397,1.443,0xe6c282,.008,.082)
    for(const u of [-.15,.18])plane.bar(here+u-.047,here+u+.047,1.099,1.191,m>0?0xd7cfc1:frame,.054,.008)
    post(face,m*(outside+d+.136)/2,.183,d+.136-outside,-.021,4.431,color)
    post(face,m*door,.213,W,2.137,4.422,color)
    post(face-.046,m*door,.516,W,-.011,.008,0x4c3b30)
    post(face-.067,m*door,.307,W,2.111,2.221,0x8b481a,russet,0,true)
    // The door reveals of 203 project into the room beyond the wall.
    if(round){
      post((face+r)/2,m*3.612,r-face+.15,.645,.002,4.445,color)
      post(r,m*3.693,.164,.451,.004,4.44,color)
      pot(s,r-.573,m*2.906,1.022)
      post(r-.726,m*2.501,.299,.277,.01,.368,0x2d2624)
    }
    const side=m>0?'south':'north'
    pair(s,'Conference II '+id+' '+side,face,m*door,-pi/2,W,2.182,0,{colour:0x6a371a,trim:0x663318})
    const jamb=edge(s,[face,door*m+.52],[face,door*m-.52])
    jamb.sign(.098,.942,2.236,2.485,id+' 会议室','CONFERENCE ROOM',
      {bg:'#66351a',fg:'#fff0cb'},.122)
    k.passage('Conference II · '+id+' '+side+' door',
      q(694.543-(round?687.276:687.111),m*door,-.024),q(face+1.052,m*door,-.019),q(face,m*door,0),
      q(face-.644,m*door,.002))
  }
  post(r,0,.18,(round?3.533:inside)*2,-.011,4.454,color)
  const Wback=round?3.37:inside-.013
  const back=edge(s,[r-.092,-Wback],[r-.092,Wback])
  lining(back,0,back.w,H,round)
  plaque(back,Wback+(round?.011:.029),round?1.955:1.842,round?.873:.674)
  post(r-.145,round?0:.041,.015,.081,round?.269:.331,round?.357:.409,0xe8dfd1)
  post(r-.15,0,.087,3.117,H-.123,H-.054,0x44352b)
  if(round){
    post(r-.214,2.677,.283,.254,1.464,1.593,0x1a1c23)
    post(r-.226,2.677,.041,.054,1.549,H,0x241b20)
    post(r-.329,2.651,.116,.069,1.531,1.684,0x17151b)
  }
  windows(s,r,d,H,round)
}

export function boards(base){
  const {k}=base
  for(const [j,[x,z,floor,r,d,H]] of rooms.entries()){
    const round=j!==0,id=round?'203':'102',s=room(base,x,z,0,floor+.041)
    const {q}=s,seats=seating(s,id)
    k.art.area('Conference II · room '+id,round?.568:.685)
    k.art.sheen('boardMaple',H-.051,0xffe69b,.319,1.51)
    roomWalls(s,id,r,d,H,round)
    boardCeiling(s,r,d,H,round)
    if(round)roundTable(s,seats)
    else longTable(s,seats)
    seats.finish(r,d,H)
    const V=round?4.747:2.616,X=round?3.399:4.231,u=round?3.48:3.934
    k.passage('Conference II · '+id+' approach',
      q(694.543-x,-133.074-z,-.025),q(694.543-x,-V,-.024))
    k.passage('Conference II · '+id+' behind the table',
      q(X,-V,0),q(u,-3.059*(round?1:.71),0),q(u,-1.197,0),q(u,0,0),
      q(u,1.196,0),q(u,3.059*(round?1:.71),0),q(X,V,0))
    k.passage('Conference II · '+id+' return',q(694.543-x,V,-.024),
      q(694.543-x,-V,-.024),q(694.543-x,-133.074-z,-.025))
    k.flush('Conference II · '+id+' long and curved desks')
  }
  k.art.area('Conference II · public rooms, walls and galleries')
}
