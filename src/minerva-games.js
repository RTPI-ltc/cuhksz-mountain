// VR 272. Seen from the two open door leaves looking in, the console
// is on the left, the darts lane is central and air hockey is on the right.
import {pi,signs} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {milk,metal,frame} from './envelope.js'
import {column,beam} from './spatial.js'
import {pot,ball,tableTennis} from './sports-fixtures.js'
import {lounge} from './library-fixtures.js'
import {snookerTable} from './shaw-commons.js'
import {tv,counterTable,lightGrid} from './north-rooms.js'
import {bay,cassette,displayCase,meetingChair,height as H} from './minerva-fit.js'

const black=0x22212a,optic=0xf1f1ed,blue=0x136bb2,cherry=0xc43c26
const X=4.043,hinge=-2.764,outer=-15.701,D=5.723
function darts(s,x,z){
  const f=room(s,x,z),{q,k,post}=f
  post(0,.014,.608,.503,.004,.077,frame)
  post(0,0,.572,.391,.077,2.113,black)
  post(0,.186,.372,.096,.78,1.078,0x274980)
  post(0,.197,.39,.082,1.102,1.317,0x182743)
  for(let i=0;i<6;i++)post(0,.241,.342,.012,1.134+i*.029,1.14+i*.029,milk)
  for(const j of signs)post(.276*j,.201,.024,.023,.072,2.07,metal)
  const dart=k.art.illustration('Minerva · twenty sectors',320,320,(c,w,h)=>{
    c.translate(w*.5,h*.5);c.fillStyle='#18171c';c.fillRect(-w/2,-h/2,w,h)
    c.textAlign='center';c.textBaseline='middle';c.font='bold 18px Arial'
    for(const [i,num] of [20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5].entries()){
      c.fillStyle='#ebeee9';c.fillText(num,0,-140)
      const red=i%2?'#2c825b':'#bf412b',black=i%2?'#ecd3a8':'#29262b'
      for(const [r,shade] of [[128,red],[118,black],[78,red],[68,black]]){
        c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-pi*.55,-pi*.45)
        c.fillStyle=shade;c.fill()
      }
      c.rotate(pi/10)
    }
    for(const [r,col] of [[16,'#2d9164'],[8,'#e14130']]){
      c.beginPath();c.arc(0,0,r,0,pi*2);c.fillStyle=col;c.fill()
    }
  })
  dart([q(-.262,.203,1.462),q(.262,.203,1.462),q(.262,.203,1.986),q(-.262,.203,1.986)])
  const lane=k.art.illustration('Minerva · Happy Darts',896,178,(c,w,h)=>{
    c.fillStyle='#1a658e';c.fillRect(0,0,w,h)
    c.fillStyle='#201723';c.fillRect(6,11,w-12,h-22)
    c.fillStyle='#f1e6cf';c.textAlign='center'
    c.font='bold 86px sans-serif';c.fillText('DART GAMES',325,118,580)
    c.font='bold 17px Arial';c.fillText('HAPPY LIFE, HAPPY DARTS',411,151)
    c.fillStyle='#cc3b19';c.fillRect(671,15,43,148)
    c.fillStyle='#f7debd';c.font='bold 23px sans-serif'
    c.fillText('HAPPY',802,84);c.fillText('DARTS',802,112)
  })
  lane([q(-.405,.458,.014),q(-.405,2.963,.014),q(.405,2.963,.014),q(.405,.458,.014)])
}

