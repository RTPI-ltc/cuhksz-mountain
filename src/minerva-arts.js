// C103 activity photographs (2023, 2025) and VR 271. The folding wall
// is partly stacked, showing the different finishes of the two rooms.
import {pi,signs} from './site.js'
import {frame,milk,metal} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {column} from './spatial.js'
import {pot} from './sports-fixtures.js'
import {bay,meetingChair,displayCase,curtain,cassette,height as H} from './minerva-fit.js'
import {tv,counterTable,pine} from './north-rooms.js'
const x=-6.121,t=2.318,X=10.234,D=5.859
const coffee=0xb87a45,chrome=0xc4c4bc,mustard=0xd4b537

function track(g){
  const f=room(g,t,0),{post,q,k}=f
  post(0,-D*.5,.192,D,H-.107,H+.021,0xe9e4d8,white,0,true)
  post(0,-D*.5,.048,D,H-.128,H-.102,frame,frame,0,true)
  for(const j of signs){
    const z=j===1?-.163:-D+.163
    post(0,z,.166,.298,0,H,0xf2e7d9)
    // The folded leaves rest against both jambs, off the floor line.
    for(let i=0;i<4;i++){
      const a=(i%2?.31:-.31)*j,b=z-(.266+i*.239)*j
      post(0,b,.746,.072,.047,H-.137,0xddbc85,pine,a)
      for(const u of signs)post(.356*u*Math.cos(a),b+.356*u*Math.sin(a),.026,.083,.057,H-.139,0x95764e,pine,a)
      post(0,b,.751,.084,.046,.095,0x635b54,metal,a)
    }
  }
  k.passage('Minerva · C103 to C105 through folded wall',q(-1.329,-D/2),q(1.334,-D/2))
}

function snapped(e,u,v,h=.784){
  for(let j=0;j<11;j++){
    const m=u+(v-u)*(.172+(j*43%13)/18),y=h+.141*j
    const a=(j%3-1)*.131,r=.135
    const f=e.l
    const facet=(w,b,off,c,z)=>{
      const p=(x,t)=>f.q(m+x*Math.cos(a)-t*Math.sin(a),z,y+off+x*Math.sin(a)+t*Math.cos(a))
      f.k.quad(p(-w,-b),p(w,-b),p(w,b),p(-w,b),c)
    }
    facet(r,.104,0,milk,.187+j*.005)
    facet(r*.881,.079,.011,[0x698c8a,0x907774,0x52697d,0xa06246][j%4],.19+j*.005)
    facet(.066,.019,.012,0xd6bc97,.192+j*.005)
  }
}
function meeting(g,glass){
  const f=room(g,x,0),{q,post,k}=f,W=t-x
  const {left,entry}=bay(f,glass,W,D,1.131-x,'C103','会议室',null,
    [[.657,7.481]],{floor:'blondeOak',rightOpen:true})
  curtain(f,W*.5,-D+.173,W-.816)
  cassette(f,W*.5,-2.898)
  const w=left.w
  left.bar(.176,w-.187,.113,H-.018,0x795541,.117)
  for(let j=0;j<45;j++){
    const a=.195+j*(w-.413)/45
    left.bar(a,a+.101,.13,H-.02,0xa76f46,.088,.092)
  }
  left.bar(1.628,4.193,1.015,2.488,0x915a2b,.093,.167)
  left.bar(1.68,4.135,1.061,2.431,mustard,.046,.252)
  for(const z of [-.821,-5.136]){
    for(let i=0;i<5;i++){
      const u=.983+i*1.598
      column(f,u,z,.098,H-.026,H,0xfff7de,8)
      f.diffuser(u,z,H-.058,.198,.198,3.337,3.072,.867)
    }
  }
  for(let i=0;i<3;i++){
    post(.551,-D*.5,.058,4.771,H-.111,H-.054,ink)
    const z=-1.261-i*1.617
    column(f,.546,z,.087,H-.354,H-.089,milk,9)
    f.diffuser(.587,z,H-.369,.182,.148,2.641,2.868,.81)
  }
  pot(f,.729,-D+.741,.951)
  counterTable(f,1.712,-2.946,.718,2.235,.731,white)
  post(1.994,-2.948,.022,1.924,.32,.716,0x654536)
  for(const z of [-3.476,-2.464]){
    meetingChair(f,1.167,z,-pi/2)
    post(1.775,z,.136,.267,.737,.836,milk)
    column(f,1.684,z-.241,.047,.736,.967,0x98b7bb,8)
  }
  const c=0xc28956
  entry.bar(2.994,W-.956,.096,.964,c,.468,.031)
  entry.bar(2.932,W-.911,.949,1.013,coffee,.529,.021)
  for(let i=0;i<7;i++)entry.bar(3.115+i*.584,3.131+i*.584,.155,.874,0x8f5f3c,.019,.494)
  for(let j=0;j<3;j++){
    const x=3.022+j*.16,h=1.374+j*.568
    entry.bar(x,W-.972-j*.256,h,h+.041,c,.295,.018)
    for(let i=0;i<4;i++){
      const t=x+.17+i*.657+j*.178
      entry.bar(t,t+.189,h+.041,h+.281,i%2?0x623a31:milk,.138,.048)
      entry.bar(t+.023,t+.171,h+.067,h+.259,i%3?0x947546:0x3d4642,.017,.18)
    }
    for(let i=0;i<6;i++){
      const t=x+2.43+i*.057
      entry.bar(t,t+.055,h+.044,h+.233+.042*(i%3),i%2?frame:pine,.158,.049)
    }
  }
  for(let i=0;i<4;i++)for(const z of [-4.907,-4.116,-1.854,-1.097])meetingChair(f,3.411+i*1.039,z,pi/2)
  k.passage('Minerva · C103 centre aisle',q(1.131-x,-1.094),q(7.24,-2.903),q(2.546,-2.907))
}

