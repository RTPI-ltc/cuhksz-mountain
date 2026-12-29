// Run Run Shaw International Conference Centre. VR 9 and 124 locate the
// public doors on the bridge. The visible stairs and interior connections
// are reconstructed separately from the two halls. Dimensions are estimates.
import {signs,pi,rectCorners} from './site.js'
import {edge,metal,concrete,frame,milk,parapet} from './envelope.js'
import {room,white,partition} from './community-rooms.js'
import {lights,pot} from './sports-fixtures.js'
import {beam} from './spatial.js'
import {clearRail} from './clear-rail.js'
import {entranceGlass} from './teaching-halls.js'
import {raised} from './cast-type.js'
import {plaque} from './meeting-boards.js'
import {shawAuditorium,shawMusic} from './shaw-theatres.js'

const datum=.792,glass=0xb6bbb7,pearl=0xebebe7,onyx=0x3b3b39,ash=0xd9d6cb
const front=-45.349,side=692.574,stairSide=716.034,door=704.576
const black=0x242127,wood=0x805131,dark=0x5b5a56,ink=0x40393a
const bridge=711.409

// Keep both bridge floors in the walkable mesh. The rail has real
// transparent infill, giving a view into the service yard under the slab.
// At eye height the two guard rails are different. The west parapet
// is deeper than the one over the planted court. Use a common rail
// spacing for the glass clips, uprights and the joints in the footings.
function bridgeRail(s,panes,x,z,Z,west){
  const side=west?1:-1,e=edge(s,[x,z],[x,Z])
  // The bays continue from different bearings on the two parapets.
  // Leave a shorter panel at the abutment and close the last one at the steps.
  const run=west?1.181:1.162,first=west?1.298:.967
  const posts=[0]
  for(let u=first;u<e.w-.422;u+=run)posts.push(u)
  posts.push(e.w)
  const {q}=e.l,top=west?1.591:1.361,stone=west?.569:.367
  e.bar(0,e.w,-.129,stone,0xcac7c0,.209,-.105)
  e.bar(-.009,e.w+.009,stone-.024,stone+.019,milk,.246,-.123)
  e.bar(-.016,e.w+.018,top-.047,top+.012,0x8c9296,.063,-.03)
  for(const [i,u] of posts.entries()){
    e.bar(u-.033,u+.033,stone,top+.045,0x86888d,.074,-.035)
    e.bar(u-.057,u+.057,stone+.017,stone+.04,metal,.128,-.064)
    for(const h of [stone+.156,top-.197]){
      e.bar(u-.086,u+.086,h-.015,h+.014,metal,.047,side*.015)
      for(const j of signs)e.bar(u+j*.071-.019,u+j*.071+.019,h-.017,h+.018,0xa3a5a9,.066,side*.019)
    }
    if(i===posts.length-1)break
    const a=u+.041,b=posts[i+1]-.042,c=stone+.052,h=top-.069
    panes.push([q(a,0,c),q(b,0,c),q(b,0,h),q(a,0,h)])
    if(i%2===1)e.panel(u-.006,u+.006,-.016,stone,0x9b9693,.111)
  }
}

