// Administration west wing. VR 123 faces back towards the orange
// teaching block. The first three flights and the upper gallery remain
// in one walk mesh, including the approach from the avenue.
import {edge,milk,metal,frame} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pi,signs} from './site.js'
import {beam,downlight,column} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {deck,flight} from './shaw-room.js'
import {glassWall} from './north-rooms.js'
import {lights,pot} from './sports-fixtures.js'
import {glassPair} from './passage-doors.js'
import {westDesk} from './admin-interior.js'
import {spray} from './horticulture.js'
import {sinCentre} from './admin-centre.js'

const light=0xf4e7d3,champagne=0xc8b598,stone=0xece0c8,oak=0x663e29,iron=0x534f4a
const H=5.015,L=-5.634,R=13.531,F=-5.29,B=9.87,first=5.562,second=9.43,last=12.119

function forecourt(s,p){
  const {post,patch,k,q}=s
  post(2.911,-7.597,20.62,4.905,-.374,-.018,0x999693)
  patch(2.911,-7.619,20.608,4.882,'granite',.002,0xe1dbcf)
  post(2.88,-10.264,20.67,.464,-.272,-.083,0xa09c99)
  patch(2.881,-10.264,20.665,.464,'granite',-.079)
  // Deep bronze piers and a slatted ceiling, separated from the
  // transparent entrance by the narrow covered walk.
  for(const x of [-4.372,-1.394,2.056,6.661,11.16]){
    post(x,-8.683,1.405,1.317,-.056,H,iron)
    for(const m of signs){
      s.panel([x-.859,-8.683+m*.666],[x+.859,-8.683+m*.666],.009,H,'charcoal',0xe4e1db)
      post(x+m*.831,-8.683,.069,1.366,-.006,.249,0x989188)
    }
  }
  post(6.317,-7.558,27.74,4.594,4.638,H,iron,0xb6b1ae,0,true)
  for(let i=0;i<58;i++)post(-6.161+i*.357,-7.546,.134,4.409,4.417,4.687,0xb8b5b1,0xb8b5b1,0,true)
  for(const x of [-4.426,3.128,9.181])downlight(s,x,-6.894,4.427,.143,2.46,3.69)
  for(const x of [-4.088,3.61]){
    column(s,x,-6.907,.378,.009,.677,0x413835,10,.55)
    column(s,x,-6.907,.077,.573,2.445,oak)
    for(let i=0;i<4;i++){
      const y=1.467+i*.377
      k.revolved(5,14,(j,a)=>{
        const r=(.75-i*.079)*Math.sin(j*pi/5)
        return [q(x+.143*Math.sin(i*4)+r*Math.sin(a),-6.907+r*Math.cos(a),y-.248*Math.cos(j*pi/5)),i%2?0x37502b:0x375732]
      })
    }
  }
  const door=glassWall(s,p,[-4.675,F],[3.804,F],4.211,[
    [2.56,1.41,'',glassPair('Administration west sidelight',91,{single:true,frame:champagne})],
    [4.628,2.663,'',glassPair('Administration west lobby',-86,{radius:[6.295,6.295],bars:0x7e6d55,handle:[.786,2.313]})]
  ],{height:2.869,frame:champagne,outdoor:true})
  door.bar(1.834,5.998,2.862,3.128,champagne,.21,-.106)
  for(const u of [1.855,3.251,4.634,5.953])door.bar(u-.061,u+.062,3.095,4.219,champagne,.134,-.069)
  for(const u of [2.967,4.586]){
    door.bar(u-.194,u+.195,2.867,3.076,ink,.05,.114)
    door.sign(u-.186,u+.187,2.887,3.055,'出口','EXIT',{fg:'#e1ffd9',bg:'#235935'},.17)
  }
  for(const x of [-3.952,3.42])pot(s,x,-4.931,1.071)
  // A low sill in the side windows and the stepped garden beyond them.
  for(const [a,b,n] of [[[L,-4.568],[L,2.648],6],[[4.613,F],[R,F],8],[[R,F],[R,B],11]]){
    lights(s,p,a,b,n,.058,4.239,.087,0x94918b,false)
    const f=edge(s,a,b)
    f.bar(0,f.w,1.995,2.074,0x84817d,.146,-.071)
    f.bar(0,f.w,4.204,H,white,.169,-.093,white,true)
    f.bar(0,f.w,-.137,.081,stone,.181,-.09)
  }
  for(const [x,z,w,d] of [[-5.123,-5.043,1.066,.899],[4.431,-4.907,1.191,1.166],
    [-5.438,3.984,.899,2.543],[5.434,4.001,.838,1.344]]){
    post(x,z,w,d,-.071,4.606,light)
    post(x,z,w+.028,d+.028,-.03,.061,0x817566)
  }
  post(-5.271,7.406,.372,5.766,-.044,4.62,light)
  for(let i=0;i<3;i++){
    const v=.3+i*.938,y=.846+i*.631
    post(-6.506,v,1.488,.94,-.171,y,0x5a5352)
    s.rail([-6.082,v-.451],[-6.082,v+.45],y,1.108,frame,.336)
    post(-6.71,v,.679,.839,y,y+.43,0x577342)
  }
  k.passage('Administration · crossing the covered entrance',q(.068,-14.72,-.149),q(.068,-11.323,-.149),q(.068,-8.485,.006),
    q(.068,-6.96,.006),q(-.048,-6.591,.004),q(-.048,F,.006),q(-.048,-3.521,.006),q(0,0,.006))
  k.passage('Administration · to reception',q(0,0,.006),q(-1.408,0,.006),q(-2.795,-.626,.006))
  k.passage('Administration · to the motto',q(0,0,.006),q(0,3.69,.006),q(-.251,7.356,.005))
  k.passage('Administration · to first riser',q(0,0,.006),q(2.68,-2.036,.009),q(4.427,-3.0985,.012))
  k.flush('Administration · bronze portal and colonnade')
}

