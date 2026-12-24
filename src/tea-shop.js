// A Cup of Tea. Local coordinates follow the 1F timber walk, with the
// high glass front at z=40.373. The two reference views see opposite
// sides of the same single open leaf. Keep the other leaf in its frame.
import {pi,signs,arc} from './site.js'
import {frame,milk,metal,edge} from './envelope.js'
import {beam,column} from './spatial.js'
import {room} from './community-rooms.js'
import {raised} from './cast-type.js'
import {handoff,attendant} from './handoff.js'
import {cafePanel,windowFilm} from './cafe-art.js'
import {coffeeTable} from './campus-shops.js'

const left=400.391,right=410.342,z=40.373,door=407.993
const black=0x28262b,ash=0x8d8880,teak=0x744231,cream=0xf6f1e7,pine=0xc6813c
const glass=(f,panes,x,X,v,b,h)=>panes.push([f.q(x,v,b),f.q(X,v,b),f.q(X,v,h),f.q(x,v,h)])
function doorLeaf(s,panes,open,top=2.416){
  const {post}=s
  const w=.96
  for(const x of [-.447,.447])post(x,0,.064,.084,.023,top,black)
  for(const y of [.024,top-.072])post(0,0,w,.077,y,y+.077,black)
  glass(s,panes,-.44,.44,0,.085,top-.05)
  post(0,0,.862,.013,1.229,1.343,0xc6c5bf)
  for(const n of signs){
    const u=open?.364:-.364
    post(u,.094*n,.026,.031,.478,1.974,metal)
    for(const h of [.797,1.733])post(u,n*.052,.032,.105,h,h+.026,metal)
  }
}
function fascia(s,panes){
  const {post,k,q}=s
  const e=edge(s,[right+.614,z],[left,z]),w=e.w
  e.bar(0,w,2.987,4.242,teak,.192,-.136)
  e.panel(.015,w-.015,3.009,4.229,'timber',.061,0xbdacab)
  for(let i=.111;i<w;i+=.118)e.panel(i,i+.008,3.016,4.214,0x523229,.068)
  e.bar(.003,w-.003,2.967,3.01,black,.221,-.141)
  raised(e,'一瓯茶',3.863,6.443,3.25,3.893,.067,.061,0xe6b680,0x5b3c25,500)
  raised(e,'A CUP OF TEA',6.692,10.235,3.271,3.671,.068,.048,0xf0cb99,0x563521,400)
  cafePanel(e.l,2.463,.082,.838,[3.127,3.965],12)
  // Small double-sided projecting sign near the edge of the adjoining hall.
  post(410.76,z-.081,.181,.498,2.798,2.853,black)
  for(const side of signs){
    const f=room(s,410.729,z-.539,side*pi*.5)
    const at=(a,t)=>f.q(.258*Math.cos(a),t,2.936+.258*Math.sin(a))
    for(let j=0;j<24;j++){
      const a=j*pi/12,b=a+pi/12
      k.quad(at(a,0),at(a,.058),at(b,.058),at(b,0),black)
      k.triangle(at(a,.058),at(b,.058),f.q(0,.058,2.936),milk)
    }
    cafePanel(f,0,.067,.494,[2.689,3.183],12)
  }
  const a=407.49,b=409.476
  for(const x of [left,401.573,402.718,403.904,405.044,406.296,a,b,right-.027])
    post(x,z,.063,.13,.002,2.993,black)
  for(const [l,r] of [[left,a],[b,right]])glass(s,panes,l,r,z,.016,2.988)
  glass(s,panes,a,b,z,2.331,2.981)
  post(408.483,z,2.026,.132,2.289,2.352,black)
  post(408.483,z,2.024,.154,-.024,.038,black,ash)
  doorLeaf(room(s,408.961,z),panes,false,2.291)
  doorLeaf(room(s,407.463,z-.477,-pi/2-.161),panes,true,2.291)
  k.threshold(q(door,z-.036,.043),s.angle+pi,.768)
  const leaf=room(s,left,z,pi/2)
  glass(leaf,panes,.069,8.717,0,.042,3.492)
  for(let i=1;i<=7;i++)post(left,z+i*1.242,.089,.076,.004,3.492,black)
  post(403.91,z,6.986,.123,1.101,1.149,black)
  post(403.91,z,7.016,.115,-.012,.084,black)

  // The long street poster reaches the lower rail and stops just short
  // of the doorway. Keep the clerestory clear so the menus show through.
  const a0=407.361,a1=401.577
  for(const h of [.74,2.642])post((a0+a1)/2,z-.093,a0-a1,.108,h,h+.055,black)
  for(const x of [a1,a0])post(x,z-.087,.044,.129,.743,2.697,frame)
  const f=room(s,a0,z-.159,pi)
  for(const [x,X,art] of [[.035,1.486,14],[1.498,3.294,13],[3.303,4.479,9],[4.488,5.64,10]])
    windowFilm(f,(x+X)*.5,.006,X-x,[.792,2.641],art)
  // Two tilted pavement boards between the tea room and Teaching D.
  for(let j=0;j<2;j++){
    const b=room(s,410.354+.86*j,z-.666,.165-pi)
    b.post(0,0,.796,.097,.075,1.187,black)
    cafePanel(b,0,.055,.761,[.099,1.151],8+j)
    for(const i of signs){
      b.post(i*.399,.015,.032,.061,0,1.212,black)
      beam(k,b.q(i*.398,-.419,.016),b.q(i*.398,-.01,1.183),.034,.03,black)
    }
  }
}

