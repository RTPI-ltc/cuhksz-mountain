// Uchiyama Books. Publisher lists 399 m². Width, depth and the counter
// offset are fitted to the two glazed faces in VR 135/155. Local +v faces
// the roof light, -u the covered walkway back to the service court.
import {site,signs,pi,arc,rectCorners} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {pickupCounter,register,roundBooks,displayBooks} from './retail-counter.js'
import {stocked,casework} from './stocked.js'
import {beam,column} from './spatial.js'
import {doorBay} from './quadrangle-food.js'

export const bookCorner=360.757
const width=21,depth=19,roof=3.901,door=5.131,aisle=-5.127
const wood=0xaa7246,oak=0xd29958,iron=0x353435,steel=0x525056,light=0xfff7dc
const cream=0xf7eede
const panel=0x754c31,red=0xb4514c,gold=0xe5b171
const palette=[0x994327,0xdda469,0x8a463b,0x79928b,0x82556e,0x37495b,0xc4975b,0xf2d8cb]

function signBand(e,x,s){
  const {w}=e
  e.bar(0,w,3.225,4.571,panel,.263,-.073)
  e.panel(.011,w-.015,3.242,4.543,'deck',.201,0xd8b38a)
  const n=Math.round(w/.145)
  for(let j=0;j<n;j++){
    const u=j*w/n
    e.panel(u,u+.035,3.238,4.541,0x795537,.219)
  }
  e.sign(x-2.172,x+2.172,s?3.26:3.424,s?3.828:4.303,'内 山 书 店','',{fg:'#fff6ed',serif:true,font:'800'},.251)
  if(s)e.sign(x+2.357,x+6.812,3.385,3.719,'UCHIYAMA BOOKSTORE','',{fg:'#fff6ed'},.252)
}

function stacks(f){
  const {k,post,q}=f
  // Narrow edge lighting and a continuous strip of framed illustrations
  // are the two most visible horizontal lines on the tall book wall.
  function wall(e,n){
    const w=e.w
    e.bar(.016,w-.016,.043,3.49,wood,.416,.063)
    e.bar(.019,w-.019,.123,.493,oak,.071,.427)
    stocked(e,.057,w-.056,.509,2.578,true,.5)
    e.bar(.05,w-.05,2.557,2.612,gold,.071,.463)
    e.panel(.037,w-.046,2.626,3.394,red,.504)
    for(let j=0;j<n;j++){
      const a=j*w/n,b=(j+1)*w/n
      e.bar(a,a+.043,.031,2.616,oak,.079,.49)
      e.panel(a+.036,b-.04,2.764,3.351,j%2?0x785644:0xd9b78c,.527)
      // Sepia silhouettes, with no borrowed jacket art.
      for(let i=0;i<7;i++){
        const x=a+.089+i*(b-a-.161)/7
        e.panel(x,x+(b-a-.164)/7,2.795,3.051+.211*Math.sin(j+i*1.187),
          [0x533828,0xb08057,0xa1765c,0x473a35][(i+j)%4],.535)
      }
      for(let t=0;t<2;t++)e.panel(a+.062,b-.073-t*.183,2.669+t*.046,2.684+t*.046,0xffddac,.534)
      e.bar(a+.027,b-.024,2.488,2.514,light,.037,.48)
    }
    for(let h=0;h<6;h++)
      e.bar(.016,w-.016,.503+h*.342,.532+h*.342,oak,.061,.45)
  }
  wall(edge(f,[20.825,-18.722],[20.825,-.291]),15)
  wall(edge(f,[7.882,-18.826],[20.381,-18.826]),10)
  casework(f,17.109,-3.109,4.428,.914,1.146)
  casework(f,17.771,-10.212,3.232,.921,1.316)
  for(const v of [-13.291,-15.681])for(const x of [10.751,16.139]){
    casework(f,x,v,4.429,.82,1.167)
    post(x,v,4.469,.855,1.132,1.192,oak,gold)
    for(let j=0;j<13;j++){
      const u=x-1.892+.306*j,c=palette[(Math.floor(x)+j)%palette.length]
      post(u,v,.251,.132,1.189,1.482+.037*Math.sin(u),c)
      post(u,v+.076,.186,.037,1.324,1.349,0xe9e1cd)
    }
  }
  // Two long islands either side of the customer aisle.
  for(const x of [9.871,12.379])displayBooks(f,x,-2.991)
  for(const x of [10.693,13.051,15.423]){
    displayBooks(f,x,-6.306)
    post(x,-5.775,2.334,.279,.031,.424,panel,oak)
    post(x,-5.744,2.319,.246,.277,.35,0x6c4129)
    for(let j=0;j<9;j++){
      const u=x-1.024+j*.252
      post(u,-5.727,.217,.19,.425,.48,palette[j%palette.length])
      post(u,-5.727,.208,.19,.442,.469,light)
    }
  }
  roundBooks(f,12.642,-8.918,'Teaching D · shelves')
  for(let j=0;j<60;j++){
    const a=j*pi/30,C=Math.cos(a),S=Math.sin(a)
    const p=(r,y)=>q(12.642+r*C,-8.918+r*S,y)
    beam(k,p(1.481,2.775),p(2.778,2.775),.047,.098,oak)
    if(j%5===0)beam(k,p(2.372,2.844),p(2.372,3.91),.026,.027,iron)
  }
  const glass=edge(f,[16.262,-1.317],[13.382,-1.317])
  glass.bar(.198,2.711,.089,1.073,wood,.561,.033)
  glass.bar(.157,2.756,1.067,1.128,oak,.662,.012,gold)
  register(glass.l,1.244,.207,1.129)
  // Curved checkout near the line of the shelving.
  const till=arc(18.228,-6.822,1.377,1.144,0,2*pi,18)
  f.base(till,.061,1.084,0x7c6e62,0xccb091)
  register(f,17.848,-6.435,1.084)
  for(let j=0;j<6;j++)post(18.347+j*.14,-7.286,.101,.227,1.083,1.428,palette[j])
  // Hanging white scrolls and exposed track lights mark the tall section.
  for(const [j,x] of [10.164,15.489,18.66].entries()){
    const z=j===0?-6.621:j===1?-12.427:-5.514
    for(const m of signs)post(x+m*.213,z,.018,.018,3.429,roof,frame)
    post(x,z,.574,.031,2.177,3.495,milk)
    const r=edge(f,[x-.273,z+.027],[x+.273,z+.027])
    r.panel(.018,.529,2.186,2.558,[0x775579,0x557865,red][j],.001)
    r.sign(.086,.469,2.614,3.462,['以書會友','藝文空間','人文社科'][j],'',{fg:'#3e2a21',vertical:true,serif:true},.012)
  }
}

