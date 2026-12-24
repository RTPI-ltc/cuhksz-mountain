// Lakeview Terrace / Wanghulou. The flared collars, floating discs,
// gabled window seats and bevelled light box are from panorama 150.
// The directory and the older panorama describe different stall lineups.
import {handoff} from './handoff.js'
import {pi,signs,arc} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {pebble} from './residences.js'
import {chair,mealTable,roundDining,leafyDivider} from './hall-furniture.js'
import {hotLine,queue,returnTrolley} from './food-hall.js'
import {register} from './retail-counter.js'
const grey=0x888883,white=0xfff9ec,pearl=0xebe8df,wood=0xb3885d,oak=0xdbb581
const steel=0x434347,dark=0x24262a,gold=0xcc9b55,glow=0xfffdec
const lineX=-14.46,pitch=5.366,first=-14.192
const stalls=[
  ['淮南风味','HUAINAN',18],['异国风味','EXOTIC CUISINE'],['饺饺好运','FORTUNE DUMPLINGS',3],
  ['西式扒餐','À LA CARTE'],['鲜焖三味','BRAISED CHICKEN',19],['顺德干蒸','SHUNDE SIU MAI',17],
  ['红荔村','HONGLICUN',16]
]
function crystal(ctx,w,h){
  ctx.fillStyle='#e3d8c6';ctx.fillRect(0,0,w,h)
  for(let j=0;j<22;j++){
    const u=j*w/22,r=w/22
    const g=ctx.createLinearGradient(u,0,u+r*.53,h)
    g.addColorStop(0,'#fffdf8');g.addColorStop(.57,'#fffbf5');g.addColorStop(1,'#d1bda3')
    ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(u-r*.4,0);ctx.lineTo(u+r*.6,0)
    ctx.lineTo(u+r*.1,h);ctx.closePath();ctx.fill()
  }
}
function fascia(f,w,zh,en,h=3.522){
  const {post,k,q}=f
  const L=-w/2,R=w/2,l=.262
  post(0,.233,w,.543,2.294,2.649,pearl,milk,0,true)
  post(0,.489,w,.076,2.56,h-.072,0xe1d2bf)
  post(0,.481,w,.185,h-.089,h,0x70553e,wood,0,true)
  post(0,.412,w-.013,.102,2.264,2.303,glow,milk,0,true)
  f.diffuser(0,.568,2.253,w-.251,.121,3.986,2.039,1.23)
  const mark=k.art.illustration('Wanghulou · folded lightbox',768,112,crystal)
  mark([q(L,.538,2.523),q(R,.538,2.523),q(R,.538,h-.084),q(L,.538,h-.084)])
  const e=edge(f,[L,0],[R,0])
  e.sign(l,w-l,2.597,h-.126,zh+'  '+en,'',{fg:'#5a6685',font:'700'},.555)
  post(0,.547,w,.073,2.484,2.526,0xa16d4b)
  post(0,.541,w,.032,h-.098,h-.069,0xeccc93)
}
function steamers(f,w,h){
  const {post}=f
  for(let j=0;j<6;j++){
    const x=-1.807+.628*j
    post(x,-.265,.529,.512,h,h+.053,metal)
    for(let i=0;i<1+(j%3);i++){
      const y=h+.052+.128*i
      column(f,x,-.21,.204,y,y+.131,oak,11)
      column(f,x,-.21,.209,y+.089,y+.126,wood,11)
      f.base(arc(x,-.21,.204,.204,0,pi*2,11),y+.121,y+.133,0xd2ac6c)
      if(i===j%3)for(const d of signs)for(const k of signs)
        column(f,x+.078*d,-.218+.078*k,.053,y+.126,y+.191,0xffcf6d,6,.045)
    }
  }
}
function kitchen(s,panes){
  const {post,q,k}=s
  post(-19.016,1.911,4.238,37.678,-.077,4.63,cream)
  for(const j of signs)post(-17.714,1.912+18.766*j,7.329,.27,-.017,4.624,cream)
  post(-16.115,1.921,4.671,37.709,3.519,4.754,pearl,milk,0,true)
  for(const [j,[name,sub,n]] of stalls.entries()){
    const z=first+j*pitch
    const f=room(s,lineX,z,-pi/2)
    hotLine(f,0,0,0,'',pitch,3.532,'lake',panes,n===3||n===17?steamers:null,n)
    fascia(f,pitch,name,sub)
    f.post(0,.239,pitch-.041,.145,.102,.931,0xac895d)
    for(let i=0;i<42;i++)f.post(-2.592+.127*i,.336,.069,.054,.136,.903,0x825d3a)
    for(const d of signs){
      f.post(d*1.049,-.637,.521,.112,1.652,2.032,steel)
      f.post(d*1.048,-.571,.464,.019,1.689,2.001,0xeaf2f3)
      for(let i=0;i<3;i++)f.post(d*1.049-.045,-.556,.277,.017,1.73+i*.071,1.75+i*.071,0x628174)
    }
    if(j%2===0){
      for(const d of signs)queue(f,[[1.658*d,.633],[1.658*d,2.387]],dark)
    }
    if(n)k.passage('Lakeview · window '+n,q(-11.233,22.931),q(-11.233,z),q(lineX+.836,z))
  }
  // A separate chilled yogurt kiosk stands against the screen next to
  // the café instead of extending the kitchen across a public doorway.
  const f=room(s,9.043,12.46,pi/2)
  const pink=0xd9858e
  post(11.897,14.676,1.388,9.036,.011,4.318,0xe8dccb)
  for(const z of [10.198,14.654,19.07])post(10.201,z,2.316,.089,.024,3.641,cream)
  for(const [i,a] of ['乐悠格','减脂轻食'].entries()){
    const z=4.392*i
    const t=room(f,z,0)
    t.post(0,-.362,4.378,.894,.056,.937,i?0x769b7e:pink)
    t.post(0,-.362,4.398,1.023,.937,1.042,white)
    t.post(0,.019,4.396,.19,2.211,3.541,i?0x608f6c:pink)
    t.post(0,.124,4.386,.039,2.243,2.319,white)
    for(const d of signs)t.post(d*2.141,-.013,.076,.139,1.034,2.272,bronze)
    const e=edge(t,[-2.176,0],[2.176,0])
    e.sign(.289,4.078,2.463,3.298,a,i?'LIGHT MEALS':'YOGURT',{fg:'#fffde8'},.128)
    if(!i)handoff(t,15,.027,.007,1.042)
    register(t,1.438,-.37,1.042)
    t.post(0,-1.852,4.322,.528,.059,.907,oak)
    t.post(0,-1.853,4.353,.581,.897,.969,white)
    for(let j=0;j<3;j++){
      const x=-1.347+j*1.318
      t.post(x,-2.048,.996,.071,1.771,2.313,white)
      t.post(x,-2.002,.932,.019,1.805,1.889,i?0x54836b:pink)
      for(let b=0;b<4;b++){
        const u=x+(b-1.5)*.216
        t.post(u,-2.002,.166,.027,1.939,2.127,[0xffb47e,0xc28462,0x9aa85d,0xf0c58f][b])
        t.post(u,-2.002,.122,.024,2.154,2.177,0x724833)
        column(t,u,-1.745,.079,.969,1.32,0xe6ba98,8)
        column(t,u,-1.745,.084,1.31,1.36,i?0x587a56:0xb97378,8)
      }
    }
    t.post(0,-.877,4.356,1.869,2.554,3.551,white,milk,0,true)
    t.diffuser(0,-.926,2.54,3.711,.19,3.943,2.193,1.003)
    for(let j=0;j<7;j++){
      const x=-1.655+j*.363
      if(i)t.post(x,-.263,.298,.349,1.047,1.162,0xafbe98,0x76953e)
      else{
        column(t,x,-.239,.073,1.051,1.221,j%2?0xd48473:0x879b7a,8,.098)
        column(t,x,-.239,.106,1.219,1.237,white,8)
        t.post(x,-.239,.021,.021,1.231,1.341,0x865239)
      }
    }
    t.diffuser(0,.147,2.24,4.36,.087,3.551,2.071,.801)
  }
  k.passage('Lakeview · yogurt counter',q(-2.027,22.572),q(5.987,22.572),q(5.987,12.46),q(8.156,12.46))
  k.passage('Lakeview · main cross aisle',q(-11.233,22.931),q(-11.233,-4.266),q(23.057,-4.266))
}
const bronze=0xb88a52,cream=0xe5e0d7
function island(s,panes){
  const {post}=s
  // Leave the rear kitchen doors and the extraction hoods in front of the island core.
  post(1.227,-22.674,12.343,3.43,.021,3.637,pearl)
  for(const [i,[a,b]] of [['阿莲家','ALIANHOME'],['菌粉家','MUSHROOMS'],['特色面食','NOODLES']].entries()){
    const x=-3.454+4.714*i,z=-18.623-.849*Math.abs(i-1)
    const f=room(s,x,z,(1-i)*.332)
    hotLine(f,0,0,0,'',4.729,3.532,'lake',panes)
    fascia(f,4.801,a,b)
    if(i<2)queue(f,[[-1.993,.799],[1.952,.799]],dark)
    f.post(0,-.524,4.717,2.449,3.523,3.747,0x7d7775,milk,0,true)
  }
  for(const i of signs){
    const x=1.255+i*6.911
    post(x,-22.692,.381,3.852,.001,3.728,0xa89c87)
    post(x,-22.654,.492,3.827,2.524,3.438,milk)
  }
  post(1.245,-24.477,14.18,.458,.005,3.693,cream)
}
// Window bays, with their illuminated house-shaped reveals.
function bay(s,z,solid){
  const f=room(s,25.646,z,pi/2),{post,q,k}=f
  const w=1.424,side=2.019,H=2.894
  for(const m of signs){
    post(m*w,0,.076,1.313,.02,side,milk)
    for(const y of signs){
      beam(k,q(m*w,y*.635,side),q(0,y*.635,H),.09,.083,y>0?0x594c39:wood)
    }
    for(const i of signs)k.quad(q(0,i*.644,H),q(m*w,i*.644,side),q(m*w,i*.644,side-.045),q(0,i*.644,H-.045),white)
    k.quad(q(0,-.644,H-.061),q(m*w,-.644,side-.061),q(m*w,.644,side-.061),q(0,.644,H-.061),pearl)
    post(m*w,.649,.062,.061,.008,side+.017,wood)
  }
  if(solid){
    f.panel([-w,-.631],[w,-.631],.076,side,pearl)
    k.triangle(q(-w,-.631,side),q(w,-.631,side),q(0,-.631,H),pearl)
  }
  post(0,0,.021,.021,2.283,H,bronze)
  column(f,0,0,.189,2.153,2.279,0xd7ad51,9,.082)
  post(0,0,2.789,.763,.873,.936,wood,oak)
  for(const i of signs){
    post(.718*i,0,.086,.461,.026,.873,black)
    const p=room(f,.702*i,.633,0,.169)
    for(const d of signs)for(const h of signs)post(.703*i+.176*d,.641+.16*h,.043,.046,.009,.203,wood)
    chair(p,0,0,0,oak,true)
  }
  f.diffuser(0,0,2.158,.188,.191,2.557,1.816,.425)
}
const black=0x333031

