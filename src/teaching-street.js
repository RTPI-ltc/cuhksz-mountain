// The full-length south photograph and the two sides of VR 13 show four
// different teaching blocks. Dimensions are fitted to the Phase I plans.
// Keep the axial-road return separate from the facade facing Longxiang.
import {rectCorners,pi} from './site.js'
import {edge,frame,metal,concrete,milk,shades} from './envelope.js'
import {pierced} from './slab.js'
import {beam} from './spatial.js'
import {ironStair} from './teaching-walk.js'

const stone=0xdcd2c1,warm=0xc9beaa,brass=0xb6643e,iron=0x423b38

function guard(e,a,b,height,curb=true){
  const s=e.l,n=Math.ceil(s.k.dist(a,b)/.148)
  if(curb)s.kerb(a,b,.096,height-.024,height+.137,0x8b8782)
  s.kerb(a,b,.075,height+1.06,height+1.13,iron)
  for(let i=0;i<=n;i++){
    const t=i/n,w=i%9?.023:.046
    s.post(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,w,w,height+.061,height+1.084,iron)
  }
}

// The annual scrolls change. The project uses the school's motto and
// mission in their place, with the purple and yellow pairs in street order.
function scrolls(e,a,dark){
  const color=dark?0x693976:0xf5df4a
  const text=dark?['博文約禮','香港中文大學（深圳）']:['融會中國與西方','結合傳統與現代']
  for(let j=0;j<2;j++){
    const x=a+4.061*j
    e.bar(x,x+3.026,4.741,25.985,color,.092,.131)
    for(const y of [4.738,25.966])e.bar(x-.062,x+3.084,y,y+.043,metal,.122,.13)
    e.sign(x+.365,x+2.659,5.281,25.287,text[j],'',
      {fg:dark?'#fee7b4':'#674533',vertical:true,serif:true},.256)
  }
}

export function gateReturn(e,west,h){
  const {l:s,w}=e,L=west?7.423:0,R=west?w:11.894
  e.bar(.03,w-.03,-1.74,5.193,0xa4a4a1,.38,-.34)
  e.panel(0,w,-1.65,5.26,'terrazza',.075,0xd2d1cf)
  e.panel(0,w,5.258,h,'porcelain',.056,0xf2f0eb)
  for(const y of [1.03,3.47,5.246])e.panel(.07,w-.07,y,y+.04,0x868583,.092)
  e.panel(L,R,-.192,h,'quartz',.093,0xf9eddb)
  const part=edge(s,[L,.094],[R,.094])
  part.windows(.08,25.615,5,{bay:2.136,width:.376,height:.681,sill:.149,margin:.543,dep:.18,trim:0x6c6258})
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
    const x=L+.543+(i+.5)*(R-L-1.086)/5
    e.panel(x-.319,x+.319,3.272+j*5.107,3.333+j*5.107,iron,.189)
  }
  e.bar(.03,w-.03,h-.078,h+.11,concrete,.215)
}

