// West entrance to the University Sports Hall. The concrete frame opens
// through to the deep doorway, and the glazed canopy continues sideways
// across the plaza. The grandstand is a separate building.
import {site,lowerGrid,pi,signs} from './site.js'
import {volume,edge,concrete,milk,metal,frame} from './envelope.js'
import {clippedTree} from './horticulture.js'
import {sportsStreet,eventBoard} from './gym-approach.js'
import {training} from './training.js'
import {natatorium} from './natatorium.js'
import {fitness} from './fitness.js'
import {multiCourt} from './gym-court.js'
import {foyer,streetWindows} from './gym-foyer.js'
import {entranceGlass} from './teaching-halls.js'
import {crossing} from './streetscape.js'

const stone=0xd7d0bd,steel=0x494f57
function envelope(s,panes){
  const {k,post,patch}=s
  const hall=volume(s,-79.21,50.43,51.1,42.87,14.949,15.47,'porcelain','zinc',0xefeae3)
  const west=volume(s,-72.03,22.55,36.42,13.09,5.372,14.51,0x4d5355,'roof')
  const rear=volume(s,-86.39,93.73,64.11,46.82,12.184,12.89,'zinc','roof')
  const flank=hall[0]
  flank.bar(.01,flank.w,7.417,15.42,0x646466,.339,-.34)
  flank.panel(.11,flank.w-.08,7.389,15.39,'porcelain',.091)
  for(const [a,b] of [[9.25,10.58],[12,13.91]]){
    flank.pane(.68,flank.w-.73,a,b,0xbfcfdf,.134,21)
    for(let j=0;j<21;j++)flank.panel(.98+1.95*j,1.12+1.95*j,a,b,frame,.16)
  }
  post(-86.39,93.73,64.11,46.82,-1.59,.119,concrete)
  post(-86.39,77.754,64.11,15.008,-1.21,.813,concrete)
  post(-86.39,77.746,64.11,14.67,6.366,12.448,metal,metal,0,true)
  for(let j=0;j<4;j++){
    const f=j===3?edge(s,[-105.31,70.34],[-118.421,70.334]):rear[j]
    if(j===3)f.bar(0,f.w,-.521,12.254,0x818382,.414,-.404)
    if(j===2){
      f.bar(31.612,f.w,3.876,12.33,0x93908f,.316,-.309)
      f.bar(31.612,f.w,-.633,1.124,0x93908f,.316,-.309)
      f.bar(42.861,f.w,1.11,4.271,0x93908f,.316,-.309)
    }
    if(j===0){
      f.curtain(3.82,11.76,2,1.849,{trim:steel,band:.674,right:36.625})
      f.curtain(9.46,11.81,1,1.577,{trim:steel,band:.31,left:36.634})
      f.bar(0,f.w,3.621,3.966,0xaeb0aa,1.042,-.512,milk,true)
      f.bar(36.542,f.w,9.26,9.597,0xbdbeb8,.77,-.318,milk,true)
    }else f.curtain(3.82,11.76,2,1.849,{trim:steel,band:.674})
    for(let i=.65;i<f.w-.5;i+=2.82)f.bar(i-.116,i+.122,3.9,12.17,metal,.431,.055)
    if(j!==2)f.door(j===3?6.771:j===0?19.837:9.24,3.84,3.2,.132,3,.279)
  }
  hall[2].bar(-.037,hall[2].w+.031,-.81,15.1,0xa6a4a3,.249,-.24)
  hall[2].curtain(1.97,13.63,4,1.86,{fins:.24,band:1.06,trim:0xd7d6cd})
  const screen=west[3]
  streetWindows(s,panes)
  screen.curtain(5.21,13.57,1,2.3,{trim:0x55545a,band:.124,fins:.11})
  screen.bar(0,36.42,4.8,5.07,steel,.7)
  for(let i=0;i<61;i++)screen.bar(i*.6,i*.6+.154,5.07,14.76,steel,.697,.08)
  for(const n of [0,2]){
    for(let i=0;i<24;i++)west[n].bar(i*.541,i*.541+.148,5.21,14.47,steel,.635,.085)
  }
  // Standing-seam roof, a central row of clerestories and the strip of
  // mechanical plant and collectors above the low return.
  post(-79.24,52.42,49.61,36.77,15.39,16.17,0x979991,0xd3cfca)
  for(let i=0;i<39;i++)post(-103.69+1.282*i,52.42,.069,36.78,16.14,16.26,0xacadaa)
  post(-79.22,52.42,49.1,.93,16.15,16.56,0x485860)
  for(let i=0;i<28;i++)post(-103.12+1.776*i,52.42,.098,.98,16.54,16.72,metal)
  for(const x of [-104.41,-54.21])post(x,49.64,.41,42.81,15.42,16.49,concrete)
  for(const z of [32.26,71.1])post(-78.97,z,50.67,.35,15.44,16.66,concrete)
  for(let i=0;i<7;i++){
    const x=-102.11+i*6.51
    post(x,78.41,4.72,5.64,12.88,14.33,concrete,0xb5b0a8)
    const f=edge(s,[x-2.36,81.24],[x+2.36,81.24])
    f.panel(.32,4.4,13.17,14.1,'screen',.07,0xd0ccbb)
    for(const d of signs)post(x+.97*d,78.24,1.62,2.08,14.32,14.5,metal,frame)
    if(i<6)post(x+2.79,76.69,4.34,.77,13.32,13.96,0x9c9791)
  }
  for(let j=0;j<11;j++){
    const x=-114.14+5.426*j
    post(x,103.65,4.81,25.79,12.8,13.41,0xb4afa9,0xc7c4bf)
    for(let i=0;i<13;i++){
      const z=92.24+i*1.84
      k.art.skin('solar',[s.q(x-1.37,z,13.423),s.q(x+1.38,z,13.97),s.q(x+1.38,z+1.77,13.97),s.q(x-1.37,z+1.77,13.423)],2.1,1.5,0xcacaca)
      if(i%2===1)post(x+1.96,z,.24,1.38,13.4,13.91,0x919593)
    }
    for(const d of signs)post(x+2.21*d,103.42,.148,25.29,13.39,13.82,metal)
  }
  k.flush('University Sports Hall · vertical screens and collectors')
}
function hallDoor(s){
  const {post,k}=s
  const face=edge(s,[-89.22,15.86],[-105.39,15.86])
  const gate=face.l
  for(const x of [.86,15.37]){
    face.bar(x-.824,x+.825,.034,14.73,stone,.923,.038)
    face.panel(x-.831,x+.831,.171,14.67,'quartz',.99,0xf3ebdc)
  }
  face.bar(1.59,14.58,12.93,14.73,stone,.915,.047,milk,true)
  face.panel(1.51,14.63,12.87,14.74,'quartz',.982,0xf3ebdc)
  face.sign(2.32,13.69,13.332,14.26,'UNIVERSITY SPORTS HALL','',{fg:'#302f30',font:'800'},1.016)
  face.sign(14.79,16.01,8.37,14.35,'大學體育館','',{fg:'#484447',vertical:true,serif:true},1.021)
  // The recess runs east, towards increasing v.
  gate.post(8.2,-6.31,16.25,13.13,14.47,14.72,0x939691,0xb5b7b5)
  gate.post(15.29,-6.48,1.53,13.29,4.95,13.45,0x827e78)
  for(let j=0;j<13;j++){
    const v=-.41-j*1.027
    gate.post(8.31,v,14.37,.213,12.05,12.93,stone,milk,0,true)
    for(const x of [1.37,14.512])gate.post(x,v,.268,.232,4.98,12.38,0xa49e93)
  }
  gate.post(15.34,-12.38,1.53,1.61,-.18,7.13,stone)
  gate.post(15.34,-.58,1.53,1.71,-.18,7.13,stone)
  for(let i=0;i<4;i++){
    const t=.365+.147*i
    gate.post(8.06,-7.329-i*.485,13.58,.49,-.23,t,concrete,milk)
    gate.patch(8.06,-7.329-i*.485,13.58,.49,'granite',t+.008)
  }
  gate.post(8.06,-11.03,13.42,4.53,-.42,.815,concrete)
  gate.patch(8.06,-11.036,13.6,4.541,'granite',.834)
  gate.patch(8.12,-3.02,13.61,8.55,'terrazzo',.261)
  for(const x of [1.14,14.99])clippedTree(gate,x,2.11,1.23,.204)
  for(const x of [2.88,13.41]){
    gate.post(x,-8.78,.683,.39,.83,2.48,0x433f38)
    face.sign(x-.29,x+.29,1.14,2.41,'開放時間','HOURS',{bg:'#f5efe0',fg:'#4d3670',vertical:true},-8.54)
  }
  k.flush('University Sports Hall · stone portal and deeply set doors')
}
function connector(s){
  // Narrow skylights filter light between the white cross-beams.
  for(let j=0;j<6;j++){
    const x=-104.92-4.57*j
    for(const z of [16.01,23.86])s.post(x,z,.431,.483,-.54,5.34,milk)
    s.post(x,19.96,.389,9.17,5.04,5.51,0xe3dfd8,milk,0,true)
  }
  for(const z of [15.57,17.6,19.91,22.21,24.22]){
    s.post(-116.31,z,23.42,.221,5.19,5.83,milk,white,0,true)
  }
  for(let i=0;i<20;i++){
    s.post(-105.46-i*1.154,19.92,.095,8.86,5.67,5.82,metal)
  }
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    const x=-107.23-j*4.57,v=16.71+i*2.114
    if((i+j)%2===0)s.patch(x,v,4.34,1.96,'zinc',5.886,0xa6bcbc)
  }
  s.k.flush('University Sports Hall · skylight walk')
}
const white=0xf0f1ed

