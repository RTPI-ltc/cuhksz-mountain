// West court. On the south side of E the loggias move between the
// second and fourth pairs of bays. See VR 25f and 94u. Form them as
// open notches with a real slab, reveals, shaded back and balustrade.
import {edge,volume,frame,milk,metal,concrete} from './envelope.js'
import {signs} from './site.js'
import {pennants} from './shaw-towers.js'
import {beam} from './spatial.js'

const zinc=0xc5c9d3,cream=0xefede5,stone=0xe8e9eb,bronze=0xc3812c,blue=0x7593b4
const base=12.455
const tints=[0xdbe5fa,0xfbf6ed,0xe2e6ed,0xa6bfd4,0xf0ece6,0xc9cadd]
function box(e,x,X,y,Y,i,j){
  const m=x+(X-x)*.431,h=y+(Y-y)*.792
  const tint=tints[(i*3+j*7+Math.floor(i/5))%tints.length]
  const {q,k}=e.l
  e.panel(x,X,y,Y,'zinc',.089,0xdbdade)
  e.pane(x+.264,X-.259,y+.48,h,tint,.135,2)
  for(const u of [x+.257,m,X-.278])e.panel(u-.031,u+.032,y+.434,h+.031,frame,.181)
  e.panel(x+.265,X-.259,h-.757,h-.694,frame,.183)
  e.panel(m+.054,X-.254,h+.064,Y-.312,'louver',.132,0x727984)
  e.panel(x+.264,m-.07,y+.12,y+.573,0x465469,.155)
  // Every bay has a pale return; some returns are deeper.
  const d=.694+.192*((i+j)%2)
  for(const u of [x,X])k.quad(q(u,.099,y),q(u,d,y),q(u,d,Y),q(u,.099,Y),stone)
  for(const [v,c] of [[y,concrete],[Y,cream]])k.quad(q(x,.096,v),q(X,.096,v),q(X,d,v),q(x,d,v),c)
  e.panel(x-.072,x+.083,y,Y,stone,d+.014)
  e.panel(X-.073,X+.068,y,Y,stone,d+.014)
  e.panel(x-.016,X+.035,y-.133,y+.052,stone,d+.021)
  e.panel(x,X,Y-.108,Y+.068,cream,d+.024)
  if((5*i+3*j)%7<3){
    e.panel(X-.874,X-.134,y+.073,y+.641,'acPlant',.318)
    e.panel(X-.889,X-.122,y+.638,y+.704,metal,.342)
  }
  if((i*17+j*13)%15===2){
    const t=(i+j)%3
    e.panel(m-.333,m+.224,y+.799,h+.043,[0xe7d7bd,0x7892ae,0xd7ccba][t],.214)
  }
}

function lightBay(e,l,r,y,Y){
  const m=(l+r)/2
  e.panel(l,r,y,Y,frame,.071)
  for(let j=0;j<4;j++){
    const x=l+(r-l)*j/4
    e.pane(x+.055,x+(r-l)/4-.053,y+.252,Y-.131,j%2?0xd7e3ee:0x99adbe,.139)
    e.bar(x,x+.072,y,Y,0x5e6971,.397,.142)
  }
  e.panel(l+.043,r-.023,y+.232,y+.95,'louver',.582,0x8e969a)
  e.bar(l,r,y+.913,y+.996,frame,.456,.143)
  e.bar(l,r,y+.105,y+.279,0x636970,.512,.183)
  e.bar(m-.044,m+.044,y+.973,Y-.075,0x414750,.544,.127)
}

