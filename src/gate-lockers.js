// Three yellow locker banks to the left of the gateway, in front of the
// court planting. The pale wraps and screen positions are visible in 189f.
// The artwork is an original campus graphic, not the photographed advert.
import {site,pi,signs} from './site.js'
import {beam} from './spatial.js'
import {groundcover} from './border.js'
import {gateLevel} from './stone-gate.js'

const yellow=0xeda931,lid=0xf5ce57,metal=0xab9275,dark=0x383947
function wrap(c,w,h){
  const fade=c.createLinearGradient(0,0,0,h)
  fade.addColorStop(0,'#b5d6e8');fade.addColorStop(.6,'#dbe6ee');fade.addColorStop(1,'#e9dae0')
  c.fillStyle=fade;c.fillRect(0,0,w,h)
  // A little runner seen through the joints between the cabinet doors.
  c.save();c.translate(540,227);c.lineCap='round'
  c.fillStyle='#634243';c.beginPath();c.arc(39,-94,28,0,2*pi);c.fill()
  const line=(color,stroke,...pts)=>{
    c.strokeStyle=color;c.lineWidth=stroke;c.beginPath()
    for(const [x,y] of pts)c.lineTo(x,y)
    c.stroke()
  }
  line('#3e4265',26,[-9,13],[-71,65],[-139,56])
  line('#42364d',32,[4,19],[54,54],[11,142])
  line('#e89c7f',16,[44,-51],[88,-18],[137,-58])
  line('#a75342',56,[25,-49],[-7,11])
  line('#eb9568',36,[19,-53],[-28,-30])
  line('#e89c7f',15,[-21,-32],[-66,-24],[-82,7])
  line('#845244',13,[9,148],[44,154]);line('#605056',14,[-137,56],[-139,84])
  c.restore()
  c.fillStyle='#4c464e';c.font='900 51px "PingFang SC",sans-serif'
  c.fillText('上园北门',39,245)
  c.fillText('外卖取餐',39,307)
  c.fillStyle='#635961';c.font='bold 17px Arial';c.fillText('UPPER CAMPUS    /    PICKUP',42,341)
  c.fillStyle='#866765';c.font='700 21px Arial';c.fillText('NORTH GATE',40,44)
  for(let i=0;i<4;i++){
    c.fillStyle=['#c26053','#e5af45','#755b66','#52778d'][i]
    c.fillRect(552+i*35,31,24,9)
  }
}
export function mealLockers(g){
  const {k}=g
  const a=-1.325,grid=[...g.p(-10.836,.417),g.angle+a]
  const s=site(k,grid,gateLevel),{post,panel}=s
  const print=k.art.illustration('Upper Gate · meal lockers',768,424,wrap)
  k.art.area('Upper Gate · meal lockers')
  // The cabinets rest on an independent low plinth. The shallow overhang
  // and canopy leave a passage around the outside pier.
  post(4.522,-.271,9.407,1.083,-1.272,.404,0x8c877e,0xbebaa9)
  s.patch(4.499,-.293,9.44,1.079,'granite',.416)
  for(let i=0;i<3;i++){
    const x=1.508+3.015*i
    post(x,-.321,2.985,.596,.513,2.363,yellow,lid)
    post(x,.002,2.946,.034,.527,2.146,dark)
    print([s.q(x-1.432,.035,.542),s.q(x+1.432,.035,.542),
      s.q(x+1.432,.035,2.127),s.q(x-1.432,.035,2.127)])
    const X=x-1.433
    for(let j=0;j<6;j++)for(let n=0;n<6;n++){
      const u=X+j*.478,b=.542+n*.264
      panel([u,.044],[u+.011,.044],b,b+.266,0x777779)
      panel([u,.044],[u+.478,.044],b,b+.009,0x7b7778)
      post(u+.414,.059,.047,.016,b+.091,b+.127,0x9b9495)
    }
    post(x-.915,.061,.282,.071,1.446,1.713,dark)
    panel([x-1.032,.101],[x-.807,.101],1.511,1.676,0x365058)
    post(x-.921,.107,.132,.014,1.568,1.587,0x9badab)
    post(x,0,2.962,.137,2.126,2.346,lid,0xffdb58)
    for(let j=-1;j<=1;j++){
      const u=x+.946*j
      post(u-.355,.087,.076,.045,2.184,2.287,0x603f25)
      s.sign([u-.249,.092],[u+.39,.092],2.166,2.307,'美团外卖柜','',{fg:'#402f1e',font:'800'})
      post(u,.086,.139,.035,2.132,2.159,0xe6e2cc)
    }
    for(const j of signs){
      post(x+j*1.474,-.311,.051,.703,.412,2.584,yellow,lid)
      post(x+j*1.242,-.125,.096,.197,.333,.603,metal)
      beam(k,s.q(x+j*1.379,.016,2.288),s.q(x+j*1.379,.241,2.617),.055,.051,yellow)
    }
    post(x,-.132,3.022,.974,2.58,2.655,0xbb822c,yellow,0,true)
    post(x,.319,2.997,.113,2.562,2.633,lid)
  }
  for(let j=0;j<5;j++)groundcover(g,-12.318+.322*j,.264-j*1.55,1.361,1.341,.862,12,-.11)
  const walk=[[-11.546,.866],[-10.751,3.577],[-6.823,3.354],[-6.861,-9.486],[-8.873,-9.261]]
  g.fill(walk,'granite',.283)
  g.fill([[-11.107,.816],[-6.636,1.446],[-6.642,-9.046],[-8.675,-8.964]],'paving',.297)
  g.kerb([-10.727,1.457],[-6.424,1.451],.116,.089,.293,0xb9b5ab)
  k.flush('Upper Gate · three meal locker banks and yellow canopies')
}