function lights(f){
  const {q,post,k,diffuser}=f
  for(let j=0;j<7;j++){
    const u=.754+j*3.178
    post(u,-9.494,.146,18.881,3.564,roof,iron,iron,0,true)
    for(const m of signs)post(u+.214*m,-9.536,.053,18.873,3.632,3.718,metal,frame,0,true)
    for(let t=0;t<6;t++){
      const v=-1.109-3.183*t
      post(u,v,.108,.119,3.381,3.58,iron)
      post(u,v,.104,.114,3.351,3.394,light,milk,0,true)
      diffuser(u,v,3.346,.109,.118,4.471,3.159,.957)
    }
  }
  for(const z of [-3.874,-10.946,-15.045]){
    post(10.443,z,20.638,.8,3.227,3.58,0x71736d,metal,0,true)
    for(let j=0;j<18;j++){
      const x=.289+1.182*j
      post(x,z,.021,.814,3.209,3.61,frame,iron,0,true)
      if(j%5===0){
        post(x+.512,z,.622,.453,3.17,3.24,0x373638,metal,0,true)
        for(let t=0;t<6;t++)post(x+.512,z-.192+.074*t,.601,.028,3.147,3.188,metal,metal,0,true)
      }
    }
  }
  // Two hanging rings near the glass entrance.
  for(const [x,z,r,y] of [[3.764,-2.397,.625,2.872],[5.105,-2.21,.541,3.083]]){
    const p=(i,y)=>q(x+r*Math.cos(i*pi/12),z+r*Math.sin(i*pi/12),y)
    for(let i=0;i<24;i++){
      beam(k,p(i,y),p(i+1,y),.051,.044,light)
      if(i%8===0)beam(k,p(i,y+.022),p(i,roof),.012,.012,frame)
    }
    diffuser(x,z,y-.048,.78,.81,3.174,y-.114,.883)
  }
}

