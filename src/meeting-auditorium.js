// Conference Complex II, VR 142. The stage and the front cross aisle
// are close in height. The seats rise past the long red side wall to four
// doors at the opposite end. The short link to the corridor is inferred.
import {edge,metal,frame} from './envelope.js'
import {pi,signs} from './site.js'
import {white} from './community-rooms.js'
import {coffer,theatre} from './theatre-seating.js'
import {beam} from './spatial.js'
import {pair,deck,flight,exitLight} from './shaw-room.js'
import {plaque} from './meeting-boards.js'

const dark=0x221d1f,walnut=0x4a281b,cream=0xe7cfaf,plaster=0xddd0c1,red=0xa93315
const left=708.323,right=722.528,front=-135.163,back=-153.048
const lip=-148.906,first=-147.88,second=-146.722,spacing=.972,flat=.167,high=4.137,cap=6.589
const doors=[708.681,710.151,711.613,713.072],aisles=[709.026,721.834]
const upper=4.749

function screenWall(s){
  const {k,post,q,patch}=s
  const start=707.093,end=722.655
  k.art.sheen('lectureBoards',6.413,0xffdb93,.216,1.979)
  k.art.contact(s,718.383,-151.391,1.034,.733,.087,.516)
  // Carpet continues into the two side pockets but the stage is oak.
  patch((start+end)/2,(lip+back)/2,end-start+.061,lip-back+.004,'lectureBoards',0,0xfff9d1)
  post((start+end)/2,lip-.015,end-start,.071,-.022,flat-.012,0x98572a)
  const wall=edge(s,[start,back],[end,back])
  wall.bar(0,wall.w,-.066,9.45,0x342728,.152,-.126)
  for(let i=0;i<11;i++){
    const x=i*1.431
    for(const [y,Y] of [[.046,1.242],[1.254,3.298]]){
      wall.bar(x+.029,x+1.397,y,Y,0x564038,.069,.017)
      if(i===4||i===8){
        wall.bar(x+.075,x+.091,1.208,2.756,0x1f1918,.018,.09)
        wall.bar(x+.104,x+.121,2.127,2.343,metal,.061,.103)
      }
    }
    wall.bar(x+1.399,x+1.443,.024,3.293,0x231916,.046,.093)
  }
  wall.bar(0,wall.w,3.268,7.84,0xe4c8a4,.938,-.014,0xe3bf90,true)
  // Small retractable projection screen, warm upper shadow and black sill.
  post(715.589,-152.901,3.1,.134,1.349,3.298,0x17151a)
  post(715.592,-152.807,2.969,.032,1.424,3.146,0xbd895b)
  post(715.592,-152.784,2.969,.037,2.373,3.155,0xaa7045)
  post(715.592,-152.756,3.122,.042,1.362,1.421,0x282226)
  post(715.592,-152.804,3.157,.35,3.181,3.263,0x1b1517)
  for(const x of [708.314,721.455]){
    post(x,back+.346,.895,.445,2.256,2.739,dark)
    post(x,back+.578,.827,.041,2.278,2.638,0x120f12)
  }
  for(const x of [713.909,716.43])for(const m of signs){
    patch(x+.097*m,-152.249,.149,.31,metal,.008)
    patch(x+.097*m,-152.249,.108,.273,0x858076,.014)
  }
  post(712.661,back+.116,.241,.033,.368,.466,0xefe1ba)
  const desk=edge(s,[717.934,-151.526],[718.948,-151.454])
  desk.bar(.094,.893,.004,.997,0x291919,.414,-.298)
  desk.bar(.038,.97,.004,.118,0x231413,.528,-.346)
  desk.bar(-.033,1.051,.992,1.121,0x221719,.646,-.416)
  plaque(desk,.487,.689,.29)
  desk.sign(.151,.816,.447,.544,'香港中文大学（深圳）','',{fg:'#e8c184',serif:true},.193)
  post(718.371,-151.542,.153,.111,1.12,1.169,0x151315)
  beam(k,q(718.382,-151.4,1.161),q(718.39,-151.171,1.339),.015,.014,dark)
  beam(k,q(718.391,-151.337,.806),q(718.764,-151.606,.016),.018,.016,dark)
  beam(k,q(718.764,-151.606,.016),q(718.476,-152.383,.016),.016,.017,dark)
  k.flush('Conference II · 401 stage and folding screen')
}