// Each chair faces the table. Thin timber slats, tubular back and arms
// reuse the deck's solid batch. No opaque chair backs across the glass.
function cafeSet(s,u,v,angles){
  const {post}=s
  const c=0x413735
  column(s,u,v,.164,.012,.051,black,12)
  column(s,u,v,.041,.032,.738,black,8)
  column(s,u,v,.354,.695,.747,c,18)
  for(let j=-4;j<=4;j++)post(u,v+.073*j,2*Math.sqrt(.33**2-(j*.073)**2),.068,.744,.756,0x976148)
  for(const a of angles){
    const g=room(s,u+.633*Math.cos(a),v+.633*Math.sin(a),a-pi*.5)
    const {post,k,q}=g
    for(let i=-3;i<4;i++)post(0,.058*i,.433,.052,.453,.479,0x915c48)
    for(const m of signs){
      for(const n of signs)beam(k,q(.236*m,.246*n,.014),q(.187*m,.177*n,.492),.027,.029,black)
      post(.192*m,.19,.026,.042,.439,.816,black)
      beam(k,q(.206*m,-.16,.469),q(.218*m,-.163,.673),.027,.032,black)
      beam(k,q(.218*m,-.163,.673),q(.192*m,.19,.723),.028,.048,black)
    }
    for(let j=-3;j<3;j++){
      const a=j*.176,b=a+.176
      const p=(t,h)=>q(.411*Math.sin(t),-.164+.419*Math.cos(t),h)
      beam(k,p(a,.818),p(b,.818),.036,.039,black)
      beam(k,p(a,.714),p(b,.714),.025,.032,black)
      beam(k,p(a,.704),p(a,.816),.015,.014,black)
    }
  }
}

function vestibule(s,panes){
  const {post,k}=s
  // The second glazed opening is visible on the left in panorama 55.
  // Its far side is interpreted as part of the D lobby.
  const f=room(s,right-.012,42.896,pi*.5)
  for(const [a,b] of [[-1.345,-.511],[.542,1.321]]){
    glass(f,panes,a,b,0,.058,2.824)
    f.post((a+b)/2,.008,b-a,.057,.018,.094,black)
  }
  for(const u of [-1.33,-.525,.523,1.325])f.post(u,.012,.068,.214,.02,2.846,black)
  f.post(0,.024,2.713,.143,2.813,2.887,black)
  f.post(0,.015,1.04,.129,2.449,2.526,black)
  glass(f,panes,-.493,.497,0,2.501,2.815)
  doorLeaf(room(f,-.49,-.48,-pi/2),panes,true)
  k.threshold(f.q(.034,0,.033),f.angle+pi,.799)
  post(410.086,41.28,.175,.331,1.39,1.645,0xbeb8a4)
  for(const v of [41.208,41.272,41.338])post(410.069,v,.042,.043,1.588,3.489,cream)
  post(409.994,40.795,.454,.35,.017,.535,frame)
  post(409.994,40.795,.491,.382,.536,.595,black)
  post(409.994,40.795,.322,.201,.59,.601,0x171723)
  k.passage('Cup of Tea · side glass door',s.q(409.637,41.81,.03),
    s.q(409.637,42.943,.03),s.q(411.657,42.943,.031),s.q(417.232,42.943,.03))
}

