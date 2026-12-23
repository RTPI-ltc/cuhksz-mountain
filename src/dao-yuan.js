// Dao Yuan faces across the brick forecourt to the steps at the old gate,
// perpendicular to Longxiang Avenue. Use the ground view (VR 29) to place
// the deep porch separately from the piers of the upper floors.
import {site,lowerGrid,pi,signs,arc} from './site.js'
import {edge,volume,milk,concrete,metal,frame} from './envelope.js'
import {shield} from './admin.js'
const white=0xf1efee, charcoal=0x42434b, blue=0x485463

function topiary(s,x,z){
  s.post(x,z,2.644,3.351,.145,.781,0xd6d3ca,0x75644a)
  s.patch(x,z,2.587,3.338,'hedge',.838,0xc6db83)
  s.post(x,z,.227,.227,.744,1.428,0x594332)
  const rings=[]
  for(let i=0;i<=6;i++){
    const t=i*pi/12,r=1.56*Math.max(.037,Math.cos(t))
    rings.push(arc(x,z,r*.886,r,0,2*pi,19).map(p=>s.q(...p,1.337+Math.sin(t)*1.695)))
  }
  for(let i=0;i<6;i++)for(let j=0;j<19;j++){
    const r=rings[i],R=rings[i+1],n=(j+1)%19
    const u=j/6,U=(j+1)/6
    s.k.art.put('hedge',[r[j],r[n],R[n],R[j]],[[u,i/6],[U,i/6],[U,(i+1)/6],[u,(i+1)/6]],0xe1e78a)
  }
}
export function daoEntrance(s){
  const {k,post}=s
  const f=edge(s,[51.83,104.12],[51.83,136.79])
  // Paired concrete frames, deep louvers and light gaps at the top right.
  f.bar(.01,31.11,4.287,21.736,white,1.427,-.266)
  f.panel(11.93,22.577,5.897,20.41,charcoal,1.186)
  for(let j=0;j<=60;j++){
    const x=11.957+j*.1765
    f.bar(x,x+.072,6.026,20.575,j%2===0?metal:0x6b6d72,.413,1.197)
  }
  shield(f,17.28,14.357,1.893,1.691)
  for(let j=0;j<4;j++){
    const y=5.051+j*3.813
    f.pane(2.861,4.32,y,y+1.386,0x91a3aa,1.207,1)
    f.pane(23.08,30.266,y,y+2.419,0xe4ebf0,1.185,4)
    f.panel(23.203,30.124,y,y+.991,'screen',1.793)
    f.bar(22.91,30.731,y-.518,y-.077,white,1.738,1.137,concrete,true)
  }
  for(const x of [1.5,4.736,30.852])f.bar(x-.38,x+.38,-.219,23.924,white,1.94,1.113)
  for(const [z,d] of [[105.621,.55],[134.92,.45]]){
    post(55.437,z,14.176,d,23.26,23.879,milk,white)
  }
  for(const x of [48.627,62.19]){
    post(x,120.365,.51,29.974,23.354,23.968,milk)
    for(let j=0;j<13;j++)post(x,107.643+j*2.124,.613,.215,21.55,23.35,white)
  }
  for(let i=0;i<16;i++)post(55.489,112.297+i*1.324,12.587,.191,20.538,20.974,metal)
  post(57.221,129.3,5.738,10.288,21.589,25.547,0xd5d1cc,0xeae6e1)
  for(let j=0;j<3;j++)post(57.221,134.511,5.722,.205,22.445+j*.724,22.732+j*.724,charcoal)
  // Dark threshold and segmented soffit below the purple welcome fascia.
  const e=edge(s,[51.82,111.213],[51.82,131.413])
  e.bar(.06,20.16,-.728,4.331,0xd6d1cc,2.745,-2.589)
  e.curtain(.461,4.216,1,1.02,{left:6.713,right:15.077,light:0,d:.182,fins:.083,trim:frame,
    openings:[e.doorCut(10.801,4.176,3.243,.491)]})
  e.door(10.801,4.176,3.243,.491,4,.338,false)
  e.sign(2.764,5.294,1.77,2.62,'道远楼','DAO YUAN BUILDING',{bg:'#b9ab87',fg:'#302d34',serif:true},.183)
  e.bar(1.019,19.24,5.206,5.791,white,10.299,.087,milk,true)
  e.bar(1.02,19.256,5.187,6.939,0x732c87,.261,10.345)
  e.sign(1.124,19.114,5.28,6.832,'香港中文大学（深圳）欢迎您','Welcome to The Chinese University of Hong Kong, Shenzhen',
    {bg:'#722e91',fg:'#f9f2ec'},10.625)
  for(let j=0;j<7;j++)e.bar(1.447+j*2.85,1.749+j*2.85,4.841,5.257,concrete,9.435,.93)
  for(let j=0;j<4;j++)e.bar(1.224,19.092,4.83,5.218,white,.213,2.381+j*2.43,white,true)
  for(const x of [4.951,15.136])e.bar(x-.406,x+.406,.268,5.25,white,1.635,7.98)
  e.bar(5.31,14.74,-.911,.579,0xd2cfc6,9.386,.015)
  for(let i=0;i<3;i++)e.bar(5.3,14.789,-.54,.539-i*.149,0xcfcdc8,.419,9.289+i*.414,milk)
  for(const z of [114.917,127.431])topiary(s,41.934,z)
  k.flush('Dao Yuan · shield, entry and rooftop pergola')
}

