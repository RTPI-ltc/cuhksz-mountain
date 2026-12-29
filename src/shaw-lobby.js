// The entrance frame uses metres with the near grid line at z = 0.
// Negative z runs through the lobby towards the transverse auditorium.
// VR 124 gives both returns, the junction at the desk and the ceiling.
import {signs,pi} from './site.js'
import {edge,metal,frame,concrete,milk} from './envelope.js'
import {room,white,partition} from './community-rooms.js'
import {lights,pot} from './sports-fixtures.js'
import {beam,column} from './spatial.js'
import {clearRail} from './clear-rail.js'
import {glassPair} from './passage-doors.js'
import {passengerLift} from './lift.js'
import {plaque} from './meeting-boards.js'
import {deck,flight,pair} from './shaw-room.js'

const H=12.876,stone=0xc7c5bc,shade=0x969596,trim=0x373a3b,wood=0x66452d
const west=-8.187,east=6.891,wall=9.229,landing=5.4,upper=4.8

function retainer(f,a,b,lo,hi,d=.196){
  f.bar(a,b,lo,hi,stone,d,-d,stone,true)
  f.panel(a,b,lo,hi,'shawVein',.006,0xdddfe3)
}

function westSide(s,panes){
  const {post,k,q}=s
  const side=-9.65
  const face=edge(s,[west,-.376],[west,-34.32])
  // A full-height corner pane turns into two deep reveals. Their inner
  // lintel continues through the west stair, their heads align outside.
  for(const [y,Y] of [[.024,3.421],[3.44,5.786],[7.221,10.424],[10.445,12.776]])
    lights(s,panes,[side,-.38],[side,-8.782],6,y,Y,.072,0x8f9695,false)
  post(side+.16,-4.676,.399,8.751,5.742,7.238,stone,milk,0,true)
  for(const [z,Z] of [[-8.79,-9.894],[-17.297,-18.643],[-25.691,-34.398]]){
    post((west+side)/2,(z+Z)/2,west-side,z-Z,-.036,3.442,stone)
    face.panel(-z-.376,-Z-.376,.013,3.426,'shawVein',.011,0xe1e1df)
    for(const v of [z,Z])s.panel([west,v],[side,v],.012,3.441,'shawVein',0xe3e5e5)
  }
  post(-8.923,-9.327,1.475,1.086,3.419,H,stone)
  retainer(face,8.415,face.w,3.424,H,1.439)
  face.bar(8.416,face.w,7.837,7.872,0x565354,.024,.007)
  for(let i=0;i<7;i++){
    const v=9.614+i*4.617
    if(v<face.w)face.bar(v,v+.033,i%2?3.444:7.837,i%2?7.837:H,0x726f69,.021,.009)
  }
  for(const [i,near,far,axis] of [[1,-9.894,-17.297,-13.279],[2,-18.643,-25.691,-21.463]]){
    const name='Shaw west '+i
    const gap=3.159
    partition(s,panes,[side,near],[side,far],3.409,[[near-axis,gap,name,glassPair(name,89,{frame:0x6d7070})]],false,3.202,0x8c9190)
    post(side,axis,.171,gap+.206,3.119,3.414,trim)
    for(const m of signs)post(side,axis+m*gap*.5,.211,.173,.022,3.288,0x666865)
    k.threshold(q(side,axis,.012),s.angle-pi/2,gap-.202)
  }
  for(const [z,y] of [[-9.2,2.357],[-17.94,2.303],[-25.997,2.351]]){
    post(west+.035,z,.078,.204,y,y+.361,0xd7d5ce)
    post(west+.077,z,.019,.092,y+.111,y+.207,0xb82429)
    post(west+.026,z,.073,.241,.211,.348,white)
  }
  for(const [x,z,r] of [[-8.552,-8.433,1.011],[-8.961,-11.114,1.114],[-8.424,-19.441,1.103],
    [-8.449,-22.507,.958],[-8.422,-23.18,1.087],[-8.5,-23.806,.998],[-3.477,-2.44,1.257]])pot(s,x,z,r)
  k.passage('Shaw centre · first side door',q(-.762,-13.017,.013),q(-4.59,-13.279,.012),
    q(-7.33,-13.279,.012),q(-9.65,-13.279,.012),q(-12.604,-13.279,-.027))
  k.passage('Shaw centre · return under the west stair',q(-12.604,-13.279,-.027),
    q(-12.604,-21.463,-.027),q(-9.65,-21.463,.012),q(-7.063,-21.463,.012))
  k.flush('Shaw centre · two west doors, stone reveals and potted shrubs')
}

