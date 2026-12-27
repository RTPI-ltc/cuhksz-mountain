// The A101 panorama has two sets of vanishing lines. Its blue sofa,
// display stands and rear windows follow the short leg of A. The desks
// and the row of small framed prints turn to the axis of the long leg.
// The location in the elbow and the connection to the lobby are inferred.
import {edge,metal,frame,milk} from './envelope.js'
import {signs,pi,between} from './site.js'
import {room,white,black} from './community-rooms.js'
import {wall,lights,pot} from './sports-fixtures.js'
import {beam,column} from './spatial.js'
import {aircon} from './food-hall.js'
import {lounge} from './library-fixtures.js'
import {squish} from './dili-common.js'

const turn=.48014,green=0x9cc84e,paper=0xf4f6f6
const P=[[-9.397,-7.994],[-7.921,-7.994],[-4.818,-5.667],[6.806,-5.667],
  [6.806,2.079],[.784,2.079],[.784,2.536],[-1.208,6.381],[-2.937,6.381],
  [-8.896,3.644],[-7.49,.866],[-9.397,.866]]

function windows(e,panes,intervals,top=2.178,sill=.918){
  let x=0
  const plaster=(a,b,lo=-.031,hi=3.074)=>e.bar(a,b,lo,hi,paper,.141,-.071)
  for(const [l,r,n,shade] of intervals){
    if(x<l)plaster(x,l)
    plaster(l,r,-.032,sill)
    plaster(l,r,top)
    lights(e.l,panes,[l,0],[r,0],n,sill,top,.041,milk,false)
    e.bar(l-.011,r+.011,sill-.033,sill+.012,white,.289,-.104)
    if(shade){
      for(let j=0;j<n;j++){
        const a=l+(r-l)*j/n,b=l+(r-l)*(j+1)/n
        e.bar(a+.007,b-.007,top-shade,top-.014,0xe8ece9,.018,.061)
        e.bar(a+.005,b-.005,top-shade-.028,top-shade,milk,.023,.071)
      }
    }else{
      for(const t of signs)e.bar((l+r)/2+t*.116,(l+r)/2+t*.116+.028,sill+.425,sill+.594,metal,.058,.034)
      for(const j of signs)for(let i=0;i<11;i++){
        const a=(l+r)/2+(r-l)*j*.375
        e.bar(a-(r-l)*.117,a+(r-l)*.117,top-.066-i*.072,top-.043-i*.072,milk,.04,-.133)
      }
    }
    x=r
  }
  if(x<e.w)plaster(x,e.w)
}
function walnutDoor(e,x,w,two=false){
  const u=x-w*.5,U=x+w*.5
  e.bar(u-.055,U+.055,.016,2.19,0x5b4a3f,.069,.06)
  e.panel(u,U,.023,2.146,0x332426,.137)
  if(two){
    e.bar(x-.012,x+.012,.019,2.141,black,.019,.14)
    for(const t of signs){
      const a=x+t*.266
      e.bar(a-.051,a+.051,1.134,1.861,milk,.022,.148)
    }
    e.panel(x+.147,x+.543,.936,1.312,0xe0e4df,.177)
    for(let i=0;i<4;i++)e.panel(x+.208,x+.488,1.217-.059*i,1.235-.059*i,0x848583,.18)
  }
  e.bar((two?x:u)+.074,(two?x:u)+.193,.903,.944,metal,.106,.137)
  e.bar(x-.182,x+.182,2.249,2.395,black,.043,.068)
  for(let i=0;i<6;i++)e.panel(x-.143+i*.046,x-.111+i*.046,2.288,2.351,0x8cf09c,.12)
}

