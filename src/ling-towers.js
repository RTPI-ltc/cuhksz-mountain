// The court walls are parallel. Only the suspended east wing and its
// bridge turn to follow the arrival path, as seen in 181d and 184u.
import {rectCorners,pi,signs} from './site.js'
import {volume,shell,edge,parapet,roofPlant,milk,metal,frame} from './envelope.js'
import {arrayRoof} from './residential.js'
import {room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'

const white=0xf5f5f3,trim=0xe8ebed,cap=0xb9bec5,navy=0x263e63,sand=0xc29f7f
const reflection=[0xeaffff,0xd3d8e3,0xdbdfe6,0xa6b5c8,0xc5d2e0,0xc3cdd4,0xcbdde4]

function residence(e,bay,i,j,x,y,bare=0,ac=true){
  const col=reflection[(i*3+j*11+i*j)%7],w=bare===1?1.37:2.356
  if(bare===2){
    e.pane(x-1.172,x+1.172,y+.211,y+2.012,col,.103,3)
    e.bar(x-1.257,x+1.25,y+.105,y+.215,white,.302,.072)
    return
  }
  bay(e,x,y,w,2.153,trim,.543,col)
  for(let m=1;m<8;m++){
    const a=x+w*(m/8-.5)
    e.panel(a-.017,a+.016,y+.066,y+.756,metal,.423)
  }
  e.panel(x-w*.497,x+w*.497,y+.714,y+.792,frame,.437)
  if(ac){
    const u=x+(bare?0:.31)
    e.bar(u-.821,u+.823,y+2.501,y+3.421,white,.331,.031)
    e.panel(u-.697,u+.681,y+2.611,y+3.315,'louver',.387,0xb5b6bb)
    if((i*7+3*j)%11<2)e.panel(u-.915,u-.608,y+2.572,y+3.384,navy,.434)
  }
  if((i*5+3*j)%9===2&&!bare){
    const {k,q}=e.l
    k.quad(q(x+.414,.145,y+.777),q(x+1.019,.581,y+.777),q(x+1.019,.581,y+2.111),q(x+.414,.145,y+2.111),0x95a3b2)
  }
}

function northResidence(s,bay,windows){
  const a=-32.381,b=30.424,front=.167,back=-14.944,H=28.292
  const plan=[[a,back],[a,front],[b,front],[b+3.668,back]]
  const u=shell(s,plan,5.141,H,white,'roof',0xffffff,true)
  for(let i=0;i<11;i++){
    for(let j=0;j<6;j++)residence(u[1],bay,i,j,2.472+i*4.041,7.883+j*3.923,0,i<8&&j<5)
  }
  u[1].panel(.01,45.69,28.142,30.672,'screen',.047,0xf8f8fa)
  u[1].panel(.01,u[1].w-.01,5.231,5.727,0xe9eceb,.101)
  windows(u[3],5.388,29.841,7,'outer')
  // A continuous east skin is shared with the link block.
  parapet(s,plan,H,white,.217,.319)
  s.post(-9.372,-.017,45.968,.366,H-.01,30.818,0xc5c7cb)
  arrayRoof(s,-1.62,-10.812,54.91,6.819,H+.06)
  arrayRoof(s,-13.042,-4.404,21.852,5.888,H+.082)
  for(const x of [3.13,8.11,13.09,18.07,23.05])roofPlant(s,x,-4.099,4.3,3.666,H+.09)
  for(let i=0;i<26;i++)s.post(-29.657+i*2.378,back+.06,.091,.154,H,H+1.394,metal)
  u[3].panel(3.124,63.611,H+.139,H+1.28,'screen',.083,0xfefefe)
  // The street return stops at the podium. The bottom face of the
  // white dormitory is left exposed above the red-brick setback.
  const street=shell(s,[[a,back+.198],[a,-1.542],[25.75,-1.542],[28.995,back+.198]],
    -.568,5.146,'redBrick')
  // Keep three sides of the buried plinth. Its other face would run
  // through the B1 machines and the passage to the courtyard.
  for(const i of [0,2,3]){
    const e=street[i]
    e.bar(0,e.w,-7.826,-.56,0x938d88,.182,-.182)
    e.panel(0,e.w,-7.826,-.56,'redBrick',.019)
  }
  street[1].bar(33.548,street[1].w,-7.826,-.56,0x938d88,.182,-.182)
  const base=street[3]
  base.panel(.174,base.w-.186,.022,3.758,'redBrick',.084)
  base.pane(1.038,11.665,.41,3.63,0xadbbca,.138,8)
  base.door(14.046,4.313,3.152,.126,4,.211)
  for(let i=0;i<8;i++){
    const x=19.59+5.111*i
    base.pane(x-1.878,x+1.813,.544,3.249,0x9cafb8,.128,3)
    base.bar(x-2.351,x-1.978,.117,4.987,white,.591,.102)
  }
  const e=street[1]
  e.panel(.138,18.744,-.561,4.77,'redBrick',.047)
  e.door(14.142,4.927,3.079,.368,4,.15)
  e.pane(4.632,10.357,1.541,3.657,0xb8cbce,.083,4)
  e.sign(10.469,11.611,2.43,3.833,'C','',{fg:'#f7f4e8'},.147)
  e.pane(20.011,38.145,.738,4.791,0xbdcbd3,.071,12)
  for(const x of [-29.974,-22.473,-15.338,-8.396,-1.244,5.829,12.937]){
    s.post(x,-.928,.803,1.214,x<1.4?-.551:-1.871,5.158,white)
  }
  s.k.flush('Ling · C wing, brick rebate and photovoltaic screens')
}

function southResidence(s,bay,windows){
  const a=-23.194,b=14.827,front=24.32,back=40.544,H=48.61
  const plan=[[a,front],[a,back],[b,back],[b,front]]
  const south=shell(s,plan,9.527,H,white,'roof',0xffffff,true)
  const lower=volume(s,.492,32.512,34.184,16.279,4.912,9.54,white,'roof',0xffffff,true)
  for(let i=0;i<8;i++)for(let j=0;j<10;j++){
    const x=-21.19+i*3.854
    if(j===0&&x<-16.616)continue
    residence(j===0?lower[3]:south[3],bay,i,j,(j===0?17.584:b)-x,
      7.575+j*3.891,(i===4?1:0),i<=3)
  }
  south[3].panel(.02,36.471,46.176,48.545,'porcelain',.023)
  windows(south[1],9.636,47.746,10,'outer')
  windows(south[2],9.718,46.92,10,'flat')
  windows(south[0],9.652,46.96,10,'flat')
  for(let i=0;i<4;i++)south[0].panel(.154+i*3.67,1.79+i*3.67,9.625,14.044,navy,.123)
  parapet(s,plan,H,white,.338,.812)
  s.post(-4.624,30.958,31.021,12.675,H-.009,H+3.546,white,metal)
  for(let i=0;i<23;i++)s.post(-20.021+i*1.39,30.957,.135,12.572,H+3.539,H+4.076,milk)
  for(let i=0;i<5;i++)s.post(-4.624,24.816+3.097*i,31.109,.168,H+3.552,H+4.085,cap)
  arrayRoof(s,-4.73,38.932,32.151,2.463,H+.071)
  const base=volume(s,1.76,31.582,36.097,12.972,-8.616,4.936,'redBrick','roof')
  const e=base[3]
  for(let j=0;j<3;j++){
    e.pane(13.729+4.914*j,17.732+4.914*j,.963,3.891,0xc2c7c3,.14,4)
  }
  e.door(27.684,2.821,3.1,.487,2,.17)
  for(let j=0;j<2;j++)e.pane(30.364+j*1.942,31.779+j*1.942,2.676,3.638,0x8096ad,.123,2)
  e.panel(3.398,11.119,3.603,4.889,0x3775a5,.088)
  const side=volume(s,18.212,32.618,6.876,14.05,-7.174,34.677,'porcelain','roof')
  windows(side[2],6.619,33.892,7,'flat')
  side[2].panel(.217,13.848,.187,6.112,'redBrick',.071)
  side[2].pane(2.814,10.731,.663,5.304,0xb5c9d8,.091,6)
  s.k.flush('Ling · tall south wing and blue end reveal')
}

function bridge(S,bay,windows){
  const s=room(S,13.646,.169,.239),w=16.351,d=24.932,y=13.511,H=28.298
  const plan=rectCorners(w/2,d/2,w,d)
  const a=shell(s,plan,y,H,white,'roof',0xffffff,true)
  for(let i=0;i<6;i++){
    for(let j=0;j<4;j++)residence(a[0],bay,i,j,2.117+i*4.119,15.267+j*3.562,i===0?2:0,j<3&&i>1&&i<5)
  }
  s.post(.106,12.334,.291,24.765,H-.01,30.808,white)
  a[0].pane(1.18,6.04,21.267,22.872,0x819bb3,.205,5)
  for(let j=0;j<3;j++)a[0].pane(22.138,24.166,15.862+3.729*j,17.944+3.729*j,0xced8dc,.178,3)
  parapet(s,plan,H,white,.289,.309)
  arrayRoof(s,11.714,12.374,20.943,6.757,H+.081,pi/2)
  for(const z of [3.462,8.71,13.958,19.206])roofPlant(s,4.132,z,4.33,4.51,H+.073)
  // The ochre pier and the much narrower blue pedestrian bridge are
  // independent of the white residence which spans the whole opening.
  const k=s.k,panes=[]
  s.post(6.665,12.173,4.522,26.615,7.417,8.169,0xbdbdbc,0x939698,0,true)
  for(const x of [4.497,8.838]){
    s.post(x,12.172,.225,26.574,8.042,9.418,navy)
    s.post(x,12.172,.255,26.574,9.394,9.511,metal)
    for(let i=0;i<14;i++){
      s.post(x,-.998+2.024*i,.043,.066,9.362,10.478,cap)
    }
    panes.push([s.q(x,-1.061,9.373),s.q(x,25.38,9.373),s.q(x,25.38,10.497),s.q(x,-1.061,10.497)])
  }
  s.post(1.452,8.414,2.348,1.772,.093,13.526,sand)
  const wall=edge(s,[.276,7.528],[.276,9.309])
  for(let i=0;i<11;i++)wall.panel(.033+i*.16,.061+i*.16,.176,13.413,0x856654,.032)
  for(let i=0;i<9;i++)wall.panel(0,1.772,1.423*i+1.421,1.423*i+1.444,0xa18265,.034)
  // A second, much longer pier steps into the mirror pool.
  entranceGlass(k,panes,'Ling · blue bridge and bronze pier')
}
export function lingTowers(s,bay,windows){
  northResidence(s,bay,windows)
  southResidence(s,bay,windows)
  bridge(s,bay,windows)
}
