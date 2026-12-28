// Shaw D308. The treadmill bay is flanked by two different openings.
// Mats begin past the left jamb (97l). The yellow floor continues past
// the folded divider on the water-dispenser side (97r).
import {pi,signs} from './site.js'
import {edge,frame,metal} from './envelope.js'
import {room,white,black,partition,ceiling} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {chair} from './hall-furniture.js'
import {ball,analogClock} from './sports-fixtures.js'
import {mirror} from './training.js'
import {glassPair} from './passage-doors.js'
import {treadmill} from './fitness.js'
import {elliptical,incline,pulley,bench,barbell} from './service-training.js'
import {curtain} from './minerva-fit.js'

const H=3.365,amber=0xba8945,cream=0xd0c798,silver=0xb8b8b6,navy=0x394966
function dispenser(s,x,z){
  const g=room(s,x,z,0,.024)
  g.post(0,0,.333,.324,.018,.972,0xc9c9c5)
  g.post(0,.077,.346,.198,.131,.438,white)
  g.post(0,.156,.282,.049,.485,.807,metal)
  g.post(0,.185,.311,.076,.441,.49,white)
  for(const i of signs)g.post(.065*i,.195,.029,.062,.661,.776,i===1?0x4c77bc:0xca5138)
  column(g,0,.014,.131,.964,1.431,0x7ea6c1,12)
  for(const u of [.015,.36])column(g,0,.014,.136,.976+u,1.006+u,0xb0c8da,12)
  g.post(0,.131,.168,.019,1.069,1.232,0xbad4dc)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const u=.548+i*.298,h=.041+.448*j
    column(g,u,0,.13,h,h+.354,0x4a698e,10)
    column(g,u,0,.133,h+.046,h+.101,0x84a3c2,10)
    column(g,u,0,.052,h+.352,h+.419,0x345175,8)
    g.post(u,0,.289,.276,h+.419,h+.441,metal)
  }
  column(g,-.269,.197,.146,.018,.352,0x898982,9,.171)
  column(g,-.269,.197,.149,.344,.372,0x33403b,9)
}
function reception(s){
  // A short inspection desk faces across the entry in 97b.
  const {post}=s
  post(1.708,2.139,.617,1.422,.695,.748,0x97613b,0xd0a370)
  for(const i of signs)for(const j of signs)post(1.708+i*.201,2.139+j*.636,.046,.052,.017,.704,0x595662)
  post(1.712,2.631,.282,.294,.748,.774,white)
  post(1.657,2.655,.102,.122,.774,.883,metal)
  post(1.782,1.912,.293,.213,.749,.764,ivory)
  post(1.769,1.949,.043,.186,.764,.773,0x244676)
  column(s,1.849,1.662,.053,.749,.941,0x957040,9)
  chair(s,2.369,2.34,-pi/2,metal)
}

