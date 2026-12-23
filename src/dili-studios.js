// Music, dance and college reception rooms. VR 242, 243, 245 and 252.
// Positions are relative to each room's own entrance and window wall.
import {pi,signs,arc} from './site.js'
import {frame,metal,milk,edge} from './envelope.js'
import {beam,column} from './spatial.js'
import {piano,room,white,black,picture} from './community-rooms.js'
import {analogClock,ball,pot} from './sports-fixtures.js'
import {aircon} from './food-hall.js'
import {mirror,bar} from './training.js'
import {lounge} from './library-fixtures.js'

const purple=0x62457b,wine=0x741724
export function musicStudio({s,k,w,d,left,right,rear,doors}){
  const {post,q}=s
  const inner=edge(s,[w,-.032],[0,-.032])
  for(const e of [left,right]){
    e.panel(.01,d-.011,.164,3.011,'maple',.073,0xffeab1)
    // Vertical battens on the acoustic linings. The gap between the
    // battens is intentionally narrow, even at the corners.
    for(let x=.105;x<d-.059;x+=.065)e.panel(x,x+.04,.162,2.993,0xd9af6c,.076)
  }
  for(const [a,b] of [[.055,.707],[2.844,w-.056]])inner.panel(a,b,.134,2.966,'maple',.072)
  inner.panel(.687,2.804,2.462,2.95,'maple',.069)
  const wallClock=edge(s,[w-.086,-d],[w-.086,0])
  analogClock(wallClock,2.898,2.631,.174)
  right.sign(2.642,3.149,1.929,2.053,'使用后请盖好琴罩','',{bg:'#f0ebdb',fg:'#765439'},.095)
  left.panel(.597,1.232,1.292,1.877,0xaf482e,.099)
  piano(room(s,w-.421,-3.691,pi/2,.023),0,0)
  post(w-.411,-3.695,.632,1.628,1.275,1.321,wine)
  const cover=room(s,w-.472,-1.871,pi/2,.027)
  cover.post(0,0,1.58,.751,.043,1.258,wine)
  cover.post(0,.105,1.624,.718,.05,.716,0x6a1325)
  cover.post(0,.039,1.633,.809,1.241,1.313,0x87253c)
  for(let j=0;j<18;j++){
    const x=(j-8.5)*.09,y=1.051+.198*(x/.797)**2
    beam(k,cover.q(x-.052,.401,y-.022*x),cover.q(x+.052,.401,y+.022*x),.032,.034,0xb14d4d)
    cover.post(x,.472,.089,.017,.087,.681,j%2?wine:0x741126)
  }
  cover.post(0,.826,.813,.394,.021,.47,wine)
  // Perforated music stand on a tripod and two upholstered stools.
  const g=room(s,.697,-4.953,-.482)
  column(g,0,0,.016,.041,1.236,frame,8)
  for(let j=0;j<3;j++)beam(k,g.q(0,0,.203),g.q(.217*Math.cos(j*2.094),.217*Math.sin(j*2.094),.022),.021,.023,black)
  g.post(0,0,.502,.038,1.084,1.366,black)
  g.post(0,.044,.536,.101,1.055,1.089,frame)
  for(let j=0;j<3;j++)for(let l=0;l<6;l++){
    const x=-.193+.076*l
    g.panel([x,.021],[x+.02,.021],1.128+j*.083,1.145+j*.083,0xc0b492)
  }
  post(.343,-2.634,.537,1.359,.668,.727,white)
  for(const j of signs){
    const z=-2.634+j*.516
    post(.301,z,.376,.047,.056,.689,metal)
    const c=j<0?0xe4b232:0xf4ecaa
    column(s,.825,z,.253,.039,.409,c,14)
    s.base(arc(.825,z,.251,.251,0,2*pi,16),.409,.489,c)
  }
  k.passage('Diligentia B108 · instruments',q(doors[0],-1.282),q(1.615,-1.668),q(1.618,-4.513))
}

