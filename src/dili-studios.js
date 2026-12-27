// Music, dance and college reception rooms. VR 242, 243, 245 and 252.
// Positions are relative to each room's own entrance and window wall.
import {pi,signs,arc} from './site.js'
import {frame,metal,milk,edge} from './envelope.js'
import {beam,column} from './spatial.js'
import {piano,room,white,black} from './community-rooms.js'
import {analogClock,ball,pot} from './sports-fixtures.js'
import {aircon} from './food-hall.js'
import {mirror} from './training.js'
import {lounge} from './library-fixtures.js'

const iron=0x303339,purple=0x542d83,wine=0x741724
export function musicStudio({s,k,w,d,left,right,doors}){
  const {post,q}=s
  const inner=edge(s,[w,-.032],[0,-.032])
  for(const e of [left,right]){
    e.panel(.01,d-.011,.164,3.011,'maple',.073,0xffeab1)
    // Vertical battens on the acoustic linings. The gap between the
    // battens is intentionally narrow, even at the corners.
    for(let x=.105;x<d-.059;x+=.065)e.panel(x,x+.04,.162,2.993,0xd9af6c,.076)
  }
  const a=w-doors[0]-.692,b=w-doors[0]+.692
  for(const [l,r] of [[.055,a],[b,w-.056],[a,b]]){
    const h=l===a?2.356:.027
    inner.bar(l,r,h,2.966,0xe1b86f,.044,.069)
    for(let u=l;u<r-.024;u+=.041)inner.panel(u,u+.009,h,2.966,0xce9e56,.116)
  }
  inner.bar(a+.07,b-.07,2.377,2.495,iron,.025,.119)
  for(let j=0;j<8;j++)inner.panel(a+.156+j*.127,a+.214+j*.127,2.403,2.46,j%2?0x6f9d63:white,.151)
  const rear=edge(s,[.043,-d+.075],[w-.043,-d+.075])
  for(const [y,Y] of [[.051,.863],[2.016,2.347]]){
    for(let x=.025;x<w-.116;x+=.059)rear.panel(x,x+.033,y,Y,0xd8af67,.017)
  }
  for(const [x,z] of [[.196,-.263],[.194,-4.128],[w-.207,-d+.613]])post(x,z,.281,.274,.014,2.975,0xdab26f)
  post(w*.5,-d*.5,w-.113,d-.122,2.716,2.988,white,white,0,true)
  aircon(s,w*.529,-1.884,2.692)
  for(const i of signs)for(const t of signs){
    const x=1.719+i*.819,z=-2.919+t*1.834
    column(s,x,z,.108,2.679,2.721,metal,12)
    s.diffuser(x,z,2.675,.144,.144,4.037,2.506,.911)
  }
  for(let j=0;j<3;j++)s.diffuser(1.394+.102*j,-3.744,2.71,.048,.051,3.557,2.637,.466)
  inner.bar(.279,.911,.012,2.738,0xe3b964,.141,.103)
  column(s,2.791,-.911,.251,.026,.433,0x735369,12)
  pot(s,.284,-1.382,.337)
  const wallClock=edge(s,[w-.086,-d],[w-.086,0])
  analogClock(wallClock,3.176,2.492,.174)
  right.sign(2.926,3.433,1.918,2.042,'使用后请盖好琴罩','',{bg:'#f0ebdb',fg:'#765439'},.095)
  left.panel(2.993,3.576,1.341,1.817,0xaf482e,.099)
  piano(room(s,w-.421,-3.628,pi/2,.023),0,0,0,0x15171d)
  post(w-.411,-3.632,.632,1.628,1.275,1.321,wine)
  const cover=room(s,w-.472,-1.871,pi/2,.027)
  cover.post(0,0,1.58,.751,.043,1.258,wine)
  cover.post(0,.105,1.624,.718,.05,.716,0x6a1325)
  cover.post(0,.039,1.633,.809,1.241,1.313,0x87253c)
  for(let j=0;j<18;j++){
    const x=(j-8.5)*.09,y=1.051+.198*(x/.797)**2
    beam(k,cover.q(x-.052,.401,y-.022*x),cover.q(x+.052,.401,y+.022*x),.032,.034,0xb14d4d)
    cover.post(x,.472,.089,.017,.087,.681,j%2?wine:0x741126)
  }
  cover.post(0,.826,.813,.394,.021,.47,wine)
  // Perforated music stand on a tripod and two upholstered stools.
  const g=room(s,.791,-5.032,-.482)
  column(g,0,0,.016,.041,1.236,frame,8)
  for(let j=0;j<3;j++)beam(k,g.q(0,0,.203),g.q(.217*Math.cos(j*2.094),.217*Math.sin(j*2.094),.022),.021,.023,black)
  g.post(0,0,.502,.038,1.084,1.366,black)
  g.post(0,.044,.536,.101,1.055,1.089,frame)
  for(let j=0;j<3;j++)for(let l=0;l<6;l++){
    const x=-.193+.076*l
    g.panel([x,.021],[x+.02,.021],1.128+j*.083,1.145+j*.083,0xc0b492)
  }
  post(.377,-3.914,.429,1.292,.674,.728,white)
  for(const j of signs){
    const z=-3.914+j*.436
    post(.361,z,.416,.047,.056,.689,metal)
    const c=j<0?0xe4b232:0xf4ecaa
    column(s,.872,z,.253,.039,.409,c,14)
    s.base(arc(.872,z,.251,.251,0,2*pi,16),.409,.489,c)
  }
  k.passage('Diligentia B108 · instruments',q(doors[0],-1.282),q(1.615,-1.668),q(1.618,-4.513))
}

