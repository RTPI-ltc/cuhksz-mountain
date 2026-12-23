// The first two conference rooms in the western wing have different
// seating arrangements. VR 139 looks along a single table, VR 140
// across a ring. Positions in this wing are inferred from the floor plan.
import {edge,metal,frame,milk} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pi,signs} from './site.js'
import {column,beam} from './spatial.js'
import {pot,analogClock} from './sports-fixtures.js'

const oak=0xd39546,amber=0xcca262,russet=0x915021,ivory=0xfbeaca
const X=687.029,Z=-127.796,r=4.752,d=3.726,top=3.693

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

function highChair(s,x,z,a){
  const f=room(s,x,z,a),{post,k,q}=f
  column(f,0,0,.048,.053,.411,metal)
  for(let i=0;i<5;i++){
    const t=i*pi*.4,Z=.254*Math.cos(t),X=.254*Math.sin(t)
    beam(k,q(0,0,.111),q(X,Z,.069),.047,.032,metal)
    post(X,Z,.051,.068,.013,.078,ink)
  }
  post(0,0,.526,.461,.383,.473,0xcaab83)
  post(0,-.023,.511,.456,.462,.545,ivory)
  beam(k,q(0,.189,.466),q(0,.311,1.162),.527,.127,ivory)
  post(0,.222,.499,.109,.902,1.082,0xe8cfac)
  for(const m of signs){
    post(m*.25,.067,.044,.053,.394,.676,metal)
    post(m*.263,.013,.064,.352,.674,.718,ivory)
  }
}

function rim(s,x,z,a,b,A,B,h,H,c,n=56){
  const {k,q}=s
  const p=(j,y,u,v)=>q(x+Math.cos(j*pi*2/n)*u,z+Math.sin(j*pi*2/n)*v,y)
  for(let i=0;i<n;i++){
    const a0=p(i,h,a,b),a1=p(i+1,h,a,b),b0=p(i,h,A,B),b1=p(i+1,h,A,B)
    const c0=p(i,H,a,b),c1=p(i+1,H,a,b),d0=p(i,H,A,B),d1=p(i+1,H,A,B)
    k.quad(a0,a1,b1,b0,c)
    k.quad(c0,c1,d1,d0,c)
    k.quad(b0,b1,d1,d0,c)
    k.quad(a0,a1,c1,c0,c)
  }
}

