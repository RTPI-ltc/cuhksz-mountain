// Street-level public spaces. The relationship between the transverse walk,
// cafés, H. L. Tu Building and Teaching D is particularly clear in university
// VR scenes 21, 46, 48, 54, 56 and 66–69. Store widths are estimates.
import {researchWalk} from './research-court.js'
import {labCafe} from './lab-cafe.js'
import {columnWrap} from './gallery-art.js'
import {groundcover} from './border.js'
import {timberPot} from './palms.js'
import {raised} from './cast-type.js'
import {poster} from './poster-art.js'
import {site,lowerGrid,signs,pi,arc,rectCorners} from './site.js'
import {edge,metal,milk,frame,concrete} from './envelope.js'
const ink=0x323236,oak=0x784532,black=0x262727,copper=0xac693d,dark=0x454649
export function coffeeTable(s,x,z,r=.39,shade=false,yaw=0,b=.18){
  if(!s.clear(x,z,r+1.07))return
  const {k,post,base,q}=s
  post(x,z,.057,.057,b,b+.74,black)
  base(arc(x,z,r*.57,r*.57,0,2*pi,8),b,b+.055,dark)
  base(arc(x,z,r,r,0,2*pi,12),b+.708,b+.757,black,dark)
  for(const a of signs){
    const p=(u,v)=>k.point(x,z,u,v,yaw)
    const at=(u,v,w,d,y,t,c)=>post(...p(a*(.699+u),v),w,d,b+y,b+t,c,c,yaw)
    at(0,0,.493,.475,.422,.466,0x73543f)
    at(.216,0,.05,.459,.546,.809,0x4b413c)
    for(const j of signs){
      at(.207,j*.21,.033,.039,-.035,.828,black)
      at(-.195,j*.21,.032,.035,-.038,.469,black)
    }
  }
  if(!shade)return
  post(x,z,.048,.048,b,2.97,black)
  const P=arc(x,z,1.71,1.71,0,pi*2,8)
  for(let i=0;i<8;i++){
    const a=P[i],b=P[(i+1)%8],m=[(a[0]+b[0])*.5,(a[1]+b[1])*.5]
    k.quad(q(x,z,3.044),q(...a,2.566),q(...m,2.541),q(...b,2.566),i%2===0?0x252735:0x30303c)
  }
}
export function woodPlanter(s,x,z,w,d,b=.18){
  if(!s.clear(x,z,.51))return
  const {post,patch,panel}=s
  post(x,z,w,d,b-.098,b+.61,oak)
  for(let i=0;i<6;i++)post(x,z,w+.025,d+.023,b+i*.103,b+i*.103+.014,0x51372c)
  post(x,z,w-.06,d-.066,b+.63,b+.656,0x3e4932)
  for(const m of signs)panel([x-w*.5,z+.34*m],[x+w*.5,z+.34*m],b+.61,b+.815,'hedge')
  patch(x,z,w+.077,d+.084,'hedge',b+.821,0xe6f392)
  for(let j=0;j<7;j++)post(x+w*.111*(j-3),z+.156*Math.sin(j),.235,.266,b+.67,b+.898+.047*Math.cos(j*2),0x5c8037,0x769d40,j)
}

