// Ling College, adjoining the four-way junction. The two longer wings
// rotate relative to the shuttle road. Their lower storeys face the courtyard.
import {lingFrame,lingStreet} from './ling-grid.js'
import {lingGate} from './ling-gate.js'
import {lingWest} from './ling-west.js'
import {lingTowers} from './ling-towers.js'
import {lingCourt} from './ling-court.js'
import {lingEast} from './ling-east.js'
import {site,pi,signs} from './site.js'
import {frame,metal,milk} from './envelope.js'
import {museFrame} from './streetscape.js'
const blue=0x395273,silver=0xd0d3d8
// Folded window surrounds shared with the newer residences. The two
// return faces and the ledge are separate even at street level.
export function bay(e,x,y,w,h,trim=0xdfe1e1,reach=.461,tint=0xf3f1ef,hue=0xaeb9bf,side=false){
  const {q,k}=e.l
  const x1=x-w*.5,x2=x+w*.5,t=y+h,z=.089,d=z+reach
  e.pane(x1,x2,y,t,tint,z,3)
  e.panel(x1,x2,y+.156*h,y+.186*h,silver,z+.023)
  for(const a of [x1,x2]){
    const shade=side&&a===x1?hue:trim
    k.quad(q(a,z,y),q(a,d,y),q(a,d,t),q(a,z,t),shade)
    e.panel(a-.061,a+.062,y-.16,t+.14,shade,d+.022)
  }
  for(const a of [y,t]){
    const col=a===y?trim:0xb3b4b6
    k.quad(q(x1-.061,z,a),q(x1-.061,d,a),q(x2+.062,d,a),q(x2+.062,z,a),col)
    e.panel(x1-.062,x2+.062,a-.115,a+.109,a===t&&side?hue:trim,d+.025)
  }
  e.panel(x1+.08,x2-.06,y,y+.08,0x60676d,d-.014)
  for(const a of [.322,.659])e.panel(x+w*(a-.5)-.033,x+w*(a-.5)+.036,y,t,trim,z+.04)
}
function windows(e,b,h,n,mode='street'){
  const num=Math.max(2,Math.round(e.w/3.47))
  const dx=e.w/num,dy=(h-b)/n
  for(let i=0;i<num;i++)for(let j=0;j<n;j++){
    const x=(i+.5)*dx,y=b+dy*(j+.199)
    const tint=[0xeaf2ff,0xc7d7e8,0xd8e5f4,0xfffffa,0xced8e7][(i*7+j*2)%5]
    const outside=mode==='outer'&&(i<3||i>=num-2)
    const middle=mode==='spine'&&Math.abs(i+.5-num/2)<2
    if(middle||outside||mode==='flat'){
      e.pane(x-dx*.272,x+dx*.272,y+.19,y+dy*.571,tint,.083,3)
      e.panel(x-dx*.274,x+dx*.274,y-.085,y+.152,'louver',.111)
      continue
    }
    const ac=i%3===1||i%4===2
    const r=ac?.666:.58
    bay(e,x,y,dx*r,dy*(ac?.613:.551),0xeaeced,.41,tint)
    if(ac){
      e.panel(x-dx*.184,x+dx*.331,y+dy*.62,y+dy*.748,'louver',.33)
      e.panel(x-dx*.33,x-dx*.184,y+dy*.62,y+dy*.748,blue,.33)
    }
    if((i*5+j*9)%13===4){
      const {q,k}=e.l,x0=x+dx*(r/2-.22)
      k.quad(q(x0,.127,y+.31),q(x0+.32,.76,y+.31),q(x0+.32,.76,y+1.647),q(x0,.127,y+1.647),0x6a8295)
    }
  }
}
function volumes(k){
  const s=site(k,lingFrame,lingStreet)
  lingWest(k,bay)
  lingTowers(s,bay,windows)
  lingCourt(s)
  lingGate(s)
}

export function shuttleCourt(s,x,z,w=6.1,d=13.42,c=0x347ab2,a=0,y=.15){
  const u=site(s.k,[...s.p(x,z),s.angle+a],s.y(x,z)+y)
  u.patch(0,0,w+2.6,d+2.8,c,0)
  u.patch(0,0,w+.13,d+.13,0x339e91,.024)
  for(const j of signs){
    for(const i of [w/2,w*.411])u.patch(j*i,0,.073,d+.056,milk,.058)
    for(const i of [d/2,d*.433,1.986])u.patch(0,j*i,w+.06,.068,milk,.059)
    u.patch(0,j*(d/4+.99),.051,d/2-1.98,milk,.061)
    u.post(j*w*.507,0,.071,.071,.03,1.55,metal)
  }
  u.post(0,0,w+.16,.084,1.44,1.53,milk)
  for(let j=0;j<=26;j++)u.post((j/26-.5)*w,0,.026,.026,.81,1.45,0x45443f)
  for(let j=0;j<5;j++)u.panel([-w/2,0],[w/2,0],.806+j*.133,.833+j*.133,frame)
}
function plaza(k){
  const g=site(k,museFrame),s=site(k,museFrame,82.1)
  const apron=[[-37.89,64.784],[23.929,62.911],[27.881,72.791],[-33.77,88.271]]
  s.fill(apron,'paving',.109)
  s.patch(-11,69.3,31.17,9.31,'granite',.129)
  for(let i=0;i<9;i++)s.patch(-31.6+i*3.92,69.94,.49,10.53,'ash',.138)
  shuttleCourt(s,-22.42,71.53,5.93,12.91,0x29519b,-.886,.173)
  lingEast(k,bay)
  // An apron of parking bays across from the entrance, below Muse A.
  for(let j=0;j<=15;j++)g.patch(-9.84+j*3.1,51.84,.11,5.71,0xf2e5cd,.168)
  // The independent garden bounded by the branches of the uphill lane.
  const t=site(k,[ -431,-121,-.31])
  t.patch(0,0,24,18,'honey',.11)
  for(const i of signs){
    for(let j=-1;j<2;j++){
      const x=i*7.13,z=4.57*j
      t.planter(x,z,2.95,3.23,.26)
      t.tree(x,z,2.21,.315+.1*j,3)
    }
    t.bench(i*3.57,0,pi/2)
  }
  k.flush('Ling · badminton, arrival basin and shuttle plaza')
}

export function ling(k){
  k.art.area('Ling')
  volumes(k)
  plaza(k)
}
