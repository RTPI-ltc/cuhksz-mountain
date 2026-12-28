// P block. From the basketball court the west face has four repeated
// narrow/wide pairs. The room beside the court is one level *above*
// the shops on the Muse forecourt (265r, 266b, 267l, 181l, 182f).
import {site,rectCorners} from './site.js'
import {edge,volume,parapet,frame,milk,roofPlant} from './envelope.js'
import {museFrame} from './muse-grid.js'
import {pGym} from './service-gym.js'
import {courtDatum} from './muse-steps.js'
const post=0xd4d3cb,jade=0xd6dbac,coal=0x3f4142
const roofH=11.327
export const serviceTop=roofH+courtDatum-82.1
function shade(e,u,w){
  const a=u-w*.5,b=u+w*.5
  e.panel(a-.052,b+.052,5.387,11.054,0x322f33,.066)
  e.panel(a,b,5.43,10.946,'louver',.079,0x8a7e81)
  e.pane(a+.042,b-.042,6.593,10.128,0xabc6de,.092,w>1.28?2:1,1)
  e.bar(a,b,9.061,9.19,coal,.083,.094)
  e.bar(a,b,6.536,6.63,coal,.131,.071)
  e.bar(a-.078,a+.011,5.393,11.094,0x767073,.269,.037)
  e.bar(b-.01,b+.086,5.393,11.094,0x575354,.271,.037)
  e.bar(a-.083,b+.087,10.994,11.098,0x6b6664,.272,.037)
  if(w>1.28)e.bar(u-.028,u+.028,6.615,9.129,coal,.065,.098)
}

// The ochre-yellow return projects beyond the white wing (267l).
// The high parapet encloses part of the roof, visible from above in
// 182l. The depth of the shadowed slot is estimated from that view.
function yellowReturn(s){
  const A=-51.657,B=-41.866,V=-69.438,H=13.872
  const face=edge(s,[A,V],[B,V]),h=9.453
  const lime=0xe1d98e,inside=0xbdb990
  const {w}=face
  for(const [a,b,lo] of [[0,5.959,.007],[5.959,9.047,h],[9.047,w,.013]]){
    face.bar(a,b,lo,H,lime,.174,-.152,0xe8e3ba)
    face.panel(a,b,lo,H-.062,'porcelain',.026,0xeee59a)
    face.bar(a,b,H-.059,H+.026,0xe8e3bc,.218,-.166)
  }
  // Thin coping on three sides, narrow raised vent and recessed pier.
  s.post(B-.099,V-3.903,.17,7.89,10.188,H,0xdfdda6,0xf2edd0)
  s.post(A+.102,V-1.715,.169,3.471,11.126,H,inside)
  s.post(A+2.579,V-3.372,5.169,.154,11.136,H,inside)
  s.post(A+5.098,V-4.318,.166,1.992,11.136,H,inside)
  s.post(A+6.839,V-5.252,3.578,.167,11.136,13.124,inside)
  s.post(A+8.632,V-4.098,.176,2.49,11.126,H-.742,inside)
  s.post(A+7.743,V-3.812,1.912,1.041,11.13,11.844,0x7c8073,0xa6a798)
  face.bar(5.941,9.068,.114,h+.018,0x463f36,.202,-1.919)
  face.bar(5.893,6.018,.148,h,0x767360,1.806,-1.814)
  face.bar(8.946,9.071,.087,h,0x949165,1.839,-1.841)
  face.bar(6.019,8.958,h-.134,h,0x777461,1.804,-1.812,inside,true)
  face.bar(6.073,7.124,.151,5.4,0xb09354,.124,-1.547)
  face.bar(6.132,7.071,3.639,5.216,0xd7b549,.143,-1.429)
  face.bar(8.526,8.744,.123,7.629,0xd59357,.092,-.367)
  face.bar(.038,.524,5.811,8.47,0x3a4251,.096,.04)
  face.panel(.075,.478,5.889,8.385,'louver',.142)
  s.rail([A-3.429,V+.171],[A+.173,V+.171],11.716,.882,0x5f665b,.877)
  // Set the small landing against the eastern retaining wall.
  s.post(A+3.487,-69.329,11.874,3.221,-4.897,.104,0xadab9c,0xc0b9a7)
}

