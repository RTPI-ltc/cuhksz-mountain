// Exhibit cases at B105 and B102. The plaques and pictures are original
// motifs. The mixed shelf lengths, medal rails and cups follow VR 244/246.
import {edge} from './envelope.js'
import {room,white,picture} from './community-rooms.js'
import {aircon} from './food-hall.js'
import {analogClock} from './sports-fixtures.js'
import {galleryCeiling} from './dili-studios.js'
import {signs,pi} from './site.js'
import {beam,column} from './spatial.js'

const brass=0xe5b451,copper=0xb9763d,walnut=0x875333,black=0x332523,
  honey=0xdaa465,blond=0xedd3a1,ash=0xc58f54,oak=0x865239

function trophy(s,x,z,h,scale,i){
  const f=room(s,x,z,0,h),{k,q,post}=f,c=i%5?brass:copper
  const w=.194*scale
  post(0,0,w,w,0,.067*scale,black)
  post(0,0,w*.796,w*.796,.065*scale,.118*scale,c)
  post(0,0,w*.736,w*.736,.117*scale,.154*scale,black)
  column(f,0,0,w*.279,.153*scale,.249*scale,c,7,w*.129)
  column(f,0,0,w*.128,.241*scale,.438*scale,c,9,w*.602)
  column(f,0,0,w*.646,.431*scale,.452*scale,0xffcd74,9)
  for(const j of signs){
    const p=(x,y)=>q(x*w*j,0,y*scale)
    beam(k,p(.542,.416),p(.917,.431),w*.098,w*.118,c)
    beam(k,p(.917,.431),p(.799,.362),w*.098,w*.118,c)
    beam(k,p(.799,.362),p(.302,.299),w*.098,w*.118,c)
    if(i%3===1){
      const a=p(.839,.43)
      beam(k,a,q(w*j,.015,.186*scale),.03,.016,j<0?0xb02d2c:0x315282)
    }
  }
}

function snapshots(c,w,h){
  c.fillStyle='#efecda';c.fillRect(0,0,w,h)
  c.fillStyle='#bacbd2';c.fillRect(18,18,w-36,h-36)
  c.fillStyle='#d2ab80';c.fillRect(56,67,w-112,176)
  for(let i=0;i<9;i++){
    c.fillStyle='#f2e8ce';c.fillRect(65+73*i,101,45,122)
    c.fillStyle='#385361';c.fillRect(72+73*i,115,32,67)
  }
  for(let j=0;j<2;j++)for(let i=0;i<13;i++){
    const x=60+i*53+(j?19:0),y=165+j*88+14*Math.cos(8*i)
    c.fillStyle='#382c2d';c.fillRect(x-15,y-13,31,25)
    c.fillStyle='#cfa588';c.fillRect(x-11,y-1,22,21)
    c.fillStyle=['#3d684d','#65455c','#38496f','#f6f3ed','#bd482c'][(i*3+j)%5]
    c.fillRect(x-19,y+20,38,76)
  }
}
function bookcase(e,start,end,count){
  const {l:s}=e,step=(end-start)/count
  e.bar(start,end,.044,2.346,honey,.094,.068)
  for(let i=0;i<=count;i++)e.bar(start+i*step-.022,start+i*step+.022,.051,2.312,blond,.397,.129)
  for(let i=0;i<count;i++){
    const m=start+i*step,M=m+step,c=m+step/2
    for(let j=0;j<5;j++){
      const h=.088+j*.543
      e.bar(m,M,h,h+.037,blond,.424,.132)
      if(j===4)break
      if((i+2*j)%4===0){
        e.bar(m+.151,M-.171,h+.051,h+.483,black,.051,.262)
        picture(e,c-.01,h+.278,step-.381,.337,'Diligentia · student albums',snapshots,.342)
      }else if((i+j)%4===0)trophy(s,c,.318,h+.037,.86,i+j)
      else if((i*3+j)%3===1){
        for(let k=0;k<3;k++){
          const u=m+.109+k*.163
          e.bar(u,u+.141,h+.037,h+.182+k*.054,[0x648396,black,0xb94e3f][(k+i+j)%3],.197,.186)
          e.panel(u+.03,u+.11,h+.076,h+.141,white,.395)
        }
      }else{
        e.bar(m+.084,M-.074,h+.036,h+.071,0xe6bd7d,.311,.182)
        if(i%2)e.bar(m+.168,c,h+.072,h+.201,0x915739,.142,.199)
      }
    }
  }
}

