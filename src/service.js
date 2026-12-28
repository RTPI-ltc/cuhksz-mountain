import {kindergarten} from './early-years.js'
import {westernBlock,serviceTop} from './service-west.js'
// The service centre and the smaller, low-rise facilities around it.
// The principal openings, atrium and courts are registered to the Muse grid.
import {site,signs,pi,arc,rectCorners} from './site.js'
import {shell,volume,edge,roofPlant,parapet,metal,frame,milk,concrete} from './envelope.js'
import {museFrame,asphalt,crossing} from './streetscape.js'
import {speedTable} from './upper-crossings.js'
import {parcelCorner} from './parcel-corner.js'
import {parcelCourt} from './parcel-court.js'
import {shopRow} from './service-square.js'
import {pennant} from './avenue.js'
import {pebble} from './residences.js'
const lead=0x444446,sand=0xc4c2a4,lemon=0xdbd584,forest=0x406248
function serviceCentre(k){
  const s=site(k,museFrame,82.10),g=site(k,museFrame)
  g.patch(-59.37,-83.411,56.07,42.616,'granite',.164)
  g.patch(-36.73,-87.4,17.43,34.1,'honey',.132)
  const H=serviceTop
  westernBlock(k)
  for(const [x,z,w,d,y] of [[-65.83,-87.434,12.63,6.31,H+.397],[-42.03,-82.05,13.03,15.21,H-.214]]){
    s.post(x,z,w+.26,d+.24,y-1.32,y,metal,0x3f5d63)
    for(let i=0;i<=9;i++)s.post(x+w*(i/9-.5),z,.082,d,y-.17,y+.136,0x9da8a8)
    for(let i=0;i<=6;i++)s.post(x,z+d*(i/6-.5),w,.076,y-.16,y+.147,0x8c9c9e)
  }
  // The glazed, double-height entrance has a wedge of orange above it.
  const atrium=volume(s,-41.38,-86.821,14.527,30.855,4.667,H-.247,'charcoal','zinc',0xa2a5a6,true)
  // The two C-wing panorama windows see the same south-east return.
  // Pale wall panels wrap the corner and eight narrow fins stand proud of the glass.
  for(const j of [1,2,3]){
    const e=atrium[j]
    if(j===3){
      e.curtain(4.818,H-.37,3,1.64,{trim:0x575451,light:1,band:.167,fins:.29})
      for(const i of [0,e.w-1])e.bar(i,i+.91,4.74,H,milk,.322,.062)
      continue
    }
    const green=0xd2d9a3
    for(const [a,b] of j===1?[[7.95,e.w]]:[[0,3.061],[16.257,21.449]]){
      e.bar(a,b,4.687,H-.129,green,.224,-.012)
      e.panel(a+.01,b-.019,4.702,H-.144,'porcelain',.22,0xdbe5ad)
      for(let x=a+.357;x<b;x+=.502)e.bar(x-.009,x+.008,4.703,H-.193,0xbec89c,.024,.207)
    }
    const a=j===1?.162:3.066,b=j===1?7.946:16.258
    e.curtain(4.747,H-.228,5,1.442,{left:a,right:b,trim:0x404849,light:0,band:.064,fins:.491})
    if(j===2){
      e.bar(.73,1.614,6.273,H-.974,0x7b7e62,.12,.207)
      e.panel(.826,1.576,6.419,H-1.137,'louver',.339,0x5c624c)
      e.curtain(4.789,H-.277,3,1.63,{left:21.449,right:e.w,trim:0x3e4b4f,light:1,band:.147,fins:.292})
      e.bar(e.w-.273,e.w,4.748,H,concrete,.347)
    }
    e.bar(.012,e.w-.012,H-.263,H-.103,milk,.272,.033)
  }
  const wedge=[[-48.94,-102.43],[-48.94,-92.95],[-34.011,-91.32],[-34.011,-99.59]]
  shell(s,wedge,H-.36,H+.25,0xd58457,0xec8354)
  for(let i=0;i<2;i++)s.patch(-47.36+i*1.65,-94.5,1.512,3.17,'solar',H+.299)
  k.flush('P · tall reveals, orange roof and two roof lights')
  shopRow(k)
}
function parcel(k,items,roads){
  const s=site(k,museFrame,82.88),g=site(k,museFrame)
  parcelCourt(k,s,g)
  parcelCorner(k,g,items,roads)
  // Parking, stripes, and cars all use parcelParking() in the street
  // module. The OSM access road is shared with the west wing of C.
  g.patch(99,-86.65,19.61,12.71,'redPavers',.156,0xffffff,-.111)
  g.patch(77.47,-94.47,31.42,4.77,'paving',.217)
  g.patch(81.22,-75.62,42.35,7.41,'redPavers',.168,0xffffff,-.1)
  // Northbound at the junction the crosswalk is on the College Bus
  // Station side of the mail drive, and is square to the sloping road.
  crossing(g,49.321,-70.391,8.631,3.883,1.267)
  crossing(g,36.832,-109.648,8.79,3.279,1.267)
  crossing(g,44.516,-126.214,8.824,3.573,-.289)
  g.path([[44,-88.49],[39.2,-101.21],[34.14,-116.74]],8.871,'asphalt',.198)
  for(let i=0;i<6;i++){
    const x=-120+i*16
    g.tree(x,-119.78,2.87,.52)
    g.light(x-5.16,-118.97,6.98)
  }
  // The long hatched zone belongs to the garage turn across the street.
  // A separate crossing, three ochre rumble strips and a raised speed
  // table precede it in the down face of panorama 182.
  crossing(g,-8.794,-111.229,8.73,3.056,-.113,8)
  for(let j=0;j<3;j++)g.patch(-18.213+j*.626,-108.997,.267,3.618,0xe0ad53,.273)
  speedTable(g,-21.313,-111.031,8.418,pi*.5)
  k.flush('Civic services · parcel counter, lockers and parking lane')
}