function cafe(f,panes){
  const {k,q,post,patch}=f
  const end=edge(f,[0,-18.809],[7.816,-18.809])
  patch(3.984,-13.527,7.672,10.603,'porcelain',.046,0xe2dac8)
  end.panel(.034,7.808,.146,roof,'porcelain',.018,0xfaefe0)
  end.panel(.956,3.921,1.041,2.558,wood,.042)
  // A landscape in muted sienna and umber hanging behind the seats.
  for(let j=0;j<31;j++){
    const x=1.021+.091*j
    for(let i=0;i<3;i++){
      const h=2.254-.376*i+.15*Math.sin(i+3.553*x)+.08*Math.sin(x*7)
      end.panel(x,x+.092,1.083,h,[0x975f38,0x775042,0x502c23][i],.054+i*.012)
    }
  }
  // Warm pendant lamps and timber seats beside the glazed return.
  for(const [j,z] of [-8.231,-10.999,-13.741,-16.68].entries()){
    const x=1.552
    post(x,z,.124,.113,.041,.771,iron)
    post(x,z,.871,.657,.747,.806,wood,oak)
    for(const b of signs){
      const v=z+b*.691
      post(x,v,.484,.456,.472,.509,wood,oak)
      for(const i of signs){
        for(const m of signs)post(x+.183*i,v+.177*m,.049,.041,.041,.472,wood)
        post(x+.209*i,v+.193*b,.047,.049,.464,.871,wood)
      }
      post(x,v+.197*b,.469,.046,.722,.862,panel)
    }
    if(j!==2){
      column(f,x-.241,z,.054,.806,.951,j?cream:iron,8,.062)
      f.base(arc(x-.241,z,.061,.061,0,pi*2,8),.949,.954,0x552b1a)
      post(x+.115,z,.264,.226,.806,.842,palette[j],milk,.161)
    }
    post(x,z,.025,.021,2.644,roof,iron)
    column(f,x,z,.276,2.549,2.763,iron,12,.107)
    f.base(arc(x,z,.251,.251,0,pi*2,12),2.536,2.567,light,light,true)
    f.diffuser(x,z,2.516,.412,.371,3.547,2.489,.786)
  }
  // Counter return and back bar. Avoid obstructing the sightline from
  // the side entrance to the second half of the shop.
  post(7.713,-15.314,.116,6.858,.012,roof,milk)
  post(5.384,-18.252,4.537,.908,.036,1.106,steel,cream)
  post(3.629,-15.303,.817,5.645,.034,1.048,0x79716c,milk)
  post(3.607,-15.323,.927,5.624,1.032,1.107,0xaea79b,milk)
  post(3.59,-15.243,1.177,5.073,2.391,2.902,light,light,0,true)
  post(5.211,-14.877,3.021,5.601,2.863,2.936,metal,wood,0,true)
  const side=edge(f,[3.009,-17.753],[3.009,-12.416])
  side.sign(.189,4.913,2.427,2.857,'内山书店　UCHIYAMA','',{fg:'#43362a',serif:true},.014)
  const drinks=edge(f,[7.636,-18.789],[7.636,-12.559])
  for(const [i,label] of ['手冲咖啡','拿铁','华夫饼','甜点'].entries()){
    const u=.254+1.397*i
    drinks.panel(u,u+1.329,1.481,2.629,i%2?0xdea879:0xd4c7a9,.032)
    drinks.sign(u+.07,u+1.258,2.203,2.52,label,'',{fg:'#573c2d',serif:true},.043)
    for(let t=0;t<4;t++)drinks.panel(u+.184,u+.913+.174*(t%2),1.704+t*.118,1.724+t*.118,0x744837,.045)
  }
  for(let j=0;j<14;j++){
    const x=3.478+j*.297
    post(x,-18.116,.201,.238,1.105,1.404+.077*Math.sin(j),palette[j%8])
    post(x,-17.997,.147,.021,1.194,1.274,cream)
  }
  for(let i=0;i<6;i++){
    const z=-13.292-i*.771
    post(3.682,z,.382,.513,1.112,1.149,panel,oak)
    for(let j=0;j<2;j++)post(3.677,z-.114+j*.228,.292,.192,1.144,1.248,j?0xbe8856:0xd8bc83)
  }
  panes.push([q(3.173,-17.63,1.111),q(3.173,-12.741,1.111),q(3.173,-12.741,1.547),q(3.173,-17.63,1.547)])
  post(3.156,-15.19,.038,4.89,1.524,1.567,iron)
  for(const z of [-12.763,-15.167,-17.611])post(3.167,z,.039,.052,1.101,1.53,iron)
  k.passage('Uchiyama Books · window tables',q(door,aisle,.037),q(2.631,aisle,.039),q(2.631,-17.625,.048))
  k.passage('Uchiyama Books · round shelves',q(door,aisle,.031),q(8.549,aisle,.033),
    q(8.549,-11.67,.036),q(15.422,-11.67,.036),q(15.455,-7.112,.041),q(10.643,-7.112,.037),q(8.549,-7.112,.037))
}

export function bookstore(s,panes){
  const f=site(s.k,[...s.p(bookCorner,25.718),s.angle+pi],s.y())
  const {post,patch,k,q}=f
  k.region?.(f,rectCorners(width/2,-depth/2,width,depth),[],.032)
  post(10.5,-9.5,width,depth,-.141,.016,metal)
  patch(10.5,-9.5,width,depth,'polished',.032,0xb4a89c)
  post(10.5,-9.5,width,depth,roof,4.447,0x585655,0xd4c6b2,0,true)
  post(10.5,-18.916,width,.168,.009,roof,0xeadfcf)
  post(20.928,-9.539,.148,18.944,.018,roof,0xb78963)
  const front=edge(f,[0,0],[width,0]),side=edge(f,[0,-depth],[0,0])
  doorBay(f,panes,door,.029,width-.041,steel)
  doorBay(side.l,panes,depth+aisle,.03,depth-.095,steel)
  signBand(front,6.183,false)
  signBand(side,10.949,true)
  pickupCounter(f,door,-12.214,true)
  stacks(f)
  lights(f)
  cafe(f,panes)
  const via=q(door,aisle,.035),counter=q(door,-10.792,.034)
  const enter=[q(-3.595,aisle),q(-1.327,aisle),q(1.347,aisle,.035),via,counter]
  k.passage('Uchiyama Books',...enter)
  k.passage('Uchiyama Books · roof light entrance',q(door,4.512),q(door,1.246),q(door,-1.163,.035),via,counter)
  k.flush('Uchiyama Books · bookcases and coffee bar')
}