export function danceStudio({s,k,w,d,left,right,rear,doors,id}){
  const {post,q}=s,small=id==='B107'
  mirror(left,.114,d-.089,small?2.531:2.683)
  const opposite=edge(s,[w-.088,-.036],[.088,-.036])
  // Two perpendicular mirrors. The leaf in the second wall is in
  // front of the viewer, so pull the mirror short of its hinge.
  if(small){
    mirror(right,.115,d-.187,2.471)
    mirror(opposite,.013,w-doors[0]-.811,2.511)
    const plinth=edge(s,[w-.074,-d+.115],[w-.074,-.092])
    plinth.bar(.081,d-.171,.013,2.68,0x8c9498,.04,-.01)
    const barre=(x,z,angle,length)=>{
      const t=room(s,x,z,angle)
      t.post(0,0,.077,length,1.048,1.117,0xca9050)
      for(const i of signs){
        const u=i*(length/2-.379)
        column(t,0,u,.029,.124,1.077,white,9)
        column(t,0,u,.216,.023,.106,0xe3e3db,15,.16)
        column(t,0,u,.066,.091,.157,white,9)
      }
    }
    // The pairs at the mirror are the same barres reflected. Keep the
    // third, perpendicular rail beside the green door, clear of its arc.
    barre(.986,-2.751,0,2.891)
    barre(w-.683,-2.87,0,2.774)
    barre(4.468,-.589,pi/2,2.785)
    for(const [i,x] of [.647,1.335,2.047].entries()){
      const z=-d+.463+.141*Math.sin(i*3.6)
      ball(s,x,z,.377,.349,i%2?0x4d277a:0x613688)
      post(x,z+.318,.086,.016,.383,.41,0xe6decf)
    }
    for(let i=0;i<3;i++)post(3.785,-d+.622,1.861,.846,.034+i*.048,.079+i*.048,i%2?0x673898:purple)
    post(.819,-.352,1.38,.528,.033,.952,0x919799)
    post(.816,-.351,1.381,.531,.946,.996,0xb4b7ad)
    for(let i=0;i<5;i++){
      column(s,.277+i*.209,-.305,.041,.996,1.163+(i%3)*.046,i%2?metal:white,6)
    }
    const window=edge(s,[.068,-d+.134],[w-.066,-d+.134])
    post(2.604,-d+.187,.21,.496,.017,2.831,white)
    window.bar(2.574,3.123,1.701,2.091,0xb68e5b,.037,.068)
    window.panel(2.604,3.101,1.733,2.065,0x85502a,.109)
    window.bar(2.131,w-.152,2.287,2.704,white,.446,.023,white,true)
    analogClock(edge(s,[.057,-d+.614],[w-.057,-d+.614]),4.669,2.484,.146)
    aircon(s,w*.697,-2.786,2.863)
    aircon(s,1.274,-2.814,2.863)
    k.passage('Diligentia B107 · barre',q(doors[0],-1.276),q(doors[0],-2.864),q(3.721,-2.864))
  }else{
    // Both 252 and the college's reverse view show two monitors facing
    // opposite ways, on the pier projecting from the line of windows.
    mirror(right,.098,d-.176,2.701)
    mirror(opposite,.124,1.016,2.696)
    mirror(opposite,2.144,w-doors[0]-.976,2.696)
    mirror(opposite,w-doors[0]+.661,w-.293,2.696)
    opposite.bar(1.008,2.159,.023,2.287,iron,.043,.155)
    opposite.bar(1.051,2.114,.044,2.237,0xf5dc83,.025,.203)
    opposite.bar(1.112,1.26,.998,1.041,metal,.11,.212)
    const x0=5.866
    post(x0,-d+1.007,.207,2.023,.015,2.921,white)
    post(x0,-d+1.007,.212,2.036,.015,.147,0x968c83)
    for(const i of signs){
      const f=room(s,x0+i*.186,-d+1.186,-i*pi/2)
      const p=(x,y)=>f.q(x,(y-1.406)*.241,y)
      f.post(0,0,.455,.214,1.783,2.119,black)
      k.quad(p(-.772,1.378),p(.772,1.378),p(.772,2.231),p(-.772,2.231),0x12141c)
      const P=(x,y)=>f.q(x,(y-1.406)*.241+.012,y)
      k.art.skin('studioMirror',[P(-.738,1.413),P(.738,1.413),P(.738,2.195),P(-.738,2.195)],1,1,0x536261)
      for(const u of signs)beam(k,p(u*.756,1.394),p(u*.756,2.214),.041,.042,iron)
    }
    for(const [j,x] of [7.775,9.864].entries()){
      const z=-d+.943+.102*j
      post(x,z,1.984,.997,.031,.079,0x293958)
      post(x,z,1.976,.988,.079,.107,0x59bdd7)
      post(x-.746,z+.461,.311,.037,.107,.111,0x4583a7)
      ball(s,x0-.998-j*.741,-d+.635,.365,.334,j?0x4e2772:purple)
    }
    post(x0-.389,-d+1.091,.414,.946,.029,.436,iron)
    post(x0-.508,-d+1.088,.19,.826,.063,.412,black)
    // A short mirror return and two mobile barres. Their reflected
    // copies should only be visible inside the larger panels.
    post(5.951,-.552,.209,.989,.025,2.684,white)
    for(const j of signs)mirror(edge(s,[5.951,-.556+j*.427],[5.951,-.556-j*.427]),0,.854,2.694)
    mirror(edge(s,[6.075,-.923],[5.823,-.923]),0,.252,2.691)
    for(let j=0;j<2;j++){
      const z=-1.931-j*2.876,x=w-1.076
      post(x,z,.067,2.799,1.037,1.114,0xc68f52)
      for(const i of signs){
        const u=z+1.171*i
        column(s,x,u,.031,.103,1.081,white,8)
        column(s,x,u,.226,.019,.113,0xe7e8e4,12,.117)
        column(s,x,u,.066,.091,.172,white,9)
      }
    }
    post(1.25,-.626,.748,.526,.04,1.219,0xbfc1b8)
    for(const i of signs)post(1.25+i*.184,-.897,.35,.037,.116,1.196,0xd5d4cf)
    k.passage('Diligentia B216 · studio',q(doors[0],-1.286),q(doors[0],-3.478),q(9.154,-3.478))
  }
  post(w/2,-d/2,w-.197,d-.178,2.912,2.998,0xeae3db,milk,0,true)
  for(const i of signs){
    const z=-d*.5+i*(d*.5-.483)
    post(w/2,z,w-.117,.123,2.562,2.875,milk,milk,0,true)
    post(w/2,z,w-.199,.145,2.824,2.881,0xfffdd9)
    post(w/2,-d/2+i*(d/2-.198),w-.116,.49,2.613,2.962,white,white,0,true)
    post(w/2+i*(w/2-.222),-d/2,.413,d-.132,2.644,2.954,white,white,0,true)
  }
  for(let i=0;i<(small?3:5);i++){
    const x=w*(i+.5)/(small?3:5)
    for(const z of [-.692,-d+.699]){
      column(s,x,z,.091,2.861,2.92,0x98999b,10)
      s.diffuser(x,z,2.859,.168,.168,3.816,2.719,.697)
    }
  }
}

