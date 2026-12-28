// Lakeview Terrace / Wanghulou. The flared collars, floating discs,
// gabled window seats and bevelled light box are from panorama 150.
// The directory and the older panorama describe different stall lineups.
import {handoff} from './handoff.js'
import {pi,signs,arc} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {column} from './spatial.js'
import {lakeFurnishings} from './lake-room.js'
import {lakeCeiling} from './lake-lights.js'
import {hotLine,queue,returnTrolley} from './food-hall.js'
import {register} from './retail-counter.js'
const white=0xfff9ec,pearl=0xebe8df,wood=0xb3885d,oak=0xdbb581
const steel=0x434347,dark=0x24262a,glow=0xfffdec
const lineX=-9.572,pitch=5.759,first=-14.211,lane=-6.674
const stalls=[
  ['淮南风味','HUAINAN',18],['异国风味','EXOTIC CUISINE'],['饺饺好运','FORTUNE DUMPLINGS',3],
  ['食肉多拼','À LA CARTE'],['鲜焖三味','BRAISED CHICKEN',19],['顺德干蒸','SHUNDE SIU MAI',17],
  ['红荔村','HONGLICUN',16]
]
// Each fold catches light on just one side. Lettering is fitted to the
// usable width, leaving a band of the fluted diffuser above and below.
function crystal(c,w,h){
  for(let j=0;j<22;j++){
    const d=w/22,u=d*j
    const g=c.createLinearGradient(u,0,u+d,0)
    g.addColorStop(0,'#fffdf4');g.addColorStop(.86,'#aca8b0');g.addColorStop(1,'#d0cad1')
    c.fillStyle=g;c.fillRect(u,0,d+1,h)
    c.fillStyle=j%2?'#ebe7dc':'#f9f4e8'
    c.beginPath();c.moveTo(u,h);c.lineTo(u+d*.84,0);c.lineTo(u+d,h);c.closePath();c.fill()
  }
  const shadow=c.createLinearGradient(0,0,0,h)
  shadow.addColorStop(0,'rgba(70,50,43,.34)')
  shadow.addColorStop(.11,'rgba(69,60,54,.09)')
  shadow.addColorStop(1,'rgba(108,129,190,.12)')
  c.fillStyle=shadow;c.fillRect(0,0,w,h)
}
function fascia(f,w,zh,en,h=3.433,shift=0){
  const {post,k,q}=f,L=-w*.5,R=-L
  post(0,.233,w,.543,2.329,2.649,pearl,milk,0,true)
  post(0,.489,w,.076,2.466,h-.072,0xe1d2bf)
  post(0,.481,w,.194,h-.111,h,0x644736,wood,0,true)
  post(0,.412,w-.013,.102,2.312,2.337,glow,milk,0,true)
  f.diffuser(0,.535,2.295,w-.236,.123,3.766,2.226,1.021)
  const mark=k.art.illustration('Wanghulou · folded lightbox',768,112,crystal)
  mark([q(L,.538,2.356),q(R,.538,2.356),q(R,.538,h-.108),q(L,.538,h-.108)])
  const e=edge(f,[L,0],[R,0]),l=.568+Math.abs(shift)
  e.sign(l+shift,w-l+shift,2.539,h-.321,zh+'  '+en,'',{fg:'#fcfbff',halo:'#706c99',font:'600'},.552)
  post(0,.547,w,.073,2.321,2.365,0x986d51)
  post(0,.541,w,.032,h-.111,h-.082,0xf9e6c7)
}
function storeDoor(s){
  const f=room(s,lineX,.447,-pi/2),{post}=f
  post(0,.528,1.531,.265,.022,2.337,0xd5c7aa)
  post(.132,.674,1.048,.041,.022,2.197,0x564d43)
  post(.132,.698,.982,.024,.044,2.169,0x9c8d7b)
  post(.009,.712,.374,.031,1.108,1.827,steel)
  f.panel([-.147,.73],[.163,.73],1.142,1.785,'glass',0xbdcde3)
  post(.534,.758,.05,.072,.851,1.337,steel)
  f.sign([-.219,.724],[.437,.724],1.874,2.052,'员工通道','',{fg:'#b63b3b',bg:'#f6f1e5'})
  post(-.589,.68,.32,.048,1.142,2.136,white)
  for(let j=0;j<7;j++)post(-.583,.708,.246,.011,1.897-j*.111,1.913-j*.111,j?metal:0xab3425)
}
function imageMenu(f,x,j){
  const {q,post,k}=f
  post(x,.329,1.208,.074,1.761,2.129,steel)
  const board=k.art.illustration('Lakeview · window menu '+j,348,110,(c,w,h)=>{
    c.fillStyle='#f8f4df';c.fillRect(0,0,w,h)
    c.fillStyle=j%2?'#4c784c':'#ba583b';c.fillRect(0,0,w,8)
    for(let i=0;i<3;i++){
      const x=i*116
      c.fillStyle='#77715c';c.fillRect(x+6,26,41,5);c.fillRect(x+6,37,31,3)
      c.fillStyle='#a3382a';c.fillRect(x+6,75,28,6)
      c.fillStyle='#dfd5b0';c.beginPath();c.arc(x+81,56,32,0,pi*2);c.fill()
      for(let b=0;b<21;b++){
        const r=Math.sqrt(b)*4.87,a=b*2.39
        c.fillStyle=['#c48327','#914529','#8d9b45','#fff5bb'][(b+i*2+j)%4]
        c.beginPath();c.arc(x+81+r*Math.cos(a),56+r*Math.sin(a),6,0,pi*2);c.fill()
      }
    }
  })
  board([q(x-.586,.369,1.784),q(x+.586,.369,1.784),q(x+.586,.369,2.109),q(x-.586,.369,2.109)])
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
  // The kitchen depth and circulation behind the serving windows are
  // approximate. Leave an uninterrupted public aisle in front of it.
  const z0=first+pitch*3,D=7*pitch
  post(-23.535,z0,23.467,D,.003,4.379,cream)
  for(const j of signs){
    const z=z0+j*(D*.5-.055)
    post(lineX-1.12,z,2.337,.113,.004,4.388,cream)
    s.panel([-35.204,z+.068*j],[-11.372,z+.068*j],.083,1.135,'limestone',0xf2eadf)
  }
  post(lineX-.991,z0,3.23,D,3.423,4.458,pearl,milk,0,true)
  for(const [j,[name,sub,n]] of stalls.entries()){
    const z=first+j*pitch
    const f=room(s,lineX,z,-pi/2)
    hotLine(f,0,0,0,'',pitch,3.532,'lake',panes,n===3||n===17?steamers:null,n)
    fascia(f,pitch,name,sub,3.433,j===2?.013:j===3?-.379:0)
    f.post(0,.239,pitch-.041,.145,.102,.931,0xac895d)
    for(let i=0;i<42;i++)f.post(-2.592+.127*i,.336,.069,.054,.136,.903,0x825d3a)
    imageMenu(f,j%2?1.339:-1.481,j)
    if(j%2===0&&j!==2)for(const d of signs)queue(f,[[1.664*d,.691],[1.664*d,1.937]],dark)
    if(j===2){
      queue(f,[[-1.733,.691],[-1.733,2.075]],dark)
      queue(f,[[1.941,2.403],[1.941,1.041],[3.067,1.041],[3.067,2.081]],dark)
      queue(f,[[.641,1.376],[1.941,1.376]],dark)
    }
    k.art.contact(f,0,.356,pitch+.986,.896,0,.652)
    if(n)k.passage('Lakeview · window '+n,q(lane,27.861),q(lane,z),q(lineX+.836,z))
  }
  storeDoor(s)
  // A separate chilled yogurt kiosk stands against the screen next to
  // the café instead of extending the kitchen across a public doorway.
  const a=room(s,-14.347,4.93),f=room(a,10.236,9.983,pi/2)
  const pink=0xd9858e
  a.post(12.123,12.196,.442,9.036,.011,4.318,0xe8dccb)
  for(const z of [7.721,12.177,16.593])a.post(11.284,z,2.163,.089,.024,3.641,cream)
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
  k.passage('Lakeview · yogurt counter',a.q(-2.027,22.572),a.q(7.673,22.572),a.q(7.673,9.983),a.q(9.348,9.983))
}
const bronze=0xb88a52,cream=0xe5e0d7