const opening=31.334,boxEnd=40.519,balconyY=10.492
// A is pierced from both sides, at different levels. A solid prism
// through the top three floors would fill the recess behind the parasols.
export function teachingSouthA(s,x,z,w,d,raise,h,table){
  const u=x-w/2,v=z+d/2,X=u+opening,R=u+boxEnd
  const P=rectCorners(x,z,w,d),E=P.map((a,i)=>edge(s,a,P[(i+1)%4]))
  const e=E[1]
  pierced(s,x,z,w,d,raise,9.66,warm,concrete,[
    [629.92,645.95,97.81,106.65],[u+13.71,X,108.358,v+.36]])
  pierced(s,x,z,w,d,9.66,24.81,stone,concrete,[[X,R,v-7.471,v+.1]])
  s.post(x,z,w,d,24.81,h,stone,concrete,0,true)
  s.patch(x,z,w,d,'roof',h+.014)
  for(const i of [2,3])E[i].panel(0,E[i].w,raise,h,'quartz',.019,0xfaf5ec)
  edge(s,[645.84,97.87],[613.705,97.87]).windows(9.87,h-.276,3,
    {bay:1.83,width:.469,height:.621,margin:.723,dep:.19})
  E[3].bar(0,w,9.369,9.744,warm,.408,-.061)
  e.panel(0,opening,9.66,25.037,'quartz',.036)
  e.panel(0,13.71,raise,9.665,'quartz',.036)
  e.panel(boxEnd,w,raise,h,'porcelain',.063,0xf5f4ee)
  e.panel(opening,boxEnd,24.815,h,'porcelain',.067)
  e.bar(opening,boxEnd,raise,balconyY,stone,7.563,-7.409,stone,true)
  e.panel(opening,boxEnd,raise,balconyY,'porcelain',.175,0xe9e8e3)
  // Colonnade below the three upper rows. The wall at the back, not
  // the rail at the street edge, is glazed.
  e.bar(13.66,opening,raise,5.638,stone,10.038,-9.868,milk,true)
  e.bar(21.704,22.35,5.632,9.734,stone,.831,-.72)
  e.curtain(5.641,9.663,1,1.462,{left:13.753,right:opening,d:-9.57,trim:frame,light:0})
  for(const [a,b] of [[13.751,21.706],[22.347,opening]])guard(e,[a,-.167],[b,-.167],5.642)
  for(let j=0;j<8;j++)e.bar(13.92+j*2.183,14.032+j*2.183,9.423,9.67,concrete,9.522,-9.491,milk,true)

  // Sixteen vertical bays, with seven continuing below the cross-beam.
  // The thin horizontal joints belong on the stone, never over the glass.
  const dx=opening/16
  for(let j=0;j<16;j++){
    const a=j*dx,l=a+.521,r=a+dx-.443
    const bottom=j<7?raise:9.659
    e.bar(a-.033,l,bottom,24.878,stone,.412,.032,concrete,true)
    e.bar(r,a+dx-.029,bottom,24.878,stone,.413,.031,concrete,true)
    e.panel(a-.031,l,bottom,24.877,'porcelain',.46,0xf8f5ef)
    e.panel(r,a+dx-.031,bottom,24.877,'porcelain',.46,0xf8f5ef)
    for(let row=j<7?0:1;row<4;row++){
      const y=row?9.66+5.021*(row-1):raise
      const Y=9.66+5.021*row
      e.panel(l-.06,r+.06,y,Y,0x433f40,.073)
      e.pane(l+.041,r-.041,y+.371,Y-.446,shades[(j+row*3)%9],.108)
      for(const dy of [.952,3.551])e.panel(l,r,y+dy,y+dy+.081,frame,.145)
    }
  }
  for(const y of [5.379,9.762,14.819,19.894,24.864]){
    e.bar(-.064,opening,y-.213,y+.185,0xded7c9,.57,.027,milk,true)
  }
  e.bar(-.033,opening,24.984,h,stone,.426,.012)
  e.bar(-.015,.143,raise,h,0xd1cbc2,.578,-.013)
  // Open loggia with three shade umbrellas in the upper cut-out.
  const a=e.l
  a.patch((opening+boxEnd)/2,-3.664,9.127,7.316,'oakDeck',balconyY+.016,0xe8caae)
  e.curtain(balconyY+.017,24.803,3,1.463,{left:opening,right:boxEnd,d:-7.425,fins:.116,trim:frame,light:0,band:.328})
  for(const x of [opening,boxEnd]){
    const X=x+(x===opening?.035:-.035)
    a.panel([X,-7.443],[X,-.05],balconyY,24.808,'quartz',x===opening?0xe4d9c4:0xc99171)
  }
  guard(e,[opening,.026],[boxEnd,.026],balconyY+.021)
  for(const [x,z] of [[33.727,-2.167],[38.264,-2.691],[35.71,-5.377]]){
    table(a,x,z,pi*.139,balconyY+.019)
  }
  for(const x of [31.902,39.924]){
    a.post(x,-.596,.94,.698,balconyY+.01,balconyY+.49,0x887764)
    a.post(x,-.596,.867,.613,balconyY+.49,balconyY+.823,0x576e35)
    a.patch(x,-.596,.869,.618,'hedge',balconyY+.828)
  }
  scrolls(e,43.341,false)
  return E
}

