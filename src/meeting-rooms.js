// Conference Complex II. The early plans give the external grid.
// VR 141 shows 101 set up with draped classroom tables and, opposite
// the stage, green folding panels on the left and a booth on the right.
import {edge,metal} from './envelope.js'
import {pi,signs} from './site.js'
import {room,partition,white,black} from './community-rooms.js'
import {boards} from './meeting-boards.js'
import {coffer} from './theatre-seating.js'
import {fittings} from './fittings-batch.js'
import {glassPair} from './passage-doors.js'
import {auditorium} from './meeting-auditorium.js'

const oak=0x85401e,cream=0xe2c49c,ivory=0xd6b8a6,silk=0xe9cfb9
const walnut=0x45221a,dark=0x1c171c
const center=-145.503,front=-135.163,ceiling=6.246,north=-152.254,returnWall=-138.575

function banquetChair(s){
  const {post,k,q}=s
  post(0,.013,.454,.448,0,.444,0xaa8c79)
  post(0,-.031,.474,.443,.441,.51,0xf1d8c4)
  for(const m of signs)for(const v of [-.157,-.019,.132]){
    k.quad(q(m*.252,v-.048,.018),q(m*.264,v+.051,.031),
      q(m*.232,v+.046,.461),q(.227*m,v-.035,.461),silk)
  }
  let prev
  for(let i=0;i<=8;i++){
    const a=pi*i/8,u=.244*Math.cos(a),h=.738+.099*Math.sin(a)
    const P=[q(u,.116,.437),q(u,.181,h),q(u,.241,h),q(u,.214,.437)]
    if(i)for(let j=0;j<3;j++)k.quad(prev[j],P[j],P[j+1],prev[j+1],j===1?0xe7d6c8:j===0?0xcfb2a1:0xc0a292)
    prev=P
  }
}

// Each skirt shares the same outline, gathered below the edge and
// splayed at the hem. The exposed short ends stop before the aisle.
function skirt(s,L){
  const {q,k}=s
  const n=L>.8?12:5
  const tint=[0xb19481,0xcdaf9e,0xe2cbbd,0xc2a392,0x977866]
  let prev
  for(let j=0;j<=n*5;j++){
    const b=j%5,fold=[-.015,.003,.018,.007,-.018][b]
    const t=j/(n*5)-.5,flare=1+Math.sin(j*.33)*.146
    const u=L*t,z=Math.sin(3.17*j)*.004
    const next=[
      q(u,0,.697),q(u*1.011,.013+fold*.315,.641),
      q(u*1.038+.005*Math.sin(1.34*j),.032+fold*flare,.372+z),
      q(u*1.074,.049+fold*1.446*flare,.018+z+.008*Math.cos(.811*j))
    ]
    if(prev)for(let i=0;i<3;i++)k.quad(prev[i],next[i],next[i+1],prev[i+1],tint[b])
    prev=next
  }
}

function banquetPlaces(s){
  const {post,k}=s,places=[],sides=[],ends=[]
  // Under the camera one gap in the ranks meets the long centre aisle.
  for(const u of [711.357,712.886,714.436,715.861,717.411,718.961,720.472]){
    for(const m of signs){
      const v=center+2.842*m
      for(let t=-1;t<=1;t++){
        const z=v+t*1.519
        post(u,z,.578,1.48,.026,.675,0xa18677)
        post(u,z,.618,1.516,.673,.705,0xc9a995,0xf3ded0)
        for(let j=0;j<3;j++){
          const x=u+.583,v=z+(j-1)*.505
          places.push([s,x,v,.011,-pi/2])
          k.art.contact(s,x,v,.476,.47,0,.421)
        }
        for(const side of signs)sides.push([s,u+.306*side,z,0,-side*pi/2])
        if(t)ends.push([s,u,z+t*.756,0,t===1?0:pi])
        k.art.contact(s,u,z,.641,1.485,0,.427)
      }
    }
  }
  fittings(k,'Conference II · 101 long skirts',sides,t=>skirt(t,1.512))
  fittings(k,'Conference II · 101 end skirts',ends,t=>skirt(t,.618))
  fittings(k,'Conference II · 101 banquet chairs',places,banquetChair)
}

