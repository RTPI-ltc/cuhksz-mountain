// Luna Marina. Origin is the floor directly under the interior panorama.
// The paired front counters and return station matter from both ends of
// the room. Each lane shares its x coordinate with the pickup path.
import * as T from 'three'
import {room,black,white} from './community-rooms.js'
import {edge,milk,frame,metal} from './envelope.js'
import {pi,signs} from './site.js'
import {column} from './spatial.js'
import {terminal,dishes} from './dining-fittings.js'
import {queue} from './food-hall.js'
import {pass,attendant} from './handoff.js'
import {lunaLine,lunaDessert} from './muse-menu.js'
const ivory=0xeee7d5,elm=0xb99c70,pine=0xc5a06a,cream=0xf2eedc,lime=0xbfdb7b
const deep=0x69452e,soft=0xf4edce,blue=0x354d74
const lintel=-7.917

function greenEnd(s,x,z,w=1.19){
  s.post(x,z-1.069,w,2.134,.019,3.247,cream,cream,0,true)
  const flat=edge(s,[x-w/2,z],[x+w/2,z])
  const radius=w*.313,y=2.276
  flat.panel(w*.187,w*.813,.075,y,lime,.026)
  for(let i=0;i<18;i++){
    const q=j=>flat.l.q(.5*w+radius*Math.cos(j*pi/18),.026,y+radius*Math.sin(j*pi/18))
    s.k.triangle(flat.l.q(w*.5,.026,y),q(i),q(i+1),lime)
  }
  flat.panel(.005,w-.004,.011,.133,black,.048)
  flat.panel(.507*w,.572*w,2.159,2.222,0xb7c492,.038)
  flat.panel(.537*w,.556*w,2.179,2.207,0x909278,.049)
}
function printStand(s,x,z,roast){
  const e=edge(s,[x-.381,z],[x+.381,z])
  const art=s.k.art.illustration('Muse · '+(roast?'roast platter':'hot plate'),360,462,(g,w,h)=>{
    const box=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)}
    const disk=(x,y,r,d,c,a=0)=>{
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,d,a,0,2*pi);g.fill()
    }
    box(0,0,w,h,'#ebb34a')
    disk(326,118,315,77,'#ffcc69',-.42)
    disk(15,398,239,41,'#f1bc64',.3)
    function meal(x,y,size,col){
      g.save();g.translate(x,y);g.rotate(-.148);g.scale(size,size)
      disk(3,10,109,65,'#894626')
      disk(0,0,110,67,roast?'#fff7e6':'#382622')
      disk(0,0,98,59,roast?'#efddc8':'#5f4234')
      disk(41,-12,39,31,'#fff6dc')
      disk(45,-11,14,14,'#eea439')
      for(let j=0;j<6;j++){
        disk(-62+13*j,-4,13,38,col,-.26)
        disk(-60+13*j,-9,8,29,j%2?'#b84d25':'#e07531',-.26)
        disk(25+6*j,28-3*j,7,12,j%2?'#48742e':'#83a136',.55*j)
      }
      g.restore()
    }
    meal(234,151,1.1,'#742917')
    meal(85,260,.787,roast?'#c28032':'#6c382c')
    if(roast)meal(273,331,.788,'#651d12')
    const name=roast?'正一烧腊':'铁板烧'
    g.lineJoin='round';g.fillStyle='#fff9df';g.strokeStyle='#6c2e20';g.lineWidth=9
    g.font='900 58px "PingFang SC", sans-serif';g.strokeText(name,21,77);g.fillText(name,21,77)
    for(let j=0;j<3;j++)box(24,382+j*13,109+(j%2)*16,5,'#7e432d')
    for(let j=0;j<4;j++)disk(28+29*j,438,9,9,'#fdf6d3')
  })
  for(const j of signs)s.post(x+j*.371,z,.027,.037,.009,1.903,black)
  s.post(x,z-.016,.756,.058,.947,1.901,black)
  s.post(x,z,.762,.053,.099,.149,black)
  art([e.l.q(.026,.027,.968),e.l.q(.736,.027,.968),e.l.q(.736,.027,1.874),e.l.q(.026,.027,1.874)])
}