// A tapered transition to a flared, swept rim, with a dark ventilation
// slot just below the canopy. The collar is intentionally a single skin.
function treeColumn(s,x,z){
  const {k,q}=s
  column(s,x,z,.471,0,3.452,pearl,16)
  const profile=[[.471,2.389],[.539,2.789],[.809,3.147],[1.211,3.427],
    [1.846,3.593],[2.261,3.628],[2.302,3.719],[1.61,3.774],[.45,3.963]]
  for(let j=1;j<profile.length;j++){
    const [a,h]=profile[j-1],[b,t]=profile[j]
    column(s,x,z,a,h,t,j===6?0xf8f7ef:white,20,b)
  }
  for(const [i,[dx,dz,c]] of [[-.211,.43,0xa32629],[.22,.443,0xb32328],[.026,.555,0xd3992a],[0,.411,0x207343]].entries())
    pebble(s,x+dx,z+dz,2.207+(i===3?.152:i===2?-.148:0),.144,.136,.146,c,0,0,7)
}
function ceiling(s){
  const {post}=s,H=4.297
  post(2.281,-.635,47.367,58.722,H,4.585,dark,frame,0,true)
  post(-.291,-31.247,25.623,5.644,H,4.725,dark,frame,0,true)
  // A raft of acoustic circles above the round counter.
  for(let i=0;i<6;i++)for(let j=0;j<7;j++){
    const x=-13.421+j*4.276,z=-26.421+3.11*i
    const r=1.098+.378*(1+Math.cos(2.452*i+1.829*j))*.5,h=3.817+.091*Math.cos(i*4+j)
    s.base(arc(x,z,r,r,0,pi*2,13),h,h+.13,pearl,white,true)
    post(x,z,.033,.033,h+.094,H,metal)
  }
  for(const [x,z,w,d] of [[.427,7.544,30.271,38.43],[19.852,-12.661,11.91,32.318],
    [-17.925,23.461,6.54,7.107],[-1.711,-31.766,21.13,4.268]]){
    const n=Math.max(2,Math.floor(w/.246))
    for(let j=0;j<n;j++)post(x+w*((j+.5)/n-.5),z,.126,d,3.949,4.188,0xd4cebd,milk,0,true)
  }
  for(let i=0;i<7;i++)for(let j=0;j<9;j++){
    const x=-17.291+6.641*i,z=-26.873+6.377*j
    if((i===0&&z<20)||(x>12&&z>6))continue
    const h=i<5&&z< -11?3.648:3.866
    post(x,z,.312,2.799,h,h+.072,0xe2d9c5,white,0,true)
    s.diffuser(x,z,h-.022,.237,2.625,5.312,3.441,.99)
    column(s,x+1.348,z+.278,.183,h+.064,h+.172,metal,8)
    s.base(arc(x+1.348,z+.278,.147,.147,0,pi*2,8),h+.044,h+.074,frame,grey,true)
  }
  for(const z of [-7.891,3.114,13.14]){
    for(const x of [-13.133,-7.087,-1.043,5.002]){
      post(x,z,5.877,4.321,3.766,3.981,pearl,milk,0,true)
      post(x,z-2.02,5.722,.106,3.741,3.768,glow,white,0,true)
    }
  }
}
function tissue(f,x,z){
  f.post(x,z,.223,.138,.771,.868,0xdfb574,milk)
  f.post(x,z,.073,.019,.866,.914,white)
}
function capsule(s,x,z,a=0,count=5){
  const f=room(s,x,z,a),{post}=f,w=count*.632+.16
  s.k.span?.(s,'dining',x,z,w+.793,1.941,a)
  post(0,0,w,.866,.717,.777,white,white,0,true)
  for(const j of signs){
    f.base(arc(j*w/2,0,.434,.434,0,pi*2,12),.716,.776,white,white,true)
    const u=j*(w*.5-.271)
    for(const z of signs)post(u,.316*z,.049,.056,.013,.722,frame)
    post(u,0,.059,.716,.006,.046,steel)
    for(let i=0;i<count;i++){
      const x=(i-(count-1)*.5)*.635
      chair(f,x,.68*j,j===1?0:pi+.03,white,true)
      post(x+.261,j*.355,.089,.081,.777,.781,0x754f86)
    }
  }
  tissue(f,-.27,.01)
  const g=f.q
  for(let i=-1;i<2;i++){
    const x=.64*i+.238
    f.k.quad(g(x-.024,-.415,.779),g(x+.274,-.003,.779),g(x+.283,.003,.779),g(x+.014,-.412,.779),0xc4bcab)
    f.k.quad(g(x+.274,0,.779),g(x+.057,.412,.779),g(x+.086,.413,.779),g(x+.283,0,.779),0xc4bcab)
  }
}
function tables(s){
  // Planters behind the occupied seats separate picking up from lingering.
  for(let i=0;i<6;i++){
    const z=[-13.331,-8.443,-.433,4.555,9.544,14.531][i]
    const g=room(s,-8.948,z,pi/2)
    leafyDivider(g,0,0,4.098,.512)
    for(const r of signs)mealTable(s,-7.25,z+r*1.013,white,white,pi/2,2)
  }
  for(const x of [-3.51,4.296]){
    for(const z of [-11.645,.441,9.672,17.958]){
      if(x>4&&z>7)continue
      treeColumn(s,x,z)
      leafyDivider(s,x,z,1.572,1.357)
      if(z> -9&&z<17)for(const j of signs)capsule(s,x,z+j*2.356,pi/2,3)
    }
  }
  for(const z of [-11.665,-.93,7.482,16.197]){
    if(z<2){
      treeColumn(s,15.596,z)
      leafyDivider(s,15.596,z,1.866,1.519)
    }
    for(const x of [9.201,11.957,18.641,21.363]){
      if(z>2||(z< -10&&x<10))continue
      mealTable(s,x,z,0xe0d8bd,white,pi/2,3)
    }
    if(z>3)for(const x of [-.291,2.798])mealTable(s,x,z,oak,white,0,3)
  }
  for(const z of [-26.782,-23.638,-20.351,-17.059,-14.118]){
    for(const x of [11.369,14.686,17.93,21.047])
      mealTable(s,x,z,white,white,0,2)
  }
  for(const x of [-8.09,-4.347,-.273,3.768,7.195]){
    for(const z of [-32.484,-28.467])mealTable(s,x,z,oak,white,.008,3)
  }
  for(const x of [9.491,12.745,16.318,19.517,22.381]){
    for(const z of [3.561,-7.189])roundDining(s,x,z,white,.057,'rice')
  }
  for(const x of [-17.751,-14.39,-11.233])for(const z of [-26.936,-23.444,-20.392])mealTable(s,x,z,white,white,0,3)
  // The gables sit immediately inside the full-height eastern windows.
  for(const z of [-27.459,-24.442,-21.425,-18.408,-15.392,-12.375,-9.358,-.455,2.564])bay(s,z,z===-15.392||z===2.564)
  // Filling island at the end of the long tables.
  s.post(8.011,-10.885,3.891,1.17,.034,.967,oak)
  s.post(8.011,-10.885,4.149,1.361,.967,1.062,pearl,white)
  for(const x of [6.714,7.341,8.957]){
    column(s,x,-10.901,.249,1.072,1.657,0x8a8c90,9)
    column(s,x,-10.901,.273,1.647,1.731,metal,9,.163)
    s.post(x,-10.595,.051,.147,1.214,1.307,steel)
  }
  returnTrolley(s,-20.382,23.713,pi/2)
  returnTrolley(s,-19.772,25.48,pi/2)
}
export function lakeview(a,panes){
  const s=room(a,777,-91),{k,q}=s
  k.art.area('Lakeview Terrace',0.52)
  kitchen(s,panes)
  island(s,panes)
  ceiling(s)
  tables(s)
  k.passage('Lakeview · lakeside tables',q(-11.233,-4.266),q(-11.233,-16.41),
    q(-8.337,-17.792),q(-6.881,-26.286),q(-6.526,-31.312))
  k.flush('Lakeview Terrace · flared columns, folded light boxes and gabled window seats')
}
