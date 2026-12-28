// A105. Forward in panorama 92721581 is away from the yellow window.
// The last two bays are recessed from the frame of the street opening.
import {pi,signs} from './site.js'
import {room,white} from './community-rooms.js'
import {edge,frame,metal} from './envelope.js'
import {column} from './spatial.js'
import {glassWall,liner,tv,pine,graphite} from './north-rooms.js'
import {glassPair} from './passage-doors.js'
import {cassette} from './minerva-fit.js'
import {leather,roundBrass,plant,operator} from './duan-furniture.js'

const camel=0xe3c186,H=3.667,x0=-13.211,z0=-5.953
function lining(e,x,X){
  e.bar(x,X,.013,H,pine,.062,-.061)
  e.panel(x+.003,X-.003,.067,H-.006,'acousticOak',.009,0xfff8ed)
  e.bar(x,X,.018,.073,0x7f6c51,.028,.006)
}
function seats(s){
  const {post}=s
  // Two separate armchairs in front of the yellow film. The ends of
  // the other sofa and the side table form a gap next to the door.
  for(const u of [-.941,.042])leather(s,u,1.622)
  leather(s,1.365,.018,-pi/2)
  leather(s,1.361,-1.991,-pi/2,2)
  leather(s,-1.868,-.994,pi/2,2)
  roundBrass(s,1.409,-.816,.365,.646)
  plant(s,1.407,-.807,.66,.314)
  roundBrass(s,-1.918,.442,.381,.75)
  column(s,-1.921,.457,.094,.76,.786,0xcdb986,12)
  column(s,-1.921,.457,.021,.783,1.146,0x8b745d,10)
  column(s,-1.921,.457,.159,1.051,1.253,0xffe7b7,12,.086)
  plant(s,-1.948,1.334,.018,1.168)
  // The coffee table has radiused corners and short splayed legs.
  const p=[[-1.329,-1.446],[-1.373,-1.389],[-1.373,-.263],[-1.322,-.213],
    [-.824,-.213],[-.771,-.261],[-.771,-1.389],[-.819,-1.446]]
  s.base(p,.422,.465,0xab6c33,camel,true)
  for(const a of signs)for(const b of signs)post(-1.08+a*.241,-.835+b*.496,.059,.044,.018,.432,0x976337,camel,a*b*.73)
  plant(s,-1.183,-.883,.469,.201)
  roundBrass(s,-1.764,-3.266,.466,.709)
  operator(s,-1.371,-2.787,-.799)
  operator(s,-1.739,-3.887,pi)
  post(-1.721,-3.295,.176,.109,.725,.779,frame)
  for(const i of signs)column(s,-1.747+i*.094,-3.085,.029,.718,.828,metal,9)
}
function ceiling(s){
  const {post}=s
  // Eight square lights round a central cassette, with a dark brown ceiling.
  liner(s,-2.527,1.959,-4.298,2.219,H,0x43301e)
  for(const x of [-1.376,1.055])for(const z of [-2.992,-.858,1.075]){
    post(x,z,.626,.626,H-.061,H-.012,0x403229,0x423126,0,true)
    post(x,z,.577,.577,H-.073,H-.013,0xffffef,white,0,true)
    s.diffuser(x,z,H-.081,.573,.573,3.501,H-.201,1.017)
  }
  for(const z of [-3.704,.43]){
    post(-.128,z,.593,.592,H-.059,H+.002,0xfffce9,white,0,true)
    s.diffuser(-.128,z,H-.065,.588,.588,3.318,H-.207,.942)
  }
  for(const x of [-1.357,.479])for(const v of [-1.994,.418]){
    column(s,x,v,.064,H-.055,H,0xe3d7bc,10)
  }
  cassette(s,-.564,-.868,H)
  column(s,1.654,-4.021,.078,H-.164,H,white,12)
  column(s,1.654,-4.021,.051,H-.205,H-.151,frame,9)
}
export function reception(g,panes,R){
  const s=room(g,x0,z0,pi),{k,q,post}=s
  const X=x0-R,entry=1.479,z=-4.182,Z=2.109,x=-2.386
  s.patch((x+X)/2,(Z+z)/2,X-x,Z-z,'officeCarpet',.016,0xc8c5bf)
  lining(edge(s,[x,z],[X,z]),0,X-x)
  lining(edge(s,[x,Z],[x,z]),0,Z-z)
  post(x+.119,-3.915,.269,.532,.051,H,camel)
  const back=edge(s,[X,Z],[x,Z])
  // These two rails meet the actual opening used by the street model.
  lining(back,0,1.871)
  lining(back,3.51,back.w)
  back.bar(1.858,3.518,2.658,H,0xe1d5bb,.041,-.016)
  back.bar(1.844,3.531,2.599,2.661,metal,.036,-.008)
  back.bar(1.852,3.516,2.537,2.604,graphite,.155,-.132)
  for(const u of [1.866,2.691,3.519])back.bar(u-.031,u+.031,.247,2.573,graphite,.137,-.109)
  for(const u of [.452,.549,1.158,1.268]){
    back.bar(u,u+.086,1.449,1.532,u===.321?frame:0xd2be93,.029,.016)
    back.bar(u+.019,u+.063,1.473,1.511,0x776650,.016,.04)
  }
  glassWall(s,panes,[X,Z],[X,z],H,[[Z-entry,1.19,'A105  访客中心',glassPair('Duan A105',90,{single:true,frame:graphite,handle:[.821,1.522],radius:1.929})]],{outdoor:true,height:2.683})
  for(let i=0;i<4;i++){
    const a=-4.152+i*1.251
    post(X-.071,a+.618,.045,1.237,2.784,H,0xe0d4bc)
    post(X-.092,a+.618,.047,1.239,2.757,2.794,0x968b77)
  }
  // Close off the rear of the recess independently of the lobby wall.
  post(X-.13,z+.081,.354,.273,.02,H,pine)
  post(-.294,z-.561,4.414,1.031,-.012,H,graphite)
  post(-3.263,-1.041,1.621,6.491,-.009,H,graphite)
  tv(s,-.139,-3.681,1.385,1.953,0,true)
  const title=k.art.illustration('Duan · reception screen',464,255,(c,w,h)=>{
    c.fillStyle='#0e0e1c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.fillStyle='#bc73af'
    c.font='bold 45px "Songti SC",serif';c.fillText('永 平 書 院',232,131)
    c.font='26px Georgia';c.fillText('Duan Family College',232,166)
  })
  title([q(-1.102,-3.624,.844),q(.823,-3.624,.844),q(.823,-3.624,1.919),q(-1.102,-3.624,1.919)])
  post(-.139,-3.638,1.102,.449,.066,.108,frame)
  post(-.139,-3.701,.932,.088,.674,.701,metal)
  seats(s)
  ceiling(s)
  k.passage('Duan A105 · across yellow window',q(X+1.533,entry),q(X,entry),q(.913,entry),q(.729,.867),q(.214,.675),q(.028,0),q(.048,-2.386))
  k.flush('Duan · west glazed reception and yellow window')
}
