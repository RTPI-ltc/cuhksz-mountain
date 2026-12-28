// The paired glass doors alongside the market are visible from both
// ends in 274r and 275b. VR 275f also shows a second, smaller glazed
// salon entrance beside the rail overlooking an open passage.
import {edge,metal} from './envelope.js'
import {room,partition} from './community-rooms.js'
import {pi,signs} from './site.js'
import {spray} from './horticulture.js'
import {column,beam} from './spatial.js'
import {entranceGlass} from './teaching-halls.js'
import {glassPair} from './passage-doors.js'
import {interior,lining,plaster,trim,closed,light,pair,signOut} from './service-passage.js'
import {washHall,touchDown,salonHall,serviceFloor} from './service-bay.js'
import {onWall} from './service-prints.js'

const [cx,cz]=salonHall
const high=2.913,portal=14.352,black=0x242126
const head=-1.633,tail=1.644,left=-3.002,right=.039
const qfront=.337,qend=1.964

function hardware(e){
  // Fire-hose locker and small alarm on the opposite wall.
  e.bar(.053,1.139,.183,2.196,0x95897b,.084,-.014)
  for(const y of [.249,.989]){
    e.bar(.082,1.113,y,y+.697,0xa99a82,.019,.081)
    e.panel(.144,.171,y+.26,y+.375,0x684934,.106)
  }
  e.bar(.086,1.109,1.705,2.163,0xb1a08c,.02,.083)
  e.sign(.192,1.03,1.129,1.449,'消 火 栓','FIRE HYDRANT',{fg:'#7d1f20'},.11)
  e.sign(.219,1.014,.434,.703,'灭火器箱','FIRE EXTINGUISHER',{fg:'#7f2620'},.105)
  e.sign(.419,.779,1.732,2.107,'灭火器','',{fg:'#a9524c',bg:'#fff3e3'},.109)
  e.bar(1.312,1.418,.994,1.131,0x972926,.047,.022)
  e.bar(1.324,1.454,2.285,2.471,0x851912,.064,.016)
}

function entrance(s){
  const {post,k,q}=s,panes=[]
  // Two hinged pairs held open, so the far glazing can be seen
  // through them from the edge of the trolley stand.
  const gap=(right-left)/2,mid=.5*(left+right)
  post(mid,portal,right-left,.164,2.299,2.382,black)
  post(mid,portal,right-left,.162,2.824,3.103,black)
  for(let i=0;i<=4;i++){
    const x=left+i*gap*.5
    post(x,portal,.067,.149,i%2?2.313:.006,2.861,black)
    if(i)panes.push([q(x-gap*.5,portal,2.353),q(x,portal,2.353),q(x,portal,2.859),q(x-gap*.5,portal,2.859)])
  }
  for(const centre of [left+gap*.5,right-gap*.5]){
    // Use the clear width between the inboard pull bars, including
    // the bar radii on both sides.
    k.threshold(q(centre,portal,.011),s.angle,gap-2*(.076+.079+.011))
    for(const j of signs){
      const x=centre+j*(gap*.5-.076),z=portal+.652
      post(x,portal+.314,.067,.721,.041,.131,black)
      post(x,portal+.314,.067,.721,2.184,2.266,black)
      for(const v of [portal+.032,z])post(x,v,.056,.063,.071,2.242,black)
      panes.push([q(x,portal,.092),q(x,z,.092),q(x,z,2.193),q(x,portal,2.193)])
      for(const t of signs){
        post(x+t*.079,z-.121,.022,.04,.742,1.416,metal)
        for(const y of [.794,1.364])post(x+t*.04,z-.121,.078,.033,y,y+.021,metal)
      }
    }
    k.passage('Services · market transom '+(centre<mid?'left':'right'),
      q(centre,portal+1.142),q(centre,portal-.743))
  }
  post(right+.598,portal,1.209,.167,-.04,3.036,plaster)
  // A freestanding information plate and two small utility panels
  // are visible along the pale return on both sides of the glass.
  const board=edge(s,[left+.361,portal+3.212],[left+.753,portal+2.786])
  board.bar(.005,.587,.73,1.676,0xe4dee1,.027,-.032)
  board.sign(.029,.558,1.48,1.602,'Q 发屋','',{fg:'#331a47',bg:'#e4d7e7'},.01)
  for(let j=0;j<7;j++)board.bar(.073,.398+j%3*.046,1.386-j*.075,1.403-j*.075,0x98536a,.014,.009)
  for(const x of [.082,.503])board.bar(x-.018,x+.018,.016,.754,metal,.044,-.012)
  const leftFace=edge(s,[left,portal+5.817],[left,portal+.069])
  leftFace.bar(3.378,4.401,.072,2.322,0xb6b4b1,.154,-.107)
  leftFace.panel(3.503,4.237,1.077,1.684,0xe0e1d9,.069)
  leftFace.panel(3.694,4.041,1.198,1.48,0x286748,.075)
  leftFace.bar(4.799,5.366,.147,2.298,0xc5c1c1,.101,-.057)
  entranceGlass(k,panes,'Q House · two open glass door pairs')
}

