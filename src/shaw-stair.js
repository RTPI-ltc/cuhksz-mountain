// VR 158, looking across the round tables. The blue header, half wall,
// black windows, yellow stair wall and the neighbouring WC passage are
// visible. The lower approach and intermediate landing are interpolated.
import {edge,milk,frame,metal} from './envelope.js'
import {lights} from './sports-fixtures.js'
import {rectCorners} from './site.js'
import {piercedPlan} from './slab.js'
import {white,ink} from './community-rooms.js'

const L=-14.274,A=-12.588,B=-8.797,R=-6.727
const v=3.257,z=4.324,V=5.418,Z=6.452,b=7.592
const yellow=0xe6b434,rim=0xb68242,land=2.346,H=4.528
export function shawStair(s,g,p,flight){
  const {post,k,q}=s
  // A rectangular opening, including the return landing. No intermediate
  // deck through the stairs, even where they pass under the dining room.
  const cut=rectCorners((L+B)*.5,(b+v)*.5,B-L,b-v)
  piercedPlan(g,rectCorners(0,0,43.54,15.81),[cut],0,'shawTile',.258,metal,0xffffff)
  const grid=[-20.78,-14.549,-1.112,5.516,12.95,20.666]
  for(const x of grid)for(const u of [-7.04,.856,7.151]){
    if(x===-14.549&&u>0)continue
    post(x,u,.622,.683,-.109,4.284,0xe0e0d9)
    post(x,u,.692,.762,-.023,.461,0x888990)
    post(x,u,1.036,1.133,3.84,4.281,white,white,0,true)
  }
  for(const u of [-7.04,.856])post(0,u,43.478,.736,3.958,4.283,0xd0d0cc,white,0,true)
  // Retain the glazed ground-floor suites on either side of the
  // covered through route. Their shells stop short of the return stair.
  for(const [a,b] of [[-19.481,-15.532],[-5.044,19.117]]){
    const corners=rectCorners((a+b)*.5,-.232,b-a,10.349)
    s.base(corners,-.422,4.257,0x37535d)
    for(let i=0;i<4;i++){
      const e=edge(s,corners[i],corners[(i+1)%4])
      e.curtain(.422,3.734,1,2.109,{trim:frame,d:.068,light:2})
      e.pane(.059,e.w-.059,3.761,4.172,0x938e84,.06,Math.ceil(e.w/2.191))
      if(i===3&&a>-6){
        e.bar(e.w-4.036,e.w-.346,2.742,3.446,0x4f392e,.418,.085,milk,true)
        e.sign(e.w-3.937,e.w-.443,2.807,3.382,'逸帆风顺   →   2F','',{bg:'#503b2f',fg:'#ffe6a4'},.518)
        e.sign(e.w-1.054,e.w-.281,.862,2.418,'B','SHAW',{bg:'#dbb43b',fg:'#333237'},.211)
      }
    }
  }
  s.patch(-7.749,-.317,2.808,13.765,'paving',.168)
  s.patch(-7.691,5.57,2.021,4.609,'granite',.177)
  const X=(L+R)*.5,wide=R-L
  post(X,b+.134,wide+.411,.279,-.102,8.37,0xdfd8c9)
  post(X,b-.083,wide,.143,.016,8.146,yellow)
  post(L-.089,(b+v)/2,.208,b-v+.284,.008,8.179,white)
  post(R+.087,(b+v)/2,.226,b-v+.284,.006,H+1.217,white)
  post(R+.087,(b+v)/2,.231,b-v+.284,H+2.946,8.21,white)
  lights(g,p,[R+.083,v],[R+.083,b],5,1.204,2.963,.078,ink,false)
  for(const x of [L-.083,R+.075])post(x,v,.336,.321,-.064,8.291,white)
  post((L+B)/2,v-.003,B-L,.202,.01,4.265,white)
  for(let i=0;i<3;i++){
    const x=L+.944+i*1.773
    post(x,v-.123,1.098,.127,.29,3.319,0xbdbcb0)
    s.panel([x+.516,v-.193],[x-.516,v-.193],.387,3.175,'glass',0xaaa99d)
  }
  const f=edge(s,[R,v],[L,v])
  f.bar(.002,wide,2.959,4.29,white,.207,-.137)
  f.bar(.009,2.085,2.984,3.585,0x4a3528,.113,.093)
  f.sign(.057,2.044,3.028,3.534,'逸帆风顺','二楼  ·  2F',{bg:'#4e3829',fg:'#ffe6a4',serif:true},.219)
  f.l.post(1.046,.043,1.97,.137,2.831,2.953,ink)
  for(const x of [.103,1.977])f.l.post(x,.01,.106,.234,.112,2.856,ink)
  // Lower flight heads towards the WC wall. The upper flight returns to
  // the opening at the other end of the parapet.
  const W=1.93
  flight(s,[B,Z],[A,Z],.177,land,W)
  post((L+A)*.5,(b+v)*.5,A-L+.006,b-v,land-.248,land,milk,0xdad9d5,0,true)
  flight(s,[A,z],[B,z],land,H,W)
  for(const u of [A,B]){
    const x=u===A?A-.038:B+.035,y=u===A?land:H
    post(x,V,.118,.123,y-.026,y+1.136,ink)
  }
  post(B+.018,(b+V)/2,.131,b-V,H-.058,H+.887,white)
  post(B+.017,(b+V)/2,.148,b-V,H+.884,H+.964,rim)
  // The handrail on the upper flight continues as a level rail across
  // the overlook. The landing remains open at the end beside the window.
  const a=B-.19
  g.post((a+L)*.5,v-.067,a-L,.311,-.058,.852,white)
  g.post((a+L)*.5,v-.072,a-L,.347,.841,.888,0xf8f6ef)
  g.post((a+L)*.5,v-.068,a-L,.089,1.117,1.196,rim)
  for(let i=0;i<5;i++)g.post(L+(a-L)*i/4,v-.064,.026,.034,.884,1.137,metal)
  // The blue header spans the complete stair opening.
  g.post((L-10.855)/2,v-.093,-10.855-L,.272,.037,.912,white)
  // Reveal around the neighbouring WC door and the side window.
  g.post(L-.29,2.599,.529,1.184,.028,3.361,white)
  g.post(L-.292,1.984,.1,.08,1.861,1.909,0x7c3b4c)
  const blind=1.963
  g.post(X,blind+.176,wide,.346,2.923,3.486,0x193772)
  g.post(X,blind+.176,wide,.382,2.884,2.929,0xe4c47e)
  for(let j=0;j<6;j++)g.post(X,blind,wide,.02,2.993+j*.062,3.014+j*.062,0x234284)
  g.post(X,4.931,wide,5.666,3.296,3.604,white,white,0,true)
  for(let i=0;i<3;i++){
    const x=L+1.243+2.461*i
    g.post(x,5.479,.162,.163,3.259,3.308,white,white,0,true)
    g.diffuser(x,5.471,3.254,.148,.15,3.56,3.22,.696)
  }
  // Visible portion of the toilet corridor to the right of the header.
  const m=edge(g,[-16.318,b],[-16.318,v-.401])
  m.bar(0,m.w,.003,3.611,white,.233,-.228)
  m.bar(.008,m.w,.011,.114,frame,.082,-.291)
  m.bar(3.323,4.137,1.928,2.305,ink,.081,.018)
  m.sign(3.346,4.121,1.939,2.293,'洗手间','TOILET',{bg:'#20212d',fg:'#ffffff'},.108)
  g.post(-15.344,6.82,2.105,.164,0,3.419,white)
  g.post(-15.35,6.721,1.347,.119,.002,2.323,0x736958)
  g.sign([-14.929,6.656],[-15.779,6.656],1.591,1.857,'洗手间','',{bg:'#383641',fg:'#f8f0ee'})
  const u=-7.752,t=-13.407
  k.passage('Shaw dining stair',q(u,-10.161,.188),q(u,2.211,.168),q(u,3.368,.179),
    q(u,Z,.178),q(B+.027,Z,.172),q(A+.008,Z,land),q(t,Z,land),
    q(t,z,land),q(A-.004,z,land),q(B+.017,z,H),q(u,z,H),q(u,2.453,H),q(u,.283,H))
}
