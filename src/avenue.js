// Campus avenue, taking the clock tower as station zero. The broad path is
// offset towards the teaching buildings. Reference: CUHK-SZ VR scenes 0–4,
// 8, 10, 13, 15–17, 20–24, 28 and 31; WAA landscape plan and photos.
// Planimetric alignment is approximate, in metres in the lowerGrid frame.
import {flowerBasket} from './flower-basket.js'
import {flowerTrough,sapling,flowers} from './horticulture.js'
import {beam,column} from './spatial.js'
import {gardenWalk} from './quad-garden.js'
import {southGate} from './south-gate.js'
import {site,lowerGrid,pi,signs,arc,rectCorners,smooth,between,lerp} from './site.js'

const limestone=0xd6d2c8,steel=0x8a9394,white=0xf5f4ef,coal=0x393f43,marble=0xbab6b0
const avenueV=u=>11.95+.0058*(u-595)
export function stand(s,u,v,n=7,h=12.8,width=8.2,deep=false){
  const {post,q,k}=s
  post(u,v,width+1.25,deep?2.88:2.32,-.18,.255,0x414245,0x565758)
  post(u,v,width+1,deep?2.638:2.02,.245,.395,0x44434c,0x696965)
  if(deep){
    s.patch(u,v,width+.973,2.608,'ash',.402,0x898b8b)
    for(const m of signs){
      post(u,v+1.322*m,width+.986,.041,.327,.355,0x969693)
      for(let j=0;j<10;j++)post(u+(j-4.5)*.983,v+1.334*m,.008,.04,.246,.393,0x343634)
    }
  }
  for(let j=0;j<n;j++){
    const x=u+width*(j/(n-1)-.5),H=j===Math.floor(n/2)?h+.54:h
    if(deep){
      column(s,x,v,.097,.379,H,0xa4a6ab,10,.059)
      column(s,x,v,.146,.39,.715,steel,10,.131)
      column(s,x,v,.127,.731,.779,0xbfc0b8,10)
      column(s,x,v,.078,H,H+.123,0xbfa571,9)
      beam(k,q(x+.053,v+.142,.918),q(x+.053,v+.073,H-.028),.008,.008,0x726d6b)
    }else{
      post(x,v,.111,.111,.37,H,0xb7b9b9)
      post(x,v,.24,.24,.37,.74,steel)
      post(x,v,.167,.167,H,H+.135,0xb3a179)
    }
  }
  pennant(s,u,v,h+.44)
}
export function pennant(s,u,v,high,scale=1){
  const {k,q}=s,h=high-.44
  const flag=(a,b,r=.0)=>q(u-a*2.92*scale,v+.19*scale*Math.sin(a*11+b*.9)+r,h+.44+scale*(-b*1.86-.23*a+.09*Math.sin(a*6)))
  for(let j=0;j<16;j++)k.quad(flag(j/16,1),flag((j+1)/16,1),flag((j+1)/16,0),flag(j/16,0),j%8<5?0xd81723:0xc2121a)
  for(const side of signs)for(const [x,z,r] of [[.16,.23,.122],[.29,.09,.048],[.34,.18,.048],[.34,.292,.048],[.29,.39,.048]]){
    const pt=(i,d=1)=>flag(x-.636*r*d*Math.sin(i*pi*.2),z-r*d*Math.cos(i*pi*.2),side*.026)
    for(let i=0;i<10;i+=2)k.quad(pt(i-1,.42),pt(i),pt(i+1,.42),flag(x,z,side*.026),0xffda53)
  }
}
function banner(s,u,v,i){
  if(!s.clear(u,v,.41))return
  const {post,sign}=s
  post(u,v,.13,.13,-.21,5.32,coal)
  post(u,v,.31,.31,-.14,.46,steel)
  post(u,v,.42,.41,5.16,5.33,steel)
  post(u,v,.3,.3,4.76,5.17,0xe8e7d6)
  const color=['#8a487f','#735089','#45677b','#7b4367'][i%4]
  for(const m of signs){
    const z=v+.434*m
    post(u,z,.063,.77,4.42,4.47,coal)
    post(u,z,.063,.77,2.64,2.69,coal)
    for(const side of signs)sign([u+.032*side,z+.34*side],[u+.032*side,z-.34*side],2.68,4.43,
      m<0?'香港中文大学':'深圳','',{vertical:true,bg:color})
  }
  post(u,v,.83,.82,-.11,.76,0x6b4637)
  post(u,v,.91,.91,.74,.81,0x80543e)
  post(u,v,.82,.82,.81,.98,0x426633)
  s.patch(u,v,.84,.84,'pink',.99)
}
// Each inlay starts on a complete repeat. The court has a single
// meander on the long edges and a pair turning the corner at each end.
function inlay(s,u,v,w,d,count,a=0,h=.159){
  const P=rectCorners(0,0,w,d).map(([x,z])=>s.q(u+x*Math.cos(a)-z*Math.sin(a),v+x*Math.sin(a)+z*Math.cos(a),h))
  s.k.art.put('key',P,[[0,0],[0,-1],[count,-1],[count,0]],0xeeeae9,undefined,false,true)
}
function bracedTree(s,x,z,r,phase){
  const {k,q}=s
  sapling(s,x,z,r,.193,phase)
  // Four green struts meet a padded band, leaving the granite walk clear.
  const h=2.749*r,c=0x447968
  column(s,x+.06,z-.061,.176,h-.174,h+.109,0x5c5149,9,.154)
  for(const j of signs)for(const m of signs){
    const X=x+1.336*j,Z=z+1.237*m
    beam(k,q(X,Z,.177),q(x+.06+.087*j,z-.061+.084*m,h),.071,.067,c)
    s.post(X,Z,.108,.109,.144,.438,c)
    s.post(X,Z,.134,.134,.337,.418,0x799787)
  }
}
function plazaLight(s,x,z,side,front){
  const {k,q,post}=s,c=0x414347
  post(x,z,.223,.24,.051,5.932,c)
  post(x,z,.353,.352,.11,1.018,0x484549)
  post(x,z,.27,.266,3.164,3.339,0xacaead)
  post(x,z,.245,.26,5.724,6.499,0xe5e2d7)
  post(x,z,.307,.321,6.486,6.724,c)
  for(const j of signs)for(const i of signs)post(x+j*.132,z+i*.132,.03,.031,5.719,6.531,c)
  for(const m of signs){
    const u=x+.688*m
    flowerTrough(s,u,z,.965,.711,.159,{density:46,colors:[0xffeee5,0xfff9f4,0xede1ed,0xf4b4cd]})
  }
  // The two white side arms support the small dark domes seen in VR 10.
  if(side<0||front<0){
    const t=x+.938*side,v=z+.645*front
    column(s,t,v,.064,.098,4.756,0xe4e2dd,9,.052)
    post(t,v-.298*front,.069,.638,4.591,4.644,0xd9dce3)
    beam(k,q(t,v,4.276),q(t,v-.451*front,4.605),.037,.034,0xced4dd)
    column(s,t,v-.529*front,.139,4.396,4.591,0xf3f3f5,10,.085)
    column(s,t,v-.529*front,.051,4.255,4.397,0x292936,9,.123)
    post(t+.087*side,v,.173,.182,3.087,3.464,0xd1d2d8)
  }
}
function avenueLanes(s,a){
  const {patch}=a
  for(const [start,end,n] of [[533.84,580.59,5],[610.31,684.16,8]]){
    const pitch=(end-start)/n
    const x=(start+end)*.5
    patch(x,avenueV(x),end-start+.05,21.372,'granite',.101,0xf7f0eb,.0058)
    for(let i=0;i<n;i++){
      const p=start+pitch*(i+.5)
      for(const [t,w] of [[-.455,.64],[-.157,.24],[.121,1.394]]){
        const mid=p+pitch*t
        patch(mid,avenueV(mid),w,20.179,'ash',.129,t>0?0xbcbdb9:0xe4e1db,.0058)
      }
      for(const j of signs){
        const v=avenueV(p)+j*14.87
        patch(p,v,pitch+.021,8.461,'granite',.104,0xefe8e6,.0058)
        patch(p,v,pitch-1.848,7.176,'lawn',.172,0x9bb382,.0058)
        patch(p,v,pitch-2.76,3.58,'hedge',.204,0xd4d8aa,.0058)
        for(const m of signs){
          patch(p,v+m*3.626,pitch-1.788,.13,0xb4b1a8,.202,0xffffff,.0058)
          patch(p+m*(pitch*.5-.906),v,.115,7.194,0xb4b1a8,.201,0xffffff,.0058)
        }
        const corner=p>573&&p<619
        if(corner){
          bracedTree(a,p+(p<595?1.064:-.689),v+.217*j,1.004+.052*j,i*.317+j*1.79)
          for(const m of signs){
            const h=p+m*(pitch*.5-1.326)
            a.post(h,v,.508,6.741,.154,.496,0x576e34)
            flowers(a,h,v,.586,6.48,.483,44,[0xa73454,0x9e2843,0xb95665,0xd7646a])
          }
        }else s.tree(p-.2,v+.482*j,3.318+.253*Math.cos(i*3),.17+.155*(i%5),i%3===2?3:2)
        if(i%2===0)a.bench(p+1.978,v-j*3.864,j<0?0:pi,false)
        if(!corner&&(i%2||i===0))banner(a,p-.974,v-j*4.449,i)
      }
    }
  }
}
function ceremony(k){
  const s=site(k),a=site(k,lowerGrid,59.45)
  const {patch,post}=a
  const u=595.53,v=11.95
  patch(u,v,30.374,43.016,'ash',.094,0xfbf9fa)
  patch(u,v,29.962,42.242,'granite',.108,0xf1eff0)
  patch(u,v,20.59,12.969,'ash',.115,0xc3bebb)
  patch(u,v,17.372,11.671,'granite',.121,0xddd9d5)
  for(const j of signs){
    inlay(a,u,v+j*6.126,20.457,.589,16,j<0?0:pi)
    for(let i=0;i<2;i++)inlay(a,u+j*(9.081+i*.807),v,11.65,.807,9,-j*pi/2)
    for(let m=0;m<2;m++)patch(u+j*(12.998+.57*m),v,.137,41.767,'ash',.131,0xd0d0c8)
    for(let i=0;i<4;i++)patch(u,v+j*(12.409+i*2.879),29.843,.048,0x787671,.129)
  }
  avenueLanes(s,a)
  for(const j of signs)inlay(a,608.828,avenueV(608.828)+j*10.34,150.288,.742,121,j>0?pi+.0058:.0058,.173)
  for(const j of signs){
    // Narrow transverse drainage grilles and the second strip at the
    // flagpole end are visible in the reverse view of the flower basket.
    for(const off of [0,.356]){
      patch(u,v+(11.061+off)*j,29.75,.289,'grill',.157,0xb6b4b0)
    }
    for(const m of signs){
      const bx=u+j*14.23,bz=v+10.22*m
      plazaLight(a,bx,bz,j,m)
    }
  }
  flowerBasket(a,u,v)
  stand(a,u,28.275,7,15.72,9.118,true)
  k.flush('Central Avenue · stone plinth, lanterns and flagpoles')
  // The smaller grass rectangle and paved threshold inside the East Gate.
  s.stripe([681,13.12],[752,14.03],22,'granite',.093)
  s.patch(709.8,13.65,39,14.3,'lawn',.178,0xffee91,.011)
  for(const j of signs){
    s.stripe([690,13.42+7.15*j],[729.3,13.94+7.15*j],.28,limestone,.197)
    for(let x=689;x<744;x+=8){
      s.patch(x,13.69+j*12.1,5.9,3.25,'lawn',.128)
      s.tree(x,13.69+j*12.1,2.8,.37+(x%3)*.1)
      s.light(x-2.3,13.7+j*9.86)
    }
  }
  // The driveway passes in front of the first flight. Keep the path
  // through the flower troughs and across the drive flat and open.
  patch(u,-10.394,30.088,11.459,'granite',.165,0xe3e2de)
  patch(u,-13.921,30.142,7.314,'limestone',.223,0xcac8c3)
  for(let j=-6;j<=6;j++)patch(u+j*2.268,-13.921,.092,7.339,'ash',.239)
  for(const m of signs)patch(u+12.07*m,-9.674,.61,5.648,'ash',.191)
  for(let i=0;i<4;i++)flowerTrough(a,u+(i-1.5)*5.058,-10.623,2.614,.677,.135)
  for(const m of signs){
    for(let i=0;i<3;i++){
      const x=u+m*(13.175+i*4.786)
      a.planter(x,-10.355,.714,.673,.62)
    }
  }
  const D=.401
  for(let i=0;i<18;i++){
    const z=-17.883-(i+.5)*D,h=.241+i*.1669
    post(u,z,23.27,D+.006,-.22,h,0x918f89,0xbfb9ae)
    patch(u,z,23.276,D+.003,'granite',h+.009)
    patch(u,z+D*.45,23.273,.052,limestone,h+.021)
    for(const m of signs)patch(u+10.583*m,z,.054,D+.01,'ash',h+.024)
  }
  k.passage('Central Avenue · flower basket to Administration',
    a.q(u-7.155,15.49,.16),a.q(u-7.15,3.34,.17),a.q(u,.123,.173),a.q(u,-17.612,.256),
    a.q(u,-25.28,3.108),a.q(u,-26.893,3.104),a.q(u,-31.921,4.439),a.q(u,-47.01,4.447))
  // South gate processional steps, centre beds and the hedge along the driveway.
  s.patch(594.56,74.97,26.56,88.27,'granite',.086)
  for(const j of signs){
    const x=594.52+j*4.6
    for(let i=0;i<10;i++){
      const z=36.42+7.84*i
      s.patch(x,z,3.38,6.83,'hedge',.207,0xd5e5ad)
      s.tree(x,z,2.47+.37*Math.cos(i),.23+(i%4)*.11)
      s.patch(x+j*3.7,z,2.1,6.61,'lawn',.173,0xcadbaa)
      if(i%2===0)s.light(x+j*3.4,z+3.6,4.25)
      s.patch(594.53+10*j,z,.48,7.9,'key',.149,0xe1dfde,j*pi/2)
    }
    for(let i=0;i<8;i++){
      const z=39+i*10.1
      s.patch(594.61+j*9.2,z,7.3,.28,'ash',.147)
      s.patch(594.6,z,5.43,.39,'ash',.143)
    }
  }
  k.flush('Central Avenue · flag court, flower basket and gate axis')
  southGate(k)
}
function oldAvenue(k){
  const s=site(k),a=site(k,lowerGrid,56.4)
  s.stripe([-7,-18.4],[133,-13.56],7.8,'asphalt',.142)
  s.stripe([-8,16.43],[136,26.56],7.39,'asphalt',.14)
  for(const side of signs){
    const P=side===1?[[-6,16.52],[138,26.56]]:[[-7,-18.4],[134,-13.56]]
    const yaw=Math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0])
    for(const t of signs){
      const line=P.map(q=>k.point(...q,0,t*3.58,yaw))
      s.stripe(...line,.135,0xe7e2d3,.169)
      const sidewalk=P.map(q=>k.point(...q,0,t*5.42,yaw))
      s.stripe(...sidewalk,3.4,'buff',.102)
    }
    for(let j=0;j<20;j++){
      const p=between(...P,(j+.35)/20)
      s.patch(...p,2.78,.138,0xffd388,.167,0xffffff,yaw)
    }
  }
  // The shuttle lay-by has a continuous darker strip separated from
  // through traffic, and yellow tactile paving behind it.
  s.stripe([16,-24.61],[130,-19.86],4.08,'asphalt',.156,0xdadddf)
  s.stripe([16,-28.05],[130,-23.3],2.89,'redPavers',.163)
  s.stripe([16,-27.79],[130,-23.04],.268,0xf8c354,.189)
  for(const u of [25.41,38.16,51.38,75.54,88.31,101.09,123.14]){
    s.patch(u,-25.2+.0417*u,.123,3.18,white,.192,0xffffff,.042)
  }
  for(const u of [28.63,55.22,85.43,111.32]){
    const z=-11.61+.0345*u
    s.post(u,z,.104,.104,.1,5.04,0x788083)
    s.post(u,z-.52,.085,1.15,4.93,5.02,0x788083)
    s.post(u,z-1.39,.32,.72,4.91,5.09,steel,steel)
  }
  // The western allée has a short zigzag garden before the open lawn.
  s.patch(2,0,22.2,25.47,'granite',.12)
  a.patch(32,1.45,43,24.7,'lawn',.134,0xe5e49b,.057)
  a.path([[9,-1],[16,-1],[16,-4.2],[27,-4.2],[27,.3],[38,.3],[38,5.32],[46,5.32],[46,.2],[53,.2]],3.38,'sand',.149)
  a.stripe([52.49,-10.91],[50.91,13.18],2.3,'granite',.157)
  for(const side of signs){
    for(let j=0;j<7;j++){
      const x=13.4+6.44*j,z=.05*x+side*9.93
      a.tree(x,z,3.47+.31*(j%3),.076+.16*(j%5))
      if(j%2)a.bench(x+.85,z-3.15*side,side<0?0:pi)
    }
  }
  s.patch(82.8,3.19,54.02,23.73,'lawn',.132,0xf3ecb1,.047)
  for(const v of signs)s.patch(82.8-v*.567,3.19+v*11.91,54.4,.39,0xe8dec2,.171,0xffffff,.047)
  for(let j=0;j<6;j++)s.tree(56.6+9*j,-10.71+.34*j,2.41,.174+.103*(j%5))
  for(let j=0;j<4;j++){
    const x=114.71+5.16*j
    for(const side of signs)s.tree(x,6.56+side*9.35,3.323+1.02*(j%2),.336+.118*j)
  }
  s.tree(102.61,14.34,2.62,.574,3)
  s.tree(57.71,11.8,2.18,.425,3)
  for(const x of [18.82,89.99,124.22])for(let j=0;j<7;j++)s.patch(x+j*.61,18.266+.068*x,.304,6.23,white,.19,0xffffff,.068)
  for(const x of [58.26,126.46])for(let j=0;j<7;j++)s.patch(x+j*.61,-18.17+.034*x,.314,6.24,white,.173,0xffffff,.038)
  s.stripe([135.43,19.81],[138.55,-1.68],7.61,'asphalt',.097)
  for(let j=0;j<9;j++)s.patch(138.3,.64+j*.59,6.59,.278,white,.163,0xffffff,.14)
  k.flush('Clock tower · garden walk and forecourt')
}

