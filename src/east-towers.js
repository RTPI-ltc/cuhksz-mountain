// Teaching Complex beside the east bridge. The glazed corner, long paired
// windows, recessed teaching block and ribbed podium are distinct even at
// a distance. Reference views 1, 4, 8, 35, 36 and 159 of the campus tour.
import {rectCorners,signs} from './site.js'
import {volume,edge,roofPlant,parapet,milk,frame,metal,concrete} from './envelope.js'

const stone=0xe3ded5,bronze=0x83725e,varnish=0xb89f78
function pair(e,x,b,t,w=2.34,flip=1){
  const a=x-w*.5,z=x+w*.5,m=x+w*.153*flip
  e.reveal(a,z,b,t,.28,0xb2c0d0,bronze,2,.123)
  e.panel(a,z,b+(t-b)*.341,b+(t-b)*.341+.078,frame,.171)
  e.bar(m-.183,m+.182,b,t,stone,.434,.096)
  e.panel(m-.089,m+.087,b,t,varnish,.557)
  e.panel(a+.146,a+.209,b,t,metal,.197)
}
function roof(s,u,v,w,d,H){
  parapet(s,rectCorners(u,v,w,d),H,0xd2cbc0,.371,.457)
  roofPlant(s,u+.98,v+.35,Math.min(w-3,12.31),4.65,H+.129,4)
  for(let i=0;i<3;i++){
    const x=u-6.22+i*6.134
    s.post(x,v+d*.318,5.46,1.37,H+.026,H+.123,0x97908b,0x848a88)
  }
}

export function eastTower(s){
  const x=778.149,z=52.894,w=51.9,d=25.234,b=9.161,H=48.123
  const T=volume(s,x,z,w,d,b,H,'limestone','roof',0xf7f5f2,true)
  const [left,rear,right,front]=T
  // A low glazed volume behind the row of gold fins is visible through
  // the opening from the axis and projects beyond the tall stone block.
  const G=volume(s,752.661,50.66,21.652,32.723,16.82,23.992,0x57636d,'sedum',0xffffff,true)
  for(const i of [0,1,3]){
    G[i].curtain(17.876,22.986,1,1.69,{trim:0x566672,fins:.171,d:.054,light:0,band:.119})
    G[i].bar(0,G[i].w,16.63,17.89,0x8e9594,.517,.027,0xe4ddcd,true)
    G[i].bar(0,G[i].w,22.914,23.982,0x86898b,.472)
  }
  const P=volume(s,776.34,54.993,46.021,21.238,5.706,9.176,'porcelain','roof',0xf2f0ec,true)
  P[2].curtain(5.861,8.906,1,2.211,{trim:0x60605a,fins:.207})
  P[1].windows(5.961,8.913,1,{margin:1.792,bay:2.87,width:.627,height:.63})
  // Blue stair core wrapping the northeast corner, beside a blind band.
  front.curtain(14.223,H-.493,7,1.673,{left:.048,right:7.247,d:.149,fins:.098,trim:0x848794,band:.342})
  right.curtain(14.196,H-.478,7,1.678,{left:d-7.244,right:d-.034,d:.163,fins:.089,trim:0x828696,band:.332})
  for(let i=0;i<7;i++){
    const h=14.676+i*4.396,t=h+3.262
    front.reveal(9.743,10.469,h,t,.186,0xa4adb8,0x696c6d,1,.128)
    for(let j=0;j<10;j++)pair(front,15.39+j*3.254,h,t,2.312,i%4?-1:1)
    for(let j=0;j<3;j++)pair(right,3.82+j*3.978,h,t,2.513,-1)
    for(const u of [16.4,17.351,18.562,19.588,21.13,22.072])
      left.reveal(u,u+.713,h,t,.142,0xaebec6,0x958e85,1,.087)
    if(i%2===0)left.reveal(7.39,7.968,h,t,.168,0x8998a9,0x978374,1,.089)
  }
  front.bar(0,w,9.067,9.35,stone,.78,-.32,milk,true)
  for(let i=0;i<11;i++)front.reveal(16.346+3.179*i,17.218+i*3.179,10.124,12.648,.215,0x9da9bc,frame,1,.146)
  for(let i=0;i<4;i++)right.reveal(1.89+i*3.777,2.878+i*3.777,10.358,12.458,.224,0xb6b9bb,bronze,1,.101)
  for(let j=0;j<4;j++)left.reveal(3.919+j*3.279,4.769+j*3.279,10.113,12.407,.234,0xaab7c9,bronze,1,.109)
  rear.windows(9.961,45.243,8,{bay:2.992,width:.521,height:.704,trim:0x807563,div:2,margin:2.137,dep:.257})
  // Projecting soffit is higher than the roof of the red coffee counter.
  for(const u of [798.302,795.561,788.615,779.08,768.78]){
    s.post(u,42.691,.853,3.626,5.66,9.23,stone)
    s.post(u,41.004,.84,.392,5.66,9.21,0xb9b2a5)
  }
  s.post(782.493,41.566,33.403,2.99,5.58,5.828,0xb9b5af,concrete,0,true)
  s.post(782.42,41.862,33.261,3.42,5.748,9.137,stone,milk)
  const e=edge(s,[799.124,40.137],[765.826,40.137])
  e.panel(.079,33.228,5.766,9.133,'limestone',.069)
  for(let i=0;i<7;i++)e.reveal(7.3+i*3.343,8.692+i*3.343,5.834,8.971,.122,0x94a8ad,bronze,1,.135)
  roof(s,x,z,w,d,H)
  s.k.flush('Teaching D · double windows and blue corner')
}

