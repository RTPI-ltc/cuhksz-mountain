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
    const runs=access&&v>z+4&&v<z+8.21?[[left,301.401],[312.427,right]]:[[left,right]]
    for(const [a,b] of runs)s.post((a+b)*.5,v,b-a,.25,4.14,4.639,0xcfccc1,milk,0,true)
  }
  for(let j=0;j<n;j++){
    const x=left+(j+.5)*(right-left)/n
    if(j%3===1||x>319||x<277)continue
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
  const back=edge(s,[303.952,96.291],[303.952,52.351])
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
  s.post(317.141,45.472,2.442,13.656,4.809,5.146,0x8b8785,0xb2ada7,0,true)
  for(const [x,z] of [[321.405,42.028],[321.405,49.046],[323.426,57.483]]){
    coffeeTable(g,x,z,.56,true,.03,.177)
    woodPlanter(g,x+1.972,z,1.296,1.315)
  }
  for(const [x,z] of [[323.377,42.028],[323.377,49.046],[325.398,57.483]]){
    if(g.clear(x,z,.51))groundcover(g,x,z,1.197,1.177,.454,51,.872)
  }
  for(const [x,z] of [[319.737,43.624],[320.35,50.89],[323.94,53.32]])coffeeTable(g,x,z,.39,false,.37,.179)
  // The edge along the lawn has a metal guard and drainage channel.
  g.kerb([240.2,28.86],[316.893,29.107],.081,1.194,1.282,ink)
  g.kerb([240.2,28.86],[316.893,29.107],.074,.253,.308,ink)
  g.stripe([240.31,29.357],[316.888,29.676],.083,0x454444,.233)
  for(let i=0;i<18;i++){
    const x=243.2+4.178*i
    g.post(x,29.432,.136,.89,.201,.255,metal)
  }
  for(let j=0;j<511;j++){
    const x=240.29+j*.1499
    if(!g.clear(x,29.079,.091))continue
    const v=28.86+.00321*(x-240.2)
    g.post(x,v,j%10?.035:.065,.043,.219,1.257,0x393b3e)
  }
  const tu=edge(s,[273.49,39.618],[252.339,39.618])
  tu.panel(0,tu.w,2.71,4.569,'quartz',.129)
  tu.sign(1.519,7.81,2.845,4.398,'涂辉龙楼','H. L. Tu Building',{fg:'#2e3037'},.153)
  const name=edge(s,[277.014,37.679],[277.014,28.483])
  raised(name,'涂辉龙楼',2.148,7.066,6.852,7.846,.02,.113,0x333439,0x28282d)
  raised(name,'H.L.Tu Building',2.052,7.188,6.097,6.708,.02,.104,0x30323c,0x202029,650)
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
      post(x,z,.722,.723,Math.min(s.k.at(...s.p(x,z))-59.38,-.929),10.04,milk)
      post(x,z,.765,.769,-.337,.122,0xa5a3a0)
      columnWrap(s,x,z,i%2?1:-1,i>1?5:1,.396,3.566)
    }
    s.diffuser(x-.632,36.279,4.547,.139,.139,5.223,4.611,.35)
  }
  for(const [x,z] of [[314.431,36.946],[318.938,36.029],[305.896,37.127]]){
    post(x,z,.718,.722,-.684,4.739,0xd5d0c3)
    post(x,z,.735,.734,-.424,.281,0xb5afa1)
    columnWrap(s,x,z,1,2,.468,3.499)
  }
  const g=site(s.k)
  for(const [i,x] of [296.91,317.884,321.881].entries())timberPot(g,x,i?34.973:31.332,15+i,.223,.683)
  for(const x of [318.319,323.718,331.636,337.967]){
    post(x,29.639,.728,.723,-.654,5.041,0xd7d1c5)
    post(x,29.639,.749,.742,-.191,.369,0x9e9d95)
  }
  for(const i of signs)timberPot(s,327.336+i*4.182,34.239,17+i,i>0?.204:.256,.689)
}
export function campusShops(k){
  k.art.area('Teaching arcade')
  researchCourt(k)
  k.flush('Zhang Lingbin, Research A · cafés, canopies and service desks')
}

