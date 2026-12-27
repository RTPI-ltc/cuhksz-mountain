// Tables around the panorama are located from the individual pedestals.
// Circular booths and the sorting station are also visible from the rear
// in the university restaurant directory, August 2026 photograph.
import {arc,pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {windPrint} from './wind-prints.js'
import {chair,dinerSeat,leafyDivider,mealTable,roundDining} from './hall-furniture.js'

const maple=0xc19b6d,brass=0xba9555,peach=0xcfa784,trim=0x382626,green=0x50a37c,cream=0xeeead9
const glint=0xffedbf,foot=0x322d29

// Shallow bowed ash plywood, two steering uprights and four exposed
// fasteners. Keep a single UV span around the whole bent back.
function diningChair(s,x,z,angle,white){
  const f=room(s,x,z,angle),{k,post,q}=f
  const wood=white?0xf0ece1:maple
  for(const i of signs)for(const m of signs){
    beam(k,q(.192*i,.204*m,.009),q(i*.166,m*.163,.42),.029,.032,maple,.041,.045)
    if(m>0){
      beam(k,q(.164*i,.155,.402),q(.191*i,.245,.804),.031,.041,maple)
      for(const y of [.665,.726])post(.187*i,.244+(y-.71)*.232,.018,.019,y,y+.017,0xfff3dc)
    }
  }
  post(0,-.009,.403,.402,.377,.419,maple,wood)
  post(0,-.008,.397,.411,.419,.44,wood)
  if(!white)f.patch(0,-.008,.396,.41,'windAsh',.442)
  post(0,.196,.081,.004,.385,.414,0xeee8d9)
  for(let j=-3;j<=3;j++)post(j*.007,.199,j%2?.004:.002,.002,.39,.407,0x6c645f)
  const p=(u,v,h)=>q(.219*u,v-.063*u*u,h)
  for(let j=0;j<6;j++){
    const a=j/3-1,b=a+1/3
    const y=u=>.797-.015*Math.cos(2.26*u)
    const pts=t=>[p(t,.206,.638),p(t,.243,y(t)),p(t,.268,y(t)),p(t,.232,.638)]
    const L=pts(a),R=pts(b)
    for(let i=0;i<4;i++){
      const corners=[L[i],L[(i+1)%4],R[(i+1)%4],R[i]]
      if(white||i%2===1)k.quad(...corners,i===1?0xe7c6a4:wood)
      else{
        const u=j/12+x*.383,v=u+1/12,y=z*.091,h=y+(i?.412:-.42)
        k.art.put('windAsh',corners,[[u,y],[u,h],[v,h],[v,y]])
      }
    }
    if(!j)k.quad(...L,wood)
    if(j===5)k.quad(...R.reverse(),wood)
  }
}
function stoneTable(f,u=0,y=.753){
  f.post(u,0,.612,.748,y-.048,y-.004,0xbe9466,0xe6cead,0,true)
  f.post(u,0,.611,.747,y-.017,y-.002,0xedddca)
  f.patch(u,0,.61,.746,'whiteQuartz',y)
}
function paired(s,x,z,white=false,angle=0){
  const f=room(s,x,z,angle),{post}=f
  s.k.span?.(s,'dining',x,z,1.236,1.766,angle)
  for(const m of signs){
    const u=m*.31
    stoneTable(f,u)
    column(f,u,0,.055,.033,.705,0x383636,9)
    column(f,u,0,.233,.006,.038,foot,13,.227)
    for(const j of signs){
      const v=j*(.619+.022*Math.cos(x+z+u+j))
      const a=(j===1?0:pi)+.043*Math.cos(x+u*5+j)
      diningChair(f,u,v,a,white)
      dinerSeat(f,u,v,a,'rice',Math.abs(v)-.169,.754,.442)
    }
  }
  const corner=x<0?-.562:.068,end=x<0?-.311:.318
  post(corner,end,.093,.094,.754,.757,0x693058)
  post(corner-.006,end-.011,.046,.042,.757,.759,cream)
  for(let i=0;i<4;i++)post(corner-.021+i*.011,end-.013,.005,.025,.759,.76,trim)
  if(x<0){
    post(.223,.123,.203,.113,.753,.833,0xf5e2b7,cream)
    post(.223,.123,.124,.02,.833,.879,milk)
    post(.211,.088,.095,.064,.836,.846,0xe9e4d9)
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
// Wide silk skirt and small brass ferrule inside each metal half-ring.
function lantern(f,x,z,r,y){
  const {q,k}=f
  column(f,x,z,.076,3.079,3.146,brass,10)
  column(f,x,z,r*.367,y+.029,y+.356,0xfff4d7,20,r,true)
  column(f,x,z,r*.382,y,y+.039,0xcfa570,20,r*.328,true)
  column(f,x,z,r*.248,y-.011,y+.001,glint,13,r*.248,true)
  for(let j=0;j<10;j++){
    const a=j*pi/5,c=r*Math.cos(a),v=r*Math.sin(a)
    beam(k,q(x+.363*c,z+.363*v,y+.023),q(x+c,z+v,y+.355),.006,.007,0xe6ce9f)
    if(j%2===0)beam(k,q(x+c,z+v,y+.355),q(x,z,3.099),.009,.007,0x936938)
  }
  f.diffuser(x,z,y-.016,r*.43,r*.43,2.446,y-.032,.899)
}
function hourglass(f,x,z,h=2.202){
  column(f,x,z,.012,h+.367,3.184,foot,7)
  column(f,x,z,.069,3.11,3.178,foot,8)
  column(f,x,z,.23,h,h+.23,glint,10,.063,true)
  column(f,x,z,.064,h+.209,h+.239,brass,9)
  column(f,x,z,.064,h+.239,h+.446,glint,10,.178,true)
  f.diffuser(x,z,h-.017,.224,.223,1.726,h-.125,.697)
}
function booth(s,x,z,a){
  const f=room(s,x,z,a),{post,q}=f
  const L=.014,R=pi-.014
  curved(f,0,0,1.133,.497,0,.121,L,R,trim)
  curved(f,0,0,1.185,.564,.118,.416,L,R,0xcda882)
  curved(f,0,0,1.098,.491,.383,.456,L,R,0xf1d8c3)
  curved(f,0,0,1.185,.101,.409,.925,L,R,0xdab99c)
  curved(f,0,0,1.087,.095,.436,.875,L,R,0xf4dfc8)
  curved(f,0,0,1.191,.033,.695,.842,L,R,green)
  curved(f,0,0,1.171,.047,3.062,3.144,L,R,metal)
  for(let j=0;j<19;j++){
    const a=L+(R-L)*j/18,x=Math.cos(a),z=Math.sin(a)
    column(f,x*1.141,z*1.141,j%6?.011:.022,.911,3.072,0xc3b9a9,6)
    column(f,x*1.141,z*1.141,.029,.916,.946,metal,6)
    if(j%2)post(.991*x,z*.991,.012,.011,.456,.875,0xccaa91)
  }
  for(const m of signs){
    post(1.134*m,.016,.134,.047,.007,.927,peach)
    post(.852*m,.029,.426,.063,.106,.414,0xc39676)
    post(.641*m,.017,.036,.061,.116,.418,0xbb9275)
    const v=m*.309
    diningChair(f,v,-.712,pi+.181*m,false)
    dinerSeat(f,v,-.712,pi+.181*m,'rice',.548,.766,.442)
  }
  column(f,0,0,.548,.713,.766,0xb89379,28,.548,true)
  // The polished round top has a warm stone finish and a small QR mark.
  const ring=arc(0,0,.547,.547,0,pi*2,28)
  f.k.art.floor('whiteQuartz',ring.map(([u,v])=>q(u,v,.768)),ring,0xdcae93,false)
  post(.421,-.09,.064,.066,.769,.771,0x813554)
  column(f,0,0,.109,.029,.719,foot,10)
  column(f,0,0,.303,.001,.041,foot,12)
  lantern(f,a?-.036:-.137,.147,.624,2.063)
}
function pillar(s,x,z,arrow=true){
  const f=room(s,x,z)
  f.post(0,0,.854,.889,.011,3.194,peach)
  f.post(0,0,.869,.896,.018,.089,frame)
  f.post(0,0,.902,.922,3.031,3.162,frame)
  for(const j of signs)for(const m of signs)f.post(.351*j,.443*m,.017,.014,.071,3.066,trim)
  for(const j of [0,1]){
    const g=room(f,0,0,j*pi),{post,q,k}=g
    if(arrow){
      for(const d of signs)post(d*.053,.458,.011,.019,1.342,2.543,brass)
      for(const h of [1.339,2.53])column(g,0,.481,.053,h,h+.048,brass,10)
      for(const y of [1.548,2.137]){
        const p=(i,r,z)=>q(r*Math.cos(i*pi/12),z,y+r*Math.sin(i*pi/12))
        for(const r of [.165,.199]){
          for(let i=0;i<24;i++)beam(k,p(i,r,.477),p(i+1,r,.477),.007,.007,0xffe8ac)
        }
        for(let i=0;i<24;i++){
          beam(k,p(i,.078,.483),p(i,.197,.477),.006,.007,0xffdfa3)
          k.triangle(q(0,.501,y),p(i,.083,.501),p(i+1,.083,.501),0xe5ae45)
          k.quad(p(i,.08,.5),p(i+1,.08,.5),p(i+1,.109,.496),p(i,.109,.496),0xfff5a8)
        }
        g.diffuser(0,.51,y,.123,.081,1.391,y-.099,.771)
      }
    }
    const side=(j?-1:1)*(arrow?1:-1)
    const h=1.793
    post(0,.544,.531,.048,h-.1,h+.099,0x738226)
    g.sign([-.252,.573],[.252,.573],h-.091,h+.087,'餐具回收','Tableware Recycling',{fg:'#fff078',font:'800'})
    for(const w of [.522,.568])k.triangle(q(.264*side,w,h-.153),q(.412*side,w,h),q(.264*side,w,h+.153),0x738226)
    for(const m of signs){
      beam(k,q(.268*side,.548,h+m*.148),q(.411*side,.548,h),.047,.017,0x738226)
      beam(k,q(.291*side,.574,h+m*.034),q(.339*side,.574,h),.009,.012,0xffde68)
    }
  }
}
function disposal(s,x,z){
  // The hutch and the black quartz worktops run parallel to the long
  // aisle. The microwave faces the low divider, behind the cash desk.
  const f=room(s,x,z,pi/2),{post}=f
  for(const [u,w] of [[-1.893,1.176],[-.676,1.218],[.496,1.094],[1.697,1.303]]){
    post(u,0,w-.026,.649,0,.105,frame)
    post(u,0,w-.012,.656,.093,.912,cream)
    post(u,.327,w-.081,.023,.155,.747,0x5aa385)
    post(u,.357,.019,.016,.141,.743,0x378068)
    post(u,0,w,.747,.905,.984,0x242526,blacktop)
    post(u,-.323,w,.093,.98,1.119,blacktop)
    post(u,.342,w-.064,.028,.739,.905,0xd5af62)
    post(u,.362,.203,.016,.838,.862,0x493f32)
    for(const d of signs)for(let j=-4;j<=4;j++)
      post(u+d*.248,.343,.263,.015,.203+.029*(j+4),.209+.029*(j+4),0x388169)
    if(u< -1){
      post(u,.001,.632,.37,.986,1.336,0xeae8dc)
      post(u,.197,.574,.043,1.008,1.316,0x25282c)
      post(u+.258,.216,.071,.028,1.01,1.328,0xebe3d0)
      for(const y of [1.079,1.253])post(u+.258,.232,.032,.019,y,y+.031,0xbcbdb1)
    }else if(u===-.676){
      post(u,0,w,.657,.965,1.988,0xffeee1)
      post(u,0,w+.014,.671,1.782,2.109,0x519c77)
      post(u,.33,.991,.027,1.109,1.682,0x3d3c36)
      for(const d of signs)post(u,.352,.962,.039,1.377+.214*d,1.402+.214*d,0x726b5d)
      f.sign([u-.492,.347],[u+.492,.347],1.821,2.069,'餐具回收','Tableware Recycling',{fg:'#fff6da'})
      f.sign([u-w/2-.013,-.292],[u-w/2-.013,.292],1.817,2.096,'餐具回收','Tray Return',{fg:'#fff6da'})
    }else if(u<1){
      for(let i=0;i<6;i++)post(u,0,.497,.391,.985+i*.014,.997+i*.014,0xddd1b5)
    }
  }
  // Low return at the first end of the sorting counter.
  post(-2.533,-.473,.103,1.368,.012,1.104,0xd6b393)
  post(-2.529,-.471,.121,1.381,.126,.602,0x60a987)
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
  pillar(s,-.921,4.348)
  pillar(s,8.189,4.359,false)
  pillar(s,-.921,12.912)
  pillar(s,8.189,12.912,false)
  paired(s,-.241,1.834)
  post(.094,3.568,.696,.728,.717,.776,maple,milk,0,true)
  column(s,.094,3.568,.063,.027,.72,foot,10)
  for(const m of signs){
    const a=m>0?0:pi
    diningChair(s,.094,3.568+.611*m,a,false)
    dinerSeat(s,.094,3.568+.611*m,a,'rice',.404,.776,.459)
  }
  divider(s,3.34,.332,4.138)
  divider(s,5.443,2.272,3.674,pi/2)
  fins(room(s,5.44,2.25,pi/2),0,0,3.554,.775,2.986,7)
  for(const x of [2.328,4.231])for(const z of [1.31,3.559]){
    if(x<3&&z>2)continue
    const f=room(s,x,z)
    stoneTable(f,-.31,.763)
    stoneTable(f,.31,.763)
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
  booth(s,2.192,5.082,0)
  booth(s,2.197,10.838,pi)
  for(const z of [7.983,13.391])paired(s,2.177,z)
  for(const z of [6.358,8.617,10.921,14.111])paired(s,4.917,z)
  disposal(s,7.359,4.51)
  for(const z of [6.501,11.669]){
    divider(s,10.603,z,3.437)
    for(let i=0;i<15;i++)post(9.054+i*.221,z,.029,.034,.906,3.114,0xbbad98)
    post(10.602,z,3.248,.087,3.053,3.121,metal)
    hourglass(s,10.53,z+.55,2.136)
    hourglass(s,10.53,z-.552,2.111)
  }
  for(const z of [1.086,3.331])paired(s,9.419,z)
  for(const z of [5.319,7.469,9.518,12.694])for(const x of z>12?[9.545,11.784]:[8.553,10.631,12.174]){
    if(z<8&&x>11||z<6&&x<10)continue
    paired(s,x,z)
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
  for(const x of [1.434,2.931,8.687])hourglass(s,x,8.354,2.216)
  k.passage('Wind · main cross aisle',q(-1.793,.246),q(-1.793,5.511),q(-1.793,13.833))
  k.passage('Wind · paired tables to rear booths',q(.832,.029),q(.832,3.69),q(.477,5.764),q(.423,12.74))
  k.passage('Wind · return aisle',q(5.968,-.501),q(5.968,3.289),q(5.968,11.832))
  k.passage('Wind · window aisle',q(11.474,2.754),q(12.284,2.754),q(12.284,5.129),q(13.412,5.159),q(13.412,13.815))
}