function bay(s,a,b,i){
  const {post}=s
  const x=(a+b)*.5,w=b-a,z=lintel
  const wall=edge(s,[a,z-2.431],[b,z-2.431])
  wall.panel(0,w,0,3.272,'porcelain',.018,0xece4ce)
  // The yellow and white splashback sits behind the cooks.
  for(let j=0;j<w-.171;j+=.383)for(let n=0;n<3;n++)if((n+Math.round(j*7))%3!==2){
    const X=j+.167*(n%2)
    if(X+.267<w)wall.panel(X,X+.263,.961+n*.291,1.24+n*.291,(i+n)%2?0xf8c956:0xeedb98,.044)
  }
  post(x,z-2.165,w,.483,.031,.876,metal,0xdddcd0)
  post(x,z-2.244,w-.077,.28,1.914,2.051,metal)
  post(x,z-2.104,w-.063,.053,1.876,1.911,0xffe5af)
  for(let j=0;j<3;j++){
    const u=a+w*(j+.535)/3
    column(s,u,z-2.118,.181,.872,1.109,j%2?0x9d998c:metal,9,.184)
    column(s,u,z-2.118,.191,1.109,1.157,0xe0dcd5,9,.109)
    post(u+.207,z-2.111,.183,.048,1.057,1.121,black)
    post(u,z-2.113,.103,.073,1.14,1.194,frame)
  }
  post(x,z-.337,w,.827,.027,.936,pine)
  post(x,z+.076,w,.037,.033,.139,deep)
  post(x,z-.359,w+.028,.969,.924,1.02,0xd6c6a1,cream,0,true)
  const n=Math.ceil(w/.86)
  for(let j=0;j<n;j++){
    const u=a+(j+.5)*w/n
    post(u,z+.083,w/n-.013,.035,.149,.773,j%2?0xc0955c:0xb88c4f)
    post(u,z+.109,w/n-.021,.023,.761,.789,0xcfa770)
  }
  post(x,z-.201,w,.641,2.121,2.794,cream,ivory,0,true)
  const e=edge(s,[a,z+.126],[b,z+.126])
  // Thin aluminium flutes, continuous even over paired service windows.
  for(let j=0;j<w-.045;j+=.082)e.panel(j,j+.023,2.162,2.746,0xb4aea0,.016)
  e.bar(.004,w-.004,2.728,2.794,0x936139,.061)
  e.bar(.004,w-.004,2.122,2.189,deep,.055)
  e.bar(.016,w-.016,2.046,2.123,0xe39a49,.152,-.168,soft,true)
  post(x,z-.086,w-.117,.119,2.058,2.131,0xffedab,soft,0,true)
  post(x,z-.329,w,.894,2.774,3.281,0xdeddd0)
  for(let j=0;j<3;j++){
    const u=a+w*(j+.488)/3
    post(u,z+.158,.044,.29,2.792,2.857,milk)
    post(u,z+.277,.084,.09,2.624,2.806,ivory)
    column(s,u,z+.274,.037,2.61,2.631,0xfff4d5,7,.038,true)
    s.diffuser(u,z-.349,2.011,1.756,.157,3.91,1.873,1.37)
  }
  if(i!==1&&i!==2)dishes(s,x,z-.299,Math.min(w-1.13,5.813),1.029)
  if(i===1||i===2){
    for(const j of signs){
      const u=x+j*(w*.5-.377)
      for(let n=0;n<3;n++){
        const X=u+(n-1)*.183,c=[0x8e361d,0x483426,0xc99538][n]
        column(s,X,z-.468,.081,1.032,1.218,c,9,.071)
        column(s,X,z-.468,.071,1.218,1.264,c,9,.031)
        column(s,X,z-.468,.034,1.264,1.323,0xe7d7a6,8)
      }
    }
  }
  if(i===1){
    for(const u of [x-1.37,x+1.52]){
      for(let l=0;l<6;l++)column(s,u,z-.397,.139,1.022+l*.047,1.089+l*.047,0xedece8,10,.174)
    }
  }
}