function balustrade(s,p,x,z,X,Z,b,h){
  const {q,k,post}=s,n=Math.ceil(Math.hypot(X-x,Z-z)/1.075)
  function P(t,Y){return q(x+(X-x)*t,z+(Z-z)*t,b+(h-b)*t+Y)}
  for(let j=0;j<=n;j++){
    const v=j/n
    post(x+(X-x)*v,z+(Z-z)*v,.038,.038,b+(h-b)*v-.097,b+(h-b)*v+1.035,metal)
    if(j)p.push([P((j-1)/n,.136),P(j/n,.136),P(j/n,.969),P((j-1)/n,.969)])
  }
  beam(k,P(0,1.044),P(1,1.044),.076,.073,oak)
  beam(k,P(0,.074),P(1,.074),.063,.052,champagne)
}

function marbleStair(s,p){
  const {k,post,q}=s,m=2.269,c=3.529,a=-4.481,b=-1.716,v=(a+b)/2,u=(second+last)/2
  const rail=(...args)=>balustrade(s,p,...args)
  flight(s,first,v,0,b-a,second-first,0,m,14,stone,'porcelain')
  for(const z of [a+.039,b-.039])rail(first,z,second,z,0,m)
  deck(s,second,last,a,-.383,m,stone,.531,'porcelain')
  rail(second,a+.039,last-.022,a+.039,m,m)
  rail(second+.034,b-.031,second+.034,-.383,m,m)
  rail(last-.022,a+.039,last-.022,-.383,m,m)
  for(const [z,Z,lo,hi,n] of [[-.383,1.823,m,c,8],[3.004,6.178,c,H,10]]){
    flight(s,u,z,pi/2,last-second,Z-z,lo,hi,n,stone,'porcelain')
    for(const x of [second+.034,last-.022]){
      rail(x,z,x,Z,lo,hi)
      const f=edge(s,[x,z],[x,Z])
      for(let i=0;i<n;i++){
        const y=lo+(hi-lo)*i/n
        f.bar(i*(Z-z)/n,(i+1)*(Z-z)/n+.004,y-.512,y+.096,light,.146,-.073,light,true)
      }
    }
  }
  deck(s,second,last,1.823,3.004,c,stone,.544,'porcelain')
  for(const x of [second+.034,last-.022])rail(x,1.823,x,3.004,c,c)
  post(13.346,4.674,1.119,1.021,-.034,9.144,light)
  deck(s,6.812,R,6.178,17.167,H,light,.543,'foyerMarble')
  rail(last-.022,6.205,R-.031,6.205,H,H)
  rail(6.903,6.199,second+.029,6.199,H,H)
  deck(s,6.83,9.083,F,-.477,H,stone,.473,'porcelain')
  rail(9.049,-.47,9.049,F,H,H)
  rail(6.928,-.467,9.057,-.467,H,H)
  for(const [z,Z] of [[-.221,3.988],[5.111,7.778]])
    lights(s,p,[R,z],[R,Z],4,H+.051,8.064,.082,0x8c8981,false)
  post(R,-.477,.224,.54,5.036,8.113,light)
  post(R,8.145,.216,.854,5.037,8.115,light)
  post(R,4.077,.242,9.206,4.191,H+.093,stone)
  post(R,4.077,.223,9.219,8.04,9.156,stone)
  post(R,-2.99,.292,5.043,4.832,9.254,stone)
  post(R,11.899,.281,6.682,4.88,9.258,light)
  post(R,14.139,.309,6.421,4.764,9.256,light)
  post(11.393,5.223,4.775,24.053,8.976,9.436,light,white,0,true)
  // Ceiling over the ascending flights is open up to the rear light well.
  for(const z of [-1.444,1.691,5.063,8.644,12.753,15.766])downlight(s,11.527,z,8.955,.115)
  k.passage('Administration · three runs around the planters',q(first-1.135,v,.012),
    q(first-.16,v,.012),q(second+.028,v,m),q(u,v,m),q(u,-.442,m),q(u,1.886,c),q(u,2.938,c),
    q(u,6.231,H),q(u,8.294,H))
  k.flush('Administration · folded marble flights, glass rail and upper landing')
}

