// Block A has two grids. The diagonal frontage of OSM 544063815 is
// the line between the steps and the upper rooms (VR 235 left). In the
// same frame +v points out into the square and +u out through the east arch.
import {edge,parapet,frame,metal,milk} from './envelope.js'
import {pi,signs} from './site.js'
import {partition,room,white} from './community-rooms.js'
import {wall} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'
import {screenBay} from './residential.js'
import {groundcover} from './border.js'
import {deskA} from './dili-lobbies.js'
import {gardenA} from './dili-a-rooms.js'

const angle=.48014,level=.473,gold=0xe7aa3e,stucco=0xe3d9c5,stone=0xb5b0ac
const diagonal=[16.912,-39.32]
const opening=5.884

function residence(s,f,wing){
  const {k}=s
  const local=(x,z)=>s.uv(f.p(x,z))
  const corner=local(19.59,0),outer=local(33.75,0),A=local(19.59,opening),B=local(33.75,opening)
  // The arcade in front runs across A. The yellow passage is perpendicular
  // to the other arm of the L and opens onto the outer footpath.
  // A has a tapered light well, bounded by the street grid on one side
  // and the angled wing on the other (overhead 181d and reverse 182b).
  const well=[[26.8,-16.2],[26.8,-8.48],[29.868,-8.48],[34.159,-16.649],[27.861,-18.228]]
  const front=[[7,-.6],[7,-16.2],...well,A,B,[31.183,-.9]]
  const main=[[15.566,-.6],[15.566,-16.2],[26.8,-16.2],A,B,[31.183,-.9]]
  wing(front,12.62,25.25,4,undefined,well)
  s.fill(well,'roof',12.653,0x9d927d)
  wing(main,-.35,12.62,4)
  const top=[local(19.59,opening),local(19.59,0),local(9.19,0),local(9.1,-14.2),local(33.75,-14.2),B]
  wing(top,12.62,25.25,4)
  const plan=[diagonal,corner,outer,local(33.75,-14.2),local(9.1,-14.2),[31.86,-58.27],[17.29,-58.22]]
  // Use one continuous soffit. Its western and diagonal elevations wrap
  // around the double-height glass foyer on the ground floor.
  s.base(plan,6.321,12.608,stucco,metal,true)
  const east=edge(s,outer,local(33.75,-14.2))
  const rear=edge(s,local(33.75,-14.2),local(9.1,-14.2))
  const west=edge(s,[17.29,-58.22],diagonal)
  const frontEdge=edge(s,diagonal,corner)
  const upper=[west,frontEdge,rear,east,edge(s,[31.86,-58.27],[17.29,-58.22])]
  for(const [j,e] of upper.entries()){
    const n=Math.round(e.w/3.37)
    screenBay(e,6.32,12.61,2,{n,depth:.462,trim:milk})
    if(j>1)screenBay(e,3.61,6.32,1,{n,depth:.407,full:false,trim:milk})
  }
  for(const e of [frontEdge,west]){
    e.bar(.011,e.w,5.968,6.483,milk,.782,-.162,0xb8b1a4,true)
  }
  frontEdge.bar(8.662,19.603,3.507,6.324,stucco,.418,-.501,milk,true)
  screenBay(frontEdge,3.527,6.32,1,{n:3,left:8.681,right:19.575,depth:.438})
  frontEdge.bar(8.659,19.612,3.36,3.608,milk,.605,-.084)
  // Planted roof of the low wing, terminating at the tall section.
  const deck=[diagonal,local(9.008,0),local(8.991,-14.222),[31.54,-47.706],[31.86,-58.27],[17.29,-58.22]]
  s.fill(deck,'sand',12.664)
  parapet(s,deck,12.631,milk,.187,.275)
  for(let i=0;i<deck.length;i++)s.rail(deck[i],deck[(i+1)%deck.length],12.877,.918,frame,.811)
  // The covered track from A to the gallery in B.
  s.post(26.593,-61.969,10.36,7.697,3.12,3.478,stucco,stone,0,true)
  for(const x of [21.529,31.688]){
    s.post(x,-61.962,.181,7.765,3.412,4.047,milk)
    s.rail([x,-65.694],[x,-58.213],4.023,.568,frame,1.13)
  }
  k.flush('Diligentia A · two residential grids and the planted roof')
}

