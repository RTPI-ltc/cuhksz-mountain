// Diligentia · small dining room inside McDonald's. Counter depth and
// dimensions are estimated using the ordering kiosk as a scale reference.
import {pi,signs} from './site.js'
import {edge,metal,milk} from './envelope.js'
import {room} from './community-rooms.js'
import {column,beam} from './spatial.js'
import {foodPoster} from './dining-art.js'

const walnut=0x9f795a,wood=0xe8c38f,iron=0x292726,straw=0xffc333

function art(e,m,h,w,d,kind){
  // Independent line drawings. Each letter uses a different meal as its
  // counter. The frames are readable from the aisle and blank behind.
  const f=e.l,y=h+w*.641
  e.bar(m-w*.5,m+w*.5,h-w*.641,y,iron,.066,d-.076)
  f.k.art.illustration('Lunch initials · '+kind,312,400,(c,W,H)=>{
    c.fillStyle='#232221';c.fillRect(0,0,W,H)
    c.fillStyle='#f6f2e2';c.font='900 298px Helvetica,sans-serif';c.textAlign='center'
    c.fillText(kind,W*.5,H*.772)
    c.strokeStyle='#f6f2e2';c.lineWidth=2.4;c.lineJoin='round';c.lineCap='round'
    const ink='#242323'
    const box=(x,y,w,h,r)=>{
      c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=ink;c.fill();c.stroke()
    }
    if(kind==='B'){
      c.beginPath();c.ellipse(164,182,73,42,0,pi,2*pi);c.fillStyle=ink;c.fill();c.stroke()
      for(let i=0;i<18;i++){
        const a=2.399*i,L=Math.sqrt(i/18)
        c.beginPath();c.ellipse(163+L*57*Math.cos(a),164+L*13*Math.sin(a),3,1.3,.28*i,0,pi*2);c.stroke()
      }
      for(const [i,h] of [10,17,12,23].entries())box(89,[181,192,210,223][i],150,h,i===3?13:6)
    }else if(kind==='F'){
      for(let i=0;i<12;i++){
        c.save();c.translate(85+12*i,191);c.rotate((i-5)*.056)
        box(0,-43-18*Math.sin(i*21),12,89,2);c.restore()
      }
      box(92,190,137,85,13)
      for(let i=0;i<5;i++)box(126+i*18,215,6,37,3)
    }else{
      box(121,209,127,21,11)
      box(103,184,129,64,26)
      c.beginPath();c.ellipse(168,184,64,15,0,0,2*pi);c.fillStyle=ink;c.fill();c.stroke()
      for(const x of [151,173]){c.beginPath();c.moveTo(x,170);c.bezierCurveTo(x-28,135,x+19,136,x,94);c.stroke()}
    }
  })([[m-w*.478,h-w*.619],[m+w*.478,h-w*.619],[m+w*.478,y-.021],[m-w*.478,y-.021]].map(p=>f.q(p[0],d,p[1])))
}

