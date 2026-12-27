// Study and reading spaces. The sticker designs are recollections of
// the motifs in VR 250/251. Shelf contents and titles are illustrative.
import {pi,signs} from './site.js'
import {room,white,black,picture} from './community-rooms.js'
import {edge,metal} from './envelope.js'
import {chair} from './hall-furniture.js'
import {pot} from './sports-fixtures.js'
import {beam} from './spatial.js'
import {schoolDesk} from './dili-workshops.js'
import {calligraphy} from './dili-studios.js'

const cream=0xe4cb9d,beige=0xeae3ca,blue=0x94a9ae
export function display(e,x,y,w,d=.177){
  const l=e.l,h=w*.563
  e.bar(x-w*.5,x+w*.5,y-h/2,y+h/2,black,.069,d-.067)
  e.panel(x-w*.5+.029,x+w*.5-.029,y-h/2+.031,y+h/2-.032,0x232d32,d+.01)
  e.panel(x-.078,x+.077,y-h/2+.011,y-h/2+.021,metal,d+.016)
  const pts=[[x+.141,y-h/2],[x+.152,y-h/2-.227],[x+.309,.472],[x+.29,.279],[x+.361,.222]]
  for(let j=1;j<pts.length;j++){
    const q=([u,h])=>l.q(u,d-.016,h)
    beam(l.k,q(pts[j-1]),q(pts[j]),.011,.012,black)
  }
  e.bar(x+.302,x+.432,.144,.308,white,.113,.071)
}
function stack(e,n,rows,full){
  const {l,w}=e,{q,k}=l
  const unit=w/n,h=.127+.307*rows
  k.span?.(l,'case',w*.5,.317,w,.463)
  e.bar(0,w,.034,h,0xd5bd97,.052,.073)
  for(let j=0;j<=n;j++){
    const x=j*unit
    e.bar(x-.018,x+.018,.023,h+.027,beige,.448,.084)
  }
  for(let i=0;i<=rows;i++){
    const y=.124+i*.307
    e.bar(0,w,y,y+.026,beige,.466,.082)
    if(i===rows)break
    for(let j=0;j<n;j++){
      const a=j*unit+.023,b=a+unit-.046,u=.523
      if(full||(i*4+j*7)%11<4){
        const v=.202*((i+j)%5),r=.503*(j%2)
        k.art.put('stacks',[q(a,u,y+.022),q(b,u,y+.022),q(b,u,y+.308),q(a,u,y+.308)],
          [[r,v],[r+.493,v],[r+.493,v+.199],[r,v+.199]],0xfff6df)
      }else if((i+j)%4===1){
        for(let b=0;b<4;b++)e.bar(a+.102+.039*b,a+.134+.039*b,y+.026,y+.256-b%2*.042,
          [0x37587c,0xb7574e,0xd9b747,0x697949][b],.257,.213)
      }
    }
  }
}
export function reading({s,k,w,d,doors}){
  const {post,q}=s
  stack(edge(s,[.059,-.315],[.059,-d+.529]),7,6,false)
  stack(edge(s,[w-.061,-d+.532],[w-.061,-1.188]),6,6,true)
  const front=edge(s,[w,0],[0,0])
  front.bar(4.459,5.447,.024,2.301,0xf0d16b,.039,.162)
  front.bar(5.227,5.401,1.034,1.104,metal,.058,.212)
  picture(front,2.971,1.804,.827,1.038,'Diligentia · leaves on paper',calligraphy,.224)
  post(3.478,-.467,1.676,.59,.032,.412,0x81a5ac)
  post(3.478,-.467,1.689,.623,.408,.471,beige)
  const x=3.486
  for(let i=0;i<2;i++){
    const z=-2.426-2.148*i
    schoolDesk(s,x,z,1.869,2.144,0xf8ebd4)
    for(const t of signs){
      post(x+t*.211,z,.164,.089,.766,.772,metal)
      for(let j=-1;j<=1;j++)chair(s,x+t*1.182,z+j*.642,-t*pi/2,t===1&&i===0&&j===1?0xdf8038:blue)
    }
  }
  pot(room(s,x,-3.668,0,.766),0,0,.262)
  k.passage('Diligentia B223 · reading table',q(doors[0],-1.281),q(5.386,-1.851),q(5.386,-6.094),q(1.224,-6.094),q(1.224,-1.322))
}
function sunny(c,w,h){
  c.scale(w/720,h/403)
  const ink='#26252a',gold='#efac27',blue='#3072c0'
  c.lineCap='round';c.lineWidth=5;c.strokeStyle=ink
  function circle(x,y,r,fill){
    c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=fill;c.fill();c.stroke()
  }
  function ray(x,y,u,v){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  }
  for(let i=0;i<12;i++){
    const a=i*pi/6,t=Math.cos(a),r=Math.sin(a)
    ray(613+49*t,79+49*r,613+71*t,79+71*r)
  }
  circle(613,79,34,gold)
  circle(612,79,16,'#f57e22')
  for(const [x,y,r] of [[124,147,21],[437,106,18],[526,133,24],[342,187,28]]){
    c.beginPath();c.moveTo(x-r,y+r);c.bezierCurveTo(x-r*3,y+r,x-r*2.62,y-r,x-r,y-r*.34)
    c.bezierCurveTo(x-r,y-r*1.879,x+r*.72,y-r*1.342,x+r,y-r*.45)
    c.bezierCurveTo(x+r*2.48,y-r,x+r*2.394,y+r,x+r,y+r);c.closePath()
    c.fillStyle=blue;c.fill();c.stroke()
  }
  circle(215,53,26,blue)
  ray(192,68,212,95);ray(237,68,217,95);ray(209,96,219,96)
  for(const [x,y] of [[531,228],[203,263]]){
    circle(x-15,y-16,11,'#fff');circle(x,y-20,10,'#fff')
    circle(x,y,17,'#ffd75b');ray(x-6,y-13,x-6,y+13);ray(x+5,y-13,x+5,y+13)
  }
  for(let j=0;j<3;j++){
    const x=309+21*j,y=83-12*j
    ray(x,y,x+9,y+7);ray(x+9,y+7,x+21,y-2)
  }
  c.fillStyle=ink;c.font='bold 23px sans-serif';c.fillText('You are',189,335);c.fillText('my',231,359)
  c.font='bold 46px sans-serif';c.fillText('Sunshine',291,357)
}
export function sunshine({s,k,w,d,doors,left}){
  const {post,q}=s
  const wall=edge(s,[w,0],[0,0])
  wall.bar(w-2.192,w-1.19,.022,2.249,0xe7c453,.084,.099)
  wall.bar(w-2.137,w-1.245,.032,2.186,0xf4d779,.052,.187)
  wall.bar(w-1.518,w-1.323,1.025,1.079,metal,.063,.24)
  const Q=left.l.q
  k.art.illustration('Diligentia · sunshine',720,403,sunny)([Q(1.954,.091,1.434),Q(3.928,.091,1.434),
    Q(3.928,.091,2.54),Q(1.954,.091,2.54)])
  // Four rows face the corridor. The outer desks have one chair and
  // leave two continuous aisles, with a longer double run in the middle.
  for(let i=0;i<4;i++){
    const z=-1.467-i*1.201
    for(const [x,width] of [[.832,1.114],[3.323,2.065],[6.168,1.163]]){
      schoolDesk(s,x,z,width,.542,0xf4e6c9)
      if(x<2||x>5)chair(s,x,z-.48,pi,i%2?0x454548:beige)
      else for(const t of signs)chair(s,x+t*.545,z-.473,pi,(t+i)%3===0?beige:0x34393a)
    }
  }
  post(1.852,-4.342,.044,4.739,.024,.049,beige)
  for(let j=0;j<2;j++)post(1.852,-2.017-j*2.513,.134,.152,.042,.073,white)
  k.passage('Diligentia B226 · study aisle',q(doors[0],-1.279),q(7.461,-6.246),
    q(5.031,-6.246),q(5.031,-.723),q(1.769,-.723),q(1.769,-6.246))
}