function gallery(s,p){
  const {post,patch,k,q}=s
  // Keep the stairs to the rear roof separate from the W201 cross-aisle.
  // Intervening offices and the five risers at the plaza are estimated.
  post(553.826,-26.391,.849,20.631,4.928,10.693,0xa49d91)
  for(const z of [-34.852,-23.542])post(556.911,z,5.775,1.813,4.966,10.661,0x8e8a81)
  post(556.941,-28.831,5.823,10.319,9.093,10.651,white,stone,0,true)
  for(let j=0;j<7;j++){
    const z=-25.887-j*1.11
    s.diffuser(558.497,z,8.873,.818,1.071,4.123,4.294,1.692)
    const a=557.557
    k.fixture(q(a,z,6.774),[q(a,z+.539,5.12),q(a,z-.539,5.12),
      q(a,z-.539,8.425),q(a,z+.539,8.425)],0,0,0)
  }
  post(558.51,-36.348,9.604,.525,1.16,5.2,0x736e64)
  post(556.974,-35.769,6.348,1.966,5.183,10.708,0x78736b)
  post(557.001,-15.874,7.516,1.001,5.031,10.671,0x534d47)
  post(573.091,-16.073,15.97,1.337,5.176,10.678,0xb3b0ae)
  post(562.735,-20.135,5.124,.247,4.343,4.586,stone)
  post(561.779,-15.545,4.629,.355,5.061,10.704,0x968d82)
  post(562.036,-17.524,4.196,4.996,4.726,5.205,0x807b74,0xded5c9,0,true)
  post(562.336,-19.896,4.977,.253,4.219,9.762,light)
  post(562.208,-37.161,3.907,.781,9.017,10.761,light,white,0,true)
  post(562.173,-42.561,4.621,7.941,9.113,10.715,light,white,0,true)
  post(572.09,-45.586,17.832,7.276,8.249,10.718,light,white,0,true)
  post(577.607,-42.993,6.843,2.138,4.415,8.366,light)
  post(577.596,-48.57,6.881,1.093,4.417,8.388,light)
  deck(s,560.204,573.075,-48.334,-41.841,5.2,stone,.302,'foyerMarble')
  deck(s,566.664,580.968,-42.102,-38.916,5.2,stone,.269,'foyerMarble')
  post(572.411,-41.263,17.313,2.822,5.034,10.693,0x807367)
  post(573.483,-39.373,14.697,1.081,5.114,10.711,0x856b58)
  post(567.215,-19.326,14.822,.392,5.179,10.671,stone)
  deck(s,573.051,581.322,-48.213,-43.943,4.448,stone,.142,'foyerMarble')
  // The upper run slopes down towards the front of the gallery.
  flight(s,574.649,-45.985,pi,3.984,1.596,4.448,5.2,5,stone,'porcelain')
  post(573.826,-43.989,1.709,.193,4.394,5.837,light)
  post(573.847,-48.057,1.697,.146,4.394,5.839,light)
  post(561.981,-45.072,3.801,6.518,9.027,9.275,light,white,0,true)
  for(const x of [565.36,568.63,571.93,575.12,578.215,580.35])downlight(s,x,-45.92,8.232,.103)
  const t=room(s,581.338,-44.992,-pi/2,4.446)
  glassWall(t,p,[-2.367,0],[2.373,0],3.435,[[2.364,2.489,'',glassPair('Administration plaza entrance',89,{frame:iron})]],
    {height:2.823,frame:iron,outdoor:true})
  for(let i=0;i<4;i++){
    const z=-35.749-i*2.639
    post(560.254,z,.218,2.504,5.193,9.043,light)
    post(560.371,z,.107,2.558,5.204,5.308,0x61594f)
    downlight(s,562.217,z,8.977,.118,3.896,3.069,1.051)
    if(i%2===0){
      post(560.417,z,.15,1.207,5.283,7.69,0x95694c)
      post(560.505,z,.059,1.076,5.292,7.594,0xad7e5d)
      post(560.565,z-.422,.082,.128,6.251,6.309,metal)
    }
  }
  const turn=edge(s,[560.469,-48.263],[564.114,-48.263])
  turn.bar(0,turn.w,5.171,9.117,light,.204,-.107)
  turn.sign(.484,3.233,6.442,6.97,'中央大道    →','AVENUE',{bg:'#584d43',fg:'#f8efdc'},.134)
  pot(room(s,560.915,-46.357,0,5.206),0,0,1.162)
  pot(room(s,579.953,-47.197,0,4.46),0,0,1.093)
  const marker=edge(s,[572.691,-43.944],[569.658,-43.944])
  marker.bar(0,marker.w,4.983,8.269,light,.15,.028)
  marker.sign(.11,2.915,6.531,7.023,'←  冼為堅國際會議中心','W201    CONFERENCE CENTRE',{bg:'#564b43',fg:'#fff6dc'},.188)
  k.passage('Administration · west lobby to bridge plaza',q(562.7675,-33.504,5.202),
    q(562.824,-45.945,5.202),q(572.938,-45.945,5.202),q(574.76,-45.945,4.448),
    q(578.66,-45.05,4.448),q(582.166,-45.05,4.447),q(582.764,-47.017,4.443))
  k.flush('Administration · glazed door to the bridge plaza')
}

