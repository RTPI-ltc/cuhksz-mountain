// Panorama 86404086, two open kitchens, the recessed service door
// and then two glazed hatches. Local X runs along the windows. Origin
// at the panorama eye projected onto the floor (see measure-floor.py).
import {room} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {signs,pi} from './site.js'
import {column,beam} from './spatial.js'
import {capsule,dishes} from './dining-fittings.js'
import {windPrint} from './wind-prints.js'
import {tallWindow,handoff,attendant} from './handoff.js'

const peach=0xd19e7b,light=0xf5d096,stone=0xf4eee4,black=0x282726
const green=0x76b088,steel=0xb5b5ab,base=0x584338
const windows=[
  // left jamb, right jamb, sign, order, customer lane, side screen, lid depth
  [-4.79,-1.307,'尝碰面',28,-2.698,-1,0],
  [-.566,3.867,'南洋小筑',4,2.239,1,0],
  [5.786,8.657,'粤味轩',29,7.982,1,.972],
  [9.386,13.547,'卤味档口',30,10.273,1,1.091]
]

// Artwork drawn directly on a small shared sheet. The plaques have
// different lengths. Each has a white symbol and a recessed underscoring.
function icons(g){
  g.fillStyle=g.strokeStyle='#fff9df'
  g.lineCap='round';g.lineWidth=6
  function stroke(...pts){
    g.beginPath()
    for(const [x,y] of pts)g.lineTo(x,y)
    g.stroke()
  }
  function bowl(x,y,r){
    g.beginPath();g.arc(x,y,r,0,pi);g.fill()
    g.fillRect(x-r*.48,y+r*.89,r*.96,5)
  }
  bowl(64,68,46)
  for(let i=0;i<3;i++){
    g.beginPath();g.arc(44,65,9+i*6,pi,2*pi);g.stroke()
    stroke([58+i*8,61],[58+i*8,26])
  }
  stroke([55,26],[112,12]);stroke([55,29],[112,29])
  g.translate(128,0)
  for(let j=0;j<3;j++){
    const u=29+j*12,y=39+16*j
    stroke([64-u,y],[64-u*.64,y-2],[64,y-22],[64+u*.64,y-2],[64+u,y])
  }
  stroke([64,6],[64,19]);bowl(64,77,35)
  g.translate(128,0)
  for(const x of [22,41,61,81,101]){g.beginPath();g.arc(x,48+Math.abs(62-x)*.39,14,0,2*pi);g.fill()}
  g.fillRect(29,59,66,42)
  stroke([30,112],[92,112])
  g.translate(128,0)
  g.fillRect(26,40,77,13);g.fillRect(36,21,57,10)
  bowl(64,59,43);stroke([18,64],[9,55]);stroke([110,64],[120,55])
}
function menu(g,w,h){
  g.fillStyle='#f3efe3';g.fillRect(0,0,w,h)
  for(const [i,[,,label]] of windows.entries()){
    const x=256*i
    g.fillStyle='#282434';g.font='bold 23px "PingFang SC",sans-serif';g.textAlign='center'
    g.fillText(label,x+128,28)
    for(const u of [x+9,x+134]){
      g.fillStyle='#aa3448';g.fillRect(u,37,112,9)
      for(let v=0;v<5;v++){
        g.fillStyle='#473b35'
        g.fillRect(u,56+v*15,31+(i*11+v*17)%45,3)
        g.fillRect(u+91,56+v*15,15,3)
        g.fillStyle='#d6bf9d';g.fillRect(u,65+v*15,112,1)
      }
    }
  }
}
function plaque(s,x,label,id){
  const {k,q}=s
  const w=id===0?2.707:2.179
  capsule(s,x,.473,w,2.719,3.148,0x4b241a,.095)
  const sign=edge(s,[x-w*.5,0],[x+w*.5,0])
  const a=w*.5-.43,b=w*.5+.735
  sign.sign(a,b,2.835,3.123,label,'',{fg:'#fffceb',font:'800'},.537)
  capsule(s,x+.149,.534,b-a-.087,2.766,2.82,0xffffeb,.016)
  const u=x-.604
  k.art.illustration('Wind · four kitchens',512,128,icons)(
    [q(u-.174,.538,2.755),q(u+.174,.538,2.755),q(u+.174,.538,3.113),q(u-.174,.538,3.113)],
    0xffffff,[[id/4,0],[(id+1)/4,0],[(id+1)/4,1],[id/4,1]])
}
function screen(s,x,j,angle){
  const f=room(s,x,-.143,angle)
  const {q,k}=f
  const p=(u,v,d=0)=>q(u,-v*.247+d,v+1.878)
  beam(k,p(0,.229,-.054),p(0,.644,-.054),.035,.034,frame)
  beam(k,p(-.405,.215,-.026),p(.405,.215,-.026),.048,.477,black)
  f.k.art.illustration('Wind · LCD menus',1024,136,menu)(
    [p(-.388,.009,.067),p(.388,.009,.067),p(.388,.426,.067),p(-.388,.426,.067)],
    0xffffff,[[j/4,0],[(j+1)/4,0],[(j+1)/4,1],[j/4,1]])
}
function pot(s,x,z,h,tone){
  column(s,x,z,.16,h,h+.214,steel,12,.216)
  column(s,x,z,.217,h+.214,h+.237,0xf2ede1,12)
  column(s,x,z,.194,h+.237,h+.241,tone,12)
  for(const m of signs)s.post(x+.224*m,z,.112,.041,h+.186,h+.211,black)
  beam(s.k,s.q(x+.109,z,h+.244),s.q(x+.262,z-.053,h+.515),.019,.025,0x76695d)
}
function backline(s,w,j){
  const {post,q}=s
  post(0,-2.402,w-.016,.11,.002,3.305,0xe0dad0)
  s.panel([-w/2,-2.336],[w/2,-2.336],.035,2.779,'porcelain',0xf0ece4)
  post(0,-1.979,w-.3,.677,.012,.851,0x979a96,steel)
  post(0,-1.984,w-.27,.732,.845,.898,0x787c75,steel)
  const u=(j%2?-.224:.173)*w
  post(u,-1.274,w*.514,1.416,2.185,2.549,metal,steel,0,true)
  post(u,-1.23,w*.566,1.444,2.122,2.228,0x596564,0x798887,0,true)
  for(let i=0;i<16;i++)post(u+(i-7.5)*w*.03,-.612,.039,.15,2.102,2.162,0x505852)
  post(u,-1.416,.672,.675,2.5,3.278,metal)
  pot(s,u,-1.88,.899,j%2?0x9e521a:0xd9c88d)
  for(let i=0;i<2;i++){
    const x=(j%2?1:-1)*(.48+i*.471)
    post(x,-1.912,.43,.467,.903,1.014,0x505558,steel)
    column(s,x,-1.901,.136,1.019,1.131,0x272725,10,.207)
    beam(s.k,q(x,-1.758,1.09),q(x-.094,-1.497,1.161),.052,.045,black)
  }
  for(const m of signs){
    const l=(w*.5-.071)*m
    post(l,-1.583,.114,1.655,.024,2.347,0xf0e7d7)
    if(j<2)for(let i=0;i<3;i++){
      post(l-m*.081,-1.149,.142,.496,1.36+i*.098,1.392+i*.098,i?0x428368:0xc66854)
    }
  }
}
function counter(s,panes,j){
  const [a,b,label,n,lane,side,depth]=windows[j]
  const mid=(a+b)*.5,w=b-a
  const f=room(s,mid,-5.075),{post,q,sign}=f
  const y=.861
  backline(f,w,j)
  attendant(f,j===1?.707:.253,-1.231,j%3,j%2?.068:-.115)
  if(j===1)attendant(f,-1.367,-1.245,1,pi-.132)
  post(0,-.403,w-.034,.782,.011,.765,peach)
  post(0,-.399,w-.015,.921,.782,y,stone,milk,0,true)
  post(0,.03,w-.034,.055,.035,.11,base)
  post(0,.037,w-.047,.063,.454,.772,green)
  post(0,.066,w-.045,.017,.717,.762,0xd5ff9a)
  post(0,.077,w-.035,.019,.763,.785,0xfeffdd)
  f.diffuser(0,.111,.766,w-.19,.042,1.976,.81,.308)
  for(let i=1;i<4;i++)post((i/4-.5)*w,.054,.012,.036,.1,.751,0x786754)
  post(0,-.144,w+.012,.541,2.303,2.772,0x517a53)
  post(0,.157,w,.045,2.304,2.329,0x3a533c)
  post(0,.159,w,.042,2.703,2.727,0xfdf7cc)
  const count=Math.ceil(w/.052)
  for(let i=0;i<count;i++)post(w*((i+.5)/count-.5),.147,.017,.032,2.321,2.707,0x85b882)
  f.diffuser(0,.181,2.698,w-.14,.055,3,2.443,.412)
  for(const m of signs){
    post(m*(w*.5-.021),-.39,.054,.734,.011,2.356,stone)
    column(f,m*w*.283,-.343,.089,2.267,2.313,milk,10,.087,true)
    f.diffuser(m*w*.283,-.34,2.26,.119,.083,1.417,2.207,.717)
  }
  plaque(f,0,label,j)
  screen(f,side*(w*.5-.617),j,-side*.286)
  if(depth){
    for(let i=0;i<=3;i++){
      const x=(i/3-.5)*w
      post(x,-.624,.053,.095,.851,2.335,frame)
      if(i===3)break
      const u=x+w/3
      panes.push([q(x,-.624,1.488),q(u,-.624,1.488),q(u,-.624,2.282),q(x,-.624,2.282)])
      if(i===0||i===2)panes.push([q(x,-.624,.881),q(u,-.624,.881),q(u,-.624,1.472),q(x,-.624,1.472)])
    }
    post(0,-.621,w,.081,1.455,1.511,frame)
  }
  // Leave the serving approach clear of trays. Each shop has its own
  // pickup centre. The white front ledge carries the order directly.
  const offset=lane-mid
  // A guided visitor faces the centre of the plaque. The serving tray
  // on the ledge is offset so the rider can reach it past the bowls.
  handoff(f,n,offset,-.094,y,{view:tallWindow,look:f.q(0,.537,2.935)})
  dishes(f,0,depth?-.421:-.624,w-.514,y)
  const u=offset>0?-.624:.68
  for(let i=0;i<6;i++)post(u,-.192,.394,.303,y+.018*i,y+.018*i+.016,0xe2ded5,milk)
  post(u+.37,-.147,.226,.073,y,y+.284,0xfff6df)
  for(let i=0;i<4;i++)post(u+.368,-.109,.167-i*.019,.01,y+.218-.043*i,y+.231-.043*i,i?0xa78759:0xa23829)
  return {n,label,x:lane}
}


