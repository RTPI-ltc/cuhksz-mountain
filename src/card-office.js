// The public half of the joint campus card / CITIC office. The two
// fittings on the same ceiling track mark the change of depth in VR 134.
// No banking UI, QR data or personal information is reproduced.
import {pi,signs,arc} from './site.js'
import {beam,column} from './spatial.js'
import {edge,milk,frame,metal} from './envelope.js'
import {spray} from './horticulture.js'
import {chair} from './hall-furniture.js'
import {shield} from './admin.js'
import {register} from './retail-counter.js'
import {celebration} from './student-retail.js'

const ivory=0xf4eee1,cream=0xe5ded1,warm=0xf4cf8c,oak=0xc5a576
const purple=0x651742,violet=0x83234e,red=0xb21b24,maroon=0x951422,steel=0x9c9895
const dark=0x302b2e

function roundSeat(f,x,z,hue){
  const {post}=f
  column(f,x,z,.224,.016,.062,metal,12,.154,true)
  column(f,x,z,.037,.052,.386,steel,7)
  column(f,x,z,.227,.371,.481,hue,12,.246,true)
  const P=(t,h,r)=>f.q(x+r*Math.sin(t),z+r*Math.cos(t),h)
  for(let i=0;i<10;i++){
    const a=-1.73+i*.346,b=a+.346
    f.k.quad(P(a,.409,.219),P(b,.409,.219),P(b,.773,.276),P(a,.773,.276),hue)
    f.k.quad(P(a,.773,.276),P(b,.773,.276),P(b,.768,.232),P(a,.768,.232),hue)
    f.k.quad(P(a,.768,.232),P(b,.768,.232),P(b,.426,.201),P(a,.426,.201),hue)
  }
  post(x,z+.247,.052,.033,.447,.531,hue)
}

function counterWindows(f,panes){
  const {post,q}=f
  const e=edge(f,[0,-9.038],[9.906,-9.038])
  e.bar(.018,9.816,2.651,3.333,cream,.425,-.238)
  e.bar(.018,9.816,2.594,2.651,metal,.257,-.139)
  e.bar(.094,9.844,.064,.807,oak,.507,-.208)
  for(const [l,r] of [[.098,5.166],[5.746,8.814]]){
    const u=(l+r)*.5
    e.bar(l,r,.784,.865,ivory,.839,-.162)
    e.panel(l,r,.881,2.614,'glass',-.226,0xe6eff9)
    e.panel(l,r,.873,2.581,0xbdd3da,-.19)
    panes.push([q(l,-9.012,.851),q(r,-9.012,.851),q(r,-9.012,2.607),q(l,-9.012,2.607)])
    e.bar(u-.045,u+.045,.861,2.615,maroon,.164,-.019)
    e.bar(u-.235,u+.236,.156,.966,red,.638,.013)
    e.bar(u-.219,u+.204,.573,.598,dark,.038,.651)
    for(const m of signs){
      const x=u+(r-l)*.264*m
      post(x,-8.976,.278,.209,.867,.903,metal)
      post(x,-8.988,.081,.065,.899,1.076,steel)
      post(x,-9.028,.437,.068,.967,1.198,dark)
      post(x+.26,-8.718,.137,.112,.868,1.059,m===1?red:cream)
      post(x+.26,-8.661,.086,.009,.937,1.025,milk)
      if(x>5.6)roundSeat(f,x,-8.292,red)
    }
  }
  for(const [a,b] of [[5.166,5.746],[8.814,9.782]]){
    e.bar(a,b,.023,2.943,cream,.528,-.206)
    e.bar(a,b,.008,.083,dark,.532,-.206)
  }
  e.panel(9.117,9.652,1.703,2.598,0xf7f5ef,.344)
  for(let j=0;j<7;j++)e.panel(9.175,9.59-.06*(j%3),1.807+j*.089,1.819+j*.089,steel,.35)
  e.sign(7.786,8.815,1.52,1.878,'中信银行','CHINA CITIC BANK',{fg:'#512f34'},.042)
  e.sign(9.195,9.677,.462,.594,'← 出口','',{fg:'#fff9eb',bg:'#306047'},.348)
  celebration(e.l,5.931,8.962,2.597,.157,11,.135,.073)
  for(let j=0;j<3;j++)celebration(e.l,2.42+j*2.169,4.573+j*2.169,3.066,.753,10,.166,.314)
  post(7.116,-7.499,3.572,.064,.002,.013,0xd0a634)
  for(let i=0;i<14;i++)post(5.504+i*.25,-7.498,.076,.061,.012,.017,0x4c4036)
  // Long white writing island and the line of chrome pedestal stools.
  post(5.117,-6.255,4.247,1.126,.003,.971,ivory)
  post(5.119,-6.262,4.349,1.205,.959,1.021,ivory,milk)
  for(const [u,v] of [[5.671,-5.217],[6.623,-5.133],[7.838,-6.046]]){
    column(f,u,v,.196,.013,.047,metal,12,.148,true)
    column(f,u,v,.021,.036,.675,steel,8)
    post(u,v,.472,.344,.646,.675,metal,ivory)
    for(const i of signs)post(u+.175*i,v,.022,.226,.484,.651,metal)
    post(u,v+.144,.373,.022,.454,.472,metal)
  }
  for(let i=0;i<5;i++){
    const x=3.332+i*.719
    if(i%2===1){register(f,x,-6.301,1.024);continue}
    post(x,-6.179,.214,.127,1.026,1.045,frame)
    for(let j=0;j<3;j++)post(x+.016*j,-6.167-.027*j,.139,.022,1.041,1.264+.031*j,[ivory,red,0x519084][j])
  }
  post(5.112,-6.333,5.22,1.602,3.31,3.406,0xfffbef,milk,0,true)
  f.diffuser(5.111,-6.328,3.306,5.217,1.597,5.029,3.984,1.457)
}

