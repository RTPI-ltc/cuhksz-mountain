// The placement follows the D208 and D207 panoramas. No sound or song
// data is needed for the pianos, the folding stands or the electronic kit.
import {pi,signs} from './site.js'
import {room,piano} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {beam,column} from './spatial.js'
import {pot} from './sports-fixtures.js'
import {swivel} from './harmonia-club.js'
import {studyChair,bistro} from './harmonia-reading.js'
import {soft,wood,bolster} from './harmonia-rooms.js'
import {drumKit,amp} from './dili-band.js'
import {curtain} from './minerva-fit.js'
import {schoolDesk} from './dili-workshops.js'
import {art} from './harmonia-study.js'

const ebony=0x282630,key=0xfffaf2,linen=0x393542
export function woodLining(s,L,R,F,B,H,m,w){
  // Thin, closely spaced battens share one repeating surface. Jambs and
  // socket plates retain their depth and do not move with the door.
  for(const x of [L,R]){
    const t=x===L?1:-1
    const e=t>0?edge(s,[x,B],[x,F]):edge(s,[x,F],[x,B])
    e.panel(.057,e.w-.072,.021,H,'concertSlats',.033)
    e.bar(.064,e.w-.092,.012,.057,0x946e43,.031,.019)
    for(const z of [-.242,1.502]){
      s.post(x+t*.054,z,.027,.137,.365,.451,soft)
      for(const j of signs)s.post(x+t*.069,z+j*.031,.006,.016,.397,.43,0x858480)
    }
  }
  const a=m+w/2,b=m-w/2
  s.panel([R-.021,B-.093],[a+.047,B-.093],.015,H,'concertSlats')
  s.panel([b-.052,B-.093],[L+.036,B-.093],.015,H,'concertSlats')
  s.panel([a+.064,B-.096],[b-.064,B-.096],2.328,H,'concertSlats')
  const u=(m<0?1:-1)*.722+m
  s.post(u,B-.104,.107,.052,1.653,1.771,0x275e47)
  s.post(u,B-.109,.147,.039,1.307,1.381,soft)
  for(const j of signs)curtain(s,j>0?R-.298:L+.296,F+.239,.537,H-.045,linen,.033)
  s.post((L+R)/2,F+.086,R-L-.164,.127,1.031,1.096,0x494747)
}

function stool(s,x,z){
  const f=room(s,x,z,.124)
  bolster(f,0,0,.414,.411,.777,.081,soft)
  for(const a of signs)for(const b of signs){
    beam(f.k,f.q(.181*a,.181*b,.018),f.q(.136*a,.136*b,.761),.029,.034,wood)
    beam(f.k,f.q(.162*a,.162*b,.317),f.q(-.162*b,.162*a,.317),.021,.021,metal)
  }
}

export function pianoCover(s){
  const {k,q}=s,velvet=0x641028
  const p=(j,x,z,h,amp=.025)=>q(x+.054*Math.sin(1.73*j),z+amp*Math.sin(j*1.861),h+.008*Math.cos(j*2.463))
  const path=[[-.329,1.268],[.182,1.273],[.239,1.024],[.309,.907],[.458,.796],[.459,.51],[.489,.336],[.53,.075]]
  for(let j=0;j<37;j++){
    const point=(m,i)=>p(m,-.814+m*.044,...path[i],.015+i*.005)
    for(let i=0;i<path.length-1;i++)
      k.quad(point(j,i),point(j+1,i),point(j+1,i+1),point(j,i+1),j%3===0?0x7c1532:velvet)
  }
  for(const t of signs){
    for(let j=0;j<path.length-1;j++){
      const side=(i,u)=>q(t*(.801+u*.073),path[i][0],u?.079:path[i][1])
      k.quad(side(j,0),side(j+1,0),side(j+1,1),side(j,1),j%2?0x751329:velvet)
    }
  }
}