// A blue circular badge with the curled brush marks visible above
// the case. Only the visible portion of the motif is represented.
function blueBadge(c,w,h){
  c.scale(w/400,h/400)
  const fill=(p,col='#fcfaf3')=>{c.fillStyle=col;c.fill(new Path2D(p))}
  c.fillStyle='#1257b9';c.beginPath();c.arc(200,200,198,0,2*pi);c.fill()
  fill('M45 191 Q46 119 102 120 Q156 125 176 85 Q163 141 106 145 Q54 149 45 191')
  fill('M172 86 Q191 114 256 92 Q335 65 340 137 Q328 86 266 117 Q190 145 172 86')
  fill('M109 65 Q93 101 113 97 Q145 73 141 103 C118 138 79 126 109 65')
  fill('M158 36 Q129 91 153 77 Q174 56 173 83 C154 116 116 92 158 36')
  fill('M225 43 L300 46 Q240 71 202 82 Z')
  fill('M127 200 Q172 136 227 153 Q265 165 216 253 Q184 302 172 356 Q157 319 187 266 Q234 185 198 177 Q145 171 153 214 Q136 255 119 234 Q107 224 127 200')
  fill('M179 277 Q62 335 52 309 Q42 289 88 285 L194 259 Z')
  for(const [x,y,rx,ry] of [[290,228,26,18],[172,372,23,25],[78,202,11,10]]){
    c.beginPath();c.ellipse(x,y,rx,ry,-.452,0,2*pi);c.fill()
  }
}
export function displayRoom(r){
  galleryCeiling(r)
  const {s,k,w,d,left,right,rear,doors}=r,{post,q}=s
  bookcase(left,.168,d-.324,5)
  bookcase(right,.132,d-.625,6)
  const front=edge(s,[w,-.016],[0,-.016])
  bookcase(front,.637,w-2.206,4)
  analogClock(edge(s,[w-.067,-d],[w-.067,0]),3.41,2.671,.151)
  // Cups and laid-out ribbons share a long table under the clerestory.
  // The opening at right reveals the return of the wooden shelves.
  const z=-d+.531
  post(3.002,z,4.924,.95,.984,1.046,ash,honey,0,true)
  for(const x of [.631,2.79,5.421])post(x,z,.087,.947,.022,1.015,honey)
  for(let j=0;j<11;j++){
    const x=.857+j*.419
    trophy(s,x,z-.112,1.046,.91+.307*Math.cos(j*.93),j)
    const tint=j%2?0xc83828:0x294586
    for(const i of signs){
      beam(k,q(x+.035*i,z+.273,1.069),q(x+.091*i,z+.063,1.064),.039,.013,tint)
      beam(k,q(x+.035*i,z+.273,1.078),q(x+.091*i,z+.063,1.073),.012,.008,0xfffceb)
    }
    column(s,x,z+.309,.061,1.049,1.078,j%2?brass:0xbfc1bd,10)
  }
  function stool(x,z,flip=false){
    const a=room(s,x,z,flip?pi:0)
    a.post(0,0,.397,.375,.664,.729,blond,0xf0e4d0)
    for(const t of signs){
      a.post(0,.151*t,.397,.065,.721,t>0?.808:.751,0xe5d8be)
      for(const j of signs)beam(k,a.q(j*.172,t*.151,.684),a.q(j*.197,t*.184,.021),.038,.041,oak)
      a.post(0,t*.178,.383,.024,.261,.296,oak)
      a.post(t*.182,0,.036,.351,.261,.298,oak)
    }
  }
  for(const x of [1.148,2.084,3.419,4.266])stool(x,z+.655)
  rear.bar(5.757,6.362,.017,.879,0xbc8c43,.053,.095)
  rear.bar(5.966,6.002,.012,.849,0xe3b760,.014,.159)
  rear.bar(5.763,6.364,.359,.392,0xe3b760,.019,.154)
  // The blue and white college emblem is suggested by a separate drawn
  // motif on the transom. Keep the actual windows open either side.
  const mid=w/2+.182
  rear.bar(mid-.568,mid+.568,1.943,2.924,white,.416,.066)
  const at=(x,y)=>s.q(mid+x,-d+.496,2.435+y)
  k.art.illustration('Diligentia · blue badge',384,384,blueBadge)(
    [at(-.441,-.441),at(.441,-.441),at(.441,.441),at(-.441,.441)])
  // Two long handscrolls and four upholstered stools on the window side.
  // Their marks are new strokes in ink colours, not a transcription.
  const x=3.69,v=-3.801,W=3.512
  post(x,v,W,1.106,.996,1.071,0xbb8447,0xdea767,0,true)
  for(const u of [x-W*.5+.044,x+.117,x+W*.5-.044])post(u,v,.081,1.079,.022,1.029,0xc38e52)
  for(const t of signs){
    const y=v+t*.341
    post(x,y,t<0?W-.036:W-.38,.361,1.072,1.081,0xf5edda)
    for(let j=0;j<27;j++){
      if(j%12>=5&&j%12<=7)continue
      const u=x-1.494+j*.114
      for(let p=0;p<4;p++)post(u+.032*Math.sin(p*4+j),y-.103+.063*p,.051,.017,1.081,1.085,
        j%17?0x3e3e37:0xb94636,0x393930,.674*Math.sin(p*7.335+j))
    }
  }
  for(const u of [2.383,3.206,4.032,4.914])stool(u,v-.734,true)
  const plaque=edge(s,[.561,-.665],[.561,-d+.187])
  plaque.bar(1.344,2.738,1.911,2.203,0x604329,.02,-.024)
  plaque.sign(1.391,2.703,1.949,2.167,'學 勤 書 院','',{fg:'#edd18b',bg:'#64422a',serif:true},.014)
  k.passage('Diligentia B105 · trophies',q(doors[0],-1.276),q(1.157,-2.124),q(1.157,-4.504),q(1.594,-5.024),q(5.403,-5.045))
}