function approach(s){
  const {post,k,q}=s
  interior(s,left,right,tail,portal,high,[-.142,.051])
  lining(s,[left,portal],[left,tail],high)
  lining(s,[right,tail],[right,portal],high)
  const cab=edge(s,[left,7.179],[left,5.244])
  hardware(cab)
  post(left-.141,3.648,.294,.443,.04,2.913,plaster)
  for(let i=0;i<5;i++){
    const v=2.966+i*2.417
    for(const x of [left+.632,right-.731])light(s,x,v,high,.054,.65)
  }
  for(const v of [6.168,11.831]){
    post(-.85,v,.115,.491,.006,.011,0x444564)
    post(-.85,v+.03,.042,.282,.012,.014,0xb7b39d)
  }
  entrance(s)
  k.passage('Services · shop aisle to Q Hair sign',q(-.77,portal+2.74,.006),q(-.723,portal+1.897),q(-.723,portal+.83),
    q(-.723,portal-.906),q(-.723,5.249),q(-.723,1.636),q(0,0))
}
function poster(s){
  const b=edge(s,[-.127,-1.267],[.434,-1.267]),{post}=b.l
  post(.281,0,.232,.264,.007,.036,0x1e1919)
  for(const x of [.223,.339])post(x,0,.023,.029,.026,.57,0x29242a)
  post(.281,.014,.561,.044,.544,1.374,0x3e3942)
  onWall(b,'salon',.003,.558,.547,1.371,.039)
}

// The little opening behind the black doors in 275f. Across the
// guard, the orange surrounds continue behind a white rain pipe.
// Window depth and planting below the guard cannot be measured.
function returnWindows(s,z){
  const {post,k,q}=s,panes=[]
  const e=edge(s,[left,z],[left,-15.751])
  e.bar(0,e.w,-2.538,.31,plaster,.244,-.261)
  e.bar(0,e.w,2.792,5.613,plaster,.244,-.261)
  for(let i=0;i<3;i++){
    const a=i*3.036,l=a+.529,r=a+2.584
    e.bar(a,l,.304,2.791,plaster,.248,-.26)
    e.bar(r,a+3.036,.304,2.791,plaster,.248,-.26)
    e.bar(l,r,.31,2.796,0x555e62,.126,-.381)
    for(const x of [l,l+.829,r])e.bar(x-.029,x+.029,.38,2.726,metal,.073,-.183)
    for(const h of [.34,2.267,2.791])e.bar(l,r,h-.048,h+.048,metal,.086,-.178)
    for(const h of [.256,2.779,3.48])e.bar(l-.151,r+.158,h-.094,h+.097,0xe39853,.379,-.14)
    for(const x of [l,r])e.bar(x-.102,x+.102,.233,2.81,0xdc8443,.364,-.13)
    const p=e.l.q
    panes.push([p(l,-.129,.336),p(r,-.129,.336),p(r,-.129,2.787),p(l,-.129,2.787)])
    column(e.l,a+.218,.089,.064,-2.05,5.603,0xbfc1bb)
    for(let j=0;j<4;j++)column(e.l,a+.218,.089,.083,.167+1.292*j,.232+1.292*j,metal)
  }
  entranceGlass(k,panes,'Light court · recess in the orange return')
  // Close the wall of the light court against the bank. Avoid
  // seeing the unfinished back of the podium through the rail.
  post(.565,-14.769,7.161,.253,-2.329,5.612,0xe7dfcc)
  post(.565,-10.691,7.161,8.147,4.888,5.129,0xe7e1d8,plaster,0,true)
  for(let i=0;i<6;i++){
    const x=-2.384+1.153*i
    post(x,-14.456,.166,.261,.092,5.178,0xebddc5)
    post(x,-10.871,.061,7.465,4.793,4.928,0xc2b5a5)
    s.diffuser(x,-10.587,4.857,1.004,7.188,5.406,4.958,.835)
  }
  post(-1.423,z-.294,3.161,.493,-1.98,-.16,0xaeaaa6)
  post(-1.392,z-.263,3.118,.393,-.165,-.106,0x6a4536)
  for(let j=0;j<7;j++){
    const u=-2.679+.423*j,h=.369+.216*Math.sin(j*1.81)+j*.099
    beam(k,q(u,z-.27,-.106),q(u+.078,z-.467,h),.039,.04,0x726043,.025,.026)
    for(let t=0;t<11;t++){
      const a=t*2.39+j*1.426
      spray(s,u+Math.sin(a)*.161,z-.437+.176*Math.cos(a),h-.117+t*.029,
        .639,.658,t%3?0x688b41:0x82ac45,a,.815*Math.sin(a))
    }
  }
  for(let i=0;i<7;i++){
    const x=2.634-i*.72,y=.828+Math.sin(i*2.09)*.277,v=-9.213-.413*i
    column(s,x,v,.044,-1.738,y,0x614634,7,.021)
    for(let j=0;j<19;j++){
      const a=2.399*j+.7*i
      spray(s,x+Math.sin(a)*.479,v+.768*Math.cos(a),y-.166+j*.041,
        1.29,1.149,j%3?0x528431:0xa8be61,a,.863*Math.cos(a))
    }
  }
  light(s,-1.181,-5.781,high,.054,.831)
  k.fixture(q(-1.309,z+.124,2.878),null,4.281,2.553,1.364)
}

