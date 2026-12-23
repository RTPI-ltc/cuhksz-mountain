// Rooms off the reception cross-passage. The sports department photos
// show the sloping wall, the blue mat and the yellow gym with street windows.
// The connection between the two rooms is an inferred layout.
import {site,pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {beam} from './spatial.js'
import {cream,ink,wall,entry,analogClock} from './sports-fixtures.js'

const grey=0xb3b0a7,black=0x25292c
function climbing(s){
  const {q,k,post}=s
  const a=-91.073,b=-74.141,z=29.132,Z=34.337
  post(-82.613,31.691,16.965,5.313,6.192,6.394,ink,ink,0,true)
  for(let i=0;i<7;i++){
    const x=-89.715+i*2.362
    post(x,31.68,.135,5.23,5.894,6.331,frame)
    post(x,32.826,.333,.258,5.837,5.911,milk)
    s.diffuser(x,32.811,5.822,.316,.253,4.322,5.343,1.081)
  }
  post(-82.42,31.964,16.97,.341,5.336,5.821,metal)
  wall(s,[a,z],[b,z],.207,0,7.439,0xd8d7d9)
  wall(s,[b,z],[b,Z],.199,-.22,6.293,0xdfdedd)
  entry(s,[a,Z],[b,Z],2.917,2.015,6.281,'室内抱石馆')
  const pale=0xd5d2db,shades=[0x2361b1,0xc94937,0x268641,0xe2c331,0x272731,0x795a9b]
  const V=[[-90.943,0,0],[-88.476,.68,.317],[-85.679,.414,.053],[-83.072,1.468,.33],
    [-79.33,1.291,2.11],[-77.098,.37,1.161],[-74.243,0,0]]
  for(let j=1;j<V.length;j++){
    const A=V[j-1],B=V[j]
    // Interpolate the holds on the same two triangular planes as the faceting.
    for(let i=0;i<2;i++){
      const P=(u,v)=>{
        const x=A[0]*(1-u)+B[0]*u
        const l=i===0?0:1,H=l+1,D=[0,A[1],A[2]],E=[0,B[1],B[2]]
        const depth=u>v?(1-u)*D[l]+(u-v)*E[l]+v*E[H]:(1-v)*D[l]+(v-u)*D[H]+u*E[H]
        return [x,z+.189+depth,.246+2.439*(i+v)]
      }
      k.triangle(q(...P(0,0)),q(...P(1,0)),q(...P(1,1)),(j===4&&i===0)?0x79699d:pale)
      k.triangle(q(...P(0,0)),q(...P(1,1)),q(...P(0,1)),j===2&&i===1?0xa9a2c1:0xe6e4de)
      for(let r=0;r<17;r++){
        const u=.094+((r*11+j*4+i*7)%17)/20,v=.068+.828*((r*7+3*j+i)%17)/17
        const [x,d,h]=P(u,v),tone=shades[(r*7+i+3*j)%shades.length]
        const t=r*2.351+i,rad=.071+.181*(r%4===2)+.027*(r%3)
        const point=(angle,scale,fwd)=>{
          const x0=scale*rad*Math.cos(angle),y0=scale*rad*Math.sin(angle)
          return q(x+x0*Math.cos(t)-.59*y0*Math.sin(t),d+fwd,h+x0*Math.sin(t)+.59*y0*Math.cos(t))
        }
        for(let v=0;v<5;v++){
          const phi=v*pi*.4
          k.triangle(point(phi,1,-.034),point(phi+.4*pi,1,-.034),q(x+.026,d+rad*.811,h),tone)
        }
      }
    }
  }
  post(-82.683,31.753,16.881,5.21,-.042,.009,0xe0b571)
  for(let i=0;i<8;i++){
    const x=-89.919+i*2.078
    post(x,31.246,2.067,3.811,.011,.327,0x2c4187,i%2?0x445bb0:0x4058ae)
  }
  s.patch(-82.661,33.748,16.88,1.118,'polished',.027,0xffd69b)
  k.flush('Sports Hall · climbing faces and blue crash mats')
  k.passage('Sports Hall · indoor bouldering',q(-88.147,36.212),q(-88.148,33.788),q(-83.323,33.784))
}

function drinks(s,x,z){
  const f=edge(s,[x+1.329,z],[x,z])
  f.bar(.009,1.313,0,2.118,0xadaeb2,.727,.006)
  f.bar(.051,1.019,.463,1.943,0x424649,.044,.745)
  for(let i=0;i<5;i++){
    const h=.517+i*.27
    for(let j=0;j<6;j++){
      const u=.149+.148*j,c=[0xc6cd4b,0xc66332,0x7ec1b5,0xeee6b7,0xc13d32,0x4c6fa7][(i*4+j)%6]
      f.panel(u-.051,u+.047,h,h+.195,c,.799)
      f.panel(u-.051,u+.047,h+.041,h+.087,cream,.807)
    }
    f.bar(.049,1.04,h-.041,h-.01,cream,.077,.776)
  }
  f.panel(1.091,1.251,1.022,1.447,ink,.735)
  f.panel(1.111,1.224,1.192,1.348,0x4779a1,.741)
  f.panel(.154,.993,.109,.325,frame,.743)
}
function crossHall(s){
  const {post,k,q}=s
  s.patch(-82.631,36.152,17.112,3.651,'terrazzo',.008,0xdedad1)
  post(-82.645,36.095,17.167,3.666,3.19,3.547,0x4c4843,cream,0,true)
  for(let i=0;i<20;i++)post(-82.563,34.481+i*.173,17.156,i%4===0?.148:.106,3.104,3.21,0xbea980,cream,0,true)
  for(let i=0;i<4;i++)s.diffuser(-89.056+i*4.018,36.184,3.087,.578,.093,3.684,3.221,.99)
  for(let i=0;i<2;i++)drinks(s,-90.989+i*1.36,38.794)
  wall(s,[-91.124,38.863],[-87.981,38.863],.301,.019,3.47,cream)
  wall(s,[-88.114,38.363],[-74.039,38.363],.811,0,3.453,cream)
  wall(s,[-91.11,38.108],[-74.009,38.108],.421,2.219,3.422,cream)
  post(-87.104,37.912,1.621,.087,.143,2.232,0x453736)
  for(const m of signs)post(-87.104+m*.159,37.823,.044,.111,.813,1.367,metal)
  entry(s,[-73.94,39.454],[-73.94,28.96],3.259,2.97,5.463,'健身房',-1)
  const t=edge(s,[-73.907,29.012],[-73.907,39.454])
  t.panel(2.67,5.031,.53,2.293,'ash',.174)
  k.passage('Sports Hall · equipment corridor',q(-97.619,36.632),q(-92.786,36.687),q(-89.013,36.681),
    q(-81.674,36.271),q(-74.02,36.256),q(-68.945,36.147))
  k.flush('Sports Hall · strip ceiling and drink cabinets')
}


export function treadmill(s,x,z){
  const {post,q,k}=s
  post(x,z,.781,1.926,.041,.187,frame,black)
  post(x,z+.088,.562,1.718,.188,.209,0x363537)
  for(const m of signs){
    const u=x+.353*m
    post(u,z,.096,1.834,.174,.231,metal)
    beam(k,q(u,z-.827,.156),q(u,z-.527,1.294),.059,.067,grey)
    post(u,z-.327,.086,.602,1.039,1.09,black)
  }
  post(x,z-.556,.801,.282,1.022,1.138,ink)
  post(x,z-.545,.437,.148,1.104,1.464,frame)
  post(x,z-.468,.361,.041,1.227,1.413,0x345767)
  post(x,z-.384,.069,.077,1.135,1.186,0xb54a2e)
}
function rower(s,x,z){
  const {k,post,q}=s
  post(x,z,.124,2.026,.201,.318,grey)
  for(const m of signs){
    const v=z+.958*m
    post(x,v,.667,.216,.016,.147,black)
    post(x,v,.106,.093,.117,.269,metal)
  }
  post(x,z+.475,.365,.296,.307,.382,black)
  for(const m of signs)post(x+m*.163,z-.123,.134,.289,.242,.479,frame)
  beam(k,q(x,z-.647,.271),q(x,z-.388,.927),.066,.076,metal)
  post(x,z-.387,.252,.089,.88,1.032,black)
  const end=z-.818
  const p=(t,i)=>q(x+i*.104,end+.261*Math.sin(t),.473+.261*Math.cos(t))
  for(let i=0;i<10;i++){
    const a=i*pi*.2,b=a+pi*.2
    k.quad(p(a,1),p(a,-1),p(b,-1),p(b,1),ink)
    for(const m of signs)k.triangle(p(a,m),p(b,m),q(x+m*.109,end,.473),0x989691)
  }
}
function strength(s,x,z,a){
  const g=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z))
  const {post,k,q}=g
  post(0,-.451,.846,.514,.095,1.787,0x636464,metal)
  post(0,-.138,.594,.141,.171,1.585,black)
  for(let i=0;i<9;i++)post(0,-.049,.547,.112,.221+i*.054,.269+i*.054,0x858388)
  for(const m of signs){
    post(.448*m,-.439,.097,.091,.046,1.989,grey)
    post(.458*m,.061,.128,1.442,.033,.138,grey)
    post(.336*m,-.022,.038,.039,.423,1.672,grey)
    beam(k,q(.347*m,-.431,1.866),q(.704*m,.194,1.465),.086,.104,grey)
    beam(k,q(.702*m,.178,1.474),q(.421*m,.846,1.17),.079,.094,grey)
    post(.421*m,.833,.082,.098,.88,1.244,black)
  }
  post(0,-.396,.972,.179,1.826,1.984,grey)
  post(0,.374,.131,.151,.073,.518,metal)
  post(0,.382,.426,.489,.481,.566,black)
  post(0,.179,.34,.096,.504,1.329,ink)
}
function racks(s,x,z){
  const {post,k,q}=s
  for(const m of signs){
    post(x+1.07*m,z,.084,.427,.038,1.203,grey)
    post(x+1.07*m,z,.131,.729,.021,.074,frame)
  }
  for(let i=0;i<3;i++){
    const h=.265+i*.335,v=z-.165*i
    post(x,v,2.17,.408,h,h+.074,metal)
    for(let j=-2;j<=2;j++){
      const u=x+j*.413
      beam(k,q(u-.157,v,h+.177),q(u+.157,v,h+.177),.048,.042,grey)
      for(const m of signs)post(u+m*.111,v,.098,.197,h+.078,h+.277,black)
    }
  }
}
function equipment(s){
  const {post,q,k}=s
  const honey=0xea973a
  s.patch(-72.054,22.521,36.264,13.06,'polished',.011,0xffe0b2)
  s.patch(-64.091,34.192,19.622,10.421,'polished',.012,0xffdeb1)
  post(-72.07,22.532,36.238,12.977,4.301,4.541,cream,cream,0,true)
  post(-64.112,34.215,19.857,10.469,4.301,4.677,cream,cream,0,true)
  post(-72.013,29.042,36.226,.381,4.297,14.286,0x52555a,metal,0,true)
  wall(s,[-74.14,29.132],[-69.688,29.132],.148,.021,4.41,honey)
  wall(s,[-54.228,29.108],[-62.237,29.108],.212,.041,4.413,honey)
  wall(s,[-54.181,29.113],[-54.181,39.437],.212,.016,5.063,honey)
  wall(s,[-54.26,39.241],[-73.937,39.241],.168,.018,4.56,honey)
  const end=edge(s,[-89.967,28.964],[-89.967,16.019])
  end.bar(.037,12.908,1.028,4.318,honey,.124,-.03)
  end.sign(3.424,9.452,2.417,3.805,'FITNESS ROOM','CUHK-SHENZHEN',{fg:'#fffaef',font:'800'},.142)
  const mirror=edge(s,[-54.166,39.109],[-73.741,39.109])
  mirror.pane(.171,19.516,.129,2.601,0xd2d7d4,.083,9)
  analogClock(mirror,9.776,3.42,.291)
  for(let i=0;i<8;i++)treadmill(s,-88.197+1.339*i,18.512)
  for(let i=0;i<4;i++)rower(s,-76.864+1.293*i,18.683)
  for(let i=0;i<5;i++)treadmill(s,-68.24+1.37*i,18.562)
  for(let i=0;i<4;i++)strength(s,-87.046+2.729*i,26.876,pi)
  for(let i=0;i<4;i++)strength(s,-72.427+2.136*i,32.712,0)
  for(let i=0;i<3;i++)strength(s,-61.217+2.689*i,25.347,pi)
  for(let i=0;i<3;i++)racks(s,-62.085+i*2.729,37.612)
  for(let i=0;i<3;i++)racks(s,-86.311+2.613*i,22.41)
  for(let i=0;i<4;i++){
    const u=-71.57+i*3.934
    post(u,25.691,1.678,.14,2.827,3.621,frame)
    post(u,25.615,1.57,.032,2.897,3.567,0x343143)
    post(u,25.69,.046,.048,3.611,4.309,metal)
  }
  for(let i=0;i<9;i++){
    const x=-88.717+4.086*i
    for(let j=0;j<(i<4?3:5);j++){
      const v=18.412+j*4.381
      post(x,v,.802,.663,4.234,4.331,0xbebcb4,milk,0,true)
      s.diffuser(x,v,4.227,.733,.592,4.966,4.381,1.248)
    }
  }
  k.passage('Sports hall · window-side fitness equipment',q(-68.202,36.274),q(-64.514,36.073),
    q(-64.552,30.109),q(-64.513,21.096),q(-86.993,20.913))
  k.flush('Sports Hall · fitness room, running machines and weight stacks')
}
export function fitness(s){
  s.k.art.area('University Sports Hall · fitness')
  climbing(s)
  crossHall(s)
  equipment(s)
}