function officeEdge(f,panes,pot){
  const {q,post}=f
  const side=edge(f,[.065,0],[.065,-9.381]),g=side.l
  side.bar(0,3.295,0,3.372,0xe1ddce,.142,-.102)
  side.bar(3.277,9.389,2.478,3.423,cream,.131,-.092)
  for(let i=0;i<=5;i++){
    const z=-3.302-i*1.172
    post(.097,z,.114,.09,-.015,3.312,0x34363a)
    if(i===5)break
    panes.push([q(.073,z,.041),q(.073,z-1.172,.041),q(.073,z-1.172,2.556),q(.073,z,2.556)])
  }
  for(const h of [.038,.988,2.414])post(.085,-6.232,.116,5.853,h,h+.079,frame)
  side.bar(3.337,9.149,.805,.901,0xc4c0ad,.132,-.041)
  // A recessed machine, literature shelf and slim red cabinet.
  side.bar(.511,1.418,.009,.982,0x838281,.632,.051)
  side.bar(.512,1.411,.97,1.526,0xaba9a3,.45,.043)
  side.panel(.619,1.291,1.094,1.454,frame,.498)
  side.panel(.661,1.256,1.144,1.397,0x9ab8bd,.506)
  side.panel(.655,1.258,1.009,1.069,dark,.503)
  side.bar(.623,1.282,1.639,2.426,milk,.053,.047)
  side.panel(.771,1.131,1.843,2.27,red,.118)
  side.bar(1.913,3.213,.008,2.1,maroon,.283,.012)
  for(let t=0;t<3;t++){
    const y=.383+t*.476
    side.bar(1.898,3.237,y,y+.064,red,.421,.028)
    for(let j=0;j<6;j++)side.bar(2.011+j*.18,2.112+j*.18,y+.067,y+.323+.035*(j%3),j%2?ivory:oak,.164,.177)
  }
  side.sign(1.963,3.137,1.701,2.042,'中信银行','CHINA CITIC BANK',{fg:'#fff1da'},.327)
  side.sign(5.368,6.12,2.078,2.326,'安全出口','EXIT',{fg:'#ecffeb',bg:'#365735'},.095)
  for(const u of [4.246,7.715])pot(g,u,.569)
  post(3.403,-4.923,.427,.609,.012,1.977,maroon,red)
  post(3.403,-4.929,.511,.621,.012,.103,0x982127)
  const bank=edge(f,[.063,-.131],[9.933,-.131])
  // A solid backing faces into the waiting area. The side wall towards
  // the shopfront remains glazed on the other side of these display bays.
  bank.bar(.014,9.846,.002,3.083,ivory,.141,-.009)
  post(9.497,-.081,.962,.157,.005,3.281,cream)
  for(const h of [1.13,2.831])post(2.449,-.245,3.191,.104,h,h+.061,maroon)
  post(2.593,-.258,2.762,.179,.125,2.352,red)
  for(let j=0;j<6;j++)post(1.549+(j%3)*1.022,-.358,.958,.028,.382+.864*Math.floor(j/3),1.17+.864*Math.floor(j/3),[oak,milk,0xc18039][j%3])
  for(const x of [2.946,4.448])chair(f,x,-.706,pi,milk)
  for(let j=0;j<3;j++)celebration(edge(f,[9.773,-.361],[0,-.361]).l,.26+j*2.903,3.129+j*2.903,3.119,.126,12,.143,.333)
}

