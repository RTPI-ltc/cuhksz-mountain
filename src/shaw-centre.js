// Run Run Shaw International Conference Centre. The first-floor public
// plan fixes the axes of the theatres. Register the south front to VR 9,
// the west return to VR 124 and the lane to the two reverse shots in 5/6.
// Offsets to neighbouring buildings and rooftop services are estimated.
import {glassPair} from './passage-doors.js'
import {turf} from './grade.js'
import {signs,pi,rectCorners} from './site.js'
import {edge,metal,concrete,frame,milk,parapet} from './envelope.js'
import {room,white,partition} from './community-rooms.js'
import {lights} from './sports-fixtures.js'
import {beam} from './spatial.js'
import {clearRail} from './clear-rail.js'
import {entranceGlass} from './teaching-halls.js'
import {raised} from './cast-type.js'
import {shawLobby} from './shaw-lobby.js'
import {shawAuditorium,shawMusic} from './shaw-theatres.js'

const datum=.792,glass=0xb6bbb7,pearl=0xebebe7,onyx=0x3b3b39,ash=0xd9d6cb
const front=-42.57,side=695.7,stairSide=717.806,door=704.9
const ink=0x40393a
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
  const run=west?1.181:1.162,first=west?1.298:.512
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
  plate(685.624,side,-76.461,front-.034,-.027)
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
  const landing=-39.181
  k.passage('Shaw centre · from the bridge into the lobby',
    q(bridge,-34.629,-.013),q(bridge,landing,-.013),
    q(door,landing,-.013),q(door,front,.017),q(704.588,-55.237,.014))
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
  post(685.703,-30.013,.289,25.462,-6.623,-.304,pearl)
  const flank=edge(s,[685.877,-17.261],[685.877,-42.587])
  flank.curtain(-5.147,-.639,1,1.634,{fins:.14,trim:metal})
  g.patch(726.328,-35.611,11.646,9.885,'lawn',.136)
  g.tree(725.72,-27.889,4.381,.577,2,.148)
  g.rail([733.436,-41.992],[733.436,-29.485],.112,1.019)
  k.flush('Shaw centre · raised approach, parallel walks and undercroft')
}

