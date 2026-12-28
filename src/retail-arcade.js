// The architectural description places a continuous shopping walk
// beneath the garden, between the Student Centre and Teaching. The
// shop relationships follow VR 132/134/135/155/138. Neither the corridor
// lengths nor the size of the roof light are surveyed dimensions.
import {site,lowerGrid,pi,rectCorners,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {scooter} from './bike-park.js'
import {chair} from './hall-furniture.js'
import {printWalk} from './print-arcade.js'
import {opposingShops} from './salon.js'
import {bookstore,bookCorner} from './uchiyama.js'
import {entranceGlass} from './teaching-halls.js'

const cream=0xe0dcd5
const lg=54.33,base=59.45-lg,stone=0xc3beb3,steel=0x636262
// Pivot of the storefront plan. Along its positive Z axis the blue
// wall and bookshop lead to the lower garden. The outside stair for
// FamilyMart lies in the opening on the other side of VR 135.
const pivot=[722.36,34.78]
const west=343.911,east=374.104,top=11.674,bottom=18.568
const book=bookCorner,other=366.142,spine=362.124

function lightCourt(s,panes){
  const {post,patch,q,k}=s,h=base+.106
  // Carry the grass walk and both end pavements on a single cut slab.
  // The larger opening at the far side meets the stone edge of Teaching D.
  const window=[[west,top],[east,top],[east,bottom],[west,bottom]]
  const outline=[[332.34,9.566],[395.84,9.566],[395.84,30.706],[332.34,30.706]]
  piercedPlan({...s,landscaped:true},outline,[window,[[374.921,19.467],[380.644,19.467],[380.644,22.932],[374.921,22.932]]],h,'granite',.629,0xd3cfc7)
  for(const [x,w,z,d] of [[334.148,21.7,34.168,10.93],[355.34,23.84,39.66,2.67],[386.389,12.55,39.916,1.677]]){
    post(x,z,w,d,base-.579,base+.011,stone,milk,0,true)
    patch(x,z,w,d,'granite',base+.074)
  }
  // Short return of the lightwell above the planters at GBC.
  for(const v of [19.467,22.932]){
    post(377.783,v,5.977,.178,h-.29,h+.162,frame)
    s.rail([374.716,v],[380.864,v],h,1.048,frame,.686)
  }
  for(let i=0;i<7;i++){
    const x=374.921+i*.954
    post(x,21.2,i===0||i===6?.202:.067,3.585,h-.162,h+.164,frame)
    if(i===0||i===6)s.rail([x,19.406],[x,22.944],h,1.041,frame,.624)
    if(i<6)panes.push([q(x,19.467,h+.121),q(x+.954,19.467,h+.121),q(x+.954,22.932,h+.121),q(x,22.932,h+.121)])
  }
  // Daylight strip visible just beyond the stepped grass beds. Grey-
  // green glass over a shallow steel grid lights the lower junction.
  const y=h+.141
  for(const z of [top,bottom]){
    post((west+east)/2,z,east-west+.396,.317,h-.541,y,frame,metal,0,true)
    for(const m of signs)post((west+east)/2,z+m*.184,east-west+.52,.068,y-.063,y+.013,0x969696)
  }
  for(const x of [west,east])post(x,(top+bottom)/2,.36,bottom-top,h-.583,y+.016,frame,metal,0,true)
  const dz=(bottom-top)/5,dx=(east-west)/22
  for(let j=0;j<=22;j++){
    const x=west+dx*j
    post(x,(top+bottom)/2,j%4?.062:.124,bottom-top+.106,y-(j%4?.194:.425),y+.027,steel,metal,0,true)
    if(j===22)break
    panes.push([q(x,top,y),q(x+dx,top,y),q(x+dx,bottom,y),q(x,bottom,y)])
  }
  for(let i=1;i<5;i++)post((west+east)/2,top+dz*i,east-west,.088,y-.176,y+.022,steel,metal,0,true)
  for(const z of [top-.357,bottom+.346]){
    s.rail([west-.423,z],[east+.417,z],h,1.032,frame,.995)
    for(let i=0;i<188;i++)post(west-.376+i*.166,z,.023,.026,h+.054,h+1.011,frame)
  }
  for(const x of [west-.411,east+.417]){
    s.rail([x,top-.362],[x,bottom+.351],h,1.038,frame,.696)
    for(let i=0;i<48;i++)post(x,top-.302+i*.157,.023,.024,h+.054,h+1.013,frame)
  }
  for(const x of [337.474,344.109,371.142]){
    post(x,25.031,.468,.461,-.215,base-.337,milk)
    post(x,25.031,.517,.512,-.04,.275,metal)
  }
  for(let j=0;j<6;j++){
    const x=344.427+j*5.801
    post(x,(top+bottom)/2,.162,bottom-top+.312,base-.69,base-.434,cream,stone,0,true)
    for(const z of [top+.308,bottom-.31]){
      post(x,z,.249,.861,base-.714,base-.658,0xfdf2d8,milk,0,true)
      s.diffuser(x,z,base-.746,.233,.833,5.176,4.221,.918)
    }
  }
  // The short stone frames around the grass terraces visible in VR 17.
  for(let j=0;j<4;j++){
    const x=342.52+j*12.313,z=j===2?4.474:3.17,m=j%2?1:-1
    post(x,z,4.264,.287,h+.026,h+.275,0xa29b8e,0xd3cebc)
    post(x+m*2.004,z+2.105,.261,4.22,h+.018,h+.262,0xa29b8e,0xd3cebc)
  }
  k.passage('Student lawn · beside the upper roof light',q(337.271,10.674,h),q(389.244,10.674,h),
    q(389.244,27.413,h),q(349.526,27.411,h))
  k.flush('Student Centre to Teaching D · cut lawn and roof-light structure')
}

// Grey open-cell ceiling in front of The Place and the hair salon.
// Some cells are filled with small inset spots or perforated baffles.
export function ceilingGrid(f,a,b,c,d,h=3.47,strips=[]){
  const {post,q,k}=f,x=(a+b)/2,z=(c+d)/2,w=b-a,depth=d-c
  const pitch=.333,span=8*pitch
  post(x,z,w,depth,h+.764,h+.817,0x38352f,frame,0,true)
  for(let j=0;j<=depth/pitch;j++){
    const v=c+pitch*j
    post(x,v,w,.019,h,h+.106,0x83817d,metal,0,true)
    if(j%6===2)post(x,v+.093,w,.038,h+.404,h+.453,j%12===2?0x983d2d:steel)
    if(j%9===1)post(x,v+.214,w,.056,h+.536,h+.62,0xbcb6ab,frame,0,true)
  }
  for(let j=0;j<=w/pitch;j++){
    const u=a+j*pitch
    post(u,z,.018,depth,h-.004,h+.109,0x8e8d8b,metal,0,true)
    if(j%10===1)post(u+.113,z,.392,depth,h+.268,h+.513,0x787675,metal,0,true)
    if(j%4===1)post(u-.146,z,.038,depth,h+.221,h+.267,steel)
  }
  for(let i=0;i<depth/span;i++)for(let j=0;j<w/span;j++){
    const u=a+(j+.526)*span,v=c+(i+.06)*span
    if(u>b-.091||v>d-.091||strips.some(([l,r])=>v>l&&v<r))continue
    post(u,v,.116,.113,h+.028,h+.761,frame)
    post(u,v,.104,.105,h+.014,h+.04,0xffeccb,milk,0,true)
    f.diffuser(u,v,h-.027,.112,.114,4.538,h-.307,1.046)
  }
  for(const [l,r] of strips){
    const pitch=1.332
    post(x,(l+r)/2,w,r-l,h-.035,h+.071,metal)
    const pts=rectCorners(x,(l+r)/2,w,r-l)
    k.art.floor('stripMetal',pts.map(p=>q(...p,h-.037)),pts.map(([u,v])=>[v-l,u-a]),0xf5efdf,true)
    for(let j=a+.652;j<b;j+=pitch)post(j,(l+r)/2,.009,r-l,h-.045,h-.031,steel,steel,0,true)
  }
}

function arcadeStone(f,points){
  // 135d resolves the square joint grid and its origin relative to
  // the salon door. Keep UVs aligned on both sides of the sloped joint.
  function strip(p,shades){
    const uv=p.map(([u,v])=>[(u-363.781)*.992,(v-9.531)*.992])
    f.k.art.floor('honedTile',p.map(pt=>f.q(...pt)),uv,shades,true)
  }
  if(points[0].length>2)return strip(points,0xfffcf3)
  // 135 l/r/d. Tungsten pools between the yellow windows give way to
  // diffuse daylight at the glazed roof. Keep the tint continuous even
  // across the adjoining slab that carries the edge of the skylight.
  const [u,a]=points[0],[U,b]=points[2]
  const shades=[[-17,0xfff8ec],[-2,0xe2c581],[3,0xad915f],[7.1,0xa28c61],
    [9.7,0xb39d87],[11.43,0xfff7f1],[15.81,0xfffaf8],[19.84,0xfffaff],[28.71,0xece5df],[41,0xfffcf3]]
  const ramp=(a,b,r)=>{
    const channel=s=>Math.round((a>>s&255)*(1-r)+(b>>s&255)*r)
    return channel(16)<<16|channel(8)<<8|channel(0)
  }
  for(let j=1;j<shades.length;j++){
    const [l,c]=shades[j-1],[r,d]=shades[j]
    const start=Math.max(a,l),stop=Math.min(b,r)
    if(stop<=start)continue
    const t=ramp(c,d,(start-l)/(r-l)),v=ramp(c,d,(stop-l)/(r-l))
    strip([[u,start],[u,stop],[U,stop],[U,start]],[t,v,v,t])
  }
}

function tradingWalk(s,campus){
  const {k,post,q}=s,y=.102
  // The shop wall abuts the card office. The pavement rises gently
  // over the last pair of bays to meet the quadrangle's granite.
  for(const [a,b,c,d] of [[351.067,378.114,-16.68,15.81],[336.788,378.114,15.81,40.712],
    [336.788,351.067,10.916,15.81],[342.712,351.067,3.68,10.916]]){
    post((a+b)/2,(c+d)/2,b-a,d-c,-.593,-.021,stone)
    arcadeStone(s,rectCorners((a+b)/2,(c+d)/2,b-a,d-c))
  }
  const P=[[356.947,38.881,0],[366.148,38.881,0],[366.148,40.721,y],[356.947,40.721,y]]
  arcadeStone(s,P)
  post(361.548,40.739,9.22,.145,-.129,y,metal)
  post(378.283,4.394,.329,41.989,-.143,base-.113,cream)
  post(336.991,25.766,.254,29.658,-.172,base-.123,cream)
  post(341.829,12.844,9.367,3.011,3.977,base-.197,cream,milk,0,true)
  ceilingGrid(s,357.782,365.921,-1.915,3.68,3.478)
  ceilingGrid(s,357.67,366.047,3.68,15.803,3.478,[[9.748,11.078],[13.484,14.773]])
  post((book+other)/2,33.34,other-book,15.291,4.067,4.526,0xd5d0c9,milk,0,true)
  for(let j=0;j<5;j++){
    const x=book+1.123+j*1.723
    post(x,33.401,.034,15.418,3.777,3.831,steel,metal,0,true)
    for(let i=0;i<5;i++){
      const z=26.767+2.463*i
      post(x,z,.036,.038,3.715,4.131,metal)
      post(x,z,.173,.171,3.564,3.735,cream,milk,0,true)
      s.diffuser(x,z,3.553,.168,.168,3.611,3.299,.963)
    }
  }
  // Inset access hatch beside the salon, visible in 135r and 135d.
  // The cover uses the surrounding floor's joint directions.
  const cover=(u,v,w,d,y,c)=>s.patch(u,v,w,d,c,y)
  cover(362.003,12.699,1.507,1.029,.004,0x77776f)
  cover(362.003,12.699,1.489,1.011,.005,0xc4bfb3)
  cover(362.003,12.699,1.436,.957,.006,steel)
  cover(362.003,12.699,1.414,.936,.007,0xd8d5c8)
  cover(362.003,12.699,.014,.935,.008,0xb7b7af)
  for(const u of [361.376,362.624]){
    cover(u,12.699,.091,.23,.009,0x9e9d96)
    cover(u,12.699,.037,.146,.01,0x3d403f)
    for(const v of [12.601,12.796])cover(u,v,.023,.012,.011,metal)
  }
  // Deep lateral beams over both ends of the covered passage.
  for(const z of [25.486,34.224,39.631])post(361.534,z,9.146,.336,3.014,4.378,0xc1b9af,metal,0,true)
  for(const x of [356.987,361.318,365.197]){
    post(x,-2.038,.617,.689,-.09,4.556,0xd1c9bb,cream)
    post(x,-2.038,.655,.725,.009,.113,metal)
  }
  post(365.619,-2.034,.741,.788,-.041,4.573,cream)
  post(361.966,-2.117,8.65,.761,2.887,4.515,0xb9b3a6,steel,0,true)
  for(const y of [2.741,2.817,2.909])post(361.966,-1.937,8.673,.132,y,y+.053,steel,metal,0,true)
  for(const u of [359.464,363.477]){
    post(u,-4.196,.206,1.303,3.717,3.832,milk,cream,0,true)
    s.diffuser(u,-4.196,3.701,.174,1.283,4.696,3.512,2.031)
  }
  // Solid side walls turn away just before the courtyard. At the end
  // of the left opening the player sees the real quarter-turn stair.
  post(366.106,-8.974,.296,15.49,-.029,4.469,cream)
  post(370.951,-16.503,9.73,.249,-.053,4.506,cream)
  post(355.284,-6.334,.246,9.322,-.034,4.433,cream)
  post(353.217,-10.873,4.419,.212,-.055,4.487,cream)
  post(354.196,-3.371,6.241,19.489,3.923,4.451,cream,milk,0,true)
  post(351.191,4.223,.246,4.864,-.071,4.518,cream)
  post(361.888,-9.258,8.292,14.972,4.018,4.457,cream,milk,0,true)
  post(366.024,-3.221,.204,1.723,-.045,4.504,0xe2dbcd)
  const left=edge(s,[355.412,-2.246],[355.412,-10.672])
  left.bar(2.332,3.719,.027,2.347,frame,.047)
  for(const x of [2.384,3.052])left.panel(x,x+.619,.056,2.298,milk,.068)
  left.panel(4.361,5.873,1.037,2.823,'airScreen',.055,0x666359)
  left.sign(6.221,6.954,1.447,1.984,'下首层','LG',{bg:'#653e6d',fg:'#fffbe1'},.056)
  post(356.682,-7.86,.607,1.154,.776,.834,metal)
  for(const z of [-8.321,-7.399])post(356.682,z,.197,.119,.009,.776,frame)
  for(const m of signs)chair(s,356.819,-7.86+m*.978,m===1?0:pi,0x625045,true)
  scooter(s,365.422,-4.107,pi-.118,.021,28,0x414540)
  scooter(s,365.472,-6.044,pi-.314,.021,29,0x555a67)
  // Stone pool planters at the skylight, with low stone lips round the pots.
  for(const [x,z] of [[375.812,17.569],[370.609,17.588]]){
    const ring=(R,y)=>Array.from({length:20},(_,j)=>q(x+R*Math.sin(j*pi/10),z+R*Math.cos(j*pi/10),y))
    const lo=ring(.862,.022),hi=ring(1.478,.619),inside=ring(1.229,.617)
    for(let i=0;i<20;i++){
      const j=(i+1)%20
      k.quad(lo[i],lo[j],hi[j],hi[i],0xe6e3d8)
      k.quad(hi[i],hi[j],inside[j],inside[i],milk)
      k.triangle(inside[i],inside[j],q(x,z,.47),0x696141)
    }
    s.tree(x,z,1.159,.263,4,.537)
  }
  // Offset the arcade walls for the glazed corner of the bookshop.
  // 135r. Parked two-wheeler by the white corner, then chairs and
  // individual tables under the long timber fascia. Leave the door clear.
  scooter(s,358.418,27.297,-1.153,.021,19,0x3f4242)
  for(const v of [28.995,31.263,33.541,39.668]){
    const x=357.874
    post(x,v,.131,.131,.011,.728,frame)
    post(x,v,.506,.514,.012,.068,metal)
    post(x,v,.696,.717,.712,.768,0x80593f,0xc1a379)
    for(const m of signs)chair(s,x,v+m*.728,m===1?0:pi,0x926b45,true)
    post(x+.216,v,.132,.138,.768,.895,cream)
  }
  // Work in the same lower-grid coordinates as Campus Card Services
  // for the two approaches. The cafe, lobby and court are never swapped.
  const grid=campus.q
  k.passage('Campus cards to the retail arcade',grid(342.166,-8.16,y),grid(360.236,-8.16,y),
    grid(360.236,-5.953,y),grid(360.236,-4.027),q(362.124,21.206),q(363.527,15.261),q(363.527,9.48))
  const start=q(363.527,9.48)
  k.passage('Lower retail · from salon to skylight',start,q(363.527,15.261),q(362.124,21.206))
  k.passage('Lower retail · toward the mirrors',start,q(364.841,9.617),q(367.799,9.617,.044),
    q(367.799,6.955,.044),q(371.661,6.955,.044))
  k.passage('Lower retail · across to lounge',start,q(359.328,9.562),q(355.522,9.562,.044))
  k.passage('Lower retail · from skylight to book entrance',q(362.124,21.206),q(352.418,21.206))
  const pass=[q(spine,37.131),q(spine,27.416),q(spine,21.206),q(363.527,15.261),start,
    grid(358.752,34.851),grid(358.785,38.118),grid(358.919,45.124),
    grid(358.933,48.797),grid(360.423,50.421),grid(362.927,51.176),
    grid(364.352,51.248),grid(364.352,52.911,.018),grid(365.234,52.911,.018),
    grid(365.234,54.294,.018),grid(361.59,54.294,.018),grid(361.59,57.864,.018),grid(364.012,60.112,.018),grid(368.82,62.61,.02)]
  k.passage('Roof light through to Teaching D',...pass)
  k.flush('Lower shopping walk · public arcade, open ceilings and planters')
}

export function shoppingWalk(k){
  const campus=site(k,lowerGrid,lg),panes=[]
  const s=site(k,[...campus.p(...pivot),campus.angle+pi],lg)
  k.art.area('Student Centre to Teaching D')
  k.art.sheen('honedTile',3.47,0xffdc88,.331)
  lightCourt(campus,panes)
  tradingWalk(s,campus)
  opposingShops(s,panes)
  bookstore(s,panes)
  printWalk(campus,panes)
  entranceGlass(k,panes,'Shopping walk · roof glazing and folding doors')
}
