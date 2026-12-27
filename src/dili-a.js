// Block A has two grids. The diagonal frontage of OSM 544063815 is
// the line between the steps and the upper rooms (VR 235 left). In the
// same frame +v points out into the square and +u out through the east arch.
import {diliRoof} from './college-roofs.js'
import {edge,parapet,frame,metal,milk} from './envelope.js'
import {pi,signs} from './site.js'
import {squish} from './dili-common.js'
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
  // The fourth-floor gallery crosses over the ochre passage. Two more
  // bays turn with the façade, leaving a short terrace on the right
  // (235F and 181D). The upper screen was previously a solid end wall.
  const inner=[24.975,-16.2],outerBay=local(17.83,6.196),endBay=local(17.83,13.33)
  const well=[inner,[26.8,-8.48],[29.868,-8.48],[34.159,-16.649],endBay]
  const front=[[7,-.6],[7,-16.2],...well,outerBay,A,B,[31.183,-.9]]
  const main=[[15.566,-.6],[15.566,-16.2],inner,outerBay,A,B,[31.183,-.9]]
  // Use the same mullions for the windows above the opening as for
  // those in the occupied wing. The fin at the first window shifts sides.
  function diagonalScreen(e,lo,hi){
    const [x,z]=f.uv(s.p(...e.a)),[X,Z]=f.uv(s.p(...e.b))
    if(Math.abs(x-17.83)>.005||Math.abs(X-17.83)>.022||Z-z<3)return false
    const n=lo===0?3:2
    if(lo===0){
      e.bar(.004,e.w,.102,.264,stone,.215,-.041)
      for(let i=0;i<3;i++){
        const start=i*e.w/3
        e.curtain(.493,2.802,1,.806,{left:start+.598,right:start+2.694,d:.126,trim:milk,light:0})
        const l=start+.019
        for(let r=0;r<24;r++)e.panel(l,l+.77,.523+r*.117,.563+r*.117,metal,.465)
        for(const a of [l,l+.754])e.bar(a,a+.042,.412,3.426,milk,.532,-.009)
      }
      e.bar(0,e.w,3.408,3.585,milk,.573,-.033)
    }
    const levels=lo===0?3:4,bottom=lo===0?3.57:lo
    for(let j=0;j<levels;j++){
      const y=bottom+j*(hi-bottom)/levels
      screenBay(e,y,y+(hi-bottom)/levels,1,{n,shift:j%2?.659:.031,depth:.573,trim:milk,
        facade:0xeddccb,vent:true,open:j%2===1})
    }
    return true
  }
  wing(front,12.62,diliRoof,4,undefined,well,diagonalScreen)
  s.fill(well,'roof',12.653,0x9d927d)
  const ledge=edge(s,endBay,inner)
  ledge.bar(0,ledge.w,12.554,12.878,milk,.688,-.421)
  s.rail(endBay,inner,12.692,.995,frame,.624)
  groundcover(f,18.272,14.98,.671,2.706,.781,26,12.698)
  wing(main,-.35,12.62,4,undefined,[],diagonalScreen)
  const top=[outerBay,local(17.83,1.504),local(19.59,1.504),corner,local(9.19,0),local(9.1,-14.2),local(33.75,-14.2),B,A]
  wing(top,12.62,diliRoof,4,undefined,[],diagonalScreen)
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
    if(j>1)screenBay(e,j===3?4.641:3.61,6.32,1,{n,depth:.407,full:false,trim:milk})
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