function sideDoors(s){
  const {post,q,k}=s
  const e=edge(s,[722.734,back],[722.734,lip])
  e.bar(0,e.w,-.057,3.297,cream,.147,-.165)
  e.bar(.261,1.973,1.057,2.306,0x734b35,.136,.012)
  e.panel(.337,1.91,1.112,2.256,0x211714,.176)
  e.panel(.455,.932,1.134,2.231,0x30211c,.186)
  e.bar(.317,.372,.024,.507,dark,.36,.07)
  e.bar(1.142,1.186,1.088,2.267,0x402728,.041,.138)
  e.bar(2.198,3.099,.001,2.116,0xb08c6b,.062,.047)
  e.bar(2.238,3.056,.01,2.073,0xae8c74,.048,.099)
  e.bar(2.826,3.002,.959,1.002,metal,.077,.177)
  for(const m of signs){
    const x=m>0?right:left,y=m>0?3.007:3.364
    post(x+(m>0?.071:-.627),(back+lip)/2,m>0?.658:1.338,lip-back,y,6.517,m>0?red:plaster,m>0?red:plaster,0,true)
    post(x+(m>0?.041:-.612),lip+.014,m>0?.252:1.471,.202,-.036,3.417,m>0?red:plaster)
    post(x+(m>0?.161:-1.021),back+2.16,m>0?1.113:2.484,4.235,y-.081,y,m>0?red:plaster,m>0?red:plaster,0,true)
  }
  const x=706.952,z=-149.833
  post(x+.116,-152.759,.087,.233,2.293,2.522,0x815d41)
  post(x+.182,-152.761,.073,.124,2.341,2.461,0x4d423c)
  post(x,-151.804,.163,2.746,-.028,4.441,cream)
  post(x,-149.112,.144,.554,-.036,3.963,plaster)
  post(x,z,.161,1.558,2.277,3.941,plaster,plaster,0,true)
  pair(s,'Conference II 401 stage',x,z,-pi/2,1.301,2.297,0,{colour:0xd2b392,trim:0x987d67})
  const passage=edge(s,[704.55,-149.05],[704.55,back])
  passage.bar(0,.57,-.067,3.45,plaster,.211,-.13)
  passage.bar(2.451,passage.w,-.054,3.48,plaster,.216,-.134)
  passage.bar(.56,2.472,2.659,3.565,plaster,.273,-.126,cream,true)
  passage.sign(.817,2.263,2.728,3.102,'401 报告厅','LECTURE THEATRE',{bg:'#604331',fg:'#ffeec9'},.178)
  post(705.743,lip-.009,2.468,.178,-.066,3.487,white)
  post(705.761,back+.041,2.573,.183,-.063,3.51,white)
  post(705.789,-151.026,2.581,4.23,3.344,3.673,white,white,0,true)
  s.diffuser(705.831,-150.62,3.29,.411,.213,2.88,3.782,.887)
  s.patch(705.752,-150.985,2.61,4.173,'porcelain',-.018)
  k.threshold(q(704.55,-150.557,-.034),s.angle-pi/2,1.763)
  k.passage('Conference II · 3F to stage',q(703.094,-133.074,-.051),q(703.094,-150.557,-.051),
    q(704.552,-150.557,-.036),q(705.682,-150.557,-.018),q(705.682,z,-.018),
    q(x,z,.002),q(708.143,z,.001),q(715.331,z,.001),q(715.331,-149.417,0))
  k.passage('Conference II · 401 lectern',q(715.331,-149.417,0),q(717.082,-150.14,.002),
    q(717.082,-152.274,0),q(717.994,-152.274,0))
}


