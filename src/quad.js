// Library, Student Centre and lower teaching buildings enclose this section
// of the long garden. Reference: university VR 1, 15–17 and 20–21.
import {raised} from './cast-type.js'
import {site,lowerGrid,smooth,arc,rectCorners,signs,between,pi} from './site.js'
import {pondWall,waterlilies} from './lotus.js'
import {flag,columnWrap,libraryWrap} from './gallery-art.js'
import {flowerTrough} from './horticulture.js'
import {groundcover} from './border.js'
import {reflectingGarden} from './pool-court.js'
import {shoppingWalk} from './retail-arcade.js'
import {studentGarden} from './sunken-garden.js'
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
  if(style==='library')return libraryWalk(s,w,length,rows)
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
      // The public colonnade is carried by the gallery slab. Its support
      // grid below is displaced towards the lawn at the shop crossing.
      const base=style==='student'&&j>=3?-.316:Math.min(-.385,k.at(...s.p(x,v))-grade-.492)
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
      if(!link)flag(s,style,x,side,j)
      post(x+1.34,side*1.72,.117,.117,4.92,5.05,0x545351)
      post(x+1.34,side*1.72,.083,.083,4.896,4.929,0xfff1ca)
    }
  }
  if(style==='student'){
    post(length-.275,0,.461,w-1.224,4.462,5.041,milk,milk,0,true)
    for(const d of signs)post(length-.275,d*(off-.43),.5,.448,4.435,4.586,milk,milk,0,true)
  }
  // Thin terracotta fins. Two faces convey both frontal width and depth
  // without modelling every hidden face of a solid extrusion.
  for(const side of signs){
    if(link&&side>0)continue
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
    pondBanner(s,w)
    // Paired flags are suspended from their own anchors, closer together
    // than the structural grid. In VR 20 they run along the pond-side bay.
    const hang=[347.089,352.197,357.112,363.466,368.21,369.816,371.499,372.968,
      374.973,377.189,382.229,389.894]
    for(const [j,u] of hang.entries())for(const d of signs)flag(s,style,u-start[0],d,j)
    for(let x=0;x<length;x+=.52)post(x,0,.128,w+.44,8.99,9.38,bronze)
  }
  k.flush('Double gallery · '+style)
}

function shallowPool(s,outline,rim,seed,lotus=false){
  const {k,fill,base}=s
  const P=lotus?smooth(outline,4):outline
  fill(P,'reflection',.104,lotus?0xabc3d3:0xeff0f1)
  s.path(P,rim,'sand',.177,true)
  for(let j=0;j<P.length;j++)s.panel(P[j],P[(j+1)%P.length],.09,.17,0xc5bcaa)
  if(!lotus)return
  waterlilies(s,seed,P,rim)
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
  // Across the timber walk from the tea shop, the curb and the
  // library link frame a second planted strip, short of the long lawn.
  const verge=[[400.873,25.014],[414.543,25.122],[414.47,30.06],[400.698,30.047]]
  for(let i=0;i<verge.length;i++)g.kerb(verge[i],verge[(i+1)%4],.123,.084,.217,0x8c8a7e,0xc2bfb0)
  g.fill(verge,'lawn',.192,0xe6f18f)
  for(const [x,v,r] of [[404.59,27.314,3.713],[408.34,26.218,2.987],[412.724,28.019,3.36]]){
    g.tree(x,v,r,.281,3,.196)
    a.base(arc(x,v,.413,.413),.165,.201,0x755134)
  }
  // Name cut-outs on the lawn's eastern end, facing the East Gate.
  const name=edge(a,[506.18,14.22],[506.18,9.36])
  name.bar(.013,4.837,.052,.238,0x6a554d,.38,.021,0x928579)
  raised(name,'CUHK-SZ',.07,4.793,.232,1.321,.116,.188,0xba3f65,0x7c2545)
  k.flush('Library forecourt · reflecting water and main lawn')
}

function studentQuadrangle(k){
  const s=site(k),a=site(k,lowerGrid,grade)
  s.patch(370.31,-80.8,55,56.91,'ash',.069)
  a.patch(368.6,-79.54,50.7,50,'granite',.085)
  const pond=[[352.62,-101.44],[352.21,-77.2],[352.25,-59.04],[352.45,-57.33],
    [354.46,-56.965],[367.27,-56.898],[377.64,-56.59],[380.58,-56.761],
    [380.56,-62.34],[380.174,-66.162],[381.29,-74.46],[384.13,-87.1],
    [388.13,-95.68],[385.77,-100.73],[366,-101.16]]
  shallowPool(a,pond,.461,1724,true)
  pondWall(a)
  for(const x of [349.8,389.68]){
    a.patch(x,-81.6,2.6,41.52,'sand',.138)
    if(x>380)for(let i=0;i<3;i++)a.light(x,-98+i*14,3.46)
  }
  a.fill(arc(386,-76.2,4.6,7.73),'granite',.161)
  a.tree(385.48,-76.14,2.226,.428)
  a.patch(368.842,-55.101,34.545,2.638,'granite',.136,0xc8bfae,.012)
  const p=[[354.58,-56.481],[367.27,-56.414],[377.29,-56.14]]
  a.path(p,.51,'granite',.172,false,0xcac8c6)
  a.path(p,.019,0x75736e,.181)
  k.passage('Lotus pond · gallery to water',a.q(371.436,-50.16,.147),a.q(371.436,-55.23,.147),
    a.q(355.313,-55.459,.142),a.q(348.383,-55.216,.148))
  // The covered gallery, paving and lawn align with the two long facades.
  for(const [x,d] of [[329.77,8.926],[396.19,6.87]]){
    a.patch(x,-14,d,87.78,'granite',.145)
  }
  a.patch(365.15,3.256,52.93,14.212,'lawn',.144,0xd4ed9f)
  shoppingWalk(k)
  k.art.area('University quadrangle')
  studentGarden(k)
  courtEdges(k,a)
  k.flush('University quadrangle · upper garden edges')
  // Tree seats on the gallery approach are part of libraryLawn.
  // A tiled threshold around the student centre, including an open
  // approach parallel to the row of windows on the western side.
  a.patch(311.39,-51.816,37.412,60.726,'granite',.087)
  a.patch(294.3,-72.3,6.37,68.57,'paving',.099)
  for(let j=0;j<5;j++){
    s.tree(289.41,-40.35-j*13.62,4.22,.48)
    s.light(293.52,-46.35-j*13.62,4.45)
  }
  k.flush('Student quadrangle · paved terraces')
  coveredWalk(k,[327.58,29.93],[332.04,-44.19],7.4,[2.37,11.49,21.16,30.59,40.51,49.7,59.24,68.81],'student')
  coveredWalk(k,[393.71,30.8],[399.34,-48.56],7.15,[3,12.91,21.3,30.72,40.31,50.24,60.42,70.24,78],'library')
  coveredWalk(k,[337.82,-50.69],[395.95,-49.94],7.009,null,'link')
}

