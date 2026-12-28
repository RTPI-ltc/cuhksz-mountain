// Muse's residential wings. Compare the blind end with the coat of arms
// (69984401), street glazing (69984247) and the two-storey loggias (69984403).
import {drapes} from './muse-drapes.js'
import {pi,signs} from './site.js'
import {edge,frame,concrete,milk} from './envelope.js'
import {topiary,spray} from './horticulture.js'
import {raised} from './cast-type.js'
import {facadeShield} from './muse-crest.js'
import {beam,column} from './spatial.js'

const edgeWhite=0xeeeae5,jamb=0xdad6ce,putty=0xd4cdc7,ink=0x39353b
const shades=[0xdeddeb,0xd0d3de,0xe8e6f0,0xf8edef,0xcecee0,0xe0ded6,0xfdede0]
function vent(e,x,b,y,h,depth,light){
  e.panel(x,b,y,y+h,'louver',depth,light?0xbab8b7:0x928686)
  e.panel(x,b,y+h-.039,y+h+.046,light?0xbebdb7:0x7e7773,depth+.029)
}
function loggia(e,x,w,base,dy){
  // The glass behind the balcony runs through both floor levels. It
  // is one bay deeper than the neighbouring bedroom windows.
  for(let j=0;j<4;j++){
    const y=base+dy*2*j,top=y+2*dy
    e.bar(x,x+w,y-.212,y+.215,edgeWhite,1.487,-.037,milk,true)
    e.bar(x,x+.41,y,top,edgeWhite,1.467)
    e.bar(x+w-.47,x+w,y,top,edgeWhite,1.472)
    e.panel(x+.401,x+w-.449,y+.18,top-.016,0x48454a,.046)
    const left=x+.813
    e.pane(left,x+w-.741,y+.53,y+dy+.998,0xbabfdb,.105,5,2)
    for(let i=0;i<=5;i++){
      const a=left+(w-1.554)*i/5
      e.bar(a-.057,a+.057,y+.49,y+dy+1.114,0x363340,.156,.077)
    }
    e.bar(x+.442,x+w-.47,y+dy+1.05,top-.122,0x484549,.871,.064,0x41404b,true)
    for(const u of [x+.459,x+w-.792])e.bar(u,u+.296,y+.19,top-.16,putty,.87,.126)
    e.bar(x+.39,x+w-.453,y+.265,y+1.341,0x646367,.165,1.185)
    e.bar(x+.39,x+w-.453,y+1.307,y+1.402,0x3a3a3e,.23,1.155)
    for(let i=0;i<23;i++){
      const a=x+.541+(w-1.12)*i/22
      e.panel(a,a+.049,y+.222,y+1.292,frame,1.387)
    }
    vent(e,x+.37,x+w-.413,y+.295,.906,1.426,j%3===1)
  }
}
function vertical(e,x,y,H,depth){
  e.bar(x,x+.161,y+.124,H-.094,jamb,depth,.044)
}
// Long north face of B in the college gallery (image038). The left
// stack is three double-height recesses, the right is eight window bays
// over six residential levels. The top tier is an open equipment screen.
function northRooms(e,base,top){
  const w=e.w,left=8.756,dy=(top-base)/7,dx=(w-left)/8
  for(let j=0;j<6;j++){
    const y=base+j*dy,H=y+dy
    for(let i=0;i<8;i++){
      const l=left+i*dx,r=l+dx
      const reverse=((i+j)%2===1),g=l+(reverse?.326:1.111),G=r-(reverse?.996:.274)
      e.panel(l,r,y+.013,H+.016,0x7a6a67,.044)
      e.pane(g,G,y+.268,H-.314,shades[(i*3+j*7+j%2)%7],.114,2)
      const x=reverse?r-1.007:l+.162
      e.bar(x,x+.863,y+.186,H-.206,(i+j)%3===2?0x92877c:0xa3a853,.097,.073)
      for(const u of [g-.048,(g+G)/2-.043,G-.047])e.bar(u,u+.082,y+.244,H-.274,0x594f53,.098,.134)
      e.panel(g+.024,G-.016,H-.434,H-.25,0xaca09c,.218)
      if((i*3+j*5)%7<2)e.panel(g+.034,(g+G)/2-.08,y+.362,H-.407,0xd9c9b8,.241)
      e.bar(l-.049,l+.111,y+.027,H+.049,edgeWhite,1.488,.041)
      e.bar(x+(reverse?-.075:.844),x+(reverse?.08:.939),y+.057,H-.034,putty,1.238,.094)
      e.bar(g-.067,G+.068,y+.149,y+.216,putty,.976,.166)
    }
    e.bar(left,w,y-.148,y+.257,edgeWhite,1.638,-.047,milk,true)
    e.bar(left,w,y-.216,y-.143,0x826e61,1.071,.122)
    if(j%2)continue
    const deck=y+dy*2
    e.bar(0,left,y-.186,y+.201,edgeWhite,1.646,-.044,milk,true)
    e.bar(0,.357,y+.117,deck-.078,edgeWhite,1.647,-.013)
    e.panel(.317,left,y+.187,deck-.133,0x483a3c,.043)
    e.pane(2.721,left-.136,y+.26,deck-.274,0xaeb6d0,.084,5,2)
    e.bar(.346,2.666,y+.119,deck-.168,0x929848,.348,.139)
    for(let n=0;n<=5;n++){
      const u=2.653+(left-2.759)*n/5
      e.bar(u-.068,u+.066,y+.196,deck-.154,0x534145,.173,.102)
    }
    e.bar(2.501,left-.195,y+dy-.151,y+dy+.201,0x77655a,.531,.12)
    for(const v of [y+.347,y+dy+.218]){
      e.bar(.384,left-.084,v,v+.113,frame,.122,1.164)
      e.bar(.379,left-.072,v+.921,v+.994,frame,.112,1.166)
      for(let n=0;n<=27;n++){
        const u=.412+n*(left-.583)/27
        e.bar(u,u+.036,v+.049,v+.974,0x5b5957,.053,1.177)
      }
    }
  }
  // Vent grilles span two windows, shifting by one bay from floor to floor.
  for(let j=0;j<=6;j++){
    const y=base+j*dy
    for(let i=j%2?-3:-1;i<8;i+=4){
      const u=Math.max(.334,left+(i+.061)*dx),v=Math.min(w-.073,left+(i+2.396)*dx)
      if(v-u<.418||u<left&&j%2)continue
      vent(e,u,v,y-.761,.811,1.634,false)
      for(let a=u;a<v-.13;a+=1.311)e.bar(a,a+.046,y-.798,y+.037,0xbdb8ad,.139,1.563)
    }
  }
  const y=base+6*dy
  e.bar(0,w,y-.203,y+.224,edgeWhite,1.654,-.043,milk,true)
  e.bar(0,w,top-.486,top-.021,milk,1.627,-.057,milk,true)
  e.panel(0,w,y+.22,top-.489,0x444341,.036)
  for(let j=0;j<=32;j++){
    const x=(w-.179)*j/32
    e.bar(x,x+(j%8===0?.184:.097),y+.153,top-.214,j%3?putty:edgeWhite,1.412,.046)
  }
  e.bar(w-.246,w,base,top,edgeWhite,1.538,-.022)
}