// Two lower rows share the front platform. The central seats line up
// across subsequent rows, while the end groups taper towards the back.
const counts=[19,20,20,20,20,20,20,20,18,16,14,10]
const depth=second-first
const backOfRows=second+(counts.length-1.5)*spacing
function rake(s){
  const {post,patch,q,k}=s
  const chairs=theatre(s,'Conference II · 401'),mid=(left+right)/2
  const start=second+spacing/2,rise=(high-flat)/(counts.length-2)
  deck(s,left,right,lip,first+.5*depth,flat,cream,.199,'lectureTiles')
  deck(s,left,right,first+.5*depth-.005,start,flat,cream,.201,'lectureTiles')
  const sides=[[],[]]
  const inset=z=>1.766*Math.max(0,Math.min(1,(z+139.476)/2.746))**1.42
  for(const [j,n] of counts.entries()){
    const z=j?second+(j-1)*spacing:first,h=flat+Math.max(0,j-1)*rise
    if(j>=1){
      const span=n*.566-.102
      post(715.478,z-.251,span,.196,h+.614,h+.662,0x241c1d,0x543b2e)
      post(715.478,z-.348,span,.018,h+.659,h+.675,0x2e2120)
      for(let j=0;j<n;j++)post(715.478+.566*(j+.5-n/2),z-.252,.497,.153,h+.663,h+.669,0xdcc6b4)
    }
    if(j>=2){
      const body=11.448-2*inset(z+.247)
      post(mid,z,body,spacing+.002,.001,h-.013,0xb89e89,cream)
      patch(mid,z,body+.004,spacing-.002,'lectureTiles',h)
      for(let i=0;i<2;i++)for(const a of [0,1]){
        const v=z+(a-.5)*spacing*.5,y=h-(1-a)*rise/2
        const x=aisles[i]+(i?-1:1)*inset(v)
        const size=1.433+inset(z+.247),u=aisles[i]+(i?-.5:.5)*inset(z+.247)
        post(u,v,size,spacing*.5+.003,-.008,y-.017,0xaf947b)
        patch(u,v,size-.003,spacing*.5,'lectureTiles',y)
        patch(x,v-.212,1.312,.047,0x493627,y+.003)
        sides[i].push(q(x,v,y))
      }
    }
    chairs.row(j?715.478:715.301,z,h,Array(n).fill(0xc20d1a))
  }
  chairs.finish()
  deck(s,left,right,backOfRows-.006,front+.019,high,cream,.417,'lectureTiles')
  for(let i=0;i<2;i++){
    const x=aisles[i],side=i?'east':'west',end=x+(i?-1:1)*1.786
    k.passage('Conference II · 401 '+side+' aisle',q(715.331,-149.417,.001),
      q(x,-149.417,.006),q(x,lip-.058,.004),q(x,lip+.089,flat),q(x,first,flat),q(x,second,flat),
      q(x,start-.031,flat),...sides[i],q(end,backOfRows+.152,high),q(end,-135.793,high))
  }
  k.passage('Conference II · 401 rear cross aisle',q(doors[0],-135.793,high),
    q(doors[1],-135.793,high),q(710.812,-135.793,high),...doors.slice(2).map(x=>q(x,-135.793,high)),q(715.411,-135.793,high),q(720.048,-135.793,high))
  k.flush('Conference II · 401 staggered seats, side stairs and cross aisles')
}

function upperLobby(s){
  const {post,k,q}=s
  const half=.674,w=right-left,cut=6.353
  post((left+right)/2,front,w,.24,0,high-.019,cream)
  post((left+right)/2,front,w+1.391,.16,cut,9.316,0xad774b)
  const e=edge(s,[right,front-.097],[left-.926,front-.097])
  const wall=(a,b)=>{
    if(b-a<.006)return
    post((a+b)/2,front,b-a,.175,high-.03,cut,0x8d592e)
  }
  let cursor=707.272
  for(const [j,x] of doors.entries()){
    wall(cursor,x-half)
    pair(s,'Conference II 401 upper '+j,x,front,-pi,2*half,cut-high+.011,high,
      {colour:0x552718,trim:0x38231a,into:1})
    exitLight(e,right-x,6.463)
    cursor=x+half
  }
  wall(cursor,right+.033)
  const len=right-714.026
  e.panel(0,len,high,6.613,'banquetPiers',.027)
  for(let j=0;j<67;j++){
    const u=j*len/67
    e.bar(u,u+.034,high,6.613,0x3e281e,.055,.057)
  }
  // Align the slatted headwall with the low gallery instead of filling
  // the space above the doors with the upper floor slab.
  post(715.412,-136.293,15.881,2.131,6.639,6.876,0xd9bd96,cream,0,true)
  post(715.426,-137.273,14.217,.406,6.404,6.833,0xb59873)
  for(let i=0;i<10;i++){
    const x=708.883+i*1.449
    s.diffuser(x,-136.407,6.521,.077,.079,2.851,3.91,.558)
  }
  const v=-134.106
  deck(s,707.718,714.11,front-.016,v+.02,high,cream,.327,'porcelain')
  flight(s,710.914,v,pi/2,6.386,1.026,high,upper,4,cream,'porcelain')
  for(const x of [707.721,714.1])post(x,-134.124,.092,2.078,high-.231,upper+.876,plaster)
  const sign=edge(s,[707.75,front+.236],[714.15,front+.236])
  sign.sign(2.364,4.042,6.44,6.854,'401 报告厅','LECTURE THEATRE',{bg:'#553622',fg:'#f8eac4'},.062)
  k.passage('Conference II · upper gallery',q(703.094,-132.676,upper),q(706.383,-132.676,upper),
    q(711.613,-132.676,upper),q(717.246,-132.676,upper))
  for(const [j,x] of doors.entries()){
    const start=-133.074
    k.passage('Conference II · 401 upper door '+j,q(x,-132.676,upper),
      q(x,start,upper),q(x,-133.338,upper-.153),q(x,-133.603,upper-.306),
      q(x,-133.854,upper-.459),q(x,-134.132,high),q(x,-134.694,high),q(x,front,high),q(x,-135.793,high))
  }
  k.flush('Conference II · 401 four exits and upper landing')
}

