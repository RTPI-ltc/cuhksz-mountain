// East front. Points on the forecourt are in the road frame. In 183f
// the arch and the narrow end wall read as one continuous white facade.
import {pi,arc,site} from './site.js'
import {edge,shell,volume,parapet,roofPlant,metal,milk,frame} from './envelope.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {raised} from './cast-type.js'
import {entranceGlass} from './teaching-halls.js'
import {museFrame} from './streetscape.js'
import {lingFrame,lingStreet} from './ling-grid.js'
import {lingPanels} from './ling-panels.js'
const white=0xf2f2ef,ivory=0xe1e1df,blue=0x174c86,
  bronze=0xb49168,brick=0x864636,slag=0x717471
const face=24.218,across=118.498,far=74.31
const silver=0xc1c2c7
const frameTint=[0xa9b8c8,0xd6dce6,0xb6cad6,0xe9e7db,0xc4cdd8,0xe8f1eb]

function frontage(s,bay){
  const {post}=s
  const e=edge(s,[face,across],[face,far]),h=28.64
  // Upper room boxes stop three bays short of the right end. The screen
  // runs behind the parapet with a white break over the first flat bay.
  post(20.655,95.902,7.008,42.967,12.047,28.294,white,0xbbbdba,0,true)
  post(22.177,81.18,4.063,13.573,4.486,12.164,white,white,0,true)
  post(face-.046,96.404,.104,across-far,12.074,h,white,0xd9d9db,0,true)
  e.panel(.014,e.w-.012,12.068,h,'porcelain',.024)
  e.panel(30.502,e.w-.021,4.487,12.074,'porcelain',.026)
  for(const [a,b] of [[.192,30.322],[36.728,43.889]]){
    e.panel(a,b,25.021,28.61,'screen',.074,0xe1e0e0)
    for(let x=a;x<b;x+=1.359)e.panel(x,x+.039,25.008,28.606,metal,.112)
    e.bar(a,b,24.986,25.093,0xdadbdc,.181,.057)
  }
  for(let i=0;i<9;i++)for(let j=0;j<3;j++){
    const x=2.518+i*3.014,y=13.983+j*3.532,tint=frameTint[(i+j*7)%6]
    if(i===1||i===2){
      e.pane(x-.833,x+.833,y+.178,y+1.959,tint,.094,2)
      continue
    }
    bay(e,x,y,2.025,2.038,white,.564,tint)
    e.bar(x-.718,x+.704,y+2.343,y+3.062,ivory,.318,.051)
    e.panel(x-.622,x+.607,y+2.416,y+2.999,'louver',.386,0xa5a4a2)
    if(i===0||i===6)e.panel(x+.34,x+.641,y+2.422,y+2.998,blue,.403)
    for(let l=-3;l<=3;l++)e.panel(x+l*.232-.016,x+l*.232+.017,y+.164,y+.718,frame,.493)
    e.panel(x-1,x+.998,y+.681,y+.751,frame,.494)
  }
  // The two lower rows are covered by the mounted landscape panel.
  for(let j=2;j<5;j++){
    const y=6.657+j*3.58
    for(const [x,w] of [[29.346,1.555],[33.177,1.518],[37.329,1.51],[41.531,.682]]){
      e.pane(x-w/2,x+w/2,y,y+1.683,frameTint[j],.094,w<1?1:2)
      e.bar(x-w/2-.048,x+w/2+.052,y-.108,y+.033,ivory,.223,.063)
      e.panel(x-.028,x+.037,y,y+1.671,metal,.134)
      if(w<1)continue
      e.panel(x-w/2,x+w/2,y+.549,y+.592,0xbec2c6,.139)
    }
  }
  // The room at the far side projects over a recessed brick podium.
  post(18.663,79.851,10.451,12.723,-6.099,4.598,brick)
  e.panel(30.043,43.92,.108,4.831,'redBrick',.118)
  e.pane(37.827,43.951,.302,4.34,0x9eaaae,.149,7)
  e.bar(31.288,43.954,4.563,4.737,white,.513,.072)
  const north=edge(s,[24.124,74.36],[19.057,72.974])
  north.panel(0,north.w,4.414,28.588,'porcelain')
  north.pane(1.069,2.696,8.09,9.955,0x839fae,.089,2)
  // Inside the opening, the line of glazed doors runs behind the pier.
  const a=edge(s,[8.895,89.71],[24.123,88.105])
  a.bar(0,a.w,.128,4.605,brick,.185,-.169)
  a.panel(.014,a.w-.011,.16,4.519,'redBrick',.042)
  a.door(11.366,5.016,3.423,.215,4,.184,false)
  a.pane(1.122,7.586,.451,3.482,0xb9c4c7,.149,6)
  a.sign(7.815,8.553,3.418,4.103,'A','',{fg:'#f0e6d2'},.17)
  a.bar(0,a.w,4.429,4.68,white,.327,.085)
  const b=edge(s,[8.671,91.665],[24.105,87.958])
  b.panel(0,b.w,4.604,12.079,'porcelain',.143)
  for(const y of [6.415,9.813]){
    for(const x of [1.788,5.524,9.712,13.994]){
      b.pane(x-.779,x+.781,y,y+1.723,0xc2c7cd,.202,2)
      b.bar(x-.838,x+.84,y-.11,y+.023,ivory,.242,.077)
      b.panel(x-.018,x+.031,y,y+1.721,ivory,.23)
    }
  }
  const lobby=volume(s,19.884,112.044,6.402,5.548,.079,12.301,'porcelain','roof')
  const main=lobby[3]
  main.door(2.011,3.021,3.669,.132,3,.121,false)
  main.sign(4.212,5.171,1.331,2.505,'A','',{fg:'#79412c'},.127)
  for(const h of [5.214,9.202]){
    main.pane(.683,3.595,h,h+1.893,0xb9c2c8,.127,4)
    main.bar(.528,3.68,h-.157,h+.045,white,.261,.179)
  }
  const deck=edge(s,[16.902,113.037],[16.902,89.871])
  deck.bar(.214,23.173,7.652,9.765,0x30446b,.191,-.192)
  deck.sign(4.89,16.976,8.086,9.596,'Welcome to Ling College','',{serif:true,fg:'#e9e3da',bg:'#243c6b'},.056)
  deck.sign(17.018,23.026,8.086,9.596,'修己自強　利他先行','',{serif:true,fg:'#eee7dc',bg:'#243c6b'},.056)
  for(let i=0;i<18;i++)post(16.931,90.069+i*1.346,.068,.061,9.578,10.579,ivory)
  post(16.93,101.529,.108,22.945,10.553,10.631,ivory)
  s.k.flush('Ling · east front, three ranks of hoods and welcome bridge')
}