export function museBays(e,base,top,floors,label,i){
  if(label==='B'&&i===1)return northRooms(e,base,top)
  const {w}=e,dy=(top-base)/floors
  const C=label==='C',A=label==='A',B=label==='B'
  const corner=C&&i===1,side=A&&i===0,outer=B&&i===0,turn=B&&i===4
  const residentialB=B&&base>8
  const length=corner?w-8.032:w
  const n=Math.max(2,Math.round(length/(C?3.54:3.86))),dx=length/n
  const tints=[0xabb480,0xd2d69b,0xa6ac71,0xc7c985,0x939c6c,0xcccd98]
  for(let j=0;j<floors;j++){
    const y=base+j*dy,H=y+dy
    const depth=1.129,shift=(j+1+Number(A)+2*Number(outer))%4
    for(let g=0;g<n;g++){
      const l=g*dx,r=l+dx,ix=(g+shift)%4,sh=(g*5+j*9)%7
      const blank=(side&&g>n*.387&&g<n*.773||turn&&g<n*.514)&&j%3!==2
      if(blank){
        // Long paired openings in the solid bays above A's service block.
        e.panel(l,r,y,H,0xd3ccc7,.324)
        e.pane(l+.51,r-.34,y+dy*.577,y+dy*.821,0xb9b8c7,.352,2)
        e.bar(l+.424,r-.234,y+dy*.563,y+dy*.589,frame,.167,.281)
        e.panel(l+.45,r-.244,y+dy*.816,y+dy*.867,0x8b817a,.394)
      }else if(!residentialB&&j===0&&(outer&&g>2&&g<n-2||turn||B&&i===3||corner)){
        const mull=ix===2?0x725858:0x423e45
        e.panel(l,r,y,H,mull,.332)
        e.pane(l+.116,r-.089,y+.48,H-.171,shades[sh],.367,3,2)
        e.bar(l,l+.144,y+.02,H,mull,.877,.152)
        e.bar(l,r,y+dy*.692,y+dy*.74,mull,.111,.369)
        for(let m=1;m<3;m++)e.panel(l+m*dx/3-.03,l+m*dx/3+.046,y+.483,H-.13,ink,.434)
      }else{
        const reverse=!!((g+Number(B))%2),tone=tints[(g+j*3+i)%6]
        const x=l+(reverse?.761:.297),X=r-(reverse?.298:.722)
        e.panel(l,r,y+.069,H-.046,0xafa9a6,.052)
        e.pane(x,X,y+.184,H-.253,shades[sh],.089,2)
        const panel=reverse?l+.072:r-.738
        e.panel(panel,panel+.641,y+.112,H-.144,tone,.126)
        e.bar(panel,panel+.078,y+.121,H-.127,putty,.432,.126)
        e.bar((x+X)*.5-.028,(x+X)*.5+.035,y+.198,H-.174,0xada5a1,.083,.095)
        if((g+2*j)%5===2){
          const mid=(x+X)*.5
          const lower=y+dy*(.297+.139*(g%3))
          e.panel(x+.027,mid-.067,lower,H-.312,sh<4?0xc6bdb6:0xa8a9a1,.163)
          e.panel(x+.031,mid-.061,lower-.037,lower+.031,frame,.179)
        }
        e.bar(x-.059,X+.072,y+.33,y+.419,0x756c68,.311,.234)
      }
      vertical(e,l,y,H,depth-.12)
      if(ix<2){
        vent(e,l+.023,r-.011,y+.106,.916,depth,side&&j%3===0)
        e.bar(l+.001,r-.003,y+.1,y+.197,putty,.16,depth-.133)
        e.panel(l+.068,l+.116,y+.146,y+.996,0x6b6866,depth+.026)
      }else{
        e.bar(l,r,y+.082,y+.395,0xdcdbd8,.102,depth-.131)
        e.panel(l+.065,r-.036,y+.383,y+.432,0x8d8581,depth+.019)
      }
    }
    e.bar(0,length,y-.167,y+.136,edgeWhite,1.233,-.052,milk,true)
    e.panel(0,length,y-.251,y-.165,0x928b82,.924)
    if(j===0&&!C&&!residentialB)vent(e,0,length,y-.952,.714,1.009,true)
  }
  e.bar(w-.199,w,base-.081,top,edgeWhite,1.124)
  e.bar(0,w,top-.316,top+.122,edgeWhite,1.259,-.033,milk,true)
  if(corner)loggia(e,length,w-length,base,dy)
}