function eastWalk(s,f){
  const {k,post,patch,q}=f
  post(26.675,opening/2,14.29,opening+.16,-.394,.029,stone)
  patch(27.423,opening/2,23.86,opening-.043,'sand',.091)
  patch(27.415,opening/2,23.83,3.628,'buff',.107)
  for(const t of signs)patch(27.377,opening/2+t*1.336,23.811,.313,'granite',.126)
  post(26.661,.013,14.188,.152,3.117,12.638,gold)
  post(26.661,.013,14.188,.152,-.106,.495,gold)
  // This screen covers a plain return wall. Set it in front of the
  // projecting shades on the adjacent leg, with no shoulder-height rail.
  post(26.643,opening-.411,14.204,.962,-.062,12.639,gold)
  for(const h of [3.228,6.35,9.495]){
    const z=opening/2-.34
    post(26.711,z,3.271,opening-.553,h-.241,h,stucco,stone,0,true)
    for(const side of signs){
      const x=26.696+side*1.54
      post(x,z,.152,opening-.762,h-.17,h+.576,milk)
      post(x,z,.078,opening-.775,h+1.042,h+1.116,frame)
      for(let j=0;j<8;j++)post(x,z+(j-3.5)*.648,.038,.051,h+.51,h+1.104,frame)
    }
    post(26.661,4.908,14.196,.259,h-.241,h+.016,0xd29933)
    const flag=edge(f,[25.061,.222],[25.061,4.946])
    flag.sign(.081,4.566,h+.061,h+.857,h>8?'香 港 中 文 大 學 （ 深 圳 ）':'Diligentia College','',
      {fg:'#eedec2',bg:'#2b3263',serif:true},.085)
  }
  post(26.664,2.587,14.242,5.164,12.247,12.669,stucco,stucco,0,true)
  k.passage('Diligentia A · diagonal walk under three galleries',q(10.548,2.635,.113),q(22,2.635,.122),q(37.85,2.635,.127))
  // A low hedge, two slat seats and a pair of lantern poles beyond
  // the dogleg in the paving, seen opposite the stairs (VR 235f).
  for(const [a,b] of [[7.428,9.421],[10.68,16.36]]){
    const d=b-a
    post(18.434,(a+b)/2,.745,d,-.254,.302,stone)
    post(18.434,(a+b)/2,.725,d,.268,.656,0x48652d)
    groundcover(f,18.442,(a+b)/2,.555,d-.121,.29,Math.round(d*6),.543)
  }
  for(const z of [7.627,11.637]){
    f.bench(17.212,z,pi/2)
  }
  for(const z of [6.793,15.377])f.light(17.94,z,4.473,pi/2)
  k.flush('Diligentia A · east passage, yellow reveals and benches')
}

function diagonalStairs(s,f){
  const {q,post,k,patch}=f
  for(let j=0;j<3;j++){
    const t=.235+j*.119,z=1.148-j*.42
    post(4.153,z,9.695,.444,-.314,t,0x918b84,stone)
    patch(4.153,z,9.696,.441,'granite',t+.009,0xc2bdba)
    patch(4.154,z+.173,9.614,.044,0x77716b,t+.018)
  }
  post(4.336,.053,9.423,.385,-.411,level-.021,stone)
  patch(4.336,.038,9.426,.224,'granite',level)
  // West corner of the landing turns to the ramp handrail.
  s.base([[14.673,-38.743],[16.987,-37.607],[17.566,-39.793],[16.914,-45.663],[14.673,-45.626]],-.499,.433,stone)
  s.post(15.774,-42.211,2.217,6.73,.281,.468,stone)
  s.rail([14.824,-39.281],[14.824,-45.413],.471,.862,metal,.53)
  s.rail([14.825,-39.275],[15.989,-38.769],.471,.862,metal,.49)
  k.passage('Diligentia A · angled three-step entrance',q(3.446,5.47,.122),q(3.446,1.391,.136),q(3.446,.208,.464),q(3.446,-1.644,level))
}

