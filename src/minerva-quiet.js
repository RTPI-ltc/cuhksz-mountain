// The two 心斋 use the same rush mats and small furnishings. The window,
// clock and hanging scrolls follow 81098634. Its wing is not identified.
import {pi,signs} from './site.js'
import {closedLeaf} from './minerva-thresholds.js'
import {frame,milk,metal} from './envelope.js'
import {room,white,ink} from './community-rooms.js'
import {pot} from './sports-fixtures.js'
import {retreatPrints,inkWall} from './minerva-ink.js'
import {column,beam} from './spatial.js'
import {splitAC} from './shared-kitchen.js'
import {squish} from './dili-common.js'
import {lounge} from './library-fixtures.js'
import {flowers} from './dili-quiet.js'
import {counterTable,tv} from './north-rooms.js'
import {bay,height as H,curtain,cassette} from './minerva-fit.js'

function mats(s,w,d){
  const {k,q}=s
  const mat=k.art.illustration('Minerva · rush weave',384,384,(c,W,H)=>{
    c.fillStyle='#343842';c.fillRect(0,0,W,H)
    for(let i=0;i<96;i++){
      let y=5+i*4
      for(let j=0;j<48;j++){
        const x=6+j*8
        c.fillStyle=['#ce9e50','#c6924c','#d1a455','#c89941'][(j*123+i*7+j*i)%4]
        c.fillRect(x,y,8,4)
        c.fillStyle=(i+j)%2?'#b18e43':'#e6b56c'
        c.fillRect(x,y+.5,7,1)
      }
    }
    c.fillStyle='#30353f';c.fillRect(W-5,0,5,H);c.fillRect(0,H-5,W,5)
    for(let i=0;i<96;i++){
      c.fillStyle='#635c4a';c.fillRect(0,4*i,4,1);c.fillRect(W-5,4*i,4,1)
    }
  })
  const nx=4,nz=3,a=(w-.225)/nx,b=(d-1.386)/nz
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const x=.063+i*a,z=-1.268-j*b
    mat([q(x,z,.024),q(x+a,z,.024),q(x+a,z-b,.024),q(x,z-b,.024)])
  }
}