function forebridge(s,g,panes){
  const {post,patch,k,q}=s
  const L=708.594,R=714.913,start=-13.401,deck=-33.125
  const width=R-L,mid=(L+R)*.5
  const plate=(x,X,b,f,h=-.016)=>{
    post((x+X)/2,(f+b)/2,X-x,f-b,h-.564,h-.012,concrete,white,0,true)
    patch((x+X)/2,(f+b)/2,X-x-.003,f-b-.002,'bridgeStone',h,0xfaf9f5)
  }
  plate(L,R,deck,start)
  plate(685.631,R,front-.035,deck)
  plate(685.664,692.361,deck,start)
  plate(685.624,side,-63.057,front-.034,-.027)
  bridgeRail(s,panes,L,deck,start-.043,true)
  bridgeRail(s,panes,R,front,start-.043,false)
  clearRail(s,panes,[692.27,deck],[692.27,start-.043],-.016)
  clearRail(s,panes,[692.258,deck],[L,deck],-.016)
  for(const z of [deck-.118,deck-.472,-15.846]){
    patch(mid,z,width-.078,.133,'louver',-.001,0x8d8477)
  }
  for(const x of [688.778,L+.779,R-.779]){
    for(const z of [-15.641,-30.427,-40.768]){
      post(x,z,.774,.734,-5.997,-.373,concrete)
      post(x,z,1.051,1.18,-.891,-.556,concrete)
    }
  }
  // Leave a clear span over the lower service road. The wider landing
  // has a separate pair of piers behind the turn to the double doors.
  for(const z of [-15.661,-30.419,-40.764]){
    post(mid,z,width-.063,.422,-1.016,-.507,pearl,pearl,0,true)
    for(const u of [mid-1.356,mid+1.356]){
      post(u,z,1.117,.158,-1.037,-1.007,milk,milk,0,true)
      s.diffuser(u,z,-1.05,1.336,.148,5.64,4.043,.931)
    }
  }
  for(const x of [697.863,704.264]){
    post(x,-38.806,.748,.787,-6.118,-.53,pearl)
    post(x,-38.803,1.128,1.086,-.956,-.481,concrete)
  }
  post(700.396,-38.805,16.598,.453,-.857,-.386,pearl,milk,0,true)
  // The tree is rooted in the open yard beside the bridge. Preserve the
  // turning area on the through lane from the checkpoint below.
  const soil=[719.342,-25.698]
  g.patch(...soil,7.366,3.896,'lawn',.107,0x95bf6c)
  for(const m of signs){
    g.post(soil[0]+m*3.675,soil[1],.166,4.062,-.227,.168,concrete)
    g.post(soil[0],soil[1]+m*1.937,7.486,.161,-.227,.169,concrete)
  }
  g.tree(720.956,-25.041,3.755,.578,6,.107)
  g.tree(718.981,-24.736,3.134,.638,5,.117)
  g.tree(725.734,-24.689,4.765,.426,2,.117)
  const top=-.021,run=4.44,n=11
  for(const [u,w,base] of [[mid,width,-1.637],[689.031,6.682,-1.243]]){
    for(let j=0;j<n;j++){
      const v=start+(j+.5)*run/n,h=top+(base-top)*j/n
      post(u,v,w,run/n+.012,-4.107,h-.017,concrete,ash)
      patch(u,v,w-.002,run/n+.007,'granite',h)
      patch(u,v+.161,w-.041,.04,0x907d68,h+.005)
    }
    for(const m of signs){
      const x=u+m*(w*.5-.105)
      for(let j=0;j<5;j++){
        const z=start+run*(.018+j*.242),h=top+(base-top)*(.018+j*.242)
        post(x,z,.049,.06,h-.092,h+1.043,metal)
      }
      beam(k,q(x,start,top+1.06),q(x,start+run,base+1.093),.068,.068,metal)
    }
    const points=[g.q(u,-7.308,.113),q(u,start+run+.025,base),q(u,start-.127,top)]
    if(u===mid)points.push(q(711.631,-26.854,-.016),q(bridge,-34.629,-.013))
    else points.push(q(u,deck-.874,-.026))
    k.passage(u===mid?'Shaw centre · bridge steps':'Shaw centre · west approach steps',...points)
  }
  k.passage('Shaw centre · glass and travertine',q(711.631,-26.854,-.016),q(709.543,-26.854,-.016))
  k.passage('Shaw centre · towards the trees',q(711.631,-26.854,-.016),q(713.539,-26.854,-.016))
  k.passage('Shaw centre · entrance banner',q(711.631,-26.854,-.016),q(712.242,-31.201,-.016))
  k.passage('Shaw centre · drains',q(711.631,-26.854,-.016),q(711.487,-31.519,-.016))
  const landing=-41.679
  k.passage('Shaw centre · from the bridge into the lobby',
    q(bridge,-34.629,-.013),q(bridge,landing,-.013),
    q(door,landing,-.013),q(door,front,.017),q(door,-54.27,.014))
  // The descending ramp joins the high level avenue on the bend. The
  // smaller recessed lane stays under the footbridges on the low side.
  g.patch(705.661,-21.754,39.357,10.813,'granite',.096,0xe8e5df)
  g.stripe([685.975,-20.966],[728.673,-20.955],5.337,'serviceLane',.119)
  for(const j of [-1,1]){
    const v=-20.963+j*2.797
    g.stripe([686.229,v],[724.398,v],.169,'grill',.146)
    g.stripe([686.229,v+j*.147],[723.454,v+j*.147],.106,'ash',.136)
  }
  k.passage('Shaw centre · under the deck',g.q(700.044,-20.966,.131),
    g.q(716.93,-20.979,.131),g.q(725.234,-20.958,.131),
    ...[727.698,729.478,731.409,733.614,735.774,737.864,739.964].map(u=>g.q(u,-20.958+.03*(u-725.234),.127)))
  // The depressed yard has a glass wall, white columns and a tree on
  // the Li Wen side of the bridge. Retain the through-lane below the deck.
  post(710.326,front-.095,48.85,.438,-6.872,-.285,concrete)
  const plinth=edge(s,[685.782,front+.163],[734.761,front+.163])
  plinth.curtain(-5.304,-.489,1,1.562,{trim:metal,fins:.187})
  for(let i=0;i<8;i++)plinth.bar(.781+i*6.548,1.386+i*6.548,-5.452,-.536,pearl,.662)
  post(685.703,-31.118,.289,27.616,-6.623,-.304,pearl)
  const flank=edge(s,[685.877,-17.261],[685.877,-44.881])
  flank.curtain(-5.147,-.639,1,1.634,{fins:.14,trim:metal})
  g.patch(726.328,-35.611,11.646,9.885,'lawn',.136)
  g.tree(725.72,-27.889,4.381,.577,2,.148)
  g.rail([733.436,-41.992],[733.436,-29.485],.112,1.019)
  k.flush('Shaw centre · raised approach, parallel walks and undercroft')
}