function rearDoor(s){
  const {k,post,q}=s,panes=[]
  const e=partition(s,panes,[left,head],[.044,head],high,[
    [1.72,2.037,'',glassPair('Q gallery',93,{frame:black,bars:black,handle:[.686,1.803],warning:true})]
  ],false,2.295,black)
  e.bar(.008,e.w-.007,2.295,2.382,black,.167,-.114)
  e.bar(.008,e.w-.007,2.771,2.863,black,.113,-.069)
  e.bar(.067,e.w-.068,2.399,2.754,0xe4dfd9,.044,-.022)
  e.sign(1.503,1.961,2.586,2.697,'安全出口','',{fg:'#f5ffee',bg:'#3b624a'},.032)
  post(.172,head,.25,.236,.018,high,plaster)
  k.threshold(q(-1.282,head,.007),s.angle,1.824)
  const rear=-6.637
  interior(s,left,.204,rear,head,high,[-.142,.051])
  s.patch(-1.282,head,2.04,.195,'limestone',.014)
  lining(s,[left,head],[left,rear],high)
  lining(s,[.204,rear],[.204,head],high)
  closed(s,[left,-3.203],[left,-5.893],high,1.847)
  const grey=edge(s,[left,-3.203],[left,-5.893])
  grey.bar(1.324,1.375,.015,2.263,0xbcbeb7,.02,.052)
  for(const x of [.768,1.668])grey.bar(x,x+.243,1.308,1.976,0x535b61,.017,.057)
  for(const h of [.041,1.231])grey.bar(1.296,1.339,h,h+.102,metal,.029,.08)
  grey.sign(1.048,1.648,2.377,2.512,'安全出口','',{fg:'#f1f7d8',bg:'#487847'},.013)
  returnWindows(s,rear)
  light(s,-1.418,-3.449,high,.069,.694)
  post(-1.389,-3.509,.109,.117,2.696,2.917,metal)
  s.rail([left,rear],[.204,rear],.032,1.128,metal,1.064)
  for(let i=0;i<22;i++)post(left+i*.148,rear,.026,.034,.045,1.106,metal)
  entranceGlass(k,panes,'Q House · doors to east light court')
  k.passage('Services · Q Hair to covered rail',q(0,0),q(-1.282,-.372),q(-1.282,-2.293),q(-1.282,-5.874))
  k.flush('Q House · light court and utility door')
}

function landing(s){
  const {k,post}=s
  interior(s,left,22.041,head,tail,high,[-.142,.051])
  const end=lining(s,[left,tail],[left,head],high)
  closed(s,[left,3.943],[left,1.528],high,1.765)
  end.sign(1.044,1.439,.278,.454,'← 出口','',{bg:'#37683b',fg:'#fdfafa'},.019)
  lining(s,[qend,head],[7.836,head],high)
  lining(s,[9.449,head],[22.041,head],high)
  lining(s,[22.041,tail],[right,tail],high)
  closed(s,[14.313,head],[16.739,head],high,1.745)
  closed(s,[18.132,head],[19.839,head],high,.997)
  for(const u of [-1.893,.903,2.953,5.282,7.575,10.528,12.673,15.211,18.076,20.574])
    for(const z of [head+.676,tail-.806])light(s,u,z,high,.045,.654)
  for(const u of [1.616,4.336,11.049,13.719,16.577]){
    column(s,u,.047,.085,high-.074,high+.003,0xc6c2b5,10,.097,true)
    post(u+.878,.042,.534,.618,high-.008,high+.022,0xb9b7b1)
    post(u+.878,.042,.504,.598,high-.016,high+.002,0xf2efe8)
  }
  for(const z of [-1.06,1.043])post(.314,z,.024,.059,2.731,high,0xb8b4af)
  post(.296,-1.108,.173,.141,2.679,2.762,0x342f2d)
  pair(s,[22.041,head],[22.041,tail],high,2.436,-1)
  signOut(room(s,16.153,0,pi/2),0,0,2.835)
  rearDoor(s)
  poster(s)
  k.flush('Q House · recessed lights, price board and corner')
}