function pictures(e,a,b,count){
  for(let i=0;i<count;i++){
    const x=a+(b-a)*(i+.5)/count
    e.bar(x-.18,x+.182,1.493,1.761,0xb5986b,.047,.068)
    e.panel(x-.156,x+.158,1.509,1.743,white,.124)
    e.panel(x-.12,x+.122,1.536,1.707,i%2?0xc9c8d0:0xdbd2bb,.128)
    for(let j=0;j<6;j++){
      const dx=x-.098+.033*j
      e.panel(dx,dx+.033,1.545,1.593+.061*Math.sin(i*3+j*.66)**2,
        [0x889b89,0x96a6b3,0xa98565][i%3],.13)
    }
  }
}
function conditioner(e,x){
  e.bar(x-.477,x+.477,2.132,2.412,white,.226,.08)
  e.bar(x-.423,x+.426,2.147,2.207,metal,.052,.261)
  e.bar(x-.425,x+.429,2.14,2.167,milk,.077,.256)
  e.bar(x+.422,x+.738,2.214,2.265,milk,.067,.093)
  e.bar(x+.685,x+.738,.293,2.237,milk,.072,.09)
}
function enclosure(g,s,panes){
  const {k,q,post}=s
  s.fill(P,'studyTile',.023,0xe8f0f8)
  s.base(P,2.736,3.084,0xe4e7e5,white,true)
  // Three wide lights above the red booth seating and the narrow return.
  windows(edge(s,P[11],P[0]),panes,[[.356,2.317,3],[2.87,5.223,4],[5.721,8.191,2,.829]],2.064,.945)
  post(-8.977,-4.648,.887,.311,.018,2.732,0xe9ede9)
  post(-8.97,-3.541,.939,8.849,2.125,2.675,0xe5e6e7,paper,0,true)
  for(const i of [0,1,3,5,8,9,10])wall(s,P[i],P[i+1],.143,-.039,3.081,paper)
  const end=edge(s,P[3],P[4]),side=edge(s,P[8],P[9])
  walnutDoor(end,2.691,1.372,true)
  walnutDoor(side,1.728,1.097)
  pictures(end,3.603,6.925,5)
  windows(edge(s,P[4],P[5]),panes,[[.225,1.521,2],[3.715,5.002,2]],2.208,.984)
  post(.906,1.733,.324,1.494,.013,2.737,paper)
  windows(edge(s,P[7],P[8]),panes,[[.094,1.542,3]],2.333,.974)
  wall(s,P[6],P[7],.141,-.026,3.084,paper)
  const frames=edge(s,P[6],P[7])
  pictures(frames,.018,4.17,6)
  conditioner(frames,3.079)
  for(const [x,w] of [[3.834,.318],[4.832,.353]]){
    post(x,1.859,w,.468,.017,2.731,paper)
  }
  const returnWall=edge(s,[3.964,.782],[3.964,1.943])
  post(4.324,1.349,.709,1.366,.021,2.734,paper)
  conditioner(returnWall,.573)
  pictures(returnWall,.016,1.072,2)
  const entry=edge(s,P[2],P[3]),L=4.393,R=5.573
  post((-4.818+L)*.5,-5.667,L+4.818,.147,-.032,3.052,white)
  post((R+6.806)*.5,-5.667,6.806-R,.143,-.032,3.066,white)
  post((L+R)*.5,-5.667,R-L,.143,2.173,3.066,white,white,0,true)
  for(const t of [L,R])post(t,-5.667,.074,.212,0,2.21,green)
  post(4.982,-5.667,1.184,.221,2.14,2.218,green)
  post(R,-5.195,.059,.984,.009,2.137,green)
  post(R,-4.767,.152,.145,.867,.922,metal)
  entry.bar(10.586,10.883,1.786,1.939,0xc7a042,.015,.093)
  const sign=edge(s,[7.155,-5.768],[-4.804,-5.768])
  sign.sign(1.475,2.861,2.267,2.511,'A101　多功能活动室','',{bg:'#26533f',fg:'#fffbee'},.015)
  for(const i of [0,1,3,4,6,8,9,10]){
    const e=edge(s,P[i],P[i+1])
    e.bar(0,e.w,.018,.102,0x828889,.024,.07)
  }
  // A short diagonal spur from the glazed lobby joins the green leaf.
  const door=q(4.982,-5.663)
  k.passage('Diligentia A 101 · door',g.q(11.574,-7.182),q(6.879,-6.675),q(4.982,-6.546),door,q(4.982,-4.58))
  k.passage('Diligentia A101 · central aisle',q(4.982,-4.58),q(2.932,-2.681),q(.184,-.09))
}