function frontWall(s){
  const {post,k,q}=s,panes=[]
  const b=711.038,width=b-side,delta=width/10,y=18.72
  const f=edge(s,[side,front],[b,front])
  const low=4.569,hi=15.697
  partition(s,panes,[side,front],[b,front],low,[[door-side,4.862]],false,3.276,glass)
  for(let j=0;j<3;j++)lights(s,panes,[side,front],[b,front],10,low+j*(hi-low)/3,
    low+(j+1)*(hi-low)/3,.091,glass,false)
  for(const [j,t] of [[0,.933],[4,.973],[8,1.139]]){
    const a=delta*j
    f.bar(a+.046,a+delta-.042,-.02,hi,pearl,.322,-.337)
    f.bar(a+.104,a+delta-.092,-.003,hi,0xc3c8c7,.031,.002)
    for(let i=0;i<10;i++)f.bar(a+.168+i*.16,a+.206+i*.16,.046,hi,0xedeae1,.057,.048)
    for(const z of [3.964,7.794,11.603])f.bar(a,a+delta,z,z+.06,metal,.097,.039)
    post(side+a+delta/2,front-.582,delta-.139,t,-.019,hi,pearl)
  }
  f.bar(0,width,hi,18.743,pearl,.727,-.511,milk,true)
  const seam=.769
  f.panel(.006,seam,hi,18.722,'porcelain',.231)
  f.bar(seam-.038,seam+.039,hi,18.739,metal,.088,.227)
  f.panel(seam,width-.007,hi,18.722,'porcelain',.239)
  const chinese='逸夫國際會議中心'
  for(const [j,ch] of Array.from(chinese).entries()){
    const u=2.312+j*1.795
    raised(f,ch,u,u+1.033,16.796,17.926,.267,.071,ink,metal,600,
      '"Kaiti SC", "STKaiti", "KaiTi", "Songti TC", serif')
  }
  raised(f,'Run Run Shaw International Conference Centre',2.479,15.913,16.008,16.396,.266,.053,ink,metal,500)
  const east=edge(s,[b,front],[719.364,front])
  east.bar(0,east.w,-.119,y,pearl,.444,-.241,pearl,true)
  east.panel(.01,4.659,.02,y,'porcelain',.229)
  east.panel(4.671,6.046,.033,y,0x302f32,.234)
  east.panel(4.879,5.931,.221,y-.17,'louver',.248,0x585658)
  east.panel(6.047,east.w-.003,.013,y,'porcelain',.239)
  for(const u of [4.647,6.042])east.bar(u-.066,u+.067,-.016,y,onyx,.164,.239)
  // A removable exhibition banner was present when panorama 9 was taken.
  banner(east)
  f.bar(-.38,width+.132,4.311,4.435,glass,2.086,-.164,milk,true)
  f.bar(-.389,width+.135,4.396,4.493,metal,.094,1.899,milk,true)
  for(let i=0;i<12;i++){
    f.bar(i*1.657-.091,i*1.657+.009,4.263,4.324,metal,1.951)
    f.l.post(i*1.657,.681,.11,.107,4.234,4.277,white)
  }
  k.threshold(q(door,front,.026),s.angle,4.461)
  k.flush('Shaw centre · vertical screens and cast bilingual lettering')
  // Outside the lobby the sky and the opposite gallery dominate the
  // reflection. On the inside the same panes still transmit the view.
  const entry=entranceGlass(k,panes,'Shaw centre · glazed frontage')
  entry.material.userData.exteriorTint=.841
}