function waiting(f){
  const {post,patch}=f
  post(4.553,-2.179,7.457,4.304,.003,.031,oak)
  patch(4.553,-2.179,7.451,4.299,'oakDeck',.038,0xffe5c1)
  for(const x of [2.364,3.844,5.342,6.788]){
    post(x,-2.748,.473,1.701,.04,.161,0x393538)
    post(x,-2.819,.726,1.932,.127,.446,0xa49a95,0xbeb3af)
    post(x,-2.819,.729,1.929,.143,.162,0x7e7470)
  }
  // Ceiling track on the dividing line between the two rooms.
  post(9.876,-3.518,.224,7.082,3.025,3.414,milk,milk,0,true)
  post(9.943,-3.513,.044,7.056,3.001,3.034,dark,milk,0,true)
  post(9.819,-8.133,.208,2.357,.013,3.365,cream)
  post(9.818,-8.128,.221,2.361,.012,.095,0x4e4a42)
  for(const z of [-2.967,-5.815]){
    const s=edge(f,[6.312,z+.666],[6.312,z])
    for(const h of [.042,.593])s.bar(h,h+.006,2.718,3.391,metal,.019)
    s.bar(0,.664,2.57,2.771,maroon,.081,-.019)
    s.sign(.031,.643,2.599,2.745,z<-4?'咨询服务':'业务办理','',{fg:'#fff9f1'},.077)
  }
  // Flush floor sockets on successive tiles.
  for(const z of [-2.533,-3.927,-5.328]){
    post(9.981,z,.084,.139,.004,.009,0x8e8273)
    post(9.978,z,.063,.092,.009,.012,steel)
  }
}

