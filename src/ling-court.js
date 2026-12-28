// 184: the grass has parallel long edges and skew end drains. On its
// north side the ramp rises under a glass rail. No seating at the west exit.
import {edge,metal,milk,volume} from './envelope.js'
import {between,signs} from './site.js'
import {column,beam} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {lingFitness} from './ling-fitness.js'
import {lingSteps,grass,crest,bed} from './ling-steps.js'
const ivory=0xedece7,al=0xbabbbd,silver=0xc4c3c4,ink=0x373940,grey=0xbab6af
const finish=0xdbd7d3,light=0xfff6d7

// The lower gallery's double doors have a common-height transom. Fixed
// leaves on both sides have a low grey plate rather than a full glass base.
function frame(e,x,u,door=false){
  const a=Math.min(x,u),b=Math.max(x,u),h=bed+3.046,y=bed+(door?.043:.716)
  const m=(a+b)*.5,W=b-a
  e.bar(a-.136,b+.136,y-.099,h+.114,grey,.166,.037)
  e.pane(a,b,y,h,0x939c9f,.218,4)
  const div=door?[a,m-.891,m,m+.891,b]:[a,a+W*.25,m,a+W*.75,b]
  for(const t of div)e.bar(t-.041,t+.041,y-.044,h+.026,milk,.069,.223)
  for(const t of [y,bed+2.358,h])e.bar(a-.046,b+.046,t-.036,t+.036,milk,.072,.224)
  if(!door)return
  for(const i of signs){
    for(const z of [m+i*.126,m+i*1.049]){
      e.bar(z-.017,z+.017,bed+.711,bed+1.453,al,.114,.289)
    }
    const r=i>0?b+.208:a-.44
    e.bar(r,r+.224,bed+1.769,bed+1.911,0xf0ecdc,.031,.157)
    e.panel(r+.012,r+.201,bed+1.863,bed+1.88,0x787973,.196)
    const t=m+i*.828
    e.panel(t-.039,t+.039,bed+1.078,bed+1.197,i<0?0xad5738:0x478946,.289)
  }
}

function lower(s){
  // South side is column free; the light-coloured facing extends across
  // part of the roof of the west walk, leaving sky above the lawn.
  const S=volume(s,-10.916,27.247,39.768,7.317,bed-1.91,-.414,'paleBrick')[3]
  S.panel(0,S.w,bed-.06,-.742,'paleBrick',.033,0xc0bcb9)
  S.panel(0,S.w,bed,bed+.192,0x6e6054,.069)
  for(const [a,b] of [[-25.566,-22.591],[-20.964,-17.072],[-14.428,-11.032],[-9.092,-5.817]]){
    frame(S,8.968-a,8.968-b,true)
  }
  S.pane(8.894,13.855,-3.756,-1.29,0x91999d,.132,5)
  S.pane(36.661,38.772,-3.373,-1.765,0xa8b39f,.13,3)
  for(const x of [10.51,14.948,18.694,24.448,36.261])S.bar(x,x+.283,bed,-.733,grey,.461,.024)
  // The two low walls at different depths leave the passage between C
  // and the central stair open beneath the ramp.
  const N=volume(s,-3.784,.187,38.202,4.996,-.594,.177,'paleBrick')[1]
  const doorA=16.773,doorB=21.552
  for(const [i,j] of [[0,doorA],[doorB,N.w]]){
    N.bar(i,j,bed-.226,-.553,grey,.167,-.167)
    N.panel(i,j,bed-.226,-.619,'paleBrick',.046,0xb9b6b5)
    N.panel(i,j,bed,bed+.174,0x735540,.093)
  }
  N.bar(doorA,doorB,bed+3.046,-.568,grey,.215,-.201)
  N.panel(doorA,doorB,bed+3.046,-.619,'paleBrick',.046,0xb9b6b5)
  frame(N,10.572,15.83)
  frame(N,26.447,31.963)
  // Window jambs in 184b remain the exterior datum. There is no survey
  // linking the doors with 276r, so the vestibule is an inferred route.
  lingFitness(s,bed,doorA-22.885,doorB-22.885)
  for(const x of [-22.986,-15.436,-8.85,-1.661])column(s,x,5.297,.362,bed-.121,-.464,0xc2c3c3,16)
  column(s,-22.587,6.727,.242,bed-.122,-1.372,silver,14)
  column(s,-31.823,5.863,.29,bed-.109,-1.571,ivory)
  const end=volume(s,-29.516,-.779,13.415,2.88,-.586,-.563,'paleBrick')[1]
  end.bar(0,end.w,bed-.948,-.579,grey,.148,-.148)
  end.panel(0,end.w,bed-.948,-1.109,'paleBrick',.019)
  end.bar(0,4.328,bed-.948,-.56,grey,2.88,-2.88)
  frame(end,3.397,5.96,true)
  for(const x of [-30.761,-29.932]){
    s.post(x,1.119,.304,.309,bed,bed+.581,0x999a91)
  }
  for(const x of [-32.819,-25.126]){
    for(let j=0;j<4;j++)s.post(x,2.779+j*.485,.081,.455,bed+.366,bed+.479,0x926244)
    s.post(x,3.463,.443,1.611,bed,bed+.379,0x9c9b96)
  }
}
const x1=-22.585,x2=-1.212
function ramp(x){return -.934+(crest+.934)*Math.min(1,Math.max(0,(x-x1)/(x2-x1)))}

