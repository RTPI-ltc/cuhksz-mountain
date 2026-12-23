// Main square, projecting white louvres and the two garden roofs.
// Local frame shared with the raised gate inscription and the city signpost.
import {site,rectCorners,signs,pi} from './site.js'
import {edge,shell,volume,parapet,roofPlant,concrete,metal,milk,frame} from './envelope.js'
import {gatewayArt} from './college-art.js'
import {arrayRoof,screenBay} from './residential.js'
export const collegeFrame=[-485.8,-184.34,1.13]
export function diligentia(k){
  const s=site(k,collegeFrame,82.27)
  k.art.area('Diligentia')
  function wing(P,b,t,floors,paint){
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
      if(w<5)continue
      // The two inner end walls of A are plain render, with square
      // stair windows, exposed beams and an opening below the residence.
      if(Math.abs(a[0]-c[0])<.08&&[19,7].includes(a[0])&&c[1]>a[1]&&w>14){
        e.panel(.01,w,lo,t,0xd5c4a8,.075)
        for(let m=0;m<floors;m++){
          const y=lo+(t-lo)*m/floors
          if(m>0)e.bar(0,w,y-.11,y+.08,0xccc0ae,.169,.081)
          if(m||lo>2)e.reveal(w*.516,w*.516+1.08,y+1.04,y+2.55,.271,0xd5e4ef,milk,1,.09)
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
      const wall=exposed?0xfaf3eb:0xf8f7f3
      screenBay(e,lo,t,floors,{n:Math.max(2,Math.round(w/3.47)),full:!exposed,depth:exposed?.68:.536,facade:wall})
      if(lo<.3&&e.l.uv(s.p(0,-32))[1]>0&&!exposed&&w>12.4){
        const m=Math.min(.32*w,5.54)
        e.curtain(.1,3.03,1,1.53,{left:w-m,right:w,d:.67,fins:.098,trim:milk,light:2})
        e.panel(w-m,w,2.57,2.66,milk,.785)
      }
    }
    if(roof){
      parapet(s,P,t,0xc4c1bb,.234,.535)
      for(const e of wing)if(e.w>6)e.panel(0,e.w,t-.25,t+.04,milk,.135)
    }
  }
  function roof(){
    for(const [x,z,w,d,a] of [
      [-38.9,-6.8,34,12.9,0],[-50.55,-30.8,29.4,12.4,pi/2],
      [-12.9,-62.24,31.89,11.31,pi/2],[12.15,-72.71,35.28,12.1,0],
      [17.132,-8.2,17.465,12.03,0],[29.96,-5.535,6.412,6.636,0],
      [41.485,-27.261,23.327,10.81,-1.103]
    ])arrayRoof(s,x,z,w,d,25.3,a,0xeaf1fc)
    for(const [x,z] of [[-50.5,-17.8],[-11.7,-71.6],[41.8,-34.6]]){
      roofPlant(s,x,z,4.48,3.06,25.7)
    }
    const garden=site(k,collegeFrame,94.99)
    garden.patch(-13.14,-21.36,13.16,41.89,'sand',.016)
    for(const [x,z,w,d] of [[-13.3,-16,7,.86],[-10.2,-20,.74,8],[-14.5,-24,.89,8],
      [-16.8,-28,5.4,.68],[-10.1,-36,1,7.4],[-8.97,-32,2.9,.85],[-17.85,-4,1.13,7.7],
      [20.24,-42.69,.87,5.16],[22.2,-45,4.78,.74],[25.26,-49,.8,8.5],[27.3,-53.3,5.2,1.01],
      [19.25,-55.4,4,.86],[22,-51.8,.63,4.3]]){
      garden.post(x,z,w,d,-.08,.87,0x53783e)
      garden.patch(x,z,w,d,'hedge',.88)
    }
    for(const [x,z,r] of [[-17,-35,2.03],[-11.3,-12.04,1.96],[-11,-4.56,1.86],
      [18.75,-49.65,.97],[27.3,-46.76,.86],[24.83,-56,.77]]){
      garden.post(x,z,r,r,0,.36,0xaba293)
      garden.post(x,z,r-.18,r-.18,.35,1.25,0x6c913d)
      garden.patch(x,z,r-.15,r-.15,x>0?'pink':'hedge',1.27)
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
    // The restaurant directory addresses the lower level. No commercial
    // lettering is put on the ceremonial arch or the main courtyard axis.
    const B=edge(s,[-5.91,-65.45],[2.77,-65.45])
    B.bar(1.713,3.836,.056,2.18,0xd9bc71,.155,.03)
    B.sign(1.815,3.732,1.372,2.054,'B　下首层  ↓','',{bg:'#5c4937',fg:'#f7dc92'},.226)
    B.sign(1.815,3.732,.424,1.324,'麦当劳　乐凯撒','B · LOWER GROUND',{bg:'#f3e9d1',fg:'#503e37'},.224)
    s.patch(8.494,-72.801,10.64,14.232,'granite',.129)
    s.patch(8.53,-62.81,10.87,5.954,'ashBrick',.121)
    s.rail([3.317,-77.78],[3.317,-66.001],.175,1.039,0x4f4c47,.892)
    const tearoom=edge(s,[-21.192,-14.571],[-41.318,-14.571])
    tearoom.curtain(.123,3.101,1,1.73,{d:.91,fins:.094,trim:frame})
    tearoom.door(8.834,4.273,2.615,.15,4,1.154,false)
    tearoom.sign(6.021,11.662,2.771,3.259,'太清凉茶糖水铺','',{bg:'#733722',fg:'#f9dda4',serif:true},1.263)
    s.patch(-30.929,-17.3,20.04,5.13,'granite',.125)
    for(const x of [-24.27,-34.575,-38.148]){
      const z=-18.586
      s.post(x,z,.095,.095,.142,2.934,0x484035)
      s.post(x,z,1.781,.648,.884,.972,0x744934,0xbf8153)
      for(const m of signs)s.post(x,z+.682*m,1.573,.342,.129,.591,0x694331)
      const point=(j,r,h)=>s.q(x+r*Math.cos(j*pi/4),z+r*Math.sin(j*pi/4),h)
      for(let j=0;j<8;j++)k.quad(point(j,1.582,2.471),point(j+1,1.582,2.471),
        point(j+1,.059,2.969),point(j,.059,2.969),j%2?0xe7c281:0xd9a966)
    }
    const C=edge(s,[-20.29,1.23],[-6.8,1.23])
    C.bar(.05,13.37,3.07,4.22,0xe6dbd1,.172,.76,milk,true)
    C.sign(.62,12.82,3.154,4.08,'I   ♡   D I L I G E N T I A','',{fg:'#8c6863',font:'400'},.946)
    const banner=edge(s,[-6.79,1.2],[-6.79,-14.45])
    for(const [i,label] of ['力行致良知','修己以善群'].entries()){
      const x=.53+i*1.25
      banner.panel(x,x+1.22,2.08,12.44,0x153f86,.215)
      banner.panel(x,x+1.22,2.08,3.81,0x792639,.23)
      banner.sign(x+.11,x+1.11,4.52,11.96,label,'',{vertical:true,serif:true},.273)
      banner.sign(x+.13,x+1.12,2.34,3.56,'勤','',{fg:'#eed4aa',serif:true},.273)
    }
    banner.curtain(.26,3.12,1,1.92,{left:9.82,trim:milk,d:.46})
    const front=edge(s,[19,-.46],[35,-.72])
    front.bar(.267,5.854,.804,2.536,0xada595,.901,-.101,milk,true)
    front.sign(.4,5.73,.91,2.43,'學勤書院','DILIGENTIA COLLEGE',{fg:'#62432e',bg:'#e4e0d8',serif:true},.83)
    const inside=edge(s,[18.95,-54.25],[18.95,-38.35])
    inside.curtain(.1,6.18,2,1.53,{d:.14,trim:milk,band:.084,fins:.094})
    inside.door(6.8,4.6,2.71,.28,4,.415)
    inside.bar(.18,15.83,3.2,3.87,0xd79a33,.341,.175)
    inside.sign(.42,15.24,3.24,3.78,'Diligentia College   ·   博文約禮     Welcome to Diligentia','',{fg:'#fff3d9'},.571)
    for(const [a,b,z,h] of [[3,14,-70.27,6.3],[3,14,-70.27,9.45],[32.08,44,-34.31,6.3],[32.08,44,-34.31,9.45]]){
      const e=edge(s,[a,z],[b,z])
      e.sign(.28,e.w-.39,h+.027,h+.864,'香 港 中 文 大 學 （ 深 圳 ）','',{fg:'#f1ebde',bg:'#23365f',serif:true},.1)
    }
    // A two-colour stretcher bond. The diagonal light band turns with A.
    s.patch(8.52,-35.8,29.6,48.9,'ashBrick',.064)
    s.patch(-2,-31,8.86,69.2,'redPavers',.085)
    s.patch(-14.71,-27.47,15.94,34.84,'ashBrick',.071)
    for(const x of [-6.21,-3.18,.12,2.74])s.patch(x,-29.1,.345,68.1,'granite',.113)
    for(const v of [-16.69,-21.36,-39.96,-44.15,-49.82]){
      s.patch(5.4,v,26.6,.396,'granite',.12)
    }
    s.stripe([2.72,-30.3],[17.1,-23.02],.436,'granite',.131)
    s.stripe([2.51,-37.93],[18.45,-29.77],.44,'granite',.131)
    s.patch(14.25,-46.38,4.93,21.66,'buff',.14)
    for(let i=0;i<6;i++)s.patch(14.26,-36.29-i*3.67,5.07,.31,'granite',.15)
    // Recessed entrance to A, a deep exposed concrete beam grid overhead.
    for(let j=0;j<3;j++)s.post(15.24+j*.438,-44.93,.442,19.48,.054,.19+j*.136,concrete,0xa29e93)
    for(let x=8;x<19;x+=3.35)s.post(x,-8.39,.267,15.27,9.15,9.52,0xe5dbc7)
    for(let z=-15.1;z<-.83;z+=3.57)s.post(12.93,z,12.14,.36,9.13,9.55,0xe4d8c4)
    s.patch(12.13,-17.18,11.55,8.5,'ashBrick',.085)
    const side=edge(s,[19,-16.1],[19,-.8])
    side.bar(7.4,7.67,.21,9.51,0xe0d5c1,.231,.107)
    for(const x of [2.4,6.71])side.door(x,1.34,2.61,.296,2,.343)
    side.panel(0,15.37,.18,.416,0xa59384,.186)
    gatewayArt(k,s,banner,side)
    s.rail([18.26,-7.33],[18.26,-1.08],.293,.91)
    for(const g of [[14.32,-23.53],[11,-53],[-8.17,-31.2]]){
      s.patch(...g,.76,.76,'granite',.147)
      s.patch(...g,.541,.542,0x635b56,.157)
      s.patch(...g,.437,.441,'ashBrick',.178)
    }
    for(const [x,z,w,d] of [[6,-48,4.32,4.56],[21.85,-19,11.42,1.36],[-6.43,-58.1,.8,12.24],[-15.4,2.18,9.79,.85],[-29.7,1.83,15.71,1.43]]){
      s.post(x,z,w,d,-.04,.28,0x88827b)
      s.post(x,z,w-.1,d-.11,.28,.79,0x42602f)
      s.patch(x,z,w-.1,d-.11,'hedge',.8)
    }
    s.bench(20.76,-20.85,pi)
    s.bench(24.17,-20.85,pi)

    s.light(10.17,-45.16,4.48)
    s.light(17.83,-23.53,4.48)
    s.light(-5.77,-11.08,4.48)
    s.patch(-31.35,-29,5.84,5.84,'reflection',.211,0x9cdde2)
    k.flush('Diligentia · entry banners, glazing and patterned brick paving')
    roof()
  }
  return {wing,details}
}