// In the glass at the end of 275f a light box, chair backs and the
// steel line of a square duct are visible. Depth beyond them is inferred.
function studio(s){
  const {k,q,post}=s
  const x0=.206,x1=10.294,z0=-8.027,z1=-2.291
  interior(s,x0,x1,z0,head,3.043,[-.142,.051])
  lining(s,[x0,head],[x0,z0],3.059)
  lining(s,[x0,z0],[x1,z0],3.059)
  lining(s,[x1,z0],[x1,head],3.059)
  // The short vestibule steps back from the white passage wall.
  for(const [l,r,title] of [[qfront,qend,'Q salon'],[7.836,9.449,'Q styling']]){
    const w=r-l,mid=(l+r)/2
    const entrance=edge(s,[l,head],[r,head])
    entrance.bar(.003,w,2.298,2.863,0x393b64,.454,-.391,0x4a4a50,true)
    entrance.panel(.006,w-.005,2.343,2.811,0xfffdfa,.081)
    entrance.sign(.036,.756,2.69,2.769,'Q发屋香港中文大学（深圳）分店','',{fg:'#35396d'},.092)
    entrance.sign(.065,.698,2.43,2.686,'Q 发屋','',{fg:'#343865',font:'800'},.097)
    entrance.sign(.721,.994,2.418,2.641,'烫染','造型',{fg:'#fbfcfc',bg:'#343767'},.104)
    entrance.sign(1.04,1.566,2.462,2.592,'QC HOUSE','',{fg:'#3d3763'},.095)
    entrance.bar(.008,w-.008,2.826,high,plaster,.618,-.577)
    for(const x of [l,r])post(x,(z1+head)/2,.064,head-z1+.127,.003,2.371,0x918384)
    post(mid,(z1+head)/2,w,head-z1,2.312,2.375,0x736f78,0x868187,0,true)
    post(mid,z1+.007,w,.087,2.234,2.301,trim)
    const gate=edge(s,[l,z1],[r,z1])
    for(const u of [l,r])post(u,z1,.072,.127,-.004,2.324,0x474149)
    glassPair(title,92,{frame:0x6d6665,bars:0x5a5354,handle:[.743,1.478]})(gate.l,w/2,w-.056,2.256)
    k.threshold(q(mid,z1,.016),s.angle,w-.216)
    light(s,mid,head-.292,2.308,.054,.883)
  }
  for(const [l,r] of [[x0,qfront],[qend,7.836],[9.449,x1]])post((l+r)/2,z1,(r-l),.115,-.043,3.08,0xe5e1dc)
  for(const x of [.994,2.421,4.129,6.661,8.979]){
    post(x,-5.153,.026,5.501,2.546,2.579,metal)
    for(const v of [-3.193,-6.733])post(x,v,.018,.019,2.558,3.026,metal)
  }
  for(const v of [-3.371,-5.512,-6.557]){
    post(5.337,v,9.577,.081,2.512,2.562,0xd5d0d3)
    for(const x of [1.49,4.147,6.403,8.946])s.diffuser(x,v,2.486,1.928,.092,3.768,2.173,.909)
  }
  for(const x of [.761,7.981]){
    const e=edge(s,[x,z0+.074],[x+1.679,z0+.074])
    e.bar(0,1.677,.112,2.471,0x262639,.164,-.092)
    onWall(e,'hairlight',.061,1.615,.201,2.408,.094)
    s.k.fixture(q(x+.83,z0+.331,2.311),null,3.26,1.732,.921)
  }
  for(let i=0;i<4;i++){
    const u=2.79+1.22*i
    post(u,-7.869,1.06,.183,.881,2.443,0x555364)
    const mirror=edge(s,[u-.469,-7.791],[u+.469,-7.791])
    mirror.pane(.002,.936,.926,2.394,0xd3dbdc,.076,1,1,'studioMirror')
    for(const sign of signs)post(u+.495*sign,-7.738,.029,.04,.944,2.361,0xfaf4e5)
    post(u,-7.397,1.064,.812,.836,.894,0x8a7161)
    for(let j=0;j<3;j++){
      const x=u+.354-j*.079,z=-7.379+.036*Math.sin(4*i+2.6*j)
      const h=1.004+(i+j)%3*.062
      column(s,x,z,.034,.892,h,j%2?0x9fb3ad:0xaf8053,9,.034,true)
      column(s,x,z,.016,h,h+.036,0x32292c,8,.016,true)
    }
    post(u-.301,-7.339,.241,.358,.894,.933,trim)
    for(let j=0;j<3;j++)post(u-.369+j*.064,-7.32,.027,.264,.933,.967,metal)
    column(s,u,-6.159,.337,.006,.094,metal)
    column(s,u,-6.159,.071,.07,.517,metal)
    post(u,-6.159,.675,.692,.491,.631,0xf0efef)
    post(u,-5.856,.702,.128,.619,1.063,0xf1e8dc)
    for(const j of signs)post(u+.316*j,-6.174,.05,.574,.784,.859,0xe9e3df)
  }
  post(4.913,-3.015,4.127,1.065,.093,.987,0x897366)
  post(4.913,-3.016,4.231,1.106,.948,1.032,0xc6b1a3)
  post(3.776,-3.184,.413,.261,1.032,1.058,trim)
  post(3.776,-3.196,.068,.069,1.045,1.322,trim)
  post(3.776,-3.17,.591,.071,1.19,1.534,0x383338)
  post(3.776,-3.208,.543,.012,1.214,1.503,0x728ca1)
  k.passage('Q Hair · interior entrance and chairs',q(0,0),q(1.151,-.612),q(1.151,-3.778),
    q(1.151,-4.713),q(8.656,-4.713),q(8.656,-2.487),q(8.656,.118))
  k.flush('Q Hair · inside entrance, ceiling grid and white chairs')
}