function kitchenLighting(s,ends){
  // The two central order screens are dark in the source. The yellow
  // reflected light comes from the food pass underneath the ribbed fascia.
  const {post,k}=s
  for(let i=0;i<ends.length-1;i++){
    const left=ends[i]+.604,right=ends[i+1]-.604
    const x=(left+right)*.5,w=right-left
    post(x,lintel-.369,w-.067,.492,2.006,2.089,0xffcc53,0xfff2ac,0,true)
    post(x,lintel-2.061,w-.091,.097,1.806,1.881,0xffe78f,0xffe6a4,0,true)
    for(let j=0;j<5;j++){
      const u=left+(j+.51)*w/5
      post(u,lintel-2.308,.495,.036,1.476,1.765,j%2?0xffdd78:0xfbeedc)
      s.diffuser(u,lintel-.726,2.003,1.11,.661,2.7,1.873,1.924)
    }
  }
  k.flush('Luna Marina · lighting under service headers',false,new T.MeshLambertMaterial({
    vertexColors:true,side:T.DoubleSide,emissive:0xffbe43,emissiveIntensity:.848
  }))
}
function servicePoint(s,[n,name,en,u,x],index){
  const w=n===6||n===32?1.935:Math.min(3.29,Math.max(2.095,name.length*.688))
  const e=edge(s,[u-w/2,lintel+.148],[u+w/2,lintel+.148])
  e.sign(.045,w-.046,2.211,2.697,name,en,{fg:'#463c32'},.045)
  const on=n===35||n===39||n===38||n===41
  const a=x+(index%2?-.644:.649),z=lintel+.183
  s.post(a,z-.167,.031,.062,1.694,2.135,black)
  s.post(a,z,.935,.064,1.592,2.084,0x161617)
  if(on){
    const menu=edge(s,[a-.438,z+.042],[a+.438,z+.042])
    menu.panel(0,.876,1.621,2.052,0xeceade,.011)
    menu.sign(.013,.86,1.943,2.04,name,'',{fg:'#7b352b'},.028)
    for(let j=0;j<3;j++){
      const y=1.679+j*.095
      menu.panel(.163,.538-.115*(j%2),y,y+.022,0x66605a,.02)
      menu.panel(.687,.792,y,y+.024,0xbc5333,.02)
    }
  }
  terminal(s,x+.669,lintel-.007,1.023,.751)
  // The pier by the rice noodles leaves room on the opposite side.
  pass(s,n,x,lintel+.126,1.022,n===6?{side:-1,
    view:{spread:1.397,rise:.602,zoom:4,back:1.62}}:undefined)
  if(index%2===0||n===6)attendant(s,x+.08,lintel-1.218,index%6,0,.011)
  // The pink placards are to one side of the belt. Leave 1.35 m between
  // the queue posts, including space for turning back with the bag.
  const signX=x-.827
  for(const side of signs){
    const u=x+side*.827
    queue(s,[[u,-6.839],[u,-5.752],[u,-4.706]],black)
  }
  s.post(signX,-4.699,.042,.052,.93,1.331,frame)
  s.post(signX,-4.697,.246,.043,1.003,1.328,black)
  const q=edge(s,[signX-.105,-4.664],[signX+.105,-4.664])
  q.sign(0,.21,1.024,1.306,name,'↘',{bg:'#edc2d2',fg:'#4b323f'},.021)
  s.k.passage('Luna · '+name,s.q(x,-3.74,.016),s.q(x,-6.613,.013))
}

function arch(s,x,z,w,y,c){
  // Frames rounded through the depth of a white-lined hatch.
  const r=.793,top=2.739
  for(const side of signs){
    const a=x+side*(w/2-r)
    const p=(j,d)=>s.q(a+side*r*Math.sin(j*pi/24),z+d,top-r+r*Math.cos(j*pi/24))
    for(let i=0;i<12;i++){
      const A=p(i,0),B=p(i+1,0)
      s.k.quad(A,B,p(i+1,-.58),p(i,-.58),cream)
      s.k.triangle(s.q(x+side*w/2,z,top),A,B,c)
    }
    s.post(x+side*(w/2+.016),z-.277,.094,.613,y,top,cream)
  }
  s.post(x,z-.289,w+.17,.586,top,3.336,c,cream,0,true)
}