function arcade(s,x,z){
  const f=room(s,x,z,pi/2),{k,q,post}=f,W=.592
  post(0,.121,1.185,.188,.022,2.345,black)
  post(0,.222,1.071,.029,.989,2.283,0xd88b41)
  post(0,.254,.953,.068,1.582,2.226,optic)
  post(0,.297,.447,.027,1.588,1.943,cherry)
  post(0,.321,.391,.031,1.616,1.91,white)
  const p=(i,y,r=.196)=>q(r*Math.sin(i*pi/6),.542+r*Math.cos(i*pi/6),y)
  for(let i=0;i<12;i++){
    beam(k,p(i,1.616),p(i+1,1.616),.025,.027,cherry)
    beam(k,p(i,1.598),p(i+.5,1.32,.119),.009,.009,white)
  }
  for(const j of signs){
    post(W*j,.976,.045,1.912,.755,.817,black)
    post(W*j,.09,.05,.067,.03,2.399,black)
    post(W*j,1.981,.044,.057,.037,1.136,black)
    beam(k,q(W*j,.135,2.37),q(W*j,1.98,1.095),.044,.049,black)
    for(let i=0;i<12;i++){
      const v=.229+i*.14
      post(W*j,v,.01,.009,.851,2.44-v*.686,black)
    }
    for(let i=0;i<7;i++){
      const y=1.037+i*.171
      post(W*j,(2.333-y)*.705+.187,.012,1.416*(2.36-y),y,y+.009,black)
    }
    const strip=t=>q(j*W,t,.972)
    k.quad(q(j*W,.124,.454),q(j*W,1.984,.454),strip(1.984),strip(.124),0xca4720)
  }
  post(0,1.933,1.216,.189,.011,.958,black)
  post(0,1.062,1.177,1.876,.649,.731,0x135376)
  post(0,1.293,1.137,.728,.734,.75,0xd59428)
  for(let i=0;i<4;i++)ball(f,.406-.234*i,.94+.16*Math.sin(i*3),.871,.119,0xe96625)
  // Paint the ramp and the exposed metal cheek with the same court motif.
  const paint=k.art.illustration('Minerva · arcade paint',416,544,(c,w)=>{
    const h=153
    c.fillStyle='#d95023';c.fillRect(0,0,w,h)
    c.fillStyle='#ffaf19'
    for(let j=0;j<11;j++){
      c.beginPath();c.moveTo(w*.24,h*.6)
      c.lineTo(w*(j%2),j*25-106);c.lineTo(w*(j%2),j*25-74);c.fill()
    }
    c.beginPath();c.ellipse(114,72,78,64,-.31,0,2*pi);c.fillStyle='#1c385e';c.fill()
    c.strokeStyle='#ebb550';c.lineWidth=9;c.stroke()
    c.font='italic bold 85px Arial';c.textAlign='center';c.fillStyle='#f9f4d2';c.fillText('3PT',123,103,149)
    c.fillStyle='#22457d';c.font='bold italic 35px Arial';c.fillText('SHOOT!',303,87,163)
    // Front cabinet and play surface share a single print with the side.
    c.fillStyle='#17161a';c.fillRect(0,159,416,190)
    for(const [x,y,r] of [[195,236,31],[245,211,22],[165,205,12]]){
      c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle='#b84c24';c.fill()
      c.lineWidth=2;c.strokeStyle='#e99d49';c.stroke()
      for(let i=-1;i<=1;i++){
        c.beginPath();c.moveTo(x+r*.6,y-r*.8)
        c.quadraticCurveTo(x+r*1.89*i,y+r*.901*i,x-r*.6,y+r*.8)
        c.strokeStyle='#332827';c.stroke()
      }
    }
    c.fillStyle='#f5eae2';c.font='bold italic 30px Arial';c.fillText('BASKETBALL',208,294)
    c.fillStyle='#227789';c.fillRect(0,356,416,188)
    c.fillStyle='#edb628';c.fillRect(121,365,172,137)
    c.strokeStyle='#ffeaaf';c.lineWidth=6;c.strokeRect(9,365,398,181)
    c.beginPath();c.arc(207,475,52,0,pi*2);c.stroke()
    for(let i=0;i<5;i++)for(const j of signs)c.fillRect(208+j*(117+i*11),378,3,102)
  })
  const part=(y,h)=>[[0,1-(y+h)/544],[1,1-(y+h)/544],[1,1-y/544],[0,1-y/544]]
  // Only the aisle side is visible. The reverse abuts the partition.
  paint([q(-.604,.139,.461),q(-.604,1.849,.461),q(-.604,1.849,.962),q(-.604,.139,.962)],0xffffff,part(0,152))
  paint([q(-.572,1.734,.761),q(.572,1.734,.761),q(.572,1.112,.761),q(-.572,1.112,.761)],0xffffff,part(358,185))
  paint([q(-.587,2.032,.027),q(.587,2.032,.027),q(.587,2.032,.937),q(-.587,2.032,.937)],0xffffff,part(160,188))
  post(0,1.841,1.101,.259,.951,.999,0xdb5325)
  for(const j of signs)column(f,.169*j,1.829,.043,1,1.026,j===1?milk:blue,8)
}

