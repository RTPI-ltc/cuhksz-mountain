// University Library, 1F. The paired room islands and the rotated east
// row follow the floor directory. The two eye-level views constrain local
// geometry, not the absolute position of the furniture between them.
import {arc,pi,signs} from './site.js'
import {edge,metal,milk,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {inside,floor} from './library-plan.js'
import {reader,cafeSet,phoneRest} from './library-common.js'
import {wall,lights,pot} from './sports-fixtures.js'
import {chair} from './hall-furniture.js'
import {readingTable,shelf,screen} from './library-fixtures.js'

const paper=0xfffbea,offwhite=0xf6efe1,chrome=0xbcb9ae,metallic=0x82817e
const caramel=0xcc8d53,beech=0xe0b372,blue=0x2b56a0,black=0x29292d
const high=2.98

export function groupRoom(s,panes,x,z,w,d,id,a=0,mode='group'){
  const g=inside(s,x,z,0,a),l=w/2,m=d/2,opaque=mode==='lab'
  const glass=(A,B,n=2)=>{
    lights(g,panes,A,B,n,.029,2.514,.049,0xbdb9ae,false)
    wall(g,A,B,.071,2.536,high,offwhite)
    const u=edge(g,A,B)
    for(const h of [.788,1.028,1.262]){
      u.panel(.01,u.w-.008,h,h+.042,0xdfdecf,.051)
    }
  }
  for(const j of signs)wall(g,[l*j,-m],[l*j,m],.085,.004,high,offwhite)
  wall(g,[-l,-m],[l,-m],.087,.004,high,offwhite)
  if(opaque)wall(g,[-l,m],[l-1.29,m],.139,0,high)
  else glass([-l,m],[l-1.29,m],Math.max(1,Math.round((w-1.29)/1.274)))
  const front=edge(g,[-l,m],[l,m])
  front.bar(w-1.29,w,2.301,high,offwhite,.157,-.077)
  front.bar(w-.135,w,0,2.343,chrome,.143,-.071)
  front.bar(w-1.319,w-1.24,0,2.343,chrome,.167,-.084)
  front.bar(w-1.157,w-.255,2.332,2.592,0xe7e1d6,.053,.082)
  front.sign(w-1.126,w-.28,2.343,2.577,String(id),'',{bg:'#f0e9dc',fg:'#493e36'},.145)
  g.k.threshold(g.q(l-.688,m,.009),g.angle,1.032)
  g.k.passage('Library · room '+id,g.q(l-.688,m+.798),g.q(l-.688,m-.695))
  if(mode==='lab'){
    for(let j=0;j<3;j++)for(const t of signs){
      const u=t*1.686,v=(j-1)*1.981
      roundWork(g,u,v,4,.51)
      screen(g,u,v,.774,t<0?pi:0)
    }
    g.post(0,-m+.168,2.441,.147,.886,2.343,0x323232)
    g.panel([-1.14,-m+.255],[1.14,-m+.255],.955,2.283,0x445972)
  }else if(mode==='editing')readingTable(g,0,-.216,1,0,'media')
  else{
    roundWork(g,-.266,-.089,w>=3.39?4:3,.481)
    g.post(0,-m+.083,w*.631,.073,.812,2.116,0xdddcd4)
    g.panel([-w*.299,-m+.128],[w*.299,-m+.128],.844,2.079,0xfaf6eb)
  }
}

function roundWork(s,x,z,n=3,r=.608){
  s.k.span?.(s,'desk',x,z,2*r+.88,2*r+.88)
  s.base(arc(x,z,r,r,0,pi*2,12),.702,.769,caramel,beech,true)
  for(let i=0;i<n;i++){
    const a=i*2*pi/n+.44
    const p=r=>[x-r*Math.sin(a),z+r*Math.cos(a)]
    s.post(...p(r*.773),.056,.056,.008,.717,paper)
    chair(s,...p(r+.209),a,i%2?0x94332f:chrome)
  }
}

// A mesh ceiling over the study area and a shallow, curved plaster cove
// in front of the doors. The stair opening has no ceiling or lights.
function ceiling(g,e){
  const mesh=(P,h=high)=>{
    const [w,d]=g.k.art.surfaces.acousticMesh
    const uv=P.map(([x,z])=>[x/w,-z/d])
    g.k.art.put('acousticMesh',P.map(t=>g.q(...t,h)),uv,0xfef8e5)
  }
  function plate(x,z,wide=false){
    const w=wide?.984:.564,d=wide?.491:.57
    g.post(x,z,w+.094,d+.083,high-.052,high+.018,0x6d675a,metallic,0,true)
    g.post(x,z,w,d,high-.068,high-.05,paper,paper,0,true)
    g.diffuser(x,z,high-.074,w,d,2.483,3.871,.97)
  }
  const curve=x=>-63.594+.00593*(x-421.25)**2
  for(let i=0;i<22;i++){
    const x=400.39+1.86*i,u=x+1.86,z=curve(x),v=curve(u)
    const top=X=>X<416.64?-84.331+.116*(X-401.81):X<425?-82.386:-81.296+.152*(X-425.11)
    const b=top(x),c=top(u)
    mesh([[x,b],[u,c],[u,v],[x,z]])
    wall(g,[x,z],[u,v],.107,high-.04,3.509,offwhite)
    wall(g,[x,z+.118],[u,v+.118],.111,high+.022,high+.097,0xfff6cd)
    if(x<408)continue
    g.post((x+u)/2,-59.006,1.869,10.463,3.411,3.548,paper,paper,0,true)
    for(let j=0;j<4;j++){
      const v=-61.998+j*2.244
      g.post(x,v,.133,.142,3.382,3.409,paper,offwhite,0,true)
      g.diffuser(x,v,3.378,.127,.128,2.372,3.521,.764)
    }
  }
  for(let j=0;j<16;j++){
    const x=402.4+2.482*j
    for(let i=0;i<10;i++){
      const z=-64.386-i*1.862
      if(x<408&&z>-65.5||x>429&&z< -78.11||x>437.2&&z> -75.9)continue
      plate(x,z,j<7)
    }
  }
  for(const x of [410.031,410.12]){
    g.post(x,-76.206,.039,15.193,high-.047,high+.019,0x686354,chrome,0,true)
  }
  // The top of the table row is in the second, rotated wing.
  for(const [u,U,z,Z] of [[30.42,44.89,-34.95,-20.23],[19.061,26.514,-38.184,-27.17],[44.89,48.694,-32.694,-25.41]]){
    const a=e.q
    e.k.art.skin('acousticMesh',[a(u,z,high),a(U,z,high),a(U,Z,high),a(u,Z,high)],U-u,Z-z)
    for(let x=u+.771;x<U-.421;x+=2.483)for(let v=z+.861;v<Z-.393;v+=1.862){
      e.post(x,v,.618,.62,high-.042,high+.077,paper,paper,0,true)
      e.diffuser(x,v,high-.05,.509,.507,2.796,3.938,1.071)
    }
  }
}

function gate(g){
  const doors=inside(g,420.95,-55.055,0,.294)
  reader(doors,.79,-2.407)
  for(const u of [-4.923,-4.393,-3.889,-3.367,-2.866,-2.352,-1.82,-1.327])
    pot(doors,u,-2.162,1.021+.091*Math.sin(u*27))
  doors.post(-.982,-2.18,.081,1.086,.043,1.031,chrome)
  doors.post(-.976,-2.188,.097,1.108,.993,1.053,0xf2eedc)
  // Security counter, wall return, door in the cork finish and a
  // freestanding notice. Low planting leaves the intercom visible.
  g.post(415.974,-57.124,1.179,4.818,0,1.058,offwhite)
  g.post(415.975,-57.124,1.282,4.934,1.053,1.121,beech,ivory)
  screen(g,415.912,-58.217,1.121,-pi/2)
  const wall=edge(g,[413.964,-54.235],[413.964,-61.979])
  wall.bar(.024,wall.w,0,3.481,0xd8bd9a,.242,-.231)
  wall.panel(.024,wall.w,.071,3.434,'libraryCork',.028)
  wall.bar(wall.w-1.592,wall.w-.37,.007,2.336,ivory,.081,.051)
  wall.panel(wall.w-1.487,wall.w-.471,.021,2.27,0xe9decc,.146)
  g.post(414.187,-60.793,.159,.068,.895,.98,metal)
  const stand=inside(g,415.574,-65.47,0,-pi/2)
  board(stand,0,.061,'自助服务','Self Service','#7a2632',.882)
  g.post(416.736,-65.422,1.033,.19,2.698,high,milk)
}

function board(g,x,z,title,sub,tone,h){
  const f=edge(g,[x-.378,z],[x+.378,z])
  f.bar(-.03,.787,.024,.082,frame,.386,-.19)
  f.bar(.337,.411,.073,h+.046,frame,.083,-.041)
  f.bar(0,.756,h,h+.956,offwhite,.093,-.055)
  f.sign(.044,.712,h+.602,h+.873,title,sub,{fg:tone,bg:'#fbf5e9'},.058)
  for(let j=0;j<9;j++)f.panel(.094,j%3?.656:.47,h+.067+j*.052,h+.086+j*.052,0x978576,.062)
}
const ivory=0xf6f1e4
function rest(g){
  const tv=edge(g,[425.284,-65.492],[427.97,-62.802])
  tv.bar(0,tv.w,0,high,0x242425,.207,-.189)
  tv.panel(.043,tv.w-.042,.102,high-.027,0x211f20,.037)
  tv.bar(-.068,tv.w+.067,.012,.139,0x353436,.317,-.21)
  const b=edge(g,[431.418,-54.44],[432.251,-60.123])
  b.bar(-.042,b.w+.082,0,3.479,0xc18a55,.198,-.151)
  b.panel(.003,b.w,.042,3.421,'libraryCork',.061)
  phoneRest(g,430.737,-58.973,.883,168)
  g.post(431.866,-57.129,.092,1.376,.011,2.978,0x135942)
  g.post(429.406,-60.095,.478,.267,.016,2.974,offwhite)
  const rack=inside(g,429.232,-60.076,0,pi/2)
  for(const u of signs)rack.post(u*.281,0,.033,.05,0,1.342,black)
  for(let i=0;i<4;i++){
    rack.post(0,.037,.582,.321,.076+i*.364,.119+i*.364,black)
    rack.post(0,.022,.465,.266,.12+i*.364,.169+i*.364,offwhite)
  }
  for(const [x,z,a] of [[428.719,-58.711,0],[430.663,-56.714,.037],[427.103,-55.814,0]])cafeSet(g,x,z,a)
  board(inside(g,426.846,-57.319,0,1.872),0,0,'手机休息处','Cellphone Rest Area','#ac4b36',.629)
  pot(g,430.506,-55.256,1.427)
}

function fiveSided(s,x,z,turn,c=caramel,back=blue){
  const a=inside(s,x,z,0,turn)
  const p=arc(0,0,.592,.538,-pi*.5,pi*1.5,5)
  a.base(p,.724,.764,0xb97442,c,true)
  for(const [u,v] of p){
    a.post(u*.827,v*.824,.042,.045,.027,.737,ivory)
    a.post(u*.827,v*.824,.045,.05,0,.035,black)
  }
  if(turn>0)chair(a,-.622,.246,1.472,back)
  else chair(a,.002,.639,.103,back)
}

function swivel(s,x,z,t,c){
  const a=inside(s,x,z,0,t)
  for(let i=0;i<5;i++){
    const v=pi*2*i/5
    const [u,w]=s.k.point(0,0,.319,0,v)
    beam(s.k,a.q(0,0,.143),a.q(u,w,.063),.034,.029,metal)
    a.post(u,w,.042,.087,.002,.082,black)
  }
  a.post(0,0,.058,.058,.077,.487,metal)
  a.post(0,0,.479,.422,.419,.483,c)
  for(const j of signs){
    beam(s.k,a.q(.081*j,.176,.44),a.q(.194*j,.243,.889),.057,.046,ivory)
    beam(s.k,a.q(.203*j,.152,.457),a.q(.194*j,.243,.889),.041,.047,ivory)
    a.post(0,.212,.412,.054,.868,.938,ivory)
  }
}

function booths(s,x,z){
  const f=inside(s,x,z)
  for(let i=0;i<5;i++){
    const t=2*pi*i/5+.094
    const a=inside(f,0,0,0,t)
    a.post(0,.773,1.209,.493,.734,.776,caramel,beech)
    a.post(0,.528,.932,.063,.097,.756,0x99988e)
    wall(a,[-.922,1.267],[-.294,.405],.073,.012,1.189,0x948d79)
    wall(a,[-.293,.407],[.298,.407],.077,.012,1.189,0x999482)
    a.post(-.921,1.273,.079,.067,.01,1.192,caramel)
    swivel(a,.042,1.278,.253,0x3a3738)
  }
}

function forum(g){
  // Station relative to the columns. The high end runs alongside
  // the blue seating. Its back wall carries two projection panels.
  const s=inside(g,411.17,-76.41)
  const v=-5.23
  s.post(5.814,v,.216,6.79,0,3.169,0xbb804c)
  s.panel([5.696,v-3.34],[5.696,v+3.348],.025,3.119,'acousticOak',0xf3c698)
  for(const z of [-6.937,-3.404]){
    s.post(5.691,z,.086,2.914,1.761,2.909,ivory)
  }
  for(let i=0;i<5;i++){
    const x=1.584+i*.908,h=.32*(i+1)
    s.post(x,v,.923,6.827,.002,h,0xcd9150,0xe6b46a)
    s.patch(x,v,.898,6.794,'blondeOak',h+.005,0xffd4a2,pi/2)
    s.post(x-.433,v,.074,6.844,h-.083,h+.006,0xdfa465)
    for(const z of [-7.83,-5.189,-2.772]){
      s.post(x-.465,z,.022,.147,h-.25,h-.174,0xf3edd3)
    }
    if(i<4)s.post(x-.095,-7.946+i*.913,.612,1.878,h+.011,h+.083,0x232839)
  }
  s.post(1.582,-1.603,.921,.532,.003,.319,0xe6a562,0xe6b46a)
  s.post(1.618,-2.348,.726,1.821,.321,.405,0xba3824)
  for(let i=0;i<4;i++)for(let j=0;j<6;j++){
    const x=-5.687+i*1.134,z=-7.508+j*.856
    chair(s,x,z,pi/2+.077*Math.cos(13.94*i+j),blue,true)
  }
  for(const [x,z] of [[-.618,-4.328],[-1.887,3.965],[5.74,-1.232]]){
    column(s,x,z,.371,0,high+.12,milk,20)
    column(s,x,z,.382,.021,.097,chrome,20)
  }
  // Back service doors and grille.
  for(const [z,w] of [[-5.884,1.709],[-2.054,1.505],[6.061,1.168]]){
    const a=inside(s,-9.337,z,0,-pi/2)
    a.post(0,0,w,.122,.01,2.264,metallic)
    for(const i of signs){
      a.post(i*w/4,.076,w*.5-.032,.097,.009,2.199,z>4?caramel:offwhite)
      a.post(i*.093,.148,.041,.036,.94,1.127,metal)
    }
    a.post(0,.089,.329,.124,2.363,2.511,0x29524d)
    a.sign([-.145,.162],[.145,.162],2.372,2.497,'出口','',{fg:'#fdf8ef',bg:'#20504b'})
  }
  s.post(-9.511,0,.253,15.753,.005,3.024,offwhite)
  s.panel([-9.316,5.036],[-9.316,3.625],.408,2.186,'louver')
  const end=inside(s,-2.628,0)
  fiveSided(end,0,.016,-pi/2,caramel,0xdc3925)
  fiveSided(end,-.081,-1.041,-pi/2,beech,0xc54428)
  fiveSided(s,2.274,-.055,pi/2,beech,0x385480)
  fiveSided(s,3.54,-.247,pi/2,caramel,blue)
  for(const x of [5.33,9.026,12.407])roundWork(s,x,.307,3,.544)
  for(const z of [-4.478,-1.984])roundWork(s,-7.296,z,3,.634)
  readingTable(s,-6.649,1.742,2,pi/2,'media')
  readingTable(s,-3.897,1.742,2,pi/2,'media')
  booths(s,.928,4.462)
  s.k.passage('Library · first floor study steps',s.q(4.134,1.216),s.q(1.048,1.224),
    s.q(.041,.132),s.q(.115,-2.294))
}

function rooms(g,e,panes){
  // Front doors face away from the common dividing wall of each island.
  for(const [x,z,w,d,start] of [[406.392,-69.201,3.389,2.726,101],[417.327,-71.853,3.113,2.894,106]]){
    for(let i=0;i<2;i++){
      const u=x+(i-.5)*w
      groupRoom(g,panes,u,z-d*.5,w,d,start+i,pi)
      groupRoom(g,panes,u,z+d*.5,w,d,start+2+i)
    }
  }
  groupRoom(g,panes,419.609,-80.32,3.95,3.336,105)
  groupRoom(g,panes,427.989,-72.515,3.863,3.607,110)
  groupRoom(g,panes,430.233,-65.541,3.58,3.437,111)
  for(let i=0;i<4;i++)groupRoom(e,panes,31.927+i*3.18,-26.514,3.18,3.024,112+i,pi)
  const store=inside(e,34.773,-22.215)
  store.post(0,0,8.086,2.877,-.023,high,offwhite)
  store.post(0,-1.456,1.848,.166,.024,2.35,metal)
  store.sign([.754,-1.552],[-.754,-1.552],1.238,1.813,'116  密集书库','Compact Stacks',{fg:'#413c34',bg:'#f2eddd'})
  for(const [i,x] of [42.221,45.171].entries())groupRoom(e,panes,x,-21.913,2.947,2.941,117+i,pi,'editing')
  groupRoom(e,panes,40.711,-33.143,7.883,6.137,119,0,'lab')
  for(const [x,z,a] of [[423.183,-79.938,0],[431.991,-74.047,pi/2],
    [435.651,-74.047,pi/2],[425.311,-69.09,0]])readingTable(g,x,z,3,a,'media')
  for(const z of [-79.638,-76.592]){
    readingTable(g,428.196,z,3)
  }
  readingTable(e,33.213,-33.017,4,0,'media')
  shelf(e,[47.415,-25.113],[47.415,-30.998],6)
}

export function commons(s,l,panes){
  const g=floor(s,0),e=floor(l,0),{k}=g
  ceiling(g,e)
  gate(g)
  rest(g)
  rooms(g,e,panes)
  forum(g)
  for(const z of [-72.965,-70.27])roundWork(g,422.117,z)
  for(const [x,z] of [[416.911,-65.459],[435.58,-69.426],[438.734,-65.021],[442.552,-76.848]]){
    column(g,x,z,.371,-.017,high+.01,milk,16)
  }
  const banner=inside(g,419.736,-67.548,0,-.201)
  banner.post(0,0,1.148,.095,.009,2.132,0x7e2f5a)
  banner.post(0,.019,1.232,.34,.017,.084,chrome)
  banner.sign([-.524,.061],[.524,.061],.572,1.101,'大学图书馆','University Library',{fg:'#f8eedb',bg:'#822556'})
  const motif=g.k.art.illustration('Library · open pages',216,136,(c,w,h)=>{
    c.fillStyle='#63233e';c.fillRect(0,0,w,h)
    for(let j=0;j<38;j++){
      const t=j*.874
      c.fillStyle=['#81aba4','#d7ae56','#fde6b1','#c75c72'][j%4]
      c.beginPath();c.ellipse(108+Math.sin(t)*76,67+Math.cos(t*3)*45,6,17,t,0,2*pi);c.fill()
    }
  })
  motif([banner.q(-.529,.067,1.291),banner.q(.529,.067,1.291),banner.q(.529,.067,1.989),banner.q(-.529,.067,1.989)])
  k.passage('Library · lower foyer to steps',g.q(421.357,-56.381),g.q(421.894,-58.601),g.q(421.705,-61.208),
    g.q(427.62,-61.168),g.q(434.512,-61.055),g.q(441.718,-62.593),e.q(25.776,-24.329),e.q(28.41,-23.941))
  k.passage('Library · first floor study rooms',g.q(421.705,-61.208),g.q(420.95,-64.063),
    g.q(417.026,-63.871),g.q(414.323,-64.923),g.q(411.195,-65.071),g.q(410.008,-65.073),g.q(409.092,-65.307),g.q(409.095,-66.989))
  k.flush('University Library · lower foyer, group rooms and study steps')
}
