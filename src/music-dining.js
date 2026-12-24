// The dining floor fits the same asymmetric outline as the terraced hall.
// The roof above it is split in three and continues around the rounded end.
// Venue and cuisines follow the CUHK(SZ) directory. The tables, serving
// sequence and musical details are an interpretation, see docs/dining.md.
import {pi,signs} from './site.js'
import {frame,milk,edge} from './envelope.js'
import {column} from './spatial.js'
import {room} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {pivot,entranceGlass} from './teaching-halls.js'
import {hotLine,aircon,queue,returnTrolley} from './food-hall.js'
import {leafyDivider,mealTable} from './hall-furniture.js'

const bronze=0xb08453,walnut=0x784633,henna=0xa7533a,wood=0xc99565,linen=0xefe6d2
const high=4.371
function frontage(s,poly,panes){
  const doors={}
  for(let i=0;i<poly.length;i++){
    const e=edge(s,poly[i],poly[(i+1)%poly.length]),w=e.w,x=w/2
    const windowRun=(l,r)=>{
      if(r-l<.2)return
      const n=Math.max(1,Math.round((r-l)/1.539))
      lights(e.l,panes,[l,0],[r,0],n,.108,3.992,.077,frame,false)
      e.bar(l,r,-.156,.143,0x625956,.274,-.115)
      e.bar(l,r,3.186,3.282,frame,.144,-.071)
      for(let j=0;j<n;j+=3){
        const u=l+(r-l)*(j+.5)/n
        e.bar(u-.29,u+.29,.987,1.027,0xcdceca,.029,.009)
      }
    }
    e.bar(0,w,3.991,high,frame,.282,-.141,milk,true)
    if(i<5){
      const d=i===0?4.152:i===1?4.464:2.098
      e.l.patch(x,d*.5,w,d,'piazza',-.025,0xf6f3eb)
      e.l.patch(x,.317,w,.168,0x91877a,-.023)
      if([0,1,4].includes(i)){
        windowRun(0,x-2.032)
        windowRun(x+2.032,w)
        const entry=room(e.l,x,0)
        doors[i]=entry.q
        pivot(room(entry,0,0,pi),panes,true)
        const dark=i===0
        e.bar(x-3.418,x+3.418,3.295,high+.037,dark?milk:walnut,.529,-.199,linen,true)
        e.bar(x-3.477,x+3.477,3.163,3.314,0x763d2c,1.295,-.101,bronze,true)
        for(const j of signs){
          const a=x+j*3.181
          e.bar(a-.224,a+.224,-.344,3.243,0xf0e4d3,.741,-.21)
          e.bar(a-.239,a+.239,-.231,.118,frame,.776,-.228)
          e.l.post(x+j*1.452,.754,1.926,.131,3.136,3.17,0xfff6df,milk,0,true)
        }
        e.sign(x-2.911,x+2.911,3.389,4.274,i===4?'育 人 楼':'音乐学院食堂',
          i===4?'STUDENT DEVELOPMENT CENTER':'MUS CANTEEN',{fg:dark?'#522d24':'#fff3da'},.351)
        const g=edge(entry,[1.054,-.014],[-1.054,-.014])
        g.sign(.204,1.899,3.521,3.904,'安全出口','EXIT',{bg:'#387950',fg:'#ffffff'},.201)
        entry.patch(0,-.836,3.018,1.37,0x504f4d,.025)
        entry.patch(0,.699,3.812,1.36,'terrazza',-.043,0xf5f4ef)
      }else windowRun(0,w)
      for(let j=0;j<w;j+=7.26){
        if([0,1,4].includes(i)&&Math.abs(j-x)<4.12)continue
        e.bar(j-.248,j+.269,-.317,high,0xf4e9da,.709,-.221)
      }
    }else{
      e.bar(0,w,-.552,high,0x887f71,.32,-.156)
      e.curtain(.126,4.076,1,1.59,{left:.064,right:e.w-.064,band:.143,trim:frame,d:.194})
      e.bar(0,w,3.191,3.287,frame,.119,.249)
    }
  }
  return doors
}

