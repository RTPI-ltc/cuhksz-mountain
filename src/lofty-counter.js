// VR 151. Position the cashier, drink station and dim sum counter
// independently. All three are visible from the same place in the aisle.
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {edge,frame,metal,milk} from './envelope.js'
import {column,beam} from './spatial.js'
import {pebble} from './residences.js'
import {handoff} from './handoff.js'
import {register} from './retail-counter.js'

const ivory=0xfff4e1,green=0x0f4738,honey=0xc99a5a,walnut=0x603c28
const brass=0xd2a569,glow=0xfff7c4,dark=0x231e1b,linen=0xf9efdc

function marble(f,x,z,w,d,h){
  const {post}=f
  post(x,z,w,d,.027,h,0xe8dec4)
  for(const [x1,z1,x2,z2] of [[x-w/2,z+d/2,x+w/2,z+d/2],[x+w/2,z+d/2,x+w/2,z-d/2],
    [x+w/2,z-d/2,x-w/2,z-d/2],[x-w/2,z-d/2,x-w/2,z+d/2]]){
    const face=edge(f,[x1,z1],[x2,z2])
    face.panel(0,face.w,.14,h,'teaMarble',.006,0xfff6e6)
    face.bar(.009,face.w-.009,.018,.14,walnut,.021)
  }
}

export function guestDesk(s){
  const {post,k}=s
  marble(s,3.133,-4.787,1.584,.609,1.091)
  marble(s,2.62,-5.35,.572,1.207,1.091)
  post(3.13,-4.778,1.682,.657,1.074,1.115,ivory)
  post(2.615,-5.433,.624,1.071,1.09,1.114,ivory)
  register(room(s,3.125,-4.783,0),.277,-.123,1.111)
  const ads=edge(s,[2.826,-4.582],[3.097,-4.582])
  ads.bar(0,.271,1.111,1.429,0x435784,.034)
  ads.sign(.016,.256,1.255,1.408,'驪 軒','',{fg:'#fff5df'},.044)
  ads.panel(.023,.244,1.144,1.23,honey,.048)
  post(3.974,-4.711,.138,.336,1.738,1.764,walnut)
  for(let i=0;i<4;i++){
    const x=3.905-.036*(i%2),z=-4.749+.084*(i>>1)
    pebble(s,x,z,1.823,.055,.06,.058,i%2?0xe1ac2c:0xdb4840,.3,0,6)
  }
  k.flush('The Coli Lofty · stone cashier desk')
}

