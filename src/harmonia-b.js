// B shares the level of the upper terrace. Camera coordinates are local
// to each room, with -z looking out through its windows. The unseen
// sequence of corridor turns is inferred from the openings and room list.
import {room} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {pi} from './site.js'
import {paint,threshold,windowWall,services,roomFloor} from './harmonia-rooms.js'
import {cueRoom,pingRoom} from './harmonia-games.js'
import {quietRoom,television,deskRoom,bSeminar,bCommon} from './harmonia-club.js'

const H=3.543
const origin=[
  // number, name, x, z, angle, L,R,F,B, main door centre, turn, windows, blind, furniture
  [203,'美式桌球室',17.69,13.824,-pi/2,-1.052,5.653,-3.403,3.154,-.269,81,
    [[-.766,1.831,3,1.013,2.737,0],[2.548,5.334,3,1.016,2.74,0]],.252,cueRoom],
  [204,'学生活动室',16.434,21.757,pi,-2.778,2.107,-3.291,1.789,-1.816,87,
    [[-2.036,1.975,5,1.021,2.617,0]],0,television],
  [205,'榻榻米室',16.654,17.462,-pi/2,-.566,2.491,-2.367,.812,.122,-87,
    [[-.215,2.371,3,.992,2.753,0]],.266,quietRoom],
  [206,'自习室',29.418,11.914,pi/2,-3.742,3.033,-2.629,3.925,1.772,-80,
    [[-3.411,-.697,4,1.015,2.645,0],[.08,2.774,4,1.014,2.646,0]],.109,deskRoom],
  [207,'乒乓球室',28.816,16.321,pi/2,-1.251,5.116,-3.231,3.323,4.303,-81,
    [[-.809,1.796,4,.987,2.636,0],[2.507,4.885,3,.992,2.641,0]],.217,pingRoom],
  [208,'研讨室',32.044,30.82,pi/2,-3.917,4.27,0,5.027,-3.057,87,
    [[-3.51,-.31,3,.571,2.854,2.402],[.193,3.889,4,.568,2.858,2.397]],.213,bSeminar],
  [209,'学生活动室',19.315,30.82,-pi/2,-4.27,3.917,0,5.727,3.025,-87,
    [[-3.937,-.32,4,.584,2.847,2.397],[.211,3.666,4,.576,2.858,2.401]],.197,bCommon],
]

function lobby(s){
  const {post,k}=s
  // The red base stops short of the B204 window. The landing crosses
  // the covered walkway here, leaving a view all the way to the terrace.
  post(14.117,26.039,.681,1.928,-.204,.012,paint,0xbcbdbc)
  s.patch(23.143,21.609,17.877,26.937,'ash',.006,0xc6cad0)
  post(23.154,21.595,17.832,27.112,-.187,-.02,0x989898,paint,0,true)
  for(const [x,X,z] of [[14.208,32.115,8.16],[14.243,21.016,14.934],[25.411,32.138,15.01],
    [25.411,32.138,21.521],[19.242,25.122,26.829],[26.948,32.134,26.829],
    [19.232,32.136,35.148]]){
    post((x+X)/2,z,X-x,.142,-.031,H,paint)
  }
  post(17.464,16.475,.148,3.121,-.023,H,paint)
  post(17.777,16.492,.553,3.098,-.032,H,paint)
  post(20.835,16.478,.179,3.145,-.011,H,paint)
  post(19.203,22.476,.171,5.153,-.041,H,paint)
  post(14.336,22.452,.147,5.237,-.03,H,paint)
  post(14.322,19.007,.175,1.973,-.034,H,paint)
  post(23.148,12.73,.986,9.218,-.028,H,0x9a483c)
  const inner=edge(s,[23.668,17.341],[23.668,8.173])
  for(const e of [inner,edge(s,[22.622,8.173],[22.622,17.341])]){
    e.pane(.109,9.042,.076,2.837,0x677789,.053,10,2)
    e.bar(.077,9.073,1.056,1.108,metal,.077,.126)
    for(let j=1;j<5;j++)e.bar(j*1.79,j*1.79+.099,.035,2.882,0xae4b42,.082,.109)
  }
  windowWall(room(s,32.048,24.177,pi/2),'B hall',-2.723,2.661,0,H,[[-2.498,2.405,5,.588,2.889,2.406]])
  // A small alcove opposite the door in the tatami panorama.
  const e=edge(s,[18.108,18.053],[20.891,18.053])
  e.bar(0,.449,-.03,H,paint,.138,-.086)
  e.bar(1.524,e.w,-.03,H,paint,.138,-.086)
  e.bar(.449,1.524,2.26,H,paint,.138,-.086)
  post(19.13,15.213,2.383,.514,.019,.809,0xaca8a1)
  post(19.13,15.227,2.421,.531,.804,.863,0xebe6db)
  for(const x of [18.499,19.627])post(x,18.033,.072,.16,0,2.31,0x6c6358)
  post(19.064,18.034,1.192,.156,2.24,2.312,0x6c6358)
  for(const [x,z,w,d] of [[21.748,12.991,1.626,9.567],[24.558,14.804,1.736,13.311],
    [19.174,18.96,9.684,1.887],[22.361,22.604,6.316,5.15],[28.73,24.184,6.669,5.266],
    [25.982,30.944,1.984,8.458],[19.401,16.452,2.814,3.046]]){
    post(x,z,w,d,H,H+.142,paint,paint,0,true)
  }
  for(const [x,z,a] of [[21.724,10,0],[21.724,14.283,0],[24.594,10.174,0],[24.594,15.687,0],
    [16.266,19.067,pi/2],[19.83,19.067,pi/2],[23.776,19.067,pi/2],[20.922,22.884,0],
    [24.054,24.219,pi/2],[28.931,24.219,pi/2],[26.048,28.213,0],[26.048,32.732,0]]){
    const t=room(s,x,z,a)
    t.post(0,0,.112,1.46,H-.186,H,metal)
    t.diffuser(0,0,H-.19,.102,1.426,3.633,H-.205,.823)
  }
  const south=edge(s,[19.285,26.735],[19.285,28.864])
  south.bar(-.078,.087,0,3.951,paint,.214,-.113)
  south.bar(4.193,4.399,0,4.401,paint,.24,-.112)
  for(const z of [26.911,30.995,34.814]){
    post(14.391,z,.249,.292,.019,4.478,paint)
    post(19.172,z,.249,.292,.019,4.478,paint)
  }
  post(19.239,30.875,.384,8.579,3.525,4.498,paint,paint,0,true)
  post(16.784,25.106,5.189,.297,3.54,4.515,paint,paint,0,true)
  const direction=edge(s,[19.112,25.089],[19.112,22.032])
  direction.bar(.209,2.062,1.169,1.842,0x30526a,.047,.197)
  direction.sign(.238,2.033,1.482,1.777,'B203 – B207   ↑','',{bg:'#304b67',fg:'#f9f0e3'},.249)
  direction.sign(.238,2.033,1.211,1.477,'B208 · B209   →','',{bg:'#304b67',fg:'#f2ce81'},.249)
  k.flush('Harmonia B · stair landing and gallery')
}