function banner(e){
  // The opening performance banner visible on 9f. The mountain shapes
  // and letter layout are redrawn, with the event dated in the lower band.
  const {q,k}=e.l
  const print=k.art.illustration('Shaw · opening season 2023',432,1776,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    for(const [t,col] of [[0,'#398ab1'],[.29,'#79c3dc'],[.469,'#eaf7fc'],[.74,'#c5e4f3'],[1,'#effaff']])sky.addColorStop(t,col)
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    for(let i=0;i<4;i++){
      const lo=608+i*152,ridge=c.createLinearGradient(0,lo,0,lo+436)
      ridge.addColorStop(0,['#68bed2','#369eba','#0b779f','#105475'][i])
      ridge.addColorStop(1,'#f3fcff')
      c.fillStyle=ridge;c.beginPath();c.moveTo(0,lo+479)
      for(let j=0;j<=w;j+=4){
        const y=(Math.sin(j*.028+i*1.666)+Math.cos(.018*j-i*3.821)+Math.sin(.00055*j*j+i)*.09)*43
        c.lineTo(j,lo+124+y+(j-218)*(.143*Math.sin(i*2.867)))
      }
      c.lineTo(w,lo+479);c.closePath();c.fill()
    }
    c.fillStyle='#fbf9ef';c.beginPath();c.arc(324,683,41,0,pi*2);c.fill()
    c.font='500 36px Georgia';c.fillText('OPENING',21,115)
    c.font='500 31px Georgia';c.fillText('PERFORMANCE',21,153)
    c.font='500 27px "Songti SC",serif';c.fillText('逸夫国际会议中心',24,209)
    c.font='bold 134px "Songti SC",serif'
    c.fillText('开幕',24,359);c.fillText('演出',24,515)
    c.fillStyle='#234769';c.font='bold 44px Georgia';c.fillText('11.04',23,1435)
    c.font='400 23px "Songti SC",serif';c.fillText('天籁 · 地籁 · 人籁',156,1433)
    c.fillText('香港中文大学（深圳）',22,1544)
    c.fillText('大学艺术中心',22,1585);c.font='500 30px Georgia';c.fillText('2023',22,1699)
  })
  print([q(.043,.369,.271),q(4.613,.369,.271),q(4.613,.369,18.629),q(.043,.369,18.629)])
  for(const y of [.203,18.63])e.bar(-.024,4.652,y,y+.074,metal,.163,.302)
}

function serviceWing(s,panes){
  const {k,post,patch}=s
  // Shallow return facing Li Wen Hall, a dark vertical joint separates
  // it from the white stair enclosure. Its low roof is visible from the bridge.
  const x=719.361,end=734.996,z=-59.915
  const face=edge(s,[x,front],[end,front])
  face.bar(0,8.666,6.763,11.651,pearl,.448,-.271,milk,true)
  face.panel(.021,8.644,6.768,11.626,'porcelain',.201)
  post(723.705,-55.668,8.849,20.659,6.751,11.654,pearl,pearl,0,true)
  patch(723.706,-55.671,8.81,20.641,'sedum',11.674,0xbac590)
  for(const [a,b] of [[[x,front],[end,front]],[[end,front],[end,z]]]){
    const e=edge(s,a,b)
    e.bar(0,e.w,-6.273,-5.213,concrete,.245,-.136)
    for(let i=0;i<3;i++){
      const h=-5.312+4.017*i
      lights(s,panes,a,b,8,h,h+4.013,.147,0xbfbfbd,false)
    }
    e.bar(0,e.w,6.677,6.784,metal,.269,-.112)
    for(let j=0;j<9;j++){
      const position=j*e.w/8
      e.bar(position-.055,position+.055,-5.375,6.714,0xa1a6a7,.311,-.165)
      if(j===1||j===4){
        e.bar(position+.069,position+1.771,-5.117,6.323,0xe4e2e1,.333,-.297)
        for(let t=0;t<12;t++)e.bar(position+.142+t*.137,position+.181+t*.137,-5.031,6.378,
          0xbdbfbc,.102,.033)
      }
    }
  }
  post(725.802,z,18.425,.312,-5.323,5.585,white)
  post(726.939,z,16.067,.312,5.579,6.523,white)
  post(727.351,-52.828,15.401,14.768,6.519,6.712,white,pearl,0,true)
  patch(727.367,-52.82,15.336,14.729,'sedum',6.74)
  post(725.578,-52.744,18.759,14.764,-.418,-.04,white,white,0,true)
  patch(725.575,-52.749,18.746,14.75,'porcelain',-.022)
  for(const u of [718.683,725.696,732.44])post(u,-58.606,.677,.668,-4.906,6.488,pearl)
  // Upper east face of the auditorium and the recessed utility entrance.
  // At the first tall pier the stage wall steps back. Seen from the
  // hall, the name band below has open sky behind its left end.
  const band=edge(s,[730.914,-60.146],[730.914,-111.509])
  band.bar(.015,12.589,-6.3,3.989,onyx,.305,-.268)
  band.panel(0,12.58,0,3.956,'porcelain',.071,0xedebe7)
  band.bar(12.583,band.w,-6.3,18.691,onyx,.305,-.268)
  band.panel(12.58,band.w,.071,18.655,'louver',.071,0x434345)
  for(let i=0;i<7;i++){
    const a=12.589+i*5.602,b=a+4.073
    band.bar(a,b,-.443,18.72,pearl,.594,.084)
    band.panel(a,b,-.397,18.67,'quartz',.694,0xedeefc)
    band.bar(a,b,18.627,18.759,metal,.763,-.008)
    if(i!==6){
      band.panel(b+.018,b+1.518,.318,18.538,'louver',.583,0x27242a)
      band.bar(b,b+.065,-.442,18.699,0x39323a,.586,.11)
      band.bar(b+1.463,b+1.525,-.442,18.699,0x342c39,.586,.11)
    }
  }
  band.bar(12.538,12.599,.064,18.695,0x676471,.573,.067)
  band.bar(15.974,48.916,-.63,.408,0xa69f99,.833,.692)
  band.bar(15.974,48.916,.39,.433,ash,.85,.697)
  for(const u of [731.321,732.719,734.077])post(u,-104.876,.22,12.916,-3.129,-.697,concrete)
  post(733.241,-84.141,5.174,48.487,-1.163,-.587,concrete,concrete,0,true)
  patch(733.234,-84.159,5.184,48.498,'granite',-.572)
  k.flush('Shaw centre · eastern glazed stair and vertical stone piers')
}