// A folded blade exposes its dark return at the gate and its bright
// leading edge at a distance. The air gap is open on both sides.
function screen(e,a,b,y,Y,z,step=.371){
  const n=Math.round((b-a)/step),s=e.l
  for(let j=0;j<n;j++){
    const x=a+(j+.5)*(b-a)/n
    s.panel([x-.037,z-.484],[x+.017,z-.017],y,Y,j%5?0xa55332:0x874124)
    s.panel([x+.017,z-.016],[x+.128,z-.016],y,Y,j%6?0xd88556:0xc46c40)
    s.panel([x+.128,z-.016],[x+.073,z-.486],y,Y,brass)
  }
  const levels=Math.ceil((Y-y)/2.569)
  for(let i=0;i<=levels;i++){
    const r=y+.092+(Y-y-.188)*i/levels
    e.bar(a,b,r,r+.062,0x724938,.117,z-.426)
  }
}

// B has short return flights and a projecting half-landing. The thin
// guard bars only reach across the opening on the outer edge.
function shortFlight(s,a,b,z,y,h){
  const n=14,w=1.921,{q,k}=s
  for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+.5)/n,H=y+(i+1)*h/n
    s.post(x,z,Math.abs(b-a)/n+.005,w,H-h/n-.103,H,0x999692,concrete)
    s.post(x-(b-a)*.411/n,z,.029,w-.021,H-.01,H+.014,iron)
  }
  beam(k,q(a,z,y-.142),q(b,z,y+h-.142),w,.272,0x99948e)
  for(const v of [z-w/2,z+w/2]){
    beam(k,q(a,v,y-.027),q(b,v,y+h-.027),.127,.468,warm)
    beam(k,q(a,v,y+1.142),q(b,v,y+h+1.142),.074,.059,iron)
    for(let j=0;j<=31;j++){
      const t=j/31,X=a+(b-a)*t,H=y+t*h
      s.post(X,v,.024,.034,H+.132,H+1.141,iron)
    }
  }
  const d=Math.sign(b-a)
  return [q(a+d*.023,z,y+h/n),q(b-d*.023,z,y+h)]
}

const landing=5.328,storey=5.039
function stairB(e){
  const {l:s}=e,left=12.651,right=17.148,z=4.924
  e.panel(.011,22.16,5.08,25.412,'porcelain',.063,0xf8f6ee)
  e.curtain(landing,25.055,4,1.364,{left:11.176,right:21.954,trim:metal,d:.114,band:.541,light:0})
  e.bar(0,22.26,24.61,25.239,stone,z+.641,-.041,concrete,true)
  e.bar(0,22.26,24.47,25.484,milk,.217,z+.378,milk,true)
  for(let floor=0;floor<4;floor++){
    const y=landing+storey*floor
    e.bar(right-.013,22.113,y-.4,y,stone,z,.037,concrete,true)
    guard(e,[right,z],[22.127,z],y)
    guard(e,[22.063,.16],[22.063,z],y)
    if(!floor){
      e.bar(7.271,right,y-.472,y,stone,z,.036,concrete,true)
      guard(e,[7.307,z],[right,z],y)
      guard(e,[7.307,.172],[7.307,z],y)
    }else guard(e,[right,.177],[right,.731],y)
    if(floor>0&&floor<3)s.k.passage('B · turn back from the gallery',s.q(18.53,1.573,y),s.q(18.53,3.732,y))
    if(floor===3)break
    const v=y+storey/2
    e.bar(10.037,left+.012,v-.47,v,stone,z,.03,concrete,true)
    e.bar(10.043,left,v-.533,v+.101,0xd9d4cd,.158,z-.119)
    guard(e,[10.081,z],[left,z],v)
    guard(e,[10.081,.142],[10.081,z],v)
    guard(e,[10.081,.218],[left,.218],v)
    for(const d of [1.43,4.104])e.bar(10.049,left,v-.589,v-.431,iron,.093,d)
    const f=shortFlight(s,right,left,3.732,y,storey/2)
    const g=shortFlight(s,left,right,1.573,v,storey/2)
    s.k.passage('South Gate · B return stair',s.q(18.53,3.732,y),...f,
      s.q(11.449,3.732,v),s.q(11.449,1.573,v),...g,s.q(18.53,1.573,y+storey))
  }
  // Solid balcony lip at the top, open railings on the two lower ones.
  e.bar(10.036,right,20.034,20.445,stone,z-2.719,2.756,concrete,true)
  guard(e,[10.144,2.804],[right,2.804],20.446)
  e.bar(10.026,right,20.069,21.644,milk,.202,z-.146,milk,true)
  e.bar(10.039,10.246,20.134,21.648,stone,z-2.718,2.759,milk,true)
  screen(e,17.265,22.22,4.924,24.789,z+.721,.433)
}

