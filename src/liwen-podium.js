// Two real storeys meet along the edge of the auditorium. The lane from
// the conference centre is level with the assembly hall. The dining floor
// opens through the bottom row of glazing, beside the lower lakeside path.
// See the 1F plan and longitudinal section in docs/dining.md.
import {pi,site,lowerGrid,signs,smooth,arc} from './site.js'
import {beam,column} from './spatial.js'
import {lofty} from './lofty.js'
import {lakeview} from './lakeview.js'
import {room} from './community-rooms.js'
import {edge,frame,milk,concrete,metal} from './envelope.js'
import {lights} from './sports-fixtures.js'
import {pivot,entranceGlass} from './teaching-halls.js'

const ink=0x39383b,cream=0xe6dcd1,walnut=0x855137,white=0xf9f8ee,bronze=0x9d7944
const upper=.203,level=-5.47,rise=upper-level
const lakeFront=-120.682

function terrace(s,g){
  const {post,patch,q,k}=s
  // The west edge meets the road. The last strip turns back down to the
  // east gate before the drive becomes a pavement beside the covered walk.
  function bay(l,r,b,f,h=upper){
    post((l+r)/2,(b+f)/2,r-l,f-b,h-.483,h-.016,0xb2aca6,concrete,0,true)
    patch((l+r)/2,(b+f)/2,r-l,f-b,'granite',h,0xede9e4)
  }
  bay(734.386,749.946,-121.761,-50.618)
  bay(749.946,755.841,-121.782,-75.482,.201)
  bay(749.945,755.84,-67.654,-50.617,.201)
  bay(754.717,755.841,-75.483,-67.651,.201)
  bay(749.942,752.236,-50.619,-46.768)
  post(749.904,-84.383,.242,75.128,level-1.41,upper-.021,cream)
  post(746.494,-121.001,6.807,.731,level-2.81,upper-.164,concrete)
  const apron=site(k,lowerGrid,(x,z)=>{
    const t=Math.min(1,Math.max(0,(z+50.619)/13.873))
    return (1-t)*59.903+t*(g.y(x,z)+.233)
  })
  for(let i=0;i<14;i++){
    const z=-50.65+.998*i
    apron.patch(742.16,z+.5,15.568,1.005,'granite',.013,0xeeeae3)
    apron.panel([749.92,z],[749.92,z+.999],-6.04,.014,concrete)
  }
  // A narrow lightwell in front of the paired timber doors (tour 5).
  for(let j=0;j<3;j++)patch(752.991,-94.983+5.491*j,3.47,3.729,'louver',.237,0x7d8889)
  s.rail([750.041,-75.384],[750.041,-68.769],upper,1.058,metal,1.087)
  s.rail([750.059,-75.384],[754.619,-75.384],upper,1.064,metal,1.099)
  s.rail([752.345,-67.545],[754.648,-67.545],upper,1.105,metal,1.125)
  const front=edge(s,[750.041,-68.862],[750.041,-66.374])
  front.bar(.067,1.648,upper,upper+1.597,0x70533e,.146,-.073)
  front.sign(.119,1.597,upper+.832,upper+1.528,'望湖楼','1F   LAKEVIEW',{fg:'#fceccb'},.108)
  front.sign(.119,1.597,upper+.159,upper+.752,'骊轩','1F   THE COLI LOFTY',{fg:'#fff2d2'},.108)
  const back=edge(s,[750.041,-66.374],[750.041,-68.862])
  back.sign(.883,2.364,upper+.931,upper+1.539,'望湖楼 · 骊轩','↓   1F   DINING',{fg:'#fff0d0'},.104)
  const turn=-73.203,end=-67.627,two=2.142
  const low=(level+upper)*.5,lowPoint=low+.007
  post(752.343,-74.331,4.762,2.282,level-.785,low,0xaaa397,concrete)
  patch(752.343,-74.331,4.746,2.279,'granite',lowPoint)
  post(754.651,-71.516,.232,7.87,level-.491,upper,cream)
  for(const k0 of signs){
    const x=752.312+k0*1.154,from=k0===1?level:upper
    for(let j=0;j<17;j++){
      const h=from+(low-from)*(k0===1?j+1:j)/17,d=(end-turn)/17
      const z=end-d*(j+.5)
      post(x,z,two,d+.014,level-.418,h-.009,0xb3afa9,concrete)
      patch(x,z,two-.006,d+.009,'granite',h,0xe5e1db)
      patch(x,z+.117*k0,two-.026,.046,0xd2b86d,h+.004)
      if(j%3===0)post(x-k0*1.052,z,.046,.046,h-.054,h+.911,bronze)
    }
    for(const i of signs){
      const u=x+1.033*i
      beam(k,q(u,end,from+.916),q(u,turn,low+.916),.062,.063,bronze)
      for(let j=0;j<5;j++){
        const t=j/5,y=from+(low-from)*t
        post(u,end+(turn-end)*t,.043,.039,y-.308,y+.93,metal)
      }
    }
  }
  const wall=edge(s,[752.253,-72.347],[752.253,-67.726])
  wall.bar(0,wall.w,level-.396,.917,cream,.114,-.071)
  wall.bar(0,wall.w,.88,.956,bronze,.152,-.084)
  for(const z of [-69.467,-66.677,-61.217,-55.557]){
    post(753.562,z,.177,2.716,-.877,-.809,white,milk,0,true)
    s.diffuser(753.562,z,-.895,.161,2.645,5.16,5.342,1.063)
  }
  k.passage('Li Wen · west stair',q(747.718,-71.761,upper),q(748.586,-65.869,upper),
    q(751.156,-65.869,upper),q(751.156,end,upper),q(751.156,turn,low),q(751.156,-74.194,low),
    q(753.466,-74.194,low),q(753.466,turn,low),q(753.466,end,level),q(753.466,-63.838,level),
    q(752.448,-61.72,level),q(752.448,-51.798,level))
}