export function cart(s,x,z,a=0){
  const f=room(s,x,z,a),{post}=f
  for(const m of signs)for(const d of signs){
    const u=m*.542,v=d*.262
    post(u,v,.034,.047,.102,1.073,steel)
    post(u,v,.126,.067,.003,.124,black)
    post(u,v,.093,.073,.061,.163,metal)
  }
  for(const j of [0,1]){
    const h=j?.92:.164
    post(0,0,1.121,.579,h-.043,h,metal,steel,0,true)
    post(0,.278,1.129,.028,h-.096,h-.028,0x909490)
    for(const m of signs){
      post(0,.266*m,1.112,.02,h+.094,h+.116,steel)
      post(.547*m,0,.023,.538,h+.101,h+.132,metal)
    }
    for(let i=0;i<(j?3:2);i++){
      const u=(i-(j?1:.5))*(j?.353:.527)
      if(j){
        post(u,0,.337,.489,h,h+.113,0xe7e5d5,milk)
        post(u,-.008,.302,.453,h+.114,h+.117,0xc9c5a9)
        post(u,.248,.102,.008,h+.027,h+.072,0xbb9c79)
      }else for(let n=0;n<14;n++)
        post(u,0,.481,.363,h+.034*n,h+.034*n+.028,0xe7e5d6,milk)
    }
  }
}
export function queueRails(s,lines){
  for(const line of lines){
    let last
    for(const [x,z,dark] of line){
      const hue=dark?0x302922:steel
      column(s,x,z,.152,.001,.025,hue,14)
      column(s,x,z,.151,.025,.045,hue,14,.086)
      column(s,x,z,.026,.045,.878,metal,8)
      column(s,x,z,.046,.813,.916,dark?black:metal,8)
      const p=s.q(x,z,.88)
      if(last)beam(s.k,last,p,.012,.057,dark?0xb4a067:0xe0c890)
      last=p
    }
  }
}
export function windowsAndRails(s,panes){
  const {post,q}=s
  const Z=-5.075
  post(4.35,-5.736,18.857,1.734,2.732,3.24,peach,peach,0,true)
  post(4.35,-4.896,18.892,1.059,3.141,3.274,peach,peach,0,true)
  post(4.35,-4.843,18.893,.032,2.901,2.927,0xffefb1)
  for(let j=0;j<10;j++){
    const x=-4.197+1.896*j
    s.diffuser(x,-4.442,3.13,.084,.084,2.61,2.841,.727)
    s.diffuser(x,-4.805,2.915,1.801,.046,1.47,2.581,.611)
  }
  for(const [L,R] of [[-5.173,-4.79],[-1.307,-.566],[3.867,4.168],[5.476,5.786],[8.657,9.386],[13.547,13.786]]){
    post((L+R)*.5,Z-.664,R-L,1.441,0,2.781,peach)
    post((L+R)*.5,Z+.057,R-L,.04,.014,.095,base)
  }
  // The doorway is recessed between the open service pass and the
  // darker sash windows. It goes behind the serving line.
  post(4.82,-6.745,1.361,.109,0,2.868,0xd4dfdd)
  for(const m of signs){
    post(4.818+m*.577,-5.758,.094,.063,.018,2.597,black)
    post(4.818+m*.293,-5.764,.549,.039,.006,.161,frame)
    post(4.818+.036*m,-5.619,.026,.051,.942,1.429,metal)
    const a=4.818+m*.571,b=4.818+m*.023
    panes.push([q(a,-5.704,.125),q(b,-5.704,.125),q(b,-5.704,2.518),q(a,-5.704,2.518)])
  }
  post(4.819,-5.747,.045,.068,.017,2.593,black)
  post(4.819,-5.746,1.21,.065,2.518,2.625,black)
  post(4.82,-5.821,1.344,1.693,2.624,2.817,peach,peach,0,true)
  post(4.816,-6.259,.576,.194,2.574,2.626,0xe8feff,0xffffff,0,true)
  post(9.022,-5.008,.536,.032,1.268,2.206,0xf0e7ac)
  s.sign([8.771,-4.986],[9.273,-4.986],2.01,2.178,'今日供应','',{bg:'#89af72',fg:'#f8ffdb'})
  for(let i=0;i<9;i++)post(8.96,-4.98,.215+.076*(i%3),.012,1.36+i*.068,1.381+i*.068,0xb19772)
  cart(s,-.948,-4.383)
  cart(s,11.552,-4.453)
  queueRails(s,[
    [[-3.168,-3.666,1],[-3.181,-2.671,1],[-3.18,-1.781,1]],
    [[-2.22,-3.711,1],[-2.185,-2.677,1],[-2.128,-1.814,1]],
    [[-.624,-3.691],[-.605,-3.069,1],[-.581,-2.575],[-.556,-1.742,1]],
    [[.916,-3.656,1],[.941,-2.696,1],[.942,-1.945,1]],
    [[1.717,-3.58]],
    [[2.836,-3.512],[2.857,-2.73,1],[2.821,-1.93,1]],
    [[5.832,-3.626],[5.805,-2.706],[5.811,-1.838]],
    [[6.635,-3.719],[6.609,-2.696],[6.578,-1.873]],
    [[7.408,-3.678,1],[7.34,-2.744,1],[7.294,-1.829,1]],
    [[8.47,-3.684,1],[8.504,-2.714,1],[8.548,-1.828,1]],
    [[9.791,-3.726],[9.782,-2.701],[9.805,-1.749]],
    [[10.761,-3.71],[10.79,-2.696],[10.808,-1.746]],
    [[12.234,-3.698,1],[12.238,-2.698,1],[12.217,-1.745,1]]
  ])
  return windows.map((row,j)=>counter(s,panes,j))
}

