// Library, Student Centre and lower teaching buildings enclose this section
// of the long garden. Reference: university VR 1, 15–17 and 20–21.
import {raised} from './cast-type.js'
import {site,lowerGrid,smooth,arc,rectCorners,signs,between,pi} from './site.js'
import {pondWall,waterlilies} from './lotus.js'
import {flag,columnWrap} from './gallery-art.js'
import {flowerTrough} from './horticulture.js'
import {groundcover} from './border.js'
import {reflectingGarden} from './pool-court.js'
import {courtEdges} from './quad-garden.js'
import {edge} from './envelope.js'

const milk=0xe3e1d9,bronze=0xb99675
export const quadIds=new Set([1551981942,1551981943,1551981944,732726579])
const grade=59.45

function coveredWalk(k,start,end,w,rows,style='transverse'){
  const length=k.dist(start,end)
  const datum=site(k,lowerGrid,grade)
  const yaw=Math.atan2(end[1]-start[1],end[0]-start[0])
  const s=site(k,[...datum.p(...start),lowerGrid[2]+yaw],grade)
  const {post,panel,patch}=s
  const link=style==='link'
  const off=w/2-.774
  const f=length*.5
  post(f,0,length,w,5.02,5.66,0xc4c3b7,0xd3cbb7,0,true)
  patch(f,0,length,w-.26,'granite',5.68)
  if(!link)post(f,0,length,w-.65,8.76,9.1,milk,0xb5aca1,0,true)
  for(const sign of [-1,0,1])post(f,off*sign,length,.313,4.544,5.06,milk,milk,0,true)
  // Stagger the pairs of piers around the crosswalk and the student entrance.
  const pillars=rows||Array.from({length:7},(_,i)=>2+i*(length-4)/6)
  for(let j=0;j<pillars.length;j++){
    const x=pillars[j]
    for(const side of signs){
      const v=side*off
      if(!s.clear(x,v,.42))continue
      const base=Math.min(-.385,k.at(...s.p(x,v))-grade-.492)
      post(x,v,.724,.729,base,5.03,milk)
      post(x,v,.724,.729,5.62,8.91,milk)
      post(x,v,.744,.755,-.1,.227,0xaaa6a1)
      if(style==='student'&&j){
        columnWrap(s,x,v,side,j)
        const z=v-side*.692
        flowerTrough(s,x,z,1.454,.558,.119)
        groundcover(s,x,z,1.172,.274,j>3?.572:.698,19,.805)
      }
    }
    post(x,0,.45,w-.74,4.49,4.92,milk,milk,0,true)
    for(const side of signs){
      flag(s,style,x,side,j)
      post(x+1.34,side*1.72,.117,.117,4.92,5.05,0x545351)
      post(x+1.34,side*1.72,.083,.083,4.896,4.929,0xfff1ca)
    }
  }
  // Thin terracotta fins. Two faces convey both frontal width and depth
  // without modelling every hidden face of a solid extrusion.
  for(const side of signs){
    const v=side*(w/2+.065)
    panel([0,v],[length,v],5.69,6.56,0x654d40)
    for(const height of [5.77,6.77,8.77])post(f,v,length,.146,height,height+.102,bronze)
    const n=Math.ceil(length/.384)
    for(let j=0;j<n;j++){
      const a=length*j/n
      panel([a,v-.313*side],[a,v+.245*side],4.92,9.29,0xa07c63)
      panel([a,v+.246*side],[a+.129,v+.246*side],4.92,9.29,j%4===0?0xd7b996:0xcfac87)
    }
  }
  if(link){
    for(let x=0;x<length;x+=.52)post(x,0,.128,w+.44,8.99,9.38,bronze)
  }
  k.flush('Double gallery · '+style)
}

function shallowPool(s,outline,rim,seed,lotus=false){
  const {k,fill,base}=s
  const P=lotus?smooth(outline,4):outline
  fill(P,'reflection',.104,lotus?0xc8daba:0xeff0f1)
  s.path(P,rim,'sand',.177,true)
  for(let j=0;j<P.length;j++)s.panel(P[j],P[(j+1)%P.length],.09,.17,0xc5bcaa)
  if(!lotus)return
  waterlilies(s,seed)
}