// First phrase of Ah ! vous dirai-je, maman, over the serving hatches.
function score(c,w,h){
  c.fillStyle='#f1e8d1';c.fillRect(0,0,w,h)
  c.fillStyle='#af774c'
  for(let j=-2;j<=2;j++)c.fillRect(0,h*.5+j*10-1,w,2)
  for(const [i,p] of [0,0,4,4,5,5,4,null,3,3,2,2,1,1,0,null].entries()){
    if(p==null)continue
    const x=w*(i+.5)/16,y=h*.5+10-p*5
    c.beginPath();c.ellipse(x,y,8.4,5.6,-.396,0,pi*2);c.fill()
    const down=p>1
    c.fillRect(x+(down?-8:6),y,2,down?27:-28)
    if(i%8===6){
      c.fillStyle='#f1e8d1'
      c.beginPath();c.ellipse(x,y,5,2.71,-.396,0,pi*2);c.fill()
      c.fillStyle='#af774c'
    }
  }
}
function noodles(s,w,h){
  // Two steel stock pots, a tile for the waiting bowls and ingredient pans.
  const {post}=s
  for(const x of [-1.963,-1.219]){
    column(s,x,-.245,.299,h,h+.314,0x969d9a)
    column(s,x,-.245,.314,h+.314,h+.337,0xd8dad8)
    column(s,x,-.245,.28,h+.337,h+.342,0x584531)
    for(const i of signs)post(x+i*.324,-.245,.115,.144,h+.231,h+.274,frame)
  }
  for(let j=0;j<4;j++){
    const x=j*.323-.571
    post(x,-.252,.303,.417,h,h+.124,0x878c8c)
    post(x,-.252,.256,.371,h+.124,h+.138,[0xcda979,0xe4cd97,0x80984a,0x9e3f21][j])
  }
  for(let j=0;j<4;j++){
    const x=.706+j*.336
    for(let i=0;i<3+(j===1?2:0);i++){
      const y=h+i*.042
      column(s,x,-.174,.079,y,y+.081,0xf0f0da,9,.146)
      column(s,x,-.174,.146,y+.081,y+.092,0x315b68,9)
    }
  }
}
function drinks(s,w,h){
  const {post}=s
  const flavours=[0x946038,0xd79247,0x9ba467,0x744426]
  for(let j=0;j<4;j++){
    const x=.413*j-2.149
    post(x,-.358,.359,.416,h,h+.594,0xeee8d3)
    post(x,-.137,.331,.044,h+.279,h+.575,flavours[j])
    post(x,-.123,.331,.095,h,h+.26,frame)
    post(x,-.066,.057,.077,h+.166,h+.284,0xaaaaa8)
    post(x,-.041,.307,.153,h,h+.031,0x949b96)
  }
  for(let j=0;j<10;j++){
    const x=-.376+j*.217
    column(s,x,-.191,.069,h,h+.192,flavours[j%4],9,.088)
    column(s,x,-.191,.091,h+.192,h+.204,milk,9)
    column(s,x,-.191,.009,h+.204,h+.288,henna,6)
  }
}
function line(s,panes){
  const {post,k,q}=s,z=-10.47
  post(.244,-13.019,36.646,.261,-.013,high,linen)
  for(const i of signs)post(16.698*i,-11.667,.343,2.986,0,high,0xa28162)
  post(-17.401,-10.386,1.814,.296,0,high,0x75594a)
  post(18.29,-10.386,3.397,.291,0,high,0x75594a)
  const labels=['精选小碗菜','铁板扒档','云涧小食','川渝水煮','潮味粉面','水吧饮品']
  for(const [i,label] of labels.entries()){
    const x=(i-2.5)*5.5
    hotLine(s,x,z,0,label,5.5,3.27,'mus',panes,i===4?noodles:i===5?drinks:null,i===4?8:0)
    const y=2.702,l=x-2.741,r=x+2.741,v=z+.261
    k.art.illustration('MUS · staff',768,96,score)(
      [q(l,v,y),q(r,v,y),q(r,v,3.268),q(l,v,3.268)])
    post(x,z+.201,5.486,.107,2.648,y,walnut)
    post(x,z-.317,5.5,1.651,3.27,high,henna,wood,0,true)
    for(let j=-8;j<=8;j++){
      const u=x+j*.298
      post(u,z+.571,.106,.155,3.343,4.338,wood)
    }
    post(x,z+.362,5.487,.684,3.247,3.338,bronze,bronze,0,true)
    post(x,z+.566,4.928,.058,3.238,3.252,0xfff2c2,milk,0,true)
    s.diffuser(x,z+.597,3.23,4.493,.052,4.088,2.82,.96)
    if(i===0||i===2||i===4){
      for(const j of signs)queue(s,[[x+j*1.552,z+.691],[x+j*1.552,z+2.817]],0x9f8d73)
    }
  }
}