function shell(s,panes){
  const {post,k,patch}=s
  const back=-111.436,stage=-65.893,roof=18.702
  // Main volume, lower auditorium and stage tower. The side stair,
  // concert hall and foyer have separate roof lines.
  const westEdge=edge(s,[side,back],[side,-62.765])
  westEdge.bar(0,westEdge.w,-2.161,roof,pearl,.377,-.368)
  westEdge.panel(0,westEdge.w,0,roof,'porcelain',.037)
  for(let j=0;j<3;j++){
    const a=11.829+j*1.49
    westEdge.reveal(a,a+.717,13.861,16.412,.108,0xcbd9db,frame,1)
  }
  const north=edge(s,[730.934,back],[side,back])
  north.bar(0,north.w,-3.831,19.043,pearl,.368,-.315)
  north.panel(.018,north.w-.021,-.56,18.922,'porcelain',.072)
  // Return of the utility bay. The slot and the narrow door under it
  // face obliquely towards the stair, on the same side as the piers.
  const end=edge(s,[731.61,-108.965],[731.61,-112.988])
  end.bar(0,end.w,-.588,18.703,pearl,6.992,-6.984)
  end.panel(.003,end.w,-.568,18.678,'porcelain',.032)
  end.panel(1.805,2.089,2.876,6.067,'louver',.093,0x413e42)
  end.door(1.984,1.027,2.793,-.566,2,.098,false)
  end.bar(1.225,2.877,2.237,2.311,metal,1.108,.01,concrete,true)
  end.bar(.028,1.304,-.619,.407,0xa69f99,.157,.031)
  s.panel([731.624,-113.01],[724.62,-113.01],-.567,18.692,'quartz',0xe7e4e3)
  for(let i=0;i<6;i++){
    const u=4.616+i*4.967
    north.bar(u,u+.557,-.476,18.753,0x3e3e42,.204,.087)
    north.panel(u+.03,u+.532,.046,18.756,'louver',.305,0x403b38)
  }
  for(let j=1;j<4;j++){
    const a=1.259+j*11.053
    north.pane(a,a+.625,13.753,15.726,0xa8b0bb,.123)
    north.pane(a+.819,a+1.424,13.753,15.726,0xc3cad2,.123)
    north.panel(a-.362,a+2.786,2.737,3.46,'louver',.125)
    north.door(a+1.186,1.963,2.567,-.582,2,.215,false)
  }
  post(711.766,(stage+back)/2,38.393,stage-back,-4.57,-.027,concrete,concrete)
  post(705.914,-55.668,26.789,20.697,-5.849,-.023,concrete,white)
  // The roof monitors and plant equipment appear in the lower campus
  // aerial. They are moss-green to match the surrounding sedum.
  for(const [x,z,w,d,h] of [[705.912,-55.66,26.831,20.674,roof],[705.939,-86.963,26.779,48.948,roof],[725.135,-92.091,11.675,38.76,roof]]){
    post(x,z,w,d,h-.387,h,pearl,concrete,0,true)
    patch(x,z,w-.021,d-.049,'sedum',h+.017)
    for(const [u,v] of [[x-w/2+.117,z],[x+w/2-.117,z]])post(u,v,.224,d,h-.031,h+.247,onyx)
    post(x,z-d/2+.108,w,.199,h-.031,h+.238,onyx)
  }
  // Wrap the projecting end of the auditorium without taking a wall
  // through the back row. A narrow lower terrace fills the corner.
  const returnX=728.831,returnZ=-66.932
  post(730.017,-66.436,1.977,12.572,3.672,3.998,pearl)
  patch(730.017,-66.439,1.973,12.562,'sedum',4.006)
  post(719.236,-54.276,.251,17.933,11.237,roof,pearl)
  const sideHigh=edge(s,[719.369,-45.4],[719.369,-62.661])
  sideHigh.panel(0,sideHigh.w,11.355,roof,'porcelain',.033)
  const outline=[[719.198,-62.617],[723.645,-62.617],[723.645,returnZ],
    [returnX,returnZ],[returnX,-72.729],[731.595,-72.729]]
  for(let j=1;j<outline.length;j++){
    const wall=edge(s,outline[j-1],outline[j])
    const top=j<3?11.168:4.007
    wall.bar(0,wall.w,top,roof,pearl,.198,-.213)
    wall.panel(0,wall.w,top,roof,'quartz',.04)
  }
  post(723.115,-69.812,11.442,5.835,roof-.383,roof,pearl)
  patch(723.113,-69.812,11.349,5.799,'sedum',roof+.011)
  post(721.409,-64.741,4.452,4.332,roof-.382,roof,pearl)
  patch(721.411,-64.742,4.416,4.314,'sedum',roof+.011)
  post(726.303,-64.747,5.048,4.321,11.164,11.365,pearl)
  patch(726.301,-64.749,5.036,4.302,'sedum',11.392)
  post(728.719,-66.373,.261,12.479,3.237,11.374,pearl)
  post(705.963,-45.323,26.962,.162,roof-.056,roof+.132,metal)
  for(const [u,v,w,d,H] of [[705.781,-93.479,22.408,20.309,3.548],
    [705.015,-66.178,14.562,4.332,.526],[725.157,-91.616,4.603,23.176,.887]]){
    post(u,v,w,d,18.649,roof+H,pearl,concrete)
    patch(u,v,w-.086,d-.084,'sedum',roof+H+.019)
    parapet(s,rectCorners(u,v,w,d),roof+H,pearl,.146,.423)
  }
  for(const x of [699.977,711.623])for(let j=0;j<3;j++){
    const z=-50.415-j*11.477
    post(x,z,2.788,1.931,roof+.024,roof+1.173,0x4f782b)
    post(x,z,2.893,2.062,roof+1.151,roof+1.245,0x609330)
    post(x+1.774,z,.823,.681,roof+.226,roof+.806,0x699d32)
  }
  k.flush('Shaw centre · split roof terraces and rear stage wall')
}

