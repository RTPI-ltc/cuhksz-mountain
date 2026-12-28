// Only the living room is a panorama. The bedroom and washstand keep
// the openings seen in 227l, their unseen ends are approximate.
import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {room} from './community-rooms.js'
import {curtain} from './minerva-fit.js'
import {bolster} from './harmonia-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {portal,ivory,ink,snow,floor,sensor} from './muse-common.js'
import {plain,railWindow} from './muse-study-furniture.js'
const walnut=0x774326,oak=0x93532a,frame=0x574e45
function sideTable(s,x,z,w,d,h,low=true){
  const {post}=s
  post(x,z,w,d,h-.047,h,walnut,oak,0,true)
  for(const i of signs)for(const j of signs)
    post(x+i*(w/2-.035),z+j*(d/2-.035),.058,.058,.018,h-.041,walnut)
  if(low)post(x,z,w-.036,d-.035,.094,.126,walnut)
  else post(x,z,w-.023,d-.032,h-.188,h-.046,walnut)
}
export function chaise(s,x,z,a,w=2.086){
  const t=room(s,x,z,a),{k,q,post}=t
  sideTable(t,0,0,w,.747,.19,false)
  post(0,.306,w,.108,.169,.746,walnut)
  for(const i of signs){
    const u=i*(w/2-.04)
    post(u,-.349,.068,.068,.07,.587,walnut)
    post(u,0,.092,.781,.53,.599,walnut,oak)
    for(let j=0;j<5;j++)post(u,-.256+j*.12,.031,.036,.167,.557,oak)
    for(const [y,v] of [[.314,-.049],[.636,.231]]){
      bolster(t,i*(w/4-.021),v,w/2-.081,y<.41?.618:.182,y,y<.41?.266:.421,0xe0ddd6,y<.41?0:.034)
    }
    for(let j=0;j<9;j++){
      const u=i*(.179+j*(w*.5-.323)/8)
      beam(k,q(u,.137,.543),q(u+.031,.175,.768),.014,.017,0xc0b9b1)
    }
  }
  bolster(t,0,.104,.45,.221,.642,.374,0x776658,.035)
}
function guestChair(s,x,z,a=pi/2){
  const t=room(s,x,z,a),{post,k,q}=t
  sideTable(t,0,0,.464,.472,.431,false)
  for(let j=-2;j<=2;j++)beam(k,q(j*.094,.209,.339),q(j*.094,.29,.942),.047,.046,walnut)
  post(0,.292,.459,.041,.901,.964,oak)
}
function cabinet(s){
  const {post,k,q}=s
  const left=-.788,right=-.337,F=-3.488,B=-1.55
  for(const z of [F,-2.577,B])for(const x of [left,right])
    post(x,z,.048,.057,.018,2.141,walnut)
  for(const y of [.141,.574,1.126,1.621,2.066])post(-.562,-2.518,.538,1.998,y,y+.046,walnut,oak)
  post(left,-2.517,.047,1.953,.178,2.096,0x6a452f)
  post(-.517,-3.367,.541,.174,.182,1.417,walnut)
  for(const v of [-2.645,-2.505])post(-.279,v,.035,.027,.838,1.245,metal)
  const pane=(x,z,X,Z)=>[q(x,z,.177),q(X,Z,.177),q(X,Z,2.066),q(x,z,2.066)]
  const glass=entranceGlass(k,[pane(right+.029,B,right+.029,F),pane(left,B,right,B)],'Muse guest · display cabinet')
  glass.material.opacity=.233
  for(const i of [0,1])post(-.446,-2.169,.117,.257,.622+i*.873,.666+i*.873,ivory)
}
function opening(s,x,l,r,H){
  const {post}=s
  post(x,(l+r)/2,.173,r-l,2.291,H,ivory)
  post(x,(l+r)/2,.226,r-l+.089,2.237,2.332,frame)
  for(const z of [l,r])post(x,z,.223,.063,.015,2.296,frame)
  s.patch(x,(l+r)*.5,.232,r-l,'ash',.021,0x625f58)
  const leaf=l>0?l+.034:r-.065
  post(x-(r-l)/2,leaf,r-l,.064,.027,2.209,0x7d7065)
  post(x-(r-l)+.172,leaf-.087,.235,.088,1.015,1.062,metal)
}
function bedroom(s,F,L,H){
  const {post,q,k}=s,x=-4.923
  floor(s,x,L,F,.345,0xebe6dc,'polished',H)
  plain(s,x,.345,x,F,H)
  plain(s,x,.345,L,.345,H)
  plain(s,x,F,-3.995,F,H)
  railWindow(s,'guest bedroom',-3.995,F,-1.778,F,[.559,1.679],H,.732,1.186)
  plain(s,-1.778,F,L,F,H)
  for(const x of [-3.814,-2.019])curtain(s,x,F+.221,.481,3.237,0xa1968c,.643)
  post(-3.782,-2.086,2.127,1.616,.082,.266,walnut)
  post(x+.167,-2.086,.172,1.708,.071,.877,oak)
  bolster(s,-3.721,-2.082,2.103,1.591,.354,.214,0xe7e2d7)
  bolster(s,-3.386,-2.073,1.504,1.647,.469,.105,0xe5e7eb)
  bolster(s,-3.979,-2.064,.278,1.635,.492,.136,0x434755)
  for(const i of signs)bolster(s,-4.362,-2.086+i*.392,.403,.707,.538,.141,0xf9f7ec)
  sideTable(s,-4.426,-.907,.576,.559,.584,false)
  post(-4.439,-.909,.522,.527,.04,.411,walnut)
  post(-4.139,-.912,.041,.202,.484,.529,metal)
  post(-2.977,-.029,1.443,.567,.025,2.112,walnut)
  for(const x of [-3.323,-2.617]){
    post(x,-.342,.692,.047,.155,2.026,oak)
    post((x+2*-2.972)/3,-.39,.028,.044,.851,1.368,metal)
  }
  downlight(s,-2.991,-1.956,H-.025,.118,3.581,2.899,1.202)
  k.passage('Muse · guest bedside',q(-.13,-.341,.018),q(L,-.341,.023),q(-1.671,-.362,.019),
    q(-1.883,-1.653,.02),q(-1.819,-2.747,.019))
}
function wash(s,L,B){
  const {post,k,q}=s,X=-4.897,H=2.617
  floor(s,X,L,.364,B,0xe5e1d6,'honedTile',H)
  for(const [a,b] of [[[X,B],[X,.36]],[[L,B],[X,B]]]){
    const e=plain(s,...a,...b,H)
    e.panel(.018,e.w-.012,.021,H,'honedTile',.084,0xf3dfbb)
  }
  post(-2.831,B-.462,1.736,.626,.751,.833,0xcdbe9f,ivory,0,true)
  bolster(s,-2.771,B-.489,.861,.514,.742,.267,snow)
  column(s,-2.831,B-.513,.05,.025,.731,ivory,8)
  column(s,-2.811,B-.179,.024,.822,1.069,metal,8)
  post(-2.811,B-.282,.039,.211,1.013,1.055,metal)
  for(const x of [-2.686,-2.978])post(x,B-.206,.063,.048,.831,.931,metal)
  const back=edge(s,[-1.976,B-.091],[-3.741,B-.091])
  back.pane(.028,1.719,.916,2.144,0xf4e8cf,.016,1,1,'studioMirror')
  s.diffuser(-2.847,B-.357,2.269,1.738,.101,2.577,2.151,1.385)
  for(const x of [-3.63,-2.27])downlight(s,x,1.378,H-.057,.096,2.117,2.219,.889)
  k.passage('Muse · guest washstand',q(-.096,1.095,.02),q(L,1.095,.023),
    q(-2.222,1.092,.019),q(-3.424,1.413,.019))
}
export function guest(s,{L,R,F,B,m,w,H,id}){
  const {k,post,q}=s
  floor(s,L,R,F,B,0xf4f6f1,'polished',H)
  portal(s,id,'',L,R,B,m,86,w,B-F,false,H,0x7a7168)
  plain(s,R,F,R,B,H)
  plain(s,L,F,.313,F,H)
  railWindow(s,'guest',.313,F,2.014,F,[.336,1.326],H,.764,1.196)
  plain(s,2.014,F,R,F,H)
  for(const x of [.207,2.105])curtain(s,x,F+.23,.587,3.198,0x887e7a,.549)
  post(1.177,F+.253,2.843,.04,3.106,3.145,frame)
  post(-.317,(F+B)/2,.212,B-F,3.128,H,ivory,ivory,0,true)
  for(const [a,b] of [[F,-.764],[.119,.55],[1.481,B]])plain(s,L,a,L,b,H)
  opening(s,L,-.764,.119,H)
  opening(s,L,.55,1.481,H)
  bedroom(s,F,L,H)
  wash(s,L,B)
  cabinet(s)
  chaise(s,2.542,-1.923,-pi/2)
  sideTable(s,2.564,-3.279,.661,.535,.616)
  sideTable(s,1.294,-2.361,.674,1.561,.448)
  guestChair(s,2.43,-.761,-pi/2)
  sideTable(s,2.588,.144,.644,1.329,.748,false)
  sideTable(s,2.557,1.819,.669,1.726,.739,false)
  guestChair(s,1.986,1.526,-pi/2)
  column(s,2.469,1.322,.048,.739,.97,0x89acc8,10,.034)
  column(s,2.469,1.322,.022,.971,.999,0x295fa8,8)
  column(s,2.564,1.744,.062,.742,.912,ivory,12)
  column(s,2.564,1.744,.067,.911,.944,snow,11,.024)
  const back=edge(s,[R,B],[L,B])
  back.bar(R-1.306,R-.923,1.391,1.557,0x6e7477,.035,.089)
  back.panel(R-1.285,R-.944,1.453,1.517,ink,.126)
  for(const x of [1.385,2.156])post(x,2.248,.024,.417,.018,.367,metal)
  for(const [i,c] of [0x2d6595,0xdb6875].entries()){
    const y=.061+i*.223
    for(let j=0;j<6;j++)post(1.775,2.066+j*.07,.793,.019,y,y+.019,0xb29466)
    for(let j=0;j<2;j++)bolster(s,1.552+j*.136,2.223,.103,.285,y+.048,.066,c)
  }
  for(const [x,z,X,Z] of [[L,-1.008,1.624,-1.008],[1.624,-3.239,1.624,2.479]])
    beam(k,q(x,z,3.285),q(X,Z,3.285),.049,.052,0xb02c25)
  for(const z of [-2.251,-1.008,.867,2.286]){
    column(s,1.624,z,.011,3.256,H,metal,7)
    column(s,1.624,z,.037,3.24,3.322,0x922920,8)
  }
  for(const z of [-2.584,1.344])downlight(s,.897,z,H-.032,.137,4.081,3.166,1.213)
  sensor(s,.413,-.746,H)
  k.passage('Muse · guest sitting room',q(m,B+.964,.012),q(m,B,.015),q(m,1.684,.015),
    q(-.096,1.095,.02),q(0,0,.017),q(-.13,-.341,.018),q(.282,-1.375,.017),q(.265,-2.545,.017))
}