export function calligraphy(c,w,h){
  c.fillStyle='#f9f1d9';c.fillRect(0,0,w,h)
  c.strokeStyle='#41533f';c.lineWidth=5
  c.beginPath();c.moveTo(.19*w,.98*h);c.quadraticCurveTo(.36*w,.34*h,.8*w,.25*h);c.stroke()
  for(let i=0;i<7;i++){
    c.fillStyle=i%2?'#4f6958':'#729272'
    c.beginPath();c.ellipse((.244+.062*i)*w,(.681-.063*i)*h,68,11,i%2?.19:-.64,0,pi*2);c.fill()
  }
  c.fillStyle='#b24539';c.fillRect(w*.76,h*.77,45,27)
}
// Public rooms B105 and B106 have exposed services, fluorescent strips
// perpendicular to the window wall, twin fan-coil units and a deep pelmet.
// Four original studies share a single material, including the small
// copies under glass at B106. The motifs do not trace the campus paintings.
function inkStudies(c,w,h){
  c.scale(w/768,h/512)
  for(let j=0;j<4;j++){
    c.save()
    c.translate(j*192,0)
    c.beginPath();c.rect(0,0,192,512);c.clip()
    c.fillStyle=['#ebe5cf','#f3eeda','#eee6d2','#f7f2db'][j]
    c.fillRect(0,0,192,512)
    const stroke=(colour,x,y,u,v,a,b,m)=>{
      c.strokeStyle=colour;c.lineWidth=m;c.lineCap='round'
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,v,a,b);c.stroke()
    }
    const ellipse=(colour,x,y,rx,ry,a)=>{
      c.beginPath();c.ellipse(x,y,rx,ry,a,0,2*pi);c.fillStyle=colour;c.fill()
    }
    const ink='#44453b',moss='#627055'
    if(j===0||j===2){
      const offset=j*32
      for(let l=0;l<4;l++){
        const a=l*52+offset
        for(let i=0;i<38;i++){
          const x=i*5,y=202+l*43+offset*.3-79*Math.sin(.032*(x+a))-21*Math.sin(.101*(x+a))
          stroke(['#dad9c8','#a3ad9c','#859180','#566257'][l],x,y,x-3,y+54,x+2,y+137,6)
        }
      }
      for(let i=0;i<11;i++){
        const x=13.5*i+25,y=323+91*Math.cos(62+i*.64+offset*.07)
        stroke(ink,x,y+48,x+3,y+21,x,y,1.5)
        for(let t=0;t<4;t++)ellipse('#455144',x,y+13*t,6+2*t,5+t,.37*Math.sin(i+t))
      }
      ellipse('#bd5e3b',j?128:59,85,17,17,0)
    }else{
      if(j===1)c.transform(-1,0,0,1,192,0)
      stroke(ink,52,454,28,343,146,102,6)
      stroke(ink,64,342,44,203,12,148,3)
      for(let i=0;i<9;i++){
        const x=68+i*9+24*Math.cos(i*.87),y=351-i*31
        const x1=x+(i%2?51:-44),y1=y-36
        stroke(moss,x,y,x+4,y-18,x1,y1,2)
        for(let t=0;t<4;t++)ellipse(t%2?ink:moss,x1-14*Math.sin(t),y1-4*t,24-t*2,3.5,.55*t-1)
        if(j===3)for(let n=0;n<5;n++)ellipse('#bc5a3e',x1+4*Math.cos(n*1.25),y1+4*Math.sin(n*1.25),5,3,n*1.25)
      }
    }
    c.fillStyle=ink
    for(let i=0;i<13;i++)c.fillRect(19+i%4,35+6*i,i%3+3,3)
    c.fillStyle='#b5412a';c.fillRect(18,124,12,12)
    c.restore()
  }
}
export function scroll(e,x,y,w,h,d,j){
  const a=x-w/2,b=x+w/2,l=y-h/2,r=y+h/2
  const {k,q}=e.l,t=j/4
  e.bar(a-.023,b+.023,l-.024,r+.023,0x5b422d,.034,d-.039)
  k.art.illustration('Diligentia · ink studies',768,512,inkStudies)(
    [q(a,d,l),q(b,d,l),q(b,d,r),q(a,d,r)],0xffffff,[[t+.001,0],[t+.249,0],[t+.249,1],[t+.001,1]])
}