const ivory=0xefece3
function matRoom(s){
  const {post}=s
  post(8.638,4.181,10.058,6.401,.026,.061,black,0x444746)
  s.patch(8.641,4.181,10.049,6.397,'charcoal',.064,0xf7fbfa)
  for(let i=0;i<11;i++)post(3.665+i*.973,4.17,.017,6.347,.063,.069,0x212625)
  const e=edge(s,[13.716,7.396],[13.716,1.032])
  mirror(e,.054,6.265,3.165)
  const g=room(s,0,0,0,.065)
  const a=edge(g,[3.803,1.123],[13.62,1.123])
  mirror(a,.131,9.782,2.974)
  for(const x of [5.137,7.241,9.139])incline(room(g,x,6.152,pi),x>7?.869:.548,navy)
  for(const x of [5.419,7.199,9.442])pulley(room(g,x,1.869))
  const b=room(g,11.796,2.324)
  bench(b)
  barbell(b,0,-.183,1.273,.048,.644,.189,2)
  for(let i=0;i<3;i++){
    const u=12.753,v=6.737,h=.378+i*.724
    ball(g,u,v,h,.332,[0x8aac41,0x8b57a8,0x377cc5][i])
    post(u,v,h>1?.815:.835,.776,h-.267,h-.221,silver)
  }
  for(const i of signs)post(12.753+i*.364,7.057,.058,.055,.074,2.514,frame)
  for(const z of [5.116,5.774]){
    column(g,12.587,z,.083,.002,.747,metal,7)
    for(const i of signs)column(g,12.587,z+i*.152,.162,.022,.197,black,9)
  }
  ceiling(s,8.665,4.209,10.093,6.512,H)
  s.k.passage('Shaw D · weight area',g.q(3.737,4.083,.018),g.q(11.165,4.221,.015))
}
export function conditioning(s,p,panels){
  const {post,k,q}=s
  post(2.473,4.23,22.43,6.578,.003,.025,0xc4a468,0xe8cd93)
  const front=partition(s,p,[13.627,.954],[-8.767,.954],H,
    [[13.505,1.416,'',glassPair('Shaw D308',90,{frame,radius:1.846})]],false,2.445)
  front.bar(13.123,13.887,2.511,2.675,0xe0ddd9,.052,-.016)
  front.sign(13.142,13.868,2.52,2.667,'D308   健身房','',{fg:'#503c51'},.055)
  const left=-3.107,right=3.642
  for(const [x,z,Z] of [[left,2.437,5.478],[right,2.274,5.905]]){
    post(x,(z+.947)/2,.183,z-.947,.021,H,white)
    post(x,(7.487+Z)/2,.184,7.487-Z,.021,H,white)
    post(x,(z+Z)/2,.183,Z-z,3.353,H,white,white,0,true)
  }
  for(let j=0;j<5;j++){
    const v=5.381+.069*j
    post(left,v,.668,.057,.046,3.322,j%2?0xe1d6b2:0xd4c498)
    post(left+.331,v,.019,.055,.046,3.322,j%2?0x545352:0xe5dbbd)
  }
  dispenser(s,-2.762,1.953)
  reception(s)
  post(-1.837,1.13,.072,.077,.051,H,0xb3312a)
  for(const x of [-2.138,2.808])pulley(room(s,x,1.977,0,.035))
  for(const [a,b] of [[-3.123,-2.327],[-1.383,2.063],[2.617,3.587]])post((a+b)/2,7.311,b-a,.081,.025,3.174,white)
  for(const [x,w] of [[-2.756,.778],[.321,3.477],[3.124,.934]])curtain(s,x,7.215,w,3.096,cream,.823)
  post(.219,7.441,6.867,.231,3.083,H,white)
  post(.219,7.361,6.831,.173,.023,1.343,white)
  for(const x of [-2.311,-1.374,2.056,2.622])post(x,7.259,.071,.182,1.26,3.139,frame)
  for(const [a,b] of [[-2.311,-1.374],[2.056,2.622]]){
    post((a+b)/2,7.341,b-a,.063,1.289,3.19,0xdce9ee)
    post((a+b)/2,7.237,b-a,.109,3.089,3.164,frame)
  }
  post(.219,7.159,6.819,.126,3.028,3.077,silver)
  const g=room(s,.3,6.065,pi,.028)
  for(let i=-3;i<3;i++){
    const x=(i+.5)*.934
    treadmill(g,x,0)
    g.post(x,-.471,.519,.217,1.317,1.495,black)
    g.post(x,-.35,.342,.048,1.346,1.454,0x314656)
    for(const j of signs){
      const u=x+j*.328
      beam(g.k,g.q(u,-.456,1.235),g.q(u,.167,1.118),.043,.049,black)
      beam(g.k,g.q(u,-.427,1.243),g.q(x+j*.158,-.435,1.451),.053,.055,black)
      g.post(x+j*.305,.042,.014,1.505,.206,.218,0xbfad57)
    }
    g.post(x,-.445,.059,.019,1.147,1.172,0xca3128)
    for(let j=-1;j<=1;j++)g.post(x+j*.079,-.446,.033,.036,1.27,1.292,0x7fa796)
  }
  panels(s,.281,4.214,6.785,6.567,[[2,2],[7,2],[2,7],[7,7]],[5,4],[4,6],H)
  const c=edge(s,[3.54,5.845],[3.54,7.401])
  analogClock(c,.253,2.512,.223)
  c.bar(.387,1.106,1.853,1.948,amber,.066,.021)
  for(let j=0;j<4;j++)c.bar(.494+.162*j,.534+.162*j,1.807,1.912,black,.095,.056)
  ceiling(s,-5.937,4.209,5.55,6.51,H)
  for(let i=0;i<4;i++)elliptical(room(s,-4.151-i*1.121,6.219,pi,.029),0)
  for(const x of [-4.472,-6.293,-7.816])pulley(room(s,x,1.972,0,.025))
  const end=edge(s,[-8.663,1.393],[-8.663,7.323])
  end.bar(.128,5.799,.016,.121,metal,.059,-.019)
  end.bar(2.304,2.974,1.732,2.216,navy,.038,-.021)
  matRoom(s)
  k.passage('Shaw D · cardio',q(-7.737,4.016,.032),q(3.74,4.033,.069))
}