export function westernBlock(k){
  const s=site(k,museFrame,courtDatum)
  const plinth=volume(s,-63.18,-85.121,30.932,30.12,4.689,5.238,'basalt','roof',0xffffff,true)
  // Open the west side and the south return. This storey sits on
  // the service podium, its underside is the roof of the shops.
  s.post(-63.18,-85.121,30.932,30.12,-.292,.181,0x86867c)
  s.post(-54.617,-85.121,13.802,30.12,.182,4.698,0x9d9c8a)
  s.post(-69.764,-98.087,17.612,4.189,.177,4.695,0x777878)
  const w=plinth[0]
  w.panel(.053,4.926,.207,5.19,0x797777,.068)
  for(const [a,b] of [[4.914,5.037],[6.421,15.51]])w.panel(a,b,.214,3.202,jade,.128)
  w.panel(4.891,15.513,3.179,5.173,0x5b615e,.156)
  w.panel(4.936,6.523,2.602,3.192,0x5a5551,.179)
  w.panel(7.642,12.61,.732,2.343,frame,.224)
  for(let i=0;i<4;i++){
    const x=7.84+i*1.137
    w.panel(x,x+.968,.91,2.166,milk,.258)
    w.panel(x+.059,x+.82,1.979,2.081,i===1?0x695f99:0x918887,.279)
    for(let j=0;j<5;j++)w.panel(x+.147,x+.78,1.152+.141*j,1.186+.141*j,0xbcb7b1,.271)
  }
  w.panel(15.511,28.077,4.183,4.791,0x42423c,.062)
  w.panel(15.511,28.077,.082,.293,0x4d524b,.062)
  w.panel(28.078,30.119,.129,5.142,'basalt',.092)
  w.bar(28.958,29.203,3.479,3.722,0xededdf,.179)
  for(const [i,x] of [4.186,14.846,21.46,26.831].entries()){
    w.bar(x,x+.274,-.245,5.241,post,.409,1.079)
    w.bar(x-.015,x+.289,4.732,5.214,0xa4a697,2.68,-.138)
    if(i>0)w.bar(x-.184,x+.451,5.002,5.232,0xb7b6a8,2.456,-.036)
  }
  const south=plinth[1]
  south.panel(17.,30.89,.189,5.14,jade,.076)
  south.panel(.1,17.02,4.241,5.14,0x65675c,.076)
  for(const [a,b] of [[17.477,24.432],[26.116,30.709]]){
    south.curtain(.28,4.946,1,1.316,{left:a,right:b,trim:0x686962,fins:.09,light:0,band:.167})
  }
  for(let i=0;i<5;i++)south.bar(.107+7.126*i+(i===2?.21:0),.482+i*7.126+(i===2?.21:0),.032,5.232,post,.314,.114)
  plinth[3].panel(0,30.9,.04,5.23,0xb2b4a6,.083)
  plinth[3].curtain(.39,4.728,1,1.596,{left:.718,right:29.877,trim:frame,light:0,band:.153})
  const center=[-64.767,-85.233,32.526,31.722],H=roofH
  const block=volume(s,...center,5.196,H,'porcelain','granite',0xfffefa,true)
  for(const i of [0,1,3]){
    const e=block[i]
    const windows=i===1?[[1.168,1.079],[3.316,1.068],[5.844,1.652],[9.939,1.075],[12.466,1.571],
      [16.823,1.084],[19.43,1.516],[23.234,1.937],[28.894,1.079]]:
      [[4.336,1.078],[7.056,1.523],[11.214,1.074],[13.936,1.56],[18.614,1.074],
      [21.287,1.576],[26.064,1.06],[28.724,1.56]]
    for(const pair of windows)shade(e,...pair)
    e.bar(0,e.w,H-.156,H+.04,milk,.301,.033)
    e.bar(.013,e.w-.015,5.206,5.293,0xc7c7bc,.203,.072)
  }
  parapet(s,rectCorners(...center),H,0xa9a5a2,.197,.29)
  s.rail([-80.718,-100.863],[-80.718,-69.614],H+.184,.791,0x686568,.959)
  roofPlant(s,-69.14,-72.86,16.13,3.345,H+.022,7)
  roofPlant(s,-77.14,-98.77,3.66,2.49,H+.066,2)
  yellowReturn(s)
  k.flush('P · court entrance and paired bronze louvres')
  pGym(s)
}