export function daoForecourt(k){
  const s=site(k,lowerGrid,55.61),g=site(k)
  s.post(46.723,117.517,27.466,43.316,-3.478,.132,0xaca69e)
  s.patch(45.221,117.517,24.426,43.316,'clay',.153,0xe9d7ce)
  s.patch(38.88,120.494,11.77,.396,'honey',.18)
  s.patch(34.755,116.543,.367,40.766,'honey',.184)
  k.passage('Dao Yuan steps',s.q(18,117.91,-2.74),s.q(23.2,117.91,-2.59),s.q(32.97,117.91,.16),s.q(42,117.91,.168))
  // Two landings and a short tactile warning before the long outside stair.
  for(let j=0;j<18;j++){
    const x=32.708-j*.49-(j>=9?.98:0)
    s.post(x,117.964,.494,13.8,-3.6,.137-j*.158,concrete,0xd7d4cc)
    s.post(x-.169,117.964,.085,13.586,.14-j*.158,.152-j*.158,0xc4a062)
  }
  s.post(28.011,117.964,1.163,13.806,-3.3,-1.153,concrete,0xd1cec6)
  s.post(33.078,117.964,.399,13.831,-3.4,.146,concrete,0xd9d6cc)
  s.patch(33.467,117.964,.538,13.58,'ash',.176,0xf5f4f2)
  for(const z of [110.827,125.063]){
    s.post(28.164,z,10.216,.451,-3.84,.424,0xc4bdb4,white)
    s.panel([23.07,z-.238],[33.26,z-.238],-2.96,.311,'quartz',0xd8d8d9)
    s.panel([23.07,z+.238],[33.26,z+.238],-2.96,.311,'quartz',0xd8d8d9)
    for(let j=0;j<5;j++){
      const u=23.437+j*2.236
      s.post(u,z,.094,.09,.413,1.098,metal)
      if(j===4)continue
      for(let l=0;l<10;l++){
        const a=l/10,b=(l+1)/10,y=t=>1.094-.383*Math.sin(pi*t)
        for(const [d,c] of [[0,0xa43c85],[.119,0xe2b662]]){
          const P=(t,i)=>s.q(u+2.236*t,z,y(t)+i-d)
          k.quad(P(a,0),P(b,0),P(b,-.14),P(a,-.14),c)
        }
      }
    }
  }
  // Wrapped planting terraces rise above the original gate forecourt.
  for(let j=0;j<3;j++){
    const r=10.11-j*3.134,y=-1.407+j*.863
    const P=[[34-r,125.334],...arc(34,128.39,r,r,pi,pi/2,11),[46.298,128.39+r]]
    for(let i=0;i<P.length-1;i++){
      s.kerb(P[i],P[i+1],3.35,-4.01,y,0x9a938b)
      s.kerb(P[i],P[i+1],3.193,y-.113,y+.568,j%2?0x827f37:0x613534)
    }
    s.path(P,3.21,'hedge',y+.579,false,j%2?0xa7b56a:0x985778)
  }
  g.patch(17.87,117.95,11.48,13.74,'clay',.205)
  g.patch(47.65,148.746,54.089,12.286,'granite',.118)
  g.patch(33.71,141.18,24.511,4.387,'terrazzo',.142)
  for(let i=0;i<5;i++){
    g.tree(47.196+5.34*i,150.11+Math.cos(i)*2,3.13+i*.34,i===2?.021:.173+i*.11)
    g.tree(54.686+6.31*i,143.3,3.813,.46+i*.067)
  }
  for(let j=0;j<7;j++){
    const x=25.678+j*3.223
    g.post(x,141.256,.09,.093,.134,1.11,metal)
    if(j>0)g.kerb([x-3.223,141.256],[x,141.256],.055,.972,1.051,metal)
  }
  k.flush('Dao Yuan · terrace, welcome festoons and curved planting beds')
}