// The lit characters are visible on the vertical sign next to the plant.
export function teaStation(a){
  const f=room(a,-2.723,5.181,pi),{post,k,q}=f
  post(.002,-.064,2.078,.223,.006,3.69,0xc19a60)
  post(.289,.122,.687,.135,.724,2.983,brass)
  post(.289,.198,.657,.053,.782,2.947,0x4d301f)
  const g=edge(f,[.011,.239],[.568,.239])
  for(let j=0;j<4;j++)
    g.sign(.079,.478,2.346-j*.453,2.738-j*.453,'歡樂今宵'[j],'',{fg:'#fffbdd',halo:'#efd49a',serif:true},.016)
  for(const i of signs){
    for(let j=0;j<19;j++)post(.289+i*.287,.24,.049,.047,.844+j*.11,.9+j*.11,glow)
    for(let j=0;j<5;j++)post(.082+.103*j,.24,.049,.047,1.857+i*1.016,1.913+i*1.016,glow)
    post(.177+i*.778,.438,.053,.656,.038,.803,honey)
  }
  for(let i=0;i<3;i++)post(.177,.441,1.556,.664,.037+.346*i,.075+.346*i,honey)
  post(-.296,.783,.916,.037,.079,.721,0xba8541,honey)
  for(let j=0;j<13;j++)post(-.716+j*.069,.817,.022,.038,.078,.717,honey)
  post(.176,.432,1.657,.738,.768,.812,honey,ivory)
  for(let i=0;i<4;i++)column(f,.437+i*.108,.504,.052,.81,.951,ivory,8)
  column(f,-.434,.472,.132,.812,1.01,0xa26936,9,.165)
  for(let i=0;i<13;i++){
    const t=i*2.36,r=.22+.136*Math.cos(t*3),h=1.229+.489*Math.cos(i*.614)
    const x=-.434+r*Math.cos(t),z=.536+r*Math.sin(t)
    beam(k,q(-.434,.472,.951),q(x,z,h),.017,.015,0x73712a)
    pebble(f,x,z,h,.092,.057,.178,i%2?0x466828:0x72813a,.527,t,6)
  }
  for(let j=0;j<5;j++)k.art.batten(q(.28,.283,1.03+j*.398),.559,f.angle+pi/2,.521,.509)
  f.diffuser(.287,.35,2.839,.618,.1,2.733,2.87,.621)
  const fridge=room(a,-3.089,3.386,-pi*.5)
  const face=edge(fridge,[0,0],[1,0])
  face.bar(-.289,.289,.03,1.856,0x392d25,.552,-.587)
  face.panel(-.245,.247,.194,1.769,0x211e1a,.014)
  face.panel(-.214,.213,1.23,1.536,0xe9dbc4,.022)
  for(let j=0;j<3;j++){
    face.bar(-.24,.237,.323+.259*j,.342+.259*j,brass,.044)
    for(let i=0;i<4;i++)face.bar(-.211+i*.108,-.13+i*.108,.344+j*.261,.526+j*.261,
      [0x80663a,0xa77729,0x474d2f,0xb46735][(i+j)%4],.087)
  }
  for(let j=0;j<4;j++)post(-.329,.957,.467,.681,.108+j*.294,.161+j*.294,dark)
  for(const sign of signs)post(-.329+.219*sign,.956,.044,.662,.043,1.131,0x322d2b)
  for(let j=0;j<3;j++)column(f,-.311,1.161,.138,.179+j*.294,.303+j*.294,linen,8,.176)
  k.flush('The Coli Lofty · drinks cabinet, tea trolley and lightbulbs')
}