function pond(s){
  const {post,patch,k}=s
  const P=[[14.641,91.556],[30.984,87.009],[34.291,98.553],[15.184,98.437]]
  s.base(P,-5.817,.197,slag,0x252a26,true)
  s.fill(P,'reflection',.221,0x606963)
  s.path(P,.172,'basalt',.251,true)
  for(const x of [17.868,22.173,26.478,30.783])for(const z of [91.692,96.041]){
    if(x===17.868&&z<93)continue
    s.base(arc(x,z,.153,.153,0,pi*2,16),.216,.242,0x7a7c76)
    s.base(arc(x,z,.096,.096,0,pi*2,16),.238,.254,0xe1d9be)
  }
  // A single long tan pier rises directly out of the reflection.
  post(17.697,94.761,8.147,1.895,-5.302,12.067,bronze)
  const pier=volume(s,17.697,94.761,8.171,1.921,.262,12.081,0xba9673)
  for(const f of pier){
    for(let x=.078;x<f.w;x+=.772)f.panel(x,x+.016,.292,12.063,0x815e42,.019)
    for(let j=0;j<8;j++)f.panel(.02,f.w-.02,.373+j*1.531,.402+j*1.531,0x8e7159,.024)
  }
  const side=pier[3]
  side.bar(4.17,6.536,.24,3.689,0x795a46,.034,.051)
  side.panel(4.282,6.424,.245,3.55,0xa38363,.116)
  side.panel(5.296,5.331,.251,3.533,0x796047,.127)
  for(const x of [5.207,5.395])side.bar(x-.027,x+.03,1.325,1.707,silver,.08,.141)
  s.fill([[23.821,78.376],[28.771,77.136],[30.616,86.011],[23.984,87.981]],'lawn',.331,0xa6bc74)
  const panes=[]
  const rail=(a,b)=>{
    const n=Math.round(k.dist(a,b)/1.363)
    for(let j=0;j<=n;j++)post(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n,.078,.071,.232,1.371,white)
    s.kerb(a,b,.167,.142,.379,0x7b766f,0xb5b6b5)
    s.kerb(a,b,.088,1.283,1.371,ivory)
    panes.push([s.q(...a,.311),s.q(...b,.311),s.q(...b,1.294),s.q(...a,1.294)])
  }
  rail([24.263,78.151],[28.894,77.069])
  rail([28.894,77.069],[30.907,86.184])
  rail([30.907,86.184],[24.191,87.973])
  const trees=site(s.k,museFrame)
  for(const [x,z] of [[27.612,80.122],[27.916,84.22]]){
    trees.tree(x,z,1.847,.373,5)
    patch(x,z,1.09,1.13,'hedge',.523)
  }
  // Low freestanding pavilion with a blue spandrel over red brick.
  const outline=[[22.928,109.21],[22.928,126.194],[37.868,126.194],[37.868,106.322]]
  const a=shell(s,outline,-5.246,8.822,'redBrick','roof')
  const band=a[3]
  band.panel(.057,band.w-.072,4.261,8.815,'porcelain',.058)
  const roomAbove=shell(s,[[22.927,109.207],[22.927,116.764],[34.944,116.764],[34.944,106.887]],
    8.743,10.594,'porcelain','roof')
  for(const i of [2,3]){
    const face=roomAbove[i]
    face.bar(.036,face.w-.036,10.553,10.679,white,.145,-.034)
  }
  band.bar(.051,14.871,4.385,5.936,blue,.251,.132)
  for(let i=0;i<5;i++){
    const x=.589+i*2.917
    band.pane(x,x+2.416,5.94,8.663,0xbecbd4,.11,3)
    for(let j=0;j<4;j++)band.panel(x-.038+j*.807,x+.039+j*.807,5.938,8.732,white,.172)
    for(const h of [6.516,7.968])band.bar(x,x+2.426,h,h+.074,ivory,.06,.125)
  }
  a[2].door(6.438,4.312,3.376,.147,4,.132,false)
  a[2].pane(11.682,16.882,.56,3.384,0xb3bbbf,.132,5)
  a[2].panel(.061,a[2].w-.057,4.615,8.797,'porcelain',.06)
  a[2].pane(.831,13.112,5.948,7.856,0xc7d6dd,.093,15)
  a[2].bar(.05,13.115,4.577,5.787,blue,.152,.093)
  roofPlant(s,29.042,113.054,7.226,4.73,10.599,2)
  parapet(s,outline,8.807,ivory,.187,.716)
  const box=[[21.066,105.289],[33.246,104.713],[33.499,107.039],[21.097,109.037]]
  s.base(box,-4.76,.348,slag,pine)
  s.fill(box,'hedge',.382,0xaeb077)
  rail(box[0],box[1]);rail(box[1],box[2])
  entranceGlass(k,panes,'Ling · black reflecting pool, long pier and low gallery')
}