function screenWall(s,x,z,w,d){
  const {post,patch}=s
  post(x,z,w,d,.092,.526,0x4c6136,0x537440)
  patch(x,z,w+.034,d+.034,'hedge',.538,0xabb96f)
  const wide=w>d
  for(let i=0;i<Math.ceil(Math.max(w,d)*1.6);i++){
    const t=i*.611-Math.max(w,d)*.5+.304
    spray(s,x+(wide?t:.234*Math.sin(i)),z+(wide?.348*Math.sin(i):t),.526+.15*Math.sin(14.271*i),
      .994,.651,i%3===1?0x45682c:i%3?0x638132:0x5c7736,i*1.755,.429)
  }
}
function support(s,x,z,w,d,c=0xa6ab74){
  s.post(x,z,w,d,-.079,4.958,c,concrete)
  s.post(x,z,w+.039,d+.047,-.088,.341,0x938d83)
  s.post(x,z,w+.117,d+.128,4.556,4.767,0xb2aba2)
}
export function undercroft(s){
  // Olive casements and service doors are recessed under the A common room.
  const a=edge(s,[34.053,30.431],[-16.05,30.431])
  for(const [x,X] of [[29.082,35.879],[39.936,49.994]]){
    a.bar(x,X,.118,4.791,0x9b9e67,.17,.53)
    const n=Math.round((X-x)/2.43)
    for(let i=0;i<n;i++){
      const u=x+(X-x)*(i+.5)/n
      if(i%2===0&&n>1){
        a.pane(u-.337,u+.337,1.207,3.252,0xb8c2bb,.774)
        a.bar(u-.387,u+.387,2.454,2.538,frame,.111,.786)
      }else{
        a.bar(u-.713,u+.697,.18,2.772,0x533e35,.168,.729)
        for(const j of signs){
          const p=u+.319*j
          a.panel(p-.297,p+.302,.21,2.719,0x48332c,.911)
          a.panel(p-.182,p+.101,1.843,1.997,0xddd7ca,.928)
          a.panel(u+j*.147-.024,u+j*.147+.021,.978,1.326,0xd9d3be,.947)
        }
      }
    }
    a.bar(x+.643,x+1.058,3.633,3.867,frame,.138,.698)
    a.panel(x+.706,x+.989,3.672,3.813,0xffeccb,.852)
  }
  for(const z of [26.492,29.669,33.847,39.439]){
    support(s,38.426,z,2.121,1.494)
  }
  for(const x of [-21.179,-15.666,-9.332,-3.24,3.3,15.669,21.847,27.849,33.861])
    support(s,x,27.994,.686,.696)
  const A=edge(s,[37.216,25.741],[34.326,25.741])
  A.bar(0,A.w,-.118,4.691,0x858e53,1.868,-1.871)
  A.sign(.674,2.113,2.125,3.548,'A','',{fg:'#ede9e2'},.085)
  const end=edge(s,[39.334,26.451],[39.334,42.882])
  end.curtain(.327,4.497,1,1.598,{left:1.864,right:15.178,d:-.745,fins:.121,trim:frame})
  for(const y of [4.267,4.633])
    s.post(37.189,34.132,4.15,16.62,y,y+.142,0x8a8981)
  for(const [u,v,w,d] of [[-6.714,24.201,22.41,1.671],[18.815,24.153,13.335,1.621],
    [-7.112,26.427,26.12,1.07],[19.441,26.27,14.881,1.227]]){
    screenWall(s,u,v,w,d)
  }
  for(const [x,z,r] of [[-16.43,23.914,5.471],[-9.607,23.994,5.831],[-1.671,24.311,5.264],
    [4.106,24.469,4.756],[14.436,24.114,5.122],[21.273,24.059,4.915],[45.913,33.647,4.851]]){
    s.tree(x,z,r,.246,2,.173)
    for(const j of signs){
      beam(s.k,s.q(x+j*1.29,z+.427,.191),s.q(x,z,2.743),.063,.063,0x684c36)
    }
  }
  for(let i=0;i<5;i++)s.post(22.441+i*.44,23.099,.214,.211,.138,.98,0xa63937)
  // A recessed stair, visible at the edge of the 212 left face.
  const q=(x,z,h)=>s.q(x,z,h)
  for(let j=0;j<23;j++){
    const u=-22.018-.318*j,h=.19+(j+1)*.193
    s.post(u,29.726,.331,2.013,h-.381,h,0x9a9792,0xaaa69d,0,true)
    for(const side of signs){
      const z=29.726+side*.956
      if(j%2===0)s.post(u,z,.058,.063,h-.063,h+1.04,frame)
      beam(s.k,q(u+.163,z,h+.937),q(u-.163,z,h+1.133),.079,.084,frame)
    }
  }
  s.post(-30.034,29.723,1.717,2.092,4.26,4.647,concrete,milk,0,true)
  // The third arm on aerial 181 is a turned landing, with a wall behind
  // the railing. Connect it back into the west stair core under the wing.
  s.post(-26.358,31.077,5.985,.392,-.237,5.956,0xcdc7bf)
  s.post(-30.77,30.026,.341,2.421,-.12,5.651,0xb6b0a3)
  s.post(-27.14,32.928,7.616,3.498,-.14,4.647,0xcac5be,0xaba7a5)
  s.post(-29.994,31.17,1.63,.611,4.631,4.654,0xbdb8b4)
  s.post(-30.332,29.726,.283,1.723,-.14,4.357,concrete)
  s.post(-27.046,34.615,7.387,.153,4.612,5.58,0xaaa196)
  for(const j of signs)s.post(-30.041+j*.851,30.961,.089,.593,4.621,5.578,0x5d5c59)
  s.k.passage('Muse · outer stair to west landing',q(-20.988,29.726,.189),
    ...Array.from({length:23},(_,i)=>q(-22.018-.318*i,29.726,.19+(i+1)*.193)),q(-29.85,29.726,4.647))
  // The glass near the bus stop is set well back from the outer piers.
  const b=edge(s,[40.091,4.271],[40.091,-40.276])
  b.curtain(.35,4.527,1,1.584,{left:.591,right:b.w-.29,d:-1.596,fins:.135,trim:frame,light:3,openings:[b.doorCut(24.171,5.108,3.424,0)]})
  for(const z of [3.928,-2.217,-8.326,-14.55,-16.928,-22.859,-29.401,-35.51])support(s,39.931,z,.612,.543,0xbbb7ad)
  for(const [z,d] of [[-30.217,14.141],[-4.635,15.34]])screenWall(s,42.151,z,1.412,d)
  for(const [z,d] of [[-19.908,5.643],[-34.241,3.268]])s.patch(43.257,z,9.711,d,'ashBrick',.176,0xf6ede4)
  const inner=edge(s,[26.327,-23.813],[26.327,2.759])
  inner.bar(.168,inner.w,-.131,4.553,0x959b62,.434,-.453)
  inner.curtain(.27,4.481,1,1.313,{left:5.211,right:18.117,trim:frame,light:1})
  inner.sign(22.411,23.659,2.328,3.549,'B','',{fg:'#f5f2e7'},.118)
  for(let i=0;i<5;i++){
    const z=1.647-i*5.838
    support(s,24.489,z,.565,.561,0x9ca168)
    s.post(23.519,z,1.451,3.23,.111,.368,0x737470)
    s.patch(23.519,z,1.394,3.14,'hedge',.372)
    for(const j of signs){
      const v=z+j*.972
      column(s,23.442,v,.078,.317,1.231,0x674932,8)
      topiary(s,23.382,v,1.321,.822,0x789439)
    }
  }
  s.k.flush('Muse · A and B olive piers, utility doors and topiary')
}