function inlet(s,g){
  const {k,q,post}=s
  // The stepped back edge frames a shallow, tree-lined pool. A timber
  // belvedere faces the curved timber return visible in the exterior photo.
  const pond=smooth([[753.94,-130.6],[762.74,-136.2],[758.08,-147.06],[762.48,-162.91],
    [773.42,-176.51],[792.19,-173.224],[799.73,-163.303],[795.507,-149.23],
    [795.642,-139.114],[788.024,-129.152],[779.137,-123.103],[767.183,-123.776]],5)
  s.base(pond,-8.697,-6.222,0x6a7567,0x7e9278)
  s.fill(pond,'reflection',-6.203,0x95b989)
  s.path(pond,.516,'sand',-6.19,true,0xbeb9a4)
  const dock=room(s,792.342,-140.42,.768,-6.027)
  dock.post(0,0,9.944,2.227,-1.073,0,walnut)
  dock.patch(0,0,9.941,2.222,'oakDeck',.014)
  for(const j of signs)dock.rail([-4.964,1.033*j],[4.967,1.033*j],.007,1.069,walnut)
  dock.rail([-4.964,-1.046],[-4.964,1.046],.013,1.061,walnut)
  for(let i=0;i<10;i++){
    const x=755+i*5.91,z=-177.8-6.838*Math.sin(i*.39)
    g.tree(x,z,3.72,.21+.071*(i%7))
  }
  for(const z of [-133.344,-148.284,-153.567,-159.986,-166.582]){
    g.tree(802.145+1.392*Math.sin(z),z,3.092,.471,3)
  }
  // Retaining walls and the covered high walk around the west bank.
  post(747.071,-129.091,6.42,16.121,-6.568,-.187,0xada794,concrete)
  post(752.221,-134.019,.338,13.314,-7.396,-.011,0x9f9b8e)
  s.rail([752.115,-140.33],[752.115,-126.882],-.042,1.207,metal)
  post(751.055,-128.553,3.818,13.77,-.423,-.016,concrete)
  post(750.151,-135.431,4.36,.38,-6.755,.239,0xbab1a1)
  for(const z of [-126.531,-134.891]){
    column(s,751.984,z,.364,-6.833,5.163,milk)
    post(749.411,z,4.93,1.18,4.783,5.149,concrete)
  }
  post(749.55,-131.422,5.632,11.881,4.941,5.546,0xe8e3d8,concrete,0,true)
  k.flush('Swan Lake · timber dock and covered west bank')
}

