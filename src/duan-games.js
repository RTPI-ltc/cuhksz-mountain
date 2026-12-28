// C102: local negative z looks across the empty table at the three
// pictures. The wardrobe is stepped inward to the left of the window
// recess as seen on entering, giving the dark ceiling its L outline.
import {pi,signs} from './site.js'
import {room,ink,white} from './community-rooms.js'
import {edge,frame,metal,milk} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {chair} from './hall-furniture.js'
import {analogClock} from './sports-fixtures.js'
import {cassette} from './minerva-fit.js'
import {shell,lining} from './duan-acoustics.js'
import {counterTable} from './north-rooms.js'
import {squish} from './dili-common.js'

const x0=2.061,z0=-4.427,H=3.964,door=-.607
const dark=0x272628,brass=0xb99952,walnut=0x66351f
function billiards(g){
  const s=room(g,-.064,-1.612),{post,k,q}=s
  for(const j of signs)for(const i of signs){
    column(s,1.408*j,.669*i,.104,.052,.618,0x422921,12,.157)
    column(s,1.408*j,.669*i,.137,.021,.084,frame,12)
    column(s,1.408*j,.669*i,.119,.434,.486,walnut,12)
  }
  post(0,0,3.37,1.749,.568,.793,walnut)
  post(0,0,3.175,1.616,.785,.82,0x155938,0x39c729)
  for(const i of signs){
    post(0,i*.839,3.245,.113,.771,.889,0x411a14,0x974528)
    post(0,i*.901,3.044,.039,.623,.679,0x3a2015)
    post(i*1.627,0,.132,1.584,.779,.889,0x471c12,0x924628)
    post(i*1.537,0,.049,1.426,.781,.856,0x197639)
    for(let j=-3;j<=3;j++)if(j)column(s,j*.394,i*.842,.014,.889,.894,0xf2e9cf,6)
    for(const j of [-1,0,1]){
      if(j)post(.806*j,.767*i,1.391,.057,.813,.857,0x188041)
      const x=j*1.554,z=i*.793
      column(s,x,z,.093,.881,.894,brass,14)
      column(s,x,z,.074,.894,.899,0x221c1a,14)
      post(x,z+i*.097,.119,.105,.531,.892,walnut)
      for(let n=0;n<5;n++){
        const u=x-.072+n*.037
        beam(k,q(u,z+i*.164,.794),q(x,z+i*.2,.466),.011,.012,0xb1905d)
      }
    }
  }
}
function cubbies(s){
  const {post}=s
  const left=-2.247,d=.435,z=2.769
  post(-.289,z+.215,3.944,.058,.016,2.501,0x612f13)
  for(let j=0;j<=9;j++)post(left+j*d,z,.028,.419,.017,2.506,0xad7134)
  for(let j=0;j<=5;j++)post(-.289,z,3.946,.433,.021+j*.489,.06+j*.489,0x985827)
  for(let j=0;j<9;j++){
    for(let i=0;i<5;i++){
      const t=(j*11+i*7)%13
      if(!t||t>8)continue
      const u=left+(j+.5)*d,v=z-.041,b=.061+.489*i
      if(t===1||t===4){
        squish(s,u,v,b+.166,.342,.353,.33,t===1?0xd7bc83:0x434e4b)
        post(u+.051,v,.084,.088,b+.331,b+.381,0x98633f)
      }else if(t===3||t===7){
        post(u,v,.339,.269,b,b+.195,0x34332f)
        post(u,v-.138,.128,.017,b+.121,b+.166,0xe5c172)
        post(u,v-.138,.119,.019,b+.079,b+.101,0xfaf1d2)
      }else for(let a=0;a<3;a++){
        const c=[0xb45b41,0x263c39,0x6b513a,0xcd9a44,0x513447][(a+j+i)%5]
        post(u,v,.288,.243,b+.048*a,b+.048*a+.044,c)
        post(u+.053,v-.128,.128,.018,b+.048*a+.011,b+.048*a+.031,milk)
      }
    }
  }
  for(const j of signs){
    const x=-.118+.826*j
    counterTable(s,x,1.527,1.637,.769,.763,0xe8ba78)
    s.patch(x,1.527,1.636,.758,'blondeOak',.768,0xffefcd)
    for(const a of signs){
      for(const v of signs)chair(s,x+.372*a,1.521+v*.533,v===1?0:pi,0x323033)
    }
  }
}
function display(s){
  const {q,k,post}=s
  const wall=edge(s,[-3.118,-4.174],[3.031,-4.174])
  for(let j=0;j<3;j++){
    const x=j*1.365+1.638
    wall.bar(x-.224,x+.224,1.734,2.45,frame,.084,.06)
    const picture=k.art.illustration('Duan · pool print '+j,120,184,(c,w,h)=>{
      c.fillStyle=['#994632','#297147','#41616b'][j];c.fillRect(0,0,w,h)
      c.fillStyle='#d4bb7a';c.fillRect(12,11,96,8)
      c.fillRect(25,24,70,4);c.fillRect(41,162,38,4)
      for(let i=0;i<5;i++){
        const a=i*1.257
        c.fillStyle=['#d18c2b','#141523','#c3bd98','#e7b74a','#942b1a'][(j+i)%5]
        c.beginPath();c.arc(59+32*Math.cos(a),94+40*Math.sin(a),15+i,0,2*pi);c.fill()
      }
    })
    const p=(u,y)=>wall.l.q(x+u,.153,y)
    picture([p(-.194,1.774),p(.194,1.886),p(.194,2.407),p(-.194,2.407)])
  }
  post(-2.931,.622,.337,.788,.024,.121,0x4b2113)
  post(-2.938,.622,.276,.791,.559,.603,0x602e18)
  for(const t of signs)post(-2.933,.622+.37*t,.233,.051,.036,.608,walnut)
  for(let i=0;i<6;i++){
    const v=.342+i*.105
    const a=q(-2.91,v,.106),b=q(-2.936,v-.033+.021*(i%4),1.531+.006*i)
    beam(k,a,b,.032,.036,i%2?0xd6af73:0xab704b,.013,.013)
    beam(k,a,q(-2.918,v,.467),.033,.038,0x452819)
  }
  post(-2.786,1.579,.576,.569,.017,.317,0x8daea5)
  post(-2.788,1.584,.604,.605,.306,.378,milk)
  post(-2.781,1.584,.354,.314,.38,.391,ink)
  post(-2.712,2.431,.664,1.035,.023,1.279,0xc1a880)
  post(-2.701,2.431,.083,1.035,1.28,1.298,0xc39757)
}


