// The 2F library entrance wing turns relative to the book bridge.
// e follows the steps, g follows the long reference hall.
import {arc,pi,signs} from './site.js'
import {edge,metal,frame} from './envelope.js'
import {column} from './spatial.js'
import {inside} from './library-plan.js'
import {reader,phoneRest} from './library-common.js'
import {pot,lights} from './sports-fixtures.js'
import {screen,shelf,referenceDesk} from './library-fixtures.js'
import {chair} from './hall-furniture.js'
import {oakDesk} from './library-seats.js'

const ivory=0xf7f4eb,coal=0x292627,oak=0xad733b,gilt=0xc28e45,pale=0xf0e8d7
const silver=0x9d9b93,offwhite=0xefede4,black=0x282727

function hanging(g,t){
  const left=t<0
  const x=left?26.32:43.274,z=left?-14.655:-16.061
  const s=inside(g,x,z,0,t*pi/2)
  const w=left?1.69:1.183,lo=1.156,hi=left?7.489:6.139
  s.post(0,0,w+.941,.296,-.038,8.546,0x45464c)
  s.panel([-(w+.914)/2,.161],[(w+.914)/2,.161],.008,8.511,'greyBrick',0x777472)
  s.post(0,.218,w,.098,lo,hi,0x4a3326)
  // The university records the two inscriptions in article 14282.
  // Typeset in the local system's Kai font, without a facsimile signature.
  const words=left?['在這個深夜里哪怕只有我一個人','還在這里讀書人類就還有救']:
    ['哪怕整個世界都黑暗了下來在這','里永遠有一盞燈為你亮着']
  const paint=s.k.art.illustration('Library · inscription '+(left?'west':'east'),288,1152,(c,W,H)=>{
    c.fillStyle='#f5f2e9';c.fillRect(0,0,W,H)
    c.fillStyle='#ebe6db';c.fillRect(11,18,W-22,H-36)
    c.fillStyle='#faf8f1';c.fillRect(25,52,W-50,H-104)
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#231e21'
    for(let j=0;j<2;j++)Array.from(words[j]).forEach((v,i)=>{
      c.save()
      c.translate(193-j*98+Math.sin(i*2.91+j)*3.6,111+70*i)
      c.rotate(.028*Math.sin(i*13))
      c.font=(69+2*Math.cos(i*4+j))+'px "Kaiti SC",STKaiti,KaiTi,"Songti SC",serif'
      c.fillText(v,0,0,80);c.restore()
    })
    c.fillStyle='#994130';c.fillRect(86,1033,24,22)
    c.strokeStyle='#f1d1ae';c.lineWidth=2;c.strokeRect(91,1039,13,11)
  })
  const p=(x,h)=>s.q(x,.274,h),a=w/2-.066
  paint([p(-a,lo+.078),p(a,lo+.078),p(a,hi-.078),p(-a,hi-.078)])
  if(!left)pot(s,.33,.647,1.011)
}

function desk(e){
  // Curved security counter. Build the front as annular segments with
  // independent plinth, worktop and a thin oak return around the end.
  const g=inside(e,28.757,-16.424)
  const arcSection=(r,h,lo,hi,c)=>{
    const a=arc(0,0,r,r,-pi*.864,.12,22)
    const b=arc(0,0,r-h,r-h,-pi*.864,.12,22).reverse()
    g.base([...a,...b],lo,hi,c)
  }
  arcSection(2.252,.516,0,.126,0x483a31)
  arcSection(2.311,.491,.096,1.068,ivory)
  arcSection(2.334,.528,1.052,1.093,pale)
  arcSection(2.347,.538,1.093,1.124,0xffffff)
  for(const u of [-1.354,.263,1.481]){
    const v=-Math.sqrt(2.015**2-u*u)
    const r=inside(g,u,v,1.124,Math.asin(u/2.015))
    screen(r,0,0,0)
    g.post(u+.199,v,.089,.176,1.122,1.29,0x7e263e)
  }
  for(const x of [-.756,1.094])chair(g,x,-.834,0,coal)
  const rope=inside(e,32.532,-16.146)
  for(const u of signs){
    rope.post(u*.871,0,.043,.041,0,1.054,metal)
    rope.post(u*.871,0,.268,.254,.017,.066,0x565656)
  }
  rope.post(0,0,1.742,.024,.921,.992,0xb82c38)
}

