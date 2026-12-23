// The western drainage channel lies between the practice wing and the
// college. The photographs show stone banks, a lower timber walk and
// planting terraces. Cross sections and the stair rises are approximate.
import {rectCorners,smooth,between,pi,signs} from './site.js'
import {piercedPlan} from './slab.js'
import {groundcover,flax} from './border.js'
import {sapling} from './horticulture.js'
import {beam,column} from './spatial.js'
import {stair} from './teaching.js'
import {randomStream} from './random.js'

const surf=-3.872,low=-2.157,high=.109,stone=0xb8b3a6,sand=0xdcd6c7
const iron=0x51565a,wood=0x87533d,bank=0x577c36
// Corners line up across the channel. North toe, south edge of water.
function stations(){
  const main=smooth([[-389.23,422.952,434.291],[-387.017,422.61,435.658],
    [-383.113,423.896,437.228],[-377.884,426.916,438.496],
    [-373.451,428.559,438.272],[-366.029,428.551,437.362],
    [-361.131,429.432,437.743],[-356.783,431.862,438.554],
    [-352.991,433.442,439.173],[-348.673,434.144,439.183]],4,false)
  return [[-397.274,428.767,434.291],[-394.796,426.312,434.291],
    [-392.218,424.458,434.291],...main,[-347.123,434.323,439.183],
    [-344.334,434.516,439.183],[-342.262,434.506,439.183],
    [-340.478,434.354,439.183],[-337.812,434.318,439.183]]
}
function rail(s,P,y=high){
  for(let i=1;i<P.length;i++){
    const a=P[i-1],b=P[i],len=s.k.dist(a,b),n=Math.ceil(len/1.666)
    for(let j=0;j<n;j++){
      const p=between(a,b,j/n)
      s.post(...p,.059,.066,y-.047,y+1.128,iron)
    }
    s.panel(a,b,y+.126,y+.972,'bridgeScreen',0x777763)
    s.kerb(a,b,.077,y+.978,y+1.023,iron)
    s.kerb(a,b,.119,y+1.06,y+1.135,wood,0xa48869)
  }
  s.post(...P.at(-1),.059,.066,y-.047,y+1.128,iron)
}
function walk(s,P){
  const {k}=s
  const route=P.filter(([x])=>x>=-389.23&&x<=-347.123).map(([x,n,z])=>[x,z+1.84])
  for(let i=1;i<P.length;i++){
    const [a,,b]=P[i-1],[x,,z]=P[i]
    const left=[a,b],right=[x,z]
    s.kerb([a,b+.139],[x,z+.139],.313,-4.468,low+.03,stone,sand)
    if(a< -389.23 || x> -347.123)continue
    const side=(d,h)=>[s.q(a,b+d,h),s.q(x,z+d,h)]
    const [A,B]=side(.244,low),[D,C]=side(3.345,low)
    k.art.skin('deck',[A,D,C,B],3.1,k.dist(left,right),0x778292)
    s.kerb([a,b+1.751],[x,z+1.751],3.093,-4.297,low-.075,0x847a71,0x6d6662)
    s.kerb([a,b+3.351],[x,z+3.351],.454,low-.196,low+.481,0xc7c9c6,0xe7e9e5)
    // Narrow metal strips between the dark boards.
    const n=Math.max(1,Math.round((x-a)/.248))
    for(let j=0;j<n;j++){
      const p=between(left,right,j/n)
      s.patch(p[0],p[1]+1.706,.013,2.97,0x4f4842,low+.008)
    }
  }
  rail(s,route.map(([x,z])=>[x,z-1.467]),low)
  // The down flight at the practice end is longer than either of the
  // two east flights, which are separated by a timber landing.
  const west=436.131,east=441.023,half=-.99
  stair(s,-389.23,west,low,high-low,8.044,2.868,pi,stone)
  stair(s,-347.123,east,low,half-low,3.289,2.868,0,stone)
  stair(s,-341.137,east,half,high-half,3.325,2.868,0,stone)
  s.post(-342.486,east,2.699,2.869,-4.28,half-.017,stone)
  s.patch(-342.49,east,2.68,2.872,'deck',half,0x778292,pi*.5)
  for(const j of signs)rail(s,[[-343.834,east+j*1.434],[-341.137,east+j*1.434]],half)
  const line=(pts,h)=>pts.map(p=>s.q(...p,h))
  k.passage('Music channel · boardwalk',...line(route,low))
  k.passage('Music channel · west stair',s.q(-399.81,west,high),s.q(-397.274,west,high),
    s.q(-389.23,west,low),s.q(-387.911,436.889,low))
  k.passage('Music channel · east stairs',s.q(-348.61,east,low),s.q(-347.123,east,low),
    s.q(-343.834,east,half),s.q(-341.137,east,half),s.q(-337.812,east,high),s.q(-333.191,east,high))
}

