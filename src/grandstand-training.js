// Second storey. Room numbers, finishes and equipment follow tour stations
// 85–88 and the university's descriptions of the rooms. Sequence along
// the gallery is reconstructed. Dimensions below give about 527, 400,
// 330 and 360 square metres of usable space before columns and cabinets.
import {site,pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {beam,column} from './spatial.js'
import {chair} from './hall-furniture.js'
import {entry,lights,wall,analogClock,cream,ink,pot,ball} from './sports-fixtures.js'
import {lockers} from './grandstand-foyer.js'
import {mirror,bar} from './training.js'
import {treadmill} from './fitness.js'

const z=-8.06,Z=9.741,H=3.889
const pad=0x535961,wood=0xb67748
const rooms=[
  [-6.264,23.312,12.644,'201-1  体操室'],
  [23.312,45.778,4.263,'202  武术室'],
  [45.778,64.32,3.594,'204  形体室'],
  [73.042,93.264,5.194,'206  乒乓球室']
]

function braces(s,x,X,d,c=pad){
  const {k,q,post}=s,u=(x+X)/2
  post(u,d,.926,.711,.004,4.147,c)
  post(u,d,.953,.766,.006,.123,frame)
  for(const m of signs){
    const extent=Math.min(7.557,(X-x)*.442)
    beam(k,q(u+m*.504,d,.178),q(u+m*extent,d,4.169),.5,.667,c)
    beam(k,q(u+m*.687,d-.259,.368),q(u+m*extent,d-.259,4.263),.043,.041,frame)
  }
}
function ceiling(s,x,X,tt){
  const w=X-x,h=tt?3.514:H,N=Math.round(w/3.27)
  s.post(x+w/2,(z+Z)/2,w,Z-z,h,4.212,milk,milk,0,true)
  for(let i=0;i<N;i++)for(let j=0;j<4;j++){
    const u=x+w*(i+.5)/N,v=z+(Z-z)*(j+.5)/4
    const a=tt?.68:.263,b=tt?.728:1.887
    s.post(u,v,a+.048,b+.061,h-.041,h+.013,metal,milk,0,true)
    s.diffuser(u,v,h-.047,a,b,5.641,h-.127,1.355)
    s.patch(u+.851,v-.233,tt?.69:.263,tt?.69:1.418,'louver',h-.023,0x999ea1)
    if((i+j)%3===0)s.post(u-.649,v-.621,.146,.155,h-.093,h+.01,metal,milk,0,true)
  }
}
function bays(s,panes,room,i){
  const [x,X,d,name]=room
  const u=x+d
  entry(s,[x,z],[X,z],d,2.147,4.184,name,-1,cream,2.586)
  const f=edge(s,[x,z],[X,z]),back=edge(s,[X,z],[x,z])
  for(const b of [d-1.14,d+1.14])f.bar(b-.065,b+.065,.011,2.712,wood,.094,.107)
  f.bar(d-1.178,d+1.172,2.553,2.716,wood,.094,.114)
  f.bar(d-.34,d+.34,2.761,2.978,0x4c8e77,.076,.116)
  back.bar(0,X-x,.006,.12,frame,.041,.11)
  back.sign(X-u-1.824,X-u-1.25,1.468,1.908,name.split(' ')[0],'',{bg:'#544f55'},.173)
  const shade=i===3?0xe2e4e3:cream
  const left=edge(s,[x,Z],[x,z])
  wall(s,[x,z],[x,Z],.197,0,4.214,shade)
  if(i===2||i===3)wall(s,[X,z],[X,Z],.197,0,4.214,shade)
  lights(s,panes,[x,Z],[X,Z],Math.round((X-x)/1.59),.129,3.843,.076,metal,false)
  s.post((x+X)/2,Z,X-x,.245,.005,.138,frame)
  s.post((x+X)/2,Z,X-x,.252,3.821,4.28,metal)
  const front=edge(s,[x,Z],[X,Z])
  if(i===2||i===3){
    // Partly lowered roller blinds.
    const n=Math.round((X-x)/1.582)
    for(let j=0;j<n;j++){
      const a=j*(X-x)/n,b=(j+1)*(X-x)/n
      const h=i===2?(j%4?.483:1.67):j<6?2.727:.833
      front.panel(a+.04,b-.033,h,3.683,0xd2d4cf,-.124)
      front.bar(a+.042,b-.034,h,h+.061,metal,.046,-.148)
    }
  }
  if(i!==1)s.patch((x+X)/2,(z+Z)/2,X-x-.042,Z-z-.04,i===3?'granite':'oakDeck',.026,i===3?0xe1ddd4:0xffefd6)
  ceiling(s,x,X,i===3)
  s.k.passage('Combined Sports Hall · '+name,s.q(u,-10.016),s.q(u,-6.305),s.q(u,-4.422))
  return {f,left,right:edge(s,[X,z],[X,Z])}
}

function gymnastics(s,panes){
  const [x,X,d]=rooms[0],w=X-x
  const {f,left,right}=bays(s,panes,rooms[0],0)
  braces(s,x,X,Z-.497)
  mirror(right,.901,Z-z-.879,2.326)
  analogClock(right,9.588,2.939,.237)
  bar(left,2.368,8.284)
  bar(left,9.78,15.792)
  bar(f,d+2.037,w-1.421)
  s.post(x+.47,1.028,.873,.864,.025,4.035,pad)
  s.post((x+X)*.5,z+.384,.926,.588,.013,H,pad)
  beam(s.k,s.q(X-.369,z+.39,.228),s.q(X-6.868,z+.39,4.155),.583,.589,metal)
  s.k.flush('Combined Sports Hall · gymnastics and practice barres')
}
function martial(s,panes){
  const [x,X,d]=rooms[1],w=X-x
  const {left,right}=bays(s,panes,rooms[1],1)
  braces(s,x,X,Z-.521)
  braces(s,x,X,z+.536,0x83776b)
  for(let i=0;i<22;i++)for(let j=0;j<18;j++){
    const u=(i+.5)*w/22,v=(j+.5)*(Z-z)/18,t=(i+j)%2
    const red=i>=5&&i<17&&j>=4&&j<14&&!(i===5||i===16?j===4||j===13:false)
    s.patch(x+u,z+v,w/22-.007,(Z-z)/18-.006,red?(t?0xc12f36:0xcd353f):(t?0x25549e:0x295cac),.054)
  }
  mirror(right,3.083,Z-z-.514,2.615)
  bar(edge(s,[x,z],[X,z]),d+2.617,w-2.957)
  lockers(s,x+.81,-5.731,8,-pi/2)
  for(let i=0;i<4;i++)for(let j=0;j<7;j++){
    left.bar(i*.879+2.177,i*.879+3.034,.07+j*.257,.298+j*.257,(i+j)%3?0x2d4287:0xb93937,.536,.187)
  }
  for(let i=0;i<7;i++)for(let j=0;j<5;j++){
    left.bar(7.42+i*.49,7.883+i*.49,.083+j*.287,.327+j*.287,ink,.412,.182)
    ball(s,x+.692,Z-7.647-i*.49,.22+j*.289,.123,(i+j)%2?0xb93638:0x2d4c95)
  }
  for(const u of [X-1.98,X-3.22]){
    column(s,u,-5.887,.281,.162,1.84,0xa62832,12)
    column(s,u,-5.887,.366,.027,.398,ink,14,.31)
    column(s,u,-5.887,.29,1.84,1.89,ink,10,.016)
  }
  s.k.flush('Combined Sports Hall · wushu mats, pad racks and dummies')
}
function conditioning(s,panes){
  const [x,X,d]=rooms[2]
  const {f,left}=bays(s,panes,rooms[2],2)
  braces(s,x,X,Z-.51)
  braces(s,x,X,z+.561)
  s.patch((x+X)*.5,z+1.997,5.018,2.267,0x252548,.072)
  mirror(left,.956,Z-z-1.423,2.354)
  analogClock(left,11.353,2.85,.247)
  bar(edge(s,[x,Z-1.22],[X,Z-1.22]),2.187,X-x-2.236)
  lockers(s,X-.538,.082,8,pi/2)
  f.bar(X-x-3.936,X-x-2.327,.062,2.541,0xb2804d,.164,.113)
  s.k.flush('Combined Sports Hall · movement studio and mirror')
}

function tableTennis(s,x,z,num){
  const {post,patch}=s
  const blue=0x302e65
  for(const i of signs){
    post(x,z+i*.69,1.525,1.372,.689,.76,ink,blue,0,true)
    for(const j of signs){
      post(x+.616*j,z+i*.996,.053,.07,.068,.69,frame)
      post(x+.618*j,z+i*.584,.065,.095,.087,.69,ink)
      post(x+.616*j,z+i*.796,.076,.687,.118,.172,metal)
      post(x+.617*j,z+i*1.038,.092,.1,.015,.112,ink)
    }
    post(x,z+i*1.013,1.249,.061,.154,.223,ink)
    patch(x,z+1.356*i,1.515,.024,milk,.764)
    patch(x+.744*i,z,.023,2.697,milk,.764)
    post(x+.819*i,z,.036,.034,.641,.924,metal)
    post(x+.782*i,z,.203,.068,.684,.734,frame)
  }
  patch(x,z,.007,2.70,milk,.764)
  // Short taut net, navy edging, a small card on the aisle side.
  post(x,z,1.657,.013,.785,.902,0x49505d)
  post(x,z,1.668,.016,.902,.915,milk)
  const n=edge(s,[x+.443,z+1.394],[x+.736,z+1.394])
  n.bar(.017,.265,.769,.973,0x272451,.045)
  n.sign(.036,.252,.788,.959,String(num),'',{bg:'#29265b',fg:'#ffffff'},.057)
  if(num%3===1)ball(s,x-.435,z+.863,.789,.021,0xfdf9e7)
}

function ping(s,panes){
  const [x,X]=rooms[3]
  const {left,right}=bays(s,panes,rooms[3],3)
  analogClock(right,10.113,2.729,.254)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    tableTennis(s,x+2.757+i*4.824,z+3.567+5.21*j,i+1+4*j)
  }
  for(const u of [x+5.151,x+10.061,x+14.836]){
    s.post(u,.771,.899,.917,0,3.584,0x999284)
    s.post(u,.771,.944,.955,.025,.093,ink)
    s.post(u,.771,.929,.939,2.384,2.432,metal)
  }
  for(const v of [z+6.111,z+11.314])for(let i=0;i<8;i++){
    const u=x+1.404+i*2.311
    s.post(u,v,2.29,.031,.086,.744,0x2e4984)
    s.post(u,v,2.298,.042,.748,.782,milk)
    for(const j of signs)s.post(u+j*1.106,v,.059,.428,.027,.094,frame)
  }
  for(const sign of signs)for(let i=0;i<12;i++)chair(s,sign===1?X-.614:x+.592,z+1.763+i*.89,pi*sign/2,i%3?0x334763:0x416991)
  for(const e of [left,right]){
    e.bar(5.116,7.461,1.951,3.133,ink,.217,.106)
    e.bar(5.178,7.401,2.012,3.074,0x41474c,.046,.329)
    for(const u of [2.268,13.639])e.bar(u-.096,u+.096,2.836,3.198,frame,.215,.116)
  }
  s.k.flush('Combined Sports Hall · twelve numbered tables and nets')
}
function cardio(s,panes){
  const [x,X]=[96.841,113.463]
  const H=3.755
  entry(s,[x,z],[X,z],3.327,2.04,4.163,'健身区',-1)
  wall(s,[x,z],[x,Z],.218,0,4.18)
  ceiling(s,x,X,false)
  lights(s,panes,[x,Z],[X,Z],12,.083,3.883,.078,frame)
  s.patch((x+X)*.5,.773,X-x,Z-z,'louver',.044,0x403f41)
  const track=site(s.k,[...s.p(X,Z),s.angle+pi],s.y(X,Z)+.062)
  for(let j=0;j<11;j++)treadmill(track,1.203+1.397*j,1.592)
  for(let i=0;i<10;i++){
    const u=x+.769+(X-x)*i/10
    const a=edge(s,[u,z+6.32],[u+1.22,z+6.32])
    a.bar(.003,1.21,.056,2.933,milk,.238,.09)
    a.panel(.037,1.171,.877,2.66,'studioMirror',.339)
  }
  s.k.flush('Combined Sports Hall · track-facing treadmill bay')
}
function hall(s){
  const {k,post,patch,q}=s
  patch(59.62,-10.006,109.513,3.854,'granite',.014,0xd9d7d3)
  for(const [a,b] of [[-6.22,-5.327],[4.516,57.014],[66.86,113.53]]){
    patch((a+b)*.5,11.063,b-a,2.497,'granite',.021)
  }
  for(const a of [-5.33,57.01])patch(a+4.938,10.415,9.896,1.267,'granite',.021)
  patch(-6.297,-13.328,21.531,2.575,'granite',.024)
  patch(-8.406,-6.517,4.094,11.066,'granite',.022)
  for(let i=0;i<168;i++)post(5.941+i*.644,-9.946,.082,3.773,3.631,4.171,0xbf9162)
  for(let i=0;i<27;i++){
    const u=7.47+i*3.911
    s.diffuser(u,-9.974,3.624,.291,.313,4.933,3.541,1.1)
    s.diffuser(u,10.907,4.051,.636,.27,4.912,4.141,.89)
  }
  // The corridor in the guide has small groups of seats between windows.
  for(const u of [11.477,18.882,34.912,40.043,56.682,81.274,87.272,104.832]){
    const v=-11.153
    column(s,u,v,.074,.026,.733,frame,9)
    column(s,u,v,.316,.024,.05,metal,10)
    s.post(u,v,.868,.672,.727,.784,0xcdc4b7,milk)
    for(const j of signs)chair(s,u+j*.744,v,j*pi/2-.15*j,j<0?0x376473:0x606268)
  }
  for(const u of [7.996,39.397,67.378,85.089,108.226])pot(s,u,-11.321,.871)
  for(const u of [16.183,33.128,58.528,87.447])lockers(s,u,-8.573,8,pi)
  for(const x of [64.32,73.042]){
    post(x,-10.986,.645,1.645,.019,4.167,pad)
    post(x,9.057,.587,.868,.019,4.167,pad)
  }
  // Graph of the walk from the street stair to the upper landing,
  // the rear gallery and the stepped viewing bay.
  k.passage('Combined Sports Hall · circulation',q(-5.639,-10.552),q(-6.576,-10.552),q(-6.582,-13.17),
    q(4.928,-13.179),q(5.778,-9.592),q(111.626,-9.577))
  k.passage('Combined Sports Hall · third floor stair approach',q(-6.434,-10.542),q(-8.501,-10.536),q(-8.492,7.797),q(-12.066,7.811),q(-12.066,6.779))
  k.passage('Combined Sports Hall · track gallery',q(68.427,-9.583),q(68.427,10.457),q(55.517,10.452),q(42.083,11.151),q(30.336,11.143))
  k.flush('Combined Sports Hall · glazed walkway and lockers')
}
export function secondStorey(g,panes){
  const s=site(g.k,[...g.p(0,0),g.angle],g.y(0,0)+5.82)
  s.k.art.area('Combined Sports Hall · training floor',0.14)
  gymnastics(s,panes)
  martial(s,panes)
  conditioning(s,panes)
  ping(s,panes)
  cardio(s,panes)
  hall(s)
}