function stairs(s,panes,westFlight){
  const {k,q,post}=s
  const x=westFlight?-7.063:8.081,w=westFlight?2.252:2.242,dir=westFlight?-1:1
  const start=westFlight?-23.24:-23.8,n=westFlight?16:15
  const run=.28*n,first=start+run*dir,second=first+dir*2,end=second+dir*run
  const half=westFlight?2.8:2.6,top=westFlight?landing:upper
  // The middle landings differ by 20 cm. Neither flight turns back on itself.
  flight(s,x,start,dir*pi/2,w,run,.012,half,n,stone,'porcelain')
  deck(s,x-w/2,x+w/2,Math.min(first,second),Math.max(first,second),half,stone,.321,'porcelain')
  flight(s,x,second,dir*pi/2,w,run,half,top,n,stone,'porcelain')
  for(const [a,b,h,H] of [[start,first,0,half],[first,second,half,half],[second,end,half,top]]){
    const X=x-dir*(w/2-.046)
    if(westFlight){
      const count=h===H?2:4
      for(let i=0;i<=count;i++){
        const z=a+(b-a)*i/count,y=h+(H-h)*i/count
        post(X,z,.042,.042,y-.147,y+1.088,metal)
        if(i){
          const v=z-(b-a)/count,t=y-(H-h)/count
          panes.push([q(X,v,t+.126),q(X,z,y+.126),q(X,z,y+1.067),q(X,v,t+1.067)])
        }
      }
      beam(k,q(X,a,h+1.097),q(X,b,H+1.097),.073,.076,trim)
      beam(k,q(X,a,h+.162),q(X,b,H+.162),.179,.271,stone)
      beam(k,q(X,a,h-.033),q(X,b,H-.033),.159,.254,stone)
    }else{
      // The solid cheek is a sloped panel, including the bridge over the
      // two openings. Keep the low point on the second run out of the door.
      const hi=h+1.462,stop=H+1.462,lower=z=>z<=-15.414?-.011:3.123
      const skin=(p,v,y,Y,r,R)=>{
        const P=(x,z,t)=>q(x,z,t)
        for(const dx of [0,.163])k.quad(P(east+dx,p,r),P(east+dx,v,R),P(east+dx,v,Y),P(east+dx,p,y),stone)
        k.quad(P(east,p,y),P(east,v,Y),P(east+.163,v,Y),P(east+.163,p,y),milk)
        k.quad(P(east,p,r),P(east+.163,p,r),P(east+.163,v,R),P(east,v,R),concrete)
      }
      if(a<-15.414&&b>-15.414){
        const turn=-18.122,cut=-15.414,t=hi+(stop-hi)*(cut-turn)/(b-turn)
        skin(turn,cut,hi,t,0,0)
        skin(cut,b,t,stop,3.123,3.123)
      }else if(a===first)skin(first,-18.122,hi,hi,0,0)
      else skin(a,b,hi,stop,lower(a),lower(b))
      beam(k,q(east+.184,a,h+1.061),q(east+.184,b,H+1.061),.047,.056,metal)
    }
    const U=x+dir*(w/2-.133)
    beam(k,q(U,a,h+1.094),q(U,b,H+1.094),.058,.067,trim)
    for(let j=0;j<3;j++){
      const v=a+(b-a)*j/3,y=h+(H-h)*j/3
      post(U+.052*dir,v,.171,.048,y+.971,y+1.019,metal)
    }
  }
  k.passage('Shaw centre · '+(westFlight?'west glass stair':'east stair'),
    q(x,westFlight?-21.463:-25.218,.012),q(x,start-dir*.111,.012),
    q(x,first,half),q(x,second,half),q(x,end,top),q(x,end+dir*1.119,top))
}


