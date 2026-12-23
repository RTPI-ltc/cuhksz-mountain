// VR 277r. The two chair frames are quite different: thin crossing
// sleds in the aisle, thicker buttoned seat pads around the columns.
import {pi,signs,arc} from './site.js'
import {room} from './community-rooms.js'
import {edge,metal,milk,frame} from './envelope.js'
import {dinerSeat} from './hall-furniture.js'
import {beam,column} from './spatial.js'
import {turnstiles} from './duan-desk.js'
import {foodPoster} from './dining-art.js'

const iron=0x282729,oak=0xd6a96c,honey=0xefcb8b,milkTea=0xffeaca,chestnut=0x92432d

function seat(s,x,z,yaw,tone,cross=false,reach=.428){
  const f=room(s,x,z,yaw),{k,post,q}=f
  post(0,0,.416,.426,.398,.448,tone)
  post(0,.219,.403,.057,.593,.876,tone)
  for(const j of signs){
    const a=j*.193
    if(cross){
      beam(k,q(a,-.225,.018),q(a,.209,.756),.016,.017,iron)
      beam(k,q(a,.263,.018),q(a,-.201,.537),.016,.017,iron)
      beam(k,q(a,-.201,.537),q(a,.203,.633),.014,.016,iron)
      post(a,.014,.018,.5,.008,.027,iron)
    }else{
      for(const t of signs)beam(k,q(a*1.124,t*.221,.011),q(a*.743,t*.171,.412),.021,.022,iron)
      post(a*.788,.259,.022,.023,.213,.834,iron)
      post(a*.788,.203,.023,.125,.23,.252,iron)
      for(const h of [.651,.759])post(j*.092,.251,.021,.014,h,h+.022,0xc39167)
    }
  }
  if(!cross)post(0,.259,.318,.023,.806,.83,iron)
  dinerSeat(s,x,z,yaw,'fast',reach,.771,.448)
}

function table(s,x,z,j,round=false){
  const {post}=s
  const light=j%3!==1?milkTea:chestnut
  const W=round?1.244:1.384
  s.k.span?.(s,'dining',x,z,W,1.77,0)
  post(x,z,.095,.094,0,.744,iron)
  post(x,z,.526,.536,.013,.037,iron)
  if(round){
    s.base(arc(x,z,.596,.596,0,pi*2,18),.724,.771,oak,honey,true)
    for(let i=0;i<4;i++){
      const a=i*pi*.5+.06*Math.sin(i+x)
      seat(s,x-.849*Math.sin(a),z+.849*Math.cos(a),a,i%2?light:milkTea,true,.478)
    }
  }else{
    post(x,z,1.384,.776,.713,.771,oak,honey,0,true)
    for(const d of signs)for(const t of signs){
      seat(s,x+.329*t,z+.632*d,d>0?0:pi,(j+(d+t)/2)%3?milkTea:chestnut)
    }
  }
}

export function fastTables(s,panes){
  const {post}=s
  for(const [j,x] of [3.896,10.585,17.266].entries()){
    const v=4.068
    post(x,v,1.469,1.963,0,3.227,milk)
    post(x,v,1.506,2.012,.011,.899,0xcfcac1)
    post(x,v,1.528,2.043,0,.102,metal)
    for(const m of signs){
      const e=edge(s,[x-.749*m,v-.989*m],[x-.749*m,v+.985*m])
      e.panel(.02,1.945,.063,.888,'vitreous',.021,0xe4dfca)
      foodPoster(e,.04,1.931,.912,3.027,j===0?'morningCoffee':j===1?'college':'burger',.029)
      const end=edge(s,[x-.739*m,v+1.026*m],[x+.739*m,v+1.026*m])
      end.panel(.031,1.447,.073,.914,'vitreous',.016,0xe4dfca)
      foodPoster(end,.017,1.458,.936,3.064,j===2?'pizza':m===1?'college':'morningCoffee')
    }
    post(x,v,.134,4.224,3.008,3.237,milk,milk,0,true)
    table(s,x-1.799,4.499,j+1)
    for(let i=0;i<2;i++)table(s,x+1.691+1.582*i,3.977,i+j)
  }
  for(let i=0;i<6;i++)table(s,3.91+2.784*i,.017,i,true)
  for(let i=0;i<9;i++)table(s,1.278+2.73*i,8.504,i,false)
  access(s,panes)
}