// 275r only shows the first stretch. The dogleg beyond the fire doors
// is inferred, terminating at the distant pair of doors in 278l.
function turn(g){
  const {post,q,k}=g
  const [X]=washHall
  const z0=cz+22.041,z1=19.592,z2=22.842
  const u=cx-tail,U=cx-head,v=X-2.344,V=X+1.126
  interior(g,u,U,z0,z1,high)
  lining(g,[u,z1],[u,z0],high)
  lining(g,[U,z0],[U,z1],high)
  interior(g,v,U,z1,z2,high)
  lining(g,[v,z1],[u,z1],high)
  lining(g,[U,z1],[U,z2],high)
  lining(g,[U,z2],[V,z2],high)
  interior(g,v,V,z2,touchDown,high)
  lining(g,[v,touchDown],[v,z1],high)
  lining(g,[V,z2],[V,touchDown],high)
  post((v+V)*.5,touchDown-.038,V-v,.083,high,3.255,plaster)
  for(let j=0;j<3;j++){
    const x=X+.562+j*3.117
    light(g,x,21.33,high,.077,.9)
    light(g,X-.512,23.794+j*2.312,high,.063,.796)
  }
  for(let i=0;i<2;i++)light(g,cx,z0+1.101+2.22*i,high,.081,.835)
  const c=edge(g,[v,z1],[u,z1])
  for(let j=0;j<6;j++){
    c.bar(.831+j*.821,1.573+j*.821,.166,2.451,0xcecbc5,.068,.018)
    c.bar(1.392+j*.821,1.416+j*.821,1.008,1.302,metal,.027,.087)
  }
  const e=edge(g,[U,z2],[V,z2])
  e.bar(.41,2.513,.511,2.098,0xb4b0a9,.128,.033)
  e.panel(.48,2.431,.567,2.019,0x777776,.172)
  for(let j=0;j<4;j++){
    const x=.563+j*.452
    for(const y of [.674,1.297])e.panel(x,x+.357,y,y+.524,j%3?0xeee7dc:0xb0c5c8,.184)
  }
  k.passage('Services · Q Hair to laundry doors',q(cx,cz),q(cx,1.847),q(cx,8.486),
    q(cx,14.968),q(cx,21.266),q(X-.417,21.266),q(X-.417,26.578),q(X-.417,touchDown))
}

export function serviceArcade(l){
  const g=room(l,0,0,0,serviceFloor),s=room(g,cx,cz,pi/2)
  approach(s)
  landing(s)
  studio(s)
  turn(g)
  g.k.flush('North court · connecting service passages')
}
