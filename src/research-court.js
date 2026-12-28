// The laboratory court, looking from the timber walk toward the service
// road (university tour 69). Spacing and vertical offsets derived from
// the openings in that view. The stair behind the glass is an estimate.
import {site,pi,signs,lowerGrid} from './site.js'
import {raised} from './cast-type.js'
import {edge,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {groundcover,flax} from './border.js'
import {entranceGlass,camera} from './teaching-halls.js'

const iron=0x252731,stone=0xd7d2c6,trim=0x7d8290,shadow=0x3c393a

function stairWindow(s,glass){
  const {k,post,q}=s
  const a=40.969,b=49.28,w=b-a,m=(a+b)/2
  post(298.804,m,10.384,w,-.626,.352,0x756353,0x8d8279)
  s.patch(298.815,m,10.341,w-.022,'granite',.369,0x989aa1)
  post(298.701,m,10.261,w,4.869,5.35,0x5a5b60,stone,0,true)
  // Allow a view of the opposite side through the well.
  post(303.834,m,.291,w,.25,4.932,0x868f98)
  const back=edge(s,[303.684,a],[303.684,b])
  back.curtain(.388,4.812,1,1.469,{trim:iron})
  for(let i=0;i<2;i++){
    const x=296.481+2.256*i,dir=i?1:-1,z0=i?42.422:47.752
    const lo=.381+2.231*i,hi=lo+2.231
    const f=(t,h,u=x)=>q(u,z0+dir*t*5.33,lo+h+t*2.231)
    beam(k,f(0,-.1),f(1,-.1),2.103,.313,0xa8a9a8)
    for(let j=0;j<14;j++){
      const y=lo+2.231*j/14
      post(x,z0+dir*(j+.5)*5.33/14,2.112,.392,y-.126,y+.159,0x979794,0xa8a4a3)
    }
    for(const side of signs){
      const u=x+side*1.038
      beam(k,f(0,.011,u),f(1,.011,u),.165,.489,0xa8a8a4)
      beam(k,f(0,1.306,u),f(1,1.306,u),.066,.079,iron)
      for(let j=0;j<40;j++){
        const t=j/39
        post(u,z0+dir*t*5.33,.039,.031,lo+.177+t*2.231,lo+1.324+t*2.231,iron)
      }
    }
    post(297.623,z0+dir*6.037,4.386,1.471,hi-.296,hi,metal,stone,0,true)
  }
  // Black aluminium shoes and the two narrow end returns frame each pane.
  for(const m of [0,1,2,3,4,5,6]){
    const v=a+w*m/6
    post(293.976,v,.19,.078,.251,5.199,iron)
    if(!m)continue
    glass.push([q(293.933,v-w/6,.364),q(293.933,v,.364),q(293.933,v,4.973),q(293.933,v-w/6,4.973)])
  }
  for(const h of [.306,3.549,4.901])post(293.968,m,.18,w,h,h+.093,iron)
  post(293.74,m,.606,w,.238,.349,iron)
  post(293.74,m,.606,w,4.969,5.254,0x606264,0x666567,0,true)
  post(293.8,48.372,.057,.518,1.546,1.977,0x536785,milk)
  post(293.768,48.366,.024,.476,1.684,1.893,0xc9ced9)
}

function eastWall(s,g,glass){
  const {k,post}=s
  const e=edge(s,[293.906,36.473],[293.906,97.985])
  // Split the masonry at the glazed stair enclosure and at the passage.
  // At the other end of the covered walk the two reveals are white.
  for(const [a,b] of [[40.274,40.969],[49.28,61.795],[68.913,96.596]]){
    post(298.774,(a+b)/2,10.304,b-a,-1.236,5.127,0xe3dfd5)
    e.panel(a-36.473,b-36.473,-1.053,5.236,'quartz',.386,0xe7e4de)
  }
  // The café occupies the entire return up to the soffit. Keep a solid
  // party wall behind the café instead of a row of glass panes.
  post(303.841,45.13,.191,8.28,.013,5.15,0xe3dfd5)
  post(298.679,65.35,10.4,7.123,4.542,5.115,0xf2eeeb,milk,0,true)
  e.panel(25.271,32.44,4.518,5.434,'quartz',.386,0xe6e4dd)
  for(const z of [61.763,68.944]){
    post(298.737,z,10.49,.126,-1.04,4.571,milk)
    for(const u of [295.217,300.395])post(u,z,.139,.177,3.637,3.721,metal)
  }
  g.patch(298.841,65.311,10.295,7.066,'limestone',.218)
  for(let i=0;i<3;i++)s.diffuser(295.189+i*3.42,65.77,4.498,.129,.177,5.371,4.288,.273)
  k.passage('Research A · lateral passage',g.q(289.175,65.283,.207),g.q(296.214,65.278,.224),g.q(305.921,65.281,.211),g.q(313.208,65.28,.198))
  stairWindow(s,glass)
  e.panel(.005,e.w,5.219,24.417,'quartz',.386,0xe9e6e0)
  raised(e,'Research A',5.021,11.406,5.583,6.547,.411,.124,0x37404b,0x22252e,600)
  for(const x of [13.921,39.141,49.047]){
    e.panel(x,x+1.573,.291,4.109,'louver',.421,0x393739)
    for(const m of [0,.78,1.56])e.bar(x+m,x+m+.061,.283,4.196,0x766b62,.165,.419)
    e.bar(x-.048,x+1.599,4.084,4.176,metal,.216,.349)
  }
  for(let i=0;i<2;i++){
    const x=16.38+1.063*i
    e.bar(x,x+1.044,.318,3.037,0x838996,.158,.301)
    e.bar(x,x+1.046,2.949,3.109,metal,.237,.413)
    const u=x+(i?.136:.912)
    e.bar(u,u+.038,1.317,1.588,stone,.107,.469)
  }
  for(let j=0;j<4;j++){
    const y=7.128+4.186*j
    for(let i=0;i<21;i++){
      const x=3.144+i*2.774
      if((i+2*j)%9===6)continue
      if((i+7*j)%7>=4){
        e.panel(x,x+.739,y,y+2.982,'quartz',.401,0xe4e1d9)
        e.panel(x,x+.047,y,y+2.982,0xada89e,.413)
      }else if((i+7*j)%7===1)e.panel(x,x+.71,y,y+3.071,'louver',.407,0x302e33)
      else{
        e.reveal(x,x+.713,y,y+3.077,.179,0x536382,0x615746,1,.412)
        e.panel(x,x+.715,y+2.613,y+3.094,'louver',.445,0x464248)
        e.panel(x,x+.709,y+.984,y+1.093,0x4d5053,.475)
      }
    }
    e.panel(.023,e.w,y-.033,y,0x989384,.404)
  }
  for(const z of [40.723,61.23])camera(site(k,[...s.p(293.504,z),s.angle-pi/2],58.6),0,0,3.822)
  // Stone sill, slatted grate and stainless steel bollard lights.
  for(const [a,b] of [[40.328,61.638],[69.047,96.371]]){
    g.kerb([293.264,a],[293.264,b],.531,.143,.319,0x998b77)
    g.stripe([293.394,a],[293.394,b],.271,'louver',.342,0x939797)
  }
  g.post(292.631,53.677,1.281,2.656,.168,.331,0x9d8770)
  g.patch(292.637,53.683,1.291,2.658,'oakDeck',.354)
  for(const z of [43.69,59.279,73.436]){
    const x=291.672
    g.base([[x-.15,z-.123],[x-.15,z+.123],[x+.15,z+.123],[x+.15,z-.123]],.171,.224,trim)
    g.post(x,z,.161,.159,.209,.472,0x97a5b0)
    for(const m of signs)g.post(x+m*.064,z,.031,.143,.462,1.213,metal)
    g.post(x,z,.166,.174,1.188,1.331,trim)
    g.post(x,z-.064,.081,.045,.949,1.189,0xd2deeb)
  }
}

function tuWindows(s,g){
  const lab=edge(s,[276.333,110.847],[276.333,37.749])
  const brown=0x5a4740
  for(let i=0;i<5;i++){
    const a=5.11+4.753*i
    lab.bar(.01,lab.w,a,a+.49,0xaeaaa5,.996,.02,stone,true)
    lab.bar(.02,lab.w,a+.467,a+4.762,brown,.237,.151)
    for(let j=0;j<9;j++){
      const start=j*lab.w/9+.439,end=(j+1)*lab.w/9-.353
      const low=a+.495,hi=a+3.742
      for(let m=0;m<6;m++){
        const x=start+(end-start)*m/6,w=(end-start)/6
        if((j+3*i)%8===0)lab.panel(x,x+w,low,hi,'louver',.415,0x352e2e)
        else{
          lab.pane(x,x+w,low,hi,0x697499,.419)
          for(const h of [low+.937,hi-.854])lab.panel(x,x+w,h,h+.115,0x404858,.459)
        }
        lab.bar(x-.037,x+.061,low,hi,0x3b4050,.216,.374)
      }
      lab.bar(end-.046,end+.037,low,hi,0x363941,.189,.39)
      lab.bar(start-.108,end+.083,hi,hi+.138,shadow,.211,.398)
    }
  }
  // Four separated ground-level banks of dark glass, with exposed soffit
  // beyond the last structural pier.
  for(const [a,b,c] of [[.122,26.599,12.76],[33.91,45.811,39.838],[46.621,59.682,52.693],[60.568,73.088,68.093]]){
    const height=4.423,f=0x22262d
    lab.bar(a,b,height,5.174,0x54443e,.423,.039)
    const n=Math.round((b-a)/1.671)
    for(let j=0;j<n;j++){
      const x=a+(b-a)*j/n,u=x+(b-a)/n
      lab.pane(x,u,.014,height,0x2f3d58,.18)
      lab.panel(x,u,1.491,1.579,0x404550,.204)
      lab.panel(x,u,3.387,3.449,f,.207)
      lab.panel(x-.023,x+.029,.024,height,f,.225)
    }
    for(const x of [a,b])lab.bar(x-.345,x+.345,-1.158,5.119,brown,.459,.056)
    lab.door(c,2.619,3.046,.344,2,.295,false)
    const z=110.847-c
    g.post(277.211,z,1.383,3.366,.103,.343,0x998574)
    g.patch(277.206,z,1.401,3.372,'oakDeck',.356,0xdbd5c4)
  }
}

export function researchWalk(s,g){
  const {k}=s,glass=[]
  g.patch(284.104,70.653,23.097,80.267,'washedDeck',.194,0xdfe4f6)
  g.stripe([290.511,31.488],[290.511,106.614],.241,'louver',.227,0x555c69)
  for(const x of [290.388,290.636])g.stripe([x,31.481],[x,106.606],.019,0x3f4553,.232)
  eastWall(s,g,glass)
  tuWindows(s,g)
  k.passage('Tu · colonnade',...[[285.384,33.122],[289.32,32.769],[294.881,32.845],
    [300.377,32.903],[305.694,32.781],[310.477,31.964]].map(v=>g.q(...v,.214)),s.q(312.21,30.881,.76))
  for(const u of [277.424,281.339,285.301,289.192,293.211]){
    const z=100.116
    if(!g.clear(u,z,.47))continue
    column(g,u,z,.323,.154,.711,0xb8b5b1,10,.396)
    column(g,u,z,.412,.698,.781,0xd7d3cc,10)
    g.base(Array.from({length:10},(_,i)=>[u+.39*Math.sin(i*pi/5),z+.39*Math.cos(i*pi/5)]),.778,.799,stone,0x493829)
    column(g,u,z,.054,.785,1.355,0x553620,7,.043)
    groundcover(g,u,z,.294,.287,.639,8,1.22)
    flax(g,u,z,1.359,.923)
  }
  k.flush('Research A · stair lobby and laboratory frontage')
  entranceGlass(k,glass)
}