export function teaCounter(a,C){
  const f=room(a,1.212,C,pi),{post,k}=f
  const wall=edge(f,[-2.823,-2.481],[2.851,-2.481])
  wall.bar(0,wall.w,.018,3.652,green,.138,-.107)
  wall.panel(.001,wall.w,.043,3.182,'loftyTiles',.04)
  post(-.046,-.512,4.423,.796,.028,.948,green)
  post(-.047,-.103,4.397,.037,.026,.129,walnut)
  for(let j=0;j<6;j++){
    const x=-1.888+.734*j
    post(x,-.092,.719,.022,.123,.893,0x1a4c38)
    post(x,-.078,.729,.038,.666,.689,brass)
  }
  marble(f,-1.798,-.451,.997,.801,.899)
  post(-.063,-.382,4.457,.842,.899,.954,linen,ivory)
  post(-.061,.007,4.471,.057,.848,.893,brass)
  post(0,-2.089,5.49,.677,.018,.934,metal,milk)
  // The rear equipment stays within the recess. A second register
  // behind the tiled wall would obstruct the passage to the private room.
  post(-1.687,-2.021,1.165,.536,.951,1.832,0x686867,frame)
  post(-1.689,-1.742,1.068,.062,1.286,1.494,0x302927)
  post(-1.684,-1.696,1.104,.061,1.54,1.787,metal)
  for(let i=0;i<4;i++){
    const x=-2.087+.262*i
    column(f,x,-1.662,.067,.942,1.115,ivory,9,.076)
    post(x,-1.729,.022,.088,1.211,1.368,metal)
    post(x,-1.626,.147,.015,1.603,1.729,0x443936)
    column(f,x,-1.937,.052,1.837,1.967,ivory,8,.069)
  }
  for(let i=0;i<11;i++){
    const x=-.924+i*.091
    column(f,x,-1.762,.041,.956,1.169+i%3*.063,[0x7d5231,0x40593d,0xbb8349][i%3],8)
    column(f,x,-1.762,.023,1.153+i%3*.063,1.249+i%3*.063,metal,8)
    column(f,x,-1.762,.044,1.009,1.143,ivory,8)
  }
  const menu=edge(f,[-2.31,-.107],[-1.506,-.107])
  for(let i=0;i<3;i++){
    const x=.017+i*.252
    menu.bar(x,x+.226,1.058,1.403,ivory,.046)
    menu.panel(x+.028,x+.188,1.217,1.37,[0x855620,0xdfc486,0xaa6632][i],.057)
    for(let j=0;j<3;j++)menu.panel(x+.015,x+.215,1.092+j*.041,1.108+j*.041,0x735531,.062)
  }
  handoff(f,10,-.467,-.128,.954)
  register(f,-1.285,-.377,.954)
  for(let i=0;i<4;i++){
    const x=-.062+.179*i
    column(f,x,-.392,.064,.954,1.104,linen,10,.079)
    column(f,x,-.392,.088,1.104,1.149,brass,10)
    column(f,x,-.392,.024,1.149,1.201,frame,6)
    post(x+.041,-.392,.117,.026,1.19,1.212,frame)
    const p=-2.228+i*.214
    post(p,-.239,.175,.144,.954,1.081,0xb88857)
    column(f,p,-.257,.072,1.081,1.224,i%2?ivory:0xe3bf87,9)
  }
  // Double steam oven and the two urns beside it.
  post(1.691,-1.857,1.33,.889,.364,2.008,metal)
  for(const i of signs){
    const x=1.694+.313*i
    for(const h of [.552,1.207]){
      post(x,-1.413,.599,.041,h,h+.523,frame)
      post(x,-1.386,.554,.019,h+.047,h+.486,0x554936)
      for(let j=0;j<3;j++)post(x,-1.366,.539,.01,h+.116+j*.114,h+.132+j*.114,brass)
      post(x,-1.338,.558,.062,h+.433,h+.474,metal)
    }
    post(x,-1.404,.21,.068,1.78,1.892,i>0?0xa91e14:dark)
    post(x,-1.742,.079,.104,.027,.383,frame)
    column(f,.211+i*.231,-1.987,.185,.935,1.51,metal,12)
    column(f,.211+i*.231,-1.987,.197,1.485,1.565,frame,10,.087)
    post(.211+i*.231,-1.693,.058,.224,1.108,1.163,frame)
  }
  for(let i=0;i<3;i++){
    const x=1.013+i*.434
    for(let j=0;j<1+i%2;j++){
      const h=.954+.117*j
      column(f,x,-.433,.183,h,h+.104,0xd1a364,12)
      column(f,x,-.433,.194,h+.092,h+.12,0xb6854d,12)
      column(f,x,-.433,.179,h+.108,h+.118,0xe6bb75,12)
      if(j===i%2)for(const d of signs)for(const l of signs)
        column(f,x+d*.071,-.433+l*.071,.057,h+.118,h+.183,ivory,7,.04)
    }
  }
  post(0,-1.337,5.69,2.592,2.647,3.59,ivory,ivory,0,true)
  post(0,-.107,5.657,.121,2.654,3.486,0xb7a58f)
  post(0,-.035,5.566,.034,2.712,3.428,0x756047)
  const t=edge(f,[-2.835,0],[2.835,0])
  t.sign(.19,5.479,2.88,3.316,'驪軒   Hong Kong Style Restaurant','',{fg:'#fffef7',halo:'#e5ccab',font:'800',serif:true},.022)
  for(const i of signs){
    for(let j=0;j<43;j++){
      const x=(j-21)*.126
      post(x,.005,.053,.041,3.061+.296*i,3.114+.296*i,glow)
    }
    for(let j=0;j<3;j++)post(i*2.701,.005,.046,.035,2.911+.157*j,2.961+.157*j,glow)
    post(2.797*i,-1.308,.115,2.615,.026,3.622,i>0?honey:green)
    for(let j=0;j<3;j++){
      const x=i*(.434+.931*j)
      post(x,-1.047,.222,.14,2.62,2.653,glow,milk,0,true)
      f.diffuser(x,-1.047,2.614,.211,.164,1.982,2.11,.926)
    }
  }
  for(const h of [2.795,3.387])k.art.batten(f.q(0,.082,h),5.31,f.angle+pi/2,.589,.79)
  f.diffuser(0,.063,3.473,5.542,.111,5.046,2.754,1.566)
  k.flush('The Coli Lofty · jade tiles and marquee')
}