function route(s,num){
  const start=[[11.815,22.971],[11.815,25.914]]
  const turn=[...start,[20.427,25.914]]
  const hall=[...turn,[20.427,19.059]]
  switch(num){
    case 203:return [...hall,[21.732,19.059],[21.732,14.093]]
    case 204:return [...hall,[18.25,19.059]]
    case 205:return [...hall,[16.776,19.059]]
    case 206:return [...turn,[20.427,23.415],[24.541,23.415],[24.541,13.686]]
    case 207:return [...turn,[20.427,23.415],[24.541,23.415],[24.541,20.624]]
    case 208:return [...start,[26.022,25.914],[26.022,27.763]]
    case 209:return [...start,[26.022,25.914],[26.022,27.795]]
  }
}

export function harmoniaB(c){
  const s=room(c,0,0,0,.176),{k}=s
  k.art.area('Harmonia B · gallery floor',.74)
  lobby(s)
  for(const [num,label,x,z,a,L,R,F,B,m,turn,bays,blind,make] of origin){
    const f=room(s,x,z,a),id='B'+num,short=num===205
    const g=short?room(f,0,0,pi/2):f
    const zDoor=short?-L:B,left=short?F:L,right=short?B:R,depth=short?R-L:B-F
    const split=num===206||num===207
    if(split){
      const v=num===206?-2.993:-.562
      threshold(f,id+' 侧门',label,L,.024,B,v,H,84,1.093,depth,true)
      k.threshold(f.q(v,B,.02),f.angle,.986)
      k.passage('Harmonia · '+id+' second door',f.q(v,B+.803,.017),f.q(v,B,.02),f.q(v,B-1.102,.024))
    }
    threshold(g,id,label,split?.024:left,right,zDoor,m,H,turn,short?1.029:1.091,depth+.022,false,left)
    if(short)f.post((R+L)/2,B,R-L,.139,-.023,H,paint)
    windowWall(f,id,L,R,F,H,bays,blind)
    roomFloor(f,L,R,F,B,H,num===205?0xa7b5c6:0xb8cde1)
    if(num===203||num===207){
      const blank=edge(f,[L+.032,B-.073],[L+.032,F+.115])
      blank.panel(.001,blank.w-.01,.093,H-.006,'limewash',.001)
      blank.bar(.001,blank.w-.01,.012,.098,0x98a1a9,.034,.001)
    }
    if(!short)services(f,L,R,F,B,H)
    make(f)
    const centre=g.q(m,zDoor,.019),p=g.q(m,zDoor-(short?.728:1.186),.019)
    k.threshold(centre,g.angle,short?.925:.991)
    const to=route(s,num).map(([a,b])=>s.q(a,b,.012))
    k.passage('Harmonia · '+id+' threshold',...to,centre,p)
    const end={
      203:[[.058,1.209],[.017,.018]],
      204:[[-1.468,.765],[-.461,.134],[.003,.031]],
      205:[[.593,.122],[1.141,.157]],
      206:[[1.772,2.518],[.025,2.518],[.025,.055]],
      207:[[4.241,1.378],[.097,1.375],[.071,.046]],
      208:[[-3.015,2.841],[-3.015,.936]],
      209:[[3.024,2.315],[3.024,.846]],
    }[num]
    k.passage('Harmonia · '+id+' inside',p,...end.map(([a,b])=>f.q(a,b,short?.122:.024)))
    k.flush('Harmonia '+id+' · ceiling and room fittings')
  }
}