// Shallow light cones from the recessed lamps on the stage wall and
// timber piers. Colours are interpolated over the finish, at no extra
// cost per pixel while walking.
function washers(e,key,a,b,low,H,lamps,d,strength=.631){
  const {q,k}=e.l,n=Math.ceil((b-a)/.237),levels=[low,low+.19,H-2.34,H-1.38,H-.831,H-.414,H-.166,H]
    .filter(y=>y>=low).sort((x,y)=>x-y)
  const tint=(x,y)=>{
    let light=0
    const r=H-y
    for(const l of lamps)light+=Math.exp(-((x-l)**2)/(.127+.103*r)-((r-.557)**2)/2.477)
    const v=Math.round(Math.min(255,(156+17*Math.min(1,y-low)+126*light*strength)*(r<.081?.84:1)))
    return Math.min(255,v+15)*65536+v*256+Math.max(0,v-14)
  }
  const [w,h]=k.art.surfaces[key]
  for(let i=0;i<n;i++)for(let j=1;j<levels.length;j++){
    const x=a+(b-a)*i/n,X=a+(b-a)*(i+1)/n,y=levels[j-1],Y=levels[j]
    const p=[[x,y],[X,y],[X,Y],[x,Y]]
    k.art.skin(key,p.map(([u,v])=>q(u,d,v)),X-x,Y-y,p.map(v=>tint(...v)),x/w,y/h)
  }
}

function glassLobby(s,panes){
  const {post,k,q}=s
  post(701.858,-144.063,.456,18.172,-.048,9.254,white)
  post(725.137,-144.089,2.173,17.918,-.027,9.465,white)
  const face=edge(s,[701.591,front],[726.233,front])
  face.bar(0,15.526,-.055,9.489,white,.283,-.139)
  face.bar(15.487,face.w,2.651,9.486,white,.286,-.14)
  face.bar(22.413,face.w,-.051,3.768,ivory,.286,-.142)
  face.panel(.106,face.w-.007,4.059,9.12,'porcelain',.153)
  const x0=717.101,x1=724.006
  const doors=[718.31,720.554,722.799]
  partition(s,panes,[x0,front],[x1,front],2.647,
    doors.map((x,i)=>[x-x0,1.887,'',glassPair('Conference II 101 '+i,90,{frame:walnut})]),false,2.517,walnut)
  for(const x of doors){
    k.threshold(q(x,front,0),s.angle,1.648)
    k.passage('Conference II · banquet doors',q(x,-132.192,-.022),q(x,-137.169,.003))
  }
  face.bar(18.221,19.707,2.656,3.082,oak,.104,.171)
  face.sign(18.268,19.662,2.677,3.047,'101 宴会厅','BANQUET HALL',{fg:'#ffeed5',bg:'#74441e'},.286)
  for(let j=0;j<3;j++)face.bar(4.46+j*3.907,4.491+j*3.907,.083,3.64,0xcac4b9,.026,.148)
}

function rear(s){
  const {post}=s
  post(724.012,-144.059,.358,18.291,-.033,9.485,walnut)
  const e=edge(s,[723.853,-153.114],[723.853,front-.159])
  e.panel(.016,e.w-.01,.016,ceiling+.031,'banquetVein',.023)
  const door=-145.171
  for(const m of signs){
    post(723.762,door+m*.317,.092,.626,.018,2.032,0x31421f)
    post(723.694,door+m*.059,.052,.028,.932,1.121,0xab9957)
    post(723.721,door+m*.653,.088,.066,.008,2.073,0x1e1d14)
  }
  post(723.745,door,.13,1.373,2.017,2.111,0x1f2115)
  post(723.67,door,.118,.291,2.115,2.214,0x305f37)
  // Four dark panes in the observation opening with pale bronze stops.
  for(const h of [1.017,2.294])post(723.699,-140.997,.136,4.093,h,h+.069,0xad825b)
  for(let j=0;j<4;j++){
    const u=10.113+j*1.013
    e.panel(u,u+.987,1.084,2.305,0x28170f,.108)
    e.panel(u+.047,u+.36,1.142,2.27,0x493633,.118)
    e.panel(u+.471,u+.876,1.133,2.197,0x201a13,.128)
    e.bar(u-.053,u+.028,1.043,2.327,0x85694f,.112,.132)
  }
  e.bar(14.117,14.175,1.043,2.327,metal,.112,.132)
  for(let i=0;i<6;i++){
    const z=-152.312+.845*i
    s.panel([723.724,z],[723.472,z+.378],.015,ceiling,0x0e4134)
    s.panel([723.472,z+.378],[723.724,z+.849],.015,ceiling,0x0c5445)
  }
  post(723.647,-136.99,.194,1.831,.018,2.28,0x411d13)
  post(723.519,-136.99,.052,.054,.102,2.256,0x271513)
  post(723.511,-136.99,.083,.316,2.359,2.493,0x246444)
}