function boardroom(base,floor){
  const round=floor!==0,id=round?'203':'102',s=room(base,X,Z,0,floor)
  const {post,patch,k,q}=s
  const wood=round?0xc89659:0xb3742e,trim=round?0xe4b266:0xbd7026
  patch(0,0,r*2,d*2,'carpet',.042,0xf2e8e2)
  for(const m of signs){
    post(0,d*m,2*r+.23,.246,.006,4.463,wood)
    const e=edge(s,[-r*m,d*m],[r*m,d*m])
    e.panel(0,e.w,.113,top,'maple',-.14,round?0xffddb8:0xf0ac64)
    e.bar(0,e.w,.052,.139,frame,.055,-.166)
    e.bar(0,e.w,top-.251,top-.069,trim,.061,-.208)
    for(let i=0;i<4;i++){
      post(-3.574+2.382*i,3.133*m,.123,.121,top-.105,top-.028,milk,milk,0,true)
      s.diffuser(-3.574+2.382*i,3.191*m,top-.137,.132,.131,2.471,3.551,1.257)
    }
    if(m===-1)analogClock(edge(s,[-r,-d+.197],[r,-d+.197]),4.697,2.634)
  }
  const entrance=edge(s,[r,d],[r,-d])
  const door=1.391,a=door-.956,b=door+.956
  entrance.bar(0,a,0,4.483,trim,.192,-.102)
  entrance.bar(b,2*d,0,4.483,wood,.192,-.102)
  entrance.bar(a,b,2.674,4.489,wood,.192,-.102,wood,true)
  entrance.bar(a-.059,b+.059,2.572,2.719,russet,.28,-.133)
  for(const u of [a,b]){
    entrance.bar(u-.049,u+.051,.003,2.638,russet,.306,-.166)
    entrance.bar(u-.036,u+.035,.069,2.551,trim,.902,-.883)
  }
  entrance.sign(2.677,3.448,1.334,1.781,id+' 会议室','CONFERENCE ROOM',{bg:'#825734',fg:'#ffeccc'},.12)
  const rear=edge(s,[r-.139,-d],[r-.139,d])
  rear.panel(.105,d*2-b-.021,.089,top,'maple',.024,round?0xffdb9d:0xedb576)
  plaque(rear,d-.394,2.262,.899)
  k.threshold(q(r,d-door,.042),s.angle-pi/2,1.743)
  k.passage('Conference II · '+id+' entry',q(7.174,d-door,.006),q(r,d-door,.014),
    q(3.416,d-door,.043),q(2.677,d-1.032,.042))
  const far=edge(s,[-r,-d],[-r,d])
  far.bar(0,far.w,2.917,4.427,white,.175,-.073)
  far.bar(0,far.w,.009,.577,wood,.176,-.074)
  // The inner panes look back into the room. Orient their surface
  // normals towards the table so they reflect the interior.
  edge(s,[-r,d],[-r,-d]).pane(.018,far.w-.031,.586,2.931,0xd0e0dd,.124,5)
  for(let i=0;i<=6;i++)far.bar(far.w*i/6-.031,far.w*i/6+.04,.407,2.974,metal,.14,-.224)
  for(const u of round?[.102,4.11]:[.135,1.302,5.693])
    far.panel(u,u+1.076,.548,2.92,'maple',-.146,0xf1ce9b)
  pot(s,-4.094,-2.867,.671)
  pot(s,-4.014,2.876,.743)
  post(0,0,2*r,2*d,top,top+.143,round?0xf4e5cb:0x905d31,milk,0,true)
  if(round){
    // Oval cove, carpeted centre, pale conference chairs.
    rim(s,0,0,3.951,2.892,4.667,3.637,top-.204,top-.053,0xf0dbb4)
    rim(s,0,0,3.824,2.776,4.003,2.973,top-.087,top-.018,0xffefc3)
    for(let j=0;j<10;j++){
      const z=Math.sin(j*pi/5)*2.674,x=Math.cos(j*pi/5)*3.691
      s.diffuser(x,z,top-.238,.662,.205,2.934,3.512,1.17)
    }
    rim(s,0,0,2.039,1.341,2.671,1.869,.057,.776,trim)
    rim(s,0,0,1.909,1.177,2.814,2.011,.743,.822,oak)
    rim(s,0,0,1.933,1.207,2.002,1.29,.821,.91,amber)
    for(let i=0;i<18;i++){
      const t=i*pi/9,x=Math.cos(t)*3.224,z=Math.sin(t)*2.427
      highChair(s,x,z,Math.atan2(-x,z))
      post(x*.742,z*.72,.182,.061,.818,.847,ink,metal,t)
    }
  }else{
    for(let i=0;i<38;i++)post((i-18.5)*.247,0,.137,7.269,top-.12,top+.019,oak)
    for(const u of [-3.703,-1.23,1.223,3.691])for(const v of [-1.754,1.76]){
      post(u,v,.138,2.115,top-.15,top-.112,0xfff4d9,milk,0,true)
      s.diffuser(u,v,top-.167,.109,2.128,3.092,3.49,1.257)
    }
    post(0,0,6.99,1.522,.046,.78,trim)
    post(0,0,7.281,1.735,.756,.839,oak)
    post(0,0,7.139,.155,.84,.854,metal,ink)
    for(let j=0;j<8;j++){
      const x=(j-3.5)*.856
      for(const m of signs)highChair(s,x,1.217*m,m===1?0:pi)
      post(x,0,.248,.148,.855,.863,milk)
      post(x,0,.084,.137,.865,.892,ink)
    }
    for(const m of signs)highChair(s,m*4.051,0,pi/2*-m)
  }
  post(.346,0,.532,.369,top-.371,top-.218,0x353532,metal,0,true)
  post(.341,.027,.067,.073,top-.249,top+.004,metal)
  post(.621,0,.08,.163,top-.359,top-.261,0x425775)
  k.flush('Conference II · '+id+' recessed lights and board table')
}

export function boards(s){
  boardroom(s,0)
  boardroom(s,4.8)
}