function rattan(f,x,z,print,double=false){
  const w=1.306,d=.653,h=.382,{post,q}=f
  const weave=points=>print(points,15,592,651,159)
  post(x,z,w,d,h-.065,h,0xb67d47)
  for(const j of signs){
    const u=x+j*.61
    post(u,z,.086,d,.027,h,0xbb8855)
    weave([q(u+j*.046,z+j*d/2,.033),q(u+j*.046,z-j*d/2,.033),
      q(u+j*.046,z-j*d/2,h),q(u+j*.046,z+j*d/2,h)])
    const v=z+j*.329
    weave([q(x-j*w/2,v,h-.065),q(x+j*w/2,v,h-.065),q(x+j*w/2,v,h),q(x-j*w/2,v,h)])
    for(let i=0;i<9;i++)post(u,z-.285+i*.07,.093,.014,.055,h+.003,0xe2b572)
  }
  weave([q(x-w/2,z+d/2,h+.004),q(x+w/2,z+d/2,h+.004),q(x+w/2,z-d/2,h+.004),q(x-w/2,z-d/2,h+.004)])
  post(x,z,1.108,.484,h+.006,h+.013,0xf5e6bc)
  // At the window end, red blossom branches lie low over a black bowl.
  column(f,x+.403,z-.021,.053,h+.016,h+.074,0x44302c,12,.096)
  for(const [u,v,H] of [[.291,.107,.128],[.452,-.151,.22],[.367,-.124,.203],[.489,.119,.108]]){
    beam(f.k,q(x+.4,z,h+.043),q(x+u,z+v,h+H),.009,.009,0x703b26)
    for(let i=0;i<3;i++)squish(f,x+u+.024*Math.cos(i*2),z+v+.024*Math.sin(i*2),h+H+i*.007,.047,.043,.044,i?0xdc3434:0x931620)
  }
  // Tissue holder and standing card on the entrance end of the table.
  post(x-.421,z,.169,.219,h+.014,h+.098,0x452b1e)
  post(x-.42,z,.044,.114,h+.091,h+.14,white)
  post(x-.357,z,.014,.193,h+.074,h+.322,0x695338)
  for(const j of signs){
    const u=x-.357+j*.009
    print([q(u,z+j*.091,h+.082),q(u,z-j*.091,h+.082),q(u,z-j*.091,h+.316),q(u,z+j*.091,h+.316)],704,592,121,154)
  }
  for(const j of double?signs:[1])for(let i=0;i<2;i++){
    const u=x+(i-.5)*.578,v=z+j*.566,n=i?j<0?2:1:j<0?0:3
    column(f,u,v,.219,.025,.175,0xb9773b,22,.231)
    for(let b=0;b<7;b++)column(f,u,v,.232+.008*Math.sin(b*.534),.04+.019*b,.05+.019*b,b%2?0xe7b467:0xd19853,22)
    const tone=[0xe7cdaa,0xdc7024,0x1e5b3d,0x2a442e][n]
    post(u,v,.444,.408,.177,.243,tone)
    squish(f,u,v,.211,.485,.461,.098,tone)
    const p=(a,b)=>q(u+.226*j*a,v+.215*j*b,.263)
    print([p(-1,-1),p(1,-1),p(1,1),p(-1,1)],9+n*246,347,214,214)
  }
}
function silverBag(s,x,z){
  // The squat beanbag has folded, slightly metallic cloth and a depressed seat.
  const tone=[0x8b8172,0xa89d8a,0xc4b5a0,0xc9c2b4,0xb9ab98,0x90887c,0x877b6d,0x777267]
  s.k.revolved(11,36,(i,a)=>{
    const t=i*pi/11-pi/2,v=Math.sin(t),p=i/11
    const seam=Math.sin(a*8+.832*v)
    const tuck=.048*Math.sin(a*4-4*v)+.039*seam+.031*Math.sin(a*12+1.4*v)
    const r=Math.cos(t)*(1-.114*v+tuck)
    const shade=(Math.round((seam+1)*2)+i%2+(v<-.4?2:0))%8
    return [s.q(x+.527*r*Math.cos(a)-.061*v,z-.464*r*Math.sin(a)-.058*v,
      .379+.358*v-.147*p**13-.082*r*Math.sin(a)+tuck*.578*r),tone[shade]]
  })
}
export function retreat(s,glass,w,d,id='C',H=3.421){
  const {post,q,k}=s,a=w/2,c=id==='C',door=a+(c?.068:.217),ww=c?.778:.976
  const green=0xc3d596,print=retreatPrints(s)
  const {left,right,back}=bay(s,glass,w,d,door,id,'心斋',null,[[a-ww,a+ww,.663,2.288,3]],
    {paint:green,windowPaint:0xe7d8c3,h:H,skirting:0x6f6962,gallery:c,single:c,floor:'polished',tintFloor:0xcbbcb2})
  back.bar(a-ww,a+ww,1.143,1.196,0x494644,.107,-.047)
  back.bar(a-ww-.028,a+ww+.027,.621,.671,white,.234,-.033)
  back.bar(a-ww,a+ww,.969,1.004,metal,.042,-.189)
  for(let i=0;i<=12;i++){
    const u=a-ww+ww*i/6
    back.bar(u-.009,u+.009,.66,.98,metal,.016,-.189)
  }
  const z=-d+.339
  for(const j of signs)curtain(s,a+j*(ww+.213),z,.538,2.475,0x544844,.048)
  splitAC(s,a,-d+.186,H-.066)
  post(a,-d+.233,2*ww+1.009,.152,2.42,2.488,0x514944)
  post(a+.838,-d+.169,.514,.107,H-.381,H-.313,0x867c69)
  post(a+1.091,-d+.169,.067,.092,H-.493,H-.336,0x867c69)
  // The upper face shows a small circular extractor between two battens.
  column(s,a+.117,-3.03,.231,H-.067,H-.013,0xbeb5a4,18)
  for(let j=0;j<3;j++){
    const v=2*pi*j/3
    post(a+.117+.097*Math.cos(v),-3.03+.097*Math.sin(v),.182,.094,H-.078,H-.067,0xe4dbc8,milk,v,true)
  }
  column(s,a+.117,-3.03,.041,H-.084,H-.071,0x9b9587,10)
  mats(s,w,d)
  inkWall(left,right,d,print,c?0:.043)
  for(const v of [-1.817,-d+1.593]){
    post(a,v,.064,1.233,H-.091,H,0xf7efea,white,0,true)
    s.diffuser(a,v,H-.107,.084,1.226,4.159,H-.235,1.1)
  }
  if(c)rattan(room(s,2.153,-3.911,-pi/2),0,0,print,true)
  else rattan(s,a,-d+.397*d,print)
  silverBag(s,.84,-d+.785)
  // Thin white air purifier faces the room. The small dark stand is beside
  // it, outside the box footprint. There is a second light by the curtain.
  post(w-.257,-2.145,.304,.414,.036,.671,white)
  post(w-.257,-2.145,.309,.421,.66,.679,metal)
  for(let i=0;i<7;i++)post(w-.357+i*.033,-2.145,.011,.398,.677,.684,frame)
  post(w-.257,-1.933,.076,.014,.438,.518,ink)
  for(const m of [.146,.23])post(w-.246,-2.145,.318,.419,m,m+.012,0xb4ac9d)
  for(const [u,v] of [[w-.27,-d+.518],[w-.602,-2.145]]){
    column(s,u,v,.091,.027,.059,0xb59674,10)
    column(s,u,v,.044,.048,.195,0xc1996d,10,.076)
    squish(s,u,v,.239,.183,.189,.174,0xfff8e6)
  }
  column(s,w-.608,-d+.596,.081,.027,.27,0xceac86,12,.069)
  for(const e of [right,left]){
    for(const u of [d*.162,d*.738]){
      e.bar(u-.152,u+.164,.261,.359,white,.021,.021)
      for(const h of [-.077,0,.077])e.bar(u+h,u+h+.038,.291,.322,0x8b8682,.013,.04)
    }
  }
  const x=w-.36
  post(x,-.886,.573,1.234,.085,.819,milk)
  for(const v of [-.398,-1.429])post(x,v,.487,.064,.014,.095,frame)
  post(x-.286,-.882,.016,.007,.087,.808,metal)
  post(x,-.886,.598,1.247,.81,.847,0xb8a48a)
  flowers(s,x,-.812,.848,0xda8554)
  flowers(s,x,-1.188,.848,0xfff9ea)
  if(c){
    post(w-.668,-1.664,.213,.204,.025,.149,0x364f83)
    column(s,w-.664,-1.666,.134,.132,.174,0x252837,10)
    post(w-.395,-.179,.196,.295,.032,.885,0xefece4)
    for(const y of [.112,.507])post(w-.279,-1.739,.372,.338,y,y+.038,0x70472a)
    for(const u of [w-.121,w-.435])for(const v of [-1.596,-1.879])post(u,v,.033,.04,.028,.541,0x63462b)
    flowers(s,w-.279,-1.743,.548,0xcf5a42)
    post(.367,-.226,.088,.119,2.738,2.821,ink)
    column(s,.367,-.234,.073,2.801,2.877,white,12)
    post(door,-.099,.227,.059,2.879,2.955,white)
    post(door+.671,-.091,.091,.037,1.711,1.819,0x174337)
  }
  k.passage('Minerva · '+id+' tatami room',q(door,-1.204),q(1.237,-1.879),q(1.212,-2.945))
}

