// The short end of H. L. Tu faces the pedestrian spine in 22l. Its
// longer elevation appears in 23r and 24r. The brown upper wing steps
// in from the mapped plinth on the basketball side. Four continuous
// bands, then a recessed loggia above the covered walk.
import {rectCorners} from './site.js'
import {edge,volume,parapet,roofPlant,milk,concrete} from './envelope.js'

const bronze=0x715850,brown=0x745f58,dark=0x38323a,light=0xbdbec1
const L=248.64,R=276.289,F=28.377,B=110.97,M=19.416,H=39.741
const level=[14.106,M,23.781,28.498,33.159,H]

function west(e){
  const w=e.w
  e.panel(0,w,M,H,'zinc',.038,0xb89c91)
  for(let j=1;j<=4;j++){
    const y=level[j],h=level[j+1],t=j===4?h-1.396:h
    // Groups of four slots then two singles, softened shadow at
    // the head and sill of each bay. The middle section is glazed.
    for(const x of [13.211,14.807,16.413,18.013,20.916,25.64,w-15.21,w-12.275,w-9.646,w-8.048,w-6.446,w-4.841]){
      e.panel(x,x+.723,y+.686,t-.344,0x332f34,.06)
      e.pane(x+.042,x+.666,y+.775,t-.438,0x8a8198,.077)
      e.panel(x,x+.723,y+1.611,y+1.682,dark,.099)
    }
    const u=27.314,U=w-17.394,n=26,p=(U-u)/n
    e.pane(u,U,y+.071,t-.116,0x9a929b,.125,n)
    for(let i=0;i<=n;i++){
      const x=u+i*p
      e.bar(x-.071,x+.071,y+.163,t-.101,i%2?bronze:brown,.476,.104)
    }
    for(const h of [y+1.11,t-.71])
      e.panel(u,U,h,h+.131,dark,.191)
    e.bar(0,w,y-.108,y+.182,0x8e8a8a,.935,.001,concrete,true)
  }
  e.bar(.01,w-.01,H-.253,H+.027,light,.672,.024,concrete,true)
}

function gable(e){
  const w=e.w,step=w/21
  for(let j=0;j<5;j++){
    const y=level[j],h=level[j+1],t=j===4?h-.976:h-.069
    const n=j?21:13,X=n*step
    e.pane(0,X,y+.078,t,0x777482,.127,n)
    e.panel(.01,X-.092,y+.956,y+1.103,dark,.187)
    e.panel(.01,X-.092,t-.506,t-.393,dark,.189)
    if(!j){
      e.panel(X,w,y+.084,M,0x3b353b,.06)
      e.pane(X+.337,w-.399,y+1.24,M-.636,0x757583,.101,6)
      e.bar(X,w,y-.081,y+.996,light,1.041,.013,milk,true)
      e.bar(X,w,M-.204,M+.485,light,1.041,.013,milk,true)
    }
    for(let i=0;i<n;i++){
      const x=i*step+.054
      const tint=[0x746063,0x624f50,0x77615a,0x735b55][i%4]
      // Deep, rectangular ceramic fins cast shadows onto the glass.
      e.bar(x,x+.637,y,t,tint,.713,.018)
      e.panel(x+.015,x+.621,y+.119,t-.112,'louver',.754,0x876d69)
    }
    e.bar(0,w,y-.064,y+.264,0x87848b,.848,.008,0xa3a19f,true)
  }
  e.bar(0,w,H-.411,H+.032,0x77767b,1.002,.015)
  e.bar(w-.552,w,level[1],H-.124,bronze,.734)
  e.bar(w-11.332,w-.128,H-3.504,H-.247,0x494651,.279,.824)
  e.sign(w-10.482,w-1.02,H-2.956,H-.372,'涂 辉 龙 楼','H.L. Tu Building',
    {fg:'#d8d3c4',serif:true},1.116)
}

function innerCorner(s){
  const width=R-L,d=B-F
  // Recess at the west corner, between the fourth-floor rails.
  const notch=volume(s,(L+R)/2,(B+F)/2,width,d,14.106,M,bronze,'roof',0xffffff,true)
  const end=notch[0]
  end.pane(0,d,.17+level[0],M-.317,0x847d90,.222,41)
  for(let i=0;i<20;i++)end.bar(.573+4.163*i,1.251+4.163*i,level[0],M,milk,.576,.188)
  end.bar(.021,d-.021,14.032,14.968,0xb8b4a9,.813,.078,light,true)
  end.bar(27.297,d-.226,14.867,M-.22,brown,.394,.034)
  for(let j=0;j<20;j++)end.pane(27.71+j*2.55,28.657+j*2.55,15.232,M-.58,0x726878,.449)
  // Lower office bands stop before the covered end of the promenade.
  const flank=edge(s,[240.34,39.116],[240.34,110.967])
  flank.panel(.012,flank.w-.021,5.196,14.031,'zinc',.367,0xb49d92)
  for(let i=0;i<2;i++){
    const y=5.251+4.429*i
    flank.pane(.111,flank.w-.068,y+.663,y+3.673,0x9599ac,.444,42)
    flank.bar(.122,flank.w-.12,y+.061,y+.438,light,.618,.029,concrete,true)
    for(let j=0;j<21;j++)flank.bar(.064+j*3.501,.51+j*3.501,y+.444,y+4.222,bronze,.348,.327)
  }
}

