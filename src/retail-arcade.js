// The architectural description places a continuous shopping walk
// beneath the garden, between the Student Centre and Teaching. The
// shop relationships follow VR 132/134/135/155/138. Neither the corridor
// lengths nor the size of the roof light are surveyed dimensions.
import {site,lowerGrid,pi,signs} from './site.js'
import {edge,metal,frame,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {opposingShops} from './salon.js'
import {bookstore,bookCorner} from './uchiyama.js'
import {entranceGlass} from './teaching-halls.js'

const cream=0xe0dcd5
const lg=54.33,base=59.45-lg,stone=0xc3beb3,steel=0x636262
const west=343.911,east=378.112,top=16.101,bottom=24.573
const book=bookCorner,other=book+6.926,spine=book+3.595

function lightCourt(s,panes){
  const {post,patch,q,k}=s,h=base+.106
  // Carry the grass walk and both end pavements on a single cut slab.
  // The larger opening at the far side meets the stone edge of Teaching D.
  const window=[[west,top],[east,top],[east,bottom],[west,bottom]]
  const outline=[[332.34,11.957],[395.84,11.957],[395.84,30.706],[332.34,30.706]]
  piercedPlan({...s,landscaped:true},outline,[window],h,'granite',.629,0xd3cfc7)
  for(const [x,w,z,d] of [[334.148,21.7,34.168,10.93],[355.34,23.84,39.66,2.67],[386.389,12.55,39.916,1.677]]){
    post(x,z,w,d,base-.579,base+.011,stone,milk,0,true)
    patch(x,z,w,d,'granite',base+.074)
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
    for(let i=0;i<211;i++)post(west-.376+i*.166,z,.023,.026,h+.054,h+1.011,frame)
  }
  for(const x of [west-.411,east+.417]){
    s.rail([x,top-.362],[x,bottom+.351],h,1.038,frame,.696)
    for(let i=0;i<58;i++)post(x,top-.302+i*.157,.023,.024,h+.054,h+1.013,frame)
  }
  for(const x of [341.722,350.746,361.014,377.084]){
    post(x,25.031,.468,.461,-.215,base-.337,milk)
    post(x,25.031,.517,.512,-.04,.275,metal)
  }
  for(let j=0;j<6;j++){
    const x=344.427+j*6.478
    post(x,(top+bottom)/2,.162,bottom-top+.312,base-.69,base-.434,cream,stone,0,true)
    for(const z of [top+.308,bottom-.31]){
      post(x,z,.249,.861,base-.714,base-.658,0xfdf2d8,milk,0,true)
      s.diffuser(x,z,base-.746,.233,.833,5.176,4.221,.918)
    }
  }
  // The short stone frames around the grass terraces visible in VR 17.
  for(let j=0;j<4;j++){
    const x=342.52+j*12.313,z=j===2?7.615:5.972,m=j%2?1:-1
    post(x,z,4.264,.287,h+.026,h+.275,0xa29b8e,0xd3cebc)
    post(x+m*2.004,z+2.105,.261,4.22,h+.018,h+.262,0xa29b8e,0xd3cebc)
  }
  k.passage('Student lawn · beside the upper roof light',q(337.271,14.698,h),q(389.244,14.698,h),
    q(389.244,27.413,h),q(349.526,27.411,h))
  k.flush('Student Centre to Teaching D · cut lawn and roof-light structure')
}

// Grey open-cell ceiling in front of The Place and the hair salon.
// Some cells are filled with small inset spots or perforated baffles.
export function ceilingGrid(f,a,b,c,d,h=3.981){
  const {post}=f,x=(a+b)/2,z=(c+d)/2,w=b-a,depth=d-c
  post(x,z,w,depth,h+.485,h+.673,0x34383b,frame,0,true)
  for(let j=0;j<=depth/.711;j++){
    const v=c+.711*j
    post(x,v,w,.042,h,h+.19,0x686866,metal,0,true)
    if(j%4===0)post(x,v+.261,w,.054,h+.234,h+.336,0x6c2d37,frame,0,true)
  }
  for(let j=0;j<=w/.729;j++){
    const u=a+j*.729
    post(u,z,.041,depth,h-.009,h+.194,steel,metal,0,true)
    if(j%5===2)post(u+.26,z,.377,depth,h+.232,h+.409,metal,metal,0,true)
  }
  for(let i=0;i<depth/2.844;i++)for(let j=0;j<w/2.912;j++){
    const u=a+(j+.393)*2.912,v=c+(i+.357)*2.844
    if(u>b||v>d)continue
    post(u,v,.123,.123,h-.095,h+.481,frame)
    post(u,v,.118,.117,h-.122,h-.083,0xffeac1,milk,0,true)
    f.diffuser(u,v,h-.137,.112,.114,4.538,h-.333,.939)
  }
}


function tradingWalk(s){
  const {k,post,patch,q}=s
  // Follow the wall returns, with no hidden paving extending through
  // the retaining walls or under the solid base of the west court.
  for(const [a,b,c,d] of [[342.31,378.092,1.59,15.711],[339.612,378.092,15.711,25.687],
    [book-21.024,other+.066,25.687,44.994],[book-.17,other+.069,44.994,51.697]]){
    post((a+b)/2,(c+d)/2,b-a,d-c,-.613,-.019,stone)
    patch((a+b)/2,(c+d)/2,b-a,d-c,'granite',0,0xf1eeeb)
  }
  post(340.908,15.742,2.911,.268,-.279,base-.236,cream)
  post(372.972,25.321,10.623,.35,-.279,base-.286,cream)
  const y=.102
  // A short transition spanning the joint between the two retained slabs.
  const P=[[361.23,1.61,y],[366.091,1.61,y],[366.091,3.347,0],[361.23,3.347,0]]
  k.art.floor('granite',P.map(a=>q(...a)),P.map(([x,z])=>[x,z]),0xf1eeeb,true)
  post(378.341,10.057,.581,31.776,-.28,base-.219,cream)
  post(342.237,8.591,.27,14.415,-.32,base-.226,cream)
  post(book-21.141,30.293,.264,29.569,-.232,base-.268,cream)
  post(344.577,48.259,.42,6.317,-.131,base-.254,cream)
  for(const x of [366.113])post(x,-2.061,.281,7.787,-.073,base-.4,cream)
  for(const [x,x0,z,z0] of [[361.239,366.047,-4.132,3.68],[356.437,366.047,3.68,16.145],[book,other,25.657,51.416]]){
    ceilingGrid(s,x,x0,z,z0)
    for(const u of [x+.694,x0-.715]){
      post(u,(z+z0)/2,.581,z0-z,3.885,3.996,0xb2b4b3,metal,0,true)
      for(let v=z+.121;v<z0;v+=.197){
        for(const m of signs)post(u+.118*m,v,.101,.031,3.867,3.894,0x686967,steel,0,true)
      }
    }
  }
  post(361.328,-5.584,.296,.332,-.018,base-.397,cream)
  for(const x of [361.371,365.957]){
    post(x,-5.996,.49,.498,-.038,base-.451,cream)
    post(x,.501,.436,.463,-.057,base-.451,cream)
  }
  // Stone pool planters at the skylight, with low stone lips round the pots.
  for(const [x,z] of [[375.227,19.102],[374.149,22.296],[345.257,20.122],[348.899,21.841]]){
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
  post(other+.131,38.421,.267,26.071,-.089,4.697,cream)
  post(book-10.559,45.058,21.258,.226,-.197,4.655,cream)
  post(book-.115,48.204,.253,6.481,-.076,4.67,cream)
  const g=edge(s,[other,25.264],[other,51.397])
  g.bar(0,g.w,.018,.232,metal,.117,-.037)
  for(let i=0;i<13;i++){
    const x=i*2.021
    g.panel(x+.149,x+1.982,.255,3.886,'quartz',.019,0xcecfcb)
    g.panel(x+.035,x+.122,.292,3.891,0x97958e,.026)
  }
  k.passage('Campus cards to the retail arcade',q(347.181,-8.16,y),q(363.328,-8.16,y),
    q(363.328,1.591,y),q(363.328,3.417),q(363.328,9.613),q(359.328,9.613),q(359.328,21.206))
  const pass=[q(359.328,21.206),q(spine,21.206),q(spine,27.412),q(spine,41.548),
    q(spine,51.248),q(spine,52.911,.018),q(365.234,52.911,.018),
    q(365.234,54.294,.018),q(361.59,54.294,.018),q(361.59,57.864,.018),q(364.012,60.112,.018),q(368.82,62.61,.02)]
  k.passage('Roof light through to Teaching D',...pass)
  k.flush('Lower shopping walk · public arcade, open ceilings and planters')
}

export function shoppingWalk(k){
  const s=site(k,lowerGrid,lg),panes=[]
  k.art.area('Student Centre to Teaching D')
  lightCourt(s,panes)
  tradingWalk(s)
  opposingShops(s,panes)
  bookstore(s,panes)
  entranceGlass(k,panes,'Shopping walk · roof glazing and folding doors')
}