function workshop(g,glass){
  const f=room(g,t,0),{q,k,post}=f,W=X-t
  const {entry,right}=bay(f,glass,W,D,1.269,'C105','艺术工作室',null,
    [[.728,W-.765]],{floor:'blondeOak',leftOpen:true})
  curtain(f,W*.5,-D+.172,W-.963)
  curtain(right.l,1.048,.129,1.941)
  curtain(right.l,4.969,.129,1.664)
  for(let i=0;i<5;i++)for(const v of [-.823,-4.996]){
    const u=.938+i*1.478
    column(f,u,v,.069,H-.041,H,0xfff9e1,8)
    f.diffuser(u,v,H-.071,.168,.168,3.658,H-.26,.93)
  }
  cassette(f,W*.5,-2.97)
  right.bar(1.712,4.259,.115,2.34,coffee,.047,.017)
  snapped(right,1.927,2.712,.716)
  tv(right.l,3.387,.511,1.445,1.811,0,true)
  entry.bar(.319,W-2.259,.118,2.373,coffee,.069)
  snapped(entry,4.18,W-2.213,.566)
  displayCase(f,4.793,-.432,3.348,5,5,pi,{step:.441})
  // The VR visit shows the green table cover. Earlier college photos
  // show the bare pair of white folding tables.
  post(3.791,-2.917,3.818,1.402,.785,.799,0x166253)
  for(const t of signs){
    post(3.791+t*1.904,-2.917,.026,1.409,.612,.798,0x135648)
    post(3.791,-2.917+t*.702,3.824,.025,.61,.798,0x145447)
  }
  for(let j=0;j<2;j++){
    const x=3.791,z=-2.917+(j-.5)*.689
    post(x,z,3.791,.674,.738,.782,white,white,0,true)
    for(const p of signs){
      const u=x+p*1.712
      post(u,z,.068,.069,.155,.742,chrome)
      post(u,z,.078,.622,.092,.164,metal)
      for(const i of signs)post(u,z+.227*i,.091,.068,.021,.117,frame)
    }
    for(let i=0;i<4;i++)meetingChair(f,2.489+i*.851,z+.742*(2*j-1),j?0:pi)
  }
  k.passage('Minerva · C105 table to display case',q(1.269,-1.121),q(1.151,-1.47),q(1.158,-2.908))
  k.passage('Minerva · C105 around worktable',q(1.153,-2.911),q(1.177,-4.887),q(6.156,-4.882),q(6.19,-2.697))
}
export function minervaArts(s,glass){
  meeting(s,glass)
  workshop(s,glass)
  track(s)
  s.k.flush('Minerva · north meeting and arts, C103 to C105')
}
