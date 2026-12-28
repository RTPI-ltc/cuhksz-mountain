// VR 193 b and r. The staff stop has a tall purple display with a
// yellow return, a separate notice and three runs of retractable belts.
import {edge,metal} from './envelope.js'
import {column,beam} from './spatial.js'
import {site,signs,pi} from './site.js'
import {spray} from './horticulture.js'
import {randomStream} from './random.js'

const plum=0x7e2e63,marigold=0xe2a739,iron=0x3c373a
export function busInformation(g){
  const k=g.k
  const box=site(k,[...g.p(33.467,-17.104),g.angle-.573],g.y(33.467,-17.104))
  const {post}=box
  post(0,0,1.019,.375,.222,2.694,marigold)
  post(0,0,1.12,.531,.179,.302,iron)
  const e=edge(box,[-.511,0],[.511,0])
  e.panel(.019,1.003,.871,2.714,plum,.206)
  e.panel(.047,.989,1.087,2.392,0x352332,.223)
  e.panel(.092,.938,1.129,2.344,0x7190a0,.236)
  e.sign(.037,.987,2.412,2.64,'教职员宿舍站','',{fg:'#ffedc8'},.241)
  // Colours and the split panels are visible. The reference does not
  // resolve the timetable. The bars intentionally carry no times.
  for(let n=0;n<8;n++){
    const y=1.166+.127*n
    e.panel(.126,.891,y,y+.11,n%2?0xadc6cb:0xb6c8d5,.244)
    e.panel(.161,.237,y+.023,y+.09,n%3?0x5374a7:0x754880,.251)
    for(const x of [.287,.53,.756])e.panel(x,x+.103,y+.047,y+.065,iron,.253)
  }
  k.triangle(box.q(-.49,.209,.879),box.q(.49,.209,.879),box.q(.021,.209,.561),plum)
  e.sign(.293,.72,.766,.957,'校巴','SHUTTLE',{fg:'#fff4ce'},.238)
  e.bar(.264,.697,2.634,2.759,plum,.339,-.171)
  e.panel(.789,.884,2.605,2.703,0x26252e,.262)
  for(const x of [-1.529,-.872])post(x,.04,.036,.043,.226,2.044,metal)
  post(-1.203,.038,.786,.075,.982,2.168,plum)
  box.sign([-1.55,.086],[-.852,.086],1.893,2.128,'候车区','',{fg:'#f8f3ee'})
  for(let i=0;i<7;i++){
    post(-1.222,.084,i%3?.472:.57,.012,1.146+i*.1,1.163+i*.1,0xc3b5c6)
  }
  const rear=edge(box,[.507,0],[-.507,0])
  rear.panel(.028,.986,.498,2.72,plum,.203)
  rear.sign(.125,.889,1.53,2.3,'校巴','SHUTTLE',{fg:'#fdf5d1'},.216)
  for(let j=0;j<3;j++){
    const z=-10.67-j*1.37
    for(let i=0;i<=6;i++){
      const x=19.624+i*2.116
      column(g,x,z,.033,.248,1.176,iron,8)
      column(g,x,z,.166,.211,.29,iron,12,.117,true)
      column(g,x,z,.053,1.106,1.189,iron,8)
      if(i<6)g.post(x+1.058,z,2.117,.019,1.087,1.144,0xb02443)
    }
  }
}

export function grassNotice(g){
  const k=g.k
  const a=site(k,[...g.p(44.945,-8.408),g.angle+.931],g.y(44.945,-8.408))
  const e=edge(a,[-.386,0],[.386,0])
  e.bar(0,.772,.171,1.034,0x804329,.149,-.069)
  for(const i of signs)a.post(i*.377,0,.014,.156,.164,1.065,0x98502e)
  e.panel(.014,.509,.172,1.042,0x923130,.091)
  e.panel(.508,.763,.189,1.045,0x9a6942,.094)
  // The metal sign has a cut-out frond on the red side. Preserve
  // the six vertical positions without treating blurred text as a quote.
  for(let j=0;j<6;j++)e.l.sign([.558,.117],[.712,.117],.903-.125*j,1.014-.125*j,
    Array.from('走路不看手机')[j],'',{fg:'#fff4e2',serif:true})
  const q=(x,y)=>e.l.q(x,.113,y)
  for(let i=0;i<5;i++)for(const v of signs){
    const x=.251,y=i*.121+.284
    k.quad(q(x,y),q(x+.106*v,y+.058),q(x+.195*v,y+.203),q(x+.063*v,y+.124),0x689347)
  }
  beam(k,q(.254,.204),q(.252,.93),.018,.016,0x637a34)
}

export function lawnCanopy(s){
  const r=randomStream(193055)
  for(const [x,v,R,h] of [[32.96,16.26,4.021,7.79],[39.861,16.81,4.93,8.71],[47.541,16.44,5.27,8.214],[53.683,17.069,3.879,8.02]]){
    const {k,q}=s
    const tone=[0x254527,0x2f5823,0x427533,0x638446,0x668945]
    beam(k,q(x,v,.217),q(x+.14,v,3.174),.272,.268,0x534034,.202,.18)
    for(let i=0;i<9;i++){
      const angle=i*2.399+r()*.26,L=(i?.678:0)*R
      const a=Math.cos(angle),b=Math.sin(angle)
      const P=[x+a*L,v+b*L,h+(r()-.5)*2.13-(i?1.633:0)]
      const split=[x+.15+a*L*.323,v+b*L*.334,P[2]*.714]
      beam(k,q(x+.14,v,3.072),q(...split),.122,.106,0x513d32,.067,.071)
      beam(k,q(...split),q(...P),.071,.068,0x513d32,.026,.024)
      for(let j=0;j<15;j++){
        const t=j*2.412+i,off=R*.456*r(),u=P[0]+off*Math.cos(t),z=P[1]+off*Math.sin(t)
        const y=P[2]+2.16*(r()-.419),shade=Math.min(4,Math.max(0,Math.floor((y-h)*.91+2.386+r()*1.6)))
        spray(s,u,z,y,1.78+r()*1.318,1.474+r()*.903,tone[shade],t*2.11,r()*pi*.447)
      }
    }
  }
}