function reflectingCourt(k){
  const a=site(k,lowerGrid,grade)
  const {patch,stripe,tree}=a
  const g=site(k)
  patch(455.6,-5.42,125.3,7.12,'granite',.083)
  patch(450.2,-24.08,101.8,34.96,'ash',.062)
  a.fill([[457,-42],[511,-1.56],[525,-1.73],[467.1,-56.59]],'ash',.087)
  // The low water edge touches the reading wing and the library entrance stair.
  const P=[[401.9,-10.18],[417.58,-10.18],[433.5,-9.75],[444,-9.57],[453,-9.5],
    [500.58,-8.74],[464.51,-46.24],[443.06,-27.25],[432.28,-16.85],[415.78,-33.38],[402.9,-34.26]]
  shallowPool(a,P,.872,1)
  stripe([466.59,-47.27],[507.93,-4.35],6.8,'granite',.126)
  reflectingGarden(a,g)
  // Rounded shrubs and sloping lawn between the pond and the service lane.
  g.fill([[470,-52.03],[513.5,-6.92],[526.9,-13.38],[538,-74.4],[495,-77.08]],'lawn',.079,0xd4e79c)
  for(const [u,v] of [[497,-46],[506,-35],[501,-56],[511,-60],[519,-29],[521,-42],[525,-58],[516,-72],[505,-28]]){
    g.tree(u,v,2.47+.164*(u%5),.08+.11*(u%7),5,.037)
  }
  // Stepped grass, slate courses and supported young trees.
  g.stripe([391.25,11.5],[526.97,12.33],38.63,'granite',.077)
  g.stripe([399.64,10.45],[500.36,11.74],20.61,'lawn',.151,0xf3f1ad)
  for(let j=0;j<4;j++){
    const u=503.24+6*j
    patch(u,11.8,2.35,20.77,'lawn',.141,0xedf4b7,.013)
    patch(u+1.58,11.8,.119,20.74,0x9c9b8e,.165,.0,.013)
  }
  for(const side of signs){
    g.stripe([400,10.45+side*10.39],[500.3,11.74+side*10.39],.31,0xd4d1c4,.19)
    g.stripe([401.44,10.45+side*12.37],[500.67,11.74+side*12.37],3.65,'granite',.138)
    for(const x of [507.31,515.22])g.light(x,11.76+side*10.82,4.62)
  }
  // Name cut-outs on the lawn's eastern end, facing the East Gate.
  const name=edge(a,[506.18,14.22],[506.18,9.36])
  name.bar(.013,4.837,.052,.238,0x6a554d,.38,.021,0x928579)
  raised(name,'CUHK-SZ',.07,4.793,.232,1.321,.116,.188,0xba3f65,0x7c2545)
  k.flush('Library forecourt · reflecting water and main lawn')
}