function foyer(s,f,panes){
  const {q,k,post}=f
  const g=room(f,0,0,0,level)
  const deck=[[0,0],[33.75,0],[33.75,-14.205],[9.082,-14.205],[4.505,-23.731],[-8.41,-16.962]]
  f.base(deck,-.452,.445,stone)
  f.fill(deck,'terrazzo',level,0xe2e0de)
  k.region?.(g,deck,[],0)
  // Two irregular spaces behind the ochre reveal complete the western
  // end of the footprint. The recessed glazed frontage turns the corner.
  const rear=[[-2.823,-5.608],[3.355,-5.608],[3.317,-14.244],[8.629,-14.244],[4.518,-23.848],[-8.411,-16.936]]
  f.base(rear,3.533,6.327,stucco,milk,true)
  f.base([[-5.915,-12.003],[3.442,-12.003],...rear.slice(2)],.419,3.569,stucco)
  wall(g,[-2.812,-5.597],[-5.931,-12.131],.177,-.091,3.146,white)
  g.post(.202,-8.776,6.482,6.433,2.907,3.223,0xb2ce96,milk,0,true)
  const west=edge(s,[17.283,-58.18],[17.027,-45.438])
  west.curtain(.523,3.259,1,1.272,{trim:milk,d:.201})
  screenBay(west,3.268,6.323,1,{n:4,depth:.363})
  const end=edge(s,[31.836,-58.256],[17.29,-58.256])
  end.curtain(.419,3.114,1,1.318,{trim:milk,d:.172})
  // The depth below the western end follows the buried plinth of B.
  s.post(24.437,-51.495,14.445,6.863,-4.519,.209,stone)
  const a=edge(g,[-2.863,-5.554],[3.411,-5.554])
  a.bar(0,a.w,-.042,5.997,gold,.163,-.152)
  a.sign(4.191,5.419,1.364,2.407,'A','',{fg:'#fff9eb'},.079)
  g.post(.445,-.429,.857,.827,-.045,5.942,milk)
  g.post(8.736,-.175,.352,.358,-.051,5.912,milk)
  g.post(4.596,-.307,8.704,.544,5.333,5.865,milk,milk,0,true)
  wall(g,[-2.744,-5.693],[.367,-.496],.494,5.382,5.916,milk)
  wall(g,[.565,-.445],[3.367,-5.58],.297,5.476,5.941,milk)
  const U=[3.376,-5.491],V=[7.155,-.081]
  const glass=partition(g,panes,U,V,5.337,[[1.954,2.034,'']],false,2.412,milk)
  const door=glass.l,me=door.q(1.954,0),outside=door.q(1.954,1.794),inside=door.q(1.954,-1.576)
  k.threshold(me,door.angle,2.034)
  k.passage('Diligentia A · glass corner to activity corridor',q(3.446,-1.644,level),outside,me,inside,g.q(6.07,-7.183))
  const back=partition(g,panes,V,[8.771,-.081],5.377,[],false,2.47,milk)
  for(const e of [glass,back]){
    for(const h of [2.788,4.734])e.bar(0,e.w,h,h+.068,milk,.101,-.053)
    for(const [u,U] of e===glass?[[0,.937],[2.971,e.w]]:[[0,e.w]])e.bar(u,U,1.464,1.532,milk,.101,-.053)
    e.bar(0,e.w,2.491,3.145,0xe9a737,.132,-.058)
  }
  for(const [j,text] of ['Diligentia College','Our Second Home'].entries())
    glass.sign(.145+j*3.232,3.226+j*3.232,2.546,3.096,text,'',{fg:'#fffbef',bg:j?'#df9a2d':'#c5702b'},.114)
  back.sign(.062,1.392,2.525,3.104,'Welcome','to Diligentia',{fg:'#fffffb',bg:'#f1b942'},.108)
  const h=5.737
  g.post(6.021,-6.137,5.389,12.081,h,h+.122,milk,milk,0,true)
  g.post(3.391,-9.885,.174,8.821,2.901,h,white)
  g.post(3.391,-6.223,.174,1.564,-.019,2.905,white)
  g.post(5.534,-12.18,4.334,.183,-.01,h,white)
  g.post(7.707,-10.197,.184,3.985,-.043,h,white)
  g.post(7.705,-7.19,2.014,2.334,2.939,5.767,white)
  for(const x of [4.441,6.737])for(const z of [-8.735,-4.041])g.diffuser(x,z,5.704,.538,.538,7.119,5.471,.872)
  deskA(g,panes)
  k.flush('Diligentia A · corner lobby and ochre reveal')
  return g
}

export function diligentiaA(s,wing){
  const {k}=s,panes=[]
  k.art.area('Diligentia · A',.61)
  const f=room(s,...diagonal,angle)
  residence(s,f,wing)
  eastWalk(s,f)
  diagonalStairs(s,f)
  const g=foyer(s,f,panes)
  gardenA(g,panes)
  k.flush('Diligentia A · common rooms')
  entranceGlass(k,panes,'Diligentia A · atrium, doors and common rooms')
  k.art.area('Diligentia')
}