function dessert(t){
  // Rotate the whole alcove, including the customer pose, toward the hall.
  const [n,title,en,x,lane]=lunaDessert
  const s=room(t,0,6.075,pi),{post}=s
  post(-.61,-2.297,11.616,.098,.007,3.262,0xb5ad92)
  for(const [u,w] of [[-3.538,4.427],[2.389,4.316]]){
    arch(s,u,-.417,w,.031,lime)
    post(u,-.411,w-.056,.542,.032,.924,0xf1eddf)
    post(u,-.353,w-.034,.692,.915,.981,milk,white)
    post(u,-.159,w-.011,.077,.095,.141,deep)
    for(const j of signs){
      const a=u+j*1.495
      for(const b of signs)for(const c of signs)post(a+b*.157,.403+c*.152,.048,.045,.014,.634,0xb08448)
      column(s,a,.407,.241,.608,.703,ivory,10,.24)
      post(a,.554,.433,.118,.674,.805,milk)
    }
    post(u-.649,-1.922,1.339,.478,.016,1.151,0xd1c8b3,metal)
    post(u-.232,-1.747,.644,.233,1.116,1.337,frame)
    terminal(s,u-.867,-.152,.981,.776)
  }
  post(-.558,-.705,1.766,.58,.02,3.209,lime)
  for(const [a,w] of [[-6.373,1.262],[5.15,1.218]])post(a,-.823,w,1.058,.017,3.207,lime)
  const e=edge(s,[-5.957,-.387],[5.443,-.387])
  e.panel(4.945,5.987,1.813,2.484,0x333436,.054)
  for(let i=0;i<6;i++){
    const u=4.993+.318*(i%3),y=1.857+.302*Math.floor(i/3)
    e.panel(u,u+.291,y,y+.276,i%2?0x637060:0x8b9995,.071)
    e.panel(u,u+.281,y,y+.119,0x535954,.078)
    e.panel(u+.043,u+.157,y+.105,y+.179,ivory,.084)
  }
  post(-.527,.026,1.831,.689,.105,.881,0xa49d8e,white)
  for(let j=-3;j<=3;j++){
    const x=j*.209-.54
    column(s,x,.126,.061,.883,1.061+.067*(j%2),[0x913428,0xb29247,0x383830][(j+3)%3],7)
    column(s,x,.126,.051,1.057+.067*(j%2),1.088+.067*(j%2),ivory,7)
  }
  const sign=edge(s,[-x-1.071,.127],[-x+1.071,.127])
  for(const j of signs)post(-x+j*.656,.132,.024,.031,2.767,3.123,metal)
  sign.bar(0,2.142,2.203,2.776,0xcdad37,.068,-.026)
  sign.sign(.049,2.09,2.247,2.751,title,en,{fg:'#fff7e3',bg:'#bfa637'},.06)
  // Coloured basins, cup dispenser, soft-serve machine and cashier.
  for(const i of [-1,1]){
    const x=i<0?-3.29:3.437
    post(x,-1.89,1.084,.661,.332,1.992,0x878976,0xbab9ae)
    post(x,-1.546,.931,.091,1.417,1.911,0x383537)
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.244
      post(u,-1.454,.068,.143,1.398,1.794,0x25252a)
      column(s,u,-1.467,.053,1.366,1.506,metal,8,.066)
      column(s,u,-1.452,.054,1.136,1.248,white,8,.086)
    }
    for(let j=0;j<4;j++){
      const h=1.458+j*.247
      post(x-1.114,-1.987,1.101,.438,h,h+.047,elm,cream,0,true)
      for(let m=0;m<4;m++)column(s,x-1.496+m*.234,-1.861,.073,h+.043,h+.196,[0xe8d0a5,0xd6b28d,0xebcb9a,0xc3d4b8][m],8,.097)
    }
    column(s,x+1.109,-.571,.072,.984,1.312,0xd4e3dc,9,.117)
    column(s,x+1.109,-.571,.118,1.298,1.332,0xb7c5b3,9,.121)
    for(let l=0;l<3;l++)column(s,x+1.317+l*.137,-.617,.06,.984,1.197,0xd56827,7,.064)
  }
  pass(s,n,-lane,-.016,.981)
  attendant(s,-lane,-1.354,4,0,.011)
  s.diffuser(0,.12,2.841,9.518,.244,4.813,2.524,1.379)
  t.k.passage('Luna · dessert counter',t.q(lane,3.988,.015),t.q(lane,4.981,.014))
}