function monitor(e,x,y,w){
  const r=w/2
  e.bar(x-r,x+r,y-w*.287,y+w*.287,0x18191d,.106,.096)
  e.panel(x-r+.027,x+r-.027,y-.267*w,y+.267*w,0x2a2b31,.214)
  e.panel(x-.025,x+.025,y-.275*w,y-.267*w,0xf2efdf,.221)
}
// VR 244 faces along the table. The trophies and the brown double doors
// share its short end. The two screens instead occupy the long walls.
export function boardroom({s,k,w,d,left,rear,right}){
  const {post,q}=s
  const wood=0xd09c6b,dark=0x3b241e
  const inside=edge(s,[w,-.044],[0,-.044])
  inside.panel(.019,w-.035,.054,2.978,'maple',.056,0xffe1c4)
  for(let i=.091;i<w-.087;i+=.059)inside.panel(i,i+.014,.17,2.974,0xaf885f,.061)
  inside.bar(.014,w-.026,.018,.089,0x332625,.039,.062)
  monitor(inside,w-3.708,1.756,1.654)
  inside.bar(6.187,7.894,1.459,2.334,walnut,.048,.066)
  picture(inside,7.043,1.892,1.603,.808,'Diligentia · committee print',snapshots,.141)
  // One leaf of the double door is pulled inward to
  // leave a usable threshold. In the university photo both are closed.
  const c=left,m=3.016,M=4.813
  c.bar(.021,m,-.024,3.065,0x906a50,.174,-.062)
  c.bar(M,d,-.024,3.065,dark,.169,-.063)
  c.bar(m,M,2.24,3.057,dark,.166,-.063)
  c.bar(m-.066,m+.037,.009,2.886,dark,.223,-.066)
  c.bar(M-.036,M+.071,.004,2.868,dark,.228,-.071)
  c.bar(m,m+.788,.026,2.284,0x4e3229,.108,-.021)
  c.bar(m+.673,m+.734,.942,1.172,0xaaaaa7,.058,.084)
  c.bar(m+.492,m+.711,1.043,1.093,0xddd7c3,.09,.117)
  c.bar(m,M,.021,.043,0xb7ad99,.36,-.18)
  post(.476,-M,.944,.082,.012,2.221,0x4e3229)
  post(.832,-M,.112,.193,1.041,1.093,0xcdc8bb)
  c.bar(3.737,4.149,2.509,2.672,0x101515,.077,.129)
  for(let i=0;i<7;i++)c.panel(3.774+i*.045,3.801+i*.045,2.556,2.639,0x9bc891,.213)
  c.bar(m+.045,M-.074,2.225,2.274,0x191919,.093,.149)
  const outer=edge(s,[-.093,-d],[-.093,0])
  outer.sign(.818,2.512,2.317,2.614,'B102  行政会议室','',{fg:'#fffdf5',bg:'#50352a'},.046)
  const a=.102,b=2.943
  c.bar(a,b,.097,2.845,black,.078,.132)
  for(const [j,h] of [.246,.973,1.633,2.767].entries()){
    c.bar(a,b,h,h+.058,walnut,.391,.144)
    if(j===3)break
    for(let i=0;i<5;i++){
      const x=.386+i*.556
      if(j===2||j===1&&i%2===0)trophy(c.l,x,.334,h+.058,j===2?1.19+.342*Math.sin(i*2):.918,i+j)
      else if(j===1||i===4){
        c.bar(x-.19,x+.188,h+.063,h+.39,0xe9c893,.17,.246)
        c.panel(x-.152,x+.155,h+.105,h+.337,i%2?0xc3a77d:0xeddba6,.421)
      }else{
        c.bar(x-.171,x+.173,h+.074,h+.119,0xd6b16c,.327,.178)
        c.bar(x-.067,x+.065,h+.115,h+.229,brass,.114,.212)
      }
    }
  }
  for(const x of [a,b])c.bar(x-.047,x+.045,.104,2.844,0x765039,.412,.152)
  for(const x of [a+.074,b-.068])c.bar(x-.016,x+.014,.29,2.807,black,.033,.538)
  // A nearly continuous dark walnut top with recessed black power plates.
  const z=-2.654,l=2.338,r=10.533,center=(l+r)/2
  post(center,z,r-l,2.171,.679,.772,0x482a1d,0x633922,0,true)
  post(center,z,r-l-.041,2.124,.772,.787,black,0x5a351e)
  for(let i=0;i<3;i++)post(3.104+3.123*i,z,.208,1.892,.017,.749,black)
  for(let j=0;j<5;j++){
    const x=2.879+j*1.649
    post(x,z,.223,.137,.787,.801,0x151715)
    for(const i of signs)post(x+i*.057,z,.031,.089,.801,.803,0x464845)
  }
  for(const i of signs){
    const t=z+i*1.434
    for(let j=0;j<8;j++){
      const x=3.442+j*.929
      column(s,x,t,.039,.064,.448,black,7)
      for(let a=0;a<4;a++){
        const theta=pi*a/2
        beam(k,q(x,t,.16),q(x+.275*Math.cos(theta),t+.275*Math.sin(theta),.058),.036,.051,black)
      }
      post(x,t,.531,.49,.412,.497,0x202124)
      post(x,t+.201*i,.502,.091,.492,.973,0x252327)
      post(x,t+.248*i,.41,.047,.518,.656,0x413a33)
    }
    post(w*.5,z+i*.411,10.611,.807,2.856,3.009,black,white,0,true)
    s.diffuser(w*.5,z+i*.456,2.847,10.465,.674,5.267,2.73,.776)
    for(const x of [2.446,8.464])aircon(s,x,z+1.838*i,2.962)
  }
  post(w/2,-d+.324,w-.143,.603,.019,.489,walnut)
  post(w/2,-d+.156,w-.14,.181,.457,.891,0xa7643d)
  post(w/2,-d+.456,w-.108,.893,2.221,3.031,wood,walnut,0,true)
  post(4.56,-d+.372,.583,.697,.444,2.37,0x98653f)
  post(8.674,-d+.372,.414,.698,.444,2.373,0x93603b)
  rear.bar(2.01,2.654,.861,2.223,walnut,.192,.114)
  monitor(edge(s,[.05,-d+.217],[w,-d+.217]),3.259,1.551,1.432)
  right.bar(.729,d-.732,.741,2.542,black,.205,.019)
  right.panel(.812,d-.816,.814,2.465,0xe2ddce,.236)
  for(let j=0;j<8;j++){
    const x=.783+j*1.456
    const h=rear.l
    h.post(x,.177,.122,.133,2.138,2.231,0xb93326)
    h.post(x,.177,.027,.032,1.998,2.147,0xb93428)
  }
  const door=4.244
  k.passage('Diligentia B102 · from stair to door',q(-.886,-3.818),q(-.879,-door),q(1.392,-door))
  k.passage('Diligentia B102 · board table',q(1.392,-door),q(1.683,z),q(1.678,z+1.386))
}
