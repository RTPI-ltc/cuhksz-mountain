// Fifth-floor computer room. Each island is a set of three desks and
// three curved shades with a central aluminium spindle, not a round roof.
import {pi,signs} from './site.js'
import {beam,column} from './spatial.js'
import {inside} from './library-plan.js'
import {lights,pot} from './sports-fixtures.js'
import {lounge} from './library-fixtures.js'

const black=0x28292b,frame=0x4a4c48,ivory=0xf9f6ec,steel=0xbcbec0,oak=0xc68740,maple=0xebae65
const pale=0xfff7df,red=0xaa3a31

function chair(g,x,z,a,arm=false){
  const s=inside(g,x,z,0,a),{post,k,q}=s
  column(s,0,0,.037,.117,.446,steel,7)
  for(let i=0;i<5;i++){
    const t=i*pi*.4,u=.281*Math.sin(t),v=.281*Math.cos(t)
    beam(k,q(0,0,.167),q(u,v,.063),.036,.031,steel,.032,.021)
    post(u,v,.053,.069,.016,.079,black)
  }
  post(0,-.018,.461,.416,.413,.47,ivory)
  post(0,-.01,.437,.409,.469,.492,arm?red:0x666e47)
  if(arm){
    for(let i=0;i<8;i++){
      const t=j=>(j-4)*pi/8
      const p=(j,h)=>q(.261*Math.sin(t(j)),.257*Math.cos(t(j)),h)
      k.quad(p(i,.398),p(i+1,.398),p(i+1,.724),p(i,.724),red)
      beam(k,p(i,.73),p(i+1,.73),.028,.031,red)
    }
    return
  }
  const back=(x,y)=>q(x,.168+.202*(y-.444),y)
  for(const j of signs){
    k.quad(back(0,.449),back(.212*j,.489),back(.248*j,.886),back(0,.896),0x5a5b57)
    for(let i=0;i<3;i++){
      const d=.057*i,u=.091+j*.003
      beam(k,back(.097*j,.489),back(j*(.048+d),.665),.027,.029,ivory)
      beam(k,back(j*(.048+d),.665),back(j*(u+d),.861),.026,.028,ivory)
    }
    beam(k,back(.201*j,.459),back(.242*j,.891),.043,.034,ivory)
    beam(k,back(.241*j,.887),back(0,.901),.041,.039,ivory)
    beam(k,back(0,.425),back(.202*j,.462),.072,.096,ivory,.055,.063)
  }
}

function shade(g){
  const {q,k}=g
  // The lower skin is tensioned between the radial ribs. Its rim is
  // a rounded teardrop whose tip curves upward toward the next leaf.
  const p=(j,m)=>{
    const a=j*pi/9,r=m/3
    const z=.173+.519*(1-Math.cos(a))
    return q(.622*r*Math.sin(a),.069+r*(z-.069),2.132+.212*Math.sqrt(r)+.058*r*z)
  }
  for(let j=0;j<18;j++){
    k.triangle(p(0,0),p(j,1),p(j+1,1),0xead5ab)
    for(let i=1;i<3;i++)k.quad(p(j,i),p(j,i+1),p(j+1,i+1),p(j+1,i),pale)
    beam(k,p(j,3),p(j+1,3),.017,.019,steel)
    if(j%6===3)beam(k,q(0,0,2.087),p(j,3),.014,.012,0x949490)
  }
}