// In the lobby panorama the two flights face opposite directions. The
// west flight has a glazed balustrade over the side entry, the east one
// has a continuous stone cheek above the dark double doors.
const upper=5.972
function foyerStair(s,panes,west){
  const {k,q,post,patch}=s
  const x=west?695.705:714.734,m=west?-1:1,w=2.472,start=west?-49.638:-60.318
  const run=4.723,gap=1.334,N=17,step=run/N
  for(let n=0;n<2;n++){
    const b=n*upper/2,f=start+m*n*(run+gap),back=f+m*run
    for(let i=0;i<N;i++){
      const h=b+upper*(i+1)/(2*N),v=f+m*(i+.5)*step
      // Keep the underside of the flight clear over the service doors.
      post(x,v,w,step+.013,h-.36,h-.014,pearl,white,0,true)
      patch(x,v,w-.004,step+.006,'porcelain',h)
      patch(x,v-.113*m,w-.039,.026,concrete,h+.006)
      if(west)post(x+1.201,v,.094,step+.006,h-.271,h+.191,pearl)
      else if(i<=12||!n)post(x-1.171,v,.143,step+.019,n&&i>=3?b-.291:-.017,h+1.08,white)
    }
    if(!n){
      post(x,back+m*gap/2,w,gap+.01,upper/2-.34,upper/2-.012,pearl,pearl,0,true)
      patch(x,back+m*gap/2,w-.008,gap+.003,'porcelain',upper/2)
      if(west)clearRail(s,panes,[x+1.159,back],[x+1.159,back+m*gap],upper/2)
      else post(x-1.175,back+m*gap/2,.141,gap+.011,-.015,upper/2+1.12,white)
    }
    for(const t of signs){
      const X=x+t*1.155
      for(let i=0;i<=4;i++){
        const z=f+m*run*i/4,y=b+upper*i/8
        if(west||t>0)post(X,z,.038,.048,y-.114,y+1.157,metal)
        if(i&&west)panes.push([q(X,z-m*run/4,y-upper/8+.159),q(X,z,y+.159),
          q(X,z,y+1.144),q(X,z-m*run/4,y-upper/8+1.144)])
      }
      const y=b+1.147
      beam(k,q(X,f,y),q(X,back,y+upper/2),.076,.063,west?dark:ash)
      if(!n)beam(k,q(X,back,y+upper/2),q(X,back+m*gap,y+upper/2),.078,.067,dark)
    }
  }
  const end=start+m*(run*2+gap)
  k.passage('Shaw centre · '+(west?'west glass stair':'east stair'),
    q(x,start-m*1.081,.008),q(x,start-m*.121,.008),q(x,start+m*run,upper/2),
    q(x,start+m*(run+gap),upper/2),q(x,end,upper),q(x,end+m*1.067,upper))
}