function greyTiles(k){
  // Courtyard with a clear, open light well. The large ridges are visible
  // above the hillside. The screened lower elevations are approximations.
  const s=site(k,[-661.51,-70.11,.315],100.18),c=0x5e5e5b
  // Keep the small court horizontal, even where the park path passes
  // very close to the eaves. The downhill retaining face is inferred.
  const terrace=[[-15.47,-19.08],[-15.47,17.21],[-1.38,17.21],
    [-1.38,21.17],[11.5,21.17],[11.5,17.18],[14.61,17.18],
    [14.61,-11.08],[10.45,-19.08]]
  const walls=shell(s,terrace,-23.51,.011,'slate','granite',0xb9bbab)
  const meadow=site(k,[-661.51,-70.11,.315])
  for(const [j,e] of walls.entries()){
    const steps=Math.max(1,Math.round(e.w/3.57))
    e.bar(.0,e.w,-.41,.084,concrete,.24,.01)
    if(j===0||j===1)continue
    s.rail(e.a,e.b,.086,1.08,0x5a5245,1.92)
    if(j===3)continue
    e.panel(.04,e.w-.04,-3.13,-.483,'hedge',.093,0x859145)
    for(let i=0;i<steps;i++){
      const u=e.w*(i+.5)/steps
      e.bar(u-.158,u+.158,-21.2,-.44,0x716962,.293)
      const l=e.l
      // Two slight batter changes in the retaining surface. Break up
      // the wall with planted shelves and drooping clusters of ivy.
      for(let h=-4.86;h>-17;h-=4.74){
        const d=.53-.078*h
        const w=e.w/steps
        l.post(u,d*.49,w+.013,d,h-5.29,h,0x686863,0x938677)
        l.post(u,d-.146,w,.38,h-.331,h+.29,0x89877b)
        for(let m=0;m<5;m++){
          const t=u+(.13+m*.19-.5)*w
          const y=h+.48+.3*Math.sin(t*3.4)
          const len=1.6+.91*Math.cos(t*1.93)+.7*Math.cos(t*5.6)
          l.post(t,d-.13,.19*w,.431,h+.23,y,0x38532b,0x526c38)
          for(let b=0;b<4;b++){
            const X=t+(b-1.6)*.18,W=.48-.063*b
            const depth=d+.169+.11*Math.sin(t*4.07+b*3.51)
            const down=y-.137-len*(.697+.134*b)
            k.art.put('sprig',[l.q(X-W,depth,down),l.q(X+W,depth,down),
              l.q(X+W,d-.019,y+.18),l.q(X-W,d-.019,y+.18)],[[0,0],[1,0],[1,1],[0,1]],
              [0x5b7f42,0x567035,0x415932,0x74863e][b])
          }
        }
      }
      for(let m=0;m<4;m++){
        const x=u+(m-1.48)*.86,h=-2.56-1.7*Math.sin(x*2.49)-1.176*(m%2)
        l.panel([x-.47,.146],[x+.47,.146],h,-.42,'hedge',0x9bad67)
      }
    }
  }
  // The wooded spur screens most of the lower wall in both aerial views.
  for(const [x,z,r] of [[-18,-20,5.26],[-11,-22,6.36],[-5,-22.74,6.86],
    [1.9,-21.61,5.83],[10.36,-17.76,5.37],[15.87,-12.36,5.93],[18.67,-5.4,6.93],
    [18.4,1.86,5.66],[19.49,9.72,6.43],[18.27,16.47,5.74],[13,23.21,5.8],
    [-4.36,22.18,4.26],[-16.61,19.21,4.65]]){
    meadow.tree(x,z,r,.48,3)
  }
  function roof(x,z,w,d,y,h){
    const inset=Math.min(w,d)*.214,q=s.q
    const P=rectCorners(x,z,w,d),T=rectCorners(x,z,w-inset*2,d-inset*2)
    for(let i=0;i<4;i++){
      const a=P[i],b=P[(i+1)%4],A=T[i],B=T[(i+1)%4]
      k.art.put('slate',[q(...a,y),q(...b,y),q(...B,y+h),q(...A,y+h)],[[0,0],[k.dist(a,b)*.56,0],[k.dist(a,b)*.56,1.48],[0,1.48]],0xc1bdc1)
      s.kerb(a,b,.237,y-.277,y+.063,c)
      s.kerb(A,B,.195,y+h-.18,y+h+.061,c)
    }
    s.fill(T,'slate',y+h)
  }
  for(const [x,z,w,d,y,h] of [[-2.31,-11.67,22.07,12.89,8.54,1.91],[-10.61,.85,7.81,12.45,7.76,1.27],
    [7.24,-.32,7.21,14.92,7.78,1.22],[-.44,10.86,24.51,9.06,8.16,1.45],[5.31,17.42,8.46,4.17,4.09,.78]]){
    const E=volume(s,x,z,w,d,-2.82,y,'porcelain',c,0xf4f0dd)
    for(const e of E){
      e.windows(.19,y-.228,y>5?2:1,{width:.684,height:.587,bay:3.71,trim:0x73533f,dep:.27,div:2})
      e.bar(.03,e.w-.03,y-.323,y+.038,0x5c4d48,.771,.018)
    }
    roof(x,z,w+1.74,d+1.76,y+.08,h)
  }
  s.patch(-1.11,.51,13.72,14.05,'ash',.132)
  s.tree(-1.53,.4,3.61,.78,2,.141)
  for(const v of [-13.51,-3.53,3.37,12.51]){
    meadow.tree(-17.55,v,3.19,.35-v*.02)
    s.tree(v< -13?12.03:13.49,v,2.32,.41-v*.02,3,.112)
  }
  k.flush('Grey tiled house · courtyard and entrance canopy')
}
function hillGarden(k){
  const loc=[-716,-48,-.561],s=site(k,loc,101.2),g=site(k,loc),warm=0xb7a080
  // The villa is approached from below. Give the projecting upper rooms
  // a stone plinth and a lower lobby at the end of the single mapped spur.
  const A=[[-22.43,-19.43],[-22.43,3.17],[-25.78,3.17],[-25.78,27.81],
    [-5.31,27.81],[-5.31,18.87],[17.38,18.87],[17.38,5.81],
    [30.13,5.81],[30.13,-19.24],[12.86,-19.24],[12.86,-19.06],
    [-5.75,-19.06],[-5.75,-19.43]]
  shell(s,A,-17,.062,'terrazza','sand',0xb2a999)
  s.patch(-2.19,-6.77,39.83,16.98,'lawn',.159)
  for(const [x,z,w,d,h] of [[-12.53,-8.19,13.33,20.39,10.9],[5.41,-14.64,23.42,8.71,8.43],
    [22.41,-8.28,14.27,21.19,11.81],[-13.86,12.24,15.62,14.13,9.32],
    [-15.12,23.66,17.24,5.33,5.31],[3.97,10.18,21.27,8.421,7.69]]){
    const e=volume(s,x,z,w,d,-2.41,h,'quartz','granite',0xf0f2f3)
    for(const i of [0,1,2,3]){
      const f=e[i]
      f.panel(0,f.w,.14,.73,'basalt',.086)
      if(i===1||i===2)f.curtain(.8,h-.47,Math.round(h/3.41),2.49,
        {left:1.12,right:f.w-1.11,trim:0xc7bdab,band:.512,light:1,step:2,fins:.284})
      else f.windows(.52,h-.31,Math.round(h/3.57),{width:.55,bay:3.31,dep:.136,trim:warm})
    }
    parapet(s,rectCorners(x,z,w,d),h,concrete,.32,.414)
    if(d>12.77)roofPlant(s,x,z,4.74,2.14,h+.33,2)
  }
  const link=volume(s,-1.62,-4.62,10.21,5.74,0,3.89,'wall','roof')
  link[1].door(5.1,4.39,3.18,.219,4,.326)
  s.post(8.4,-2.5,11.26,7.13,-.35,.311,0xe6ddca)
  s.patch(8.4,-2.5,10.53,6.34,'reflection',.333,0x669ec8)
  s.patch(8.4,-2.5,10.16,6.04,0x346699,.327)
  for(let i=0;i<6;i++)s.tree(-2.09+i*3.28,-8.27,1.81,.55,3,.181)
  for(const j of signs)g.path([[j*18,3.64],[j*27,3.7],[j*36,11.78]],2.64,'ash',.159)
  g.fill([[-5.52,-19.14],[-5.52,-21.14],[-1.15,-24.72],[7.13,-26.44],[12.86,-25.47],
    [12.86,-19.14]],'granite',.153)
  g.path([[-.87,-24.4],[5.89,-26.51],[10.31,-27.48]],.12,0xe4dec5,.226)
  // The louvered service openings share the rhythm of the upper windows.
  for(const [u,v] of [[-20.79,-19.49],[15.11,-19.28],[22.66,-19.3]]){
    for(let i=0;i<3;i++){
      const x=u+i*1.93+.13
      const y=Math.max(-5.18,g.y(x,v)-101.2+.73)
      if(y> -2.05)continue
      s.panel([x+.89,v],[x-.44,v],y,y+.96,'screen',0x8c8a81)
      s.post(x+.22,v-.062,1.47,.197,y+1.01,y+1.12,concrete)
    }
  }
  const pad=site(k,loc,g.y(1.6,-20.27))
  const entry=edge(pad,[13.18,-19.07],[-5.75,-19.07])
  const H=s.y(0,0)-pad.y(0,0)
  entry.panel(0,entry.w,-2,H+.056,'basalt',.11,0xcac1af)
  entry.curtain(.34,H-.583,2,1.35,{left:.27,right:entry.w-.47,d:.161,trim:0xc0b29e,light:0,band:.603,fins:.136,
    openings:[entry.doorCut(11.57,4.97,2.87,.244)]})
  entry.door(11.57,4.97,2.87,.244,4,.346)
  for(const x of [1.93,5.69,8.54,14.57,17.6])entry.bar(x-.184,x+.184,-1.9,H+.07,concrete,.348)
  entry.bar(0,entry.w,H-.41,H+.092,milk,.35)
  const e=edge(pad,[-.97,-21.27],[-7.45,-21.27])
  e.bar(0,e.w,-3.84,2.142,0xbab09f,.911)
  e.sign(.72,e.w-.721,.913,2.058,'明　园','MING YUAN',{fg:'#735a43',serif:true},.941)
  // A strip of lawn between the wooded edge and the approach to Fairy Lake.
  g.path([[1.37,29.01],[7.1,42.8],[8.34,55.62],[38.24,49.73],[42.78,44.49],[45.28,38.39],[45.52,33.28]],1.71,'redPavers',.122)
  for(const [x,z,r] of [[-19.92,-21.43,5.34],[-10.84,-26.25,4.47],[15.76,-20.65,4.21],
    [21.53,-21.5,3.41],[27.85,-23.63,6.18],[32.32,-19.39,6.78],
    [38.79,-24.75,6.11],[35.93,-37.71,5.44],[43.78,-31.67,5.92],[51.41,-22.45,5.18],
    [22.39,-44.64,6.22],[16.43,-43.89,5.28],[-5.67,-28.83,5.04],[9.67,-43.52,5.85],
    [-4.38,-38.54,6.19],[6.24,-35.1,5.9],[-12.37,-51.47,5.49],[32.6,8.46,4.34]])g.tree(x,z,r,.46,3)
  for(let i=0;i<14;i++)g.tree(-22.38+i*4.31,31.14+Math.sin(i*.743)*2.38,2.94+i%4*.349,.322+.146*(i%4))
  k.flush('Ming Yuan · hillside wings and court')
  greyTiles(k)

}
export function service(k,items,roads){
  k.art.area('Upper service centre')
  serviceCentre(k)
  kindergarten(k)
  parcel(k,items,roads)
  k.art.area('Hill garden')
  hillGarden(k)
}