function festival(f){
  // Panoramic photograph 134, looking back towards the entrance.
  // A freestanding red New Year set, a fan-fold panel and gold blossom.
  const e=edge(f,[9.156,-.337],[5.687,-.337]),s=e.l
  const {post,q,k}=s
  post(1.794,.073,2.391,.127,.037,2.462,red)
  const panel=k.art.illustration('CITIC · New Year 2026',506,456,(c,w,h)=>{
    c.fillStyle='#bc291b';c.fillRect(0,0,w,h)
    const disk=(x,y,d,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,d,0,pi*2);c.fill()}
    for(let i=0;i<7;i++){
      disk(51+i*67,62,20,'#eb9736');disk(51+i*67,63,15,'#ee7130')
    }
    for(const [r,t] of [[155,'#f6cb69'],[147,'#113d47'],[137,'#8e2120'],[120,'#ca8f2e'],[108,'#2a484e'],[96,'#193947']])disk(251,219,r,t)
    c.fillStyle='#193746';c.fillRect(148,185,204,139)
    for(const sign of signs){
      for(let i=0;i<13;i++){
        const x=251+(139+21*Math.sin(i*.643))*sign,y=156+10*i
        disk(x,y,19,'#e5d6a3');disk(x+sign*7,y-2,14,'#33877c')
      }
      for(let i=0;i<4;i++){
        const x=251+sign*(85+38*i),y=288+7*i
        disk(x,y,26,'#ebe2b3');disk(x+5,y-3,21,'#40767e')
      }
    }
    c.fillStyle='#ffd980';c.textAlign='center'
    c.font='800 51px serif';c.fillText('2026',250,218)
    c.font='800 29px serif';c.fillText('新春快乐',250,264)
    c.font='800 16px serif';c.fillText('HAPPY   NEW   YEAR',251,398)
  })
  panel([q(.601,.148,.049),q(2.977,.148,.049),q(2.977,.148,2.438),q(.601,.148,2.438)])
  const wing=edge(s,[-.024,.785],[.604,.067])
  wing.bar(.003,wing.w,.043,2.201,maroon,.061)
  wing.sign(.087,.872,1.196,1.901,'2026','新春快乐',{fg:'#ffe597',serif:true},.096)
  const rug=arc(1.796,.96,1.619,1.428,0,2*pi,32)
  s.base(rug,.04,.051,0xbc2a20)
  for(let i=0;i<8;i++){
    const a=pi*i/4,x=.213+.212*Math.sin(a),y=.343+.208*Math.cos(a)
    post(x,.875,.134,.103,y-.085,y+.089,0xdb3030)
    const P=t=>q(x+.088*Math.cos(t),.942,y+.084*Math.sin(t))
    for(let j=0;j<9;j++)k.triangle(P(j*2*pi/9),P((j+1)*2*pi/9),q(x,.952,y),warm)
  }
  post(.21,.898,.149,.132,.279,.432,maroon)
  post(2.513,.392,.821,.453,.048,.713,maroon)
  s.sign([2.203,.633],[2.807,.633],.102,.657,'福','',{fg:'#ffdb82',serif:true})
  for(let i=0;i<6;i++){
    const u=2.193+i*.128
    post(u,.395,.101,.247,.716,.921+i%3*.087,i%2?0x579b82:0xe2a251)
    post(u,.528,.059,.012,.768,.848,milk)
  }
  for(const [x,z] of [[9.674,-.633],[10.538,-.295]]){
    const card=edge(f,[x+.35,z],[x-.351,z])
    card.bar(0,.698,.054,2.036,red,.066)
    card.bar(.026,.672,.269,1.72,ivory,.028,.066)
    for(let j=0;j<11;j++)card.panel(.092,.613-.072*(j%3),.401+.109*j,.424+.109*j,j%3===2?red:steel,.102)
    card.sign(.038,.67,1.748,1.945,'中信银行','',{fg:'#fff7e9'},.095)
    card.l.post(.349,.036,.749,.325,.011,.079,frame)
  }
  const marked=arc(9.734,-2.412,.158,.214,0,2*pi,14)
  f.base(marked,.007,.012,maroon)
  for(const i of signs)f.post(9.736+i*.043,-2.414,.043,.142,.012,.019,0xffe5ab)
}