function skyGarden(e,l,r,y,Y){
  const {q,k,post}=e.l,d=2.937
  e.bar(l-.039,r+.041,y-.199,y+.127,0xc1c1bb,d+.854,.053,0xb08b53,true)
  e.bar(l-.039,r+.041,Y-.183,Y+.092,0xc78636,d+.862,.045,0xa78051,true)
  e.panel(l,r,Y-.197,Y+.12,cream,d+.927)
  e.panel(l,r,y+.119,Y-.163,'zinc',.052,0xc17825)
  for(const u of [l,r]){
    post(u,1.967,.178,d+.821,y,Y,bronze)
    e.panel(u-.117,u+.126,y,Y,cream,d+.842)
  }
  for(const a of [l+.461,r-1.371]){
    e.pane(a,a+.91,y+.164,y+2.813,0x716a76,.086)
    e.panel(a,a+.91,y+2.378,y+2.456,0x343943,.125)
  }
  e.panel(l+.158,r-.072,y+.149,y+1.003,'grill',d+.527,0x81625d)
  for(let i=0;i<13;i++)post(l+.187+(r-l-.374)*i/12,d+.521,.029,.053,y+.117,y+1.136,0x705545)
  for(const v of [y+.251,y+1.121])beam(k,q(l,d+.528,v),q(r,d+.528,v),.053,.067,0x8c6f50)
  for(let i=0;i<3;i++){
    post(l+1.432+i*1.414,2.981,.458,.429,y+.133,y+.417,0x7b6447)
    post(l+1.432+i*1.414,2.981,.549,.496,y+.415,y+.793,0x50653d)
  }
}

// Stage the front wall in front of a single structural core. On the
// core's own facade, only the four open sky gardens remain visible.
function outward(s,name,w,d,H){
  const tall=name==='E',plain=name==='F'
  const n=plain?7:10,step=(w-(plain?.6:3.199))/n
  const inset=2.937,high=H-.21,dy=(high-base)/9
  // A single habitable bay and its stair occupy the low north corner
  // in D. Keep the roof and the double-height loggias in one shell.
  const part=name==='D'
  const cap=part?base+dy-.132:base
  const E=volume(s,0,-inset*.5,w,d-inset,cap,H,'zinc','roof',zinc,true)
  if(part){
    volume(s,3.503,-inset*.5,w-7.006,d-inset,base,cap,'zinc',zinc,zinc,true)
    s.post(-16.989,-1.459,.195,d-inset,base,cap,cream)
  }
  const e=edge(s,[-w/2,d/2],[w/2,d/2])
  const home=plain?.3:tall?.167:3.058
  const back=E[1]
  const garden=plain?[[1,3,1,3],[4,6,5,7]]:
    tall?[[2,4,0,2],[8,10,2,4],[2,4,4,6],[8,10,6,9]]:
      [[0,2,2,4],[6,8,4,6],[0,2,6,8]]
  const holes=garden.map(([i,j,a,b])=>[home+step*i,home+step*j,base+dy*a,base+dy*b])
  for(let row=0;row<9;row++){
    const y=base+dy*row,Y=y+dy
    let at=0
    for(const [l,r] of holes.filter(h=>h[2]<=y+.1&&h[3]>y+.1)){
      if(l>at)back.bar(at,l,y,Y,0xc2c2bf,inset,.001,concrete,true)
      at=r
    }
    if(part&&!row){
      back.bar(0,4.603,y,Y,0xc2c2bf,1.346,1.591,concrete,true)
      at=4.603
    }
    if(w>at)back.bar(at,w,y,Y,0xc2c2bf,inset,.001,concrete,true)
    for(let i=0;i<n;i++){
      const l=home+i*step
      if(garden.some(([a,b,c,d])=>i>=a&&i<b&&row>=c&&row<d))continue
      if(!plain&&(tall?i===0:i===8)&&row<6&&Math.floor(row/2)%2===0){
        lightBay(e,l,l+2*step,y,Y);i++
      }else box(e,l,l+step,y,Y,i,row)
    }
  }
  for(const h of holes)skyGarden(back,...h)
  back.bar(part?4.603:0,w,base-.163,base+.001,cream,inset+.86,.04,cream,true)
  if(part)back.bar(0,4.603,base-.163,base+.001,cream,2.218,1.583,cream,true)
  e.bar(-.004,w,high-.022,H+.167,cream,.947,-.006)
  // A tall slot of small paired windows next to the fire stair.
  if(!plain){
    const u=tall?w-2.942:.187
    e.panel(u-.11,u+2.789,base,H,'zinc',.063,0xc0c1c8)
    for(let i=0;i<9;i++)for(let j=0;j<3;j++){
      const x=u+.218+j*.809,y=base+i*dy
      e.pane(x,x+.612,y+.341,y+dy-.301,0x6e788d,.086)
      e.panel(x,x+.612,y+dy*.482,y+dy*.482+.11,concrete,.118)
    }
  }
  for(const side of signs){
    const a=side===1?d/2:-d/2
    const g=edge(s,[side*w/2,a],[side*w/2,-a])
    g.panel(.012,g.w-.014,base,H+.209,'zinc',.052,zinc)
  }
  return [edge(s,[-w/2,-d/2],[-w/2,d/2]),e,edge(s,[w/2,d/2],[w/2,-d/2]),E[3]]
}

