// The college labels A101a as the band room. The media wall, open
// timber doors and view of the next piano are all in panorama 93.
import {pi,signs} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {room,white,ink,black,picture} from './community-rooms.js'
import {aircon} from './food-hall.js'
import {lights} from './sports-fixtures.js'
import {drumKit} from './dili-band.js'
import {keyboard} from './harmonia-music.js'
import {chair} from './hall-furniture.js'
import {beam,column} from './spatial.js'

export const A=9.801,B=16.494,F=-25.217,V=-17.131,H=3.773,gate=-21.41
const mahogany=0x844734,maple=0xe3b363,slate=0x34343c,indigo=0x33374d
function bandWall(c,w,h){
  // Original graphic using the green foliage, geometric skyline and
  // music motifs visible behind the amplifiers. No scan or logo.
  c.fillStyle='#f0eee2';c.fillRect(0,0,w,h)
  const dot=(u,v,x,z,col,a=0)=>{
    c.fillStyle=col;c.beginPath();c.ellipse(u,v,x,z,a,0,pi*2);c.fill()
  }
  const line=(x,z,X,Z,col,b)=>{
    c.strokeStyle=col;c.lineWidth=b;c.beginPath();c.moveTo(x,z);c.lineTo(X,Z);c.stroke()
  }
  const blue='#193857',green='#147b6a',mint='#78bc8c',yellow='#efd36f',berry='#a22556'
  for(let i=0;i<4;i++){
    const x=51+i*40
    line(x,-20,x-48,174-i*29,green,3)
    for(let j=0;j<6;j++)dot(x-j*8+(j%2?14:-14),j*21,18,5,j%3?green:mint,j%2?1:-.89)
  }
  for(let i=0;i<17;i++){
    const x=631+i*9,y=231-11*i
    c.fillStyle=i<9?mint:green;c.fillRect(x,y,9,h-y)
    line(x,y+2,x+8,y-9,blue,1)
  }
  for(let j=0;j<2;j++){
    const x=709-33*j
    line(x,368,x,14+51*j,blue,10)
    for(let i=0;i<25;i++)line(x-9,103+i*11,x+7,93+i*11,'#48ae8c',4)
  }
  // A saxophone, drums, horn and a row of anonymous performers.
  for(let j=0;j<3;j++){
    const x=68+j*114,y=172+23*Math.sin(j*3.94)
    dot(x,y,26,28,'#e69774')
    dot(x-5,y-12,33,17,j===1?berry:blue)
    dot(x-1,y+53,29,41,j===0?'#753875':j===1?yellow:berry,.31)
    line(x-12,y+74,x-33,y+134,blue,12)
    line(x-33,y+134,x+13,y+159,blue,12)
    for(const i of signs)line(x,y+35,x+36*i,y+58,blue,7)
  }
  dot(166,276,64,66,blue);dot(166,276,54,56,'#ebca94');dot(166,276,48,50,'#374466')
  for(const j of [0,1]){
    dot(128+64*j,219,38,17,berry,.34-j*.68)
    dot(128+64*j,211,34,9,'#f2e7ce',.34-j*.68)
  }
  line(311,175,331,253,blue,21);dot(330,253,28,24,blue)
  line(311,174,329,251,yellow,12);dot(330,253,18,15,yellow)
  line(354,258,354,221,yellow,16);dot(354,215,25,9,blue,.18)
  for(let j=0;j<2;j++){
    dot(564+j*71,302,25,18,blue,-.41)
    line(585+j*71,296,585+j*71,241,blue,7)
  }
  line(583,244,660,226,blue,12)
  c.strokeStyle=blue;c.lineWidth=2;c.strokeRect(415,39,196,295)
  c.fillStyle=blue;c.font='bold 16px serif';c.fillText('逸 夫 書 院',433,67)
  c.fillStyle='#735174';c.fillRect(538,78,43,143)
  c.font='bold 21px serif';c.fillStyle='#fff3da'
  Array.from('乐队排练室').forEach((t,i)=>c.fillText(t,548,102+26*i))
  c.fillStyle=blue;c.font='bold 14px sans-serif';c.fillText('BAND ROOM',383,196)
  c.fillText('SHAW COLLEGE',383,212)
  c.fillStyle='#c4bca4';c.fillRect(381,0,3,h)
}
function panel(e,x,X,lo=.029,hi=H){
  e.bar(x,X,lo,hi,mahogany,.164,-.149)
  e.panel(x+.002,X-.002,lo+.004,hi-.003,'acousticOak',.024,0x895657)
  if(lo<.05)e.bar(x,X,.036,.103,0x452f29,.034,.019)
  for(let y=.441;y<H;y+=.434)if(y>lo&&y<hi)e.bar(x,X,y,y+.004,0x743622,.014,.027)
}
function boundary(s,p){
  const {post,q,k}=s
  const back=edge(s,[A,F],[B,F])
  panel(back,0,back.w)
  picture(back,3.593,1.594,5.613,3.081,'Shaw · band room print',bandWall,.103)
  for(let i=0;i<3;i++)back.l.diffuser(1.726+i*1.928,.776,3.569,.128,.113,2.458,2.912,1.027)
  // The opening beyond the two brown chairs gives a direct view of
  // the covered piano in the neighbouring room.
  const rear=edge(s,[B,V],[A,V]),m=B-14.123
  panel(rear,0,m-.473)
  panel(rear,m+.473,rear.w)
  panel(rear,m-.473,m+.473,2.28)
  for(const j of signs)rear.l.post(m+.49*j,.057,.057,.165,.014,2.328,0x623b2a)
  rear.bar(m-.503,m+.503,2.266,2.33,0x633628,.184,-.035)
  rear.sign(m-.92,m-.526,1.638,1.838,'钢琴房','',{bg:'#fff6df',fg:'#483833'},.088)
  k.threshold(q(14.123,V,.027),s.angle,.812)
  // Long timber wall with the paired ochre doors, vision windows
  // and the orange storage bench at the side.
  const e=edge(s,[A,V],[A,F]),u=V-gate,w=1.523
  panel(e,0,u-w/2)
  panel(e,u+w/2,e.w)
  panel(e,u-w/2,u+w/2,2.727)
  const entry=edge(s,[A,F],[A,V])
  entry.bar(gate-F-.813,gate-F+.813,2.86,3.162,0x302426,.09,.169)
  entry.sign(gate-F-.786,gate-F+.786,2.887,3.14,'A101a  乐队排练室','',{fg:'#fff6df',bg:'#5a3729'},.274)
  for(const j of signs){
    post(A,gate+j*.776,.322,.067,.039,2.775,0x653925)
    const leaf=room(s,A+.128,gate+j*w/2,.492*j)
    for(const [a,b,y,Y] of [[.003,.736,.038,1.594],[.003,.736,2.094,2.699],[.004,.238,1.594,2.094],[.497,.736,1.594,2.094]])
      leaf.post((a+b)/2,0,b-a,.067,y,Y,maple)
    p.push([leaf.q(.226,0,1.582),leaf.q(.516,0,1.582),leaf.q(.516,0,2.117),leaf.q(.226,0,2.117)])
    for(const x of [.228,.5])leaf.post(x,0,.03,.092,1.564,2.126,frame)
    for(const y of [1.585,2.111])leaf.post(.366,0,.282,.081,y,y+.031,frame)
    leaf.post(.652,0,.049,.194,.929,.978,metal)
    for(const t of signs)leaf.post(.596,t*.096,.151,.026,.936,.978,metal)
  }
  post(A+.347,-19.132,.62,2.317,.083,.698,0xcd8038,0x633426)
  post(A+.369,-19.136,.697,2.326,.686,.74,0x552d25)
  for(let j=0;j<5;j++){
    const z=-20.369+j*.412
    post(A+.057,z,.038,.387,1.303,1.844,0xeae8dc)
    for(let i=0;i<3;i++)post(A+.081,z+.053,.022,.23,1.427+i*.122,1.453+i*.122,0x575559)
  }
  lights(s,p,[B,F],[B,V],8,1.148,3.448,.055,frame,false)
  post(B,(F+V)/2,.151,V-F,-.014,1.153,mahogany)
  post(B,(F+V)/2,.143,V-F,3.428,H,white)
  for(const v of [F+.716,V-.312])post(B-.081,v,.209,v<-20?1.389:.614,.032,H,mahogany)
  post(B-.057,-18.499,.127,.733,.029,1.971,0xb97444)
  for(const [a,b,n] of [[-23.251,-19.358,48],[-18.251,-17.289,13]]){
    for(let j=0;j<n;j++){
      const z=a+(b-a)*(j+.5)/n,x=16.052+.054*Math.sin(j*2.451)
      post(x,z,.172,(b-a)/n+.014,.139+.022*Math.sin(j),3.618,
        [[0x839198,0x717e88,0x959da1],[0x96a6a5,0x8a9699,0xbdcace],[0xc6d3d1,0xb6c9cc,0xe4ebe8]][Math.floor(1.47+1.323*Math.cos(j*.319+1.355))][j%3])
    }
    post(16.15,(a+b)/2,.168,b-a,3.548,3.715,metal)
  }
  k.threshold(q(A,gate,.032),s.angle+pi/2,1.366)
}