function foyerSides(s,panes){
  const {k,q,post}=s
  const wall=edge(s,[side,-62.889],[side,front])
  wall.bar(.012,12.018,3.931,18.676,pearl,.342,-.258,milk,true)
  wall.panel(.034,11.98,3.927,18.665,'porcelain',.099)
  partition(s,panes,[side,-62.895],[side,-50.963],3.964,[[6.187,2.544]],false,3.105,glass)
  lights(s,panes,[side,-50.985],[side,front],3,.013,4.264,.109,glass,false)
  for(let j=0;j<3;j++)lights(s,panes,[side,-50.985],[side,front],3,4.24+j*3.747,7.989+j*3.747,.092,glass,false)
  wall.bar(11.936,wall.w,15.465,18.706,pearl,.387,-.211,milk,true)
  for(const v of [-62.157,-52.342,-46.655])post(693.441,v,1.773,1.282,-.039,15.733,pearl)
  for(const [x,z,w,d] of [[701.06,-46.002,16.611,.742],[693.444,-48.564,.588,5.577]])
    post(x,z,w,d,4.211,5.537,pearl,pearl,0,true)
  post(693.572,-56.887,2.078,9.722,3.95,15.661,pearl,white,0,true)
  for(let j=0;j<3;j++){
    const y=7.61+j*3.308
    post(694.618,-56.895,.04,10.212,y,y+.036,dark)
    for(let i=0;i<2;i++)post(694.609,-53.358-i*4.91-j%2*1.876,.047,.037,y-3.284,y,metal)
  }
  for(const [x,z,t] of [[699.4,-46.708,1.393],[693.579,-50.997,1.363],
      [693.818,-54.577,1.162],[693.852,-60.586,1.291],[698.308,-62.77,.829],
      [716.968,-46.667,1.142],[720.994,-55.065,1.18]])pot(s,x,z,t)
  const east=edge(s,[stairSide,front],[stairSide,-63.558])
  east.bar(.034,1.961,4.244,18.656,pearl,.281,-.126,white,true)
  east.bar(1.959,3.776,4.244,5.613,pearl,.281,-.126,white,true)
  east.bar(1.959,3.776,8.909,18.656,pearl,.281,-.126,white,true)
  east.bar(3.775,east.w,4.244,18.656,pearl,.281,-.126,white,true)
  east.bar(.009,1.457,-.026,4.284,milk,.278,-.121)
  east.bar(3.852,5.306,-.026,4.284,milk,.263,-.119)
  east.bar(8.366,east.w,-.022,4.284,milk,.274,-.119)
  const inner=edge(s,[stairSide,-63.477],[stairSide,front])
  for(let j=0;j<3;j++){
    const y=7.164+j*3.373
    inner.bar(1.146,13.376,y,y+.046,dark,.042,.162)
    for(let i=0;i<2;i++)inner.bar(2.116+i*5.006+1.791*(j%2),2.148+i*5.006+1.791*(j%2),y,y+3.373,dark,.042,.164)
  }
  // Open the passage through the landing to the glazed eastern return.
  post(713.463,-47.833,.498,4.873,4.155,15.755,pearl,pearl,0,true)
  post(718.989,-54.697,.239,16.479,5.943,14.692,milk)
  k.passage('Shaw centre · eastern upper corridor',q(714.734,-48.44,upper),
    q(717.517,-48.44,upper),q(717.517,-62.442,upper))
  for(const z of [-46.558,-49.961])post(713.468,z,.49,.788,-.014,4.233,pearl)
  const alcove=edge(s,[713.389,-55.684],[713.389,-50.684])
  for(const t of [0,1]){
    const a=.227+t*1.168
    alcove.bar(a,a+1.147,0,2.911,0x3f393d,.167,-.134)
    alcove.panel(a+.356,a+.65,1.2,1.888,0x1d242a,.048)
    alcove.bar(a+1.017-t*.908,a+1.057-t*.908,.776,1.303,metal,.106,.017)
  }
  alcove.bar(.018,2.784,2.904,4.471,0x4d4c46,.142,-.132)
  alcove.bar(2.761,4.998,3.96,6.682,white,.144,-.133)
  k.passage('Shaw centre · side door under the west stair',
    q(689.92,-56.691,-.019),q(side,-56.691,.017),q(700.296,-56.691,.017))
  k.passage('Shaw centre · through to the east return',
    q(708.722,-51.698,.019),q(714.655,-51.698,.019),q(723.169,-51.698,.006))
  const service=edge(s,[717.884,-59.646],[731.229,-59.646])
  service.bar(0,service.w,-.029,6.411,pearl,.287,-.148)
  for(const a of [2.44,5.31]){
    service.bar(a-.715,a+.705,.019,2.543,metal,.242,.039)
    service.panel(a-.631,a+.631,.055,2.346,0xb2b6b2,.294)
    service.panel(a-.022,a+.018,.044,2.332,onyx,.315)
    service.panel(a-.216,a+.224,2.39,2.522,black,.326)
    service.sign(a-.192,a+.192,2.399,2.518,'1  ▲','',{fg:'#f9c594'},.345)
  }
  for(let j=0;j<3;j++){
    post(725.374,-48.282-j*4.181,12.771,.153,6.114,6.169,white)
    s.diffuser(725.376,-48.282-j*4.181,6.105,12.757,.153,4.896,6.021,1.354)
  }
  k.flush('Shaw centre · curtain wall return and service lobby')
}