// The plain end by the road carries a single vertical row of paired
// windows, a bilingual name in small letters, and two purple banners.
function westEnd(e,H){
  const t=e.w*.441
  for(let i=0;i<9;i++){
    const y=base+2.977+i*(H-base-2.65)/9
    e.panel(t-.727,t+.732,y-.78,y+.482,0x38404a,.081)
    e.pane(t-.683,t+.678,y-.721,y+.426,0x979eae,.097,2)
    e.panel(t-.037,t+.04,y-.742,y+.478,0x252b37,.128)
    e.panel(t-.714,t+.749,y-.107,y-.044,metal,.14)
  }
  e.sign(3.796,11.196,5.936,7.159,'逸 夫 書 院 西 座','SHAW COLLEGE  WEST BLOCK',
    {fg:'#fff9ef',serif:true},.206)
  pennants(e,[2.765,9.106],.208,19.61,H-1.55)
}

export function westTower(s,name,w,d,H){
  const E=outward(s,name,w,d,H)
  for(const j of [0,2]){
    const e=E[j]
    e.panel(.019,d-.024,4.414,8.361,'zinc',.063,0xbbbfc4)
    if(name==='D'&&j===2){westEnd(e,H);continue}
    if(name==='F'&&j===2)continue
    for(let i=0;i<9;i++)for(let m=0;m<2;m++){
      const x=d*.457+.922*m,y=base+.634+(H-base-.191)*i/9
      e.reveal(x,x+.642,y,y+1.538,.069,0xc4cccf,metal,1,.09)
    }
    for(let i=0;i<5;i++)for(let m=0;m<2;m++)e.panel(1.37+.53*i,1.56+.53*i,18.6+m*3.87,21.07+m*3.87,0x3e444b,.19)
  }
  return E
}

// VR 94r resolves the same vertical bays on 2F and 3F. The air stair
// reaches the gallery at its north end, past the row of yellow fins.
export function westRhythm(e,b,p){
  const d=!!p,a=d?5.12:24.971,z=d?7.796:27.02
  for(const [l,r] of [[0,a],[z,34.18]]){
    e.bar(l,r,b-.013,b+.187,cream,.172,-.12)
    e.bar(l,r,b+.182,b+1.311,0x777278,.211,-.091)
    e.bar(l,r,b+3.167,b+4.006,0x4d4847,.215,-.127,cream,true)
    e.panel(l,r,b+3.208,b+3.691,'louver',.113,0x77695e)
    e.bar(l,r,b+3.761,b+4.025,cream,.472,-.103,cream,true)
    if(!d)e.pane(l,r,b+1.319,b+3.173,0xa6bddc,.087,Math.ceil((r-l)/1.429))
  }
  const piers=[[0,1.09],[2.533,3.446],[4.566,5.12],[7.796,8.415],[8.991,9.889],
    [11.586,12.563],[13.296,13.854],[15.177,16.14],[16.671,17.737],[18.382,18.972],
    [19.596,20.362],[22.031,22.542],[23.137,23.62],[24.411,24.971],[27.02,27.53],[29.67,30.47],[33.464,34.18]]
  for(let j=0;j<piers.length;j++){
    const [l,r]=piers[j],color=l<7.752||l>24.902?0x98979c:j%2?0xe6bd57:0xf0cc66
    e.bar(l,r,b+.067,b+3.872,color,.582,-.143,color,true)
    if(!j)continue
    const u=piers[j-1][1]
    if(u===a)continue
    if(d){
      const G=e.l.q
      p.push([G(u,.034,1.304),G(l,.034,1.304),G(l,.034,3.177),G(u,.034,3.177)])
    }
    if(l-u>1.051){
      const m=(u+l)*.5
      e.bar(m-.031,m+.031,b+1.274,b+3.231,frame,.123,.013)
    }
    e.bar(u,l,b+2.691,b+2.74,frame,.157,.007)
  }
}