function workstation(g,x,z,a,accent=false){
  const s=inside(g,x,z,0,a)
  g.k.span?.(s,'computer',0,0,2.665,2.71)
  const {k,q}=s
  column(s,0,0,.047,.157,2.258,black,8)
  column(s,0,0,.035,1.584,2.264,steel,8)
  column(s,0,0,.082,1.447,1.595,0x27272b,9)
  for(let j=0;j<3;j++){
    const w=inside(s,0,0,0,j*pi*2/3)
    const rim=[[0,0],[1.158,.669],[1.204,.754],[1.017,.992],[.95,1.027],
      [.657,.952],[.403,.789],[.263,.715],[0,.676]]
    const other=rim.slice(1,-1).reverse().map(([x,z])=>[-x,z])
    w.base([...rim,...other],.71,.752,oak,maple,true)
    w.post(0,-.661,.044,1.282,.757,1.031,oak)
    w.post(0,-1.159,.07,.065,.666,1.023,steel)
    column(w,0,-1.103,.031,.009,.718,black,7)
    w.post(0,-.472,.043,.885,.651,.71,frame)
    for(const t of signs)w.post(.067*t,-.713,.081,.063,.752,.797,ivory)
    // Articulated stand, inactive monitor, socket and cable grommet.
    beam(k,q(0,0,1.127),w.q(-.14,.144,.991),.047,.044,steel)
    beam(k,w.q(-.14,.144,.991),w.q(0,.281,1.154),.052,.036,steel)
    w.post(0,.293,.578,.054,1.007,1.347,black)
    w.post(0,.322,.557,.01,1.028,1.336,0x1a1c1e)
    w.post(0,.25,.172,.093,1.083,1.213,frame)
    w.post(.006,.482,.392,.132,.752,.771,0x4b4c4e)
    for(let k=0;k<4;k++)w.patch(0,.432+k*.028,.36,.008,0x6b6967,.7716)
    column(w,.263,.395,.031,.751,.776,0x404340,8)
    shade(w)
    chair(w,.047,1.003,.052+Math.cos(x+z+j)*.138,accent&&j===1)
  }
  s.diffuser(0,0,2.12,.724,.748,2.588,2.166,.766)
}

function board(g,x,z,a=0){
  const s=inside(g,x,z,0,a)
  for(const j of signs){
    const u=j*.826
    for(const t of signs)column(s,u,t*.287,.035,.017,.079,black,6)
    s.post(u,0,.056,.701,.071,.123,ivory)
    s.post(u,0,.052,.052,.118,1.923,ivory)
    beam(s.k,s.q(u,-.221,.114),s.q(u,0,.33),.028,.028,ivory)
  }
  s.post(0,0,1.634,.055,.718,1.919,steel)
  for(const j of signs)s.post(0,j*.032,1.592,.017,.739,1.897,ivory)
  s.post(0,.054,1.579,.126,.701,.733,0xcccac4)
  s.post(-.121,.069,.131,.021,.737,.759,black)
}


function booth(s,panes,x,z,id){
  const f=inside(s,x,z),h=2.338
  const a=1.152
  for(const t of signs){
    f.post(1.147*t,0,.108,1.882,.02,h,frame)
    f.post(.622*t,-.817,1.017,.169,.044,2.193,0xaa9e7a)
    f.post(.805*t,-.129,.448,1.106,.144,.537,0x42413b)
  }
  f.post(0,-.914,2.358,.104,.07,2.221,frame)
  f.post(0,0,2.36,1.87,2.214,h,0x57584f,ivory,0,true)
  f.post(0,.952,2.38,.128,2.089,h,0x232527)
  f.post(0,0,.038,.861,.073,.711,black)
  f.post(0,-.084,.671,.931,.709,.754,oak,maple)
  f.diffuser(0,0,2.151,.314,.677,1.471,2.391,.694)
  lights(f,panes,[-a,.923],[-.373,.923],1,.04,2.114,.047,black,false)
  lights(f,panes,[.608,.923],[a,.923],1,.04,2.114,.047,black,false)
  f.sign([-.338,1.022],[.346,1.022],2.114,2.309,id,'',{bg:'#313437',fg:'#fffdeb'})
  f.k.passage('Library · silent study booth '+id,f.q(.119,1.86),f.q(.118,.711))
}