// D and C have a much wider suspended gallery with long straight
// flights, facing in opposite directions. The back lane remains clear.
function stairCD(e,i){
  const {l:s}=e,z=4.915,run=10.918,L=i?4.417:5.452,R=L+run
  const w=i?24.117:25.86,h=landing+storey
  e.curtain(h-.029,24.793,3,1.562,{left:.124,right:w-.144,trim:frame,d:.127,band:.436,light:0})
  e.curtain(landing,h,1,1.377,{left:i?6.004:10.864,right:w-.098,trim:metal,d:.093,band:.429,light:0})
  e.bar(.026,w,24.254,24.772,stone,z+.463,-.061,milk,true)
  e.bar(-.022,w+.032,24.447,24.851,metal,.146,z+.325,milk,true)
  for(let j=0;j<3;j++){
    const y=h+storey*j
    e.bar(.074,w,y-.444,y,stone,2.28,.024,concrete,true)
    e.bar(.069,L+.012,y-.418,y,stone,z-2.247,2.269,concrete,true)
    e.bar(R-.012,w,y-.418,y,stone,z-2.247,2.269,concrete,true)
    for(const [a,b] of [[.074,L],[R,w]]){
      e.bar(a,b,y-.452,y+.112,0xd6ae89,.193,z-.132)
      guard(e,[a,z-.033],[b,z-.033],y)
    }
    for(const x of [.131,w-.085])guard(e,[x,.339],[x,z-.013],y)
    if(!j){
      e.bar(L,R,y-.431,y,stone,z-2.247,2.269,concrete,true)
      guard(e,[L,z-.033],[R,z-.033],y)
    }else guard(e,[L,2.241],[R,2.241],y)
    if(j!==1){
      const x=(j===0)===(i===0)?L:R
      guard(e,[x,2.245],[x,z-.033],y)
    }
    for(const v of [1.236,6.01,11.66,16.939,22.775])s.post(v,.446,.356,.383,y,Math.min(24.39,y+storey),stone)
    if(j===1){
      const a=i?R+1.29:L-1.29,b=i?L-1.29:R+1.29
      s.k.passage('South · stair return',s.q(a,3.595,y),s.q(a,1.277,y),s.q(b,1.277,y),s.q(b,3.595,y))
    }
    if(j<2){
      const reverse=i===0
      ironStair(s,reverse?R:L,3.595,y,storey,run,2.174,reverse?pi:0)
    }
  }
  e.bar(.063,L,h-.481,h+.743,0xd6a680,.14,z-.012)
  if(i){
    screen(e,.011,w,15.29,24.35,z+.609)
    screen(e,.011,16.383,h-.25,15.29,z+.609)
    screen(e,7.42,16.383,4.877,h-.25,z+.609)
    e.bar(16.411,w,13.485,15.291,stone,z+.034,.035,milk,true)
    e.l.panel([.029,.127],[.029,z+.483],12.06,24.41,'quartz',0xe69a62)
  }else{
    e.bar(.06,15.617,19.328,24.237,0xe29863,.212,z-.133,brass,true)
    e.bar(.06,18.847,h-.452,h+.927,0xe1b188,.134,z-.061)
    screen(e,.116,w,h+.869,24.31,z+.554)
    screen(e,18.865,w,4.882,h+.869,z+.554)
    e.l.panel([.062,.039],[.062,z+.41],19.308,24.357,'quartz',0xe49c71)
  }
  // Zinc caps around the return of the upper gallery.
  for(const x of [.051,w-.24])e.bar(x,x+.163,24.326,24.851,metal,z+.412,.02)
}

export function streetStairs(e,i){
  const start=[26.251,24.716,22.302][i]
  e.panel(start,e.w-.023,5.075,26.16,'porcelain',.043,0xf4f3ef)
  if(i===2)stairB(e)
  else stairCD(e,i)
  scrolls(e,[28.741,27.976,26.494][i],i!==1)
  const x=23.741
  e.bar(x-4.619,x+4.626,4.377,5.469,stone,.287,-.072,concrete,true)
  e.sign(x-4.408,x+4.414,4.442,5.328,['张灵斌楼','教学楼 C','教学楼 B'][i],'',
    {fg:'#544333',serif:true},.265)
}