// The tall bar in the second row has a quiet end wall and pairs of deeply
// shaded metal sashes. It is seen above the lower roofs on the axis.
export function longTower(s){
  const x=724.91,z=109.11,w=42.1,d=19.94,H=55.611
  const [a,b,c,f]=volume(s,x,z,w,d,5.26,H,'quartz','roof',0xfffcf7,true)
  for(const j of signs)s.post(x+j*18.569,z,2.093,d-1.38,-1.54,5.43,0xbbb7ae)
  for(let j=0;j<11;j++){
    const y=6.137+j*4.301
    for(let i=0;i<9;i++)pair(f,6.143+3.562*i,y,y+3.231,2.317,i%3===1?-1:1)
    f.reveal(1.746,2.215,y+.165,y+3.256,.139,0x99afbd,bronze,1,.128)
    for(const i of [7.176,10.074,12.943])pair(a,i,y+.027,y+3.326,2.25,1)
    // The long lecture wing abuts this end up to its green roof.
    if(y>21.73)for(const i of [1.784,4.689,13.84,16.754])pair(c,i,y,y+3.219,2.136,-1)
  }
  b.windows(5.679,53.372,11,{height:.684,width:.573,bay:3.082,margin:3.11,div:2,dep:.204})
  roof(s,x,z,w,d,H)
  s.k.flush('Teaching complex · tall rear block')
}
export function westTower(s){
  const z=51.376,x=713.514,w=31.236,d=16.108,H=32.193
  const [a,b,c,f]=volume(s,x,z,w,d,5.34,H,'quartz','roof',0xfaf7e9,true)
  for(const j of signs)s.post(x+j*12.441,z,2.04,d-1.31,-1.052,5.46,0xb7b1a9)
  for(const e of [b,c,f])e.windows(5.59,23.537,4,{height:.57,width:.491,bay:2.83,margin:1.371,dep:.154})
  for(const e of [a,b,c])e.windows(31.018,H-.238,1,{height:.485,width:.421,bay:2.931,margin:1.245,dep:.126})
  // The elevated north gallery has a continuous ribbon of dark glazing
  // over a bright soffit and a separate louvred strip above the windows.
  const over=volume(s,713.799,47.527,32.291,24.223,23.983,31.413,0x767979,'roof',0xffffff,true)
  for(let j=0;j<4;j++){
    const e=over[j]
    e.curtain(25.083,29.176,1,1.634,{trim:0x454850,fins:.087,d:.133,band:.101})
    e.panel(.012,e.w-.012,24.008,25.086,'zinc',.217)
    e.panel(.023,e.w-.047,29.171,31.454,'screen',.241,0xacb1b3)
    e.bar(0,e.w,31.337,31.495,0x777778,.261)
  }
  // The gallery overhangs this recessed wall. The fronts of the piers
  // stop at the lower roof, leaving the full-width shadow gap visible.
  a.curtain(5.447,18.201,3,1.57,{d:.416,trim:metal,band:.311})
  a.pane(4.141,10.028,18.283,23.927,0x8792a3,.169,4)
  for(let i=0;i<11;i++){
    const u=12.791+i*1.557
    a.reveal(u,u+.869,19.273,23.102,.168,0x80909a,0x9a7758,1,.09)
  }
  roof(s,x,z,w,d,H)
  s.k.flush('Teaching complex · top gallery')
}