export function tuTower(s){
  const w=R-L,d=B-F,x=(L+R)/2,z=(B+F)/2
  innerCorner(s)
  const E=volume(s,x,z,w,d,M,H-.477,bronze,'roof',0xffffff,true)
  gable(E[3])
  west(E[0])
  E[1].curtain(M,H-.88,4,1.701,{trim:bronze,band:.639,d:.081,fins:.336})
  E[2].curtain(28.943,H-.827,2,1.336,{trim:dark,band:.923,d:.151,fins:.3,right:d-9.544})
  for(const y of [28.962,33.327,38.002])E[2].bar(.036,d-9.31,y-.114,y+.242,light,.799,.038,concrete,true)
  parapet(s,rectCorners(x,z,w,d),H-.489,0x756967,.232,.438)
  // The ventilation housings are set back from the top band.
  for(const Z of [40.655,87.341,102.314]){
    s.post(259.8,Z,10.721,6.939,H-.5,H+1.926,0x817e7b,light)
    const screen=edge(s,[254.419,Z-3.43],[254.419,Z+3.43])
    screen.panel(.059,6.811,H-.331,H+1.758,'louver',.043,0x9c9d9f)
    roofPlant(s,260.471,Z,7.414,3.34,H+1.925,4)
  }
  for(let i=0;i<9;i++){
    const z=50.714+i*3.458
    s.post(260.72,z,11.887,.341,H-.483,H+.126,concrete)
    for(const x of [254.852,266.664])s.post(x,z,.305,3.472,H-.349,H+.191,0x96948d)
  }
  // Court face above the sign. The bridge is attached here, not to
  // the roof of the lab. The angled metal beams are separate below.
  const e=edge(s,[276.458,37.822],[276.458,28.566])
  e.panel(.071,9.211,M,H,'quartz',.046,0xe8e6df)
  s.k.flush('Tu Huilong · vertical fins and recessed west corner')
}

// The crossing whose underside fills VR 69u. Seen end-on its four
// transverse beams line up with the return at the top of the stair.
export function tuCrossing(s,g){
  const {k,post}=s
  const L=276.583,R=294.044,F=29.126,B=42.088,C=(L+R)/2
  const e=volume(s,C,(F+B)/2,R-L,B-F,17.219,18.214,0xbab8b1,'roof',0xffffff,true)
  for(const v of [F+.174,32.268,35.103,38.393,B-.181]){
    post(C,v,R-L+.055,.298,16.56,17.264,0x989896,milk,0,true)
    for(const x of [L+2.861,R-2.86])post(x,v,.311,.34,16.39,16.562,0xf0e5cf,white,0,true)
  }
  for(const x of [L+.115,R-.148]){
    post(x,(B+F)/2,.324,B-F,15.542,17.364,concrete,milk,0,true)
    post(x,35.885,.747,12.384,16.219,17.138,concrete)
  }
  for(const i of [1,3]){
    const wall=e[i]
    wall.bar(.014,wall.w-.012,18.177,19.356,0x817b77,.271,.027)
    for(let j=0;j<16;j++)wall.panel(.201+j*1.067,1.043+j*1.067,17.528,19.311,'louver',.331,0xb08d72)
  }
  // Timber floor and black return drain come from the front and rear
  // views. Do not extend the curb across the route into Research A.
  g.patch(285.328,35.001,17.156,11.217,'washedDeck',.225,0xcfdcf0)
  for(const [a,b] of [[[277.261,30.472],[293.351,30.472]],[[287.691,30.422],[287.691,36.379]],[[277.539,30.476],[277.539,35.704]]]){
    g.stripe(a,b,.219,'louver',.246,0x656971)
  }
  // Double row of columns and the unbroken dark window at right
  // angles to the large name panel (69r).
  post(276.974,30.224,.722,.721,-1.14,4.811,0xbcbcc2)
  for(const u of [250.317,258.371,267.014,275.461]){
    post(u,37.415,.683,.738,-1.203,4.731,0xbebfc1)
    post(u,37.415,.714,.756,-.813,.687,0x797a79)
  }
  const hall=edge(s,[276.098,38.267],[249.071,38.267])
  hall.pane(.023,hall.w-.023,-.223,4.539,0x77899d,.116,17)
  for(let j=0;j<=17;j++){
    const x=j*hall.w/17
    hall.bar(x-.047,x+.047,-.235,4.368,0x373d42,.149,.129)
    if(j%4===0)hall.bar(x-.126,x+.124,3.099,4.41,0x77797c,.243,.103)
  }
  for(const h of [2.848,3.567,4.184])hall.bar(.044,hall.w-.047,h,h+.104,0x484b50,.165,.132)
  // Low freestanding campus display, left of the line of silver columns.
  post(276.388,34.118,1.251,.986,.186,1.839,0x9199a1)
  post(276.391,34.118,1.334,1.151,1.837,1.947,0xc2b4a7)
  post(276.408,34.118,1.021,.961,1.946,2.355,concrete)
  for(const x of [280.03,282.522,286.281,289.411,291.187]){
    const z=25.844-.921*Math.cos(x)
    g.tree(x,z,1.679,.481,3)
  }
}
const white=0xf3f0e9