// A diagram of the green spine between the two blocks, printed as a
// wide wall graphic. No panorama pixels are used in the application.
function campusPicture(e){
  const draw=e.l.k.art.illustration('Card centre · campus skyline',807,211,(c,w,h)=>{
    c.fillStyle='#93adc0';c.fillRect(0,0,w,h)
    for(let j=0;j<3;j++){
      c.fillStyle=['#93a6a9','#576968','#2d493e'][j]
      c.beginPath();c.moveTo(0,h)
      for(let i=0;i<=w;i+=6)c.lineTo(i,48+j*29+16*Math.cos(i*.014+j*3)+3*Math.sin(i*7))
      c.lineTo(w,h);c.fill()
    }
    for(let i=0;i<201;i++){
      c.fillStyle=['#556039','#769559','#45635b','#3d4e3d'][i%4]
      c.beginPath();c.ellipse((i*113)%w,80+(i*43)%138,11,9,0,0,2*pi);c.fill()
    }
    c.fillStyle='#c5c9be';c.beginPath();c.moveTo(441,91);c.lineTo(188,211);c.lineTo(233,211);c.lineTo(456,91);c.fill()
    for(let j=0;j<19;j++){
      const x=j*44-7,y=102+38*Math.sin(j*1.791)+19*(j%3),b=32+5*(j%7),a=18+4*(j%4)
      c.fillStyle='#889090';c.fillRect(x,y-a,b,a)
      c.fillStyle='#e0ddd6';c.fillRect(x,y-a,b,5)
      c.fillStyle='#424d5f'
      for(let u=3;u<b-3;u+=7)for(let v=8;v<a;v+=6)c.fillRect(x+u,y-a+v,4,3)
      c.fillStyle='#354542';c.beginPath();c.moveTo(x+b,y-a);c.lineTo(x+b+9,y-a-6);c.lineTo(x+b+9,y-8);c.lineTo(x+b,y);c.fill()
      c.fillStyle='#c3cac1';c.beginPath();c.moveTo(x,y-a);c.lineTo(x+b,y-a);c.lineTo(x+b+9,y-a-6);c.lineTo(x+9,y-a-6);c.fill()
    }
  })
  const q=e.l.q
  draw([q(12.838,.121,1.225),q(17.439,.121,1.225),q(17.439,.121,2.376),q(12.838,.121,2.376)])
}