export function westLobby(s){
  const g=room(s,573.542,-25.21,pi,.185),p=[]
  const tile=[[-5.738,-5.301],[-5.738,10.132],[13.652,10.132],[13.652,-5.301]]
  g.post(3.957,2.4155,19.39,15.433,-.236,-.018,stone)
  s.k.art.sheen('adminCalcite',4.305,0xfff8db,.819,.879)
  s.k.art.floor('adminCalcite',tile.map(a=>g.q(...a,0)),tile.map(([x,z])=>[x+.2,z-.057]),0xfff9eb,true)
  g.post(3.838,10.137,19.249,.479,-.513,H,light)
  g.post(8.348,-2.843,1.111,4.718,4.372,H-.317,light,white,0,true)
  // The planted light well is recessed behind the glazing. Greenery
  // closes the view towards the service space on the west side.
  g.post(19.886,1.284,.47,17.233,-.218,H,iron)
  g.post(16.415,10.079,6.904,.371,-.24,H,iron)
  g.post(16.003,-6.489,6.627,.418,-.24,H,iron)
  g.patch(16.691,1.802,5.991,15.919,'hedge',.108)
  for(let j=0;j<13;j++){
    const garden=room(g,14.613+(j%3)*.664,-4.889+1.126*j,0,.072)
    for(let a=0;a<3;a++){
      const phase=2.4*a+j*.812,u=Math.sin(phase)*.872,v=Math.cos(phase)*.872
      beam(garden.k,garden.q(0,0,0),garden.q(.671*u,.671*v,2.928+.32*a),.065,.083,0x617137,.14,.181)
      spray(garden,.87*u,.87*v,2.759+.56*a,1.216,2.667,0x416632,phase+.549,.312)
      spray(garden,.34*u,.34*v,1.403,.921,1.711,0x597932,phase*.641,.124)
    }
  }
  forecourt(g,p)
  marbleStair(g,p)
  westDesk(g)
  gallery(s,p)
  sinCentre(room(s,576.901,-29.577,-pi/2,5.2),p)
  entranceGlass(s.k,p,'Administration · west wing glass')
}