function gallery(s){
  const {k,q,post}=s,panes=[],z=6.894
  const X=[-36.579,x1,x2,10.513]
  const beamline=(a,b,v,h,w,d,c)=>beam(k,q(a,v,ramp(a)+h),q(b,v,ramp(b)+h),w,d,c)
  for(let j=0;j<3;j++){
    const a=X[j],b=X[j+1],l=ramp(a),h=ramp(b)
    const n=Math.max(1,Math.round((b-a)/1.219))
    const v0=-1.597
    // Only the outside canopy has an exposed underside. Continuing its
    // soffit inside would cut the lamp and the treadmill row in 276b.
    const slab=(y,tint,start=v0)=>{
      const pts=[q(a,start,l+y),q(b,start,h+y),q(b,z,h+y),q(a,z,l+y)]
      k.quad(...pts,tint)
    }
    slab(-.864,0xd1cbc0,2.534)
    slab(-.023,0xc6c6c1)
    k.art.floor('paving',[q(a,v0,l),q(b,v0,h),q(b,z,h),q(a,z,l)],[[a,v0],[b,v0],[b,z],[a,z]],0xd2d0c7)
    k.quad(q(a,z-.176,l-.86),q(a,z-.176,l+.973),q(b,z-.176,h+.973),q(b,z-.176,h-.86),0xabb1b5)
    k.quad(q(a,z,l+.853),q(a,z-.218,l+.853),q(b,z-.218,h+.853),q(b,z,h+.853),ivory)
    for(let i=0;i<n;i++){
      const L=a+(b-a)*i/n,R=a+(b-a)*(i+1)/n
      const p=(x,t)=>q(x,z,ramp(x)+t)
      for(let row=0;row<3;row++){
        const y=-.849+row*.572
        const pts=[p(L+.013,y),p(R-.013,y),p(R-.013,y+.557),p(L+.013,y+.557)]
        k.quad(...pts,[(0xd9dadc),(0xd8d8da),(0xdddbdc)][(i+row)%3])
      }
      post(L,z-.065,.046,.079,ramp(L)+.775,ramp(L)+1.522,ivory)
      panes.push([p(L,.836),p(L,1.522),p(R,1.522),p(R,.836)])
    }
    beamline(a,b,z-.063,1.521,.079,.055,ivory)
    beamline(a,b,z-.034,.838,.119,.071,al)
    beamline(a,b,z-.087,-.875,.213,.054,milk)
    if(j===0||j===2){
      const x=j===0?a:b
      s.panel([x,v0],[x,z],ramp(x)-.873,ramp(x)+.83,'porcelain')
      s.rail([x,v0],[x,z],ramp(x)+.659,.883,silver,1.311)
    }
  }
  for(let i=0;i<18;i++){
    const x=-21.111+1.659*i
    for(const t of signs)post(x+t*.124,4.144,.047,1.173,ramp(x)-1.012,ramp(x)-.869,light,light,0,true)
  }
  // White panel facing on the opposite gallery. Each panel and joint
  // follows the five horizontal courses under the red brick parapet.
  const E=edge(s,[9.468,20.379],[-30.381,20.379])
  E.bar(0,E.w,-.823,.483,0xcfcfcb,4.761,-4.751,0xc3bfb9,true)
  E.bar(.01,E.w,-.819,2.294,0x9c9da2,.211,-.209)
  E.bar(3.286,31.768,-1.391,-.764,0xe5e6dc,.416,-.409,0xd8dbd6,true)
  const w=E.w/32
  for(let i=0;i<32;i++)for(let j=0;j<5;j++){
    const y=-.806+j*.618
    E.panel(w*i+.009,w*(i+1)-.008,y,y+.604,[0xdad6d3,0xdad8d7,0xdedbda][(i+2*j)%3],.017)
  }
  E.bar(0,E.w,2.273,2.339,0xb7b5b2,.263,-.222)
  s.panel([-30.381,20.377],[-30.381,25.133],-.815,2.28,'porcelain')
  for(let j=0;j<13;j++){
    post(-28.035+2.772*j,22.413,1.036,.098,-.901,-.809,grey,ivory,0,true)
  }
  k.passage('Ling · glazed ramp above the sunken garden',...[ -31.4,-22.585,-1.212,8.841].map(x=>q(x,3.817,ramp(x)+.022)))
  entranceGlass(k,panes,'Ling · sloping gallery and glass guard')
}