function register(f){
  const {post}=f
  post(0,0,.387,.319,.002,.106,black)
  post(0,0,.214,.197,.109,.132,metal)
  post(0,-.046,.071,.096,.128,.307,ash)
  post(0,-.074,.314,.097,.233,.479,milk)
  post(0,-.022,.203,.02,.26,.394,metal)
  post(0,-.007,.071,.014,.297,.323,black)
  for(let j=0;j<6;j++)post(.097-j*.04,.024,.022,.014,.11,.115,0xcccccb)
}

function workspace(s,panes){
  const {post,q,k}=s
  const tip=408.585,front=42.628,r=.342,X=tip-r,V=front+r
  const outline=(a)=>[[403.004,front-a],[403.004,43.359+a],[tip+a,43.359+a],
    ...arc(X,V,r+a,r+a,0,-pi/2,9)]
  // Clockwise circular return, then straight planks along the bar.
  s.base(outline(0),.026,1.021,pine)
  s.base(outline(.028),1.012,1.051,black,black,true)
  s.panel([X,front-.009],[406.977,front-.009],.064,1.013,'beech',0xffd290)
  for(let j=0;j<8;j++){
    const y=.05+j*.121
    s.panel([406.994,front-.008],[403.018,front-.008],y,y+.114,'beech',j%3?0xffdfb9:0xfad4a7)
    for(const x of [403.112,405.978,406.931])post(x,front-.016,.01,.012,y+.026,y+.035,black)
  }
  for(let n=0;n<19;n++){
    const a=-pi/2+n*pi/36
    const x=X+(r+.004)*Math.cos(a),v=V+(r+.004)*Math.sin(a)
    post(x,v,.005,.016,.061,1.018,0x89593d)
    if(n%4===2)post(x,v,.011,.013,.948,.965,0x623d21)
  }
  for(let i=0;i<10;i++)post(X-.124*i,front-.016,.009,.008,.058,1.018,0x764634)
  post(408.127,43.667,.916,.672,.014,1.017,pine)
  post(408.126,43.662,.962,.708,1.011,1.053,black)
  register(room(s,407.579,42.821,pi,1.049))
  // The angle of the screens, height and span are taken at the same
  // depth as the suspended timber box. The ceiling is visible behind it.
  post(407.747,43.419,1.731,.686,2.727,3.492,pine)
  for(let i=0;i<6;i++)post(407.747,43.069,1.702,.017,2.762+.131*i,2.77+.131*i,0x975c2f)
  for(let j=0;j<2;j++){
    const x=408.247-j*.895
    post(x,43.148,.045,.072,2.591,2.767,metal)
    post(x,43.146,.833,.091,2.144,2.684,black)
    cafePanel(s,x,43.094,.797,[2.165,2.661],6+j,true)
  }
  post(407.844,42.669,.334,.21,1.052,1.056,0xe7dfd5)
  for(let j=0;j<6;j++)post(407.863,42.592+.026*j,.246,.003,1.055,1.06,metal)
  post(408.249,42.733,.239,.261,1.055,1.183,0xc68748)
  for(let i=0;i<4;i++)post(408.244,42.601,.237,.016,1.07+i*.031,1.076+i*.031,0xf1b572)
  post(408.133,42.681,.161,.036,1.047,1.346,milk)
  cafePanel(s,408.133,42.656,.139,[1.073,1.331],8,true)
  // Receipt printers and stacks in the small slanted cup dispenser.
  for(let j=0;j<2;j++){
    const x=407.231-.177*j
    post(x,42.88,.169,.321,1.047,1.242,black)
    post(x,42.981,.167,.165,1.221,1.36,frame)
    beam(k,q(x,42.877,1.154),q(x,43.069,1.44),.112,.104,cream)
    post(x,42.743,.13,.009,1.11,1.129,metal)
  }
  for(let j=0;j<5;j++){
    const x=406.745-j*.134
    column(s,x,43.067,.047,1.052,1.314+j%3*.064,0xefe1c9,9,.061)
    for(let i=0;i<5;i++)
      column(s,x,43.067,.059,1.221+i*.022,1.227+i*.022,0xc29b67,9)
  }
  // The staff aisle separates the cold bar from tea urns and storage.
  post(405.473,45.571,7.483,.767,.018,3.466,cream)
  post(405.425,44.826,7.361,.751,.018,1.053,0x76685e,black)
  post(405.374,44.881,6.957,.551,1.922,1.984,pine)
  post(405.374,44.979,6.961,.369,2.379,2.431,pine)
  for(let j=0;j<10;j++){
    const x=408.334-j*.695
    if(j===0||j===1||j>7){
      post(x,44.829,.695,.573,1.919,2.657,pine)
      s.panel([x+.338,44.534],[x-.339,44.534],1.926,2.652,'beech',0xffe1bd)
      for(const h of [-.23,0,.23])post(x+h,44.527,.009,.014,1.931,2.656,0x885022)
    }else{
      post(x+.336,44.919,.026,.404,1.978,2.388,pine)
      for(let i=0;i<5;i++){
        const u=x+.129*i-.266
        const h=1.988+(j+i)%2*.042
        column(s,u,44.818,.055,1.982,h+.176,[0x6d412d,0xb64734,0xeacba6,0x496644][(i+j)%4],8)
        column(s,u,44.818,.046,h+.169,h+.233,milk,8,.023)
        for(let n=0;n<2;n++)column(s,u,44.826,.05,2.426+.131*n,2.555+.131*n,milk,7,.063)
      }
    }
  }
  for(let i=0;i<5;i++){
    const x=406.811-i*.443
    column(s,x,44.673,.16,1.047,1.616,0x493830,13)
    column(s,x,44.673,.174,1.591,1.659,black,13,.145)
    column(s,x,44.673,.142,1.657,1.697,0x654937,13,.048)
    post(x,44.472,.046,.167,1.143,1.239,metal)
  }
  post(407.896,44.793,.911,.619,1.053,1.646,metal,black)
  post(407.881,44.451,.817,.106,1.274,1.51,frame)
  for(let i=0;i<3;i++){
    post(407.57+.29*i,44.384,.185,.053,1.372,1.446,black)
    column(s,407.57+.29*i,44.384,.069,1.069,1.216,cream,8,.088)
  }
  // Chiller and the line of tea and fruit syrups at the far end.
  post(403.214,44.758,.799,.627,1.037,1.781,milk)
  post(403.202,44.416,.543,.048,1.146,1.635,metal)
  for(let i=0;i<6;i++)post(403.202,44.389,.49,.015,1.191+i*.061,1.205+i*.061,frame)
  for(let i=0;i<6;i++){
    const x=403.811+i*.122,y=1.328+[.019,.029,.047][i%3]
    column(s,x,44.761,.052,1.053,y,[0x693929,0xad7632,0x893522,0x8b8b35][i%4],7)
    column(s,x,44.761,.053,1.162,1.242,milk,7)
    column(s,x,44.761,.048,y,y+.041,0xe2c192,7,.024)
    post(x,44.738,.023,.079,y+.037,y+.054,frame)
  }
  post(403.245,42.984,.318,.376,1.049,1.224,frame)
  post(403.245,42.916,.349,.127,1.229,1.398,black)
  for(let j=0;j<3;j++){
    const x=405.641-j*.201
    column(s,x,43.073,.078,1.054,1.253,0xbd9258,9,.081)
    column(s,x,43.073,.086,1.246,1.277,cream,9)
    post(x,43.073,.014,.014,1.273,1.378,black)
  }
  // A small glass case on the return wall near the double door.
  post(409.135,43.654,.978,.661,.038,.872,black)
  post(409.135,43.954,.978,.063,.819,1.472,metal)
  post(409.135,43.657,.985,.692,1.423,1.489,black)
  for(const u of [408.663,409.606])post(u,43.316,.035,.048,.842,1.438,black)
  glass(s,panes,408.661,409.61,43.295,.841,1.453)
  for(const h of [.871,1.131]){
    post(409.114,43.632,.933,.59,h,h+.041,ash)
    for(let i=0;i<3;i++)column(s,408.865+.257*i,43.515,.084,h+.029,h+.174,i%2?pine:cream,9)
  }
  attendant(room(s,406.208,43.841,pi),0,0,4,.041,.022)
  handoff(s,20,404.132,42.763,1.051,{reverse:true,turn:true,look:s.q(407.73,43.094,2.414)})
}