function ceiling(s){
  // Mitre every blade of the ceiling where the two sets of slats meet.
  const r=room(s,0,0,turn)
  for(let i=0;i<=30;i++){
    const z=-1.062-i*.149
    const u=-1.013-i*.087
    const [x,v]=r.uv(s.p(u,z))
    const far=5.916
    s.post((u+6.723)*.5,z,6.723-u,.071,2.526,2.724,0xd0d5d7,white,0,true)
    r.post(x,(v+far)/2,.069,far-v,2.526,2.724,0xcdd4d6,white,0,true)
  }
  for(const [f,x,v] of [[s,-1.784,-3.439],[s,2.741,-3.439],[s,5.754,-3.439],
      [r,-3.634,1.328],[r,-3.664,4.405]])aircon(f,x,v,2.51)
  for(const z of [-1.23,-3.32,-4.826])for(const x of [.258,3.852,6.005])
    s.diffuser(x,z,2.514,1.383,.067,3.886,2.364,.811)
  for(const u of [-1.741,-3.479,-5.483])for(const v of [.154,2.872,4.87])
    r.diffuser(u,v,2.507,.063,1.284,3.594,2.361,.829)
  // The two solid bands over the seating have round recessed light trims.
  for(const [g,N,A,B] of [[s,5,0,6.581],[r,5,0,5.301]]){
    for(let i=0;i<N;i++)for(let j=0;j<2;j++){
      const d=A+(B-A)*(i+.28)/N
      const x=g===s?d:.19+j*.853,z=g===s?-.36+j*1.014:d
      if(g===s&&x>3.862&&x<4.842&&j)continue
      column(g,x,z,.111,2.717,2.737,metal,10)
      g.diffuser(x,z,2.709,.137,.137,2.365,2.594,.694)
    }
  }
}


// Each folding table has a pair of feet with two casters. The near
// corner of the U is in front of the camera, not centred on it.
function conference(s){
  const r=room(s,0,0,turn)
  function desk(x,z,a,w){
    const t=room(r,x,z,a),{post}=t
    t.k.span?.(t,'desk',0,0,w-.011,.754)
    post(0,0,w-.009,.748,.716,.756,0xb8b4a9,0xf2f1e4,0,true)
    post(0,0,w-.093,.441,.608,.709,0xc4c6c6)
    for(const m of signs){
      const a=m*(w/2-.158)
      post(a,.022,.061,.094,.089,.662,metal)
      post(a,0,.068,.613,.072,.119,metal)
      for(const t of signs){
        post(a,t*.247,.043,.067,.063,.104,0x858588)
        post(a,t*.247,.053,.065,.023,.075,black)
      }
    }
  }
  for(const x of [-1.099,-4.832])for(let j=0;j<3;j++)desk(x,1.377+j*1.889,pi/2,1.889)
  for(let j=0;j<2;j++)desk(-3.716+j*1.492,.804,0,1.492)
  // Slim seats with a pierced black back, fold-out writing arm and
  // a separate sled frame. Leave the open end facing the dark door.
  function seat(x,z,a){
    const g=room(r,x,z,a),{post}=g
    for(const t of signs){
      beam(g.k,g.q(t*.221,-.193,.038),g.q(t*.201,.165,.443),.037,.032,metal)
      beam(g.k,g.q(t*.221,.207,.041),g.q(t*.201,-.122,.443),.037,.032,metal)
      beam(g.k,g.q(t*.201,.155,.427),g.q(t*.196,.27,.809),.037,.027,black)
      post(t*.22,-.013,.039,.452,.025,.049,metal)
    }
    post(0,.006,.449,.434,.421,.488,0x232731)
    post(0,.224,.442,.067,.494,.732,0x282c34)
    post(0,.243,.449,.056,.79,.869,0x22252d)
    for(const t of signs)post(t*.167,.234,.107,.068,.719,.801,0x21252f)
    post(.224,-.024,.033,.041,.443,.644,metal)
    post(.225,-.056,.089,.351,.621,.671,0x25252d)
  }
  for(let i=0;i<8;i++){
    const z=.707+.646*i
    seat(-.363,z,-pi/2+.045*Math.sin(i*7))
    seat(-5.546,z,pi/2-.039*Math.cos(i*8))
  }
  for(let j=0;j<6;j++)seat(-4.788+j*.744,.026+.036*Math.sin(j),pi-.042*j)
  const {q,k}=r
  k.passage('Diligentia A101 · behind the first row',q(.536,.476),q(.362,4.891),q(.286,5.828),q(-.579,6.444),q(-2.79,6.532),q(-2.797,2.335))
}
function loungeSeats(s){
  const {post,k,q}=s
  const tea=(x,z,plant=false)=>{
    column(s,x,z,.034,.022,.641,metal,7)
    for(let i=0;i<4;i++){
      const a=i*pi/2
      beam(k,q(x,z,.137),q(x+.322*Math.cos(a),z+.322*Math.sin(a),.029),.015,.026,metal)
    }
    column(s,x,z,.372,.637,.667,white,19)
    if(plant)pot(room(s,x,z,0,.67),0,0,.327)
  }
  for(const n of [0,1]){
    const x=n?5.649:2.587
    lounge(s,x,1.553,n?1.817:2.159,0,0x314282)
    for(const i of signs){
      const u=x+i*(n?.497:.564)
      tea(u,.781,i>0)
      const a=room(s,u,-.117,pi+.034*i)
      for(const d of signs){
        beam(k,a.q(d*.261,.218,.04),a.q(d*.207,.085,.462),.015,.016,metal)
        beam(k,a.q(d*.261,-.249,.04),a.q(d*.207,-.167,.462),.015,.016,metal)
        a.post(0,d*.235,.527,.022,.026,.051,metal)
      }
      squish(a,0,0,.47,.719,.664,.217,0xcfa131)
      squish(a,0,.22,.665,.737,.265,.561,0x292936)
      squish(a,0,.175,.747,.695,.273,.477,0xe4b635)
      for(const t of signs)squish(a,t*.302,-.022,.598,.151,.527,.271,0xe8b938)
    }
  }
  for(const x of [3.232,5.253]){
    const p=room(s,x,1.624,.19)
    p.post(0,0,.391,.162,.462,.829,0xe2d9c4)
    for(let i=0;i<3;i++)p.post(0,-.085,.212-i*.033,.013,.72-i*.066,.739-i*.066,0x4e494f)
  }
  // Four burgundy benches, small white tables and two plant pots under
  // the west windows. The spare folding chairs are stacked to one side.
  for(const z of [.046,-2.146,-3.032,-5.069]){
    const face=z>-.1||z===-3.032
    lounge(s,-8.264,z,1.803,face?0:pi,0x92313b)
  }
  for(const z of [-1.102,-4.018]){
    tea(-8.048,z)
    pot(s,-9.049,z,.746)
  }
  lounge(s,-7.227,-6.437,1.694,pi/2,0x864646)
  pot(s,-8.793,-6.805,1.568)
  for(let j=0;j<6;j++){
    const a=room(s,-8.794+j*.128,-7.611,-pi/2)
    a.post(0,.014,.549,.074,.195,1.27,0xb5bab9)
    for(const i of signs)a.post(i*.224,0,.038,.115,.017,1.093,frame)
    a.post(0,.061,.371,.085,1.155,1.187,black)
  }
  const s1=room(s,6.129,-5.182,-.088)
  for(let i=0;i<11;i++)column(s1,-.486+i*.094,.381,.049,.017,.296+i%3*.029,0x93603c,6)
  for(let j=0;j<4;j++)pot(s1,-.321+j*.168,.056,.847+.236*Math.sin(j*3.572))
  pot(s,-4.033,-5.051,1.456)
  pot(s,-2.047,6.045,.89)
  k.passage('Diligentia A101 · red window seats',q(-.112,-1.519),q(-4.581,-3.684),q(-6.596,-3.717),q(-6.621,-1.926))
}