function exhibition(e,panes){
  // Looking right from the entrance, the exhibition corridor is framed
  // by two trees and a lowered ceiling, with movable panels beyond it.
  const g=inside(e,44.022,-21.642,0,pi/2)
  for(const j of signs){
    const u=3.381*j
    pot(g,u,-.787,1.299)
    for(let i=0;i<4;i++){
      const z=-2.043-i*2.741
      const side=j>0&&i>1
      const x=side?u-1.095:u
      g.post(x,z,.135,2.762,.011,3.263,0xd8d3cc)
      const p=inside(g,x,z,0,j*pi/2)
      p.post(0,.086,1.883,.072,.971,2.491,0x7e593b)
      p.post(0,.131,1.817,.029,1.01,2.433,ivory)
      p.post(0,.15,1.609,.013,1.101,2.344,(i+j)%2?0xb6c4c0:0xe8d4a6)
      for(let n=0;n<7;n++){
        const t=(n-3)*.171
        p.post(t,.169,.119,.009,1.18,1.611+.566*Math.abs(Math.sin(i*3+n*.561)),[0x6d9ba6,0x738461,0xb29354][(n+i)%3])
      }
      p.post(-1.082,.102,.243,.049,1.163,1.366,ivory)
    }
    g.post(u,-.019,.328,.294,0,3.388,ivory)
  }
  g.post(-.359,-5.311,7.699,11.325,3.077,3.343,pale,ivory,0,true)
  for(let i=0;i<6;i++)for(const x of [-2.884,-.628,1.487]){
    const z=-.409-i*1.772
    g.diffuser(x,z,3.071,.123,.137,1.885,3.146,.77)
    g.post(x,z,.157,.157,3.041,3.072,ivory,ivory,0,true)
  }
  const panel=edge(g,[-.371,-7.048],[1.885,-7.048])
  panel.bar(0,panel.w,.007,2.621,0xd1c3af,.175,-.093)
  panel.sign(.146,2.104,1.219,1.827,'展览厅','Exhibition Hall',{fg:'#6f392b',bg:'#efe6d8'},.094)
  for(let j=0;j<4;j++)panel.panel(.152,1.462+.051*j,.639+.089*j,.649+.089*j,0x867457,.099)
  pot(g,2.117,-6.585,.932)
  lights(g,panes,[-3.29,-11.241],[.99,-11.241],3,.017,3.245,.071,metal,false)
  e.k.passage('Library · 2F exhibition',g.q(-1.436,4.022),g.q(-1.436,-4.571),g.q(-1.436,-9.697))
}

function gate(e,panes){
  hanging(e,-1)
  hanging(e,1)
  reader(e,34.535,-16.459,2)
  desk(e)
  for(const x of [33.109,33.811]){
    e.post(x,-16.765,.063,.075,0,1.141,metal)
    e.post(x,-16.765,.443,.33,1.136,1.209,metal)
    e.post(x,-16.765,.411,.306,1.211,1.225,0x4c5451)
    e.post(x,-16.765,.261,.27,0,.037,metal)
  }
  for(const x of [32.891,37.551])pot(e,x,-15.831,1.072)
  for(const j of signs){
    for(const i of [0,1]){
      const x=36.015+j*1.731,z=-18.464-i*5.043
      e.base(arc(x,z,.11,.11,0,2*pi,10),.008,.021,0x573f36,0x272729)
      e.post(x,z,.072,.041,.02,.028,silver)
    }
  }
  exhibition(e,panes)
}

function ask(g){
  const a=inside(g,436.951,-74.189,0,.26)
  a.post(0,0,7.188,.251,-.017,3.799,0x902334)
  a.post(0,0,7.283,.263,3.667,4.95,ivory)
  const bubble=a.k.art.illustration('Library · Ask Us',496,384,(c,w,h)=>{
    c.fillStyle='#902334';c.fillRect(0,0,w,h)
    c.fillStyle='#f8ede0';c.beginPath();c.ellipse(248,164,218,155,0,0,2*pi);c.fill()
    c.beginPath();c.moveTo(111,242);c.lineTo(24,373);c.lineTo(254,292);c.fill()
    c.font='bold 102px "Arial Narrow",Helvetica,sans-serif';c.textAlign='center'
    c.fillStyle='#642532';c.fillText('Ask Us',250,191,342)
  })
  bubble([a.q(-1.362,.14,1.371),a.q(1.366,.14,1.371),a.q(1.366,.14,3.481),a.q(-1.362,.14,3.481)])
  referenceDesk(a,0,1.855,3.713)
  for(let j=0;j<3;j++){
    const x=(j-1)*1.056
    chair(a,x,2.747,.041*Math.sin(j),ivory,true)
    a.post(x,2.958,.418,.061,.517,.876,offwhite)
  }
  a.post(4.577,0,1.973,.252,.01,3.817,ivory)
  a.post(4.577,.126,1.789,.089,.01,2.439,silver)
  for(const j of signs){
    a.post(4.577+.446*j,.164,.875,.084,.014,2.394,ivory)
    a.post(4.577+.094*j,.202,.039,.069,.889,1.027,metal)
  }
  for(const x of [3.611,-3.611])a.post(x,0,.077,.352,0,3.816,coal)
}