function stand(s,x,z,h,a){
  const f=room(s,x,z,a),{k,q}=f
  column(f,0,0,.019,.05,h,black,7)
  for(let j=0;j<3;j++){
    const a=j*pi*2/3
    beam(k,q(0,0,.236),q(.392*Math.cos(a),.378*Math.sin(a),.061),.022,.025,ink)
  }
  column(f,0,0,.042,h-.216,h-.119,black,7)
  beam(k,q(0,-.338,h-.143),q(0,.338,h+.086),.033,.029,black)
  beam(k,q(0,.269,h+.057),q(0,.457,h+.105),.061,.062,slate)
}
function cable(s,points,c=black){
  for(let i=1;i<points.length;i++)beam(s.k,s.q(...points[i-1],.048),s.q(...points[i],.049),.014,.015,c)
}
// A bass cabinet with exposed cones and a separate amp head. Give
// the smaller cabinets a woven grille instead of duplicating the cones.
function cabinet(s,x,z,a=0,bass=false,head=false){
  const f=room(s,x,z,a),{k,q,post}=f
  const w=bass?.727:.655,H=bass?.797:.696
  post(0,0,w,.506,.062,H,0x232125)
  for(const j of signs){
    post(j*(w/2-.068),0,.055,.384,.028,.074,black)
    post(j*(w/2-.034),.261,.023,.032,.111,H-.041,0x414348)
    post(j*.104,0,.031,.048,H,H+.051,slate)
  }
  post(0,0,.239,.052,H+.043,H+.059,ink)
  post(0,.26,w-.053,.037,.124,H-.052,0x17171b)
  const front=edge(f,[-w/2,.29],[w/2,.29])
  if(bass){
    for(let j=0;j<4;j++){
      const x=(j%2-.5)*.321,y=j>1?.589:.272
      const P=(a,r,d)=>q(x+r*Math.cos(a),d,y+r*Math.sin(a))
      for(let i=0;i<16;i++){
        const a=i*pi/8,b=(i+1)*pi/8
        k.quad(P(a,.15,.293),P(b,.15,.293),P(b,.128,.298),P(a,.128,.298),i%4===2?0x686768:0x47474d)
        k.quad(P(a,.128,.298),P(b,.128,.298),P(b,.05,.284),P(a,.05,.284),i<7?0x28282d:0x454348)
        k.quad(P(a,.051,.284),P(b,.051,.284),P(b,.001,.318),P(a,.001,.318),i<6?0xc6c3b6:0x797776)
      }
    }
  }else{
    front.panel(.038,w-.038,.138,H-.07,'grill',.006,0x464448)
    post(0,.304,.148,.021,H-.14,H-.111,0xece9da)
  }
  if(head){
    post(0,0,w-.093,.456,H+.009,H+.22,black)
    post(0,.232,w-.112,.043,H+.083,H+.154,0x625844)
    for(let j=0;j<8;j++)post(-.203+j*.058,.261,.023,.034,H+.101,H+.134,j?0xc8c6b5:0xd26b37)
    post(0,.017,.246,.065,H+.221,H+.26,slate)
  }
}
function instruments(s){
  const {post,q,k}=s
  // Black stacks, a compact electronic kit on a low mat and the
  // separate mic stands in front of the wall-sized graphic.
  drumKit(room(s,15.026,-24.163,pi-.235),f=>f.post(0,.024,1.908,1.867,.032,.066,0x2f3032))
  cabinet(s,11.998,-24.189,.124,true,true)
  cabinet(s,12.769,-24.285,.051,false,true)
  for(let i=0;i<2;i++){
    post(13.386+.372*i,-24.122,.304,.362,.043,.558,0x262326)
    post(13.386+.372*i,-23.931,.042,.016,.102,.131,0xfe7141)
  }
  for(const [x,z,h,a] of [[12.651,-23.281,1.535,.235],[11.391,-23.956,1.356,-1.615],[14.073,-23.343,1.573,-1.026],[10.495,-22.852,1.203,.113]])stand(s,x,z,h,a)
  cable(s,[[11.291,-24.112],[11.542,-23.696],[11.929,-23.822],[12.514,-23.762],[12.636,-23.354],[12.548,-23.117],[12.627,-22.982],[12.675,-22.712]])
  cable(s,[[11.627,-23.959],[12.112,-23.83],[12.858,-23.825],[13.054,-23.644],[13.054,-23.205],
    [13.159,-23.083],[13.866,-23.118],[14.281,-23.132],[14.531,-23.088],[14.988,-22.411]],0xf5f4e6)
  const speaker=room(s,14.524,-23.171,-.188)
  speaker.post(0,.021,.511,.402,.049,.465,black)
  speaker.panel([-.221,.239],[.221,.239],.081,.461,'grill',0x45494e)
  // A digital piano backed by curtains and a second keyboard on an X
  // stand. Keep the stool separate from the padded visitor chairs.
  const piano=room(s,15.287,-21.893,-pi/2)
  piano.post(0,.03,1.564,.529,.664,.792,black)
  piano.post(0,.107,1.469,.259,.785,.813,0xfbf3e1)
  piano.post(0,-.169,1.581,.18,.776,.874,ink)
  piano.post(0,-.268,.214,.036,.717,.748,0xdad7c8)
  piano.post(0,-.072,1.536,.038,.432,.578,0x242328)
  piano.post(0,.037,1.551,.203,.041,.125,ink)
  for(const j of signs)piano.post(.745*j,.018,.061,.562,.041,.787,black)
  for(let j=-1;j<=1;j++)piano.post(.089*j,-.205,.042,.207,.074,.135,metal)
  for(let j=0;j<51;j++)if(![1,4].includes(j%7))piano.post((j-25)*.028,.06,.016,.113,.813,.836,black)
  keyboard(room(s,15.061,-19.712,.419+pi/2),false)
  cabinet(s,15.338,-19.271,pi+.428)
  cabinet(s,12.861,-19.281,-.315)
  cable(s,[[12.664,-18.987],[12.917,-18.776],[13.248,-18.664],[13.699,-18.701],[14.168,-18.598],[14.871,-18.868],[15.167,-19.494]])
  chair(s,15.713,-20.409,-pi/2,white)
  chair(s,15.872,-21.959,-pi/2,white)
  for(let i=0;i<2;i++)chair(s,11.597+.734*i,-17.772,-.038,0x714637)
  chair(s,10.811,-18.39,pi/2,white)
  // Djembe and pedestal fan beside the amplifier stacks.
  column(s,15.192,-23.17,.135,.039,.292,0x59382a,9,.078)
  column(s,15.192,-23.17,.078,.293,.585,0x35241e,12,.17)
  column(s,15.192,-23.17,.171,.581,.623,0xc1a781,12)
  column(s,10.451,-24.619,.257,.035,.117,ink,12)
  column(s,10.451,-24.619,.046,.094,1.307,black,7)
  const tip=(t,r,offset=0)=>q(10.451+r*Math.sin(t),-24.57+offset,1.262+r*Math.cos(t))
  for(let i=0;i<17;i++){
    const a=i*2*pi/17,b=(i+1)*2*pi/17
    beam(k,tip(a,.318),tip(b,.318),.019,.024,ink)
    beam(k,tip(a,.029),tip(a,.318),.013,.014,ink)
    if(i%4===0)k.quad(tip(a,.032,-.052),tip(a-.5,.217,-.052),tip(a,.284,-.052),tip(a+.24,.21,-.052),0x444746)
  }
}
export function band(s,p){
  const {q,k,post}=s,x=(A+B)/2,z=(F+V)/2
  s.patch(x,z,B-A,V-F,'terrazzoPale',.022,0xdcd4c1)
  post(x,z,B-A,V-F,H,H+.127,0xf5f7f8,white,0,true)
  for(const x of [11.051,14.088]){
    aircon(s,x,-21.412,3.766)
    for(const z of [-24.516,-22.31,-19.332,-17.856]){
      post(x,z,.108,.124,3.723,3.791,white,white,0,true)
      s.diffuser(x,z,3.719,.119,.114,4.132,3.546,1.137)
    }
  }
  for(const x of [10.209,15.755])for(const z of [-23.271,-21.314,-19.593]){
    column(s,x,z,.047,3.623,3.779,metal,7)
    column(s,x,z,.063,3.497,3.646,white,8)
    s.diffuser(x,z,3.484,.11,.115,2.637,2.992,1.178)
  }
  boundary(s,p)
  instruments(s)
  k.passage('Shaw A · band room',q(8.703,gate,.021),q(A,gate,.024),q(11.338,gate,.03),q(13.262,-21.621,.03))
  k.passage('Shaw A · piano opening',q(13.262,-21.621,.03),q(14.067,-21.304,.024),
    q(14.076,-18.516,.026),q(14.123,V,.028),q(14.118,-16.379,.031))
}