// The entry readers and far lift are visible in panorama 277r.
// Only the confirmed public passenger lift operates in the simulator.
function access(s,panes){
  const {post,k,q}=s
  const a=21.452,b=-4.367
  turnstiles(s,a,b,pi/2,3)
  for(let j=0;j<3;j++){
    const z=b+1.418*j
    for(const t of signs){
      const u=z+.566*t,v=z+.016*t
      post(a,u,.143,.036,.216,.852,0x388b7d)
      const xyz=(v,h)=>q(a,v,h)
      panes.push([xyz(u,.172),xyz(v,.172),xyz(v,.826),xyz(u,.826)])
      post(a,(u+v)/2,.027,.545,.559,.621,0xb0c8b3)
      post(a-.534,z+t*.708,.045,.245,.813,.859,0x76faca)
    }
  }
  const back=edge(s,[26.339,-5.7],[26.339,7.998])
  back.panel(.027,13.613,.053,3.254,'quartz',.019,0xedebdf)
  back.panel(.037,13.58,.038,.929,'vitreous',.034,0xe3e3da)
  post(22.091,.289,.509,.514,.009,3.23,milk)
  post(22.092,.29,.522,.523,.001,.872,0xbebfb7)
  post(22.177,-2.671,.449,6.095,2.723,3.265,0xf6f1e6,milk,0,true)
  post(24.368,-2.682,3.947,6.029,2.843,3.251,0xe5b736,milk,0,true)
  post(24.532,.329,4.062,.371,.013,3.234,milk)
  post(24.53,.32,4.062,.397,.027,.894,0xb9bab2)
  // Recessed doors to the left of the access lanes.
  const wall=edge(s,[22.427,-5.564],[26.391,-5.564])
  wall.bar(0,3.948,.002,2.821,0xf2e7d6,.335,-.352)
  wall.bar(.619,2.613,.007,2.531,0x4d4235,.047,.001)
  wall.bar(.681,2.556,.026,2.441,metal,.053,.007)
  for(const x of [.769,1.62])wall.bar(x,x+.829,.035,2.318,0x8b8e88,.078,.019)
  wall.bar(1.401,1.812,2.344,2.466,frame,.054,.031)
  wall.sign(1.412,1.798,2.351,2.458,'LG','',{fg:'#ffe685'},.109)
  wall.bar(2.782,2.953,1.109,1.485,metal,.036,.013)
  post(25.292,-5.483,.073,.017,1.28,1.343,0xffd475)
  for(const x of [15.432,16.832]){
    post(x,-5.634,1.018,.09,.01,2.419,0x766957)
    post(x,-5.559,.894,.072,.032,2.343,0x514a40)
    post(x+.326,-5.483,.133,.049,.994,1.032,metal)
  }
  for(const x of [19.362,21.817,24.753,25.813]){
    s.diffuser(x,-2.418,x>22?2.827:x>21?2.69:3.013,.264,.245,3.58,2.429,.677)
  }
  const bands=edge(s,[23.165,1.071],[23.165,5.98])
  bands.bar(.011,4.849,.031,3.237,milk,.297,-.318)
  for(let j=0;j<3;j++){
    const x=.151+1.523*j
    foodPoster(bands,x,x+1.44,.812,2.758,['breakfast','pizza','burger'][j],.044)
  }
  post(20.217,-5.493,.128,.299,2.492,2.594,frame)
  post(20.228,-5.386,.09,.191,2.383,2.519,metal)
  k.passage('Diligentia LG · dining aisle to the turnstiles',
    q(6.841,-2.59),q(10.21,-2.606),q(17.85,-2.262),q(20.224,-2.864))
}