function dining(s){
  const {post}=s
  // The two cross aisles stay open along both door axes. The long
  // serving queue is independent of the tables nearest to the windows.
  const colours=[0xe1b288,0xb76249,0xafc6ba,0xe4ad6a]
  for(const [j,z] of [-5.13,.22,7.285,10.719,14.403].entries()){
    for(const [i,x] of [-15.4,-10.89,-2.458,1.226,4.958,11.631,15.534,19.138,22.572].entries()){
      if(x>22&&j<2)continue
      if(i===7&&j===0)continue
      const seat=[colours[(i+j)%4],0xdeb987,0xdeb987,colours[(i+j)%4]]
      mealTable(s,x,z,seat,i%2?0xe5c198:0xf9efda,0,i===4||i===0||i===8?3:4)
      if(j!==2&&j!==4)continue
      // Slim pendant joined to the ceiling by its own cables.
      const h=2.763+.117*Math.sin(i+j)
      for(const d of signs)post(x+.633*d,z,.018,.018,h,4.237,frame)
      post(x,z,1.587,.076,h,h+.079,bronze)
      post(x,z,1.558,.071,h-.031,h,0xfff6cf,milk,0,true)
      s.diffuser(x,z,h-.038,1.447,.096,3.044,2.18,.472)
    }
  }
  for(const x of [-13.164,-.608,13.538]){
    for(const z of [-.21,10.54]){
      post(x,z,.691,.711,-.061,high,milk)
      post(x,z,.772,.771,.002,.152,walnut)
      post(x,z,.743,.739,.151,1.164,wood)
      for(const j of signs)post(x+j*.291,z,.044,.759,.233,1.149,bronze)
    }
  }
  for(const x of [-13.194,1.108,13.501])
    for(const z of [1.829,8.968])leafyDivider(s,x,z,5.82,.479)
  for(const x of [-9.886,-2.694])returnTrolley(s,x,16.532)
  for(const z of [1.576,5.778])returnTrolley(s,21.96,z,pi/2)
}
function canopy(s){
  const {post}=s
  // Timber fins placed at varying heights trace a wave over the queue,
  // leaving the doorways and the interior side of the glazing clear.
  for(let i=0;i<111;i++){
    const x=-17.473+i*.336,h=3.628+.229*Math.cos(x*.53)+.164*Math.sin(x*.969)
    post(x,-7.36,.127,4.239,h,4.337,i%3?wood:0xd9b283,wood,0,true)
  }
  for(const z of [-8.426,-5.848])for(let i=0;i<8;i++){
    const x=-15.293+i*4.53
    post(x,z,3.571,.11,3.141,3.227,frame)
    post(x,z,3.459,.098,3.111,3.143,0xfff6df,milk,0,true)
    for(const d of signs)post(x+d*1.538,z,.018,.018,3.211,4.321,frame)
    s.diffuser(x,z,3.102,3.47,.111,4.069,2.766,.702)
  }
  for(let i=-5;i<8;i++){
    const x=i*3.217,h=4.169+.062*Math.cos(i),v=i<6?-4.671:i<7?.616:6.58
    const d=16.94-v
    post(x,(v+16.94)/2,2.933,d,h,h+.126,linen,i%2?linen:milk,0,true)
    for(let j=0;j<4;j++){
      const z=-2.903+j*5.827
      if(z<v)continue
      if(i%3===1&&j%2)aircon(s,x,z,h-.037)
      else{
        post(x,z,1.158,.329,h-.069,h-.027,0xfdfbf3,milk,0,true)
        s.diffuser(x,z,h-.077,1.071,.302,5.57,3.55,.878)
      }
    }
    for(const j of signs)post(x+j*1.503,(v+16.94)/2,.074,d,h-.076,4.291,walnut,bronze,0,true)
  }
}
export function musicDining(a,poly){
  const {k}=a
  const s=room(a,-237.36,405,.269,.259),{q}=s
  const P=poly.map(p=>s.uv(p)),panes=[]
  k.art.area('School of Music · MUS Canteen',0.71)
  s.base(P,-1.447,-.018,0x77736e)
  s.fill(P,'porcelain',0,0xf4eadb)
  for(const x of [-6.301,8.25]){
    s.patch(x,2.859,2.409,29.371,'terrazzo',.012,0xe5c9b6)
    for(const j of signs)s.patch(x+1.227*j,2.859,.058,29.369,0xac876b,.016)
  }
  s.patch(.813,-7.923,37.192,3.973,'terrazzo',.019,0xefd8b4)
  const doors=frontage(s,P,panes)
  line(s,panes)
  dining(s)
  canopy(s)
  k.flush('Yuren · music dining floor, suspended baffles and galleries')
  entranceGlass(k,panes,'Yuren · glazed arcade')
  k.art.area('Eighth College')
  k.passage('MUS Canteen · east to noodle counter',doors[4](0,3.13,-.073),doors[4](0,0),
    doors[4](0,-2.78),q(8.25,4.134),q(8.25,-9.641))
  k.passage('MUS Canteen · Eighth College to the south doors',
    doors[0](0,3.013,-.088),doors[0](0,0),doors[0](0,-2.31),q(-6.309,-2.689),
    q(-6.309,15.968),doors[1](0,0),doors[1](0,2.155,-.031),q(-4.455,23.96,-.045),q(-3.893,28.036,-.045))
}