function frontWall(s){
  const {post,k,q}=s,panes=[]
  const b=710.864,width=b-side,delta=width/10
  const low=3.494,hi=13.56
  const f=edge(s,[side,front],[b,front])
  partition(s,panes,[side,front],[b,front],low,[[door-side,3.796,'Shaw entrance',glassPair('Shaw main',89,{frame:0x464949,radius:2.794})]],false,3.196,glass)
  // Read from opposite sides of the same glazing. The middle spandrel
  // is inside the curtain wall. Its shadow can also be seen from the bridge.
  for(const [h,H] of [[low,5.82],[5.839,7.172],[7.19,10.411],[10.43,hi]])
    lights(s,panes,[side,front],[b,front],10,h,H,.072,0x91999f,false)
  f.bar(.02,width,5.771,7.202,0xb8bab8,.449,-.569,milk,true)
  f.bar(.054,width,5.701,5.806,0x797979,.446,-.568)
  for(const m of signs)post(door+m*1.921,front-.044,.182,.298,-.017,3.541,0x383735)
  post(door,front-.114,4,.298,3.146,3.573,0x36363b)
  for(const j of [0,4,8]){
    const a=delta*j
    f.bar(a+.089,a+delta-.096,-.02,hi,pearl,.311,-.304)
    f.bar(a+.117,a+delta-.124,-.007,hi,0xc5cace,.029,.006)
    for(let i=0;i<11;i++)f.bar(a+.15+i*.115,a+.178+i*.115,.012,hi,0xefefe8,.065,.042)
    for(const z of [3.517,6.886,10.434])f.bar(a+.048,a+delta-.046,z,z+.052,metal,.091,.039)
    const X=j===0?-8.8:j===4?-3:3
    post(705.35+X,front-.662,j===0?1.575:1.051,1.199,-.025,hi,0xc1c0b8)
    for(const m of signs)post(705.35+X+m*(j===0?.808:.55),front-.65,.065,1.201,0,hi,0xe2e1d9)
  }
  const seam=.434
  f.bar(-.037,width,hi,16.338,pearl,.713,-.502,milk,true)
  f.panel(.004,seam,hi,16.311,'porcelain',.231)
  f.bar(seam-.033,seam+.037,hi,16.328,metal,.088,.227)
  f.panel(seam,width-.002,hi,16.311,'porcelain',.239)
  for(const [j,ch] of Array.from('逸夫國際會議中心').entries()){
    const u=2.046+j*1.532
    raised(f,ch,u,u+.878,14.464,15.568,.267,.07,ink,metal,600,
      '"Kaiti SC", "STKaiti", "KaiTi", "Songti TC", serif')
  }
  raised(f,'Run Run Shaw International Conference Centre',2.094,13.505,13.841,14.192,.266,.043,ink,metal,500)
  const east=edge(s,[b,front],[stairSide,front])
  east.bar(0,east.w,-.119,16.328,pearl,.416,-.23,pearl,true)
  east.panel(.01,4.095,.02,16.316,'porcelain',.229)
  east.panel(4.111,5.298,.033,16.318,0x302f32,.234)
  east.panel(4.166,5.222,.221,16.182,'louver',.248,0x585658)
  east.panel(5.306,east.w-.003,.013,16.311,'porcelain',.239)
  for(const u of [4.094,5.302])east.bar(u-.054,u+.055,-.016,16.321,onyx,.146,.239)
  banner(east)
  f.bar(-.27,width+.042,3.386,3.532,glass,2.012,-.077,milk,true)
  f.bar(-.288,width+.048,3.429,3.581,metal,.094,1.903,milk,true)
  for(let i=0;i<=10;i++){
    f.bar(i*delta-.046,i*delta+.039,3.295,3.414,metal,1.951)
    f.l.post(i*delta,.721,.08,.083,3.248,3.31,white)
  }
  k.threshold(q(door,front,.026),s.angle,3.52)
  k.flush('Shaw centre · ten bays, cast lettering and threshold')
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
  print([q(.043,.369,.178),q(4.066,.369,.178),q(4.066,.369,16.218),q(.043,.369,16.218)])
  for(const y of [.117,16.228])e.bar(-.024,4.107,y,y+.074,metal,.163,.302)
}


