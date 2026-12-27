// Panorama 86404086, two open kitchens, the recessed service door
// and then two glazed hatches. Local X runs along the windows. Origin
// at the panorama eye projected onto the floor (see measure-floor.py).
import {room} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {signs,pi} from './site.js'
import {column,beam} from './spatial.js'
import {capsule,dishes} from './dining-fittings.js'
import {lightBox,snackPrep,handWash,counterDetails,strip} from './wind-details.js'
import {windPrint} from './wind-prints.js'
import {tallWindow,handoff,attendant} from './handoff.js'

const peach=0xd4976b,stone=0xf4eee4,black=0x282726
const green=0x71ae71,steel=0xb5b5ab,base=0x584338
const windows=[
  // left jamb, right jamb, sign, order, customer lane, side screen, lid depth
  [-4.489,-1.234,'尝碰面',28,-2.525,-1,0],
  [-.528,3.686,'南洋小筑',4,2.102,1,0],
  [5.477,8.103,'粤味轩',29,7.423,1,.972],
  [8.876,13.562,'卤味档口',30,9.861,1,1.091]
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
        g.fillStyle=['#a03835','#507446','#b17629'][v%3];g.fillRect(u+76,55+v*15,8,5)
      }
    }
  }
}
function plaque(s,x,label,id){
  const {k,q}=s
  const w=id===0?2.53:2.054
  capsule(s,x,.473,w,2.563,2.963,0x4b241a,.095)
  const sign=edge(s,[x-w*.5,0],[x+w*.5,0])
  const a=w*.5-.43,b=w*.5+.735
  sign.sign(a,b,2.661,2.945,label,'',{fg:'#fffceb',font:'800'},.537)
  capsule(s,x+.149,.534,b-a-.087,2.594,2.64,0xffffeb,.016)
  const u=x-.604
  k.art.illustration('Wind · four kitchens',512,128,icons)(
    [q(u-.174,.538,2.59),q(u+.174,.538,2.59),q(u+.174,.538,2.926),q(u-.174,.538,2.926)],
    0xffffff,[[id/4,0],[(id+1)/4,0],[(id+1)/4,1],[id/4,1]])
}
function screen(s,x,j,angle){
  const f=room(s,x,-.143,angle)
  const {q,k}=f
  const p=(u,v,d=0)=>q(u,-v*.247+d,v+1.804)
  beam(k,p(0,.229,-.054),p(0,.412,-.054),.035,.034,frame)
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
  post(u,-1.274,w*.514,1.416,2.224,2.549,metal,steel,0,true)
  post(u,-1.23,w*.566,1.444,2.119,2.246,0x596564,0x798887,0,true)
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
  const f=room(s,mid,-4.739),{post,q,sign}=f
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
  post(0,-.144,w+.012,.541,2.147,2.597,0x517a53)
  post(0,.157,w,.045,2.144,2.163,0x3a533c)
  post(0,.159,w,.042,2.54,2.571,0xfdf7cc)
  const count=Math.ceil(w/.052)
  for(let i=0;i<count;i++)post(w*((i+.5)/count-.5),.147,.017,.032,2.166,2.545,0x85b882)
  f.diffuser(0,.181,2.533,w-.14,.055,3,2.308,.412)
  for(const m of signs){
    post(m*(w*.5-.021),-.39,.054,.734,.011,2.169,stone)
    column(f,m*w*.283,-.343,.089,2.094,2.152,milk,10,.087,true)
    f.diffuser(m*w*.283,-.34,2.088,.119,.083,1.417,2.034,.717)
  }
  plaque(f,0,label,j)
  counterDetails(f,w,j)
  screen(f,side*(w*.5-.617),j,-side*.286)
  if(depth){
    for(let i=0;i<=3;i++){
      const x=(i/3-.5)*w
      post(x,-.624,.053,.095,.851,2.152,frame)
      if(i===3)break
      const u=x+w/3
      panes.push([q(x,-.624,1.488),q(u,-.624,1.488),q(u,-.624,2.165),q(x,-.624,2.165)])
      if(i===0||i===2)panes.push([q(x,-.624,.881),q(u,-.624,.881),q(u,-.624,1.472),q(x,-.624,1.472)])
    }
    post(0,-.621,w,.081,1.455,1.511,frame)
  }
  // Leave the serving approach clear of trays. Each shop has its own
  // pickup centre. The white front ledge carries the order directly.
  const offset=lane-mid
  // A guided visitor faces the centre of the plaque. The serving tray
  // on the ledge is offset so the rider can reach it past the bowls.
  handoff(f,n,offset,-.094,y,{view:tallWindow,look:f.q(0,.537,2.769)})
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
      column(s,x,z,.025,.045,.852,0x746e5f,10)
      s.post(x-.007,z+.024,.007,.004,.063,.796,0xdcd7a6)
      s.post(x+.024,z+.004,.003,.006,.063,.796,0xf6eec5)
      column(s,x,z,.038,.046,.077,0xa19b82,9)
      column(s,x,z,.044,.786,.811,steel,9)
      column(s,x,z,.044,.81,.901,dark?black:metal,10)
      column(s,x,z,.038,.901,.906,0xddd8c2,9)
      const p=s.q(x,z,.88)
      if(last)beam(s.k,last,p,.012,.057,dark?0xc1ac63:0xd6be79)
      last=p
    }
  }
}
export function windowsAndRails(s,panes){
  const {post,q}=s
  const Z=-4.739
  post(4.44,-5.327,18.783,1.711,2.569,3.142,peach,peach,0,true)
  post(4.44,-4.559,18.783,.973,2.982,3.122,peach,peach,0,true)
  strip(s,4.44,-4.439,18.757,2.731,.024)
  for(let j=0;j<10;j++){
    const x=-4.197+1.896*j
    s.diffuser(x,-4.434,2.747,1.801,.038,1.47,2.581,.918)
  }
  for(const [L,R] of [[-4.949,-4.489],[-1.234,-.528],[3.686,3.969],[5.213,5.477],[8.103,8.876],[13.562,13.814]]){
    post((L+R)*.5,Z-.664,R-L,1.441,0,2.781,peach)
    post((L+R)*.5,Z+.057,R-L,.04,.014,.095,base)
  }
  // The doorway is recessed between the open service pass and the
  // darker sash windows. It goes behind the serving line.
  post(4.595,-6.838,1.33,.118,0,2.711,0x596366)
  post(4.595,-6.761,.973,.021,.13,2.151,0x323940)
  for(const m of signs){
    post(4.592+m*.574,-5.738,.094,.063,.018,2.512,black)
    post(4.592+m*.284,-5.739,.542,.039,.006,.161,frame)
    post(4.592+.074*m,-5.637,.026,.049,.816,1.478,metal)
    const a=4.592+m*.563,b=4.592+m*.016
    panes.push([q(a,-5.724,.125),q(b,-5.724,.125),q(b,-5.724,2.488),q(a,-5.724,2.488)])
    post(4.59+.589*m,-4.638,.178,.021,1.477,1.532,0xefdfb7)
  }
  post(4.592,-5.735,.039,.065,.017,2.551,black)
  post(4.592,-5.739,1.21,.061,2.489,2.541,black)
  post(4.59,-5.742,1.333,1.755,2.544,2.642,peach,peach,0,true)
  post(4.592,-6.192,.617,.182,2.502,2.543,0xe8feff,0xffffff,0,true)
  s.diffuser(4.592,-6.192,2.487,.601,.162,2.141,2.133,.716)
  post(8.496,-4.671,.621,.036,1.301,2.234,0xb5b667)
  post(8.496,-4.647,.541,.017,1.422,2.126,0xfaf3d3)
  s.sign([8.229,-4.634],[8.766,-4.634],2.04,2.148,'今日供应','',{bg:'#eddca2',fg:'#a35238'})
  for(let j=-1;j<=1;j+=2)for(let i=0;i<10;i++){
    const x=8.488+.128*j
    post(x,-4.633,.202-.021*(i%3),.009,1.512+i*.051,1.524+i*.051,0xc68a76)
    post(x+.113,-4.633,.02,.009,1.513+i*.051,1.521+i*.051,0x84825a)
  }
  cart(s,-.889,-4.137)
  cart(s,10.945,-4.206)
  queueRails(s,[
    [[-3.009,-3.439,1],[-2.983,-2.521,1],[-2.989,-1.702,1]],
    [[-2.034,-3.386,1],[-2.084,-2.572,1],[-2.02,-1.731,1]],
    [[-.592,-3.424],[-.562,-2.887,1],[-.572,-2.447],[-.531,-1.63,1]],
    [[.872,-3.373,1],[.913,-2.591,1],[.89,-1.812,1]],
    [[1.61,-3.329]],
    [[2.638,-3.233],[2.712,-2.569,1],[2.691,-1.803,1]],
    [[5.433,-3.313],[5.422,-2.477],[5.421,-1.696]],
    [[6.225,-3.386],[6.199,-2.448],[6.249,-1.726]],
    [[7.012,-3.396,1],[6.958,-2.468,1],[6.946,-1.699,1]],
    [[7.951,-3.392,1],[7.981,-2.515,1],[8.006,-1.619,1]],
    [[9.276,-3.448],[9.252,-2.518],[9.258,-1.611]],
    [[10.381,-3.41],[10.401,-2.498],[10.373,-1.602]],
    [[11.642,-3.413,1],[11.671,-2.422,1],[11.72,-1.508,1]]
  ])
  return windows.map((row,j)=>counter(s,panes,j))
}