function audio(s,glass){
  const W=6.579,D=5.723,{k,post,q}=s
  const {right,entry,front}=bay(s,glass,W,D,3.756,'C 1F','影音空间',null,[[.726,2.371],[3.958,5.324]],{floor:'officeCarpet',tintFloor:0xfff8ed})
  for(const x of [1.559,4.646])curtain(s,x,-D+.248,1.889)
  // A second closed door is visible through the art studio. Avoid
  // assigning it a room number without a clear sign in the photograph.
  closedLeaf(front,5.513)
  for(let i=0;i<9;i++)post(3.286,-.473-.59*i,6.351,.015,H-.013,H+.011,0xbeb9a9)
  post(2.934,-D*.46,3.536,2.17,H-.069,H,0xfffbf3,white,0,true)
  for(const i of signs)s.diffuser(2.917+i*1.011,-D*.46,H-.094,1.977,1.801,4.415,H-.139,1.288)
  cassette(s,5.26,-2.318)
  const stage=[[W-.084,-4.625],[W-.084,-1.192]]
  for(let i=0;i<=12;i++){
    const t=pi*i/12
    stage.push([W-.437-1.015*Math.sin(t),-2.91+1.716*Math.cos(t)])
  }
  s.base(stage,0,.196,0xd8b287,0xefd69f)
  right.bar(1.181,4.568,1.109,2.581,ink,.084,.012)
  right.bar(1.21,4.541,1.136,2.554,0xa8a3a4,.036,.077)
  right.bar(1.221,4.354,.262,.354,ink,.172,.138)
  for(const j of signs){
    for(const x of [.464,W-.527])post(x,-D*.5+j*2.284,.372,.337,2.139,2.773,ink)
    post(W-1.724,-D*.5+.141,.062,.068,2.918,H,metal)
  }
  post(W-1.71,-D*.5+.147,.539,.384,2.827,3.012,white,milk,0,true)
  post(W-1.444,-D*.5+.147,.043,.129,2.862,2.983,ink)
  post(W-.558,-.582,.466,.691,.061,1.359,ink)
  for(let i=0;i<6;i++){
    post(W-.796,-.59,.027,.582,.211+i*.182,.309+i*.182,frame)
    post(W-.818,-.432,.027,.088,.245+i*.182,.277+i*.182,i%2?0x576bd1:0x74b9d9)
  }
  tv(s,W-.681,-D+.738,1.156,1.079,pi/2,true)
  lounge(s,.677,-2.537,2.443,pi/2,0xc9b9a6)
  pot(s,.642,-.571,.916)
  pot(s,.688,-D+.812,1.167)
  for(const j of signs)post(3.218+.527*j,-D+.544,.532,.491,.059,.458,j>0?milk:0xdf372a)
  for(const [x,z] of [[1.971,-3.684],[2.115,-2.144],[3.21,-3.062],[4.081,-4.019],[4.17,-1.993]]){
    squish(s,x,z,.31,1.098,1.079,.678,0xb5a792,1)
  }
  counterTable(s,1.839,-.513,1.788,.67,.753,white)
  for(const j of signs){
    column(s,1.566+.124*j,-.51,.037,.782,1.024,frame)
    squish(s,1.566+.124*j,-.51,1.053,.1,.101,.117,ink)
  }
  k.passage('Minerva · microphone table',q(3.756,-.227),q(3.719,-.997),q(2.106,-1.314))
  k.flush('Minerva · C1 screening and music')
}

export function quietRooms(s,glass){
  audio(room(s,10.622,0,pi),glass)
  // Fit the four tatami columns between narrower side partitions.
  for(const x of [11.053,15.251]){
    s.post(x,2.8615,.862,5.723,0,H,white)
    s.post(x,.007,.862,.156,.014,H,white)
    s.post(x,.007,.862,.164,.011,.09,ink)
  }
  retreat(room(s,14.82,0,pi),glass,3.336,5.723,'C',3.316)
  s.k.flush('Minerva · the retreat in C')
}
