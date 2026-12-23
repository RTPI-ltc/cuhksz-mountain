// Principal public spaces of the first three levels. The common core
// follows the lower garden. The entrance stair, gallery and end carrels
// follow the rotated glazed facade (library plan and VR views 112–117).
import {pi,signs,arc} from './site.js'
import {milk,metal,edge,frame} from './envelope.js'
import {beam,column} from './spatial.js'
import {wall,lights,pot,analogClock,entry} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {inside,floor,levels} from './library-plan.js'
import {ivory,iron,oak,honey,shelf,stacks,pad,readingTable,teaTable,screen,referenceDesk,access,liftBank,lounge} from './library-fixtures.js'
import {arrayLights} from './library-reading.js'
import {foyerArt} from './library-art.js'

function groupWork(s,panes,x,z,count,w,H,start){
  const d=4.729
  wall(s,[x,z-d],[x+w*count,z-d],.146,0,H)
  for(let j=0;j<=count;j++){
    const X=x+j*w
    wall(s,[X,z-d],[X,z],.104,0,H)
    if(j===count)break
    lights(s,panes,[X,z],[X+w-1.312,z],3,.014,2.715,.061,metal,false)
    wall(s,[X,z],[X+w,z],.144,2.704,H,ivory)
    const e=edge(s,[X,z],[X+w,z])
    e.bar(w-1.367,w,2.309,2.749,frame,.14,-.064)
    e.sign(w-1.331,w-.075,2.349,2.639,String(start+j),'',{fg:'#fff8dc',bg:'#5d3861',font:'600'},.143)
    e.bar(w-1.342,w-1.261,0,2.73,frame,.231,-.127)
    e.panel(.094,w-1.366,1.013,1.149,0xe2dbd3,.045)
    const centre=X+w-.686
    s.k.threshold(s.q(centre,z+.092,.012),s.angle,1.146)
    s.k.passage('Library · seminar '+(start+j),s.q(centre,z+.832),s.q(centre,z-1.063))
    readingTable(s,X+w*(w<4?.349:.465),z-d*.503,w<4?1:2)
    s.diffuser(X+w*.465,z-d*.503,H-.149,1.763,.344,3.536,H+.18,1.131)
  }
}

// Low timber bleachers on the far side of the first-floor discussion
// area. The central floor stays level for movable seats and tables.
function discussion(s){
  const t=inside(s,459.182,-77.434,0,pi/2)
  t.post(0,-4.452,8.614,.172,.048,4.116,oak)
  t.panel([-2.663,-4.356],[2.663,-4.356],1.133,3.901,'oakDeck',0xfdf9d5)
  for(let i=0;i<5;i++){
    const z=-4.019+(4-i)*.731,h=.396*(i+1)
    t.post(0,z,8.631,.746,0,h,oak,honey)
    t.post(0,z+.311,8.634,.101,h-.031,h+.021,0xd3a062)
    if(i%2===1)t.post(.73-i,z+.061,1.763,.477,h,h+.046,i===1?0xb14123:0xedba59)
  }
  for(let i=0;i<3;i++)for(let j=0;j<6;j++)chair(t,(j-2.5)*.801,.415+1.111*i,pi,0x345693,true)
  const w=inside(s,453.129,-73.577)
  for(let i=0;i<3;i++)teaTable(w,-.524+i*3.061,.121,i,honey)
}
function first(s,l,panes){
  const g=floor(s,0),e=floor(l,0),H=levels[1]-levels[0]-.373
  const {k}=s
  access(g,420.95,-58.054,2)
  referenceDesk(g,416.605,-58.661,3.849)
  pot(g,424.76,-58.486,1.127)
  // Multimedia display is a free-standing black plane on a skew plinth.
  const tv=edge(g,[422.786,-66.402],[428.47,-67.628])
  tv.bar(0,tv.w,.008,3.532,iron,.329,-.157)
  tv.panel(.044,tv.w-.044,.067,3.483,0x20222a,.183)
  tv.bar(-.08,tv.w+.082,0,.149,frame,.889,-.399)
  for(const [x,z,c] of [[429.432,-58.14,0xc1412c],[433.538,-58.243,0x96ae3f],[437.87,-58.23,0xf2b63e]]){
    teaTable(g,x,z,x,c)
  }
  for(let j=0;j<3;j++)pot(g,438.936+j,-56.54,.932+.257*j)
  const screenWall=edge(g,[433.041,-54.279],[440.199,-54.918])
  screenWall.bar(0,screenWall.w,-.01,H,0xc3874e,.268,-.297)
  screenWall.panel(.01,screenWall.w-.01,.17,3.917,'oakDeck',-.301,0xffd6a4)
  groupWork(g,panes,401.841,-76.148,4,5.847,H,101)
  groupWork(g,panes,404.624,-66.591,3,5.441,H,105)
  groupWork(g,panes,426.776,-76.081,2,5.271,H,108)
  for(const x of [405.245,412.878,420.487,428.333,435.311]){
    readingTable(g,x,x<410||x>433?-73.281:-73.624,3,0,x>423?'media':'oak')
  }
  for(const [x,z] of [[402.29,-68.687],[422.511,-68.332],[432.342,-70.741],[438.524,-65.64],[451.561,-77.457]]){
    column(g,x,z,.396,-.043,H,milk,12)
  }
  for(const x of [432.311,437.743])readingTable(g,x,-68.161,3,0,'media')
  readingTable(g,448.842,-77.072,3,pi/2,'media')
  discussion(g)
  arrayLights(g,H,402.453,-74.321,10,3,3.793,4.154,2)
  arrayLights(g,H,409.411,-62.338,10,3,3.329,3.202,1)
  arrayLights(g,H,446.419,-78.442,5,4,3.581,3.45,2,(x,z)=>x<447&&z>-69)
  for(let j=0;j<11;j++){
    const x=402.003+j*3.604
    g.post(x,-71.148,.073,13.591,H-.126,H-.017,0xb2aa95,metal,0,true)
  }
  k.passage('Library · lower foyer to steps',g.q(420.95,-56.812),g.q(420.95,-62.934),g.q(430.624,-63.112),
    g.q(441.718,-62.593),e.q(25.776,-24.329),e.q(28.41,-23.941))
  k.passage('Library · first floor study rooms',g.q(420.95,-62.934),g.q(420.95,-64.905),g.q(402.132,-64.909))
  k.flush('University Library · lower foyer, group rooms and study steps')
}