// The counter is divided into three tangent bays. The two curved trims
// wrap all the way across them and curve back at each end.
function island(s,panes){
  const {post,k,q}=s,R=11.8,W=4.871,x=.465,z=-18.32-R
  const dt=Math.atan(.5*W/R)*2
  const pt=(a,h,r)=>q(x+r*Math.sin(a),z+r*Math.cos(a),h)
  for(const [i,[a,b]] of [['特色面食','NOODLES'],['阿莲家','ALIAN HOME'],['菌粉家','MUSHROOMS']].entries()){
    const t=(i-1)*dt
    const f=room(s,x+R*Math.sin(t),z+R*Math.cos(t),-t)
    hotLine(f,0,0,0,'',W+.021,3.442,'lake',panes)
    fascia(f,W+.221,a,b,3.431)
    f.post(0,-.524,W,2.429,3.423,3.565,0x7d7775,milk,0,true)
    f.post(0,.199,W-.027,.115,.087,.898,0x785c4c,oak)
    for(let j=0;j<39;j++)f.post((j-19)*.124,.286,.069,.084,.123,.886,0xa88367)
    imageMenu(f,i===2?.49:-.68,2+i)
    if(i===1)for(const d of signs){
      f.post(d*2.271,.191,.337,.523,.013,2.327,0xb5a891)
      f.post(d*2.266,.455,.29,.019,1.141,1.832,0x9a4023)
      f.post(d*2.266,.467,.273,.016,1.235,1.647,0xbf7734)
    }
  }
  // A slim silver fascia catches light above the faceted backlit strip.
  for(let i=0;i<28;i++){
    const a=(i/28-.5)*3*dt,b=((i+1)/28-.5)*3*dt
    for(const [r,h,H,c] of [[12.71,3.419,3.579,0x766857],[12.72,3.569,3.76,0xc6c4bc]]){
      k.quad(pt(a,h,r),pt(b,h,r),pt(b,H,r),pt(a,H,r),c)
      k.quad(pt(a,h,r),pt(b,h,r),pt(b,h,11.02),pt(a,h,11.02),c)
    }
  }
  queue(s,[[-4.831,-18.108],[-2.467,-17.17],[-.955,-17.17],[.826,-17.17],[2.714,-17.17]],0x272324)
  for(const d of signs){
    const xx=x+d*6.887
    post(xx,-22.196,.409,3.641,.021,3.713,0xa89c87)
    post(xx,-22.172,.439,3.634,2.456,3.481,milk)
  }
  post(x,-23.872,14.14,.424,.013,3.729,cream)
  post(x,-22.334,12.92,2.916,.026,3.723,pearl)
}

