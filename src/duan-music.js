// C101. In the panorama the keyboard sits to the left of the camera.
// Three black chairs line the nearer side, two white stools face each
// other behind them. The ceiling fittings form two large numerals.
import {pi,signs} from './site.js'
import {room,white,ink,piano} from './community-rooms.js'
import {frame,milk,metal} from './envelope.js'
import {chair} from './hall-furniture.js'
import {beam,column,downlight} from './spatial.js'
import {squish} from './dili-common.js'
import {analogClock} from './sports-fixtures.js'
import {cassette} from './minerva-fit.js'
import {shell} from './duan-acoustics.js'

const x0=-4.112,z0=-3.567,H=3.983
function guitar(s,x,z,a,scale=1){
  const f=room(s,x,z,a),{post}=f
  squish(f,0,0,.296,.383,.127,.449,0xac602c)
  squish(f,0,-.002,.491,.294,.126,.316,0xc47733)
  post(0,.011,.057,.051,.492,1.058*scale,0x583323)
  post(0,.008,.083,.044,1.024*scale,1.166*scale,0x784529)
  column(room(f,0,0),0,.062,.025,.296,.341,0x441e10)
  squish(f,0,.059,.431,.113,.014,.104,ink)
  for(const i of signs){
    for(let j=0;j<3;j++)post(.045*i,.013,.043,.014,1.041+j*.041,1.058+j*.041,milk)
    beam(f.k,f.q(0,-.077,.292),f.q(.199*i,.059,.026),.024,.023,ink)
  }
  for(const i of [-1,0,1])post(.014*i,.076,.004,.004,.301,1.061,0xf5d695)
}


function luminousNumbers(s){
  const {q,k,post}=s,h=H-.206
  const segment=([x,z],[u,v])=>{
    const t=Math.atan2(v-z,u-x),w=Math.hypot(x-u,z-v)
    const l=room(s,(x+u)/2,(z+v)/2,t)
    l.post(0,0,w+.021,.211,h-.027,h+.137,0x35312e,ink,0,true)
    l.post(0,0,w+.006,.202,h-.038,h-.023,milk,milk,0,true)
    l.diffuser(0,0,h-.041,w+.002,.186,2.922,h-.166,.186)
  }
  segment([-.431,-.588],[-.431,.759])
  segment([-.431,.759],[.983,-.177])
  segment([-.981,-.181],[1.001,-.181])
  const cx=-.289,cz=-2.675,r=.583,a=.707
  const u=cx+r*Math.cos(a),v=cz+r*Math.sin(a)
  segment([1.027,-3.178],[1.027,v])
  segment([1.027,v],[u,v])
  const point=(t,radius,y)=>q(cx+radius*Math.cos(t),cz+radius*Math.sin(t),y)
  for(let j=0;j<29;j++){
    const p=a-j*.1731,b=p-.1731
    for(const rad of [r-.111,r+.111])k.quad(point(p,rad,h+.132),point(b,rad,h+.132),point(b,rad,h-.029),point(p,rad,h-.029),ink)
    k.quad(point(p,r-.109,h-.033),point(b,r-.109,h-.033),point(b,r+.109,h-.033),point(p,r+.109,h-.033),milk)
    if(j%4===0){
      const t=p-.21
      s.diffuser(cx+r*Math.cos(t),cz+r*Math.sin(t),h-.039,.173,.173,3.113,h-.213,.133)
    }
  }
  cassette(s,-.556,-1.127,H-.061)
  for(const u of [-1.175,.668]){
    for(const z of [.727,-3.531])downlight(s,u,z,H-.029,.052,3.487,H-.197,.396)
  }
  for(const x of [-1.592,1.486]){
    const t=(x<0?-.088:.088)
    post(x,-1.141,.113,6.171,H-.149,H+.005,0xe3ceb0,0xe6d1b8,0,true)
    s.diffuser(x+t,-1.141,H-.118,.112,6.062,3.042,H-.22,.779)
  }
  for(const v of [-4.153,2.022])s.diffuser(0,v,H-.116,3.065,.096,2.935,H-.212,.661)
  post(1.144,.125,.297,.517,H-.053,H,frame)
  for(let j=0;j<6;j++)post(1.014+j*.052,.125,.01,.531,H-.062,H-.05,metal)
  post(.715,-1.094,.539,.539,H-.041,H,0xded7b7)
  column(s,1.256,-4.015,.087,H-.211,H,0xf3efe4,11)
  column(s,1.256,-4.015,.066,H-.246,H-.203,frame,10)
}
function keyboard(f){
  const {post}=f
  piano(f,0,0,0,0x191a20,{score:false,bench:1.041,extension:.226})
  post(0,-.034,1.589,.59,1.242,1.285,0x17234c)
  post(0,.252,1.553,.034,1.158,1.269,0x172957)
  post(0,.274,1.556,.015,1.159,1.179,0xf4dfb4)
  post(0,.275,1.379,.017,.827,.846,0xbc935b)
  for(const i of [-1,0,1])post(i*.086,.272,.03,.368,.086,.109,0xd9b264)
  for(const i of signs)post(.774*i,.082,.047,.326,.415,1.254,0x16254d)
  column(f,-.036,.084,.092,1.289,1.514,0x67432b,4,.041)
  beam(f.k,f.q(-.036,.142,1.316),f.q(-.023,.142,1.507),.011,.009,metal)
  squish(f,0,1.047,.491,.866,.422,.114,0x242126)
}
function recitalWall(e){
  const {q,k}=e.l
  for(let j=0;j<4;j++){
    const x=4.551+j*.517,y=2.116
    e.bar(x-.22,x+.22,y-.27,y+.27,ink,.054,.068)
    const print=k.art.illustration('C101 · monochrome portrait '+j,144,176,(c,w,h)=>{
      c.fillStyle='#f0e7d3';c.fillRect(0,0,w,h)
      for(let i=0;i<12;i++){
        const t=(i+j)*1.923
        c.fillStyle=i%2?'#3c3c35':'#484641'
        c.beginPath();c.arc(68+Math.sin(t)*23,62+22*Math.cos(t),11+(i%3),0,2*pi);c.fill()
      }
      c.fillStyle='#494741';c.beginPath();c.ellipse(67,119,46,18,.096*j,0,2*pi);c.fill()
      c.fillStyle='#c7bea8';c.beginPath();c.ellipse(67+(j-2)*5,74,21,30,.19*j,0,2*pi);c.fill()
      c.fillStyle='#434239';c.fillRect(54,149,35,4);c.fillRect(45,157,52,2)
    })
    const p=(u,h)=>q(x+u,.128,y+h)
    print([p(-.192,-.238),p(.192,-.238),p(.192,.238),p(-.192,.238)])
  }
}