// The oblique booth is a separate, freestanding unit. Its near corner
// turns away from the handwash station. Keep a slit under the clear sash.
export function snacks(s,panes){
  const f=room(s,-4.241,.515,-1.16),{q,post,sign}=f
  const colour=0xdcd8bf,shadow=0x968e79
  const w=4.393,r=.635,a=1.383,center=1.523
  post(0,-1.003,w,1.997,.055,.888,colour)
  post(0,-1.34,w,.966,.884,.96,steel,milk)
  post(0,-.481,w,.854,.879,.926,shadow,steel)
  post(0,-1.938,w,.126,0,2.561,metal)
  post(0,-.984,w,2.083,2.173,2.394,colour,colour,0,true)
  post(0,-.926,w-.176,1.917,2.391,2.702,frame)
  post(0,-.288,w-.279,.668,2.394,2.646,0x252220)
  post(0,.052,w-.352,.022,2.419,2.614,0x494139)
  for(let i=0;i<4;i++)post(0,.06,w-.366,.021,2.44+.045*i,2.457+i*.045,0x352f27)
  post(0,-.05,2.864,.073,2.731,3.042,0x26352b)
  sign([-1.363,.004],[.464,.004],2.744,3.042,'轻食　 LIGHT SNACKS','',{fg:'#efffea',font:'800'})
  for(let i=0;i<4;i++)capsule(f,.631+i*.202,.003,.187,2.817,3.001,0xe3fed7,.036)
  post(1.017,.003,.803,.028,2.754,2.781,0xbeeb95)
  for(let i=0;i<7;i++)post(0,-.162-i*.255,w-.112,.055,2.675,2.757,0x736458)
  for(const m of signs){
    post(m*(w/2-.07),-1.016,.143,2.161,.031,2.753,colour)
    post(m*(w/2-.095),-.046,.186,.182,0,2.38,colour)
    for(let j=0;j<17;j++){
      const t=i=>pi*(i/17-.5)
      const p=(i,z)=>q(m*(a+r*Math.cos(t(i))),z,center+r*Math.sin(t(i)))
      const o=i=>q(m*(w*.5-.035),.081,center+r*Math.sin(t(i)))
      f.k.quad(p(j,.081),o(j),o(j+1),p(j+1,.081),colour)
      f.k.quad(p(j,.081),p(j,-.104),p(j+1,-.104),p(j+1,.081),shadow)
    }
    post(m*1.288,-1.537,.921,.761,.953,1.554,0xe9e1c7)
    post(m*1.288,-1.151,.882,.038,1.114,1.398,0x585348)
    for(let i=0;i<4;i++)post(m*1.307,-1.121,.661,.024,1.159+i*.055,1.181+i*.055,0xa19b86)
    column(f,m*.561,-1.016,.27,.955,1.227,metal)
    column(f,m*.561,-1.016,.284,1.226,1.259,steel)
    column(f,m*.561,-1.016,.061,1.257,1.321,black)
  }
  post(0,.025,w,.139,.112,.714,0xbebda8)
  post(0,.03,w,.124,.728,.896,colour)
  post(0,.023,w,.129,2.155,2.351,colour)
  post(0,.029,w,.131,.049,.197,colour)
  for(let j=0;j<4;j++){
    const L=-2.028+1.014*j,R=L+1.014
    const h=j===3?1.431:.91
    panes.push([q(L,-.076,h),q(R,-.076,h),q(R,-.076,2.165),q(L,-.076,2.165)])
    post(L,-.074,.016,.036,h,2.161,metal)
    post((L+R)*.5,-.074,1.014,.039,h,h+.023,steel)
    if(j!==3)dishes(f,(L+R)/2,-.61,.93,.926)
  }
  post(1.399,.111,.85,.492,.866,.926,metal,milk,0,true)
  handoff(f,31,1.365,.186,.926)
  post(.058,-.041,1.968,.033,1.538,1.559,light)
  sign([.116,-.021],[.535,-.021],1.342,1.508,'按需点餐','Order as Needed',{fg:'#3c2e26',bg:'#fff9e9'})
  queueRails(f,[[[.543,.923],[-.338,.927],[-1.172,.877],[-1.153,1.944]]])
  cart(f,-2.578,.963,pi*.5)
  const toQueue=[s.q(.086,-.568),q(1.368,2.541),q(1.366,1.663),q(1.365,.911)]
  return {n:31,label:'轻食档口',points:toQueue}
}