function trays(s,x,z){
  const {post}=s
  post(x,z,1.271,.622,.019,.107,black)
  post(x,z,1.252,.606,.706,.765,pine)
  for(const i of [-1,0,1])post(x+i*.598,z,.048,.594,.096,.722,deep)
  for(const i of signs){
    const u=x+.293*i
    post(u,z,.416,.451,.113,.49,cream)
    for(let j=0;j<6;j++)post(u,z,.435,.469,.48+j*.024,.496+j*.024,milk)
  }
  post(x,z-.07,.578,.408,.765,1.353,metal)
  post(x,z+.132,.501,.043,.811,1.29,0x3e4543)
  for(let j=0;j<3;j++)post(x,z+.161,.44,.025,.88+.139*j,.936+.139*j,j?milk:metal)
}

function trayReturn(s){
  const {post}=s
  post(-16.093,-6.643,7.279,2.581,.015,.805,pine)
  post(-16.086,-6.643,7.33,2.708,.807,.883,cream)
  post(-15.76,-6.29,7.551,2.513,2.527,3.211,0x9d7044,cream,0,true)
  const f=edge(s,[-19.409,-5.009],[-12.432,-5.009])
  f.sign(.25,2.755,2.597,3.076,'餐具回收处','TRAY RETURN',{fg:'#eee6d8'},.072)
  post(-13.28,-5.881,1.885,1.032,.016,2.699,ivory)
  const e=edge(s,[-14.201,-5.318],[-12.375,-5.318])
  e.panel(.078,1.748,.962,2.409,0xc99335,.064)
  e.sign(.119,1.101,2.128,2.354,'食品安全信息公示栏','',{fg:'#7b281f'},.101)
  for(let i=0;i<12;i++){
    const u=.121+i%4*.394,y=1.011+Math.floor(i/4)*.364
    e.panel(u,u+.361,y,y+.333,i===10?0x5987a7:0xeeeada,.103)
    e.panel(u,u+.361,y+.248,y+.329,blue,.112)
    for(let j=0;j<4;j++)e.panel(u+.027,u+.316-.05*(j%2),y+.04+.046*j,y+.062+.046*j,0x8f897a,.117)
  }
  trays(s,-13.223,-4.941)
  for(let j=0;j<3;j++){
    const x=-18.495+j*1.374
    post(x,-5.758,1.093,.672,.866,.912,metal,0x77756c)
    for(let i=0;i<6;i++)column(s,x,-5.753,.187,.909+i*.029,.967+i*.029,ivory,9,.21)
  }
}
export function hallKitchen(s){
  const ends=[-12.357,-3.257,3.208,9.504,18.224,26.181,33.833]
  ends.forEach((x,i)=>{
    greenEnd(s,x,-5.199)
    if(i===0)return
    bay(s,ends[i-1]+.598,x-.598,i-1)
    printStand(s,x,-4.969,i%2===0)
    if(i%2===0)trays(room(s,x-.791,-5.903,pi/2),0,0)
  })
  for(const [i,row] of lunaLine.entries())servicePoint(s,row,i)
  s.k.flush('Luna Marina · fluted valances, stainless passes and queues')
  kitchenLighting(s,ends)
  dessert(s)
  trayReturn(s)
  s.k.flush('Luna Marina · Cantonese desserts and return desk')
}