function sides(s){
  const {post}=s
  const south=edge(s,[717.111,front-.166],[702.023,front-.166])
  south.panel(.004,south.w,.015,2.654,'banquetPiers',.038,0xa88063)
  south.bar(-6.713,south.w,2.614,2.803,0xd5ad77,3.246,.006,cream,true)
  south.bar(-6.711,south.w,2.691,5.391,0xe2c8a6,3.217,.002)
  south.bar(-6.713,south.w,5.38,ceiling+.032,0x743412,.864,.021)
  south.panel(-6.711,7.951,5.39,ceiling-.001,'banquetPiers',2.704,0xbd9a77)
  washers(south,'banquetPlaster',-6.715,7.942,2.699,5.367,[-3.023,-.028,2.911,5.904],3.224,.363)
  washers(south,'banquetPlaster',7.95,south.w,2.69,ceiling,[9.685,12.102,14.114],3.224,.427)
  for(const x of [.974,7.861])south.bar(x,x+.113,5.334,ceiling,oak,1.117,2.119)
  for(let j=0;j<17;j++){
    const u=j*1.305-6.455
    south.bar(u,u+.008,2.747,5.332,0xb49a82,.012,3.226)
  }
  for(const h of [4.251,5.267])south.bar(-6.72,15.021,h,h+.009,0xbca58b,.016,3.227)
  for(let j=0;j<7;j++)s.diffuser(703.34+3.169*j,-137.53,2.594,.11,.109,3.633,2.712,.671)
  // Paired high and low openings are separated by tall maple piers.
  const glass=edge(s,[702.116,-153.196],[723.935,-153.196])
  glass.panel(.01,glass.w,.006,9.168,walnut,.044)
  for(let j=0;j<9;j++){
    const x=702.635+j*2.509
    const u=x-702.116
    glass.panel(u-.439,u+1.756,.111,ceiling-.286,0xb9d9e8,.129)
    if(j<8){
      const a=u+1.761
      glass.panel(a,a+.765,.001,ceiling-.112,0xa6cee3,.142)
      for(const v of [.012,.369,.752])glass.bar(a+v-.026,a+v+.026,.013,ceiling,0x423135,.081,.146)
      glass.bar(a,a+.76,2.034,2.373,0x933819,.637,.196)
      glass.bar(a,a+.76,.012,.126,0x422016,.182,.144)
      glass.bar(a,a+.76,5.211,5.355,0x3d281c,.157,.172)
    }
    glass.bar(u-.441,u+1.781,2.189,2.521,oak,.339,.197)
    glass.bar(u-.441,u+1.781,3.726,4.655,0x231b17,.22,.179)
    glass.bar(u-.081,u+.018,.112,ceiling,0x342526,.163,.184)
    const pier=edge(s,[x,north],[x+1.774,north])
    pier.bar(0,1.774,0,ceiling+.176,oak,.922,-.928)
    washers(pier,'banquetPiers',0,1.774,.007,ceiling,[.887],.012,.691)
    for(let j=0;j<19;j++){
      const u=.034+j*.093
      pier.bar(u,u+.006,.008,ceiling,0x612906,.007,.013)
    }
    for(const h of [2.914,4.496])pier.bar(0,1.774,h,h+.011,0x733918,.019,.004)
    s.diffuser(x+.887,north+.527,ceiling-.119,.119,.118,2.185,6.018,1.827)
  }
  post(723.253,-152.672,1.033,1.002,-.031,7.041,oak)
  // The taller screen at the south return shades the reception wall.
  post(702.15,-137.042,.211,3.032,-.019,ceiling+.057,0xab7245)
  for(const z of [-136.224,-137.794]){
    post(702.33,z,.182,1.474,.003,2.137,0x452113)
    post(702.436,z,.016,.041,.021,2.106,0x150f0d)
    post(702.452,z,.051,.196,2.184,2.266,0x23864f)
  }
  post(703.211,-138.551,2.362,.086,2.66,ceiling,0xdbc6a9)
  for(const m of signs){
    const x=m>0?711.463:710.922,z=m>0?-139.049:-151.235
    post(x,z,.176,.228,.03,4.216,0x191519)
    post(x,z,.406,.461,.011,.271,dark)
    post(x,z,.199,.263,4.051,4.491,0x1d1b1e)
  }
  post(706.209,-151.512,.167,.177,.014,2.792,0x151317)
  for(const x of [705.271,706.167,707.063]){
    post(x,-136.314,.782,.678,.048,.877,0x1d1c1b)
    for(const h of [.133,.699,.888])post(x,-136.314,.813,.716,h,h+.031,metal)
    for(const m of signs)post(x+m*.366,-136.672,.037,.05,.047,.884,metal)
  }
}