// The glazed stair hall drops below the bridge. Leave the void open down
// to the lower floor, including the intermediate landing under the lift.
function serviceWing(s,panes){
  const {k,post,patch}=s
  const x=717.806,end=734.116,z=-55.163
  const face=edge(s,[x,front],[end,front])
  face.bar(0,7.004,6.116,10.052,pearl,.413,-.275,milk,true)
  face.panel(.018,6.991,6.128,10.031,'porcelain',.182)
  post(721.306,-48.604,7.015,12.004,6.15,10.045,pearl,pearl,0,true)
  patch(721.306,-48.604,7.012,12.004,'sedum',10.063,0xbac590)
  for(const [a,b,n] of [[[x,front],[end,front],10],[[end,front],[end,z],8]]){
    const e=edge(s,a,b)
    e.bar(0,e.w,-6.273,-4.915,concrete,.245,-.136)
    for(let i=0;i<3;i++){
      const h=-4.89+3.664*i
      lights(s,panes,a,b,n,h,h+3.647,.104,0xb4b9bb,false)
    }
    e.bar(0,e.w,6.014,6.114,metal,.262,-.131)
    for(let j=0;j<=n;j++){
      const position=j*e.w/n
      e.bar(position-.043,position+.043,-4.872,6.114,0x9fa4a6,.254,-.132)
      if(j===1||j===4||j===n-1){
        e.bar(position+.047,position+1.288,-4.879,5.982,0xe4e2e1,.326,-.297)
        for(let t=0;t<10;t++)e.bar(position+.078+t*.119,position+.112+t*.119,-4.855,5.977,
          0xbdbfbc,.099,.035)
      }
    }
  }
  post(726.941,-48.91,14.264,12.676,5.82,6.074,white,pearl,0,true)
  patch(729.479,-48.914,9.244,12.665,'sedum',6.089)
  post(724.681,-48.92,18.804,12.688,-5.647,-4.933,concrete)
  patch(724.68,-48.925,18.792,12.683,'porcelain',-4.899)
  post(724.773,-54.754,18.625,.206,-4.966,4.507,pearl)
  post(729.419,-54.754,9.423,.206,4.507,6.047,pearl)
  for(const u of [715.342,724.754,733.426])post(u,-43.242,.627,.647,-5.177,5.914,pearl)
  // This flight is visible through the gap beside the east lift in 124l.
  const x0=715.15,z0=-53.265
  for(let j=0;j<2;j++)for(let i=0;i<16;i++){
    const u=x0+j*6.02+(i+.5)*.28,h=-.15*(i+1+j*16)
    post(u,z0,.282,2.43,h-.331,h-.02,pearl,milk,0,true)
    patch(u,z0,.28,2.417,'porcelain',h)
    patch(u-.103,z0,.046,2.417,metal,h+.012)
  }
  post(720.399,z0,1.545,2.43,-2.726,-2.426,pearl,milk,0,true)
  patch(720.397,z0,1.54,2.416,'porcelain',-2.401)
  for(const d of signs){
    const a=z0+d*1.166
    for(const [u,v,h,H] of [[715.138,719.624,0,-2.4],[719.624,721.175,-2.4,-2.4],[721.175,725.645,-2.4,-4.8]]){
      beam(k,s.q(u,a,h+1.087),s.q(v,a,H+1.087),.048,.052,metal)
      for(let i=0;i<5;i++)post(u+(v-u)*i/5,a,.042,.046,h+(H-h)*i/5-.156,h+(H-h)*i/5+1.081,metal)
      panes.push([s.q(u,a,h),s.q(v,a,H),s.q(v,a,H+1.031),s.q(u,a,h+1.031)])
    }
  }
  // The tall slots can be traced from opposite ends of the lane.
  // Use the measured spacing over the music hall and a second run
  // on the taller block, leaving room beside the rear service door.
  const band=edge(s,[733.422,-55.121],[733.422,-113.54])
  const seam=19.164,high=16.304
  band.bar(0,seam,-5.154,13.185,onyx,.101,.583)
  band.panel(0,seam,0,13.112,'porcelain',.698,0xedebe7)
  band.bar(seam,band.w,-2.16,high,onyx,.341,-.268)
  band.panel(seam,band.w,-.498,high,'louver',.102,0x434345)
  const slots=[]
  for(let i=0;i<4;i++)slots.push(22.943+i*4.504)
  for(let i=0;i<5;i++)slots.push(39.045+i*3.464)
  let start=seam
  for(const t of [...slots,band.w+.568]){
    const b=t-.563
    band.bar(start,b,-.513,high,pearl,.597,.083)
    band.panel(start,b,-.497,high-.02,'quartz',.694,0xedeefc)
    band.bar(start,b,high-.03,high+.143,metal,.762,-.008)
    if(t<band.w){
      band.panel(b+.015,t+.552,-.527,high-.046,'louver',.583,0x27242a)
      for(const m of signs)band.bar(t+m*.535-.021,t+m*.535+.026,-.531,high,0x39323a,.589,.108)
    }
    start=t+.563
  }
  band.bar(31.244,55.613,-.606,.442,0xa69f99,.719,.104)
  band.bar(31.244,55.613,.412,.449,ash,.813,.105)
  // A sill, one slit and a cantilever over the door at the north end.
  const endBay=edge(s,[734.116,-110.712],[734.116,-113.547])
  endBay.panel(1.133,1.554,2.264,4.987,'louver',.074,0x35343c)
  endBay.door(1.327,1.416,2.173,-.546,2,.098,false)
  endBay.bar(.295,2.462,1.822,1.937,metal,1.015,.051,concrete,true)
  post(735.407,-84.376,3.031,48.884,-1.16,-.59,concrete,concrete,0,true)
  patch(735.409,-84.381,3.042,48.868,'granite',-.571)
  k.flush('Shaw centre · eastern glazed stair and vertical stone piers')
}

