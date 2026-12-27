// Tour 78, 80 and 82 show the finishes, equipment and furnishings.
// The arrangement of these three rooms around a shared corridor is inferred.
import {signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {cream,ink,entry,wall,lights,analogClock} from './sports-fixtures.js'
const blue=0x26397b,amber=0xe2aa36,black=0x2c2a2b

export function mirror(e,x,X,h=3.07){
  e.pane(x,X,.097,h,0xd9e0df,.171,1,1,'studioMirror')
  // A column return can be narrower than half a standard mirror bay.
  const n=Math.max(1,Math.round((X-x)/1.544))
  for(let i=0;i<=n;i++){
    const u=x+(X-x)*i/n
    e.bar(u-.013,u+.013,.098,h,0xa7a9a0,.035,.179)
  }
  e.bar(x,X,.013,.112,metal,.069,.138)
  e.bar(x,X,h-.044,h+.041,milk,.095,.12)
}
export function bar(e,x,X){
  e.bar(x,X,.981,1.041,0xcb854c,.074,.579)
  const n=Math.round((X-x)/2.664)
  for(let i=0;i<=n;i++){
    const u=x+.131+(X-x-.262)*i/n
    e.bar(u-.027,u+.027,.013,.986,cream,.051,.595)
    e.bar(u-.124,u+.123,.01,.078,metal,.407,.426)
  }
}
function panels(s,x,X,z,Z,y){
  const {post}=s
  const a=(x+X)*.5,b=(z+Z)*.5,w=X-x,d=Z-z
  post(a,b,w,d,y,y+.472,0xe4e0d6,milk,0,true)
  const m=Math.round(w/1.12),n=Math.round(d/1.12)
  for(let i=1;i<m;i++)post(x+w*i/m,b,.019,d,y-.021,y+.016,0x9b9a94,metal,0,true)
  for(let j=1;j<n;j++)post(a,z+d*j/n,w,.019,y-.019,y+.011,0x9b9a94,metal,0,true)
  for(let i=1;i<m;i+=3)for(let j=1;j<n;j+=3){
    const u=x+w*(i+.5)/m,v=z+d*(j+.5)/n
    post(u,v,.671,.674,y-.094,y+.012,metal,metal,0,true)
    s.diffuser(u,v,y-.097,.598,.589,4.362,y-.029,1.163)
    if(i%2===1&&j%2===1)s.patch(u,v-d/n,.572,.573,'louver',y-.036)
  }
}
function studio(s,panes,dance){
  const {k,post,q}=s
  const x=dance?-118.205:-77.279,X=dance?-101.372:-54.596
  const z=dance?70.621:74.311,Z=85.116,H=dance?3.608:4.06
  const w=X-x,d=Z-z
  const f=edge(s,[X,Z],[X,z])
  const g=edge(s,[x,z],[X,z]),h=edge(s,[X,Z],[x,Z])
  if(dance){
    s.patch((x+X)/2,(z+Z)/2,w,d,'oakDeck',.011,0xffeddb)
    entry(s,[X,Z],[X,z],9.126,2.233,H+.312,'舞蹈室',1,0xe9dfce)
    wall(s,[x,Z],[X,Z],.274,0,H+.027,cream)
    lights(s,panes,[x,z],[x,Z],8,.093,3.035,.094,frame,false)
    post(x,(z+Z)/2,.386,d,-1.132,.122,metal)
    post(x,(z+Z)/2,.392,d,3.039,6.451,0xe3e0dd)
    for(const v of [z+.4,z+6.776,Z-.761])post(x+.066,v,.397,.396,.094,4.612,milk)
    mirror(g,.746,w-.663,3.056)
    bar(g,1.312,w-1.435)
    bar(h,1.44,w-1.12)
    analogClock(h,w*.483,2.637,.217)
    f.l.post(1.346,-.546,1.44,.827,.043,2.33,0x45362e)
    f.l.post(1.346,-.079,1.324,.141,.095,2.301,0x533d34)
    k.passage('University Sports Hall · dance room',q(-98.413,76.112),q(-103.918,76.096),q(-114.221,76.166))
  }else{
    entry(s,[x,z],[X,z],4.358,2.088,H+.648,'跆拳道室',-1)
    wall(s,[x,z],[x,Z],.255,0,H+.008,cream)
    wall(s,[x,Z],[X,Z],.239,0,H+.078,0xdee0da)
    for(let i=0;i<14;i++)for(let j=0;j<7;j++){
      const v=z+(j+.5)*d/7,u=x+(i+.5)*w/14
      s.patch(u,v,w/14-.008,d/7-.009,(i+j)%2?0x4775c9:0x4471c5,.049)
    }
    mirror(h,1.018,w-1.175,2.606)
    bar(h,1.287,w-1.344)
    analogClock(h,w*.486,3.045,.228)
    lights(s,panes,[X,z],[X,Z],6,.269,3.127,.086,frame,false)
    for(const v of [z+.128,z+d/2,Z-.163])post(X-.164,v,.564,.56,.022,4.031,cream)
    for(let i=0;i<6;i++){
      const u=x+7.213+i*.871
      post(u,z+.927,.552,.578,.04,.24,black)
      s.k.revolved(5,8,(j,a)=>{
        const r=[.241,.289,.28,.268,.281,.202][j]
        return [q(u+r*Math.cos(a),z+.927-r*Math.sin(a),[.203,.369,.456,1.388,1.689,1.728][j]),i%2?0x642439:ink]
      })
    }
    for(const u of [x+1.17,x+w*.74]){
      post(u,z+3.114,.719,.717,.031,4.117,cream)
      post(u,z+3.114,.732,.735,.035,.177,metal)
    }
    k.passage('University Sports Hall · taekwondo',q(-72.924,72.373),q(-72.92,77.859),q(-64.912,79.55))
  }
  panels(s,x,X,z,Z,H)
  k.flush(dance?'Sports Hall · dance room and barres':'Sports Hall · training mats and kick bags')
}

function lockers(s){
  const {k,q,post}=s
  const x=-96.429,X=-77.379,z=74.357,Z=85.093
  entry(s,[x,z],[X,z],8.031,1.938,3.505,'更衣区',-1,0xddd2b7)
  entry(s,[x,z],[x,Z],6.583,1.966,3.512,'更衣区',1,0xddd2b7)
  wall(s,[x,Z],[X,Z],.217,0,3.471,0xe4dac5)
  const mid=(z+Z)*.5
  s.patch((x+X)/2,mid,X-x,Z-z,'vitreous',.021,0xffefd7)
  for(let j=0;j<2;j++){
    const start=j===0?-95.48:-86.981
    const f=edge(s,[start,z+.294],[start+7.46,z+.294])
    for(let i=0;i<(j===0?13:16);i++)for(let m=0;m<4;m++){
      const u=i*.444+.094,h=.143+m*.461
      f.bar(u,u+.452,h,h+.442,0xbfbba7,.511)
      f.panel(u+.011,u+.442,h+.016,h+.445,(m*5+i)%7<4?amber:blue,.523)
      f.panel(u+.063,u+.103,h+.151,h+.279,metal,.549)
      f.panel(u+.327,u+.413,h+.351,h+.398,cream,.55)
    }
  }
  for(let i=0;i<7;i++){
    const u=-93.825+i*2.076
    post(u,83.935,.21,2.062,.018,3.154,0xe1d4b9)
    if(i<6){
      const v=82.858
      post(u+1.02,v,1.982,.05,2.141,2.228,metal)
      for(let j=0;j<6;j++)post(u+.177+j*.175,v+.071*Math.sin(j*2),.207,.048,.112,2.173,j%2?0xa7bac2:0x869fa9)
    }
  }
  s.patch(-86.361,80.948,19.886,2.746,'louver',.037,0x2b3a68)
  s.patch(-88.411,78.689,1.53,3.84,'louver',.037,0x2b3a68)
  for(const u of [-91.871,-84.262]){
    for(let j=0;j<5;j++)post(u,79.763+j*.083,4.047,.073,.341,.419,0xd2a152)
    for(const j of [-1,0,1])post(u+j*1.753,79.923,.091,.488,.024,.373,ink)
  }
  panels(s,x,X,z,Z,3.168)
  k.passage('Sports Hall · locker aisle',q(-98.492,80.946),q(-93.587,80.963),q(-88.446,80.878),
    q(-88.433,75.62),q(-88.423,72.347))
  k.flush('Sports Hall · changing area')
}
export function training(s,panes){
  const {k,post,patch,q}=s
  k.art.area('Sports Hall · training rooms')
  studio(s,panes,true)
  studio(s,panes,false)
  lockers(s)
  patch(-98.939,77.834,4.984,15.028,'terrazzo',.021,0xf3eee8)
  patch(-75.383,72.282,42.139,4.034,'terrazzo',.016,0xf3eee8)
  post(-98.89,77.816,5.216,15.173,3.627,6.513,0xe0e1df,milk,0,true)
  post(-75.28,72.232,42.396,4.043,3.645,6.51,cream,milk,0,true)
  post(-96.42,71.11,.269,1.833,0,4.216,cream)
  for(let i=0;i<5;i++)s.diffuser(-98.862,71.671+3.052*i,3.573,1.137,.328,4.081,3.601,1.196)
  for(let i=0;i<10;i++)s.diffuser(-94.872+i*4.28,72.237,3.579,.388,1.106,4.261,3.532,1.213)
  k.passage('Sports Hall · cross passage',q(-98.493,73.101),q(-88.521,73.017),q(-72.93,72.597))
  k.flush('Sports Hall · pool corridor')
}