function lobby(s,panes){
  const {post,patch,k}=s
  const width=stairSide-side,mid=side+width/2
  patch(mid,-54.411,width-.014,18.104,'foyerMarble',.008)
  foyerSides(s,panes)
  for(const west of [true,false])foyerStair(s,panes,west)
  for(const [x,X,z,Z] of [[side,699.266,-63.549,-60.408],[699.263,711.691,-63.549,-61.333],
    [711.685,stairSide,-63.549,-60.408],[713.352,716.078,-49.545,-45.616],
    [716.033,719.483,-63.556,-45.629]]){
    post((X+x)/2,(Z+z)/2,X-x,Z-z,upper-.417,upper-.012,pearl,pearl,0,true)
    patch((X+x)/2,(Z+z)/2,X-x-.003,Z-z-.003,'porcelain',upper)
  }
  clearRail(s,panes,[696.929,-60.421],[699.29,-60.421],upper)
  clearRail(s,panes,[711.652,-60.421],[716.216,-60.421],upper)
  // The crest hangs on a dark oak plane above a freestanding desk.
  const panel=edge(s,[699.263,-61.087],[711.692,-61.087])
  panel.bar(0,panel.w,-.028,14.241,wood,.249,-.272)
  panel.panel(.012,panel.w-.01,0,14.132,'timber',.006,0xffe4dd)
  panel.bar(0,panel.w,2.635,3.135,0x433a39,.169,.021)
  for(let i=1;i<8;i++)panel.bar(i*1.554,i*1.554+.018,3.117,14.19,0x714533,.026,.008)
  plaque(panel,6.186,7.384,4.316)
  for(const [x,X] of [[699.242,699.385],[711.574,711.689]])post((x+X)/2,-62.212,X-x,2.325,0,14.13,wood)
  for(const [a,b] of [[side,696.005],[698.602,712.179],[714.821,stairSide]]){
    post((a+b)/2,-63.386,b-a,.197,-.022,5.787,white)
    const A=a===side?side:a,B=a===side?694.612:b
    post((A+B)/2,-63.386,B-A,.197,5.779,14.236,white)
  }
  for(const x of [697.298,713.498]){
    const e=edge(s,[x-1.32,-63.122],[x+1.32,-63.122])
    e.bar(0,2.636,2.824,3.204,dark,.397,-.375,onyx,true)
    e.bar(0,2.636,3.184,5.612,pearl,.406,-.394,pearl,true)
    e.bar(x<700?1.521:0,2.641,5.678,14.291,pearl,.418,-.401)
    for(const t of signs){
      const u=t*1.197
      post(x+u,-63.709,.128,1.381,-.023,2.848,0x4a3431)
      post(x+.104*t+u,-63.329,.046,.287,1.033,1.336,metal)
    }
    e.sign(.676,1.972,2.851,3.18,'大礼堂','AUDITORIUM',{fg:'#fdf4d4',bg:'#51413a'},.052)
  }
  for(const [y,Y,w,d,c] of [[0,.137,6.706,.583,dark],[.136,.893,6.881,.78,0x726358],
       [.884,.951,6.913,.841,0xe6ddc5]])post(705.059,-59.478,w,d,y,Y,c)
  const H=14.111
  post(mid,-54.381,width,18.055,H,H+.347,white,pearl,0,true)
  post(mid,-62.222,width,2.827,H,H+.351,white,pearl,0,true)
  for(let i=0;i<5;i++){
    const z=-47.124-i*3.401
    post(mid,z,width-.144,.147,H-.04,H+.013,0xc8c5bb)
    for(let j=0;j<5;j++){
      const x=695.849+j*4.425
      post(x,z-1.167,.252,.262,H-.059,H,metal)
      post(x,z-1.167,.204,.215,H-.072,H-.056,white)
      s.diffuser(x,z-1.167,H-.073,.206,.217,7.871,14.137,1.839)
    }
    post(712.945,z-1.384,1.704,.349,H-.036,H-.014,0x969b98)
  }
  for(const x of [698.061,712.651]){
    post(x,-61.172,.326,.331,5.514,5.558,white)
    s.diffuser(x,-61.172,5.494,.326,.331,4.981,5.544,1.234)
  }
  k.flush('Shaw centre · twin stairs, atrium and oak reception desk')
}

export function shawCentre(base,g){
  const s=room(base,0,0,0,datum),{k}=s,panes=[]
  k.flush('Li Wen Hall · podium and lake entrance')
  k.art.area('Shaw centre · approach and enclosure')
  forebridge(s,g,panes)
  frontWall(s)
  serviceWing(s,panes)
  shell(s,panes)
  k.art.area('Shaw centre · foyer',.166)
  lobby(s,panes)
  shawAuditorium(s)
  shawMusic(s,panes)
  k.flush('Shaw centre · auditorium and concert hall')
  entranceGlass(k,panes,'Shaw centre · balustrades, entrance and internal glazing')
  k.art.area('Li Wen Hall · Swan Lake and Conference Building I')
}