// The small free-standing bench and posts sit beyond the transverse
// joint in the court. Keep the lawn bank off the glass doors.
function westGarden(s){
  const {k,q,post,patch}=s
  const H=(x,z)=>{
    const a=(x-665.6)/20,b=(-z-43)/24
    return -.752+Math.sin(pi*a)**1.3*Math.sin(pi*b)**1.38*(3.582+.624*Math.cos((x+z)*.33))+
      .719*a**4
  }
  for(let i=0;i<20;i++)for(let j=0;j<24;j++){
    const x=665.6+i,z=-43-j
    const P=[[x,z-1],[x,z],[x+1,z],[x+1,z-1]]
    turf(k,P.map(([a,b])=>q(a,b,H(a,b))),P,0xe2f19e)
  }
  for(const [x,z,r] of [[666.77,-47.44,3.85],[668.671,-57.31,3.83],[674.73,-45.68,3.4],
    [666.86,-62.19,3.684],[680.742,-64.311,2.412]])s.tree(x,z,r,.578,3,H(x,z)-.061)
  for(let i=0;i<14;i++){
    const x=672.147+.516*Math.cos(i*.468),z=-49.242-i*.775,y=H(x,z)
    post(x,z,1.017,.795,y-.277,y+.413,0x6b8b41)
    patch(x,z,1.024,.794,'hedge',y+.427)
  }
  post(685.626,-55.207,.159,24.134,-1.345,.025,concrete)
  for(const z of [-59.444,-55.277,-51.016]){
    post(686.764,z,.099,.103,-.062,1.748,metal)
    post(686.764,z,.158,.131,1.64,1.79,frame)
    post(686.781,z,.124,.09,1.644,1.734,milk)
  }
  for(const z of [-55.41,-60.873]){
    for(const m of signs){
      post(689.522,z+m*.931,.561,.068,-.036,.431,frame)
      post(689.304,z+m*.931,.071,.061,.412,.817,frame)
    }
    for(let i=0;i<5;i++)post(689.318+i*.108,z,.091,2.362,.403,.467,0x5f4336)
    for(let i=0;i<3;i++)post(689.342,z,.061,2.362,.54+i*.094,.616+i*.094,0x614537)
  }
  patch(691.588,-55.167,.152,23.762,'grill',-.018)
  k.flush('Shaw centre · west entrance forecourt and lawn')
}

