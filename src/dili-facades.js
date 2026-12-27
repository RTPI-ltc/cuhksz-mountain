// Main square, projecting white louvres and the two garden roofs.
// Local frame shared with the raised gate inscription and the city signpost.
import {site,signs} from './site.js'
import {edge,shell,parapet,milk} from './envelope.js'
import {gardenHeight} from './dili-gateway.js'
import {gatewayArt,courtyardPrints,streetCouplet} from './college-art.js'
import {screenBay} from './residential.js'
import {spray} from './horticulture.js'
import {diligentiaRoof,diliCoping} from './college-roofs.js'
export const collegeFrame=[-485.8,-184.34,1.13]
export function diligentia(k){
  const s=site(k,collegeFrame,82.27)
  k.art.area('Diligentia')
  function wing(P,b,t,floors,paint,well=[],facade){
    const recessed=p=>well.some(([x,z])=>p[0]===x&&p[1]===z)
    const curtain=paint===0xf4e5bd
    const deck=t<=13,roof=t>24
    const wing=shell(s,P,b,t,curtain?0xe2dac8:0xe0d9cc,'roof',0xffffff,true)
    for(let j=0;j<wing.length;j++){
      const e=wing[j],{a,b:c}=e
      const w=e.w,lo=Math.max(b,0)
      const facesStreet=Math.abs(e.l.uv(s.p(0,16.65))[1])<23&&e.l.uv(s.p(0,16.65))[1]>0
      const exposed=facesStreet&&Math.abs(Math.sin(e.yaw))<.15
      const stairEnd=(Math.abs(Math.cos(e.yaw))<.16&&w<16.6&&w>12)
      const reveal=stairEnd&&Math.abs(e.l.uv(s.p(0,0))[1])<7.3
      if(facade?.(e,lo,t))continue
      if(recessed(a)&&recessed(c)){
        e.panel(0,w,lo,t,0xe5a42e,.024)
        e.bar(.02,w-.02,t-.153,t+.037,milk,.117,-.051)
        continue
      }
      if(w<5)continue
      // B has a plain ochre gable. Its corridor windows are placed
      // separately, one per storey, in line with the real 2F landing.
      if(a[1]===-45.371&&c[1]===a[1])continue
      if(a[0]===-6&&c[0]===-6&&w>33){
        const split=w-20.229
        screenBay(e,lo,t,floors,{n:4,right:split,depth:.52})
        // From the stair the louvres reverse sides on alternate levels.
        for(let j=0;j<floors;j++){
          const y=lo+(t-lo)*j/floors
          screenBay(e,y,y+(t-lo)/floors,1,{n:6,left:split,depth:.876,
            shift:j%2===0?.03:.656,open:j%2===0,trim:0xf4f1ec})
        }
        continue
      }
      // Shared return walls sit inside the upper block. Below it, the
      // ochre passages carry their own openings and bridge landings.
      if(a[0]===c[0]&&a[0]===-20.3&&t<=12.65)continue
      if(a[0]===c[0]&&[-40.86,-30.58,-49.506].includes(a[0])&&t<=12.62)continue
      if(a[0]===c[0]&&[3,14].includes(a[0])&&a[1]<-65)continue
      if(a[1]===c[1]&&[-26,-31.8].includes(a[1])&&a[0]<=-43)continue
      // The two inner end walls of A are plain render, with square
      // stair windows, exposed beams and an opening below the residence.
      if(Math.abs(a[0]-c[0])<.08&&[15.566,7].includes(a[0])&&w>14){
        e.panel(.01,w,lo,t,0xd5c4a8,.075)
        for(let m=0;m<floors;m++){
          const y=lo+(t-lo)*m/floors
          if(m>0)e.bar(0,w,y-.11,y+.08,0xccc0ae,.169,.081)
          if(m||lo>2)e.reveal(w*.516,w*.516+1.08,y+1.04,y+2.55,.271,0xd5e4ef,milk,1,.09)
        }
        continue
      }
      if(a[1]===-16.2&&c[1]===-16.2&&lo===0&&w>9.28&&w<12){
        // Sill-height windows face the clipped hedge below A's inward wing.
        screenBay(e,3.546,t,3,{n:3,depth:.587,trim:milk,facade:0xefe4d4,vent:true})
        for(let i=0;i<3;i++){
          const x=i*w/3
          e.reveal(x+.654,x+2.39,.637,2.715,.151,0xb3c4ce,milk,3,.086)
          e.panel(x+.691,x+2.38,2.224,2.293,milk,.257)
        }
        e.bar(0,w,2.976,3.256,milk,.682,-.034)
        for(let j=0;j<=3;j++)e.bar(.068+(w-.334)*j/3,.254+(w-.334)*j/3,.086,3.138,milk,.565,-.075)
        continue
      }
      if(a[1]===-.6&&c[1]===-.9&&a[0]>0){
        // The ground-floor wire lettering sits on a band between the
        // alternating louvre boxes. The two halves are the same frontage.
        const n=a[0]<10?8:5
        for(let j=0;j<floors;j++){
          const y=lo+j*(t-lo)/floors,Y=y+(t-lo)/floors
          screenBay(e,y,Y,1,{n,depth:.553,shift:j%2===1?.586:.021,full:false,
            facade:0xf0ded2,vent:true,trim:0xece2d9})
        }
        if(lo>0){
          e.bar(.014,e.w,t-.077,diliCoping,0xd9cbbd,.318,-.174,milk,true)
          e.bar(.012,e.w,diliCoping-.03,diliCoping+.062,milk,.444,-.222)
          e.sign(10.757,16.665,t+.469,t+1.073,'DILIGENTIA COLLEGE','',{fg:'#524b43'},.188)
          e.sign(17.236,22.839,t+.133,t+1.388,'學勤書院','',{fg:'#443c3d',serif:true},.202)
        }
        continue
      }
      if(reveal||w<9.25||stairEnd&&w<14.8){
        if(w>6.8&&floors>1){
          const x=w*.57
          for(let m=0;m<floors;m++){
            const y=lo+(m+.325)*(t-lo)/floors
            e.reveal(x-.51,x+.51,y,y+1.34,.14,0xb0c8dc,milk,2)
          }
        }
        continue
      }
      if(curtain&&w>12){
        screenBay(e,lo,t,floors,{depth:.41,facade:0xf7f3ed,trim:milk})
        continue
      }
      const wall=exposed?0xf5e8de:0xf2e9df
      const streetC=exposed&&a[0]<-6.7&&a[1]>0
      screenBay(e,lo,t,floors,{n:Math.max(2,Math.round(w/3.47)),full:!exposed,depth:exposed?.68:.536,facade:wall,
        shift:streetC?.108:.03,vent:streetC})
      if(lo<.3&&e.l.uv(s.p(0,-32))[1]>0&&!exposed&&w>12.4){
        const m=Math.min(.32*w,5.54)
        e.curtain(.1,3.03,1,1.53,{left:w-m,right:w,d:.67,fins:.098,trim:milk,light:2})
        e.panel(w-m,w,2.57,2.66,milk,.785)
      }
    }
    if(roof){
      parapet(s,P,t,0xddd6ca,.227,diliCoping-t)
      parapet(s,P,diliCoping+.046,milk,.272,.019)
      for(const e of wing)if(e.w>6)e.panel(0,e.w,t-.25,t+.04,milk,.135)
    }
  }
  function roof(){
    diligentiaRoof(s)
    const garden=site(k,collegeFrame,(x)=>x<0?82.293+gardenHeight:94.99)
    garden.patch(-13.455,-21.892,13.278,46.001,'sand',.016)
    for(const [x,z,w,d] of [[-13.3,-16,7,.86],[-10.2,-20,.74,8],[-14.5,-24,.89,8],
      [-16.8,-28,5.4,.68],[-10.1,-36,1,7.4],[-8.97,-32,2.9,.85],[-17.85,-4,1.13,7.7],
      [20.24,-42.69,.87,5.16],[22.2,-45,4.78,.74],[25.26,-49,.8,8.5],[27.3,-53.3,5.2,1.01],
      [19.25,-55.4,4,.86],[22,-51.8,.63,4.3]]){
      garden.post(x,z,w+.08,d+.08,-.08,.275,0x958473,0xb7a892)
      garden.post(x,z,w,d,.26,.87,0x53783e)
      garden.patch(x,z,w,d,'hedge',.88,0xc7d86d)
      for(const v of signs)garden.panel([x+v*w*.5,z+v*(d*.5+.014)],[x-v*w*.5,z+v*(d*.5+.014)],.293,.864,'hedge',0xa5bb66)
    }
    for(const [x,z,r] of [[-17,-35,2.03],[-11.3,-12.04,1.96],[-11,-4.56,1.86],
      [18.75,-49.65,.97],[27.3,-46.76,.86],[24.83,-56,.77]]){
      garden.post(x,z,r,r,0,.36,0xaba293)
      garden.post(x,z,r-.18,r-.18,.35,1.053,0x637d34)
      garden.patch(x,z,r-.15,r-.15,'hedge',1.062,0xb0d463)
      for(let j=0;j<18;j++){
        const a=j*2.398+z*.126,R=Math.sqrt(j/18)*r*.421
        const lean=.994+.425*Math.sin(1.287*j)
        const color=(x>0||z< -31)&&j%3!==0?[0xb92852,0xdc5768,0xff8a88][j%3]:[0x668933,0x8ea841,0x638c45][j%3]
        spray(garden,x+R*Math.cos(a),z+R*Math.sin(a),1.16+.145*Math.cos(.41*j),.515*r,.427*r,color,a,lean)
      }
    }
    for(const i of signs)garden.rail([-13.41+i*6.73,.91],[-13.41+i*6.73,-14.72],.016,1.043)
    garden.rail([-20.23,1.199],[-6.83,1.199],.016,1.043)
    garden.rail([17,-57.75],[17,-38.92],.056)
    garden.rail([17,-38.92],[34.22,-30.04],.056)
    k.flush('Diligentia · collectors and two planted roofs')
  }
  function details(){
    // The front wall of C is lower than the adjacent residence. Leave the
    // slab above the gate free and put the tall banners on its return.
    s.patch(8.494,-72.801,10.64,14.232,'granite',.129)
    // The return towards the glass lobby skirts the open stair.
    s.patch(8.66,-62.81,10.61,5.954,'ashBrick',.121)
    s.patch(-1.276,-64.719,9.25,2.094,'ashBrick',.119)
    s.rail([3.317,-77.78],[3.317,-66.001],.175,1.039,0x4f4c47,.892)
    // The fountain garden is a residential elevation. The beverage
    // counter is in the projecting wing past the C-block passage.
    s.patch(-30.929,-17.3,20.04,5.13,'granite',.125)
    const C=edge(s,[-20.29,1.23],[-6.8,1.23])
    C.bar(.05,13.37,3.22,4.64,0xe1cfc1,.172,.834,milk,true)

    const banner=edge(s,[-6.79,1.2],[-6.79,-14.45])
    for(const [i,label] of ['力行致良知','修己以善群'].entries()){
      const x=.53+i*1.25
      banner.panel(x,x+1.22,2.08,15.426,0x153f86,.215)
      banner.panel(x,x+1.22,2.08,4.639,0x792639,.23)
      banner.sign(x+.11,x+1.11,5.05,14.722,label,'',{vertical:true,serif:true},.273)
      banner.sign(x+.13,x+1.12,2.804,4.046,'勤','',{fg:'#eed4aa',serif:true},.273)
    }
    const front=edge(s,[15.566,-.6],[31.183,-.9])
    front.bar(.196,15.52,2.971,4.288,0xdfcbbd,.27,.488,milk,true)
    for(const [a,b,z,h] of [[3,14,-70.27,7.104],[3,14,-70.27,9.951]]){
      const e=edge(s,[a,z],[b,z])
      e.sign(.28,e.w-.39,h+.027,h+.864,'香 港 中 文 大 學 （ 深 圳 ）','',{fg:'#f1ebde',bg:'#23365f',serif:true},.1)
    }
    for(const x of [8.982,11.233,13.48,15.486])s.post(x,-8.39,.257,15.613,12.144,12.631,0xe5dbc7,0xe5dbc7,0,true)
    for(const z of [-15.82,-12.12,-8.42,-4.68,-.89])s.post(11.391,z,8.46,.384,12.062,12.632,0xe4d8c4,0xe4d8c4,0,true)
    const side=edge(s,[15.566,-16.1],[15.566,-.8])
    side.bar(7.4,7.67,.21,12.51,0xe0d5c1,.231,.107)
    for(const x of [2.4,6.71])side.door(x,1.34,2.61,.296,2,.343)
    side.panel(0,15.37,.18,.416,0xa59384,.186)
    streetCouplet(k,edge(s,[-58,.8],[-40.87,.8]))
    gatewayArt(k,s,banner,side,C,front)
    courtyardPrints(s)
    s.rail([14.826,-7.33],[14.826,-1.08],.293,.91)
    for(const g of [[-8.17,-31.2]]){
      s.patch(...g,.76,.76,'granite',.147)
      s.patch(...g,.541,.542,0x635b56,.157)
      s.patch(...g,.437,.441,'ashBrick',.178)
    }
    for(const [x,z,w,d] of [[-14.07,2.378,12.192,.913],[-25.159,1.887,9.571,1.283],[-48.894,1.857,15.357,1.236]]){
      s.post(x,z,w,d,-.04,.28,0x88827b)
      s.post(x,z,w-.1,d-.11,.28,.79,0x42602f)
      s.patch(x,z,w-.1,d-.11,'hedge',.8)
    }

    s.light(-5.77,-11.08,4.48)
    k.flush('Diligentia · entry banners, glazing and patterned brick paving')
    roof()
  }
  return {wing,details,s}
}