// Between the two lanterns the centre of the clipped hedge is cut away
// at the glazed door. A white metal seat stands beside two timber seats.
function courtSeats(f){
  for(const [x,z,w,d] of [[16.46,7.039,.805,1.911],[16.46,12.637,.811,6.249],[14.658,.663,9.33,.752]]){
    f.post(x,z,w,d,.097,.321,stone)
    f.post(x,z,w-.055,d-.061,.318,.753,0x3a562c)
    f.patch(x,z,w-.047,d-.059,'hedge',.764,0x969a76)
    groundcover(f,x,z,w-.137,d-.166,.281,Math.round(w*d*6.47),.674)
  }
  for(const z of [6.884,15.256])f.light(16.932,z,4.884,pi/2)
  for(const [z,paint] of [[7.355,false],[10.696,false],[12.584,true]]){
    const b=room(f,15.414,z,pi/2,.139)
    const metal=paint?white:0x423a34,slat=paint?0xf1f3f1:0x995f46
    for(const side of signs){
      for(const v of [-.235,.213])b.post(.749*side,v,.044,.04,0,.677,metal)
      b.post(.749*side,-.244,.043,.04,.618,.892,metal)
      b.post(.749*side,-.014,.067,.561,.66,.702,metal)
    }
    for(let j=0;j<6;j++){
      b.post(0,-.18+j*.08,1.566,.067,.385,.436,slat)
      b.post(paint?.348:0,-.233-j*.017,paint?.528:1.461,.054,.47+j*.078,.531+j*.078,slat)
    }
    b.post(0,-.242,1.537,.057,.714,.771,metal)
    if(paint){
      // Small ochre lion ornament on one side of the white seat.
      for(const t of signs){
        squish(b,-.424+t*.134,.126,.509,.247,.218,.142,0xd78e4d)
        squish(b,-.424+t*.192,-.006,1.058,.138,.094,.137,0xb86631)
      }
      squish(b,-.424,-.021,.664,.462,.378,.457,0xb04731)
      squish(b,-.424,-.024,.911,.626,.389,.514,0x8e4329)
      squish(b,-.424,.091,.89,.514,.328,.398,0xd98647)
      for(const t of signs)squish(b,-.424+t*.091,.251,.919,.037,.024,.047,frame)
    }
  }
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
  courtSeats(f)
  k.flush('Diligentia A · east passage, yellow reveals and benches')
}

function diagonalStairs(s,f){
  const {q,post,k,patch}=f
  for(let j=0;j<3;j++){
    const t=.235+j*.119,z=1.148-j*.42
    post(2.732,z,8.926,.444,-.314,t,0x848087,stone)
    patch(2.732,z,8.927,.441,'granite',t+.009,0xbeafb1)
    patch(2.731,z+.173,8.914,.047,0x776d66,t+.018)
  }
  post(2.658,.053,8.828,.385,-.411,level-.021,stone)
  patch(2.658,.038,8.822,.224,'granite',level)
  // West corner of the landing turns to the ramp handrail.
  s.base([[14.673,-38.743],[16.987,-37.607],[17.566,-39.793],[16.914,-45.663],[14.673,-45.626]],-.499,.433,stone)
  s.post(15.774,-42.211,2.217,6.73,.281,.468,stone)
  s.rail([14.824,-39.281],[14.824,-45.413],.471,.862,metal,.53)
  s.rail([14.825,-39.275],[15.989,-38.769],.471,.862,metal,.49)
  k.passage('Diligentia A · from the courtyard',q(.981,9.757,.086),q(3.446,5.47,.122))
  k.passage('Diligentia A · angled three-step entrance',q(3.446,5.47,.122),q(3.446,1.391,.136),q(3.446,.208,.464),q(3.446,-1.644,level))
}