export function music(g,glass){
  const {L}=shell(g,glass,-6.368,-2.113,'C101','音乐室',-4.823,[[1.293,3.003,3.816,2.516]],H,.308)
  const s=room(g,x0,z0),{k,post,q}=s
  // The shorter return behind the row of chairs ends at the window.
  post(1.701,-.976,.464,6.105,.021,H,0xd7b079)
  s.panel([1.462,-4.02],[1.462,2.071],.071,H,'perforatedBirch')
  post(1.461,-.976,.046,6.083,.021,.08,0x685445)
  post(-1.814,1.753,.784,.603,.021,H,0xd3ac74)
  s.panel([-1.407,1.461],[-1.407,2.041],.056,H,'perforatedBirch')
  post(1.143,1.753,.729,.483,.018,.404,0x7cafa3)
  post(1.143,1.753,.769,.515,.379,.436,white)
  recitalWall(L)
  keyboard(room(s,-1.818,-.836,-pi/2))
  analogClock({l:room(L.l,0,.057)},3.597,2.316,.168)
  // A small ukulele, case and a narrow dark wood side table.
  post(-1.859,.443,.455,.596,.521,.567,0x563122)
  for(const t of signs)for(const j of signs)post(-1.859+t*.172,.443+j*.252,.041,.043,.021,.542,0x512c1d)
  guitar(room(s,-1.841,.567,-pi/2,.57),0,0,0,.773)
  squish(s,-1.933,.194,.842,.237,.328,1.047,0x242226)
  post(-1.817,.284,.16,.191,.571,.622,0xd43331)
  post(-1.885,1.034,.436,.348,.03,.582,white)
  post(-1.879,1.034,.36,.293,.584,.61,metal)
  for(const z of [-1.891,-2.361,-2.84]){
    column(s,-1.724,z,.146,.014,.053,ink,11)
    column(s,-1.724,z,.018,.045,1.173,frame,8)
    beam(k,q(-1.724,z,.946),q(-1.457,z-.102,1.231),.029,.027,ink)
    post(-1.462,z-.105,.141,.053,1.212,1.261,ink)
  }
  squish(s,-1.619,-3.19,.651,.371,.446,1.238,0x242629)
  post(-1.44,-3.538,.434,.444,.017,.429,0x3b3d37)
  post(-1.222,-3.539,.028,.367,.092,.386,0x585951)
  for(const x of [-1.064,.864]){
    for(let j=0;j<10;j++)post(x+(j-4.5)*.044,-3.982+.046*(j%2),.049,.134,.105,3.833,j%2?0x692119:0x8c301b)
    post(x,-3.881,.484,.035,1.176,1.239,0xcca16c)
  }
  for(let j=0;j<3;j++)chair(s,1.081,-.212+.563*j,-pi/2,0x28272a)
  column(s,1.17,-2.756,.315,1.042,1.088,0x47463d,22)
  for(const t of signs)for(const j of signs){
    beam(k,q(1.17+.198*t,-2.756+.196*j,1.066),q(1.17+.307*t,-2.756+.301*j,.025),.031,.031,ink)
    const v=-2.756+.723*t
    beam(k,q(1.224+.168*j,v-.181,.685),q(1.224+.168*j,v-.181,.023),.016,.016,metal)
    beam(k,q(1.224+.168*j,v+.181,.685),q(1.224+.168*j,v+.181,.023),.016,.016,metal)
    post(1.224+.169*j,v,.019,.36,.021,.041,metal)
  }
  for(const t of signs){
    const v=-2.756+.723*t
    squish(s,1.224,v,.686,.436,.487,.119,white)
    post(1.224,v+.207*t,.411,.046,.766,1.063,0xf2edde)
    post(1.224,v-.18*t,.358,.026,.32,.336,metal)
  }
  luminousNumbers(s)
  k.passage('Duan C101 · upright piano',g.q(-4.823,-2.427,.014),q(-.271,.567,.014),q(-.054,0,.014),q(-.079,-2.778,.014))
}