function couplet(s,z,pebble){
  // Red paper, gilt border and ink strokes. The surviving image does not
  // resolve an inscription well enough to transcribe the individual words.
  const e=edge(s,[34.96,z+.361],[34.96,z-.361])
  e.bar(0,.722,1.272,4.884,0x6e4a31,.061)
  e.panel(.026,.696,1.311,4.879,0xe3b25d,.083)
  e.panel(.074,.641,1.388,4.82,0x9d2129,.091)
  const stamp=e.l.k.art.illustration('Muse · spring scroll '+(z>15?'L':'R'),96,544,(c,w,h)=>{
    c.clearRect(0,0,w,h)
    // Low contrast decorative texture for the distant calligraphy.
    c.strokeStyle='rgba(63,22,18,.72)'
    c.lineCap='round'
    for(let row=0;row<7;row++){
      const x=w*.5,y=47+row*(h-81)/6
      for(let i=0;i<10;i++){
        const phase=(row*17+i*5+z)*.673
        const u=x+18*Math.cos(phase),v=y+19*Math.sin(phase)
        c.lineWidth=2.4+Math.sin(phase)
        c.beginPath();c.moveTo(u,v)
        c.quadraticCurveTo(x+5*Math.sin(phase),y+7*Math.cos(phase),u-21*Math.cos(2*phase),v+15*Math.sin(3*phase))
        c.stroke()
      }
    }
  })
  const p=(a,b)=>e.l.q(a,.099,b)
  stamp([p(.087,1.39),p(.625,1.39),p(.625,4.8),p(.087,4.8)],0xffffff)
  const x=35.191,y=5.098
  pebble(s,x,z,y,.443,.524,.384,0xb31323,0,0,16)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    for(let i=-3;i<3;i++){
      const place=t=>s.q(x+.449*Math.cos(a)*Math.cos(t),z+.531*Math.sin(a)*Math.cos(t),y+.391*Math.sin(t))
      beam(s.k,place(i*.456),place((i+1)*.456),.011,.012,0xd44a2d)
    }
  }
  for(const i of signs)column(s,x,z,.148,y+.369*i-.058,y+.369*i+.05,0xb08741)
  column(s,x,z,.029,y+.391,5.768,0x54473f,8)
  column(s,x,z,.048,4.482,4.692,0xd44830,8,.031,true)
}
export function portico(s,pebble){
  const {k,post,q}=s
  const trim=0x47474b,stone=0xb7b0a9,blue=0x43586d
  // Low stone passages return to the ground floor piers of A and B.
  for(const [l,r] of [[7.382,10.786],[19.713,23.038]]){
    const z=(r+l)/2,d=r-l
    post(30.419,z,10.009,d,3.846,4.274,stone,0xb6afa3,0,true)
    for(const x of [26.086,34.486]){
      for(const v of [l+.607,r-.624]){
        post(x,v,.513,.51,-.224,4.142,stone)
        post(x,v,.619,.613,-.216,.364,greyStone)
      }
      post(x,z,.689,d-.741,3.568,3.898,0xaca59e,concrete,0,true)
    }
    post(30.412,z,10.379,d+.311,4.252,4.392,trim,blue)
    post(30.412,z,10.566,d+.477,4.382,4.463,0x343642)
    for(let j=0;j<3;j++)post(30.42,l+.538+j*1.106,9.741,.119,3.693,3.871,0xb7b0a0,stone,0,true)
    for(const x of [27.852,32.312]){
      post(x,z,.341,.341,3.803,3.847,0xf4dec8,0xcbc5b7,0,true)
      s.diffuser(x,z,3.794,.253,.253,4.31,3.91,.91)
    }
  }
  for(const z of [11.525,18.982]){
    for(const x of [24.433,29.657,34.486]){
      post(x,z,.737,.721,-.17,5.916,stone)
      post(x,z,.836,.814,-.17,.423,0x8d8d84)
      for(const y of [1.007,1.977,2.953,3.934,4.917])post(x,z,.741,.728,y,y+.019,0x928c84)
      post(x,z,.893,.891,5.381,5.744,0xc0b9b1)
    }
    couplet(s,z,pebble)
  }
  // Two broad end beams, six spans and diagonal coffers under the high
  // glazed cover. Its projecting fins cast individual shadows at noon.
  const u=29.809,z=15.226
  for(const v of [11.501,18.974])post(u,v,11.793,.531,5.437,5.97,0x9c988f,stone,0,true)
  for(let i=0;i<7;i++){
    const x=24.132+i*1.895
    post(x,z,.373,9.584,5.636,6.117,stone,milk,0,true)
    if(i===6)continue
    for(const j of signs){
      const p=(a,b)=>q(x+a,15.226+b*j,5.928)
      for(let m=0;m<2;m++){
        const d=m*1.876
        beam(k,p(.192,d),p(1.711,d+1.86),.093,.112,0x9b968c)
        beam(k,p(.192,d+1.86),p(1.711,d),.093,.112,0x9b968c)
      }
    }
  }
  post(u,z,11.988,9.591,5.982,6.367,0xb5aea7,0x8d8c87,0,true)
  post(u,z,12.219,10.027,6.352,6.531,0xd1cdc7,0xaaa49b,0,true)
  post(u,z,12.471,10.988,6.801,6.894,0x5f7d98,blue,0,true)
  for(let j=0;j<=22;j++){
    post(u,z+(j-11)*.496,13.082,.115,6.492,6.915,trim,0x303942,0,true)
  }
  for(const x of [23.414,36.204])post(x,z,.271,11.156,6.681,7.117,0x293247,trim,0,true)
  for(const x of [25.065,29.789,34.025])for(const j of signs){
    const v=z+2.603*j
    column(s,x,v,.142,5.757,6.112,0x635e59)
    column(s,x,v,.112,5.706,5.762,0xfce1bd,10,.093,true)
    s.diffuser(x,v,5.693,.214,.214,5.31,5.71,1.426)
  }
  k.passage('Muse · A pier to B pier',q(32.1,25.773,.171),q(32.1,19.884,.171),q(32.1,15.267,.204),
    q(32.1,10.572,.172),q(32.1,5.432,.174))
  k.flush('Muse · staggered gate lintels and spring ornaments')
  drapes(s)
}
const greyStone=0x898981