export function galleryCeiling({s,w,d,id}){
  const {post,q,k}=s
  const cases=id==='B105'
  post(w/2,-d+.226,w-.042,.427,2.105,2.296,white,white,0,true)
  post(w*.5,-d/2,.268,d-.116,2.731,3.02,white,white,0,true)
  for(const i of signs){
    const x=w*.5+i*w*.26,z=cases?-3.592:-3.298
    aircon(s,x,z,2.741)
    for(const t of signs){
      post(x+t*.289,z-.98,.224,1.576,2.799,2.994,milk)
      for(const u of signs)post(x+t*.375,z+u*.369,.021,.021,2.734,3.014,metal)
      const v=z+t*1.894
      for(const m of signs)post(x+i*.796,v+m*.483,.013,.013,2.617,3.011,metal)
      post(x+i*.796,v,.096,1.316,2.587,2.646,metal)
      s.diffuser(x+i*.796,v,2.577,.107,1.258,3.941,2.461,.956)
    }
    post(x,-d+1.836,.143,3.22,2.914,3.003,milk)
  }
  for(let j=0;j<3;j++){
    const a=.184+j*.071
    beam(k,q(a,-.144,2.827),q(a,-d+.283,2.827),.037,.036,milk)
    beam(k,q(a,-.146,2.823),q(w-.19,-.146,2.823),.033,.036,milk)
  }
  post(w-.456,-.24,.394,.347,2.522,2.67,milk)
}
export function teaWithDean(r){
  galleryCeiling(r)
  const {s,k,w,d,doors,right,left}=r,{post,q}=s
  // Viewed from the door, the yellow high-backed seats are at the
  // right. The other two green sofas face them from the long left wall.
  for(const x of [2.512,4.253])lounge(s,x,-d+1.056,1.582,pi,0x4e9f49)
  for(const i of signs)lounge(s,.716,-3.223+.978*i,1.873,pi/2,i<0?0x67b699:0x62bb9a)
  for(let i=0;i<4;i++){
    const v=-4.627+i*.876
    lounge(s,w-.643,v,.832,-pi/2,i%2?0xeacc60:0xe7bd48)
    post(w-.318,v,.155,.762,.615,1.303,0xd4a130)
    for(const t of signs)post(w-.733,v+t*.331,.747,.111,.688,.777,0xd5a646)
  }
  post(w-.589,-1.116,.714,.451,.501,.542,0x453e36)
  post(w-.589,-1.116,.055,.054,.018,.501,iron)
  const rug=room(s,w/2,-3.284,-.009)
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const a=-2.269+1.1345*i,b=-1.562+1.041*j
    const p=(u,v)=>rug.q(a+1.1345*u,b+1.041*v,.038)
    const cs=[0xece7df,0xe2b942,0x9b9485,0x2d3139,0xd5d4c9]
    k.triangle(p(0,0),p(0,1),p(1,1),cs[(i+j*2)%5])
    k.triangle(p(0,0),p(1,1),p(1,0),cs[(2*i+j+3)%5])
  }
  for(const [i,e] of [left,right].entries())for(const [j,x] of [2.676,4.067].entries())scroll(e,x,1.988,.551,1.071,.13,i*2+j)
  right.bar(5.338,5.937,1.623,1.988,0xc49554,.072,.057)
  right.panel(5.363,5.908,1.652,1.956,0xa16024,.136)
  const window=edge(s,[.071,-d+.127],[w-.065,-d+.127])
  analogClock(window,3.69,2.709,.181)
  const poster=edge(s,[5.142,-d+.887],[6.125,-d+1.17])
  poster.bar(0,poster.w,.117,2.073,0xfffaf1,.025,.016)
  poster.sign(.027,poster.w-.026,.942,1.844,'院长下午茶','DILIGENTIA COLLEGE',{fg:'#385771'},.044)
  for(const y of [.38,.501,.711])poster.panel(.076,.866,y,y+.038,0xc6463c,.043)
  for(const x of [.046,poster.w-.047]){
    poster.l.post(x,.021,.038,.044,.02,2.081,metal)
    poster.l.post(x,.021,.083,.466,.018,.064,metal)
  }
  pot(s,6.328,-d+1.237,1.167)
  pot(s,.793,-d+1.056,1.17)
  const back=edge(s,[w,0],[0,0])
  back.bar(2.858,4.458,1.348,2.397,0x643819,.063,.081)
  back.panel(2.902,4.414,1.385,2.359,'hedge',.146,0x849d71)
  back.bar(4.409,4.974,.712,.78,0x332c1f,.661,.079)
  back.panel(2.612,2.711,1.226,1.333,0x565760,.093)
  back.panel(2.613,2.801,1.091,1.177,0xb2aca4,.091)
  const x=3.17,z=-.591
  post(x,z,1.783,.693,.759,.839,0x315991,0x335f91)
  post(x,z-.344,1.739,.032,.201,.835,0x315a93)
  for(const t of signs){
    post(x+t*.874,z,.033,.718,.099,.837,0x34639d)
    for(const j of signs){
      post(x+t*.726,z+.278*j,.045,.053,.023,.818,metal)
      post(x+t*.726,z+.278*j,.073,.079,.01,.081,iron)
    }
  }
  for(let j=0;j<5;j++)post(3.519+j*.056,-.652,.047,.161,.843,.907+j%2*.024,j===3?0x816643:0xf1e4da)
  for(const t of signs)column(s,2.944+t*.085,-.613,.055,.839,.963,t<0?0x944835:0xededeb,8)
  k.passage('Diligentia B106 · afternoon tea',q(doors[0],-1.276),q(4.888,-1.862),q(3.426,-3.189))
}