function passage(s,panes,a,b,centres,h=4.273,c=frame){
  const e=edge(s,a,b)
  let from=0
  // The clear bay is shared by the render mesh and the walking collider.
  for(let j=0;j<=centres.length;j++){
    const x=centres[j]??(e.w+1.989),end=x-1.989
    if(end>from+.15){
      lights(e.l,panes,[from,0],[end,0],Math.ceil((end-from)/1.618),.061,h,.078,c,false)
      e.bar(from,end,0,.113,ink,.143,-.075)
      e.bar(from,end,3.237,3.303,c,.172,-.083)
    }
    if(j===centres.length)break
    pivot(room(e.l,x,0,pi),panes,true)
    lights(e.l,panes,[x-1.989,0],[x+1.989,0],3,3.302,h,.057,c,false)
    from=x+1.989
  }
  e.bar(0,e.w,h,5.342,cream,.239,-.121)
  return e
}
function glazing(s,panes){
  const {q,post}=s
  // The curved south-east end is metal-clad between the banks of glass.
  // Its balcony spans both return windows beneath the raking auditorium.
  const middle=smooth([[785.74,-126.53],[785.96,-124.371],[788.119,-121.112],
    [791.594,-119.279],[795.265,-119.794],[797.623,-120.682]],4,false)
  const panel=[[755.667,lakeFront],[764.329,lakeFront],[764.329,-126.53],...middle,[803.645,lakeFront]]
  const outline=[...panel,[803.645,-58.35],[755.667,-58.35]]
  s.base(outline,-1.521,-.024,concrete)
  s.fill(outline,'porcelain',0,0xe4d5c3)
  s.base(outline,4.829,5.462,0xdad6d0,concrete,true)
  s.fill(outline,'ironwood',5.474,0xb69b8b)
  for(let i=1;i<panel.length;i++){
    const a=panel[i-1],b=panel[i],e=edge(s,b,a)
    if(i<4||i===panel.length-1){
      lights(s,panes,b,a,Math.ceil(e.w/1.563),.129,4.488,.079,metal,false)
      for(const h of [.061,4.5])e.bar(0,e.w,h,h+.133,milk,.27,-.069)
      e.bar(0,e.w,4.552,4.866,concrete,.27,-.069)
    }else{
      e.bar(-.034,e.w+.031,-.026,4.857,walnut,.209,-.15)
      e.panel(-.026,e.w+.022,.074,4.841,'timber',.086,0xbc8660)
      e.bar(-.017,.018,.031,4.894,0x674336,.076,.082)
    }
    e.bar(-.029,e.w+.029,4.827,5.488,milk,.252,-.087)
    e.bar(-.027,e.w+.026,-.413,.088,0xaca89e,.231,-.055)
    s.rail(a,b,5.483,1.087,metal,1.582)
    panes.push([q(...a,5.531),q(...b,5.531),q(...b,6.508),q(...a,6.508)])
  }
  // East windows turn into a ground level entrance overlooking the stadium.
  for(const [near,far,x] of [[-120.665,-104.536,null],[-104.536,-84.615,-95.266]]){
    const e=passage(s,panes,[803.635,far],[803.635,near],x?[far-x]:[],4.477,metal)
    if(x){
      const u=far-x
      e.bar(u-3.201,u+3.201,3.485,4.498,walnut,.855,-.211,bronze,true)
      e.sign(u-3.146,u+3.146,3.531,4.422,'望湖楼','LAKEVIEW TERRACE',{fg:'#fff5e3',serif:true},.677)
    }
  }
  s.post(803.389,-71.419,.424,26.546,-.286,5.354,cream)
  s.panel([803.733,-58.308],[803.733,-84.653],.012,5.332,'limestone',0xf6efde)
  s.post(755.597,-91.94,.438,57.542,-.204,5.342,stoneColour)
  s.post(752.922,-76.31,5.731,.287,-.703,5.34,cream)
  post(752.974,-100.228,5.679,47.792,-1.06,5.345,stoneColour)
}
const stoneColour=0xd0c6b9
function foyer(s,panes){
  const {post,q,k}=s
  post(772.148,-48.321,42.753,27.71,-1.457,-.037,concrete)
  s.patch(772.126,-52.584,42.753,14.894,'granite',.002,0xe9dcbe)
  post(752.922,-64.202,5.756,23.978,-.971,-.027,concrete)
  s.patch(752.914,-64.222,5.773,23.992,'granite',.012)
  post(755.601,-66.352,.268,13.906,-.213,5.326,cream)
  post(755.632,-42.012,.301,8.286,-.283,5.31,cream)
  post(772.04,-41.588,42.813,7.313,-1.135,4.977,cream)
  post(762.648,-36.311,6.464,3.778,-1.094,5.177,cream)
  post(752.84,-46.414,5.967,.324,-1.491,5.338,cream)
  post(750.477,-48.866,.914,5.423,-1.552,5.338,stoneColour)
  post(750.176,-60.041,.389,18.462,-.43,5.358,stoneColour)
  for(let z=-63.82;z< -48;z+=2.66)post(750.446,z,.023,.066,.019,5.112,bronze)
  post(751.846,-46.941,2.042,.812,.021,.558,0xa78a6a,0x4a663b)
  s.patch(751.849,-46.941,1.948,.764,'hedge',.587)
  for(const x of [751.949,753.814])column(s,x,-46.841,.18,.294,1.592,0x607b43,7,.037)
  post(770.21,-44.988,9.207,1.122,-1.073,5.333,walnut)
  const e=passage(s,panes,[755.671,-59.47],[755.671,-46.051],[7.672],4.191,metal)
  e.bar(.313,13.199,3.286,4.097,walnut,.458,-.123,walnut,true)
  e.sign(1.971,7.263,3.335,4.057,'会议楼Ⅰ','CONFERENCE BUILDING I',{fg:'#fff2d7',serif:true},.369)
  e.sign(7.698,12.967,3.335,4.046,'望湖楼　骊轩','1F',{fg:'#fff2d7'},.369)
  const hall=passage(s,panes,[755.749,-63.164],[789.381,-63.164],[2.953,11.091,19.226,27.65],4.251,metal)
  hall.bar(.091,33.536,3.356,4.302,walnut,.539,-.104,walnut,true)
  hall.sign(.64,8.415,3.391,4.251,'望湖楼','LAKEVIEW TERRACE',{fg:'#fff3e2',serif:true},.476)
  for(const x of [760.121,768.291,776.461,784.631]){
    column(s,x,-60.526,.371,.001,5.326,concrete,12)
    post(x,-60.526,1.047,1.057,.009,.156,0x8a8275)
  }
  // Leave a clear circulation strip in front of all four pairs of doors.
  for(const z of [-61.689,-57.911,-54.132,-50.353,-46.824]){
    for(let i=0;i<5;i++){
      const x=758.917+i*6.794
      post(x,z,2.521,.239,4.795,4.892,white,milk,0,true)
      s.diffuser(x,z,4.78,2.434,.217,6.136,4.54,1.167)
    }
  }
  for(const z of [-57.242,-47.65])post(755.626,z,.417,.479,.003,5.338,cream)
  post(793.066,-50.759,.754,15.246,-.213,5.328,stoneColour)
  post(791.082,-60.665,4.101,5.142,-.284,5.324,cream)
  post(796.422,-63.302,14.353,.224,0,5.18,stoneColour)
  k.passage('Li Wen · 1F foyer',q(755.671,-51.798),q(758.703,-51.798),
    q(758.703,-57.746),q(758.703,-63.164),q(758.703,-66.156))
  k.passage('Li Wen · side hall to third set of doors',q(758.703,-57.746),
    q(774.976,-57.746),q(774.976,-63.164),q(774.976,-66.107))
  k.passage('Lakeview · east doors',q(811.342,-95.266),q(803.623,-95.266),q(800.057,-95.266))
}

export function lowerHall(s,g){
  const {k}=s,panes=[],f=room(s,0,0,0,level)
  k.art.area('Li Wen Hall · Swan Lake and Conference Building I')
  terrace(s,g)
  k.flush('Li Wen · west promenade and half landing')
  inlet(s,g)
  glazing(f,panes)
  foyer(f,panes)
  g.patch(810.405,-90.375,13.472,65.989,'granite',.176)
  k.flush('Li Wen · lower terrace, side stairs, entrance and gallery')
  lakeview(f,panes)
  lofty(f,panes)
  entranceGlass(k,panes,'Li Wen · foyer glazing and balustrades')
  k.art.area('Cultural precinct')
}