// The fabric-clad panels face the room. Narrow light streaks below
// the ceiling are baked into vertex colours along the top of each bay.
function acoustic(e,a,b,h,H,m){
  const {k,q}=e.l
  const hList=[h,h+.14,H-2.12,H-1.21,H-.717,H-.278,H-.118,H]
    .filter(v=>v>=h).sort((a,b)=>a-b)
  const colour=(u,y)=>{
    const d=H-y,w=Math.exp(-((u-.5)**2)/(.052+.023*d)-((d-.304)**2)/1.599)
    const t=Math.round(Math.min(255,184+72*w-(d<.087?23:0)))
    return Math.min(255,t+7)*65536+t*256+t-7
  }
  const key=m>0?'lectureCrimson':'lectureLinen'
  for(let i=0;i<8;i++)for(let j=1;j<hList.length;j++){
    const x=i/8,X=(i+1)/8,y=hList[j-1],Y=hList[j],corners=[[x,y],[X,y],[X,Y],[x,Y]]
    k.art.skin(key,corners.map(([u,h])=>q(a+(b-a)*u,.028,h)),(b-a)/8,Y-y,
      corners.map(([u,h])=>colour(u,h)),(a+(b-a)*x)/1.43,y/3.23)
  }
}

function lining(s){
  const {k,post}=s
  for(const m of signs){
    const x=m>0?right:left,c=m>0?red:plaster
    const e=m>0?edge(s,[x,lip],[x,front]):edge(s,[x,-136.776],[x,lip])
    if(m<0)post(707.459,-136.029,.164,1.721,.041,7.236,cream)
    e.bar(0,e.w,-.023,8.019,c,.193,-.207)
    for(let j=0;j<9;j++){
      const u=e.w*j/9,v=e.w*(j+1)/9
      acoustic(e,u+.009,v-.008,.037,6.084,m)
      e.bar(u,u+.012,.048,6.084,m>0?0x893518:0xb39c88,.013,.029)
      if(j<7)s.diffuser(x-m*.583,lip+.987+j*1.82,6.246,.114,.097,2.086,6.013,1.218)
    }
    e.panel(.023,e.w-.02,6.084,6.687,'louver',.036,m>0?0x6a3422:0xc1ae96)
    e.bar(0,e.w,3.344,3.362,m>0?0x84321b:0xb19b81,.024,.032)
    if(m>0){
      const over=edge(s,[x-.341,back],[x-.341,lip])
      for(let j=0;j<3;j++)acoustic(over,j*over.w/3,(j+1)*over.w/3-.016,3.016,6.095,1)
      over.panel(.006,over.w,6.095,6.538,'louver',.034,0x6a4127)
    }
    // The projecting red and ivory returns curve towards the back wall.
    for(let i=0;i<11;i++){
      const point=j=>{
        const a=j*pi/22
        return [x-m*(.044+1.766*(1-Math.cos(a))),-138.424+1.568*Math.sin(a)]
      }
      const a=point(i),b=point(i+1)
      const wall=edge(s,a,b)
      const height=m>0?5.571:5.418
      if(m>0){
        wall.bar(0,wall.w+.007,3.373,height,c,.092,.014)
        wall.panel(0,wall.w+.009,height,height+.043,walnut,.076)
      }else{
        wall.bar(0,wall.w+.003,3.372,height,plaster,.094,-.114)
      }
    }
  }
  for(const m of signs)post(715.404+6.978*m,-144.413,1.03,14.018,6.513,6.748,cream,cream,0,true)
  post(708.462,-150.83,.18,4.28,5.573,6.612,0xe7d8be)
  post(715.341,-151.709,15.731,1.016,5.872,6.692,cream,cream,0,true)
  post(715.394,-151.877,15.781,.077,4.194,5.88,0xc3986f)
  k.flush('Conference II · 401 curved plaster and timber returns')
  coffer(s,715.431,-144.244,13.333,13.831,6.435,0xc29b72,true)
  post(715.04,-146.853,.051,.051,5.898,6.497,frame)
  post(715.04,-146.853,.671,.641,5.717,5.933,dark,dark,0,true)
  post(715.101,-147.16,.142,.127,5.739,5.871,0x181725)
  k.flush('Conference II · 401 curved returns and projection system')
}

export function auditorium(s){
  screenWall(s)
  sideDoors(s)
  rake(s)
  upperLobby(s)
  lining(s)
}