const pine=0x76954c
function avenue(s){
  const {k,post,patch}=s
  // A row of standing letters between the path and the tree supports.
  const e=edge(s,[40.298,86.704],[40.298,81.39])
  const slots=[[.163,1.195],[1.423,1.678],[1.887,3.368],[3.595,5.151]]
  const colors=[0xf2aa19,0x87bc17,0x2373bb,0xc01f82]
  e.bar(0,e.w,.074,.442,ivory,.831,-.521)
  for(let i=0;i<4;i++){
    const [a,b]=slots[i]
    raised(e,'LING'[i],a,b,.443,2.082,-.128,.312,colors[i],colors[i],900)
  }
  const trees=site(k,museFrame)
  s.fill([[31.409,76.879],[39.438,74.989],[39.991,85.625],[34.382,86.911]],'lawn',.187,0xadbe7f)
  s.path([[31.409,76.879],[39.438,74.989],[39.991,85.625],[34.382,86.911]],.194,'granite',.208,true)
  for(const [x,z,r] of [[36.976,85.221,2.42],[36.413,81.578,2.276],[35.669,77.463,2.205],
      [43.836,72.07,3.209],[45.578,76.149,3.136],[34.897,72.593,2.883]]){
    trees.tree(x,z,r*.834,.167,6,.189)
    if(z<76)continue
    const m=room(s,x,z),{q}=m
    column(m,0,0,.478,.14,.196,0x76634e,13)
    for(let l=0;l<3;l++){
      const a=l*pi*2/3+.168
      beam(k,q(.11*Math.sin(a),.11*Math.cos(a),2.48),q(1.251*Math.sin(a),1.251*Math.cos(a),.124),.073,.067,0x43866f)
    }
    column(m,0,0,.213,2.26,2.427,0x38604c)
  }
  for(const [x,z] of [[33.161,80.661],[34.387,84.358],[37.267,78.899]]){
    column(s,x,z,.043,.14,3.342,0x707572)
    for(let i=0;i<3;i++){
      const p=[x+.414*Math.cos(i*2.12),z+.414*Math.sin(i*2.12),2.897+.421*i]
      beam(k,s.q(x,z,2.667),s.q(...p),.031,.037,silver)
      column(s,...p.slice(0,2),.113,p[2]-.05,p[2]+.091,milk,8,.145)
    }
  }
  // Small freestanding garden ornament, modeled as branching leaves.
  for(const [x,z,t] of [[39.95,87.71,1],[36.591,75.972,.768]]){
    const m=room(s,x,z),{q}=m
    column(m,0,0,.612*t,.116,.249,0x9bc5b9,14)
    for(let j=0;j<5;j++){
      const a=j*pi*.4
      const p=(r,h)=>q(t*r*Math.sin(a),t*r*Math.cos(a),.236+h*t)
      const col=t===1?[0xf5edda,0xf3c6be,0xb6ded4][j%3]:0xe98334
      beam(k,p(0,0),p(.313,.789),.178,.151,col,.46,.391)
      beam(k,p(.313,.789),p(.504,1.186+.234*Math.sin(a)),.466,.395,col,.038,.043)
    }
  }
  // Two paved strips and retaining bands on the route from the shuttle stop.
  s.patch(44.365,92.742,1.441,33.914,'granite',.129,0xe4dfd0,-.263)
  for(let j=0;j<3;j++)s.patch(45.915+j*.821,106.612,.641,7.963,'lawn',.189,0xbac489,-.261)
  s.patch(39.729,110.415,3.517,7.322,'lawn',.182,0x96b76a,-.258)
  const border=[[36.559,125.178,2.88],[42.131,122.774,3.334],[45.579,116.461,3.704],
    [52.515,118.347,3.426],[50.061,126.395,3.517],[43.494,132.034,3.731],
    [35.302,138.262,3.37],[24.599,136.73,3.073],[16.354,141.076,3.922]]
  for(const [x,z,r] of border)trees.tree(x,z,r,.59,2)
  for(const [i,x] of [22.786,26.587,30.388,34.189,37.99].entries()){
    patch(x,130.09-i*.796,3.866,8.065,'paving',.143,0xdbd4c3,-.235)
    for(let j=0;j<2;j++)patch(x+(j-.5)*.938,130.09-i*.796+(j-.5)*3.926,
      3.519,3.552,'granite',.159,0xc5ac93,-.235)
  }
  // Surface joining the landing at the head of the staircase. Clip the
  // L-shaped west edge to the opening instead of filling across the lawn.
  const L=site(k,lingFrame,lingStreet)
  L.post(16.167,12.347,6.457,24.912,-6.861,.513,0xb1b1a9)
  L.patch(16.167,12.347,6.484,24.911,'paving',.558,0xdcd9d3)
  const P=[[13.794,92.595],[18.92,113.616],[26.411,111.807],
    [23.268,98.557],[15.057,98.473],[14.512,91.688],[13.581,91.894]]
  k.art.floor('paving',P.map(([x,v],i)=>s.q(x,v,i<2||i===6?.558:.136)),P,0xe4ded7,true)
  k.flush('Ling · four colours, slender trees and planted forecourt')
}

export function lingEast(k,bay){
  const s=site(k,museFrame,82.1)
  s.post(27.782,103.266,32.419,33.442,-6.272,.095,0x9c9b90)
  s.patch(27.782,103.266,32.411,33.436,'paving',.123,0xe3dccb)
  s.fill([[24.174,60.841],[47.209,61.677],[50.218,74.243],[55.318,119.274],
    [44.915,134.432],[21.548,135.303],[16.472,123.652],[6.196,85.614]],'paving',.121,0xe2ded8)
  frontage(s,bay)
  pond(s)
  avenue(s)
  lingPanels(s)
}