export function seminar({s,k,id,w,d,left,doors}){
  const {q}=s,club=id==='B225'
  const x=club?1.514:w*.5,z=-d*(club?.681:.711)
  const n=club?4:3,L=.723*n
  schoolDesk(s,x,z,1.119,L,0xf6e5bf)
  pot(room(s,x,z,0,.765),0,0,club?.236:.165)
  for(const i of signs){
    for(let j=0;j<n;j++)chair(s,x+i*.874,z+(j-(n-1)*.5)*.714,-pi/2*i,
      club&&j%2?white:0xd88547)
    chair(s,x,z+i*(L*.5+.275),i>0?0:pi,club?0xe69556:white)
  }
  if(!club)display(left,3.682,1.814,1.148)
  else{
    left.sign(4.163,4.907,1.838,2.078,'Have a','',{fg:'#c29443'},.091)
    left.sign(4.302,4.898,1.678,1.869,'nice day','',{fg:'#cb9647'},.091)
    for(let j=0;j<8;j++){
      const a=j*pi/4
      beam(k,left.l.q(5.133+.119*Math.cos(a),.102,1.952+.119*Math.sin(a)),
        left.l.q(5.133+.191*Math.cos(a),.102,1.952+.191*Math.sin(a)),.017,.021,0xe8b054)
    }
  }
  const aisle=w-.45
  k.passage('Diligentia · '+(id||'seminar')+' desk',q(doors[0],-1.328),q(aisle,-1.559),q(aisle,-d+.832))
}
