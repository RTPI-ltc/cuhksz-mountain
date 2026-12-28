// C103 activity photographs and the separate C105 visit (81098632).
// The walnut partition is fully extended in both the tour and the stills.
import {pi,signs} from './site.js'
import {closedLeaf} from './minerva-thresholds.js'
import {edge,frame,milk,metal} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {column} from './spatial.js'
import {pot} from './sports-fixtures.js'
import {craftShelves,fabric} from './minerva-crafts.js'
import {bay,meetingChair,curtain,cassette,height as H} from './minerva-fit.js'
import {tv,counterTable,pine} from './north-rooms.js'
const x=-6.121,t=4.034,X=10.234,D=5.859
const coffee=0xb87a45,chrome=0xc4c4bc,mustard=0xd4b537

function track(g){
  const f=room(g,t,0),{post}=f,H=3.62
  post(0,-D*.5,.188,D,H-.106,H+.143,white,white,0,true)
  post(0,-D*.5,.157,D,H-.128,H-.101,frame,frame,0,true)
  post(0,-D*.5,.141,D,.026,H-.126,0x5d4630)
  post(0,-.348,.327,.606,.006,H+.002,white)
  post(0,-D+.219,.318,.384,.006,H+.005,white)
  const lo=.649,b=(D-.441-lo)/6
  for(let j=0;j<6;j++){
    const z=-lo-(j+.5)*b
    post(0,z,.176,b-.014,.042,H-.138,j%2?0xd8b578:0xdfbd80)
    for(const i of signs){
      post(.094*i,z,.012,b-.003,.024,.046,0x655242)
      if(j===0)post(.103*i,z+.269,.022,.032,.926,.993,frame)
    }
  }
  // Only the closed leaf and its dark badge can be identified from C104.
  closedLeaf(edge(g,[0,0],[X,0]),3.403,true)
}

function snapped(e,u,v,h,z){
  for(let j=0;j<11;j++){
    const m=u+(v-u)*(.172+(j*43%13)/18),y=h+.094*j
    const a=(j%3-1)*.146,r=.108
    const f=e.l
    const facet=(w,b,off,c,z)=>{
      const p=(x,t)=>f.q(m+x*Math.cos(a)-t*Math.sin(a),z,y+off+x*Math.sin(a)+t*Math.cos(a))
      f.k.quad(p(-w,-b),p(w,-b),p(w,b),p(-w,b),c)
    }
    const d=z+.003*(j%3)
    facet(r,.081,0,milk,d)
    facet(r*.883,.062,.006,[0x4a7874,0x7b5543,0x3c5268,0x923522][j%4],d+.001)
    facet(.053,.017,.004,j%2?0xdbc791:0x83685e,d+.002)
    facet(.009,.009,.07,j%3?0x92371c:0x26211f,d+.004)
  }
}
function meeting(g,glass){
  const f=room(g,x,0),{q,post,k}=f,W=t-x
  const {left,entry}=bay(f,glass,W,D,1.131-x,'C103','会议室',null,
    [[.657,W-.955]],{floor:'blondeOak',rightOpen:true})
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
  entry.bar(W-5.445,W-.956,.096,.964,c,.468,.031)
  entry.bar(W-5.507,W-.911,.949,1.013,coffee,.529,.021)
  for(let i=0;i<7;i++)entry.bar(W-5.324+i*.584,W-5.308+i*.584,.155,.874,0x8f5f3c,.019,.494)
  for(let j=0;j<3;j++){
    const x=W-5.417+j*.16,h=1.374+j*.568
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
  const f=room(g,t,0),{q,k,post}=f,W=X-t,H=3.525
  const {entry,right}=bay(f,glass,W,D,1.306,'C105','艺术工作室',null,
    [[.677,W-.622]],{floor:'blondeOak',leftOpen:true,h:H,gallery:true})
  curtain(f,W*.5,-5.381,W-.872,H-.086,0x43151a)
  const cloth=0x381519
  curtain(right.l,1.015,.125,1.899,H-.097,cloth)
  curtain(right.l,4.257,.125,2.254,H-.095,cloth)
  post(.041,-D*.5,.115,D,3.391,H+.023,white)
  for(let i=0;i<5;i++)for(const v of [-.852,-4.577]){
    const u=.804+i*1.115
    column(f,u,v,.057,H-.041,H,0xfff9e1,8)
    f.diffuser(u,v,H-.071,.146,.146,3.489,H-.26,.947)
  }
  for(const i of [1.154,2.665,3.398,4.831])column(f,i,-1.892,.068,H-.041,H,0xfff9ed,9)
  cassette(f,3.529,-2.634,H)
  // The bare wall behind the mobile screen runs between two curtains.
  right.bar(2.141,2.902,2.079,H-.06,0xdedbd2,.229,.007)
  right.bar(1.923,3.286,.787,2.085,coffee,.056,.098)
  snapped(right,1.984,2.616,.922,.161)
  tv(right.l,3.401,.525,1.385,1.471,0,true)
  entry.bar(.273,W-2.103,.116,2.166,coffee,.057)
  snapped(entry,W-2.867,W-2.155,1.109,.061)
  craftShelves(f)
  post(2.548,-.345,.513,.441,.041,.453,0xcfc9bf)
  post(2.548,-.345,.537,.463,.446,.521,white)
  post(2.333,-.152,.282,.082,1.752,1.873,0x4c382a)
  post(2.333,-.198,.224,.021,1.776,1.835,0x211f22)
  // Two tables share a green cover in the VR. The college album
  // shows the separate white tops and the chair bases below.
  const xc=3.108,zc=-3.501
  fabric(f,xc,zc)
  post(xc,zc,3.112,1.19,.746,.769,0x075246)
  for(const i of signs){
    post(xc+i*1.552,zc,.026,1.197,.216,.762,0x094239)
    post(xc,zc+i*.591,3.109,.027,.214,.764,0x0b463b)
    for(let j=0;j<12;j++)post(xc-1.478+j*.272,zc+i*.606,.038,.016,.217,.741,0x0b4139)
    meetingChair(f,1.066,zc+i*.379,pi/2)
  }
  for(let j=0;j<2;j++){
    const z=zc+(j-.5)*.595
    post(xc,z,3.116,.585,.712,.745,white,white,0,true)
    for(const p of signs){
      const u=xc+p*1.407
      post(u,z,.066,.062,.155,.738,chrome)
      post(u,z,.078,.539,.092,.164,metal)
      for(const i of signs)post(u,z+.201*i,.091,.068,.021,.117,frame)
    }
    for(let i=0;i<4;i++)meetingChair(f,1.95+i*.775,z+.71*(2*j-1),j?0:pi)
  }
  k.passage('Minerva · C105 threshold and cabinet',q(1.306,-1.12),q(1.393,-1.761),q(4.791,-1.64))
  k.passage('Minerva · C105 beside screen',q(4.791,-1.64),q(4.973,-2.432))
}
export function minervaArts(s,glass){
  meeting(s,glass)
  workshop(s,glass)
  track(s)
  s.k.flush('Minerva · north meeting and arts, C103 to C105')
}