function foyer(s,f,panes){
  const {q,k,post}=f
  const g=room(f,0,0,0,level)
  const deck=[[-1.512,0],[33.75,0],[33.75,-14.205],[9.082,-14.205],[4.505,-23.731],[-8.41,-16.962]]
  f.base(deck,-.452,.445,stone)
  f.fill(deck,'terrazzo',level,0xe2e0de)
  k.region?.(g,deck,[],0)
  // Two irregular spaces behind the ochre reveal complete the western
  // end of the footprint. The recessed glazed frontage turns the corner.
  const rear=[[-2.823,-5.608],[2.459,-5.608],[8.629,-7.604],[10.919,-14.244],[8.629,-14.244],[4.518,-23.848],[-8.411,-16.936]]
  f.base(rear,3.533,6.327,stucco,milk,true)
  wall(g,[-2.812,-5.597],[-5.931,-12.131],.177,-.091,3.146,white)
  const west=edge(s,[17.283,-58.18],[17.027,-45.438])
  west.curtain(.523,3.259,1,1.272,{trim:milk,d:.201})
  screenBay(west,3.268,6.323,1,{n:4,depth:.363})
  const end=edge(s,[31.836,-58.256],[17.29,-58.256])
  // The west portion stays screened. The other three openings belong to A101.
  end.curtain(.419,3.114,1,1.318,{left:8.962,right:end.w,trim:milk,d:.172})
  // The depth below the western end follows the buried plinth of B.
  s.post(24.437,-51.495,14.445,6.863,-4.519,.209,stone)
  const a=edge(g,[-2.863,-5.554],[1.766,-5.554])
  a.bar(0,a.w,-.042,5.997,0xb77729,.163,-.152)
  a.bar(a.w-.016,5.191,-.042,5.997,0xf0ede8,.184,-.274)
  a.sign(2.979,4.097,1.285,2.451,'A','',{fg:'#fff9eb'},.079)
  // The corner pier stands to the left of the angled grid, level with
  // its first jamb. Both the soffit and the raised landing reach it.
  g.post(-.982,-.037,.706,.691,-.045,6.257,milk)
  g.post(6.773,-.175,.403,.358,-.051,6.251,milk)
  g.post(7.855,-.269,1.809,.461,-.027,5.904,stucco)
  g.post(3.823,-.163,10.337,.568,5.778,6.236,milk,milk,0,true)
  g.post(2.986,-2.845,8.743,5.753,6.121,6.247,stucco,milk,0,true)
  wall(g,[-2.774,-5.693],[-.929,-.161],.366,5.743,6.213,milk)
  wall(g,[-.784,-.173],[1.733,-5.533],.284,5.748,6.21,milk)
  wall(g,[4.733,-.231],[6.482,-4.42],.278,5.709,6.22,milk)
  const U=[1.697,-5.491],V=[4.937,-.081]
  const glass=partition(g,panes,U,V,5.337,[[1.954,2.034,'']],false,2.412,milk)
  const door=glass.l,me=door.q(1.954,0),outside=door.q(1.954,1.794),inside=g.q(4.352,-4.087)
  k.threshold(me,door.angle,2.034)
  k.passage('Diligentia A · glass corner to activity corridor',q(3.446,-1.644,level),outside,me,inside,g.q(6.524,-5.076),g.q(11.574,-7.183))
  const back=partition(g,panes,V,[6.588,-.081],5.377,[],false,2.47,milk)
  for(const e of [glass,back]){
    for(const h of [2.788,4.734])e.bar(0,e.w,h,h+.068,milk,.101,-.053)
    for(const [u,U] of e===glass?[[0,.937],[2.971,e.w]]:[[0,e.w]])e.bar(u,U,1.464,1.532,milk,.101,-.053)
    e.bar(0,e.w,2.491,3.145,0xe9a737,.132,-.058)
  }
  for(const [j,text] of ['Diligentia College','Our Second Home'].entries())
    glass.sign(.066+j*glass.w/2,(j+1)*glass.w/2-.027,2.546,3.096,text,'',{fg:'#fffbef',bg:j?'#df9a2d':'#c5702b'},.114)
  back.sign(.062,1.392,2.525,3.104,'Welcome','to Diligentia',{fg:'#fffffb',bg:'#f1b942'},.108)
  const h=5.737
  g.post(5.144,-6.137,7.049,12.081,h,h+.122,0xd7d0c8,0xb6afa6,0,true)
  // The angled hall in the panorama occupies the old corner behind
  // the lobby. Reception now uses the bay with full-height glazing.
  for(const x of [4.441,6.737])g.diffuser(x,-3.078,5.704,.538,.538,5.237,4.116,.573)
  deskA(room(g,11.711,6.041),panes)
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
  const g=foyer(s,f,panes),clear=[]
  gardenA(g,panes,clear)
  k.flush('Diligentia A · common rooms')
  const panesA=entranceGlass(k,panes,'Diligentia A · atrium, doors and common rooms')
  panesA.material.userData.exteriorTint=.996
  entranceGlass(k,clear,'Diligentia A · activity rooms')
  k.art.area('Diligentia')
}