function recess(s){
  const {post}=s
  // A shallow return extends alongside the window seat. It hides the
  // nearest end of the shelving as seen from the pool table.
  post(2.624,1.559,1.267,2.752,.021,H,0xd9a66b)
  lining(edge(s,[1.975,.182],[1.975,2.964]),0,2.782,H,'cove',0)
  lining(edge(s,[3.234,.166],[1.975,.166]),0,1.259,H,'cove',0)
  post(2.596,.141,1.204,.039,.036,.098,0x8e5b36)
  post(2.416,.151,.142,.056,1.104,1.239,milk)
  post(2.789,-2.124,.781,1.988,3.458,3.493,0xb89669)
  post(3.162,-2.105,.168,1.978,2.527,3.521,0xb89669)
  post(3.062,-2.11,.043,1.989,2.491,2.564,metal)
  column(s,2.493,-.875,.387,1.003,1.071,0x6e4e2e,24)
  for(const j of signs){
    for(const i of signs){
      const x=2.493+i*.175,z=-.875+j*.152
      beam(s.k,s.q(x,z,1.024),s.q(x+i*.097,z+j*.104,.028),.037,.039,ink)
    }
    const t=room(s,2.633,-.881+j*.713,j<0?pi-.453:.052)
    for(const i of signs)for(const n of signs)beam(s.k,t.q(i*.126,n*.154,.714),t.q(i*.189,n*.179,.024),.025,.029,milk)
    squish(t,0,0,.731,.471,.441,.092,white)
    t.post(0,.207,.364,.042,.753,1.021,white)
    t.post(0,-.169,.342,.018,.358,.371,milk)
  }
}
function canopy(s){
  const {k,post,q}=s
  for(const [x,X,z,Z] of [[-2.938,2.993,-3.884,.028],[-2.938,1.838,.028,2.776]]){
    post((x+X)/2,(z+Z)/2,X-x,Z-z,H-.122,H-.005,dark)
    s.patch((x+X)/2,(z+Z)/2,X-x,Z-z,'perforatedWhite',H-.125,0x191916)
  }
  for(const [x,z,w,d] of [[-.558,2.871,4.718,.081],[.052,-3.965,5.748,.081],[-3.004,-.498,.078,6.546],[3.094,-1.902,.068,3.927],[1.896,1.414,.064,2.768],[2.404,.096,1.168,.069]])
    s.diffuser(x,z,H-.118,w,d,3.621,H-.352,.727)
  for(const u of [-1.119,-.47,.812,1.504]){
    for(const v of [-2.957,-.994,1.037])downlight(s,u,v,H-.128,.049,3.937,H-.282,.643)
  }
  cassette(s,-.512,.271,H-.122)
  post(-2.529,.322,.536,.283,H-.165,H-.122,frame)
  for(let i=0;i<5;i++)post(-2.529,.193+.061*i,.547,.011,H-.184,H-.148,metal)
  column(s,2.715,-3.862,.083,H-.338,H-.081,white,10)
  column(s,2.715,-3.862,.069,H-.395,H-.331,ink,10)
  k.passage('Duan C102 · between the tables',q(.002,0,.014),q(1.479,-.107,.014),q(2.076,-.456,.014))
}
export function games(g,panes){
  const {front}=shell(g,panes,-2.113,5.112,'C102','休闲游戏室',door,[[1.056,2.918,2.529,1.178,.126]],H,.148,'cove')
  const s=room(g,x0,z0,-pi/2),{q,k}=s
  analogClock({l:room(front.l,0,.182)},4.33,2.307,.158)
  display(s)
  billiards(s)
  cubbies(s)
  recess(s)
  canopy(s)
  k.passage('Duan C102 · cue side',g.q(door,-2.427,.014),q(-2.452,-1.984,.014),q(-2.368,-.65,.014),q(-1.948,-.131,.014),q(.002,0,.014))
}