// Two end counters behind the tree. Only "DEGREES" and "CHA" can be
// read across faces 150f and 150l, so no whole trade name is assumed.
function endCounters(s){
  for(const [i,word] of ['DEGREES','CHA'].entries()){
    const f=room(s,2.66+4.411*i,10.556,pi),{post}=f
    post(0,-.864,4.407,.246,.035,4.088,0xc9c0b4)
    post(0,-.294,4.403,1.316,2.219,3.372,pearl,milk,0,true)
    post(0,-.045,4.406,.729,.086,.959,0x8c735d)
    post(0,-.039,4.408,.883,.962,1.049,white,milk)
    for(let j=-16;j<=16;j++)post(j*.132,.342,.068,.091,.125,.858,0x6b4c39)
    f.panel([-2.179,-.733],[2.179,-.733],.975,2.321,'vitreous',0xe7e1d5)
    for(const j of signs){
      post(j*2.171,0,.08,.684,.488,2.236,pearl)
      post(j*1.496,-.54,.726,.275,1.052,1.51,steel)
      post(j*1.493,-.37,.611,.081,1.217,1.456,0x323037)
      post(j*1.541,-.196,.131,.166,1.052,1.274,white)
    }
    imageMenu(f,-.467,i)
    fascia(f,4.409,'',word,3.078)
    register(f,.995,.098,1.049)
    for(const j of signs)for(let m=0;m<4;m++){
      column(f,j*(m*.142+.159),-.139,.043,1.053,1.221,m%2?0xf1dec4:0x885935,9,.062)
      column(f,j*(m*.142+.159),-.139,.065,1.218,1.231,white,8)
    }
  }
  const g=room(s,-.643,11.427,pi)
  g.post(0,0,2.195,.164,.017,4.01,0x61412c)
  for(let i=-11;i<=11;i++)g.post(.092*i,.107,.052,.066,.054,3.366,i%3?0x9d7455:0xc29373)
  g.post(-.9,.199,.339,.342,.035,2.579,milk)
  g.post(-.9,.384,.305,.031,1.521,1.871,steel)
  g.post(-.9,.402,.261,.018,1.563,1.804,0x87a0af)
  g.post(0,.191,.361,.081,3.244,3.405,0x247952)
  // Wall backing the service island, from the side of the frame.
  s.post(10.636,11.345,3.091,.138,.051,4.101,0xe5dccc)
  s.post(10.003,11.256,.97,.05,1.059,2.113,pearl)
  for(let t=0;t<7;t++)s.post(10.002,11.223,.774,.018,1.937-t*.105,1.961-t*.105,t?steel:0xc47446)
}
export function lakeview(a,panes){
  const b=room(a,777,-91),s=room(b,14.347,-4.93),{k,q}=s
  k.art.area('Lakeview Terrace',.612)
  k.art.sheen('lakeTravertine',4.048,0xffe8c1,.226,1.497)
  // Step the stone finish around the tea restaurant, leaving the doors
  // and the return windows on the same 1F slab.
  // A small angle between the flooring and the ceiling is visible
  // in face D. Transform texture coordinates, not the slab outline.
  const paving=room(s,.06275,-5.76534,-.04051)
  const floor=[[-35.527,-24.613],[12.177,-24.613],[12.177,11.583],[-1.876,11.583],
    [-1.876,32.656],[-35.527,32.656]]
  k.art.floor('lakeTravertine',floor.map(p=>q(...p,.018)),floor.map(p=>paving.uv(s.p(...p))),0xfff7ea)
  kitchen(s,panes)
  island(s,panes)
  endCounters(s)
  returnTrolley(b,-20.382,23.713,pi/2)
  returnTrolley(b,-19.772,25.48,pi/2)
  lakeCeiling(s)
  lakeFurnishings(s)
  k.passage('Lakeview · main cross aisle',q(lane,27.861),q(lane,-5.819),q(0,-5.819),
    q(8.769,-5.819),q(8.769,8.592),q(11.051,8.592))
  k.passage('Lakeview · centre aisle',q(0,-5.819),q(.17,-6.064),q(.17,-15.762))
  k.passage('Lakeview · window seats',q(8.769,-5.819),q(8.769,-3.186))
  k.passage('Lakeview · lakeside tables',q(lane,-5.819),q(lane,-15.745),
    q(-9.033,-17.513),q(-11.374,-19.723),q(-11.374,-26.427))
  k.flush('Lakeview Terrace · flared columns, folded light boxes and gabled window seats')
}