function fixtures(s){
  const {post,k,q}=s
  for(const u of [402.054,405.183,408.631]){
    post(u,42.642,.051,4.334,3.229,3.288,metal)
    for(const v of [41.145,43.305])post(u,v,.03,.03,3.291,3.516,ash)
  }
  for(const v of [41.179,41.959,43.446]){
    post(405.184,v,9.49,.031,3.169,3.219,metal)
    for(const u of [401.649,403.189,406.87,408.623])post(u,v,.03,.03,3.216,3.502,ash)
  }
  function pendant(x,v,h,c,r){
    post(x,v,.012,.012,h+.077,3.501,black)
    column(s,x,v,r,h,h+.202,c,12,r*.7)
    column(s,x,v,r*.924,h-.025,h+.008,cream,12)
    s.diffuser(x,v,h-.026,r*1.26,r*1.27,3.563,h-.132,.747)
  }
  for(let j=0;j<5;j++){
    const u=401.474+j*1.59
    pendant(u,41.865,2.5+(j%2)*.074,black,.109)
    pendant(u+.674,42.143,2.731,black,.088)
    if(j<4)pendant(u+.718,40.706,2.104,cream,.087)
  }
  for(let j=0;j<12;j++){
    const x=403.242+.297*j
    post(x,43.194,.011,.011,2.654,3.511,metal)
    column(s,x,43.194,.052,2.54,2.754,j%2?cream:pine,8)
    if(j%2)s.diffuser(x,43.194,2.533,.072,.072,2.512,2.503,.524)
  }
  for(const x of [401.777,403.448,405.33]){
    post(x,40.643,.599,.427,.692,.747,pine)
    post(x,40.638,.043,.067,.052,.706,black)
    post(x,40.639,.472,.387,.017,.062,black)
    post(x-.152,40.68,.283,.141,.746,.777,metal)
    beam(k,q(x-.159,40.56,.762),q(x-.159,40.513,.974),.213,.022,0xa5a29b)
    column(s,x+.179,40.668,.052,.748,.928,cream,7,.071)
  }
  post(400.687,42.321,.443,3.549,.913,.973,teak)
  for(let j=0;j<4;j++){
    const v=41.271+.693*j
    post(400.687,v,.068,.056,.013,.947,metal)
    column(s,401.234,v,.179,.568,.633,teak,12)
    for(const h of signs)for(const t of signs)post(401.234+.112*h,v+.112*t,.026,.026,.022,.578,black)
  }
}

export function tea(s,panes){
  const {post,k,q}=s
  k.art.area('A Cup of Tea · street and counter',.57)
  const mid=(left+right)*.5,w=right-left
  post(mid,z+4.368,w,8.929,-.64,-.006,0xb1aba0,0xaaa9a6,0,true)
  s.patch(mid,z+4.368,w-.042,8.91,'mealTile',.021,0xe7e3db)
  post(mid,z+4.37,w,8.751,3.492,4.619,0xe0dcd2,0xdfddda,0,true)
  post(mid,z+8.751,w,.196,-.039,3.649,cream)
  fascia(s,panes)
  vestibule(s,panes)
  workspace(s,panes)
  fixtures(s)
  cafeSet(s,406.586,39.675,[.323,-1.18,-2.637])
  cafeSet(s,404.583,39.526,[.197,-1.877,-2.997])
  cafeSet(s,402.586,39.618,[.108,-1.781,-2.924])
  for(const x of [401.431,403.789,406.21])coffeeTable(s,x,32.694,.357,false,-.048,.012)
  k.passage('Cup of Tea',q(door,z-2.556),q(door,41.794),q(404.132,41.794))
  k.art.area('Teaching shops')
}