function hockey(s,x,z){
  const f=room(s,x,z),{post,q,k}=f
  post(0,0,1.249,2.289,.708,.833,black)
  for(const j of signs){
    post(.592*j,0,.101,2.321,.719,.872,white)
    post(0,1.123*j,1.217,.093,.726,.875,0xa7a4a2)
    post(0,j*.824,1.139,.108,.042,.105,black)
    for(const i of signs){
      beam(k,q(.47*i,j*.874,.071),q(.352*i,j*.523,.766),.083,.091,metal)
      post(.56*i,.941*j,.081,.073,.011,.073,frame)
      post(.592*j,1.124*i,.109,.115,.701,.887,ink)
    }
    column(f,j*.169,j*.786,.071,.839,.862,j>0?0xd2523b:0x3388c5)
    column(f,j*.169,j*.786,.032,.86,.931,j>0?0xd2523b:0x3388c5)
  }
  f.patch(0,0,1.098,.015,milk,.841)
  const arch=i=>q(.6*Math.cos(pi*i/12),0,.841+.529*Math.sin(pi*i/12))
  for(let i=0;i<12;i++)beam(k,arch(i),arch(i+1),.047,.058,metal)
  post(0,0,.357,.17,1.271,1.446,black)
  for(const j of signs)post(.072*j,.087,.077,.016,1.321,1.395,j>0?cherry:blue)
}