function stool(s,x,z,y=.684){
  const {post}=s
  column(s,x,z,.156,.004,.026,iron,12)
  column(s,x,z,.039,.022,y-.058,metal,8)
  column(s,x,z,.165,y-.077,y-.013,iron,14,.162)
  column(s,x,z,.162,y-.013,y,0x504138,14,.139)
  post(x,z,.343,.032,.207,.239,iron)
}
function studyBay(s){
  const {k,post,q}=s
  const brick=edge(s,[-11.806,8.12],[-11.806,5.768])
  brick.panel(.002,2.337,.043,3.037,'greyBrick',.019,0xe1cec3)
  const back=edge(s,[-5.691,5.755],[-5.691,8.055])
  back.panel(.016,2.282,.045,3.018,'timber',.011,0xf8e1c4)
  // Single seats facing brickwork, separated by timber screens.
  for(let i=0;i<=3;i++){
    const z=5.837+.723*i
    post(-11.382,z,.812,.049,.054,1.864,0xbba37d)
    post(-11.369,z,.809,.055,.841,1.676,0x8f7e67)
    if(i<3){
      post(-11.471,z+.364,.572,.709,.988,1.031,walnut,wood)
      post(-11.641,z+.364,.324,.703,1.743,1.784,walnut,wood)
      stool(s,-10.803,z+.362)
      post(-11.752,z+.326,.055,.122,1.115,1.207,milk)
    }
  }
  // The communal table stands across the window with the thin B/F panels
  // separating the two rows. Keep the aisles open around both ends.
  const f=room(s,-8.122,6.79,pi)
  f.post(0,0,2.991,.941,.976,1.035,walnut,wood)
  f.post(0,0,2.814,.096,.923,.976,iron)
  for(const m of signs){
    for(const d of signs)f.post(1.393*m,d*.324,.063,.066,0,.98,iron)
    const x=.532*m
    for(const d of signs)f.post(x+d*.315,0,.023,.026,1.036,1.303,iron)
    art(edge(f,[-1.676,0],[1.676,0]),1.676+x,1.745,.742,.022,m===1?'F':'B')
    for(let j=0;j<4;j++)stool(f,(j-1.5)*.813,.794*m)
    for(const z of [.05,.111])f.post(0,m*z,.101,.028,1.038,1.102,milk)
  }
  for(const x of [-9.147,-8.12,-7.095]){
    const z=6.79
    column(s,x,z,.012,2.537,3.731,iron,6)
    column(s,x,z,.057,2.486,2.581,0xb99a64,10)
    column(s,x,z,.214,2.352,2.516,0xd0b184,16,.064)
    column(s,x,z,.196,2.334,2.368,0xfff3d1,16)
    s.diffuser(x,z,2.315,.339,.317,2.427,1.596,.692)
  }
  k.passage('Diligentia LG · counter to study bar',q(-6.611,-3.066),q(-6.746,.121),q(-8.151,1.947),q(-9.141,4.941),q(-10.186,5.65),q(-10.186,7.362))
}

function certificate(s){
  // North face of the dark brick column beside the dining alcove.
  const e=edge(s,[-7.069,-4.075],[-6.103,-4.075])
  e.bar(.201,.681,1.769,2.476,0xc4c4b6,.019,.052)
  const face=e.l
  s.k.art.illustration('Diligentia · 1800',280,408,(c,w,h)=>{
    c.fillStyle='#cdcfc6';c.fillRect(0,0,w,h)
    c.fillStyle='#43453e';c.font='900 91px sans-serif';c.fillText('M',22,103)
    c.fillStyle='#333530';c.font='700 36px "PingFang SC",sans-serif'
    for(const [j,t] of ['麦当劳中国','第1800家','LEED餐厅'].entries())c.fillText(t,21,179+j*51)
    c.beginPath();c.arc(69,350,42,0,pi*2);c.fillStyle='#747784';c.fill()
    c.fillStyle='#fff';c.font='700 22px sans-serif';c.fillText('LEED',40,357)
    for(const x of [10,270])for(const y of [12,396]){
      c.fillStyle='#676660';c.beginPath();c.arc(x,y,5,0,pi*2);c.fill()
    }
  })([[.206,1.776],[.676,1.776],[.676,2.471],[.206,2.471]].map(([x,y])=>face.q(x,.081,y)))
}
export function cafeSeats(s){
  studyBay(room(s,0,1.926))
  certificate(s)
  const {post}=s
  const e=edge(s,[-9.478,-3.421],[-9.478,-4.639])
  e.bar(.002,e.w,.012,3.732,walnut,.1,-.093)
  e.panel(.008,e.w,.074,3.681,'timber',.016,0xf8e1c4)
  art(e,.682,1.753,.726,.054,'C')
  const brick=edge(s,[-10.218,2.019],[-10.218,1.461])
  brick.panel(.019,.55,.031,3.064,'greyBrick',.12,0xe7d6c3)
  // The communal window table is recessed behind a wood return.
  for(let j=0;j<3;j++){
    const z=2.908+1.157*j
    post(-11.31,z,.667,.71,.703,.759,0xce9d6d,0xe7c693)
    column(s,-11.31,z,.041,.02,.733,iron,8)
    column(s,-11.31,z,.218,.003,.034,iron,9)
    stool(s,-10.657,z,.458)
    for(const i of signs)beam(s.k,s.q(-10.551,z+i*.127,.392),s.q(-10.471,z+i*.113,.808),.024,.024,iron)
    post(-10.481,z,.058,.365,.596,.806,j===2?straw:0xece1ca)
  }
  post(-11.563,2.208,.651,.592,.054,3.25,0x83634e)
  post(-10.214,5.701,3.337,.041,2.74,3.25,milk)
}
