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
  post(0,.219,.403,.057,cross?.608:.572,.876,tone)
  if(cross){
    for(const j of signs){
      beam(k,q(j*.201,.213,.842),q(j*.228,.122,.829),.017,.022,iron)
      beam(k,q(j*.228,.122,.829),q(j*.192,-.192,.552),.018,.016,iron)
      beam(k,q(j*.194,.247,.631),q(j*.201,.241,.856),.018,.018,iron)
    }
    post(0,.235,.399,.028,.845,.878,iron)
  }else{
    for(const j of signs)post(j*.179,.261,.022,.018,.592,.864,iron)
    post(0,.261,.356,.018,.849,.873,iron)
  }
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
  for(const [j,x] of [3.768,10.457,17.138].entries()){
    const v=4.012
    // The illustrated face and the breakfast board meet at the conduit
    // on the narrow white corner. They are visible from the same seat.
    post(x,v,1.471,1.626,0,3.773,milk)
    post(x,v,1.492,1.641,.011,.922,0xcfcac1)
    post(x,v,1.51,1.662,0,.111,metal)
    for(const m of signs){
      const e=edge(s,[x-.737*m,v-.813*m],[x-.737*m,v+.813*m])
      e.panel(.02,1.613,.108,.935,'vitreous',.021,0xe5e0cf)
      foodPoster(e,.303,1.611,.936,3.621,j===2?'burger':'college',.03)
      const end=edge(s,[x-.739*m,v+.817*m],[x+.739*m,v+.817*m])
      end.panel(.031,1.455,.107,.936,'vitreous',.016,0xf6eee4)
      foodPoster(end,.002,1.475,.936,3.661,j===2?'pizza':'morningCoffee',.027)
      e.bar(.289,.323,.296,3.676,0xe8e6d9,.057,.049)
      e.bar(.294,1.166,.284,.32,0xeeeadd,.054,.042)
      e.bar(1.142,1.235,.247,.362,0x9f9385,.109,.05)
      e.bar(.272,.354,2.742,2.821,0xcbc2b4,.028,.104)
    }
    post(x,v,.134,4.224,3.686,3.789,milk,milk,0,true)
    // The seats overlap the base of the breakfast poster, not the gallery face.
    for(let i=0;i<3;i++)table(room(s,x+.529+i*1.987,2.079,pi*.5),0,0,i+j+1)
  }
  for(let i=0;i<6;i++)table(s,4.249+2.785*i,-.619,i,true)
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
  post(22.091,.289,.509,.514,.009,3.823,milk)
  post(22.092,.29,.522,.523,.001,.872,0xbebfb7)
  post(22.177,-2.671,.449,6.095,2.723,3.265,0xf6f1e6,milk,0,true)
  post(24.368,-2.682,3.947,6.029,2.843,3.251,0xe5b736,milk,0,true)
  post(24.532,.329,4.062,.371,.013,3.889,milk)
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