function boardGames(f){
  const {post,q,k}=f
  const tint=[0x991b27,0x23528d,0xdd9b2b,0x372022,0x111822,0xd5b986,0x8f4e36]
  for(const j of signs){
    const x=.412*j
    for(let n=0;n<2;n++)for(let i=0;i<3;i++){
      let h=.738+.389*n
      const u=x+(i-1)*.232
      for(let m=0;m<1+((i+2+n*2+j)%3);m++){
        const H=h+.058+.018*((m+i+n)%2)
        post(u,.049,.207,.237,h,H,tint[(i*4+n*3+m+2*j+7)%7])
        post(u-.053,.169,.031,.008,h+.012,H-.018,0xfdd692)
        post(u+.03,.169,.091,.008,h+.025,h+.034,milk)
        h=H+.002
      }
    }
    post(x,.036,.654,.178,1.515,1.593,0x69502d)
    for(let i=0;i<7;i++){
      const u=x+(i-3)*.1
      for(let n=0;n<5;n++){
        const a=2.411*n+i*3.153,v=.062*Math.sin(a),z=.082+.121*Math.cos(a)
        const p=q(u,.068,1.554),b=q(u+v,z,1.734+.058*Math.cos(i+n))
        const l=q(u+v-.051,z+.029,1.665),r=q(u+v+.054,z-.027,1.659)
        k.quad(p,l,b,r,[0x475831,0x516828,0x273e19,0x2c502f,0x244616][n])
      }
    }
  }
}
function play(g,glass){
  const s=room(g,X,0,pi),{q,k,post}=s,W=X-hinge
  const H=3.554
  const {left,entry,front}=bay(s,glass,W,D,1.023,'C104','休闲游戏室',null,
    [[.396,2.086,.079,3.387,1],[3.703,5.417,.079,3.387,1]],{roll:true,rollerColour:0xb6a787,blindBottom:.264,h:H,gallery:true,floor:'polished',tintFloor:0xffefdc})
  // One ceiling cassette and two luminous discs are visible in the
  // upward view. The perimeter lighting is a line of small downlights.
  for(const x of [2.205,3.849]){
    column(s,x,-3.006,.487,H-.112,H-.03,0xe8e6d9,24)
    column(s,x,-3.006,.451,H-.129,H-.107,0xfffbea,24)
    s.diffuser(x,-3.006,H-.132,.548,.548,4.584,H-.316,1.193)
  }
  for(let j=0;j<4;j++)for(const u of [.604,5.881]){
    column(s,u,-.834-j*1.342,.039,H-.056,H-.018,0xfff6d8,8)
    s.diffuser(u,-.834-j*1.342,H-.08,.104,.104,2.311,H-.398,1.17)
  }
  for(const [x,X] of [[.396,2.086],[3.703,5.417]]){
    post((x+X)/2,-D+.068,X-x-.039,.053,3.365,H,0xb6a787)
    post((x+X)/2,-D+.072,X-x-.075,.035,.129,.224,0xcfe7fc)
    for(const u of [x+.018,X-.018])post(u,-D+.074,.026,.036,.136,H,0xc6dbf3)
    s.diffuser((x+X)/2,-D+.204,.199,X-x-.068,.116,3.074,.356,1.104)
  }
  post(2.887,-D+.063,1.588,.118,.018,H,white)
  post(2.907,-D+.439,1.618,.319,3.367,H,white,white,0,true)
  post(2.887,-D+.135,1.588,.035,.02,.107,ink)
  post(2.445,-D+.179,.401,.037,1.069,1.25,0x8d765f)
  for(const i of signs)post(2.443+i*.101,-D+.202,.017,.012,1.078,1.237,0x524334)
  post(.161,-.276,.257,.424,0,H,white)
  post(W-.229,-D/2,.325,D-.123,.009,H,white)
  post(W-.396,-D/2,.024,D-.122,.016,.111,ink)
  post(W-.503,-.382,.337,.638,.015,H,white)
  post(.377,-D+.324,.654,.647,.008,H,white)
  darts(s,3.267,-5.412)
  hockey(s,5.576,-3.437)
  arcade(s,6.356,-.862)
  pot(s,5.302,-D+.709,1.201)
  pot(s,5.033,-D+.984,.367)
  pot(s,.287,-1.109,.818)
  cassette(s,3.003,-2.051,H)
  const games=displayCase(s,.271,-2.365,1.661,3,2,-pi/2,{base:.672,foot:.148,bare:true})
  boardGames(games)
  for(const i of signs)post(.261,-2.364+i*.766,.377,.025,.008,.147,0xebcd99)
  post(.282,-2.364,.441,1.67,.144,.693,0xe9c691)
  for(const j of signs){
    post(.51,-2.364+j*.409,.041,.798,.16,.671,0xeec789)
    post(.542,-2.364+j*.137,.023,.037,.513,.566,metal)
  }
  tv(s,1.296,-D+.554,1.318,1.482,0,true)
  const night=k.art.illustration('Minerva · games screen',352,198,(c,w,h)=>{
    const r=c.createRadialGradient(132,124,8,140,132,156)
    r.addColorStop(0,'#7a88b0');r.addColorStop(.5,'#253954');r.addColorStop(1,'#12232f')
    c.fillStyle=r;c.fillRect(0,0,w,h)
    for(let j=0;j<600;j++){
      const x=Math.sin(71*j)*.5+.5,y=Math.cos(j*11.62)*.5+.5
      c.fillStyle=j%13?'#c6ddea':'#ffe0b3';c.fillRect(w*x,h*y,1,1)
    }
    c.fillStyle='#101423';c.beginPath()
    for(let j=0;j<=w;j+=2)c.lineTo(j,176-11*Math.sin(j*.043)-2*Math.cos(j*.658))
    c.lineTo(w,h);c.lineTo(0,h);c.fill()
    for(let j=0;j<14;j++){
      c.fillStyle=j%3?'#74acde':'#f0daa2';c.fillRect(6+13*Math.floor(j/8),6+(j%8)*16,8,9)
    }
  })
  night([q(.57,-D+.604,.926),q(2.031,-D+.604,.926),q(2.031,-D+.604,1.721),q(.57,-D+.604,1.721)])
  post(1.296,-D+.588,1.088,.373,.594,.658,black)
  post(1.3,-D+.537,.429,.213,.661,.805,cherry)
  counterTable(s,1.674,-3.836,1.752,.734,.757,white)
  for(const j of signs){
    for(const i of signs)meetingChair(s,1.697+i*.403,-3.836+j*.668,j===1?0:pi,black)
    post(1.934+j*.121,-3.836,.051,.114,.811,.838,j===1?blue:cherry)
  }
  post(1.934,-3.839,.189,.102,.789,.836,black)
  for(let j=0;j<3;j++){
    const t=4.868-j*.224
    entry.bar(t,t+.207,1.281,1.59,white,.051)
    for(let i=0;i<6;i++)entry.bar(t+.025,t+.181,1.321+i*.038,1.33+i*.038,i===5?cherry:metal,.013,.05)
  }
  front.bar(1.797,1.914,1.764,1.878,cherry,.039,.074)
  front.bar(1.802,1.922,1.295,1.391,0x8c2b1d,.038,.073)
  k.passage('Minerva · C104 to darts line',q(1.023,-1.153),q(2.578,-1.716),q(3.33,-2.613),q(3.316,-4.151))
  k.passage('Minerva · C104 to basketball machine',q(3.33,-2.613),q(3.416,-1.014),q(3.821,-1.019))
  k.flush('Minerva · C104, arcade and air hockey')
}