export function deckBays(s,left,right,z,access=false){
  // Rectangular main beams, longitudinal ribs and column wraps.
  const n=Math.ceil((right-left)/7.94)
  for(const v of [z+2.6,z+5.179,z+7.87]){
    const runs=access&&v>z+4&&v<z+8.21?v>36.4?[[312.427,right]]:[[left,301.401],[312.427,right]]:[[left,right]]
    for(const [a,b] of runs)s.post((a+b)*.5,v,b-a,.25,4.14,4.639,0xcfccc1,milk,0,true)
  }
  for(let j=0;j<n;j++){
    const x=left+(j+.5)*(right-left)/n
    if(j%3===1||x>310||x<277)continue
    const options={vertical:true,bg:j%4?'#5e5178':'#47648a',fg:'#f2ebc2',serif:true}
    s.sign([x-.385,z+1.295],[x+.385,z+1.295],.58,3.71,j%3?'香港中文大學':'博文約禮','',options)
    for(const a of signs){
      // At the ends of the deck, the planter and the lab glazing reach
      // the concrete. Start the banner above their stone coping.
      const raised=x<250?2.07:x<267?1.611:.58
      s.sign([x+.405*a,z+.869+.403*a],[x+.405*a,z+.869-.403*a],raised,3.71,'博文約禮','',options)
    }
  }
}
function researchCourt(k){
  const g=site(k),s=site(k,lowerGrid,58.6)
  // Research A and H. L. Tu flank the skybridges. The copper-coloured east
  // facade and glass kiosk are at right angles to the shaded walk.
  // Open to the sky between the two laboratories. The timber and
  // linear drain continue under the overhead tie beams (VR 69).
  g.patch(315.637,65.93,5.24,57.167,'paving',.176)
  researchWalk(s,g)
  // End the curtain at the café return. The last two metres are solid.
  const back=edge(s,[303.952,96.291],[303.952,54.394])
  back.curtain(.147,4.773,1,1.385,{right:27.35,trim:frame,light:0,band:.21})
  back.curtain(.147,4.773,1,1.385,{left:34.59,trim:frame,light:0,band:.21})
  back.door(14.316,4.112,3.442,.134,4,.265,false)
  for(const x of [298.673,313.611])for(let i=0;i<6;i++){
    if(x<300&&i<5)continue
    s.post(x,55.716+i*7.718,.812,.779,-1.674,5.172,0xcac4b9)
  }
  const east=edge(s,[315.133,93.21],[315.133,36.451])
  east.curtain(4.77,23.96,4,1.58,{d:.495,trim:0x716b62,fins:.143,band:.818})
  for(let j=0;j<50;j++){
    const x=1.439+j*1.104
    east.bar(x,x+.092,4.821,24.121,j%4===0?0x887361:0x927c6d,.666,.517)
  }
  for(let i=0;i<=4;i++)east.bar(0,east.w,4.847+i*4.742,5.114+i*4.742,0xb8b2a9,1.31,.04,concrete,true)
  s.post(317.141,47.511,2.442,13.656,4.809,5.146,0x8b8785,0xb2ada7,0,true)
  for(const [x,z] of [[322.721,45.242],[322.721,49.979],[323.426,57.483]]){
    coffeeTable(g,x,z,.56,true,.03,.177)
    woodPlanter(g,x+1.972,z,1.296,1.315)
  }
  for(const [x,z] of [[324.693,45.242],[324.693,49.979],[325.398,57.483]]){
    if(g.clear(x,z,.51))groundcover(g,x,z,1.197,1.177,.454,51,.872)
  }
  for(const [x,z] of [[320.234,44.394],[320.35,50.812],[323.94,53.32]])coffeeTable(g,x,z,.39,false,.37,.179)
  // The edge along the lawn has a metal guard and drainage channel.
  const guard=[[240.2,28.86],[293.713,29.044],[297.401,26.919],[317.11,26.918]]
  for(let i=1;i<guard.length;i++){
    const a=guard[i-1],b=guard[i],steps=Math.round(k.dist(a,b)/.141)
    g.kerb(a,b,.081,1.194,1.282,ink)
    g.kerb(a,b,.074,.253,.308,ink)
    g.stripe([a[0],a[1]+.602],[b[0],b[1]+.602],.092,0x454444,.236)
    for(let j=0;j<steps;j++){
      const t=j/steps,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t
      if(!g.clear(u,v,.091))continue
      g.post(u,v,j%10?.032:.069,.045,.219,1.257,0x393b3e)
    }
  }
  g.patch(306.395,27.583,22.407,1.554,'oakDeck',.209)
  g.patch(310.869,40.067,14.71,2.687,'oakDeck',.21)
  for(let j=0;j<148;j++)g.patch(297.588+j*.132,27.524,.035,.179,metal,.247)
  const tu=edge(s,[273.49,39.618],[252.339,39.618])
  tu.panel(0,tu.w,2.71,4.569,'quartz',.129)
  tu.sign(1.519,7.81,2.845,4.398,'涂辉龙楼','H. L. Tu Building',{fg:'#2e3037'},.153)
  const name=edge(s,[277.014,40.076],[277.014,28.483])
  name.bar(.011,2.445,4.456,10.414,0xc3c7c6,.377,-.433)
  name.panel(.01,11.514,4.487,10.358,'quartz',.027,0xc2c9d0)
  for(const h of [4.522,8.582])name.panel(.024,11.503,h,h+.019,0x969c9d,.033)
  for(let j=1;j<=7;j++)name.panel(j*1.462,j*1.462+.009,4.524,10.342,0xa3acaf,.033)
  s.post(293.172,34.914,.692,.682,-.233,16.721,0xdeddd6)
  columnWrap(s,293.172,34.914,1,2,.361,6.889)
  raised(name,'涂辉龙楼',2.148,6.821,7.142,8.168,.057,.113,0x333439,0x28282d)
  raised(name,'H.L.Tu Building',2.052,6.918,6.413,7.021,.055,.104,0x30323c,0x202029,650)
  const plaza=site(k,lowerGrid,59.08)
  welcomeArcade(plaza)
  g.patch(298.944,47.282,10.216,25.62,'oakDeck',.193)
  g.patch(309.641,75.214,11.318,43.922,'paving',.181)
  const landing=site(k,lowerGrid,58.837)
  landing.patch(322.58,39.199,8.791,1.847,'oakDeck',.048)
  g.patch(322.317,38.643,9.013,1.181,'oakDeck',.212)
  k.passage('Research A · open court',g.q(285.888,29.938,.229),g.q(285.818,56.811,.204),g.q(285.618,94.469,.203))
  k.flush('Research A · open court')
  labCafe(k)
}
function welcomeArcade(s){
  const {post}=s
  // The return in front of the wooden deck is a two-level arcade.
  // Leave clear sightlines between the café and the student plaza.
  for(const h of [5.08,10.08]){
    post(328.385,39.526,19.636,2.522,h-.455,h,0xd8d4c8,0xdcd7cb,0,true)
    for(const y of [.183,1.113])post(328.395,40.704,19.618,.124,h+y,h+y+.084,ink)
    const v=40.71
    for(let i=0;i<149;i++){
      const x=318.592+i*.132
      s.panel([x,v],[x+.029,v],h+.266,h+1.151,ink)
    }
  }
  for(const [i,x] of [320.455,324.076,330.75,337.289].entries()){
    post(x,34.606,.326,11.587,4.167,4.77,0xc8c4bc,milk,0,true)
    for(const z of [35.989,39.896]){
      if(i===0&&z>39)continue
      post(x,z,.722,.723,x>337?-.432:Math.min(s.k.at(...s.p(x,z))-59.38,-.929),10.04,milk)
      post(x,z,.765,.769,-.337,.122,0xa5a3a0)
      columnWrap(s,x,z,i%2?1:-1,i>1?5:1,.396,3.566)
    }
    s.diffuser(x-.632,36.279,4.547,.139,.139,5.223,4.611,.35)
  }
  for(const [x,z] of [[315.969,36.946],[318.229,36.033],[305.237,37.127]]){
    post(x,z,.718,.722,-.684,4.739,0xd5d0c3)
    post(x,z,.735,.734,-.424,.281,0xb5afa1)
    columnWrap(s,x,z,1,2,.468,3.499)
  }
  const g=site(s.k)
  for(const [i,x] of [296.91,317.884,321.881].entries())timberPot(g,x,i?34.973:31.332,15+i,.223,.683)
  for(const x of [318.319,323.718,331.636,337.967]){
    // Land the last column on the bookstore roof, clear of the display wall.
    const base=x>337?-.432:Math.min(-.654,s.k.at(...s.p(x,29.639))-s.y(x,29.639)-.408)
    post(x,29.639,.728,.723,base,5.041,0xd7d1c5)
    post(x,29.639,.749,.742,-.191,.369,0x9e9d95)
  }
  for(const i of signs)timberPot(s,327.336+i*4.182,34.239,17+i,i>0?.204:.256,.689)
}
export function campusShops(k){
  k.art.area('Teaching arcade')
  researchCourt(k)
  k.flush('Zhang Lingbin, Research A · cafés, canopies and service desks')
}