function eastSide(s,panes){
  const {post,k,q}=s
  const front=edge(s,[6.049,-6.258],[6.049,-.677])
  const far=edge(s,[wall,-34.28],[wall,-12.493])
  // At the near end there is a lift recess, a narrow view of the
  // descending stair and, under the flight, the pair to the music hall.
  retainer(front,0,front.w,-.022,H,2.847)
  retainer(far,0,5.299,-.017,3.169)
  retainer(far,7.328,18.911,-.017,3.169)
  retainer(far,0,far.w,3.161,H)
  for(const y of [3.142,7.884])far.bar(.023,far.w,y,y+.036,0x65615d,.034,.017)
  for(const u of [2.911,6.227,10.961,15.548,19.672])
    far.bar(u,u+.037,u<7?3.156:7.877,u<7?7.877:H,0x605d57,.017,.009)
  pair(s,'Shaw music side',wall,-27.965,pi/2,2.039,3.14,0,{colour:0x322928,vision:true})
  // A solid parapet rises above the two doorheads. The finished stair
  // ends before it, leaving a short level approach to the upper entrance.
  post(7.985,-15.521,2.217,.221,0,3.156,stone)
  post(7.985,-12.661,2.213,.582,0,3.167,stone)
  post(6.967,-12.083,.155,2.683,3.115,6.254,stone,stone,0,true)
  post(8.033,-11.082,2.212,2.621,3.109,3.192,stone,stone,0,true)
  post(6.565,-9.477,.874,.737,-.077,4.576,stone)
  post(8.091,-9.499,2.241,.369,-.088,4.516,stone)
  post(7.994,-2.948,4.017,4.114,.017,H-.131,stone)
  post(6.458,-7.594,.898,3.156,3.227,4.535,stone,milk,0,true)
  post(6.049,-7.672,.195,3.122,7.071,H,stone)
  post(8.474,-9.759,1.722,.274,7.182,H,stone)
  post(8.798,-14.176,.133,2.19,2.641,4.171,trim)
  post(8.813,-14.176,.096,2.563,2.576,2.667,0x212329)
  pair(s,'Shaw music lower',8.784,-14.139,pi/2,2.254,2.658,0,{vision:true,colour:0x29282d})
  // West-facing recess. A small inner turn connects the upper landing
  // to the music balcony. Access control and the cab fit-out are inferred.
  const lift=passengerLift(s,6.997,-7.73,pi/2,'Shaw Centre',[
    ['1F',0,'接待前厅'],['2F',upper,'音乐厅楼座']
  ],'逸夫国际会议中心')
  deck(s,5.021,7.013,-10.945,-6.058,upper,stone,.364,'porcelain')
  deck(s,7.001,9.623,-13.409,-9.211,upper,stone,.363,'porcelain')
  deck(s,9.566,12.219,-12.38,-5.341,upper,stone,.356,'porcelain')
  s.panel([4.967,-10.905],[4.967,-5.949],3.095,H,'shawVein',0xdfe4ec)
  post(5.07,-8.407,.183,4.994,3.092,H,stone,milk,0,true)
  post(5.988,-10.843,1.971,.159,3.089,H,stone,milk,0,true)
  post(5.967,-6.165,1.951,.161,3.114,H,stone)
  post(5.798,-10.132,1.594,1.712,3.081,4.468,stone,stone,0,true)
  post(5.922,-9.64,.754,.807,-.059,3.143,stone)
  post(6.843,-11.717,.129,1.856,4.67,6.251,stone)
  clearRail(s,panes,[9.612,-5.427],[12.129,-5.427],upper,stone)
  clearRail(s,panes,[12.131,-5.423],[12.131,-12.291],upper,stone)
  k.passage('Shaw centre · lift in the recess',q(-.762,-13.017,.013),q(4.214,-13.017,.013),
    q(4.214,-7.73,.013),q(5.619,-7.73,.013),lift.point(0,-1.401))
  k.passage('Shaw centre · upper lift landing',lift.point(1,-1.401),q(5.592,-7.73,upper),
    q(5.592,-10.224,upper),q(8.081,-10.224,upper),q(8.081,-12.281,upper))
  k.passage('Shaw centre · to the sunken glass hall',q(-.762,-13.017,.013),
    q(4.121,-11.045,.013),q(8.561,-11.045,.013),q(9.76,-11.045,.012),
    q(14.274,-11.045,-2.4),q(15.812,-11.045,-2.4),q(20.294,-11.045,-4.8),
    q(21.721,-11.045,-4.899),q(21.721,-5.034,-4.899))
  s.patch(9.475,-11.063,.819,2.465,'porcelain',.011)
  post(9.528,-11.062,.705,2.481,-.443,-.017,stone,stone,0,true)
  for(const y of [1.05,1.51])post(6.809,-16.872,.105,.12,y,y+.102,milk)
  pot(s,5.673,-5.963,.915)
  pot(s,8.681,-10.23,.677)
  pot(s,5.119,-30.211,.936)
  k.flush('Shaw centre · east stair, lift and lower entrance')
}

