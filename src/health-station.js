// Lower campus community health station, public lobby and forecourt.
// VR 136 faces the reception desk. VR 137 looks back from the road.
// Interior extents and the return behind the reception are estimates.
import {site,pi,signs,arc} from './site.js'
import {edge,metal,frame,milk,concrete} from './envelope.js'
import {column} from './spatial.js'
import {pivot} from './teaching-halls.js'
import {cycad} from './palms.js'

const ivory=0xf0e8d6,stone=0xd4cec1,plum=0x902369,teal=0x148477,steel=0x49494d
const cx=24.647,z=8.362
function entrance(s,panes){
  const {post,k}=s
  const f=edge(s,[4.433,z],[31.517,z])
  const x=cx-4.433
  // Frosted lower band and narrow upper lights. Keep the waiting room
  // continuous with the doorway behind the low kick plate.
  for(const [a,b] of [[0,x-.966],[x+.966,f.w]]){
    const n=Math.round((b-a)/1.055)
    for(let j=0;j<n;j++){
      const l=a+(b-a)*j/n,r=a+(b-a)*(j+1)/n
      const shade=j%3?0x9bb0bc:0xb5c2c8
      f.bar(l+.014,r-.014,.009,2.419,shade,.073,-.036)
      f.pane(l+.037,r-.037,2.467,3.677,0xe8eff3,.034,1,1)
      f.bar(l-.038,l+.042,.013,3.793,frame,.176,-.071)
    }
    f.bar(b-.048,b+.046,.009,3.772,frame,.181,-.072)
    for(const y of [.046,2.363])f.bar(a,b,y,y+.104,steel,.191,-.099)
  }
  pivot(site(k,[...s.p(cx,z+.117),s.angle+pi],s.y(cx,z)+.033),panes)
  f.bar(.02,f.w-.02,3.661,5.274,stone,.344,-.184)
  f.panel(.012,f.w-.018,3.677,5.247,'terrazza',.179,0xe7e1da)
  f.bar(x-.982,x+.982,3.305,3.703,steel,.247,-.103)
  f.bar(x-2.772,x+2.774,2.796,3.638,0x4d355d,.155,.122)
  const a=x-2.712
  // Original drawing of the round station marker and two lines of type.
  f.panel(a,a+5.428,2.829,3.602,0x643980,.289)
  const px=a+.429
  for(const [r,c,d] of [[.313,0xf0f2ef,.301],[.282,0x643980,.307],[.229,0xb8e8d2,.312]]){
    for(let i=0;i<18;i++){
      const p=j=>f.l.q(px+Math.cos(j*pi/9)*r,d,3.218+Math.sin(j*pi/9)*r)
      k.triangle(f.l.q(px,d,3.218),p(i),p(i+1),c)
    }
  }
  f.panel(px-.043,px+.046,3.08,3.364,0x316354,.319)
  f.panel(px-.141,px+.14,3.185,3.271,0x316354,.319)
  const dye={fg:'#f7f2ff'}
  f.sign(a+.816,a+2.917,3.032,3.536,'香港中文大学（深圳）','附 属 第 二 医 院',dye,.304)
  f.sign(a+2.94,a+5.327,3.075,3.55,'社区健康服务站','',dye,.305)
  f.sign(a+.815,a+5.369,2.883,3.031,'THE SECOND AFFILIATED HOSPITAL   ·   CUHK-SHENZHEN   COMMUNITY HEALTH SERVICE STATION','',dye,.309)
  f.bar(x-2.367,x-1.897,.017,2.674,concrete,.227,-.086)
  f.sign(x-2.301,x-1.954,.647,2.461,'社区健康服务站','',{vertical:true,bg:'#b8a477',fg:'#322928'},.161)
  for(const n of signs)post(cx+n*1.094,z+.252,.077,.079,.034,2.773,metal)
  s.patch(cx,z+.373,1.576,.147,0xe7bf44,.079)
  s.patch(cx,z-.817,1.731,1.403,'ash',.082,0x818286)
  // Two small planted cuts and the long limestone return above the entry.
  post(31.503,7.38,.287,2.061,-.276,5.298,ivory)
  for(let i=0;i<2;i++){
    const x=28.729+i*1.712
    s.base(arc(x,9.244,1.428,.833,0,2*pi,17),-.013,.072,0x687243)
    s.tree(x,9.251,1.446,.497,3,.076)
  }
}