function musicStand(g){
  const {q,k}=g
  column(g,0,0,.014,.122,1.107,metal,8)
  for(let j=0;j<3;j++){
    const a=j*pi*2/3
    beam(k,q(0,0,.213),q(.256*Math.cos(a),.256*Math.sin(a),.018),.019,.021,ebony)
  }
  for(let i=0;i<=6;i++)
    beam(k,q(-.271+.091*i,.056,1.091),q(-.271+.091*i,-.034,1.394),.015,.009,ebony)
  for(const [z,y] of [[.057,1.099],[.013,1.246],[-.034,1.387]])g.post(0,z,.559,.025,y,y+.021,ebony)
  g.post(0,.094,.582,.113,1.081,1.102,ebony)
}

export function musicRoom(s,n,L,R,F,B){
  const covered=n===208,t=covered?1:-1
  const u=covered?R-.399:L+.413
  const instrument=room(s,u,-1.174,t*pi/2)
  piano(instrument,0,0,0,ebony)
  if(covered){
    s.k.flush('Harmonia D208 · upright and bench')
    pianoCover(instrument)
    const old=s.k.flush('Harmonia D208 · closed piano hood')
    old.removeFromParent()
    // In the gallery photograph only the top is draped. Leave the
    // keyboard free and tuck the fall at each side of the bench.
    instrument.post(0,-.089,1.592,.468,1.247,1.282,0x66152d)
    instrument.post(0,.163,1.583,.021,1.141,1.273,0x751830)
    for(const j of signs){
      curtain(instrument,j*.668,.264,.277,1.252,0x66112a,.229)
      const end=room(instrument,j*.788,-.038,pi/2)
      curtain(end,0,0,.596,1.252,0x701629,.172)
    }
    musicStand(room(s,1.519,.326,1.127))
    s.k.flush('Harmonia D208 · college album').periodGeometry=old.geometry
  }else musicStand(room(s,L+.371,.936,-pi*.489))
  bistro(s,covered?-.619:1.317,-2.653,.342,1.117,soft)
  stool(s,covered?-.78:1.606,-1.819)
  stool(s,covered?-.003:.688,-2.766)
  swivel(s,covered?1.158:-.35,-2.857,t*2.596,0x99482c)
  const x=covered?.668:-.118
  column(s,x,B-.345,.112,.013,.274,0x504e54,12,.144)
  column(s,x,B-.345,.147,.275,.301,ebony)
}

function stripeRug(s){
  const {q,k}=s
  s.post(0,-.106,1.891,1.641,.026,.048,0x273255)
  for(const t of signs){
    for(const [i,c] of [[.201,0xf4e7db],[.056,0xa82930]]){
      const y=i>.1?.049:.053
      k.quad(q(-.938,-.861*t-.071,y),q(-.938,(-.861+i)*t-.071,y),
        q(.938,.746*t-.071,y),q(.938,(.746-i)*t-.071,y),c)
    }
  }
  for(const [d,y,c] of [[.413,.058,soft],[.257,.068,0xaf3032]]){
    s.post(0,-.107,d,1.631,y-.006,y,c)
    s.post(0,-.107,1.887,d,y-.004,y+.003,c)
  }
}

export function keyboard(s,fixed){
  const {post,k,q}=s
  if(fixed){
    post(0,-.096,1.511,.217,.034,.729,ebony)
    for(const t of signs)post(.696*t,.046,.071,.573,.016,.705,0x202128)
    post(0,.527,.694,.313,.412,.475,ebony)
    for(const t of signs)for(const j of signs)post(.313*t,.526+j*.108,.046,.044,.019,.441,ebony)
    post(0,-.028,.684,.064,.768,1.043,ebony)
  }else{
    for(const i of signs){
      for(const j of signs)beam(k,q(.414*i,.14*j,.03),q(-.427*i,.136*j,.712),.035,.027,ebony)
      post(.417*i,0,.034,.582,.012,.046,ebony)
    }
  }
  post(0,.043,1.551,.459,.665,.738,ebony)
  post(0,-.091,1.598,.196,.709,.869,ebony)
  for(let i=0;i<52;i++){
    const x=(i-25.5)*.027
    post(x,.142,.026,.239,.735,.773,key)
    if(i<51&&![1,4].includes(i%7))post(x+.0135,.102,.015,.142,.772,.799,0x1f2024)
  }
  for(let i=1;i<=16;i++){
    const p=j=>q(.71-.857*j/16,-.132+.137*Math.sin(.172*j),.767*(1-j/16)**4+.042)
    beam(k,p(i-1),p(i),.014,.014,ebony)
  }
}