function forecourt(k){
  k.art.area('Sports Hall · forecourt')
  const g=site(k)
  sportsStreet(g)
  // Continuous plaza between the hall, the triangular planter and the road.
  const apron=[[-129.51,-10.24],[-115.42,-10.11],[-105.41,-4.93],[-58.14,17.53],
    [-53.59,16.59],[-104.7,29.7],[-104.7,70.11],[-118.26,70.12],[-118.3,116.56],[-130.47,118.31]]
  g.fill(apron,'granite',.133)
  // Continue to the service lane across the falling grade behind the pool.
  g.patch(-109.206,119.048,5.293,3.856,'granite',.155)
  g.patch(-109.206,119.92,5.297,.117,'louver',.167)
  k.passage('Sports hall · rear lane',g.q(-109.206,117.959,.155),g.q(-109.206,121.242,.172))
  g.path([[-118.604,118.287],[-106.626,118.291]],1.941,'granite',.148)
  g.patch(-91.93,17.9,30.64,8.69,'granite',.157)
  g.patch(-100.7,9.5,27.56,11.41,'terrazzo',.182)
  g.patch(-117,35.28,24.73,69.61,'granite',.149)
  g.patch(-128.49,92.67,18.58,53.48,'granite',.157)
  g.patch(-111.77,27.29,6.07,1.29,0x555855,.188)
  for(let j=0;j<8;j++)g.patch(-114.13+j*.68,27.31,.083,1.01,0xb5b5a3,.203)
  g.planter(-71.43,14.54,31.87,1.94,.37)
  for(let i=0;i<6;i++){
    if(i<3)g.tree(-58.45-i*5.45,14.61,1.958,.19+.094*i)
    g.light(-54.42-i*5.63,13.93)
  }
  eventBoard(g)
  // Cycles and parking bays are built by the shared street kit.
  g.stripe([-39.16,14.54],[-39.93,127.52],6.21,'asphalt',.151)
  g.stripe([-44.45,19.64],[-45.03,121.02],5.31,'asphalt',.146)
  g.patch(-48.2,66.14,2.03,100.2,'paving',.114)
  for(let i=0;i<35;i++){
    const z=20.27+i*2.872
    g.patch(-44.32-.006*z,z,4.85,.09,milk,.212)
    if(i%2===1){
      g.tree(-49.8,z,2.65,.5+.154*Math.cos(i))
      g.planter(-49.8,z,1.82,2.34,.291)
    }
    if(i%4===1)g.light(-48.12,z,4.22)
  }
  for(let j=0;j<15;j++)g.tree(-29.97,23.94+j*6.62,3.93,.17+.11*(j%4))
  g.path([[-131.73,114],[-132.5,119.18],[-129.17,122.41],[-123,123.64],[-44.34,123.31],
    [-39.65,120.54],[-39.32,116.58]],5.12,'serviceLane',.172)
  crossing(g,-39.41,21.24,6.08,3.11,pi/2)
  k.flush('University Sports Hall · plaza, triangular bed and car park')
}
export function gym(k){
  k.art.area('University Sports Hall')
  const s=site(k,lowerGrid,55.1)
  const panes=[]
  envelope(s,panes)
  hallDoor(s)
  const floor=foyer(s,panes)
  multiCourt(floor,panes)
  fitness(floor)
  natatorium(floor,panes)
  training(floor,panes)
  entranceGlass(k,panes,'Sports Hall · clear gallery and double doors')
  connector(s)
  forecourt(k)
}