function crescents(s,x,z,r,a,n,arc,green=true){
  const c=green?0x99ac37:0xe7bb2b,back=green?0x929c37:0xd6a218
  const P=(j,d,h)=>s.q(x+(r+d)*Math.cos(a+j/n*arc),z+(r+d)*Math.sin(a+j/n*arc),h)
  for(let i=0;i<n;i++){
    const piece=(u,v,h,H,hue)=>{
      const A=P(i,u,h),B=P(i,v,h),C=P(i+1,v,h),D=P(i+1,u,h)
      const p=P(i,u,H),q=P(i,v,H),r=P(i+1,v,H),t=P(i+1,u,H)
      s.k.quad(p,q,r,t,hue)
      s.k.quad(A,B,q,p,hue);s.k.quad(B,C,r,q,hue)
      s.k.quad(C,D,t,r,hue);s.k.quad(D,A,p,t,hue)
    }
    piece(-.377,.384,.095,.433,c)
    piece(.229,.389,.433,.779,back)
    if(i%2===0){
      const t=a+i/n*arc
      for(const j of signs){
        const d=r+j*.237
        s.post(x+d*Math.cos(t),z+d*Math.sin(t),.044,.044,.005,.119,metal)
      }
    }
  }
}

function redChairs(s,x,z){
  const a=inside(s,x,z)
  a.base(arc(0,0,.418,.418,0,2*pi,12),.614,.664,ivory)
  for(let j=0;j<3;j++){
    const t=-.397+2*pi*j/3
    const f=inside(a,-.828*Math.sin(t),.828*Math.cos(t),0,t)
    f.post(0,0,.052,.053,.044,.39,metal)
    for(let k=0;k<3;k++)f.post(0,0,.623,.031,.018,.047,metal,metal,k*2*pi/3)
    f.base(arc(0,0,.353,.314,0,2*pi,12),.35,.476,0x722d1c,0x873c25,true)
    const pts=(u,h,w)=>f.q(w*Math.sin(u),w*Math.cos(u),h)
    for(let m=0;m<10;m++)for(let l=0;l<2;l++){
      const Q=(i,r)=>{
        const v=(i/10-.5)*4.06
        const y=[.4,.641,.824+.241*Math.cos(v)][r]
        return pts(v,y,[.329,.426,.418][r])
      }
      s.k.quad(Q(m,l),Q(m+1,l),Q(m+1,l+1),Q(m,l+1),l?0x813122:0x852e1d)
    }
  }
}

function magazine(e){
  // Sloped magazine rack at the side of the lower entry stair. The
  // shallow shelves carry leaning book faces with varied cover colours.
  const g=inside(e,26.299,-31.113,0,pi/2)
  const colours=[0xf2eacb,0xf0d3bd,0xb6c3cc,0x9e392e,0xf8e9db,0x64576e,0xdbbc8c,0xe4d9c8,0xa8b1b3]
  for(let j=0;j<10;j++){
    const x=.585*j,h=j<5?3.092:3.092-(j-4)*.433
    const n=Math.max(2,Math.floor((h-.101)/.407))
    g.post(x,0,.582,.194,0,h,0x83532b)
    g.post(x-.285,.08,.03,.405,.066,h,oak,gilt)
    for(let l=0;l<n;l++){
      const y=.084+l*.407
      g.post(x,.142,.613,.355,y,y+.028,oak)
      g.post(x,.311,.604,.034,y+.028,y+.104,gilt)
      for(const t of signs){
        const u=x+t*.13,H=.272+.079*Math.sin(11.496*l+2.553*j)
        const P=(dx,d)=>g.q(u+dx,.282-.115*d,y+.041+H*d)
        g.k.quad(P(-.109,0),P(.109,0),P(.109,1),P(-.109,1),colours[Math.floor((j*3+l*5+t+18)%9)])
        g.k.quad(P(-.086,.69),P(.092,.69),P(.092,.794),P(-.086,.794),0x614a39)
      }
    }
  }
  crescents(e,26.647,-28.103,1.236,2.327,12,1.593,false)
}