export function danceStudio({s,k,w,d,left,right,rear,doors,id}){
  const {post,q}=s,small=id==='B107'
  mirror(left,.114,d-.089,2.531)
  const opposite=edge(s,[w-.088,-.036],[.088,-.036])
  // Two perpendicular mirrors. The leaf in the second wall is in
  // front of the viewer, so pull the mirror short of its hinge.
  mirror(opposite,w-doors[0]+.76,w-.341,2.527)
  if(small){
    mirror(right,.131,d-.18,2.473)
    // A pair of movable barres with weighted, circular bases.
    for(const x of [1.224,2.584]){
      post(x,-3.025,.083,2.551,1.029,1.104,0xd99452)
      for(const t of signs){
        const z=-3.025+t*1.036
        column(s,x,z,.035,.133,1.048,white,10)
        s.base(arc(x,z,.213,.213,0,2*pi,12),.029,.118,white)
      }
    }
    for(const [i,x] of [1.026,1.656,3.66,4.352].entries()){
      const z= -d+.41+.07*i
      ball(s,x,z,.344,.313,i%2?0x654399:0x6f468b)
      post(x,z+.275,.086,.016,.37,.392,0xd1bbcd)
    }
    for(let i=0;i<3;i++)post(w-1.21,-d+.554,1.655,.786,.034+i*.059,.091+i*.059,i%2?0x522b69:purple)
    analogClock(edge(s,[.058,-d+.134],[w-.058,-d+.134]),w/2,2.826,.159)
    aircon(s,w*.51,-1.321,2.863)
    k.passage('Diligentia B107 · barre',q(doors[0],-1.278),q(doors[0],-2.864),q(3.721,-2.864))
  }else{
    bar(left,.485,d-.782)
    bar(opposite,w-doors[0]+1,w-.767)
    for(let i=0;i<2;i++){
      post(w-1.779-2.089*i,-d+.831,1.97,1.122,.031,.134,0x398dc8)
      post(w-1.779-2.089*i,-d+.831,1.981,1.131,.134,.162,0x56b7d6)
    }
    right.bar(.437,2.067,1.671,2.682,black,.159,.132)
    right.panel(.481,2.023,1.722,2.643,0x263341,.298)
    aircon(s,2.822,-3.85,2.861)
    aircon(s,w-2.424,-3.85,2.861)
    k.passage('Diligentia B216 · studio',q(doors[0],-1.286),q(doors[0],-3.478),q(2.498,-3.478))
  }
  post(w/2,-d/2,w-.197,d-.178,2.912,2.998,0xeae3db,milk,0,true)
  for(const i of signs){
    const z=-d*.5+i*(d*.5-.483)
    post(w/2,z,w-.117,.123,2.562,2.875,milk,milk,0,true)
    post(w/2,z,w-.199,.145,2.824,2.881,0xfffdd9)
    post(w/2,-d/2+i*(d/2-.198),w-.116,.49,2.613,2.962,white,white,0,true)
    post(w/2+i*(w/2-.222),-d/2,.413,d-.132,2.644,2.954,white,white,0,true)
  }
  for(let i=0;i<(small?3:5);i++){
    const x=w*(i+.5)/(small?3:5)
    for(const z of [-.692,-d+.699]){
      column(s,x,z,.091,2.861,2.92,0x98999b,10)
      s.diffuser(x,z,2.859,.168,.168,3.816,2.719,.697)
    }
  }
}

export function calligraphy(c,w,h){
  c.fillStyle='#f9f1d9';c.fillRect(0,0,w,h)
  c.strokeStyle='#41533f';c.lineWidth=5
  c.beginPath();c.moveTo(.19*w,.98*h);c.quadraticCurveTo(.36*w,.34*h,.8*w,.25*h);c.stroke()
  for(let i=0;i<7;i++){
    c.fillStyle=i%2?'#4f6958':'#729272'
    c.beginPath();c.ellipse((.244+.062*i)*w,(.681-.063*i)*h,68,11,i%2?.19:-.64,0,pi*2);c.fill()
  }
  c.fillStyle='#b24539';c.fillRect(w*.76,h*.77,45,27)
}
export function teaWithDean({s,k,w,d,doors,right,left}){
  const {post,q}=s
  const emerald=0x7db757
  for(const [x,c] of [[1.151,emerald],[3.027,emerald]])lounge(s,x,-d+.598,1.748,pi,c)
  for(const t of signs)lounge(s,w-.613,-d*.5+.984*t,1.909,-pi/2,t<0?0x66c19c:0x81c9a2)
  for(let i=0;i<4;i++)lounge(s,.573,-1.612-.826*i,.803,pi/2,i%2?0xe5b74c:0xf2d579)
  const rug=room(s,3.071,-2.729,-.352)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const a=-1.196+.798*i,b=-1.054+.706*j
    const p=(u,v)=>rug.q(a+.798*u,b+.706*v,.038)
    const cs=[0xece7df,0xeebc41,0xb9b2a9,0x494348,0xdcd7ce]
    k.triangle(p(0,0),p(0,1),p(1,1),cs[(i+j*2)%5])
    k.triangle(p(0,0),p(1,1),p(1,0),cs[(2*i+j+3)%5])
  }
  for(const e of [left,right])for(const x of [2.167,3.863])picture(e,x,1.796,.713,1.236,'Diligentia · leaves on paper',calligraphy,.13)
  const poster=edge(s,[3.942,-d+.371],[5.101,-d+.56])
  poster.bar(0,poster.w,.09,1.849,0xfffaf1,.082,-.051)
  poster.sign(.035,1.121,.945,1.643,'院长下午茶','DILIGENTIA COLLEGE',{fg:'#42566e'},.045)
  for(const y of [.368,.521,.67])poster.panel(.075,1.08,y,y+.049,0xc65246,.046)
  pot(s,5.669,-d+.532,1.173)
  pot(s,.441,-d+.437,.876)
  const back=edge(s,[w,0],[0,0])
  back.bar(1.258,3.249,1.348,2.291,0x96602d,.117,.077)
  back.panel(1.301,3.216,1.392,2.246,'hedge',.198)
  post(3.891,-.584,1.644,.697,.178,.762,0x4074a5)
  post(3.891,-.584,1.711,.732,.755,.822,0x69abcc)
  for(const i of signs)for(const j of signs)post(3.891+i*.739,-.584+.296*j,.047,.061,.024,.234,metal)
  for(let i=0;i<6;i++){
    const x=3.346+.132*i
    post(x,-.523,.11,.172,.826,.954,i%2?0x9b5442:0xd0ba83)
  }
  k.passage('Diligentia B106 · afternoon tea',q(doors[0],-1.293),q(1.731,-1.421),q(2.959,-2.887))
}
