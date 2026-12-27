// Short C wing between the gate and the colonnade. The street photograph
// shows four projecting screens per storey, the reverse photograph shows
// a set-back glazed wall at grade and only three small windows on the end.
import {edge,milk,metal} from './envelope.js'
import {screenBay} from './residential.js'
import {groundcover} from './border.js'

export const gardenHeight=15.49
const stucco=0xd5c0af,cream=0xeadccf,stone=0x898681
function grille(e,x,w,y,h,depth){
  const l=e.l
  e.panel(x,x+w,y,y+h,'louver',depth,0xe8e1d8)
  for(const a of [x,x+w]){
    e.bar(a-.032,a+.032,y-.018,y+h+.012,cream,depth-.046,.092,cream,true)
  }
  for(const t of [y,y+.47*h,y+h])e.bar(x-.026,x+w+.026,t-.023,t+.022,milk,.093,depth-.052)
  for(const a of [x+.121,x+w-.121])l.post(a,depth*.5,.055,depth-.027,y-.084,y-.034,metal)
}
export function gateWing(s){
  const {post,patch}=s
  const front=edge(s,[-20.3,1.2],[-6.8,1.2])
  const back=edge(s,[-6.8,-14.5],[-20.3,-14.5])
  const side=edge(s,[-6.8,1.2],[-6.8,-14.5])
  // The return glazing is recessed behind the outside of the wall.
  post(-13.55,-6.65,13.5,15.7,3.425,gardenHeight,stucco,cream,0,true)
  post(-13.55,-2.568,13.5,7.536,-.216,3.45,stucco)
  post(-14.107,-9.898,12.386,9.215,-.213,3.451,stucco)
  post(-7.352,-13.611,1.126,1.776,-.184,3.45,stucco)
  // Each window group has a dark upper recess above the white aluminium
  // frames. Keep grout lines, sill shadows and the short screen brackets.
  const levels=[0,4.143,7.816,11.538,gardenHeight]
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const x=.326+i*3.261,y=levels[j],z=levels[j+1]
    const b=j?y+.62:.347,t=j?y+2.029:2.357
    front.reveal(x,x+2.815,b,t,.154,[0xa8b5bf,0xa2aabd,0xb7bcc2,0x939ba7][(i+j)%4],cream,4,.06)
    front.panel(x,x+2.813,t-.302,t-.246,milk,.234)
    front.reveal(x+.21,x+2.735,t+.312,z-.461,.237,0x615044,stucco,1,.025,'louver')
    grille(front,x+.555,1.086,j?y+.493:.172,j?2.724:2.907,.923)
  }
  screenBay(back,3.454,gardenHeight,3,{n:4,depth:.784,shift:.438,trim:cream,facade:0xe6d5ca})
  back.curtain(.291,3.438,1,1.062,{left:.594,right:13.056,trim:cream,d:.103,band:.053,
    openings:[back.doorCut(2.584,2.062,2.633,.302)]})
  back.panel(.535,13.116,2.765,2.829,milk,.207)
  for(const x of [.576,4.667,8.806,13.13])back.bar(x-.104,x+.116,.02,3.514,milk,.487)
  back.door(2.584,2.062,2.633,.302,2,.272,false)
  back.panel(.172,.442,1.397,1.914,0x604d43,.224)
  back.bar(0,13.5,3.393,3.62,cream,.964,-.062,cream,true)
  for(let j=0;j<2;j++)post(-13.419,-14.801-.29*j,13.009,.616,.031,.317-.112*j,stone,0xaaa59f)
  const glass=edge(s,[-7.886,-6.346],[-7.886,-12.72])
  glass.curtain(.22,3.388,1,1.214,{trim:cream,d:.047,band:.107,light:0,
    openings:[glass.doorCut(1.438,1.825,2.584,.226)]})
  glass.panel(.002,6.323,2.677,2.769,cream,.153)
  glass.door(1.438,1.825,2.584,.226,2,.153,false)
  post(-7.298,-9.533,1.524,6.42,-.042,.217,stone)
  patch(-7.285,-9.533,1.49,6.403,'granite',.229)
  for(const h of [4.893,8.628,12.438]){
    side.reveal(6.169,7.418,h,h+1.654,.143,0x9da5b6,milk,2,.032)
    side.panel(6.163,7.422,h+1.301,h+1.365,cream,.178)
  }
  const west=edge(s,[-20.291,1.151],[-20.291,-14.291])
  for(const y of [16.107,19.973,23.765]){
    west.bar(.011,15.38,y,y+.196,0xd6c8b4,.407)
  }
  // A line of exposed beams above the roof terrace.
  for(let j=0;j<4;j++){
    const v=.193-j*3.273
    post(-16.381,v,7.971,.211,16.07,16.402,0xd8cebc,cream,0,true)
    post(-12.461,v,.181,.212,15.448,16.09,cream)
  }
  s.k.flush('Diligentia C · four street bays and the recessed corner door')
}

export function courtPlanters(s){
  const {post,patch}=s
  // Below A, a planted strip turns the corner at the edge of the arch.
  post(20.452,-16.981,9.237,.837,.023,.318,0xa49a92)
  post(20.452,-16.981,9.129,.794,.293,.791,0x39522b)
  patch(20.452,-16.981,9.094,.792,'hedge',.802,0xc9d3b3)
  groundcover(s,20.455,-16.971,8.891,.513,.267,47,.702)
  s.k.flush('Diligentia · planting bed by the arcade')
}