function caseStand(s,x,z,a){
  const g=room(s,x,z,a)
  for(const [y,w,h] of [[.263,.438,.471],[.524,.347,.261],[.892,.179,.647]])
    bolster(g,0,0,w,.191,y,h,0x252227,.018)
  g.post(.151,0,.055,.026,.481,.635,0x473930)
}

export function rehearsal(s){
  const {post}=s
  const g=room(s,-2.448,-.216,-pi/2)
  // The rack is on the left of the external keyboard in the panorama.
  drumKit(g,stripeRug)
  keyboard(room(s,-1.315,-2.718),false)
  keyboard(room(s,.145,2.798,pi),true)
  const h=room(s,2.716,0,pi/2)
  amp(h,-1.214,0,true)
  amp(h,-.199,0,true)
  amp(room(s,-.989,2.574,pi),0,0,false)
  for(const x of [-1.916,.465])h.post(x,0,.386,.366,.021,1.309,ebony)
  caseStand(s,2.692,.835,pi/2)
  caseStand(s,-2.827,1.056,-pi/2)
  caseStand(s,2.843,1.172,1.194)
  post(-2.924,-2.062,.312,.718,.01,.995,ebony)
  post(-2.834,-1.732,.112,.367,.012,.268,0x484847)
  post(-2.577,-2.457,.444,.541,.018,.742,ebony)
  post(-1.957,-1.717,.315,.394,.018,.377,0x222329)
  post(-1.793,-1.717,.037,.321,.081,.312,0x3e3a42)
  s.k.flush('Harmonia D207 · electronic set and two keyboards')
  // The rehearsal photograph has the curtains drawn and a tall stool
  // beside the keyboard. Keep the transom and the actual lawn behind it.
  stool(s,.377,-1.563)
  curtain(s,-.823,-3.134,3.989,2.839,linen,.029)
  curtain(s,2.131,-3.127,1.866,2.839,linen,.027)
  const box=room(s,-.656,1.757,-1.231)
  box.post(0,0,.481,.266,.028,.478,0x24242a)
  box.post(0,.139,.431,.019,.079,.388,0x3b383c)
  box.post(0,0,.163,.042,.477,.526,0x252526)
  for(let j=0;j<7;j++)box.post(-.133+j*.044,.142,.017,.018,.425,.448,metal)
  const album=s.k.flush('Harmonia D207 · rehearsal photograph')
  album.removeFromParent()
  post(-1.885,-1.752,.038,.086,.388,.41,metal)
  post(-2.063,-1.752,.039,.086,.388,.41,metal)
  post(-1.97,-1.752,.224,.086,.408,.438,ebony)
  s.k.flush('Harmonia D207 · case handles').periodGeometry=album.geometry
}

export function smallLibrary(s,n,L,R,F,B){
  for(const i of signs)for(const j of signs){
    const x=1.693*i,z=1.784*j-.124
    schoolDesk(s,x,z,2.264,1.125,soft)
    for(const a of signs)for(const b of signs)
      studyChair(s,x+a*.582,z+b*.814,b===1?0:pi,a===i?0x91b74a:0xdf803c)
    pot(room(s,x,z,0,.765),0,0,.182)
  }
  const e=edge(s,[R-.019,F+.223],[R-.019,B-.216])
  for(let j=0;j<4;j++)art(e,1.101+j*1.394,1.916,.843,.567,.068)
  for(const t of signs){
    const g=room(s,1.687*t,-.483,0,2.531)
    g.post(0,0,1.081,.244,.012,.076,0x646c53)
    for(let i=-2;i<=2;i++)pot(g,i*.208,0,.223)
    for(const j of signs)g.post(.491*j,0,.012,.014,.052,.566,metal)
  }
}
