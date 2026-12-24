// Tables around the panorama are located from the individual pedestals.
// Circular booths and the sorting station are also visible from the rear
// in the university restaurant directory, August 2026 photograph.
import {arc,pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {windPrint} from './wind-prints.js'
import {chair,dinerSeat,leafyDivider,mealTable,roundDining} from './hall-furniture.js'

const maple=0xcca47d,brass=0xba9555,peach=0xdeb596,trim=0x382626,green=0x67a786,cream=0xeeead9
const glint=0xffedbf,foot=0x322d29

// Paired legs, a clamped plywood seat, white cushion and shaped back.
function diningChair(s,x,z,angle,white){
  const f=room(s,x,z,angle),{k,post,q}=f
  const wood=white?0xf0ece1:maple
  for(const i of signs)for(const m of signs){
    beam(k,q(.191*i,.214*m,.009),q(i*.151,m*.17,.419),.032,.033,maple,.043,.047)
    if(m>0){
      beam(k,q(.158*i,.158,.4),q(.207*i,.256,.817),.036,.033,maple)
      for(const y of [.655,.718])post(.196*i,.245,.017,.013,y,y+.016,milk)
    }
  }
  post(0,-.007,.397,.424,.372,.428,maple,wood)
  post(0,-.023,.411,.417,.427,.459,cream,milk)
  const p=(u,v,h)=>q(.223*u,v-.054*u*u,h)
  for(let j=0;j<6;j++){
    const a=j/3-1,b=a+1/3
    const y=u=>.795+.046*Math.cos(2.31*u+x)
    const pts=t=>[p(t,.212,.634),p(t,.249,y(t)),p(t,.277,y(t)),p(t,.245,.634)]
    const L=pts(a),R=pts(b)
    for(let i=0;i<4;i++)k.quad(L[i],L[(i+1)%4],R[(i+1)%4],R[i],i===1?0xeac09b:wood)
    if(!j)k.quad(...L,wood)
    if(j===5)k.quad(...R.reverse(),wood)
  }
}
function paired(s,x,z,white=false,angle=0){
  const f=room(s,x,z,angle),{post}=f
  s.k.span?.(s,'dining',x,z,1.28,1.766,angle)
  for(const m of signs){
    const u=m*.32
    post(u,0,.639,.756,.701,.741,0x986543,0xfffbef,0,true)
    post(u,0,.62,.74,.739,.753,0xb48c6f,milk)
    column(f,u,0,.055,.033,.705,0x383636,9)
    column(f,u,0,.233,.006,.038,foot,13,.227)
    for(const j of signs){
      const v=j*(.631+.03*Math.cos(x+z+u))
      const a=(j===1?0:pi)+.043*Math.cos(x+u*5+j)
      diningChair(f,u,v,a,white)
      dinerSeat(f,u,v,a,'rice',Math.abs(v)-.199,.754,.459)
    }
  }
  post(-.578,-.285,.086,.09,.754,.757,0x552749)
  post(-.583,-.278,.053,.041,.757,.759,cream)
  if(x<0){
    post(.036,.164,.22,.129,.753,.852,0xf3deaa,cream)
    post(.036,.164,.137,.03,.852,.892,milk)
  }
}
function diffused(s,x,z,r,y){
  column(s,x,z,.014,y+.13,3.3,0x6a5233,6)
  column(s,x,z,.36*r,y+.035,y+r*.467,glint,12,r,true)
  column(s,x,z,.39*r,y,y+.041,brass,10)
  s.diffuser(x,z,y-.019,r*.684,r*.684,2.632,y-.23,.546)
}
function fins(s,x,z,w,y=.911,top=2.908,n=7){
  for(let j=0;j<n;j++){
    const u=x+w*(j/(n-1)-.5)
    s.post(u,z,.018,.036,y,3.326,brass)
    const c=j%3===0?0xf2d3a7:0xe9bf9e
    const t=top-.118,l=y+.292
    s.post(u,z,.241,.057,l,t,c)
    for(const [h,m] of [[l,-1],[t,1]]){
      const p=i=>s.q(u+.121*Math.cos(i*pi/9),z+.031,h+m*.121*Math.sin(i*pi/9))
      for(let i=0;i<9;i++)s.k.triangle(s.q(u,z+.031,h),p(i),p(i+1),c)
    }
  }
}
function divider(s,x,z,w,a=0){
  const f=room(s,x,z,a)
  f.post(0,0,w,.199,.011,.941,peach,0xe6c3a4)
  f.post(0,0,w+.009,.206,.619,.738,green)
  f.post(0,0,w-.055,.177,0,.082,trim)
  f.post(0,.313,w-.027,.433,.096,.428,0xcfb194,cream)
  f.post(0,.327,w-.029,.531,.41,.459,0xe6c8ac)
  f.post(0,.128,w-.026,.103,.436,.85,0xe7cdb1)
}
function curved(f,x,z,r,d,b,t,a,A,c,top=c){
  const line=h=>arc(x,z,h,h,a,A,24)
  f.base([...line(r),...line(r-d).reverse()],b,t,c,top,true)
}
function booth(s,x,z,a){
  const f=room(s,x,z,a),{post,k,q}=f
  // Curved upholstered bench, central table and the stainless gallery of
  // spindles fanning up into the circular ceiling rail.
  const L=.023,R=pi-.023
  curved(f,0,0,1.349,.533,0,.138,L,R,trim)
  curved(f,0,0,1.402,.657,.127,.394,L,R,peach)
  curved(f,0,0,1.312,.605,.376,.462,L,R,0xeed8c4)
  curved(f,0,0,1.402,.104,.404,.973,L,R,peach)
  curved(f,0,0,1.303,.089,.444,.898,L,R,0xf0d8c6)
  curved(f,0,0,1.414,.038,.713,.842,L,R,green)
  curved(f,0,0,1.378,.061,3.168,3.245,L,R,metal)
  for(let j=0;j<19;j++){
    const a=L+(R-L)*j/18,x=Math.cos(a),z=Math.sin(a)
    column(f,x*1.344,z*1.344,j%6?.013:.023,.932,3.186,0xc0b19a,6)
    column(f,x*1.344,z*1.344,.031,.951,.997,metal,6)
    if(j%2)post(1.206*x,z*1.206,.015,.013,.462,.868,0xcaa689)
  }
  column(f,0,0,.579,.713,.766,0xb89379,24,.579,true)
  column(f,0,0,.124,.029,.719,foot,10)
  column(f,0,0,.341,.001,.041,foot,12)
  for(const m of signs){
    const y=m*.35
    chair(f,y,-.818,pi+.211*m,maple,true)
    dinerSeat(f,y,-.818,pi+.211*m,'rice',.561,.766)
    beam(k,q(.603*m,0,2.58),q(0,0,3.116),.009,.01,brass)
  }
  diffused(f,0,0,.688,2.133)
}
function pillar(s,x,z,arrow=true){
  const f=room(s,x,z)
  f.post(0,0,.848,.853,.014,3.286,peach)
  f.post(0,0,.881,.894,.025,.105,frame)
  f.post(0,0,.904,.91,3.066,3.343,frame)
  for(const j of signs)for(const m of signs)f.post(.372*j,.425*m,.017,.017,.06,3.118,trim)
  for(const j of [0,1]){
    const g=room(f,0,0,j*pi),{post,q,k}=g
    post(0,.451,.013,.025,1.312,2.058,brass)
    for(const h of [1.337,2.051])column(g,0,.458,.04,h,h+.042,brass,9)
    for(const y of [1.482,1.888]){
      post(0,.493,.083,.067,y-.041,y+.043,glint)
      g.diffuser(0,.443,y,.056,.052,1.079,y+.046,.472)
      const p=i=>q(.086*Math.cos(i*pi/8),.479,y+.086*Math.sin(i*pi/8))
      for(let i=0;i<16;i++)beam(k,p(i),p(i+1),.009,.009,0xffdfa3)
    }
    const side=(j?-1:1)*(arrow?1:-1)
    post(0,.515,.536,.058,1.589,1.79,0x507735)
    g.sign([-.249,.551],[.249,.551],1.598,1.782,'餐具回收','TRAY RETURN',{fg:'#ffeb83',font:'800'})
    for(const w of [.492,.549])k.triangle(q(.267*side,w,1.54),q(.394*side,w,1.691),q(.267*side,w,1.838),0x507735)
    for(const m of signs)beam(k,q(.27*side,.522,1.691+m*.141),q(.383*side,.522,1.691),.055,.021,0x507735)
  }
}
function disposal(s,x,z){
  const f=room(s,x,z,pi*.5),{post}=f
  post(0,0,3.747,.77,0,.103,frame)
  for(let i=0;i<3;i++){
    const u=(i-1)*1.229
    post(u,0,1.218,.796,.08,.92,cream)
    post(u,.397,.021,.016,.141,.912,0x8c897b)
    post(u-.34,.409,.482,.032,.099,.862,green)
    post(u,0,1.22,.894,.924,1.021,blacktop)
    post(u,-.381,1.222,.131,1.018,1.232,blacktop)
    post(u,.392,.861,.075,.771,.896,0xdbb472)
    if(i===1){
      post(u,0,1.167,.794,.968,2.09,0xefe1cb)
      post(u,0,1.174,.813,1.795,2.152,green)
      post(u,.387,.924,.035,1.116,1.658,0x333532)
      f.sign([u-.414,.425],[u+.414,.425],1.856,2.084,'餐具回收','',{fg:'#fff6da'})
    }
  }
}
const blacktop=0x393537

function teaSetting(f,x,z){
  column(f,x,z,.156,.774,.805,0x795037,16)
  column(f,x,z,.224,.805,.819,0xb3bdad,24)
  column(f,x-.011,z,.059,.819,.933,0xf9efe1,12,.081)
  column(f,x-.011,z,.082,.933,.951,0xf1dbc0,12,.034)
  column(f,x-.011,z,.017,.951,.963,brass,8)
  beam(f.k,f.q(x-.056,z,.858),f.q(x-.149,z,.933),.047,.05,0xf3e5c6,.027,.026)
  for(const m of signs){
    column(f,x+.123,z+.072*m,.042,.82,.835,maple,10,.053)
    column(f,x+.123,z+.072*m,.029,.835,.894,milk,10,.042)
    column(f,x+.123,z+.072*m,.035,.893,.895,0x934f25,10,.035,true)
  }
}

function suite(f,u,i){
  const {post}=f
  // No private-room photographs have been located. Repeat the oak,
  // celadon and linen of the public seating area. The print above the
  // sideboard is a render of the surrounding hills, cropped in three.
  const t=room(f,u,0)
  post(u,-6.982,7.041,.164,0,3.042,peach)
  post(u,-6.661,5.539,.447,0,.139,trim)
  post(u,-6.629,5.731,.501,.133,.844,0xc09668)
  post(u,-6.643,5.809,.545,.836,.895,0xd5c2aa,cream)
  for(let j=0;j<10;j++){
    const x=u+(j-4.5)*.568
    post(x,-6.376,.554,.032,.171,.797,j%2?0xd5ad83:0xcaa280)
    post(x+(j%2?-.173:.173),-6.353,.102,.017,.686,.696,brass)
  }
  for(const m of signs){
    const x=u+m*2.861
    post(x,-6.775,1.114,.214,.822,3.063,0xa76f54)
    for(let j=-4;j<5;j++)post(x+.117*j,-6.594,.053,.166,.886,2.911,maple)
    const side=room(t,3.416*m,-3.403,m*pi/2)
    side.post(0,.013,6.635,.063,.004,.15,trim)
    side.post(0,.009,6.633,.064,.153,.907,0x749778)
    side.post(0,.031,6.632,.082,.908,.947,maple)
    for(let j=-2;j<3;j++)side.post(j*1.332,.018,.041,.051,.934,2.873,maple)
    for(const j of signs){
      side.post(j*1.346,.043,1.023,.053,1.378,2.281,maple)
      side.post(j*1.346,.066,.961,.043,1.414,2.245,0xf9efd9)
      windPrint(side,j*1.346,.093,1.571,.87,.503,(i+1)*3+2+m+j)
    }
    const X=u+2.199*m
    column(f,X,-6.557,.081,.897,1.123,0x567d6e,11,.164)
    column(f,X,-6.557,.164,1.121,1.276,0x7e9e88,11,.067)
    for(const j of [-1,0,1]){
      const Y=1.598+.132*Math.sin(j+i*5),x=X+.127*j
      beam(f.k,f.q(X,-6.556,1.275),f.q(x,-6.497,Y),.011,.008,0x51683d)
      column(f,x,-6.497,.019,Y-.031,Y+.091,j?0xf8ddac:0xefe5be,7,.06)
    }
    post(u+3.284*m,-3.354,.283,6.771,2.892,3.084,maple)
    post(u+3.114*m,-3.354,.083,6.44,2.975,3.012,glint)
    t.diffuser(m*3.04,-3.541,2.96,.066,5.658,2.375,2.847,.245)
  }
  post(u,-6.85,3.877,.115,1.126,2.832,trim)
  post(u,-6.783,3.814,.051,1.154,2.804,0xf8ebd2)
  windPrint(t,0,-6.754,1.237,3.608,1.481,-2)
  for(const m of signs)post(u+.611*m,-6.733,.041,.064,1.155,2.805,trim)
  post(u,-6.466,6.532,.829,2.874,3.033,peach)
  for(const j of [-1,0,1]){
    column(f,u+j*1.323,-6.287,.086,2.844,2.877,glint,10,.098,true)
    f.diffuser(u+j*1.323,-6.182,2.84,.152,.152,2.279,2.703,.521)
  }
}

function wing(s,panes){
  // The student inspection mentions private rooms, but supplies no floor
  // plan. The screened west side and its dimensions are estimates.
  const f=room(s,-10.286,3.982,-pi/2)
  const {post,q,k}=f
  post(0,-3.466,21.13,6.944,3.025,3.313,0xf2efe6,0xebdace,0,true)
  post(0,0,21.126,.218,2.572,3.118,maple)
  const neck=10.56/3
  post(10.56,-3.551,.181,7.12,0,3.046,0xe2cbaa)
  for(let i=-1;i<2;i++){
    const u=i*neck*2
    suite(f,u,i)
    post(u-neck,-3.551,.181,7.12,0,3.046,0xe2cbaa)
    for(const m of signs){
      const x=u+m*2.059
      post(x,0,2.806,.21,.023,1.022,peach)
      post(x,0,2.806,.198,2.365,2.631,peach)
      post(x,.045,2.794,.246,.014,.127,trim)
      if(m===1){
        panes.push([q(x-1.392,.016,1.019),q(x+1.392,.016,1.019),q(x+1.392,.016,2.386),q(x-1.392,.016,2.386)])
        for(let j=0;j<17;j++)post(x-1.351+.166*j,.096,.043,.151,.983,2.38,maple)
      }else{
        post(x,0,2.81,.186,.92,2.387,peach)
        f.panel([x-1.375,.113],[x+1.375,.113],.009,2.657,'oakDeck',0xffe4ca)
        f.sign([x-.341,.126],[x+.341,.126],1.443,1.741,'包　间','',{bg:'#4e6f56',fg:'#fff4dd'})
      }
      post(u+.616*m,0,.115,.26,0,2.65,trim)
      roundDining(f,u+1.565*m,-3.28,0xe5c6a8,.221,'rice')
      teaSetting(f,u+1.565*m,-3.28)
      diffused(f,u+1.565*m,-3.28,.458,2.045)
      // Two sliding panels, parked against the inner wall.
      post(u+1.292*m,-.154,1.365,.093,.021,2.48,maple)
      post(u+1.292*m,-.212,1.204,.056,.204,2.298,0xe8d7b5)
      for(let j=0;j<5;j++)post(u+(.788+.248*j)*m,-.25,.026,.022,.207,2.307,peach)
      post(u+.724*m,-.26,.027,.058,.949,1.309,trim)
    }
    k.threshold(q(u,0),f.angle,1.129)
    k.passage('Wind · private room '+(2+i),q(u,1.577),q(u,-.561),q(u,-3.266))
  }
}

function greenBeds(s,x,z,w){
  const f=room(s,x,z)
  leafyDivider(f,0,0,w,.601)
  f.post(0,0,w+.023,.633,.402,.971,0x60a480)
  f.post(0,0,w+.037,.644,.794,.825,0xa2ca91)
  for(const m of signs)f.post(w*.465*m,0,.038,.641,.007,.704,0x437454)
}
export function seating(s,panes){
  const {post,q,k}=s
  // Install the planters first. The back tables fit around both them
  // and the open circulation lane to the booths on the west side.
  greenBeds(s,-5.681,4.991,2.011)
  greenBeds(s,-5.304,10.602,5.745)
  greenBeds(s,10.574,14.328,4.69)
  wing(s,panes)
  const wall=edge(s,[13.859,15.419],[-17.081,15.419])
  wall.panel(0,wall.w,.013,3.301,'oakDeck',.026,0xf9d9b4)
  wall.bar(.13,wall.w-.13,.03,.484,0x4f846f,.713,.028)
  wall.bar(.13,wall.w-.13,.473,.986,0x427058,.224,.028)
  for(let i=0;i<10;i++){
    const u=1.32+3.061*i
    wall.bar(u-.872,u+.872,1.422,2.545,0xefe6cf,.036,.064)
    windPrint(wall.l,u,.103,1.527,1.521,.913,i)
    diffused(wall.l,u,1.076,.268,2.211)
  }
  // The nearest column, paired tables, circular booths and arcade fins
  // are common anchors between the two photographs.
  pillar(s,-.945,4.629)
  pillar(s,8.069,4.646,false)
  pillar(s,-.945,12.328)
  pillar(s,8.069,12.328,false)
  paired(s,-.267,1.747)
  post(.094,3.568,.696,.728,.717,.776,maple,milk,0,true)
  column(s,.094,3.568,.063,.027,.72,foot,10)
  for(const m of signs){
    const a=m>0?0:pi
    diningChair(s,.094,3.568+.611*m,a,true)
    dinerSeat(s,.094,3.568+.611*m,a,'rice',.404,.776,.459)
  }
  divider(s,3.405,.367,4.275)
  divider(s,5.443,2.239,3.744,pi/2)
  fins(room(s,5.424,2.281,pi/2),0,0,3.62,.91,2.935,7)
  for(const x of [2.328,4.231])for(const z of [1.31,3.559]){
    if(x<3&&z>2)continue
    const f=room(s,x,z)
    post(x,z,1.398,.764,.713,.763,0x885c3c,milk,0,true)
    for(const m of signs){
      column(f,m*.358,0,.054,.028,.732,foot,9)
      column(f,m*.358,0,.229,.005,.039,foot,12)
      for(const d of signs){
        if(z<2&&d===-1)continue
        const v=d*.604,t=d>0?0:pi
        diningChair(f,m*.33,v,t,false)
        dinerSeat(f,m*.33,v,t,'rice',.394,.763,.459)
      }
    }
  }
  booth(s,2.281,5.014,0)
  booth(s,2.134,10.933,pi)
  for(const z of [7.768,13.26])paired(s,2.097,z,false)
  for(const z of [6.606,8.819,10.987,13.305])paired(s,4.917,z,z>11)
  disposal(s,7.133,4.974)
  for(const z of [4.822,9.98]){
    divider(s,10.301,z,3.228)
    fins(s,10.301,z,2.541,.924,2.916)
    diffused(s,10.302,z+.382,.322,2.283)
  }
  for(const z of [1.017,3.333])for(const x of [6.914,9.241]){
    if(z>3&&x<8)continue
    paired(s,x,z,true)
  }
  for(const z of [6.665,8.902,11.874])for(const x of [8.402,10.445,12.284]){
    if(z>11&&x<9)continue
    mealTable(s,x,z,z>7?0xf0ebdd:maple,0xfffbef,0,2,'rice')
  }
  for(const z of [4.617,7.089,9.251,11.928,13.911]){
    for(const x of [-7.46,-5.199,-2.932]){
      if(z<5.1&&x< -4||z>13&&x< -6)continue
      mealTable(s,x,z,z<9?0xe5d8bd:maple,milk,0,2,'rice')
    }
  }
  for(const z of [.491,2.593,4.631])paired(s,-7.598,z)
  for(const z of [-5.931,-3.56,-1.498])mealTable(s,-7.55,z,maple,cream,0,2,'rice')
  for(const x of [-7.271,-4.947,-2.844])diffused(s,x,8.1,.273,2.075)
  for(const x of [8.632,12.361])diffused(s,x,1.126,.331,2.012)
  for(const z of [7.358,11.962])diffused(s,5.058,z,.344,2.17)
  k.passage('Wind · main cross aisle',q(-1.793,.246),q(-1.793,5.511),q(-1.793,13.833))
  k.passage('Wind · paired tables to rear booths',q(.832,.029),q(.832,3.69),q(.477,5.764),q(.423,12.74))
  k.passage('Wind · return aisle',q(5.968,-.501),q(5.968,3.289),q(5.968,11.832))
  k.passage('Wind · window aisle',q(11.474,3.463),q(12.284,3.463),q(12.284,5.347),q(13.412,5.469),q(13.412,13.815))
}