export function quadrangle(k){
  k.art.area('University quadrangle')
  studentQuadrangle(k)
  reflectingCourt(k)
}

// The library crossing has a step in the fins above the two piers
// facing the lawn. Its parapet rises past the lower pergola.
function libraryWalk(s,w,length,rows){
  const {k,q,panel,post}=s,off=w/2-.774,f=length/2
  const rise=5.614,turn=40.212,top=10.081
  post(f,0,length,w,rise+.128,rise+.653,0xb7aea1,0xd3cbb7,0,true)
  post(f,0,length,w-.221,top-.588,top-.312,0xd9d6ca,0xbcb5ac,0,true)
  for(const h of [-off,0,off]){
    post(f,h,length,.33,rise-.166,rise+.227,0xe9e4dc,0xe4dfd0,0,true)
  }
  for(const [j,x] of rows.entries()){
    for(const side of signs){
      const v=side*off
      if(!s.clear(x,v,.42))continue
      const lo=Math.min(-.419,k.at(...s.p(x,v))-s.y(x,v)-.511)
      post(x,v,.724,.729,lo,rise+.234,milk)
      post(x,v,.724,.729,rise+.651,top-.577,milk)
      post(x,v,.741,.747,.052,.338,0xd9d8d0)
      libraryWrap(s,x,v,side,j)
      flag(s,'library',x,side,j)
      post(x,v*.38,.057,.051,4.482,rise+.175,0x746453)
    }
    post(x,0,.426,w-.711,rise-.234,rise+.262,milk,milk,0,true)
  }
  for(const side of signs){
    const v=side*(w/2+.065)
    for(const y of [rise+.302,rise+1.109,top-.639])post(f,v,length,.155,y,y+.095,0xb99c7a)
    panel([0,v],[length,v],rise+.459,rise+1.063,0x75594e)
    const n=Math.ceil(length/.358)
    for(let j=0;j<n;j++){
      const a=length*j/n
      const upper=side<0&&a<turn?12.036:top
      panel([a,v-.317*side],[a,v+.248*side],rise,upper,0x956d61)
      panel([a,v+.249*side],[a+.109,v+.249*side],rise,upper,j%3===0?0xe1c8b1:0xd2b7a7)
      if(upper>top)post(a,v+.617,.127,1.036,upper-.211,upper,0xcab192)
      if(a>=turn&&side<0){
        post(a,v-.947,.131,2.318,rise+.511,rise+.759,0xcdb7a1,0xe1cbab,0,true)
      }
    }
  }
  k.flush('Library gallery · stepped screen and inscribed columns')
}

// The camera under the western gallery resolves the two last groups
// of characters. The other view, from the lawn, shows the whole length.
function pondBanner(s,w){
  const {post,k,q}=s
  const start=11.179,end=47.375,z=w/2+.306,y=7.283,top=9.317
  post(29.065,z-.293,58.126,.328,6.819,7.691,0xe7e6dc,0xc6c5b6,0,true)
  for(let i=0;i<7;i++){
    const x=2.336+i*8.916
    post(x,z-.331,.379,.45,5.655,9.146,0xd8d6cb)
  }
  for(let i=0;i<=12;i++)post(start+(end-start)*i/12,z-.162,.067,.092,7.482,9.265,0xc4bbb0)
  post((start+end)/2,z-.116,end-start,.047,y,top,0x915694)
  k.art.illustration('Pond gallery · calligraphy',1536,112,(c,W,H)=>{
    const band=c.createLinearGradient(0,0,W,H)
    for(const [off,t] of [[0,'#8d418f'],[.33,'#98599c'],[.7,'#7a3f8c'],[1,'#a45ea3']])band.addColorStop(off,t)
    c.fillStyle=band;c.fillRect(0,0,W,H)
    c.strokeStyle='#e0b5ea91';c.lineWidth=14
    for(let j=0;j<21;j++){
      c.beginPath();c.ellipse(29+j*73,53+62*Math.sin(j*1.118),83,31,-.6,.27,4.762);c.stroke()
    }
    c.font='700 73px "Kaiti SC","STKaiti","KaiTi",serif'
    c.fillStyle='#fff5eb';c.textAlign='center';c.textBaseline='middle'
    for(const [i,row] of ['一腔熱血','百年大學','千載品牌','萬世良心'].entries()){
      for(let j=0;j<4;j++)c.fillText(row[j],82+i*382+j*76,59+3*Math.sin(i+j),72)
    }
  })([q(start,z,y),q(end,z,y),q(end,z,top),q(start,z,top)])
}