function perimeter(g,panes){
  // The short glass panel hangs from the ceiling. The wheeled boards
  // stop before the cross aisle so no wall appears at knee height.
  lights(g,panes,[-8.377,-7.741],[8.831,3.626],4,2.347,3.116,.018,steel,false)
  for(let i=0;i<2;i++)booth(g,panes,-4.967+2.584*i,-8.143,String(5501+i))
  board(g,2.906,1.132,.259)
  board(g,-4.197,.918,.072)
  board(g,2.815,-4.817,-.051)
  board(g,-7.267,-2.57,pi/2)
  for(const [x,z] of [[4.963,-2.077],[-8.067,3.497],[-6.628,-6.879],[4.157,7.884]]){
    column(g,x,z,.363,.022,3.148,0xd5cfc3,16)
    column(g,x,z,.374,.021,.128,0xb1a99b,16)
  }
  for(const [x,z] of [[4.583,-8.651],[9.112,7.774],[-8.513,-7.626]])pot(g,x,z,1.249)
  lounge(g,-7.841,-5.793,2.37,-pi/2,0xbb9e69)
  const c=inside(g,-8.966,-4.358,0,-pi/2)
  for(let j=0;j<=5;j++)c.post(j*.888-2.22,0,.036,.493,.071,2.467,black)
  for(let j=0;j<=4;j++)c.post(0,0,4.494,.502,.09+j*.581,.132+j*.581,oak)
  for(let j=0;j<8;j++)pot(inside(c,(j%5-2)*.888,0,.133+(j%4)*.581),0,0,.382)
  const counter=inside(g,-9.096,3.896,0,pi/2)
  for(let j=0;j<3;j++){
    counter.post(0,0,5.941,.629,.131+j*.367,.171+j*.367,ivory)
    for(let i=0;i<=6;i++)counter.post(-2.931+i*.976,0,.037,.608,.122+j*.367,.484+j*.367,ivory)
  }
  // The quiet pods are enclosed on three sides. Keep a gap between
  // the two partition runs for the through route along the windows.
  g.post(-.481,-9.411,17.213,.124,.018,3.167,ivory)
  g.post(4.637,10.218,8.217,.141,.013,.925,ivory)
  g.post(4.637,10.218,8.217,.141,2.791,3.156,ivory)
  for(let i=0;i<5;i++){
    const x=.688+i*1.826
    g.post(x,10.218,.531,.141,.813,2.849,ivory)
    if(i<4)lights(g,panes,[x+.266,10.225],[x+1.575,10.225],2,.884,2.777,.071,frame)
  }
  g.post(-6.683,9.641,6.568,.119,.017,3.241,0xe6cc91)
  g.post(-6.411,9.532,2.436,.156,.861,2.342,0x634e35)
  for(let j=0;j<6;j++){
    const x=-7.424+.401*j
    g.post(x,9.431,.288,.104,1.391,1.786,j%2?0xe2d8c3:0xcde4f2)
  }
  g.post(.562,-8.106,.697,1.034,.011,1.792,0xa42627)
  for(let i=0;i<2;i++)g.post(.282+i*.535,-7.521,.043,.148,.039,1.711,0x7b2926)
  // Outlet discs in the light carpet between the table islands.
  for(const [x,z] of [[1.643,-.069],[.31,-.736],[-2.923,3.289],[4.477,1.117],[-2.919,-2.883]]){
    column(g,x,z,.072,.026,.036,black,12)
    g.patch(x,z,.051,.041,ivory,.037)
  }
}

export function computerHall(wing,panes){
  const g=inside(wing,-12.917,-.147)
  g.patch(.206,.854,19.663,20.867,'mediaCarpet',.023)
  g.post(.206,.854,19.659,20.867,3.102,3.253,ivory,ivory,0,true)
  // Shorts and louvres alternate along the suspended ceiling strips.
  for(let j=0;j<6;j++)for(let i=0;i<5;i++){
    const x=-7.971+i*3.974,z=-7.516+j*3.449
    g.post(x,z,3.761,.243,3.064,3.129,0xa39c90,ivory,0,true)
    for(const t of signs)g.diffuser(x+t*1.061,z,3.057,1.506,.223,3.428,3.855,.873)
    for(let n=0;n<8;n++)g.post(x,z-.09+n*.025,.784,.011,3.052,3.079,frame,steel,0,true)
  }
  for(const [x,z,a,c] of [[3.079,-1.007,1.145],[-.082,-3.432,.105],[.927,3.888,.193],
    [-5.367,2.573,.164],[-5.686,-2.336,2.974,true],[-2.681,7.098,.384],
    [6.461,3.697,1.227],[7.368,-5.483,.174]])workstation(g,x,z,a,c)
  perimeter(g,panes)
  g.k.passage('Library · computer islands',g.q(-10.296,-.379),g.q(-7.649,-.434),g.q(-3.371,-.509),
    g.q(-1.254,-.103),g.q(0,0),g.q(1.35,1.265),g.q(1.404,1.901))
  g.k.passage('Library · 5F media cross aisle',g.q(-1.254,-.103),g.q(-1.149,3.591),g.q(-1.01,5.447))
  g.k.flush('University Library · 5F computer islands and study booths')
}
