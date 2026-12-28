// West court, B stair to the shared kitchen. The stair and the order of
// the two window bays are reconstructed. The college's B2 floor label is
// treated as Block B, 2F, consistent with the reference to Room B211.
import {pi} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {stair} from './teaching.js'
import {room,white} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {pierced,piercedPlan} from './slab.js'
import {datum,slab,liner,lightGrid,finishWall,glassWall,graphite} from './north-rooms.js'
import {kitchen} from './duan-kitchen.js'
import {glassPair} from './passage-doors.js'

const left=-10,right=-1.839,H=3.49,high=4.819,back=-5.744,front=5.748
const x=-5.253,u=-3.219,z=2.765,Z=-1.272,lead=-4.879
const lo=x-1.044,hi=u+1.048,far=-3.431
export const kitchenWell=[lo,hi,far,z]
const middle=(high-datum)/2

function firstStorey(s,panes){
  const {q,k,post}=s
  slab(s,left,right,back,front+.084,'polished')
  const entry=glassWall(s,panes,[left,front],[right,front],H,[[lead-left,2.281,'永平书院   B 栋',glassPair('Duan B lobby',91,{frame:graphite})]],{outdoor:true})
  entry.bar(.016,entry.w-.016,H-.17,H+.229,graphite,.322,-.127)
  const side=finishWall(s,[left,front],[left,back],H,white)
  side.l.panel([side.w,-.152],[0,-.152],-.019,H+.111,'basalt')
  finishWall(s,[right,back],[right,front],H,white)
  const north=finishWall(s,[left,back],[right,back],H,white)
  north.l.panel([north.w,-.143],[0,-.143],-.151,H+.155,'basalt')
  north.l.panel([north.w-.771,-.163],[.778,-.163],.562,2.872,'louver',0x797878)
  const W=right-left,d=front-back
  pierced(s,(right+left)/2,.002,W,d,H,H+.21,milk,milk,[kitchenWell])
  lightGrid(s,left,lo,back,front,H,1,4,'panel')
  lightGrid(s,lo,right,z,front,H,2,1,'panel')
  lightGrid(s,lo,right,back,far,H,2,1,'panel')
  side.bar(1.733,8.967,.177,1.132,0xdec484,.064,.016)
  side.sign(2.057,4.23,1.468,1.859,'2F   公共厨房  ↑','',{fg:'#f4f6eb',bg:'#395870'},.066)
  side.sign(4.517,5.223,1.405,1.981,'1F','',{fg:'#364567',bg:'#f8f3da'},.063)
  post(-4.878,4.959,2.53,1.534,.002,.014,0x6e665d)
  k.passage('Duan B · under the blue sign to 1F',q(lead,11.321,.041),q(lead,8.018,-.032),q(lead,front),q(lead,4.165),q(x,3.217))
}
function flight(s){
  const {k,q,post}=s
  stair(s,x,z,0,middle,z-Z,1.854,-pi/2)
  stair(s,u,Z,middle,middle,z-Z,1.852,pi/2)
  post((lo+hi)/2,(far+Z)/2,hi-lo,Z-far,middle-.302,middle,0xd7d1be,milk,0,true)
  const n=edge(s,[lo,far],[hi,far])
  n.bar(-.012,n.w+.017,middle-.146,high-datum+2.95,white,.151,-.111)
  n.bar(.01,n.w-.014,middle,middle+.618,0xd6b988,.097,-.023)
  n.sign(.377,1.68,middle+1.398,middle+1.844,'1F  ·  2F  →','',{fg:'#fff4ce',bg:'#395370'},.081)
  for(const x of [lo,hi])post(x,(far+z)/2,.127,z-far+.093,.001,high-datum+2.886,white)
  post((lo+hi)/2,far+.478,hi-lo,.139,middle+2.785,middle+2.889,metal)
  s.diffuser((lo+hi)/2,far+.478,middle+2.75,hi-lo-.128,.098,3.278,middle+2.647,.889)
  k.passage('Duan B · two flights from the courtyard',q(x,3.217),
    q(x,z-.023,middle/13),q(x,Z+.02,middle),q(x,-2.343,middle),
    q(u,-2.343,middle),q(u,Z+.023,middle+middle/13),q(u,z-.022,middle*2),q(u,4.023,middle*2))
}
function landing(s){
  const {k,q,post}=s
  const outline=[[-8.889,-4.432],[-8.889,5.802],[5.581,5.802],[5.581,.167],[-1.813,.167],[-1.813,-4.432]]
  const cut=[[lo,far],[hi,far],[hi,z],[lo,z]]
  piercedPlan(s,outline,[cut],0,'polished',.336,white)
  post((lo+hi)/2,(far+z)/2,hi-lo+.171,z-far+.076,2.819,2.947,white,white,0,true)
  liner(s,-8.831,5.614,z,5.812,2.819)
  liner(s,-1.908,5.604,.133,z+.004,2.819)
  for(const [a,b] of [[[-8.831,5.746],[-8.831,far]],[[-8.831,far],[lo,far]],
      [[5.54,5.746],[-8.831,5.746]],[[5.54,.129],[5.54,5.746]],[[hi,far],[-1.821,far]]]){
    finishWall(s,a,b,2.828,white)
  }
  liner(s,-8.83,lo,far,z,2.819)
  liner(s,hi,-1.762,far,z,2.819)
  const e=edge(s,[lo,z],[u-.968,z])
  e.bar(0,e.w,.001,.95,white,.153,-.092)
  e.bar(0,e.w,.95,1.065,metal,.175,-.104)
  const sign=edge(s,[5.517,5.738],[-8.817,5.738])
  sign.bar(.061,sign.w-.05,.169,.796,0xecd8b3,.11,-.087)
  sign.sign(7.683,9.611,1.451,1.954,'2F    B211  ←','',{bg:'#35475e',fg:'#fff8e0'},.079)
  for(let i=0;i<3;i++){
    const X=4.741-i*1.273
    post(X,5.679,.671,.12,1.093,2.021,metal)
    post(X,5.607,.573,.037,1.136,1.977,[0xecd88e,0x9aacbf,0x87a69d][i])
  }
  lightGrid(s,lo,hi,far,z,2.789,2,2,'panel')
  lightGrid(s,-8.809,5.537,z,5.712,2.819,5,1,'panel')
  lightGrid(s,-1.836,5.498,.166,z,2.819,3,1,'panel')
  lightGrid(s,-8.809,lo,far,z,2.819,1,2,'panel')
  k.passage('Duan B · landing to common kitchen',q(u,4.023),q(-.211,4.02),q(-.211,1.268))
}
export function duanB(D){
  const {s}=D,first=room(s,0,0,0,datum),second=room(s,0,0,0,high),{k}=s,glass=[]
  k.art.area('Duan · B stair',.725)
  firstStorey(first,glass)
  flight(first)
  landing(second)
  k.flush('Duan B · court stair and second floor')
  k.art.area('Duan · kitchen',.766)
  kitchen(second,D,glass)
  k.flush('Duan B · upper kitchen, dining sets and bar')
  entranceGlass(k,glass,'Duan B · glass doors, transom and kitchen windows')
  k.art.area('Northern residences')
}