function printers(s){
  const g=inside(s,435.606,-57.123,0,-2.957)
  for(let i=0;i<3;i++){
    const u=(i-1)*.878
    g.post(u,0,.791,.697,.014,.103,coal)
    g.post(u,0,.787,.716,.095,.941,ivory)
    g.post(u,.055,.781,.593,.866,1.117,0x3c3b39)
    g.post(u,0,.794,.777,1.097,1.158,pale)
    for(let j=0;j<3;j++)g.post(u,.362,.711,.029,.133+j*.215,.312+j*.215,0xe2e0d6)
    g.post(u,.371,.298,.032,.622,.673,0x8f8c85)
    g.post(u,.033,.046,.047,1.15,1.44,frame)
    g.post(u,.031,.614,.081,1.233,1.674,black)
    g.panel([u-.283,.086],[u+.283,.086],1.253,1.655,0x416482)
  }
  pot(s,433.911,-59.818,1.197)
  for(const u of [432.948,432.367,431.862])pot(s,u,-57.922,1.308+.227*Math.sin(u))
  const shelfRoom=inside(s,441.353,-53.126,0,2.432)
  phoneRest(shelfRoom,0,0,0,112,0x1a6338)
}

function workLights(s){
  // Lighting either side of the open atrium. Every cove stops before the
  // stair and the large floor opening, leaving the book bridge in view.
  for(const [u,U,z,Z,h] of [[405.811,441.073,-76.045,-62.143,3.604],[405.615,415.373,-62.21,-54.13,3.604]]){
    s.post((u+U)/2,(z+Z)/2,U-u,Z-z,h,h+.138,0xf4f0dc,ivory,0,true)
    for(let x=u+.09;x<U-1.713;x+=2.854)for(let v=z+.87;v<Z-.087;v+=1.647){
      s.post(x+.718,v,1.221,.211,h-.039,h+.085,0xbeb49d,ivory,0,true)
      s.diffuser(x+.718,v,h-.051,1.187,.184,3.484,h+.82,1.086)
      if(x>421&&v> -68)s.post(x+1.719,v,.648,.156,h-.022,h+.014,0x7c7469,ivory,0,true)
    }
  }
  // Narrow soffit under the high end of the curved stair. It stops
  // before the treads dip below the ceiling of the circulation aisle.
  s.post(425.108,-61.004,15.882,2.366,3.558,3.617,0xeeeadf,ivory,0,true)
  for(const z of [-59.868,-59.753])s.post(425.116,z,15.884,.055,3.515,3.564,0x82603f,ivory,0,true)
  for(let j=0;j<7;j++)s.diffuser(418.791+j*2.123,-60.544,3.531,.116,.134,2.541,3.817,.838)
  // A continuous row of round downlights along the opening.
  for(let i=0;i<13;i++){
    const x=416.072+i*1.923
    s.diffuser(x,-62.442,3.54,.127,.126,2.588,4.193,.891)
  }
}

export function welcome(g,e,panes){
  gate(e,panes)
  ask(g)
  magazine(e)
  printers(g)
  workLights(g)
  for(const [x,z] of [[433.644,-68.031],[433.578,-59.248],[425.093,-67.573],[424.94,-58.916]]){
    column(g,x,z,.397,.007,z===-59.248?2.931:4.979,0xccc5b7,20)
    column(g,x,z,.412,.009,.081,0xbeb7a8,20)
  }
  for(const x of [425.756,429.127])oakDesk(g,x,-70.039,3.172,0,3,1.261)
  crescents(g,430.772,-66.13,1.538,-2.86,14,3.455)
  crescents(g,415.9,-56.06,1.671,.276,13,2.311)
  redChairs(g,426.137,-64.619)
  redChairs(g,418.274,-66.437)
  for(const x of [419.956,428.554])pot(g,x,-65.32,.861)
  shelf(g,[415.648,-54.577],[424.911,-54.577],12,.527)
  shelf(g,[415.038,-61.716],[415.038,-55.127],10,.571)
  column(e,23.009,-24.967,.407,.01,3.079,0xddd9d1,16)
}