// Recessed dining galleries seen beside the lotus pool (VR 101 and 104).
// Keep these visible in the standalone model as well as in the playable hall.
export function studentTerrace(s,e){
  const {post,patch,q,k}=s
  const bamboo=0x99603d,ruby=0x972d3b,metal=0x333236
  patch(324.281,-48.86,12.884,6.382,'ash',.212)
  patch(324.261,-48.238,12.799,7.573,'terrazzo',5.642,0xe5dcd6)
  for(const [i,text,sub] of [[0,'悠然居  ·  学一','STUDENT CANTEEN I'],[1,'尚荷轩  ·  学二','STUDENT CANTEEN II']]){
    const y=i?5.643:.213
    e.door(5.6,4.673,3.324,y,4,.344,false)
    e.sign(2.537,8.613,y+3.73,y+4.409,text,sub,{bg:i?'#873a42':'#e9debc',fg:i?'#fff4da':'#4e4036'},.431)
  }
  // The lit blue band returns round the side of the gallery.
  e.panel(.273,2.675,3.38,4.611,'glass',.303,0x9ccfff)
  e.panel(8.953,13.121,3.409,4.611,'glass',.309,0xa1e7f5)
  e.sign(1.147,2.139,2.935,3.44,'快 乐','',{bg:'#d7572c',fg:'#f7f2dc'},.407)
  e.sign(1.147,2.139,2.439,2.936,'食 间','',{bg:'#d7572c',fg:'#f7f2dc'},.407)
  for(const [j,x] of [.553,2.772,8.483,10.099,10.928,12.997].entries()){
    const name=['校园公告','校园生活','社团招募','菜单','餐饮服务','书院活动'][j]
    const colors=['#35749d','#b24a36','#5b3b80','#378082','#295270','#7d415d']
    const z=.375
    e.panel(x-.336,x+.336,.881,2.154,0xf2eada,z)
    e.sign(x-.323,x+.323,1.87,2.149,name,'',{bg:colors[j]},z+.015)
    const tile=(x,y)=>e.l.q(x,z+.021,y)
    poster(e.l,tile(x-.276,1.381),tile(x+.274,1.381),tile(x+.274,1.847),tile(x-.276,1.847),(j+3)%6)
    for(let n=0;n<4;n++)e.panel(x-.272,x+.251-.111*(n%2),1.241-n*.066,1.266-n*.066,dark,z+.025)
  }
  for(let j=0;j<3;j++){
    const x=325.811+j*1.039,z=-50.944-.196*(j%2)
    for(const m of signs)post(x+.359*m,z,.047,.18,.23,1.923,metal)
    post(x,z,.803,.074,.678,1.876,0xd8c6a8)
    s.sign([x-.327,z+.058],[x+.327,z+.058],1.532,1.86,['烧腊饭','汤粉面','牛肉面'][j],'',
      {bg:j===1?'#9c3730':'#507237',fg:'#fff6df'})
    poster(s,q(x-.349,z+.045,.763),q(x+.349,z+.045,.763),q(x+.349,z+.045,1.484),q(x-.349,z+.045,1.484),j)
  }
  for(const x of [319.43,322.41,325.39,328.46])coffeeTable(s,x,-48.441,.42,false,.017,.211)
  for(const x of [318.8,326.1,329.7])woodPlanter(s,x,-46.629,.839,.791,.21)
  // Red canvas awnings, narrow black trestles and benches on the terrace.
  for(let n=0;n<3;n++){
    const x=[319.557,324.376,328.443][n],z=-46.314,b=5.649
    post(x,z,2.932,.865,b+.747,b+.811,0x242931,0x404349)
    post(x,z,.065,.064,b,b+2.535,metal)
    for(const j of signs){
      post(x,z+.878*j,2.891,.371,b+.386,b+.483,0xa42834,0xc43540)
      for(const m of signs)post(x+1.161*j,z+.394*m,.072,1.178,b,b+.75,black)
    }
    for(let j=0;j<10;j++){
      const point=(i,r,dy)=>q(x+Math.sin(i*pi*.2)*r,z+Math.cos(i*pi*.2)*r,b+dy)
      const a=point(j,1.656,2.261),c=point(j+1,1.656,2.261)
      k.quad(a,c,point(j+1,.055,2.79),point(j,.055,2.79),j%2===0?0xc93844:0xad2639)
      k.quad(a,c,point(j+1,1.656,2.112),point(j,1.656,2.112),ruby)
      k.quad(point(j,1.648,2.16),point(j+1,1.648,2.16),point(j+1,1.648,2.19),point(j,1.648,2.19),0xf0b4a9)
    }
  }
  s.rail([324.391,-44.01],[330.693,-44.01],5.623,1.13,metal,.448)
  const rack=(x,z,n)=>{
    post(x,z,.421*n,.383,5.728,7.005,0x523627)
    for(let i=0;i<=n;i++)post(x+(i-n*.5)*.421,z+.022,.034,.547,5.711,7.024,bamboo)
    for(let i=0;i<4;i++)post(x,z+.026,.428*n,.548,5.717+i*.431,5.746+i*.431,0xc68350)
    for(let j=0;j<n;j++)for(let i=0;i<3;i++)if((j*5+i*7)%4===0)
      post(x+(j-(n-1)*.5)*.421,z+.208,.317,.162,5.777+.431*i,5.98+.431*i,j%2?0xe4c57b:0x964833)
  }
  rack(319.42,-51.29,6)
  rack(327.583,-51.26,7)
  for(let i=0;i<3;i++){
    const z=-50.96+i*2.195
    post(317.876,z,.349,2.18,5.64,10.33,0x883644)
    s.panel([318.065,z-1.074],[318.065,z+1.076],5.72,10.245,'screen',0xf06073)
  }
}