function sunken(k,a){
  // West edge has a raised perimeter walk, east edge a long seating stair.
  // Retaining walls line up with the cuts in tools/precincts.py.
  const lo=site(k,lowerGrid,54.32),H=5.13
  for(const [x,z,w,d] of [[362.1,-48.22,72.5,15.55],[360.04,-2.57,69.52,15.73],[333.95,-25.32,15.09,30.35],[390.27,-25.32,16.15,30.35]]){
    a.post(x,z,w,d,-5.7,.068,0x928f89)
    a.patch(x,z,w,d,'granite',.112)
  }
  lo.patch(361.9,-25.43,41.45,30.4,'ash',.073)
  lo.patch(357.59,-24.69,26.19,18.52,'lawn',.147,0xcbd886)
  const west=edge(lo,[341.57,-40.24],[341.57,-10.56])
  west.panel(.1,29.5,.02,5.18,'greyBrick',.19)
  const north=edge(lo,[341.61,-40.36],[382.36,-40.36])
  north.curtain(.19,4.37,1,2.1,{fins:.117,light:0})
  north.panel(.2,38.43,.16,4.74,0x363c49,.44)
  north.sign(13.1,27.1,1.25,3.4,'香港中文大学（深圳）','Student Centre',{fg:'#d8bc8e'},.49)
  for(let i=0;i<10;i++){
    const x=342+i*3.88
    if(i<3||i>6)for(let j=0;j<3;j++){
      const c=north.l.q(x-342+2,.53,1.71+j*.76)
      const y=c[1]
      for(let r=0;r<5;r++){
        const point=(t,rad)=>north.l.q(x-342+2+Math.sin(t*pi*.4)*rad,.53,y-54.32+Math.cos(t*pi*.4)*rad)
        k.quad(point(r,.24),point(r+1,.24),point(r+1,.307),point(r,.307),[0x97a4be,0xd88c61,0xe0c693][j])
      }
    }
  }
  for(let j=0;j<28;j++){
    const x=371.33+j*.396,t=.242+j*.185
    lo.post(x,-25.54,.399,28.6,-.11,t,0x8d8b86)
    lo.patch(x,-25.54,.39,28.55,'granite',t+.013)
    if(j%4===1){
      lo.patch(x+.02,-23.01,.374,14.26,'hedge',t+.042,0xc4d884)
      lo.patch(x+.02,-35.33,.374,3.22,'hedge',t+.042,0xc4d884)
    }
  }
  for(let i=0;i<26;i++){
    const h=.315+i*.191
    lo.post(344.03,-21.116+i*.419,4.86,.426,.024,h,0x93928f,0xc8c5bf)
  }
  courtEdges(k,a,lo)
  k.flush('University quadrangle · sunken garden, bleachers and walks')
}
function studentQuadrangle(k){
  const s=site(k),a=site(k,lowerGrid,grade)
  s.patch(365.07,12.35,65.46,29,'granite',.082)
  s.patch(370.31,-80.8,55,56.91,'ash',.069)
  a.patch(368.6,-79.54,50.7,50,'granite',.085)
  const pond=[[352.62,-101.44],[352.21,-77.2],[352.06,-59.25],[366.5,-58.64],[385.1,-58.2],
    [385.85,-65.36],[381.29,-74.46],[384.13,-87.1],[388.13,-95.68],[385.77,-100.73],[366,-101.16]]
  shallowPool(a,pond,.66,1724,true)
  pondWall(a)
  for(const x of [349.8,389.68]){
    a.patch(x,-81.6,2.6,41.52,'sand',.138)
    for(let i=0;i<3;i++)a.light(x,-98+i*14,3.46)
  }
  a.fill(arc(386,-76.2,4.6,7.73),'granite',.161)
  a.tree(385.48,-76.14,3.22,.428)
  // The covered gallery, paving and lawn align with the two long facades.
  for(const [x,d] of [[329.77,8.926],[396.19,6.87]]){
    a.patch(x,-14,d,87.78,'granite',.145)
  }
  s.patch(365.15,7.67,52.93,23.04,'lawn',.144,0xd4ed9f)
  sunken(k,a)
  for(const x of [345.67,365.13,384.19]){
    s.tree(x,5.88,3.02,.47,3)
    s.bench(x+2.36,9.16)
  }
  // A tiled threshold around the student centre, including an open
  // approach parallel to the row of windows on the western side.
  s.patch(311,-49,37.03,70.39,'granite',.077)
  s.patch(294.3,-72.3,6.37,68.57,'paving',.099)
  for(let j=0;j<5;j++){
    s.tree(289.41,-40.35-j*13.62,4.22,.48)
    s.light(293.52,-46.35-j*13.62,4.45)
  }
  k.flush('Student quadrangle · paved terraces')
  coveredWalk(k,[327.58,29.93],[332.04,-44.19],7.4,[2.37,11.49,21.16,30.59,40.51,49.7,59.24,68.81],'student')
  coveredWalk(k,[393.71,30.8],[399.34,-48.56],7.15,[3,12.91,21.3,30.72,40.31,50.24,60.42,70.24,78],'library')
  coveredWalk(k,[337.82,-49.48],[395.95,-48.73],9.35,null,'link')
}

export function quadrangle(k){
  k.art.area('University quadrangle')
  studentQuadrangle(k)
  reflectingCourt(k)
}