function sofa(s,x,v){
  const {post}=s,c=0xf4dcaa
  post(x,v,2.728,.833,.065,.278,0x987b58,c)
  post(x,v+.361,2.683,.184,.217,1.001,0xe2bf8d,c)
  for(const m of signs)post(x+1.267*m,v,.179,.774,.209,.726,0xe7cd98,c)
  for(let j=0;j<3;j++){
    const u=x+.776*(j-1)
    post(u,v-.056,.756,.663,.261,.438,c,0xffebbc)
    for(let i=0;i<3;i++)post(u+.222*(i-1),v+.244,.217,.091,.435,.972,c)
  }
  for(let j=0;j<2;j++)for(let i=0;i<10;i++)post(x-1.016+i*.222,v+.198,.022,.025,.562+j*.218,.595+j*.218,0xb29977)
}

function reception(s){
  const {k,post,patch,q}=s
  patch(23.843,3.834,15.206,8.897,'polished',.061,0xffde9e)
  patch(24.669,-3.737,2.351,6.279,'polished',.065,0xf7dea9)
  post(23.864,3.918,15.32,8.894,3.404,3.537,ivory,milk,0,true)
  post(24.667,-3.701,2.364,6.512,3.402,3.527,stone,milk,0,true)
  post(31.374,3.317,.266,9.948,-.252,4.977,ivory)
  post(16.262,3.923,.234,8.879,-.123,4.849,ivory)
  post(19.848,-.537,7.687,.198,-.038,4.98,milk)
  post(28.608,3.372,5.462,.209,-.081,4.937,ivory)
  post(25.927,-1.779,.202,10.462,-.02,4.913,ivory)
  post(23.538,-3.588,.216,6.698,-.041,4.948,ivory)
  for(const u of [16.4,23.38])post(u,.816,.211,2.89,-.063,3.841,milk)
  const desk=edge(s,[16.341,2.173],[23.524,2.173])
  desk.bar(0,desk.w,.053,1.041,ivory,.221,-.184)
  desk.bar(0,desk.w,2.385,3.465,ivory,.19,-.19)
  desk.bar(0,desk.w,1.012,1.089,stone,.438,-.111)
  desk.bar(.021,desk.w-.022,.021,.18,0x522426,.067,.019)
  for(const u of [.028,3.511,6.981])desk.bar(u,u+.157,.591,2.577,milk,.106,-.088)
  for(let i=0;i<2;i++){
    const a=.212+i*3.516
    desk.panel(a,a+3.205,1.117,2.386,0x788384,-.367)
    desk.panel(a,a+3.21,1.665,1.904,plum,.024)
    desk.sign(a+.028,a+3.166,1.679,1.895,i?'登记／收费　Reception':'药房　Pharmacy','',{fg:'#fff3fb'},.053)
    desk.panel(a+.346,a+2.817,.293,.813,teal,.078)
    for(let j=0;j<5;j++)desk.panel(a+.398,a+2.754-(j%2)*.574,.394+.063*j,.41+.063*j,milk,.083)
    for(let j=0;j<3;j++){
      const u=a+.391+j*.937
      desk.bar(u,u+.712,1.178,1.611,j===1?0x27242c:0xebe8e5,.078,-.306)
      desk.panel(u+.076,u+.664,1.464,1.497,j===1?0x9cabbf:teal,-.224)
    }
    desk.bar(a+1.579,a+1.629,1.063,2.393,metal,.147,-.094)
  }
  for(const x of [18.138,21.757])sofa(s,x,6.979)
  for(const x of [16.624,23.516,29.337]){
    column(s,x,7.592,.191,.063,.576,milk,10,.243)
    cycad(s,x,7.592,.577,2,.728)
  }
  // Self-service kiosks to the right of the entrance.
  for(let i=0;i<2;i++){
    const x=27.629+i*1.278
    post(x,7.836,.792,.646,.069,1.065,ivory)
    post(x,7.948,.802,.371,1,1.753,ivory)
    post(x,7.723,.67,.111,1.134,1.592,i?0x476286:0x252333)
    post(x,7.467,.428,.056,.858,.912,teal)
    post(x,7.787,.902,.836,.936,.994,milk)
  }
  post(27.407,6.971,.375,.376,.489,.531,0x35366e)
  column(s,27.407,6.971,.051,.074,.491,metal,8)
  post(26.251,7.927,.539,.61,.062,2.061,ivory)
  for(let j=0;j<4;j++){
    post(26.462+j*1.109,3.509,1.037,.034,.919,1.835,0xc4d9cd)
    post(26.462+j*1.109,3.546,1.017,.038,1.737,1.864,teal)
    for(let i=0;i<6;i++)post(26.442+j*1.109,3.544,(i%3)*.076+.664,.008,1.218+i*.071,1.24+i*.071,0x7b9da0)
  }
  for(let j=0;j<3;j++)post(26.457+j*.386,3.808,.341,.386,.066,.723,[0x237553,0x2d4a78,0xc47a31][j])
  // The walk ends in the public hall. No attempt to model consulting rooms.
  const side=edge(s,[25.814,-4.456],[25.814,3.21])
  side.sign(4.381,5.437,1.782,2.111,'候诊区','WAITING AREA',{bg:'#366f61',fg:'#f9f5e9'},.079)
  const back=edge(s,[23.664,-4.647],[25.633,-4.647])
  back.panel(.114,1.859,1.021,1.919,0xc9dfd8)
  back.sign(.124,1.846,1.687,1.946,'健康教育','',{bg:'#37826e',fg:'#f9f8e3'},.071)
  post(24.657,-4.74,2.467,.167,.052,3.522,milk)
  for(let i=0;i<3;i++)post(25.812,2.489-2.637*i,.101,1.246,.061,2.346,0x92563a)
  for(const u of [17.87,20.87,24.452,27.391,30.128]){
    for(let j=0;j<3;j++){
      const v=1.613+j*2.667
      post(u,v,.692,.716,3.341,3.42,metal,milk,0,true)
      s.diffuser(u,v,3.339,.624,.647,4.613,3.328,1.41)
    }
  }
  for(const v of [-1.561,-3.651])s.diffuser(24.593,v,3.395,.699,.721,3.277,3.347,.937)
  k.passage('Community health station · lobby',q(cx,11.134,.037),q(cx,7.483,.067),q(cx,3.547,.069),q(22.037,3.548,.064))
}

function barricade(s,x,v){
  const {post}=s
  for(const m of signs){
    post(x+m*.956,v,.033,.041,.048,1.141,metal)
    post(x+m*.956,v,.048,.667,.054,.113,metal)
  }
  for(const y of [.286,1.092])post(x,v,1.914,.028,y,y+.041,metal)
  for(let j=0;j<6;j++)post(x-.679+j*.271,v,.022,.024,.289,1.116,metal)
  post(x,v,.652,.078,.671,.922,0xddcabc)
  s.sign([x-.311,v+.047],[x+.311,v+.047],.689,.91,'请勿停车','',{fg:'#452b32'})
}

export function healthStation(s,panes){
  entrance(s,panes)
  reception(s)
  for(const x of [20.51,29.021])barricade(s,x,11.305)
  s.patch(24.372,11.672,15.62,.084,0xf6eee0,.079)
  s.base(arc(19.842,11.701,.327,.323,0,2*pi,18),.061,.107,0xbf933a)
  s.base(arc(19.842,11.701,.286,.288,0,2*pi,18),.099,.115,0x403d3b)
  // Vertical frames over the public gallery, facing the road.
  s.post(24.788,8.251,13.327,.339,9.302,9.699,stone,concrete,0,true)
}