function club(g,glass){
  const s=room(g,hinge,0,pi),{k,post,q}=s,W=hinge-outer
  const {back}=bay(s,glass,W,D,7.747,'C','球玩俱乐部',null,
    [[2.379,11.168,.121,3.173,5]],{roll:true,floor:'maple'})
  // The two tables are parallel across the wall of pale roller blinds.
  snookerTable(room(s,4.568,-3.302))
  tableTennis(s,9.313,-3.365,null,0x374862)
  lounge(s,W-.623,-3.365,2.413,-pi/2,0xa2aa53)
  const hoop=room(s,W-.129,-3.302,pi/2)
  hoop.post(0,0,1.154,.098,1.861,2.613,ink)
  hoop.post(0,.05,1.012,.042,1.926,2.553,white)
  hoop.post(0,.089,.429,.041,1.946,2.245,ink)
  const p=i=>hoop.q(.17*Math.sin(i*pi/6),.368+.17*Math.cos(i*pi/6),2.003)
  for(let i=0;i<12;i++)beam(k,p(i),p(i+1),.019,.021,cherry)
  for(let i=0;i<6;i++){
    const x=.568+i*.12
    beam(k,q(x,-D+.291,.052),q(x-.103,-D+.217,1.527),.032,.027,i%2?0xa06436:0x8d5834)
  }
  for(const h of [.153,1.216])post(.829,-D+.249,.989,.168,h,h+.05,0xac7a4b)
  displayCase(s,.371,-1.261,1.817,3,3,-pi/2,{full:true})
  ball(s,9.657,-2.391,.789,.027,0xeeeeeb)
  for(const z of [-3.642,-2.207,-4.689]){
    post(6.68,z,10.346,.412,H-.089,H+.013,black,black,0,true)
    post(6.68,z,10.234,.327,H-.107,H-.086,white,white,0,true)
    for(let j=0;j<3;j++)s.diffuser(3.172+j*3.66,z,H-.114,3.114,.32,3.561,3.038,.732)
  }
  lightGrid(s,1.411,W-.448,-3.18,-2.941,H,5,1)
  k.passage('Minerva · pool and table tennis',q(7.747,-.751),q(7.311,-1.63),q(6.917,-4.539))
  k.passage('Minerva · table tennis to sofa',q(7.143,-1.057),q(10.997,-1.052),q(11.054,-3.251))
  k.flush('Minerva · North Wing ball club')
}
export function minervaGames(g,glass){
  play(g,glass)
  club(g,glass)
}