function welcome(g,e,H){
  access(e,35.119,-17.729,2)
  referenceDesk(e,30.468,-17.507,3.498,-.067+pi)
  for(const t of [-1,1]){
    const x=t<0?30.737:42.432
    const wall=edge(e,[x+1.058,-15.466],[x-1.052,-15.466])
    wall.bar(-.023,wall.w+.032,-.06,10.973,0x514e52,.418,-.361)
    wall.panel(.056,wall.w-.044,.044,10.679,'greyBrick',.079,0xafb2bc)
    wall.panel(.351,1.768,2.27,8.507,0xf5f2df,.132)
    wall.panel(.313,1.795,2.224,2.317,0x392b23,.161)
    wall.panel(.313,1.795,8.442,8.544,0x392b23,.161)
    // Use the two halves of the motto as a vertical typographic
    // interpretation. These are not transcriptions of the scrolls.
    const line=t<0?'博文':'約禮'
    for(let j=0;j<2;j++){
      const y=5.681-1.422*j
      wall.sign(.476,1.644,y,y+1.357,line[j],'',{fg:'#272426',bg:'#f6f2df',font:'600'},.164)
    }
    pot(e,x+t*.213,-16.143,1.073)
  }
  for(const z of [-21.643,-30.69]){
    column(e,26.343,z,.376,0,4.971,0xd1d0c8,16)
  }
  const ask=edge(e,[24.332,-36.671],[17.672,-36.671])
  // Place the counter on the aisle side of the red service wall.
  ask.bar(0,ask.w,-.016,H,0x8a2236,.293,-.123)
  const panel=edge(e,[17.672,-36.459],[24.332,-36.459])
  panel.sign(1.157,5.284,1.877,3.384,'Ask Us','咨询服务',{bg:'#8e2435',fg:'#f1e8d0',font:'800'},.067)
  referenceDesk(e,20.981,-34.448,4.483)
  pot(e,24.118,-34.455,1.31)
  lounge(g,425.951,-60.318,3.456,pi-.23)
  lounge(g,422.112,-58.904,2.742,pi/2-.12)
  teaTable(g,424.914,-57.639,.313,0x9aaf48)
  for(let i=0;i<4;i++){
    const y=413.641+i*1.652
    const c=inside(g,y,-55.01)
    c.post(0,0,.821,.594,0,.929,0xaaa59e,ivory)
    screen(c,0,-.035,.935,pi)
  }
  // The self-service units follow the wall beneath the upper flight.
  for(let j=0;j<4;j++){
    const z=-32.774+j*1.54,y=(-z-.805-25.373)*.552-.556
    const x=31.63
    e.post(x,z,.621,1.537,.019,y,oak)
    if(y>1.3)shelf(e,[x-.383,z-.739],[x-.383,z+.739],Math.max(3,Math.floor((y-.158)/.311)),.314)
  }
}
function second(s,l,panes){
  const g=floor(s,1),e=floor(l,1),H=levels[2]-levels[1]-.373
  const {k}=g
  welcome(g,e,H)
  groupWork(g,panes,402.16,-77.551,3,5.841,H,210)
  stacks(g,407.478,-73.589,4.186,6,2.131,0,'',6)
  shelf(g,[423.486,-76.373],[423.486,-67.798],7)
  for(const x of [404.717,411.193,417.66,429.125]){
    readingTable(g,x,-66.931,4)
  }
  for(const z of [-72.583,-77.227])readingTable(g,428.872,z,4)
  for(const x of [433.169,438.222])column(g,x,-72.343,.413,.009,H,0xd2caba,13)
  for(const x of [12.341,18.388,24.407])for(const z of [-5.931,-11.169,-16.41]){
    if(z<-16&&x<15)continue
    teaTable(e,x,z,.2*x,x>17?0xb65532:0x9ea444)
  }
  shelf(e,[10.176,-9.459],[10.176,-16.519],7)
  for(const x of [47.886,53.667]){
    for(const z of [-24.43,-29.723])readingTable(e,x,z,3)
  }
  arrayLights(g,H,402.318,-74.33,9,3,4.219,4.047)
  arrayLights(g,H,409.553,-62.329,7,3,4.141,3.216,1)
  arrayLights(e,H,12.362,-20.348,4,5,4.589,3.875)
  arrayLights(e,H,45.483,-31.423,4,3,3.625,4.344,1)
  arrayLights(e,H,23.094,-32.847,2,3,2.994,3.516,1)
  // Cross the service aisle and approach the first stair from either
  // entrance. The verification route deliberately avoids the open well.
  k.passage('Library · 2F stair transfer',e.q(28.41,-36.009),e.q(25.096,-36.014),
    e.q(25.096,-23.149),e.q(28.41,-23.907),e.q(31.752,-23.941))
  k.passage('Library · reference collections',e.q(25.096,-23.149),e.q(23.772,-26.736),e.q(16.066,-30.517),
    g.q(430.642,-62.767),g.q(416.933,-63.375))
  k.flush('University Library · check-in, reading area and reference collection')
}
function third(s,l,panes){
  const g=floor(s,2),e=floor(l,2),H=levels[3]-levels[2]-.376
  const {k}=g
  foyerArt(e)
  groupWork(g,panes,403.037,-77.326,4,5.209,H,301)
  groupWork(g,panes,423.955,-74.114,1,3.18,H,305)
  // Timber reading terrace directly below the triangulated skylight.
  const col=inside(g,433.071,-80.992,0,.354)
  col.patch(.996,.12,11.416,6.162,'oakDeck',.021)
  for(let i=0;i<4;i++)for(let j=0;j<2;j++){
    teaTable(col,-3.32+i*2.767,-1.171+j*2.831,i*.493+j,ivory)
  }
  shelf(g,[418.984,-81.574],[423.687,-81.574],9,.597)
  for(const x of [427.416,438.91])pot(g,x,x<430?-82.943:-79.219,1.674)
  for(const x of [404.543,409.884,415.351,420.683,426.543]){
    for(const z of [-71.511,-67.832])readingTable(g,x,z,4)
  }
  shelf(g,[401.649,-75.704],[401.649,-67.04],8)
  for(const x of [406.132,415.386,424.761])column(g,x,-74.199,.428,0,H,0xd6d5d1,15)
  for(const [x,z] of [[415.603,-57.052],[431.327,-58.742],[436.267,-56.623]])teaTable(g,x,z,.427*x,0xd7a87c)
  for(const x of [12.546,18.337,24.356]){
    for(const z of [-5.938,-10.744,-15.507])readingTable(e,x,z,4)
  }
  for(const x of [47.229,53.073])for(const z of [-23.059,-28.672])readingTable(e,x,z,4)
  for(const x of [18.376,24.449]){
    for(const z of [-22.294,-28.097])readingTable(e,x,z,4)
  }
  arrayLights(g,H,403.037,-75.537,6,4,4.39,3.252)
  arrayLights(g,H,410.017,-60.775,2,2,4.817,4.79,1)
  arrayLights(e,H,10.577,-30.776,5,7,4.313,4.22,0,(x,z)=>z<-26&&x<19)
  arrayLights(e,H,45.537,-31.396,4,3,3.423,3.887)
  arrayLights(e,H,32.175,-35.969,4,1,3.047,3.715,1)
  k.passage('Library · 3F crossing to book hall',e.q(31.752,-36.009),e.q(28.47,-36.48),
    e.q(28.47,-32.393),g.q(438.178,-65.206),g.q(427.865,-64.118),g.q(427.352,-60.584))
  k.passage('Library · terrace reading room',e.q(28.47,-36.48),g.q(435.21,-72.947),g.q(432.891,-76.033),g.q(432.193,-77.294))
  k.flush('University Library · glass reading terrace and oak desks')
}
export function libraryRooms(s,l,panes){
  for(let i=0;i<6;i++)liftBank(floor(s,i),i,levels[i+1]-levels[i]-.297)
  s.k.flush('University Library · core')
  first(s,l,panes)
  second(s,l,panes)
  third(s,l,panes)
}