function platform(s){
  const {post,k,q}=s
  const stage=edge(s,[702.115,-138.515],[702.115,north])
  washers(stage,'banquetPlaster',.009,stage.w,-.006,ceiling+.045,[1.891,3.956,6.021,8.086,10.151,12.216],.032,.781)
  stage.bar(3.04,10.941,.445,4.965,0x19151a,.126,.073)
  stage.bar(3.119,10.862,.508,4.893,0x100e13,.064,.202)
  for(let j=0;j<5;j++)s.diffuser(702.898,-140.406-j*2.065,ceiling-.161,.158,.169,2.166,6.301,1.182)
  stage.bar(12.451,13.519,0,2.134,0x562f20,.094,.069)
  stage.bar(12.521,13.439,.013,2.049,0xbf9760,.05,.164)
  stage.bar(13.048,13.187,.011,2.033,0x7794a1,.049,.228)
  stage.bar(12.856,13.111,2.172,2.287,0x27743f,.128,.051)
  const edgeX=705.894
  post((702.112+edgeX)/2,center,edgeX-702.112,11.516,-.014,.482,0x371c43,0x913983)
  for(let j=0;j<3;j++){
    const x=edgeX+.177+.341*j,h=.369-.12*j
    post(x,center,.357,11.566,.004,h,0x342038,0x956799)
    post(x+.164,center,.019,11.56,h-.022,h+.001,0x9d779e)
  }
  for(const m of signs){
    post(705.451,center+2.685*m,.389,.649,.486,.713,0x211d24)
    post(705.643,center+2.685*m,.038,.592,.537,.688,0x100f12)
  }
  // A temporary purple strip covers only the centre of the risers.
  // Keep the two ends clear for those approaching from either row.
  const print=k.art.illustration('Banquet backdrop',1024,142,g=>{
    const grad=g.createLinearGradient(0,0,1024,0)
    grad.addColorStop(0,'#68485e');grad.addColorStop(.5,'#746174');grad.addColorStop(1,'#503649')
    g.fillStyle=grad;g.fillRect(0,0,1024,142)
    g.fillStyle='#f5e9d9';g.textAlign='center';g.font='bold 26px sans-serif'
    g.fillText('千 帆 思 享 会',512,49)
    g.font='bold 45px sans-serif';g.fillText('加速具身智能协同',512,115)
    g.strokeStyle='#aa8cb290'
    for(let j=0;j<7;j++){
      g.beginPath();g.ellipse(117,29,42+j*13,26+j*5,.32,0,2*pi);g.stroke()
    }
  })
  print([q(706.984,center-2.459,.036),q(706.984,center+2.459,.036),
    q(705.678,center+2.459,.509),q(705.678,center-2.459,.509)])
  post(704.896,center+3.393,.361,.716,.48,1.392,0x531f15)
  post(704.921,center+3.393,.464,.839,1.369,1.581,0x541c1e,oak)
  post(704.862,center+3.493,.013,.024,1.56,1.768,black)
  k.passage('Conference II · 101 main aisle',q(720.554,-137.177,.002),q(721.974,-137.189,.002),
    q(721.974,center,.002),q(715.224,center,.002),q(707.371,center,.002))
  k.passage('Conference II · 101 to lectern',q(707.371,center,.002),q(707.371,center+3.102,0),
    q(706.768,center+3.102,.129),q(706.412,center+3.102,.249),q(706.067,center+3.102,.369),
    q(705.744,center+3.102,.482),q(705.421,center+3.706,.482),q(705.419,center+4.173,.482),
    q(704.174,center+4.173,.482),q(704.173,center+3.394,.482))
  k.passage('Conference II · 101 green screen',q(721.974,center,.002),q(722.719,center,.002),
    q(722.747,-147.933,.002),q(721.982,-148.927,0))
}

function banquet(base,panes){
  const s=room(base,0,0,0,.041),{k,patch,post}=s
  k.art.area('Conference II · banquet hall 101',.693)
  k.art.sheen('banquetMarble',ceiling-.021,0xffe8d6,.856,.598)
  patch(712.982,-144.063,21.961,18.167,'banquetMarble',0,0xfff1d9)
  glassLobby(s,panes)
  rear(s)
  sides(s)
  platform(s)
  post(712.967,-144.087,21.784,18.203,ceiling+.216,ceiling+.411,0xd1ad7d,cream,0,true)
  for(const z of [-152.362,-138.633])post(712.967,z,21.747,1.591,ceiling-.036,ceiling+.227,0xd2af7e,cream,0,true)
  coffer(s,712.967,center,20.986,12.251,ceiling,0xb49770)
  banquetPlaces(s)
  k.flush('Conference II · 101 side lights, stage and rear screen')
}

export function meetingRooms(s,panes){
  boards(s)
  banquet(s,panes)
  s.k.art.area('Conference II · upper auditorium 401',.373)
  auditorium(room(s,0,0,0,9.651))
}