function reception(s){
  const {k,q,post}=s
  const a=-3.346,b=9.197,back=-34.015
  const wall=edge(s,[a,back],[b,back])
  for(const [u,v,h] of [[0,10.361,0],[10.361,12.331,2.574],[12.331,wall.w,0]]){
    wall.bar(u,v,h,11.997,wood,.326,-.345)
    wall.panel(u,v,h+.009,11.97,'timber',.004,0xcfb4a7)
  }
  for(let i=1;i<9;i++){
    const u=i*wall.w/9
    wall.bar(u-.014,u+.014,2.983,11.964,0x5e4230,.026,.005)
  }
  wall.bar(0,wall.w,2.575,3.016,0x393338,.088,.007)
  for(const j of [1.713,4.391,7.679,10.898])wall.bar(j,j+.091,2.805,2.861,metal,.028,.092)
  plaque(wall,6.253,7.126,4.459)
  // Separate counter, recessed base and flush service door at its right.
  pair(s,'Shaw stage entrance',8,back,0,1.969,2.571,0,{colour:0x372723})
  for(const [h,H,w,d,c] of [[0,.161,6.109,.631,0x403b39],[.152,.897,6.385,.816,0x796c61],
    [.887,.978,6.542,.939,0xe4d7c5]])post(1.474,-31.682,w,d,h,H,c)
  for(let i=0;i<7;i++)post(-1.264+i*.903,-31.264,.016,.022,.151,.887,0x564a44)
  for(const x of [-.393,3.259])post(x,-31.809,.413,.235,.975,.995,shade)
  post(-4.696,-34.175,2.799,.278,2.918,4.934,stone,stone,0,true)
  for(const [x,w] of [[-5.871,.334],[-3.547,.444]])post(x,-34.177,w,.383,-.088,3.311,stone)
  pair(s,'Shaw stalls entrance',-4.712,-34.158,0,2.029,2.931,0,{vision:true})
  post(-1.634,-34.161,3.456,.34,11.934,H+.017,stone)
  post(4.691,-34.161,9.876,.34,11.934,H+.017,stone)
  post(-3.423,-34.912,.209,1.667,4.869,H+.017,stone)
  post(-3.419,-35.914,.178,1.644,5.246,H+.016,stone)
  post(-3.728,-33.661,.23,.216,.29,.471,white)
  pot(s,-5.637,-32.677,.86)
  k.passage('Shaw centre · desk',q(-.762,-13.017,.013),q(-.762,-21.463,.013),
    q(-.762,-25.218,.013),q(-.762,-29.074,.013),q(1.414,-29.074,.013),q(1.414,-30.362,.013))
  k.passage('Shaw centre · west of the desk',q(-.762,-29.074,.013),q(-4.712,-29.074,.013),
    q(-4.712,-32.929,.013),q(-4.712,-34.158,.013),q(-4.712,-36.898,.013))
  k.passage('Shaw centre · east of the desk',q(1.414,-29.074,.013),q(8,-29.074,.013),
    q(8,-34.015,.013),q(8,-36.901,.013))
  k.passage('Shaw centre · across to the west stair',q(-.762,-21.463,.013),q(-7.063,-21.463,.012))
  k.passage('Shaw centre · towards the east stair',q(-.762,-25.218,.013),q(5.711,-25.218,.013),q(8.081,-25.218,.012))
  k.flush('Shaw centre · lectern, shield, oak panelling and recessed reception')
}

function ceiling(s){
  const {post,k}=s
  // The edge above the entrance is below the central ceiling. This
  // return is read against all three pier heads from the inner court.
  post(-.941,-1.859,17.649,3.227,12.224,H+.039,0xd8e3eb,white,0,true)
  post(.38,-17.211,20.023,34.126,H,H+.337,0xd6e0ed,0xd6e0ed,0,true)
  post(11.271,-6.415,2.737,12.134,H,H+.325,white,white,0,true)
  for(let i=0;i<10;i++){
    const z=-1.958-i*3.192
    post(-.441,z,16.828,.286,H-.053,H+.016,0xbac6cc,0xbac6cc,0,true)
    for(let j=-4;j<=4;j++)post(j*1.901-.138,z+.661,.056,.058,H-.057,H-.019,shade)
  }
  for(const z of [-3.332,-9.132,-13.699,-20.053,-25.186,-30.719]){
    for(const x of [-4.793,.296,5.482]){
      column(s,x,z,.181,H-.058,H+.016,shade,10)
      column(s,x,z,.116,H-.089,H-.055,0xe8e6dd,10)
      s.diffuser(x,z,H-.091,.188,.187,5.672,13.147,.613)
    }
  }
  for(const [x,z,w,d] of [[-.381,-16.938,2.627,1.322],[8.679,-20.738,.817,2.302],
    [8.679,-26.137,.817,2.247],[8.679,-31.939,.817,2.127]]){
    post(x,z,w+.117,d+.121,H-.062,H,shade,shade,0,true)
    post(x,z,w,d,H-.09,H-.027,0x3b3b3c,0x3b3b3c,0,true)
    for(let u=0;u<10;u++)post(x,z+(u-4.5)*d*.098,w,.026,H-.121,H-.086,frame)
    post(x,z,.062,d,H-.134,H-.071,trim)
  }
  k.flush('Shaw centre · transverse ceiling joints and air returns')
}

export function shawLobby(s,panes){
  s.patch(-.123,-17.311,19.102,33.962,'shawCalcite',.011,[0xeae9df,0xdfdfda,0xd5cfc5,0xdad6cc])
  s.k.passage('Shaw centre · outer steps to west court',s.q(-16.319,8.221,-.026),
    s.q(-16.319,-4.411,-.027),s.q(-12.604,-4.411,-.027),s.q(-12.604,-13.279,-.027))
  westSide(s,panes)
  stairs(s,panes,true)
  stairs(s,panes,false)
  eastSide(s,panes)
  reception(s)
  ceiling(s)
}