// Stone joints and the strings of lamps under the two end planes are
// easiest to see on the upward and backward faces of 69984401.
function marble(e,base,top,x,X){
  e.bar(0,e.w,base,top,0xdad6d3,.079,-.021)
  e.panel(x,X,base+.036,top-.105,0x443d40,.103)
  for(let j=0;j<8;j++){
    const y=base+(top-base)*j/8
    e.pane(x+.071,X-.078,y+.227,y+2.584,0x958b97,.135)
    e.panel(x+.163,x+.24,y+.335,y+2.539,0x423d3c,.169)
    e.bar(x,X,y+.012,y+.451,0xc3bdb9,.117,.111)
    e.panel(0,x,y+.019,y+.048,0xb9b1ab,.114)
    e.panel(X,e.w,y+.018,y+.047,0xb9b1ab,.114)
  }
  e.bar(.005,e.w,base-.102,base+.056,0xe3dcd6,.281,-.065)
  e.bar(.074,e.w,top-.184,top+.033,milk,.303,-.035)
  for(let j=0;j<92;j++){
    const x=(.68+j)*e.w/93,y=base-.248-.348*Math.pow(Math.sin(j*2.172),2)
    e.panel(x,x+.014,y,base-.063,0xbcb5b4,.178)
    e.panel(x-.012,x+.024,y,y+.074,0xfaf7eb,.181)
  }
}
const letter=0x45464c,shadow=0x222129
export function bEnd(e,top){
  marble(e,5.486,top,5.926,7.099)
  e.bar(.028,e.w,-.161,8.492,0xd2cfc9,.126)
  facadeShield(e,11.551,14.033,2.466)
  for(const [i,t] of Array.from('思廷書院').entries()){
    const x=7.933+i*1.968
    raised(e,t,x,x+1.232,8.638,9.975,.143,.109,letter,shadow,600)
  }
  for(const [j,t] of ['MUSE','COLLEGE'].entries()){
    for(const [i,ch] of Array.from(t).entries()){
      const x=(j?10.815:7.938)+i*.627
      raised(e,ch,x,x+.358,7.912,8.327,.148,.074,letter,shadow,600)
    }
  }
}
export function aEnd(e,top){
  marble(e,5.156,top,7.011,8.024)
  for(const [i,t] of Array.from('思廷書院').entries()){
    const h=top-2.521-i*1.762
    raised(e,t,1.697,2.741,h,h+1.079,.149,.088,letter,shadow,600)
  }
  // The lettering hidden by foliage in 186 is recorded in the account
  // of the 2017 Muse College High Table Dinner.
  for(const [i,label] of ['思容萬象慈沐學廷','海納百川福澤新民'].entries()){
    const u=9.466+i*3.919,X=u+2.526
    e.bar(u,X,6.207,top-.416,0x2a6575,.112,.123)
    for(let j=0;j<11;j++){
      const x=u+.097+j*.229
      e.panel(x,x+.053,6.295,top-.453,0x316f7e,.241)
    }
    e.sign(u+.44,X-.44,9.761,top-3.886,label,'',{fg:'#eee8e2',vertical:true,serif:true},.286)
    e.sign(u+.544,X-.544,7.469,8.81,'思','',{fg:'#e1d9c1',serif:true},.278)
    const center=(u+X)*.5
    for(const y of [8.124,top-1.917]){
      const p=(a,r)=>e.l.q(center+r*Math.cos(a),.266,y+r*Math.sin(a))
      for(let j=0;j<22;j++){
        const a=j*pi/11,b=a+pi/11
        e.l.k.quad(p(a,.984),p(a,.937),p(b,.937),p(b,.984),0x9db7b7)
      }
    }
    e.sign(u+.474,X-.474,top-2.509,top-1.347,'思廷','MUSE',{fg:'#bcc9c6',serif:true},.273)
  }
}