function bannerArt(c,w,h){
  // Original graphic shorthand for the illustrated timelines. No faces,
  // names, contact information or unconfirmed captions are transcribed.
  c.fillStyle='#f5f4ee';c.fillRect(0,0,w,h)
  const scene=(x,y,a,b,i)=>{
    c.save()
    c.beginPath();c.rect(x,y,a,b);c.clip()
    c.fillStyle=['#a2bcc8','#f6e7c1','#92a59d','#b4c2ca'][i%4]
    c.fillRect(x,y,a,b)
    c.fillStyle=['#ae8a73','#546c72','#ebdabc','#e5b076'][(1+i*3)%4]
    c.fillRect(x+a*.076,y+b*.18,a*.71,b*.55)
    c.fillStyle='#3f5262'
    for(let r=0;r<6;r++)for(let j=0;j<2;j++)
      c.fillRect(x+a*(.114+r*.111),y+b*(.247+j*.219),a*.071,b*.133)
    c.fillStyle=i%3?'#636864':'#80583d';c.fillRect(x,y+b*.77,a,b*.23)
    for(let n=0;n<9;n++){
      const v=y+b*(.638+.127*Math.sin((i+1)*n))
      c.fillStyle=['#b8b896','#24314c','#ab4e49','#d29344','#ededea'][(n+i*3)%5]
      c.fillRect(x+a*n*.108,v,a*.094,b*.382)
      c.fillStyle='#382d2f';c.beginPath();c.arc(x+a*(n*.108+.048),v-b*.046,b*.104,0,pi*2);c.fill()
    }
    c.restore()
  }
  for(let j=0;j<8;j++){
    const x=j*w/8,u=w/8
    c.fillStyle=j%2?'#4d397e':'#262e6a'
    c.fillRect(x+.054*u,.017*h,.898*u,.011*h)
    if(j===7){
      c.fillRect(x+6,10,u-12,h*.513)
      c.fillStyle='#dac882'
      c.beginPath();c.arc(x+u*.5,h*.176,h*.079,0,pi*2);c.fill()
      c.fillStyle='#493681';c.beginPath();c.arc(x+u*.5,h*.176,h*.053,0,pi*2);c.fill()
    }
    for(let r=0;r<5;r++){
      const y=h*(.046+r*.19)
      if(j===7&&r<3)continue
      c.fillStyle='#1b2858'
      c.fillRect(x+.068*u,y,u*(.539+.364*Math.sin(r*6.747+j*7)**2),h*.021)
      c.fillStyle='#91877b'
      for(let m=0;m<(j<6?2:6);m++)c.fillRect(x+.066*u,y+h*(.035+m*.019),u*(.883-(m%2)*.117),h*.009)
      if(j<6){
        scene(x+.069*u,y+h*.079,u*.529,h*.091,j*10+r)
        scene(x+.61*u,y+h*.079,u*.321,h*.091,j*10+r+7)
      }
    }
    c.fillStyle='#5c5487';c.fillRect(x+u*.048,h*.971,u*.909,h*.021)
  }
}
function exhibits(s){
  const {k,q,post}=s
  const paints=k.art.illustration('A101 · eight roll-up displays',1536,384,bannerArt)
  // Keep all eight sheets separate from their feet. The printed surface
  // spans the strip, with a silver dividing rail between every two stands.
  const a=-3.571,b=4.249,d=-5.288
  post((a+b)/2,d-.028,b-a,.041,.094,2.062,paper)
  paints([q(a,d,.106),q(b,d,.106),q(b,d,2.049),q(a,d,2.049)])
  for(let i=0;i<8;i++){
    const x=a+(b-a)*(i+.5)/8
    const w=(b-a)/8
    post(x,d,w-.025,.158,.03,.098,metal)
    post(x,d,w-.022,.065,2.037,2.071,metal)
    for(const j of signs)post(x+j*.303,d,.082,.396,.018,.046,metal)
    post(x-w/2,d,.045,.034,.073,2.051,milk)
    if(i<4)s.diffuser(x,-5.174,2.377,.135,.191,3.665,2.204,.651)
  }
  for(let j=0;j<13;j++)for(let i=0;i<7;i++){
    const y=t=>2.435-.174*Math.sin(pi*t/7)
    const x=-4.699+j*.875+i*.125
    k.quad(q(x,-5.449,y(i)),q(x+.126,-5.449,y(i+1)),q(x+.126,-5.449,2.516),q(x,-5.449,2.516),0x382768)
  }
  function pennants(A,B,z,n,red=false){
    const p=(t,y=0)=>q(...between(A,B,t),z-.129*Math.sin(t*pi)+y)
    for(let i=0;i<n;i++){
      const a=i/n,b=(i+1)/n,m=(a+b)/2
      const c=red?[0xa62831,0x266a4e]:[0x403079,0xdda139]
      k.quad(p(a,-.117),p(b,-.117),p(b),p(a),c[i%2])
      k.triangle(p(a,-.115),p(m,-.181),p(b,-.115),c[i%2])
      k.triangle(p((a+m)/2,-.088),p(m,-.043),p((b+m)/2,-.088),0xf2e8bb)
    }
  }
  pennants([-3.174,-5.453],[.943,-1.056],2.52,22)
  pennants([-7.432,-4.234],[-2.38,1.242],2.496,25)
  pennants([-7.213,-.462],[-4.021,3.998],2.515,21)
  pennants([2.415,-5.421],[3.129,-1.208],2.507,16,true)
  pennants([4.283,-5.443],[4.909,-1.245],2.469,17,true)
  pennants([-8.486,-7.377],[-8.486,.661],2.43,28,true)
  const wreath=(x,z,y,a)=>{
    const r=room(s,x,z,a)
    for(let j=0;j<22;j++){
      const t=pi*j/11,u=.246*Math.cos(t),h=.251*Math.sin(t)
      r.post(u,0,.101,.086,y+h-.063,y+h+.06,j%2?0x285b3d:0x36613b)
      if(j%2)r.post(u,.05,.055,.051,y+h-.027,y+h+.027,0xb9372b)
    }
  }
  wreath(.711,1.331,2.021,pi*.5)
  wreath(-8.49,-4.646,1.948,-pi*.5)
}

export function activity(g,panes){
  const s=room(g,1.716529,-11.585883,pi/2-turn)
  enclosure(g,s,panes)
  ceiling(s)
  conference(s)
  loungeSeats(s)
  exhibits(s)
  g.k.flush('Diligentia A101 · slatted hall at the bend')
}
