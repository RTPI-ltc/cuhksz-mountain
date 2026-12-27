// White tables and lime seats in the C-wing meeting rooms. The sketches
// refer to the wall motifs in VR 258, 262, 263 with original line work.
import {signs,pi} from './site.js'
import {metal} from './envelope.js'
import {room,ink,white} from './community-rooms.js'
import {chair} from './hall-furniture.js'
import {schoolDesk} from './dili-workshops.js'
import {flowers} from './dili-quiet.js'

const lime=0xb5c83c
function cats(c,w,h,small){
  c.scale(w/960,h/288)
  const red='#b83649',black='#292826'
  c.lineJoin=c.lineCap='round'
  c.strokeStyle=black;c.lineWidth=6.5
  const disk=(x,y,r,tone)=>{
    c.fillStyle=tone
    c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()
  }
  const n=small?4:3
  for(let i=0;i<n;i++){
    c.save()
    c.translate(480+(i-(n-1)/2)*(small?224:147),small?194:123)
    c.beginPath();c.moveTo(-81,46)
    if(i%2===0){
      c.lineTo(-73,-87);c.lineTo(-35,-49);c.lineTo(42,-49);c.lineTo(72,-86);c.lineTo(81,48)
    }else{
      c.bezierCurveTo(-82,-40,-69,-109,-34,-53)
      c.lineTo(41,-53);c.bezierCurveTo(77,-86,82,-31,81,48)
    }
    c.stroke()
    for(const t of signs){
      disk(32*t,-13,6,black);disk(t*53,9,11,red)
      c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(0,25,t*14,17);c.stroke()
    }
    disk(0,3,6,black)
    if(small){
      c.fillStyle=black;c.textAlign='center';c.font='bold 38px sans-serif'
      c.fillText(['Smile','Happy','Lucky','Sweet'][i],0,-114)
    }else{
      disk(-68,-111,9,red);disk(-51,-111,9,red)
      c.beginPath();c.moveTo(-76,-108);c.lineTo(-59,-92);c.lineTo(-43,-108);c.closePath();c.fill()
    }
    c.restore()
  }
  if(!small){
    c.fillStyle=black;c.font='italic 48px serif';c.textAlign='center'
    c.fillText('Sweet Home',480,241)
  }
}
function board(e,x,X,panes){
  const {l}=e
  e.bar(x,X,.929,2.079,0xc5d0c1,.032,.112)
  panes.push([l.q(x+.019,.155,.952),l.q(X-.019,.155,.952),l.q(X-.019,.155,2.051),l.q(x+.019,.155,2.051)])
  for(let j=0;j<3;j++)e.panel(x+.181+j*.178,x+.305+j*.178,1.395,1.835,0xc9ded5,.15)
  e.bar(X-.637,X-.213,.963,.987,metal,.126,.102)
  e.bar(X-.544,X-.391,.987,1.046,ink,.063,.141)
  for(const a of [x+.06,X-.06])for(const y of [1.026,1.88])l.post(a,.171,.029,.025,y,y+.026,metal)
  for(const [u,v,t] of [[.113,.067,0xcd464a],[.217,.115,0xe5bb37],[.156,.216,0x347baa]])
    l.post(X-u,.181,.028,.016,1.002+v,1.041+v,t)
}
function greenChair(s,x,z,a){
  chair(s,x,z,a,lime)
  const f=room(s,x,z,a)
  for(let j=0;j<3;j++)f.post(0,.256+j*.011,.337,.019,.647+j*.063,.663+j*.063,0x718c3c)
}
export function tutorial({s,w,d,k,doors,panes,id,left,right}){
  const {q}=s
  const small=id==='C214'
  const u=left.l.q,v=small?4.189:3.954
  const center=w*.5,l=small?3.677:3.798,wall=small?3.824:3.946
  k.art.illustration(small?'Diligentia · four smiles':'Diligentia · sweet home',960,288,
    (c,w,h)=>cats(c,w,h,small))([u(wall-1.015,.104,1.436),u(wall+1.015,.104,1.436),
      u(wall+1.015,.104,2.051),u(wall-1.015,.104,2.051)])
  board(right,d-4.912,d-2.357,panes)
  for(const j of signs)for(const t of signs)schoolDesk(s,center+.319*t,-v+l*.25*j,.636,l*.5-.011,0xfffcec)
  for(const j of signs)for(const t of signs)greenChair(s,center+.809*t,-v+l*.286*j,-pi*.5*t)
  flowers(s,center+.021,-v,.768,small?0xa84327:0xffc32e)
  const exit=small?1.469:1.32
  k.passage('Diligentia '+id+' · study table',q(doors[0],-1.276),q(doors[0],-exit),q(.319,-exit),q(.319,-d+.797))
}
export function study({s,w,d,k,doors,panes,right,left}){
  const {q,post}=s
  board(right,1.411,3.573,panes)
  const x=w*.5+.208
  for(const [a,t] of [[2.535,'浮 生'],[3.461,'梦']]){
    left.bar(a-.218,a+.218,1.308,1.966,ink,.039,.081)
    left.sign(a-.191,a+.191,1.337,1.934,t,'',{fg:'#292529',bg:'#fffef5',serif:true,vertical:true},.128)
    left.panel(a-.091,a+.106,1.381,1.394,ink,.131)
  }
  // Two separate rows flank the camera. A cross-aisle is visible under
  // the tripod in 263d. All four green chair backs face the window.
  for(const j of signs){
    const z=-3.034+1.095*j
    for(const t of signs){
      const X=x+.552*t
      schoolDesk(s,X,z,1.083,.563,0xfaf8ec)
      greenChair(s,X+.027*t,z-.463,pi)
    }
  }
  post(w-.414,-.594,.329,.561,.052,.357,0xe29175)
  post(w-.414,-.594,.352,.584,.339,.387,0xfab498)
  post(w-.414,-.594,.297,.519,.388,.394,0x994f37)
  for(let j=0;j<4;j++)post(w-.414,-.776+j*.109,.294,.023,.394,.404,0xe0a790)
  for(const e of [left,right]){
    e.bar(1.931,2.107,.119,.256,white,.031,.087)
    for(let i=0;i<2;i++)e.panel(1.977+.046*i,2.001+.046*i,.186,.211,metal,.122)
  }
  k.passage('Diligentia C215 · study tables',q(doors[0],-1.284),q(.438,-1.306),q(.438,-3.061),q(1.736,-3.061))
}