function cardDesk(f,pot){
  const {post,k,q}=f
  // The offset back wall leaves a short shaded return by the two pots.
  const e=edge(f,[0,-7.121],[18.47,-7.121])
  e.bar(9.971,18.481,0,3.361,cream,.127,-.131)
  e.bar(10.811,17.482,1.208,2.366,purple,.097,.006)
  for(const y of [1.142,2.377]){
    post(14.108,-7.061,6.628,.055,y,y+.058,0xffecb8,milk,0,true)
    f.diffuser(14.108,-7.013,y,.987,.104,3.756,2.056,.684)
  }
  shield(e,11.795,1.974,.264,.13)
  e.sign(11.026,12.609,1.367,1.663,'香港中文大學（深圳）','The Chinese University of Hong Kong, Shenzhen',
    {fg:'#fff5db',serif:true},.163)
  campusPicture(e)
  e.bar(10.892,17.47,.067,.811,oak,.583,.009)
  e.bar(10.841,17.522,.794,.856,0xdfc198,.641,.011,0xecd0a8)
  for(let i=0;i<14;i++){
    const x=10.923+i*.466
    e.panel(x,x+.44,.126,.771,milk,.596)
    e.bar(x+(i%2?.042:.378),x+(i%2?.064:.398),.383,.565,steel,.032,.602)
  }
  for(const x of [11.28,14.51,16.27]){
    column(f,x,-6.789,.086,.858,.976,0x786d5a,9,.122)
    for(let i=0;i<7;i++){
      const a=i*2.39
      beam(k,q(x,-6.789,.959),q(x+.154*Math.sin(a),-6.79+.12*Math.cos(a),1.109+i*.022),.023,.014,0x437040,.089,.026)
    }
  }
  pot(f,10.308,-6.597)
  for(let j=0;j<5;j++)post(10.194+j*.045,-6.534,.063,.066,.815+.013*j,.89+.013*j,red)
  // Five work places share a deep writing top. Larger dividers shield
  // the displays. The shorter white end stop faces the camera in 134r.
  const N=5,L=11.49,W=1.183
  post(L+W*N/2,-4.72,W*N,.804,.742,.806,ivory,milk)
  for(let j=0;j<=N;j++){
    const x=L+W*j
    post(x,-4.824,.079,1.082,.036,.763,milk)
    post(x+.112,-4.635,.051,.837,.205,1.341,purple)
    post(x+.112,-4.233,.051,.125,.205,1.203,purple)
    if(j===N)continue
    const face=edge(f,[x+.083,-5.045],[x+.083,-4.23])
    shield(face,.399,1.139,.094,.044)
    face.sign(.198,.672,.934,1.026,'香港中文大學（深圳）','',{fg:'#fff4dd',serif:true},.074)
    post(x+W*.55,-4.521,W-.089,.073,.806,1.104,purple)
    post(x+W*.55,-4.828,.283,.155,.811,.866,metal)
    post(x+W*.55,-4.984,.438,.056,.937,1.264,frame)
    chair(f,x+.623,-5.626,pi,0x6f7372)
    roundSeat(f,x+.687,-3.906,violet)
  }
  post(L,-4.722,.064,.766,.018,.917,ivory)
  const far=edge(f,[18.465,-6.997],[18.465,-.085])
  far.bar(.133,1.189,.041,2.413,ivory,.092,-.089)
  far.bar(2.859,3.969,.041,2.169,ivory,.086,-.081)
  far.bar(3.587,3.757,1.015,1.064,metal,.058,.008)
  far.panel(3.181,3.602,2.236,2.366,0x913639,.019)
  far.bar(4.081,5.984,.151,.498,maroon,.728,.558)
  for(let i=0;i<2;i++)far.bar(4.111+.947*i,5.034+.947*i,.483,.929,red,.324,.531)
  for(const x of [16.652,17.514])far.l.post(5.092,18.47-x,.054,1.936,.012,.168,metal)
  chair(f,17.634,-3.596,pi/2,red)
  pot(f,17.811,-.613)
  pot(f,16.208,-.383)
  post(17.811,-.613,.051,.051,.304,1.601,0x674c35)
  for(let j=0;j<9;j++){
    const a=2.399*j
    spray(f,17.811+.223*Math.sin(a),-.613+.209*Math.cos(a),1.103+j*.088,.786,.636,
      j%2?0x3a5d35:0x476a40,a,.524)
  }
  // Roller blind by the door. Keep the glass leaves and their swing clear.
  for(let i=0;i<36;i++)post(16.016,-.139,1.983,.042,.041+i*.087,.123+i*.087,0xdecfae,cream)
  const exit=edge(f,[16.521,-.208],[15.667,-.208])
  exit.sign(.105,.77,2.753,2.987,'安全出口','EXIT',{fg:'#ecf3e5',bg:'#376657'},.02)
  for(const x of [12.556,15.082,17.447]){
    post(x,-3.333,.164,.582,3.356,3.404,frame,metal,0,true)
    for(let j=0;j<9;j++)post(x,-3.593+j*.064,.182,.02,3.334,3.362,metal,metal,0,true)
  }
  column(f,11.252,-4.213,.092,3.197,3.378,milk,9,.149,true)
  column(f,11.252,-4.213,.067,3.139,3.236,dark,9,.074,true)
}

export function publicOffice(f,panes,pot){
  const {k,q}=f
  counterWindows(f,panes)
  officeEdge(f,panes,pot)
  waiting(f)
  festival(f)
  cardDesk(f,pot)
  const foyer=q(14.051,-2.452)
  k.passage('Campus cards · both sides of writing island',q(14.051,2.228,-.027),q(14.051,1.091),foyer,
    q(15.645,-2.452),q(15.645,-3.24))
  k.passage('Campus cards · down the aisle',foyer,q(12.046,-2.452),q(11.187,-3.021))
  k.passage('Campus cards · shared lobby',foyer,q(10.564,-2.452),q(9.046,-4.086),
    q(9.043,-7.741),q(8.469,-7.741))
  k.passage('CITIC · service desk and waiting',q(9.046,-4.086),q(7.366,-4.459),q(4.84,-4.281),
    q(3.292,-4.203),q(1.36,-4.462),q(1.365,-1.203))
  k.passage('CITIC · waiting area',q(9.046,-4.086),q(8.821,-3.905),q(8.515,-2.816))
  k.flush('Card Services and CITIC · counters, roller blind, New Year display and public lobby')
}