function shell(s){
  const {post,k,patch}=s
  const north=-111.853,tower=16.32
  const clad=(a,b,lo,hi,key='porcelain')=>{
    const f=edge(s,a,b)
    f.bar(0,f.w,lo,hi,pearl,.272,-.267)
    f.panel(.009,f.w-.012,lo+.012,hi-.006,key,.028)
    return f
  }
  const terrace=(x,X,z,Z,h,kerb=true)=>{
    const u=(x+X)/2,v=(z+Z)/2,w=X-x,d=Z-z
    post(u,v,w,d,h-.356,h,pearl,concrete,0,true)
    patch(u,v,w-.044,d-.044,'sedum',h+.018)
    if(kerb)parapet(s,rectCorners(u,v,w,d),h,pearl,.146,.208)
  }
  // The two halves share a rear return with re-entrant slots. The
  // highest part sits over the stage at the east end of the house.
  const rear=clad([734.116,north],[684.69,north],-2.101,tower,'quartz')
  post(732.607,-112.615,2.797,1.788,-.56,tower,pearl)
  patch(732.538,-112.643,2.756,1.775,'sedum',tower+.021)
  for(let i=0;i<9;i++){
    const a=4.612+i*4.922
    rear.bar(a,a+1.017,-.504,tower-.013,0x2d2d33,.096,.072)
    rear.panel(a+.024,a+.997,.032,tower-.03,'louver',.173,0x403b38)
    if(i%2===1){
      rear.bar(a-.681,a+1.695,2.584,2.697,metal,.97,.121)
      rear.door(a+.549,1.826,3.134,-.565,2,.218,false)
    }
  }
  clad([684.69,north],[684.69,-68.071],-1.022,tower)
  clad([684.69,-68.071],[695.768,-68.071],-.117,5.292)
  clad([684.69,-77.009],[695.707,-77.009],5.164,tower)
  terrace(684.69,695.719,-77.11,-68.062,5.291)
  // A shallow bay on the west contains the return behind the two
  // auditorium doors. It is capped below the tall main terrace.
  const wing=clad([678.633,-105.731],[678.633,-84.289],-1.265,9.121)
  for(const z of [-105.722,-84.302])clad([678.634,z],[684.891,z],-.984,9.111)
  for(const a of [1.649,7.268,12.511,18.101]){
    wing.reveal(a,a+1.131,2.411,4.456,.078,0xc7d2d9,frame,1)
    wing.reveal(a,a+1.131,6.74,8.299,.078,0x8e9fad,frame,1)
  }
  terrace(678.615,684.739,-105.74,-84.244,9.101)
  post(681.768,-94.93,6.637,21.409,-2.113,-.077,concrete)
  post(709.92,-94.466,47.887,34.577,-2.211,-.057,concrete)
  post(705.398,-59.39,19.547,34.37,-5.754,-.071,concrete)
  post(724.797,-66.45,18.818,22.692,-5.423,-.071,concrete)
  post(689.948,-89.89,10.583,43.516,-3.367,-.089,concrete)
  terrace(684.671,734.074,north,-76.443,tower)
  terrace(side,stairSide,-76.451,front,16.282,false)
  terrace(stairSide,734.102,-76.502,-74.238,tower-.012,false)
  terrace(stairSide,734.113,-74.319,-54.994,13.18)
  clad([stairSide,-76.558],[stairSide,-54.629],13.162,tower)
  clad([stairSide,-54.626],[stairSide,front],5.921,tower)
  clad([stairSide,-54.669],[724.816,-54.669],9.945,13.194)
  clad([724.816,-54.669],[734.118,-54.669],5.832,13.194)
  clad([stairSide,-74.286],[734.116,-74.286],13.017,tower)
  clad([side,-42.557],[side,-76.655],12.585,tower)
  clad([side,-50.874],[side,-76.573],3.39,12.592)
  // Fly tower over the stage and staggered plant screens on the lower roof.
  for(const [x,z,w,d,h] of [[722.643,-97.172,20.979,29.313,5.622],[701.97,-94.755,12.726,13.735,.871]]){
    post(x,z,w,d,tower-.113,tower+h,pearl,concrete)
    patch(x,z,w-.082,d-.105,'sedum',tower+h+.022)
    parapet(s,rectCorners(x,z,w,d),tower+h,pearl,.143,.271)
  }
  for(const x of [699.164,710.789])for(let j=0;j<3;j++){
    const z=-50.415-j*9.942
    post(x,z,2.788,1.931,16.253,17.074,0x527b35)
    post(x,z,2.893,2.062,17.065,17.145,0x66973c)
    post(x+1.774,z,.823,.681,16.349,16.972,0x608c30)
  }
  k.flush('Shaw centre · foyer, music hall and transverse fly tower')
}

export function shawCentre(base,g){
  const s=room(base,0,0,0,datum),{k}=s,panes=[]
  k.flush('Li Wen Hall · podium and lake entrance')
  k.art.area('Shaw centre · approach and enclosure')
  forebridge(s,g,panes)
  frontWall(s)
  serviceWing(s,panes)
  shell(s)
  westGarden(s)
  k.art.area('Shaw centre · foyer',.166)
  const hall=room(s,705.35,-42.22)
  shawLobby(hall,panes)
  shawAuditorium(hall,panes)
  shawMusic(hall,panes)
  k.flush('Shaw centre · auditorium and concert hall')
  entranceGlass(k,panes,'Shaw centre · balustrades, entrance and internal glazing')
  k.art.area('Li Wen Hall · Swan Lake and Conference Building I')
}