// The oblique booth is a separate, freestanding unit. Its near corner
// turns away from the handwash station. Keep a slit under the clear sash.
export function snacks(s,panes){
  const f=room(s,-4.322,.569,-1.109),{q,post,sign}=f
  const colour=0xdcd8bf,shadow=0x968e79
  const w=4.522,r=.576,a=1.396,center=1.567
  post(0,-1.003,w,1.997,.055,.962,colour)
  post(0,-1.34,w,.966,.884,.96,steel,milk)
  post(0,-.481,w,.854,.881,.921,shadow,steel)
  post(0,-1.938,w,.126,0,2.561,metal)
  post(0,-.984,w,2.083,2.163,2.329,colour,colour,0,true)
  post(0,-.926,w-.176,1.917,2.331,2.599,frame)
  post(0,-.288,w-.279,.678,2.336,2.588,0x252220)
  lightBox(f)
  for(let i=0;i<7;i++)post(0,-.162-i*.255,w-.112,.055,2.572,2.627,0x736458)
  for(const m of signs){
    post(m*(w/2-.07),-1.016,.143,2.161,.031,2.637,colour)
    post(m*(w/2-.095),-.046,.186,.182,0,2.38,colour)
    for(let j=0;j<17;j++){
      const t=i=>pi*(i/17-.5)
      const p=(i,z)=>q(m*(a+r*Math.cos(t(i))),z,center+r*Math.sin(t(i)))
      const o=i=>q(m*(w*.5-.035),.081,center+r*Math.sin(t(i)))
      f.k.quad(p(j,.081),o(j),o(j+1),p(j+1,.081),colour)
      f.k.quad(p(j,.081),p(j,-.104),p(j+1,-.104),p(j+1,.081),shadow)
    }
  }
  snackPrep(f)
  post(0,.025,w,.139,.112,.908,0xb9b491)
  for(const x of [-.706,.681])post(x,.094,.006,.006,.203,.896,0x77755c)
  post(0,.03,w,.161,.897,.984,colour)
  post(0,.074,w,.178,.89,.924,0xe8dfba,0xfff6cf,0,true)
  post(0,.023,w,.129,2.14,2.338,colour)
  post(0,.051,w,.122,2.249,2.269,0xa9977a)
  post(0,.029,w,.131,.049,.197,colour)
  for(let j=0;j<4;j++){
    const L=-2.028+1.014*j,R=L+1.014
    const h=j===3?1.425:.973
    panes.push([q(L,-.076,h),q(R,-.076,h),q(R,-.076,2.165),q(L,-.076,2.165)])
    post(L,-.074,.007,.027,h,2.161,steel)
    post((L+R)*.5,-.074,1.014,.039,h,h+.023,steel)
  }
  post(1.399,.157,.85,.518,.926,.987,metal,milk,0,true)
  handoff(f,31,1.365,.218,.987)
  sign([.833,-.041],[1.07,-.041],1.338,1.434,'按需点餐','',{fg:'#3c2e26',bg:'#fff9e9'})
  queueRails(f,[[[.543,.923],[-.338,.927],[-1.172,.877],[-1.153,1.944]]])
  cart(f,-2.578,.963,pi*.5)
  const toQueue=[s.q(.086,-.568),q(1.368,2.541),q(1.366,1.663),q(1.365,.938)]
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
  handWash(f)
  post(0,-.536,1.417,.091,1.748,2.482,black)
  windPrint(f,0,-.483,1.769,1.373,.693,-1)
  post(.606,-.485,.038,.021,1.755,1.766,0x84da93)
}