function postLight(s,x,z){
  const lead=0x43474d
  s.post(x,z,.292,.312,bed-.027,bed+2.473,lead)
  s.post(x,z,.211,.214,bed+2.46,bed+2.779,0xcfd6d3)
  for(const m of signs)for(const n of signs)s.post(x+.122*m,z+.132*n,.052,.059,bed+2.458,bed+2.836,lead)
  s.post(x,z,.297,.313,bed+2.751,bed+2.906,lead)
}

export function lingCourt(s){
  const {k,q,post}=s
  post(-14.235,13.578,50.798,25.191,-7.513,bed-.046,0x9b9993)
  s.patch(-14.235,13.578,50.773,25.188,'ash',bed-.011,0xc6c2bd)
  s.patch(-16.821,13.465,34.854,15.671,'paving',bed,0xb3aca5)
  s.patch(-2.342,13.612,2.891,13.731,'ash',bed+.004,0xb8b4b1)
  const lawn=[[-32.026,7.32],[-35.503,20.28],[-8.138,20.28],[-4.652,7.32]]
  s.path(lawn,.282,'granite',bed+.009,true,0xa5a49e)
  s.path(lawn,.103,'louver',bed+.016,true,0x807b74)
  s.fill(lawn,'lawn',grass,0xe1dbab)
  for(const [a,b,t] of [[0,1,.18],[0,3,.252],[0,3,.815],[1,2,.393],[3,2,.657]]){
    const [x,z]=between(lawn[a],lawn[b],t)
    column(s,x,z,.039,bed,grass+.102,ink)
    column(s,x,z,.049,grass+.091,grass+.126,metal)
  }
  lower(s)
  for(const [x,z] of [[-5.794,7.477],[-8.651,19.808],[-31.025,7.48],[-34.973,19.908]])postLight(s,x,z)
  k.flush('Ling · skew lawn, light posts and ground-level glazing')
  gallery(s)
  lingSteps(s)
  k.passage('Ling · ground-level opening at the west end',q(-2.663,11.782,bed+.011),q(-14.814,13.089,grass+.012),
    q(-30.628,14.451,grass+.012),q(-36.362,16.309,bed+.009))
}
