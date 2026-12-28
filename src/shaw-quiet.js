// E301 and E302 have no public 360-degree station. Use Shaw's room
// photographs for finishes and furniture. Their depths are inferred.
import {edge,frame,metal} from './envelope.js'
import {room,white} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {signs,pi} from './site.js'
import {gardenRock} from './border.js'

const maple=0xeabf8a,oak=0xc49462,silk=0xf4ede2,charcoal=0x423d3b
function ink(c,w,h){
  c.fillStyle='#e4d0bf';c.fillRect(0,0,w,h)
  // A new ink drawing of a branch and fallen petals for the long panel.
  c.fillStyle='#473238'
  c.beginPath();c.moveTo(53,271);c.bezierCurveTo(159,205,314,201,478,241)
  c.bezierCurveTo(552,259,599,247,717,121);c.bezierCurveTo(696,211,583,318,394,266)
  c.bezierCurveTo(291,239,134,310,69,319);c.closePath();c.fill()
  for(let j=0;j<93;j++){
    const a=j*2.377,u=j%4,x=[426,329,618,685][u],y=[259,198,207,103][u]
    const r=5.671*Math.sqrt(j),D=3.133+8.13*(1+Math.cos(j*9.71))
    c.fillStyle=j%9?'#473239':'#e0cbbc'
    c.beginPath();c.ellipse(x+Math.cos(a)*r*1.47,y+Math.sin(a)*r,D,D*.61,a,0,pi*2);c.fill()
  }
  for(let j=0;j<21;j++){
    c.fillStyle='#574146';c.beginPath()
    c.ellipse(43+j*30.464,193+64*Math.sin(j*1.336)-j*3.632,3+j%4,1+j%5,j*.3,0,pi*2);c.fill()
  }
}
function lantern(s,x,z,w,d,h,grid=false){
  const {post}=s
  post(x,z,w,d,h,h+.086,0xfff7df,white,0,true)
  s.diffuser(x,z,h-.007,w-.088,d-.088,5.185,4.634,.831)
  for(const j of signs){
    post(x+j*(w/2+.083),z,.176,d+.32,h-.177,h+.106,oak,maple,0,true)
    post(x,z+j*(d/2+.071),w+.032,.154,h-.177,h+.102,oak,maple,0,true)
  }
  if(!grid)return
  for(let i=1;i<4;i++)post(x+(i/4-.5)*w,z,.042,d,h-.052,h,oak,oak,0,true)
  for(let i=1;i<11;i++)post(x,z+(i/11-.5)*d,w,.046,h-.052,h,oak,oak,0,true)
}
export function stillness(g){
  const s=room(g,-13.862,-1.396),{post,q,k}=s
  post(0,.027,4.411,12.994,-.018,.089,oak,maple)
  s.patch(0,.033,4.394,12.913,'oakDeck',.096,0xffe4c3,pi*.5)
  for(const j of signs){
    post(2.381*j,-2.403,.174,8.053,-.025,3.43,silk)
    post(2.417*j,.033,.187,13.216,2.914,3.594,silk,white,0,true)
    post(2.316*j,.033,.217,13.216,3.128,3.298,maple,oak,0,true)
    s.patch(j*2.226,-1.763,.249,9.6,'basalt',.081)
    for(let k=0;k<36;k++){
      const v=-6.217+k*.247
      gardenRock(s,2.238*j,v,.048+.037*(1+Math.sin(k*29.441)),k%3?0x716976:charcoal)
    }
    for(const i of [-5.327,-1.498,2.156])gardenRock(s,2.123*j,i,.17+.086*Math.abs(Math.sin(i*2.614)),charcoal)
  }
  post(0,-6.32,4.872,.173,-.016,3.542,silk)
  post(0,-6.175,4.71,.446,2.864,3.553,maple,oak,0,true)
  for(const j of signs){
    const x=j*.594
    post(x,-6.134,1.091,.147,.094,2.894,0xefe5d2)
    for(let i=-2;i<=2;i++)post(x+i*.276,-6.037,i%2?.021:.04,.058,.087,2.875,oak)
    for(let i=0;i<=9;i++)post(x,-6.031,1.14,.044,.108+.304*i,.024+.108+.304*i,oak)
  }
  // The passage opens facing the near end of the painting.
  post(-2.379,4.171,.17,5.386,.038,3.229,silk)
  post(2.371,5.749,.172,1.969,.054,3.116,silk)
  post(0,6.634,4.996,.163,.023,3.28,maple)
  for(const j of signs)post(j*2.183,4.175,.417,.916,.011,.104,oak,maple)
  k.art.illustration('Shaw E301 · brushwork',768,384,ink)(
    [q(-2.247,2.188,.633),q(-2.247,-5.718,.633),q(-2.247,-5.718,2.648),q(-2.247,2.188,2.648)])
  lantern(s,0,.027,3.277,11.835,3.372,true)
  // The exact gap in the photographed timber screens is not visible.
  s.patch(2.511,2.719,1.202,1.722,'oakDeck',.084)
  k.passage('Shaw E · quiet room',g.q(-9.363,1.323,.02),g.q(-10.91,1.323,.021),
    g.q(-12.324,1.323,.078),g.q(-13.862,1.323,.096),g.q(-13.862,-4.877,.096))
}
function booth(s,x,z,a){
  const f=room(s,x,z,a,.041),{post}=f
  const cloth=0xcf7136,tan=0x98592c
  post(0,0,2.313,.787,.029,.352,cloth)
  post(0,.391,2.314,.176,.146,1.601,cloth)
  for(const j of signs){
    post(1.109*j,0,.122,.927,.066,1.604,cloth)
    post(.533*j,.219,.993,.173,.358,1.096,0xb4b3a6)
    post(.533*j,-.089,1.01,.668,.322,.484,0xcbcac0)
    for(let k=-1;k<=1;k++)post(.545*j+k*.165,-.023,.177,.17,.528,.746,k===0?tan:0x797f93)
  }
  post(0,.316,.03,.226,.998,1.615,tan)
}
function recliner(s,x,z,a){
  const f=room(s,x,z,a)
  const {post,q,k}=f
  for(const m of signs){
    beam(k,q(m*.388,.324,.086),q(m*.388,-.37,.043),.041,.036,frame)
    beam(k,q(m*.388,-.375,.043),q(m*.388,-.317,.648),.04,.035,frame)
    beam(k,q(m*.388,-.317,.633),q(m*.388,.31,.609),.053,.048,frame)
    beam(k,q(m*.388,.31,.609),q(m*.388,.327,.077),.04,.036,frame)
  }
  post(0,-.066,.731,.624,.267,.392,0x444348)
  post(0,.234,.734,.129,.327,.821,0x515054)
}
export function respite(s){
  const {post,k,q}=s
  post(3.153,-1.521,.153,13.729,-.024,3.66,silk)
  s.patch(-2.367,-1.496,10.866,13.542,'mediaCarpet',.043,0xeee9e9)
  for(const [v,d] of [[-5.918,4.211],[-1.418,4.735],[2.996,3.866]]){
    post(-7.671,v,.144,d,.003,3.564,maple)
    post(-7.567,v,.082,d,.023,.119,charcoal)
    post(-7.567,v,.047,d,1.047,1.052,oak)
    post(-7.551,v,.071,.446,1.237,1.377,0xeae6de)
    post(-7.49,v,.039,.287,1.259,1.354,metal)
  }
  post(-7.529,-1.513,.174,2.058,1.061,3.249,silk)
  post(-7.423,-1.513,.198,2.108,3.078,3.138,white)
  post(-6.981,-1.479,.681,1.224,.606,.673,0x576287)
  post(-7.008,-1.479,.625,1.162,.102,.607,maple)
  for(const m of signs){
    column(s,-6.613,-1.461+m*.997,.223,.064,.441,oak,12,.221)
    column(s,-6.613,-1.461+m*.997,.266,.427,.519,0xc0b29e,12)
  }
  booth(s,-6.723,-6.181,pi/2)
  recliner(s,-3.586,-4.451,1.244)
  recliner(s,-3.726,-6.033,1.891)
  column(s,-4.873,-5.358,.071,.099,.481,frame,10)
  column(s,-4.873,-5.358,.412,.456,.514,0x444445,18)
  column(s,-4.873,-5.358,.243,.049,.089,0x404043,12)
  post(-2.346,-7.941,10.727,.155,2.852,3.566,oak)
  post(-2.321,-1.616,10.744,13.277,3.29,3.585,maple,oak,0,true)
  lantern(s,-2.473,-2.34,6.679,7.549,3.171)
  for(let j=0;j<9;j++){
    const z=-7.678+j*1.465
    for(const x of [-6.832,1.853])column(s,x,z,.091,3.211,3.317,white,9)
  }
  k.passage('Shaw E · E302 lounge',q(-1.087,1.409,.019),q(-1.087,-3.628,.046),q(-2.416,-4.792,.048))
}