function creek(k){
  // The scalloped pond is west of the amphitheatre. Its open stage and the
  // V-shaped footbridge are different structures.
  const s=site(k),a=site(k,lowerGrid,58.55)
  s.patch(236,11.4,183.5,46.89,'lawn',.088,0xd3db8d)
  s.stripe([148.12,-8.94],[239.95,-7.536],7.84,'paving',.119)
  s.stripe([153.33,-19.31],[235.82,-18.24],11.41,'paving',.119)
  s.stripe([149.43,-4.94],[239.74,-3.488],.36,limestone,.143)
  s.path([[137.43,43.31],[180.64,42.5],[195.2,34.38],[230.59,33.52],[310.04,32.55]],3.26,'granite',.18)
  // The axial spine runs between two belts of row planting.
  for(let i=0;i<12;i++){
    const x=154.42+7.17*i,z=-3.08+.011*(x-150)
    s.tree(x,z,2.72+.66*Math.sin(i),.19+(i%6)*.11,i%4===0?2:3)
    if(i%3===1)s.light(x-1.44,z-1.22,4.19)
    if(i%3===2)s.bench(x+2.03,z-1.57,pi)
    if(i>1&&i<13)s.planter(x+1.36,z+.38,2.71,.93,.18)
  }
  for(const [u,v,w,d] of [[166,22,30,11],[198,4,33,4],[202,25,34,8],[217,0,14,4],[236,4,14,5]]){
    a.fill(arc(u,v,w*.51,d*.51),'hedge',.134,0xd4e594)
  }
  const lake=smooth([[169.33,14.05],[174.4,9.48],[183.74,8.15],[195.53,11.13],[205.41,11.25],
     [210.75,9.77],[218.12,10.19],[224.52,13.63],[226.37,16.45],[221.37,17.57],[215.67,17.31],
     [209.08,18.02],[201.35,20.71],[194.16,22.33],[186.61,24.36],[179.02,21.72],[172.63,18.89]],5)
  a.fill(lake,'reflection',.191,0xc3d7d4)
  a.path(lake,.51,'hedge',.211,true,0xd3d793)
  for(const [x,z,w,d] of [[180.91,10.43,2.29,1.04],[187.74,21.33,3.76,1.92],[222.37,15.22,3.24,2.55],[216.76,11.25,1.69,1.12]]){
    const plot=arc(x,z,w,d,0,2*pi,15)
    a.base(plot,.13,.31,0x83816b)
    a.fill(plot,'hedge',.377,0xcae3a5)
  }
  const walk=smooth([[169,32.1],[182.3,35],[193,33.1],[198,26.94],[209,23.63],[215.3,17.94],[223,18.63],[228.94,16.36]],5,false)
  s.path(walk,1.73,'sand',.298)
  s.path(smooth([[204.71,24.9],[203.56,20.71],[205.91,16.18],[210,16.48],[214.31,18.85]],4,false),1.79,'deck',.382)
  for(let j=0;j<7;j++)a.patch(211.01+j*.579,16.46+j*.287,.377,1.69,limestone,.411,0xffffff,.51)
  a.base(arc(229.63,16.32,3.51,4.36),.09,.34,0x878889)
  a.fill(arc(229.63,16.32,3.51,4.36),'ash',.364)
  // Five concentric arcs of pale seating. Separate dark risers and grass
  // landings, with stairs at the middle and near the southern end.
  for(let j=0;j<5;j++){
    const r=7.15+3.54*j,b=.34+j*.32,t=b+.32
    for(const [v,w] of [[-1.064,-.095],[.095,.71],[.807,1.033]]){
      const A=arc(228.44,16.05,r,r*.86,v,w,13)
      const B=arc(228.44,16.05,r+3.55,(r+3.55)*.86,v,w,13)
      for(let i=0;i<A.length-1;i++){
        a.panel(A[i],A[i+1],-.12,t,0x928e85)
        a.fill([A[i],B[i],B[i+1],A[i+1]],'lawn',t,0xc8d497)
        if(j===4)a.panel(B[i],B[i+1],-.022,t,0x50633e)
      }
      a.path(A,.93,'sand',t+.034)
    }
    for(let i=0;i<2;i++){
      const x=228.44+r+.89+i*1.77
      a.post(x,16.05,1.8,r*.21+.72,-.23,b+.16*(i+1),0xaaa69d,0xc8c6be)
    }
  }
  for(let j=0;j<15;j++){
    const x=147.78+5.8*j,z=24.12+4*Math.sin(j)
    if(x<169||x>191&&x<220)a.tree(x,z,2.43+(j%4)*.58,.142+.081*(j%6))
    if(j%3===1)s.tree(x+1.92,30.8,3.52,.69)
    if(x<174)s.tree(x,6+(j%2)*5.22,3.6,.54)
    if(x>=174)s.tree(x,3.21+Math.cos(j)*1.34,2.47+j%3*.46,.42)
  }
  // Alternating planted pockets along the rill towards Student Centre.
  const center=smooth([[252.5,16.8],[267,16.6],[280.1,11.23],[291.4,15.16],[306.64,14.23],[315.62,9.87],[325.12,8.64]],4,false)
  s.path(center,4.6,'sand',.212)
  s.path(center,3.82,'reflection',.225,false,0xb9d9d1)
  s.stripe([258.71,6.13],[324.63,5.76],3.51,'paving',.238)
  for(let i=0;i<8;i++){
    const x=261.19+8.4*i
    s.tree(x,22.2,2.52+.34*(i%4),.114+.183*(i%4))
    s.tree(x-2,2.53,2.3,.34,3)
    s.patch(x,18.73,4.72,1.41,'hedge',.25,0xe6e491)
    if(i%3===1)s.light(x,7.13,3.73)
    if(i%3!==1)for(let j=0;j<4;j++)s.patch(x+j*.56,11.38+j*1.73,1.08,.87,'granite',.303)
  }
  gardenWalk(k)
  for(const [u,v] of [[265.1,-52.3],[281.5,-59.4],[270.56,-71.52],[261.2,-78.44],[272.62,-92]]){
    s.tree(u,v,4.57,.16)
    s.tree(u+5.34,v-2.19,3.84,.33)
  }
  k.flush('Shaw · rill, island, footbridges and stepped lawn')
}

export function avenue(k){
  k.art.area('Central Avenue')
  ceremony(k)
  k.art.area('Launch zone')
  oldAvenue(k)
  k.art.area('Shaw brook')
  creek(k)
}
