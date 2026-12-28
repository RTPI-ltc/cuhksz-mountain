// Examined in the four directions of university panorama 153. Tables
// have a long brown undercloth and a separate linen square on top.
import {room} from './community-rooms.js'
import {pi,arc,signs} from './site.js'
import {edge,metal,milk,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {dinerSeat} from './hall-furniture.js'
import {register} from './retail-counter.js'
import {handoff,attendant} from './handoff.js'
import {poster} from './poster-art.js'

const linen=0xfff5e0,bronze=0x936b40,cocoa=0x59402f,walnut=0x754e2b,
  silver=0xb5b1a4,brass=0xb89663,black=0x282324,ivory=0xffefc3
function cover(s,w,d){
  const {post,q,k}=s
  post(0,0,.169,.171,.012,.741,cocoa)
  post(0,0,w*.724,.451,.007,.046,black)
  post(0,0,w-.132,d-.119,.712,.763,walnut,linen,0,true)
  k.art.contact(s,0,0,w,d,0,.628)
  // Alternate inward and outward folds extend below the top cloth.
  let prev
  for(let j=0;j<=48;j++){
    const t=j*pi/24,X=Math.cos(t),Z=Math.sin(t)
    const check=j%2?.976:1.008
    const p=(y,r)=>q(Math.sign(X)*Math.abs(X)**.448*w*.5*r,
      Math.sign(Z)*Math.abs(Z)**.448*d*.5*r,y)
    const next=[p(.762,1),p(.582,1.034),p(.064+.036*Math.sin(5*t),1.102*check)]
    if(prev)for(let i=0;i<2;i++)
      k.quad(prev[i],next[i],next[i+1],prev[i+1],i?(j%2?0x675239:0x765b41):0xd3b989)
    prev=next
  }
  const rim=(a,b,h)=>q(a*w/2,b*d/2,h)
  for(const j of signs){
    const edge=(u,n=0)=>rim(u,j*(1+(.057+.021*Math.cos(9*u))*n),.768-n*(.171+.018*Math.sin(u*10)+.109*u*u))
    const end=(u,n=0)=>rim(j*(1+.052*n),u,.768-n*(.189+.071*u*u))
    for(let i=-5;i<5;i++){
      const v=i/5,V=v+.2
      for(const fn of [edge,end])k.quad(fn(v),fn(V),fn(V,1),fn(v,1),i%3?0xf8e4bd:0xf0d9b8)
    }
    k.quad(rim(-1,j,.768),rim(1,j,.768),rim(1,0,.77),rim(-1,0,.77),linen)
    for(const m of signs){
      k.triangle(edge(m),edge(m,1),rim(m*1.031,j*1.04,.409),0xf1ddba)
      k.triangle(end(m),end(m,1),rim(m*1.031,j*1.04,.409),0xfff2ce)
    }
  }
}
// Rounded, flared back and tapered legs of the brown upholstered chair.
function upholstery(t,x,z,a){
  const s=room(t,x,z,a),{q,k}=s
  k.art.contact(s,0,0,.512,.525,0,.567)
  for(const m of signs)for(const n of signs)
    beam(k,q(m*.201,n*.205,.007),q(m*.147,n*.158,.426),.029,.035,0x774323,.053,.055)
  const seat=arc(0,0,.238,.214,0,pi*2,18)
  s.base(seat,.398,.448,0x65331c,0x8b5034,true)
  const p=(j,h,d=0)=>{
    const u=j/5
    return q(u*(.209+.045*h),.212+.075*h-.105*u*u+d,.427+.414*h-.042*h*u**4)
  }
  for(let j=-5;j<5;j++){
    const f=j+1
    k.quad(p(j,0),p(f,0),p(f,1),p(j,1),0x70402c)
    k.quad(p(f,0,.029),p(j,0,.029),p(j,1,.029),p(f,1,.029),0x653824)
    k.quad(p(j,1),p(f,1),p(f,1,.029),p(j,1,.029),0x936448)
    beam(k,p(j,1,.016),p(f,1,.016),.033,.013,0x895634)
  }
  for(const m of signs)k.quad(p(m*5,0),p(m*5,0,.029),p(m*5,1,.029),p(m*5,1),0x7d492b)
}

function setting(s,x,z,yaw,w=.866,d=.846,pairs=1){
  const t=room(s,x,z,yaw),{post,q,k}=t
  cover(t,w,d)
  for(const m of signs)for(let i=0;i<pairs;i++){
    const u=(i-(pairs-1)*.5)*.679,v=d/2-.196
    const side=m*(d/2+.213),a=m>0?0:pi
    upholstery(t,u,side,a)
    dinerSeat(t,u,side,a,'plate',.409,.795)
    const g=room(t,u,v*m,a)
    column(g,0,0,.149,.769,.782,0xc7aa81,20,.158)
    column(g,0,0,.157,.782,.79,milk,20,.149)
    column(g,0,0,.139,.79,.796,0xe9dcc5,18)
    column(g,0,0,.122,.796,.798,0xfff7e6,18)
    // Folded napkin, knife, fork and an inverted tumbler.
    g.post(-.019,.007,.079,.181,.798,.806,0xd4c4a8,linen,-.308,true)
    for(const j of signs){
      const X=.179*j
      g.post(X,.048,.011,.141,.769,.781,metal,silver)
      g.post(X,-.047,j===1?.018:.024,.055,.769,.775,silver,milk)
      if(j<0)for(let n=-1;n<=1;n++)g.post(X+n*.008,-.092,.004,.041,.769,.775,metal)
    }
    column(g,.132,-.183,.029,.77,.852,0xb99869,11,.038)
    column(g,.132,-.183,.041,.852,.858,milk,12)
    column(g,.132,-.183,.035,.857,.86,0xa78864,12)
  }
  column(t,0,0,.048,.768,.799,0x958777,12)
  column(t,0,0,.032,.799,.932,0xafaa88,12,.025)
  for(let i=0;i<3;i++){
    const b=.022*(i-1),a=.982+i*.022
    beam(k,q(0,0,.911),q(b,.018*Math.cos(i*2.104),a),.006,.006,0x405832)
    for(let j=0;j<5;j++){
      const c=j*2*pi/5
      column(t,b+.016*Math.cos(c),.016*Math.sin(c),.009,a-.008,a+.018,0xb44448,6,.014)
    }
    column(t,b,0,.012,a,a+.025,0xffc2a1,6)
  }
}

export function ristorante(s){
  // The first two tables face one another across their short dimension.
  setting(s,-1.293,-1.291,pi/2+.016,1.56,.868,2)
  setting(s,-3.584,-1.324,pi/2-.044,1.539,.997,2)
  setting(s,-7.059,-.923,pi/2+.052)
  setting(s,-9.398,-1.252,-.163)
  setting(s,.363,-2.96,-.038,.734,.731)
  setting(s,3.131,-2.705,-.132,.883,.871)
  setting(s,3.192,-4.642,-.136,.778,.772)
  setting(s,1.216,2.009,-.157,.851,.898)
  setting(s,1.117,4.582,.042,.798,.833)
  // Small framed pictures above the linen tables. They use original
  // drawn still lifes, not crops from university photographs.
  for(const [ax,az,bx,bz,j] of [[-4.213,-2.276,-3.606,-2.276,2],[-3.401,-2.274,-2.881,-2.274,3],
      [3.892,-4.882,3.892,-4.158,4],[1.483,5.813,.697,5.813,1],
      [-7.727,1.054,-8.175,1.054,2],[-10.217,-.289,-10.217,-1.037,5]]){
    const e=edge(s,[ax,az],[bx,bz]),pt=(x,h)=>e.l.q(x,.073,h)
    const d=e.w>.718?.719:.626
    e.bar(0,e.w,1.598,1.598+d,bronze,.053)
    e.bar(.016,e.w-.016,1.616,1.578+d,linen,.063)
    poster(s,pt(.073,1.677),pt(e.w-.073,1.677),pt(e.w-.073,1.512+d),pt(.073,1.512+d),j)
  }
}

function bottle(s,x,z,h,shade,r=.043){
  column(s,x,z,r,h,h+.172,shade,8)
  column(s,x,z,r*.99,h+.167,h+.201,shade,8,r*.436)
  column(s,x,z,.015,h+.195,h+.263,shade,8)
  column(s,x,z,r*1.031,h+.033,h+.127,0xeed8a4,8)
  column(s,x,z,.019,h+.249,h+.278,r>.042?0x97271b:bronze,8)
}

function backBar(s){
  const {post,q,k}=s
  const f=edge(s,[.167,-1.743],[4.643,-1.743])
  post(2.473,-1.897,4.801,.306,-.054,3.085,0x604327)
  post(2.537,-1.641,4.932,.473,.005,.915,cocoa)
  post(2.527,-1.632,4.978,.511,.893,.951,black,0xc4a87f)
  // Three tiers of square bottle niches with individual brass downlights.
  for(let j=0;j<=3;j++){
    const y=1.602+.409*j
    post(2.217,-1.556,3.586,.398,y,y+.037,walnut,bronze,0,true)
    post(2.216,-1.352,3.591,.032,y,y+.027,0xcba573)
    if(j===3)break
    for(let i=0;i<8;i++){
      const x=.453+i*.442
      post(x,-1.545,.031,.389,y+.026,y+.462,walnut)
      if(i===1&&j===0||i===5&&j===1)continue
      if(i===4&&j===2||i===0&&j===1){
        column(s,x+.216,-1.568,.067,y+.034,y+.279,ivory,11,.091)
        column(s,x+.216,-1.568,.049,y+.268,y+.331,linen,11)
      }else for(let g=0;g<(j+i)%3+1;g++){
        bottle(s,x+.122+g*.104,-1.504,y+.043,[0x34281d,0x526039,0x451a15][(i+j+g)%3],.039+.007*(g%2))
      }
      s.diffuser(x+.225,-1.475,y+.421,.104,.059,1.238,.697,.859)
      k.art.batten(q(x+.218,-1.425,y+.411),.09,s.angle+pi/2,.566,1.941)
    }
    post(4.01,-1.549,.041,.394,y+.021,y+.464,walnut)
    k.art.batten(q(2.233,-1.343,y+.416),3.394,s.angle+pi/2,.478,1.07)
  }
  // Blackboard beside the shelf. Only the legible heading is written.
  f.bar(3.911,4.652,1.632,2.642,bronze,.084,.19)
  f.bar(3.937,4.631,1.654,2.621,0x241713,.013,.281)
  f.sign(3.968,4.607,2.389,2.551,'单人简餐','',{fg:'#ffdaa3',serif:true},.301)
  for(let j=0;j<8;j++)f.bar(4.019,4.53-j%3*.04,1.922+j*.056,1.93+j*.056,0xd5ab75,.012,.298)
  for(let j=0;j<3;j++)f.bar(4.116+j*.111,4.208+j*.111,1.738,1.814,ivory,.012,.298)
  post(3.091,-1.567,1.181,.446,.955,1.21,0x373133,metal)
  for(let i=0;i<7;i++){
    const u=2.629+i*.151
    for(let j=0;j<2;j++)column(s,u,-1.422, .046,1.21+j*.053,1.269+j*.053,linen,9,.042)
    post(u,-1.326,.03,.141,1.103,1.124,black)
  }
  for(const x of [.741,1.193,1.558,2.018])post(x,-1.563,.294,.451,.953,1.246,0x897761,frame)
  for(const i of signs){
    post(4.712,-.874,.213,.577,.036,.913,walnut)
    post(4.713,-.792,.212,.698,.915,.965,black,bronze)
    post(4.814,-.878+i*.201,.014,.199,.121,.851,0x2b1c17)
  }
  for(let j=0;j<5;j++){
    const z=-1.092+j*.129
    bottle(s,4.673,z,.979,0x3e2c12)
    for(let i=0;i<3;i++)post(4.835,z,.027,.097,.147+i*.244,.288+i*.244,
      [0x94372a,0x967633,0x24452d][(i+j)%3])
  }
  const end=edge(s,[4.926,-1.492],[4.926,-.395])
  end.bar(.124,.962,.034,.961,cocoa,.087,-.168)
  end.bar(.174,.915,.114,.834,black,.069,-.062)
  for(let n=0;n<3;n++){
    end.bar(.186,.901,.15+.218*n,.177+.218*n,metal,.027,.01)
    for(let j=0;j<4;j++)end.bar(.243+.161*j,.373+.161*j,.183+.218*n,.299+.218*n,
      [0x55573b,0x713429,0x907526][n],.022,.021)
  }
}

function showcase(f,panes){
  const {k}=f
  // The corner seen below the tripod is round. The glazing steps
  // back from this plinth by about 40 cm, leaving the rounded lip visible.
  const footprint=[[3.095,-.554],[4.992,-.554],...arc(4.784,-.213,.208,.212,0,pi/2,10),[3.095,0]]
  f.base(footprint,.009,.538,cocoa,walnut)
  let length=0
  for(let i=0;i<footprint.length;i++){
    const a=footprint[i],b=footprint[(i+1)%footprint.length]
    const e=edge(f,a,b)
    k.art.skin('leBrown',[e.l.q(0,-.003,.022),e.l.q(e.w,-.003,.022),e.l.q(e.w,-.003,.542),e.l.q(0,-.003,.542)],
      e.w,.52,0xfff7df,length/1.703,0)
    length+=e.w
  }
  k.art.floor('leBrown',footprint.map(p=>f.q(...p,.543)),footprint)
  const casework=room(f,0,-.414),{post,q}=casework
  const left=3.193,right=4.214,mid=(left+right)/2,w=right-left
  for(const [l,r,edgeZ] of [[3.092,left,-.015],[right,4.643,-.414],[4.643,4.953,-.403]]){
    f.post((l+r)/2,(edgeZ-.789)/2,r-l,.789+edgeZ,.521,1.152,cocoa)
    const e=edge(f,[l,edgeZ],[r,edgeZ])
    e.panel(0,e.w,.543,1.152,'leBrown',.004,0xf6e2bd)
    for(const x of [l,r]){
      const n=x===l?-1:1
      f.panel([x+n*.003,edgeZ],[x+n*.003,-.706],.545,1.152,'leBrown')
    }
    f.post((l+r)/2,(edgeZ-.789)/2,r-l+.015,.8+edgeZ,1.148,1.179,bronze,0x976749,0,true)
  }
  post(mid,-.372,w,.071,.519,1.206,0x30251f)
  for(let j=0;j<3;j++){
    const y=.559+j*.203
    post(mid,-.174,w,.339,y,y+.018,0xae9266,bronze,0,true)
    post(mid,-.001,w,.023,y,y+.018,silver)
    for(let i=0;i<8;i++){
      const x=left+.064+i*.127
      if(j===0){
        const tone=[0x295b30,0x62401b,0xdf461e,0x6d8c23,0x294627][i%5]
        column(casework,x,-.094,.049,y+.017,y+.161,tone,10)
        column(casework,x,-.094,.051,y+.154,y+.162,silver,10)
        post(x,-.045,.052,.008,y+.07,y+.108,milk)
      }else if(j===1){
        column(casework,x,-.116,.047,y+.017,y+.131,i<3?0xbaa87b:0xb06e28,10,.057)
        column(casework,x,-.116,.037,y+.127,y+.155,0xebb94b,10)
        post(x,-.068,.058,.007,y+.054,y+.114,linen)
      }else{
        post(x,-.128,.113,.167,y+.018,y+.033,ivory)
        post(x,-.12,.102,.144,y+.033,y+.108,i%2?0xdb9b55:0x80472a)
        post(x,-.117,.099,.146,y+.108,y+.118,i%3?0xfce0a1:0x963f21)
        column(casework,x,-.118,.018,y+.114,y+.133,0x84221c,8)
      }
    }
    casework.diffuser(mid,-.289,y+.196,w-.03,.031,.588,.272,.438)
  }
  for(const y of [.548,1.162])post(mid,.009,w,.034,y,y+.026,brass)
  for(const x of [left,right])post(x,.012,.021,.036,.548,1.181,brass)
  panes.push([q(left,.014,.555),q(right,.014,.555),q(right,.014,1.185),q(left,.014,1.185)])
  f.post(mid,-.388,w+.054,.53,1.184,1.213,0x795534,0xf2dab7,0,true)
  register(room(f,4.799,-.682,pi-.344),0,0,1.179)
  for(let j=0;j<5;j++)f.post(4.426,-.587,.316,.253,1.179+j*.009,1.187+j*.009,j%2?black:0xbd9564)
  // Slim ordering tablet leaning back at the inside end.
  f.post(3.272,-.217,.248,.182,1.214,1.236,black)
  for(let j=0;j<3;j++){
    const h=.729+j*.204
    post(mid,-.043,w-.052,.017,h,h+.012,0xffdc90)
    k.art.batten(q(mid,-.043,h),w-.054,casework.angle+pi/2,.38,.478)
  }
  for(const m of signs)
    beam(k,f.q(3.272+.114*m,-.244,1.225),f.q(3.272+.114*m,-.311,1.446),.019,.024,bronze)
  const corner=(i,j)=>f.q(3.272+.119*i,-.244-j*.067,1.222+.22*j)
  k.quad(corner(-1,0),corner(1,0),corner(1,1),corner(-1,1),0x41291c)
}

export function dolci(s,panes){
  const f=room(s,-.748,5.742,-pi/2),{post,q,k}=f
  post(1.533,-.404,3.089,.511,.015,.924,0x513927,bronze)
  const front=edge(f,[.021,-.157],[3.087,-.157])
  front.panel(0,front.w,.03,.928,'leBrown',.008)
  post(1.533,-.384,3.103,.553,.922,.98,0x8c6753,black,0,true)
  k.art.batten(q(1.451,-.001,.937),2.819,f.angle+pi/2,.579,.603)
  for(const x of [.262,.677,1.101,1.414]){
    post(x,-.424,.319,.263,.98,1.007,cocoa,0xcab98c)
    post(x,-.478,.289,.022,.994,1.199,milk)
    for(let j=0;j<3;j++)post(x,-.46,.177,.011,1.038+j*.04,1.051+j*.04,cocoa)
  }
  column(f,.389,.247,.177,.023,.046,black,12)
  column(f,.389,.247,.031,.039,.709,metal)
  column(f,.389,.247,.178,.709,.747,cocoa,14)
  column(f,.389,.247,.11,.742,.965,silver,14,.128)
  backBar(f)
  showcase(f,panes)
  attendant(f,2.324,-1.118,5)
  handoff(f,9,3.759,-.367,1.213)
}