function garden(s,P){
  const {k}=s,rng=randomStream(2576)
  for(let i=1;i<P.length;i++){
    const [a,c,b]=P[i-1],[x,n,z]=P[i]
    // Each section joins the gravel toe, turf and upper walking path
    // without putting a horizontal terrain face through the garden.
    const strip=(u,v,h,d,e,y,key,tone)=>{
      const A=s.q(a,u,h),B=s.q(x,v,h),C=s.q(x,e,y),D=s.q(a,d,y)
      k.art.skin(key,[A,B,C,D],k.dist([a,u],[x,v]),Math.hypot(u-d,h-y),tone)
    }
    const back=t=>Math.max(415.328,t-8.322)
    strip(c+.11,n+.11,surf-.164,c-.779,n-.779,surf+.483,'mosaic',0xd7ccb8)
    strip(c-.779,n-.779,surf+.483,back(c),back(n),high,'lawn',0xc6efa1)
    const len=x-a
    for(let j=0;j<len/.33;j++){
      const t=j*.33/len,X=a+t*len,Z=c+t*(n-c)
      const size=.09+.13*rng()
      column(s,X,Z-.086-rng()*.389,size,surf-.18,surf+size*1.387,
        [0x87765d,0x938368,0x897c6b,0x685d49][j%4],6,.028)
      if((i+j)%5===1)flax(s,X,Z-.98,surf+.523,.28+.433*rng())
    }
    if(i%8===2&&i>2){
      sapling(s,a,back(c)+.347,1.144+rng()*.234,high-.23,2.661*i)
      groundcover(s,a,back(c)+.32,1.98,.651,.347,13,high-.206)
    }
    const B=b+3.416,Z=z+3.416
    strip(B,Z,low-.16,B,Z,low+.342,'limestone',0xd6cbbc)
    strip(B,Z,low+.342,B+.651,Z+.651,low+.393,'hedge',0xc6eb96)
    strip(B+.651,Z+.651,low+.393,B+.651,Z+.651,-.76,'limestone',0xb7ad9d)
    strip(B+.651,Z+.651,-.76,B+2.096,Z+2.096,-.622,'hedge',0xd6e6b3)
    strip(B+2.096,Z+2.096,-.622,B+2.096,Z+2.096,high+.06,'limestone',0xece2d9)
    strip(B+2.096,Z+2.096,high+.06,B+3.648,Z+3.648,high,'lawn',0xdde4ad)
    const X=(x+a)/2,V=(b+z)/2
    if(i%2)groundcover(s,X,V+4.576,len+.53,.82,.852,9,-.718)
    if(X> -389&&X< -347)flax(s,X,V+3.816,low+.441,.768)
  }
  rail(s,P.map(([x,,z])=>[x,z+5.859]),high+.104)
}

function outfall(s,x,z,w,dir){
  // Recessed grilles terminate the visible watercourse at the bridges.
  s.post(x,z,.53,w,-4.239,high,stone,sand)
  s.post(x+dir*.291,z,.124,w-.41,surf-.119,surf+2.416,0x232421)
  for(let i=0;i<Math.floor((w-.82)/.229);i++)
    s.post(x+dir*.384,z-w/2+.474+i*.229,.099,.065,surf-.174,surf+2.438,iron)
  rail(s,[[x,z-w/2],[x,z+w/2]],high)
}
export function channel(s){
  const {k}=s
  const P=stations()
  const north=P.map(([x,n])=>[x,Math.max(415.328,n-8.322)])
  const south=P.map(([x,n,z])=>[x,z+7.064])
  const hole=[...north,...south.slice().reverse()]
  const pool=[...P.map(([x,z])=>[x,z]),...P.map(([x,n,z])=>[x,z]).reverse()]
  piercedPlan({...s,landscaped:true},rectCorners(-367.5,431.14,75.29,49.811),[hole],high,'lawn',.241,0x958576,0xcde6b5)
  s.fill(pool,'lagoon',surf,0xeecc9d)
  // Return the sides of the stairs to the terrace. Do not span the
  // openings where the landings meet the upper path.
  for(const [index,j] of [[0,1],[-1,-1]]){
    const [x,n,b]=P.at(index),u=north.at(index)[1],z=south.at(index)[1]
    s.panel([x,u],[x,n+.076],-4.317,high,'limestone',0xd4cec1)
    s.panel([x,b+3.28],[x,z],-4.317,high,'limestone',0xd4cec1)
    outfall(s,x-j*.201,(n+b)/2,b-n,j)
    rail(s,[[x,u],[x,n-.111]],high)
    rail(s,[[x,b+3.365],[x,b+5.854]],high)
    const d=j>0?4.789:4.126
    s.patch(x-j*d*.5,b+1.838,d+.022,3.807,'ash',high+.036)
  }
  garden(s,P)
  walk(s,P)
  const lower=smooth([[-404.251,416.32],[-396.263,414.934],[-381.649,412.713],[-372.773,416.724],
    [-360.373,418.593],[-348.112,422.16],[-341.546,423.795],[-338.117,424.139],[-336.628,425.749],[-336.464,431.773],
    [-336.494,439.827],[-335.102,444.977],[-327.416,452.792]],4,false)
  s.path(lower,2.515,'sand',.135)
  s.path(lower,2.237,'asphalt',.148)
  s.path([[-401.282,412.573],[-400.64,419.82],[-400.465,436.32],[-398.343,445.763],[-396.08,450.083]],3.343,'ash',.162)
  s.path([[-335.714,441.081],[-332.016,445.718],[-326.361,449.433]],3.372,'piazza',.165)
  for(const [x,z] of [[-394.424,417.166],[-384.248,409.31],[-366.09,413.541],
    [-351.829,424.391],[-349.78,449.511],[-369.394,445.082],[-382.739,444.476],[-395.31,442.731]]){
    s.tree(x,z,2.802+(z%1),.377,3,high)
    groundcover(s,x,z,2.018,1.133,.637,17,.126)
  }
  for(const [x,z] of [[-390.437,441.88],[-371.72,445.214],[-351.412,447.568]]){
    s.post(x,z,.136,.176,.084,4.271,iron)
    beam(k,s.q(x,z,2.66),s.q(x+.69,z-.484,4.215),.103,.097,0x42494b)
    s.post(x+.647,z-.478,.181,.176,4.213,4.283,0xffe5b7)
  }
  k.passage('Music channel · garden path',...lower.slice(1,-1).map(p=>s.q(...p,.153)))
  k.flush('School of Music · channel, planted banks and boardwalk')
}