export function sink(s){
  const f=room(s,-4.822,-3.226,-1.16),{post,q,k}=f
  post(0,-.712,3.213,.161,.011,3.286,0xe6d9c4)
  post(0,-.243,1.126,.589,.677,.842,steel)
  post(0,-.262,1.032,.463,.841,.847,0x616060)
  for(const m of signs){
    post(0,-.262+.26*m,1.131,.053,.832,.879,metal,steel)
    post(m*.517,-.262,.059,.519,.83,.879,metal,steel)
    for(const d of signs)post(m*.503,-.23+d*.219,.048,.041,.015,.689,metal)
  }
  column(f,0,-.536,.019,.867,1.109,metal,8)
  post(0,-.431,.041,.181,1.085,1.122,steel)
  post(0,-.34,.051,.068,1.044,1.102,metal)
  beam(k,q(0,-.237,.678),q(0,-.237,.28),.045,.045,metal)
  beam(k,q(0,-.237,.28),q(0,-.657,.28),.045,.045,metal)
  post(.651,-.589,.28,.132,1.233,1.456,0x355850)
  post(.651,-.586,.24,.128,1.17,1.233,milk)
  column(f,-.862,-.193,.125,.007,.26,0x395472,10,.164)
  f.sign([-.517,-.609],[.342,-.609],.989,1.381,'洗手处','HAND WASH',{fg:'#37754f',bg:'#f6f0cf'})
  post(0,-.536,1.417,.091,1.748,2.482,black)
  windPrint(f,0,-.483,1.769,1.373,.693,-1)
  post(.606,-.485,.038,.021,1.755,1.766,0x84da93)
}
