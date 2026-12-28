// Surveyed rooms B204, B205 and B206. B208 and B209 use the room types
// in the college handbook, with the shared furniture from the gallery.
import {edge,metal} from './envelope.js'
import {pi,signs} from './site.js'
import {room} from './community-rooms.js'
import {beam,column} from './spatial.js'
import {analogClock,pot} from './sports-fixtures.js'
import {schoolDesk} from './dili-workshops.js'
import {bistro,studyChair} from './harmonia-reading.js'
import {art,tvUnit} from './harmonia-study.js'
import {soft,wood,bolster,couch} from './harmonia-rooms.js'

export function swivel(s,x,z,a,c){
  const g=room(s,x,z,a),{q,k}=g
  column(g,0,0,.047,.048,.366,metal,8,.034)
  for(let j=0;j<5;j++){
    const t=j*pi*2/5
    beam(k,q(0,0,.105),q(.326*Math.cos(t),.326*Math.sin(t),.029),.041,.026,metal)
  }
  bolster(g,0,-.039,.642,.577,.397,.141,c,.043)
  for(const i of signs){
    const P=(u,v)=>q(i*(.277+.112*Math.sin(u*pi))*(1-.274*v),
      -.311+u*.59+.017*v,.371+.059*v+.13*Math.sin(u*pi)*v+.142*u*u)
    for(let j=0;j<10;j++){
      const a=j/10,b=a+.1
      k.quad(P(a,0),P(b,0),P(b,1),P(a,1),c)
    }
  }
  bolster(g,0,.246,.637,.112,.757,.434,c,.087)
}

function plush(s,x,z,c){
  const {k,q}=s
  for(const [a,b,r] of [[0,.594,.119],[-.127,.563,.106],[.127,.559,.094],[-.054,.66,.083]]){
    k.revolved(6,9,(i,t)=>{
      const v=i*pi/6-pi/2,d=r*Math.cos(v)
      return [q(x+a+d*Math.cos(t),z-d*Math.sin(t),b+r*Math.sin(v)),c]
    })
  }
  for(const t of signs)bolster(s,x+.044*t,z-.117,.014,.011,.608,.02,0x463c33)
}

function sunset(c,w,h){
  const sky=c.createLinearGradient(0,0,0,h)
  for(const [p,v] of [[0,'#763e6b'],[.32,'#da6074'],[.65,'#ffab7f'],[.7,'#995375'],[1,'#523f6b']])sky.addColorStop(p,v)
  c.fillStyle=sky
  c.fillRect(0,0,w,h)
  c.fillStyle='#ffe598'
  c.beginPath();c.arc(w*.65,h*.48,h*.126,0,2*pi);c.fill()
  for(const j of [0,1,2]){
    c.fillStyle=['#855170','#75405e','#633955'][j]
    c.beginPath()
    c.moveTo(0,.728*h)
    for(let x=0;x<=w;x+=2)c.lineTo(x,h*(.536+j*.065+.061*Math.sin(x*.021+j*5)+.011*Math.sin(.134*x-j)))
    c.lineTo(w,.728*h)
    c.fill()
  }
  c.fillStyle='#ff9f8b'
  for(let i=0;i<19;i++)c.fillRect(w*(.533+Math.cos(i*3.78)*.046),(.744+i*.012)*h,w*(.141+Math.sin(i*7)*.075),1)
}

export function television(s){
  const {k}=s
  tvUnit(s,-2.415,-.988,-pi/2,1.943,1.315,.734)
  column(s,-2.457,.022,.117,.016,.246,0x49686e,10,.159)
  column(s,-2.457,.022,.159,.249,.267,0x21202b)
  couch(s,1.612,-.728,2.069,-pi/2,0x494a53)
  const t=room(s,1.526,-.629,-pi/2)
  for(const j of signs)plush(t,j*.239,-.021,j>0?0xefeee9:0xcfcaca)
  const front=()=>{
    for(const i of signs)swivel(s,-.127+.441*i,-2.596,i*(pi-.472),0x98422b)
    bistro(s,-.091,-1.749,.411,.73,0x844124)
  }
  k.flush('Harmonia B204 · low television and sofa')
  front()
  for(const t of signs)swivel(s,.22+t*.738,1.235,-.715*t,0xd24828)
  bistro(s,.214,1.369,.342,.653,soft)
  const old=k.flush('Harmonia B204 · panorama seats')
  old.removeFromParent()
  for(const i of signs)swivel(s,.025+i*.818,-2.384,i>0?-1.304:1.39,0x98422b)
  bistro(s,.022,-2.472,.41,.73,0x844124)
  for(const j of signs)swivel(s,.163+j*.806,1.266,-j*.509,0xc63727)
  bistro(s,.14,1.296,.339,.648,soft)
  const e=edge(s,[2.076,1.703],[-1.171,1.703])
  e.bar(.329,3.156,.945,2.576,0x752e1c,.076,.005)
  const {q}=e.l
  k.art.area('Harmonia B · gallery floor',.74,'Harmonia B album')
  k.art.illustration('Harmonia · evening seascape',448,256,sunset)([
    q(.498,.086,1.114),q(2.997,.086,1.114),q(2.997,.086,2.413),q(.498,.086,2.413)])
  for(const x of [.522,1.727,2.971])e.bar(x-.034,x+.033,1.086,2.428,0x843729,.067,.079)
  for(const v of [1.099,2.406])e.bar(.457,3.044,v-.031,v+.031,0x63281c,.071,.084)
  analogClock(edge(s,[1.992,-3.186],[1.992,1.656]),2.634,2.155,.165)
  k.art.area('Harmonia B · gallery floor',.74)
  k.flush('Harmonia B204 · college album').periodGeometry=old.geometry
}

function wovenTable(s){
  const g=room(s,1.611,-.857,pi/2,.116),{k,q}=g
  // A single curved rattan loop. Both open ends and the space underneath
  // the writing surface remain visible from the doorway.
  function p(u,z,r){
    const v=2*pi*u,c=x=>Math.sign(x)*Math.abs(x)**.614
    return q((r+.258)*c(Math.cos(v)),z,.205+r*c(Math.sin(v)))
  }
  for(let i=0;i<28;i++){
    const a=i/28,b=(i+1)/28
    k.quad(p(a,-.293,.193),p(b,-.293,.193),p(b,.293,.193),p(a,.293,.193),0xb38c57)
    k.quad(p(a,-.294,.159),p(a,.294,.159),p(b,.294,.159),p(b,-.294,.159),0x896039)
    for(const j of signs)k.quad(p(a,j*.294,.161),p(a,j*.294,.197),p(b,j*.294,.197),p(b,j*.294,.161),0xd8b382)
    for(let j=0;j<13;j++){
      const z=(j-6)*.043
      beam(k,p(a,z,.194),p(b,z,.194),.007,.009,0xdbbc8a)
    }
  }
  for(let i=-9;i<=9;i++){
    const x=i*.043
    beam(k,q(x,-.288,.407-.099*(i/10)**4),q(x,.288,.407-.099*(i/10)**4),.009,.009,0xc5a478)
  }
}

export function quietRoom(s){
  const {post,k}=s
  for(const [x,X,z,Z] of [[-.5,1.36,-2.305,-1.365],[1.36,2.435,-2.305,-.416],
    [-.50,.453,-1.365,-.401],[.453,1.36,-1.365,-.401],[.453,2.438,-.401,.704]]){
    post((x+X)/2,(z+Z)/2,X-x,Z-z,.014,.108,0x996d4b,0x64412d)
    post((x+X)/2,(z+Z)/2,X-x-.051,Z-z-.056,.105,.123,0xe5ad6a,0xedc37e)
    s.patch((x+X)/2,(z+Z)/2,X-x-.05,Z-z-.057,'reedMat',.125)
    for(const t of signs){
      const a=t===1?x+.016:X-.016
      post(a,(z+Z)/2,.006,Z-z-.021,.118,.124,0xd39a5e)
    }
  }
  wovenTable(s)
  for(const [x,z,v] of [[1.533,-1.512,0xdedace],[1.432,-.158,0xb09a71],[.887,-1.916,0xc7ad83]]){
    for(const [i,r] of [[0,.198],[1,.216],[2,.192]])column(s,x,z,r,.128+i*.059,.187+i*.059,v,14,i===0?.214:i===1?.195:.149)
    column(s,x,z,.029,.301,.309,0x958363)
  }
  for(let i=0;i<4;i++)bolster(s,2.147,.446,.461,.403,.153+i*.054,.057,[0xc75e49,0xe59a4c,0x669388,0xd3b360][i])
  const g=room(s,2.164,-2.027,.165)
  for(const y of [.153,.385,.611])g.post(0,0,.34,.322,y,y+.024,soft)
  for(const j of signs)for(const t of signs)g.post(.156*j,.146*t,.017,.016,.119,.622,soft)
  pot(room(g,0,0,0,.635),0,0,.217)
  const e=edge(s,[2.405,-2.285],[2.405,.682])
  art(e,1.401,1.986,.292,.364)
  const f=edge(s,[2.421,.706],[-.141,.706])
  f.bar(.762,1.157,1.763,2.143,wood,.052,.001)
  f.sign(.777,1.144,1.792,2.124,'静思','',{bg:'#c77936',fg:'#fef6dc'},.069)
  post(.871,-1.294,.093,1.111,3.012,3.062,metal)
  for(const t of signs)post(.87,-1.296+t*.495,.014,.016,3.058,3.561,metal)
  s.diffuser(.871,-1.293,3.01,.083,1.093,2.28,2.989,.761)
  post(1.134,-.224,2.851,.403,3.158,3.491,0xc9c6bf,0xdbd8cf,0,true)
  post(1.924,-.773,.411,1.149,3.155,3.497,0xbbbbc1,soft,0,true)
  for(const x of [.19,1.579,2.263])post(x,-.224,.032,.473,3.12,3.539,metal)
  beam(k,s.q(.224,-2.22,3.213),s.q(.224,.648,3.213),.029,.027,0x974b41)
  post(1.922,-1.318,.381,.372,3.114,3.185,soft)
  for(let i=0;i<5;i++)post(1.917,-1.207-.049*i,.283,.018,3.099,3.12,metal)
}

export function deskRoom(s){
  const {post}=s
  for(const j of signs)for(const t of signs){
    const u=j>0?1.654:-1.624,v=t>0?1.074:-1.714
    for(const d of signs){
      schoolDesk(s,u+.419*d,v,.832,1.696,0xe9edec,.733)
      for(const a of signs){
        const c=a===j?(a>0?0xf28b2e:0xe5852b):0x84b746
        studyChair(s,u+1.019*d,v+.426*a,d<0?pi/2:-pi/2,c)
      }
    }
  }
  for(const x of [-1.64,-.272,.773]){
    schoolDesk(s,x,3.387,.666,.762,0xe8eeee,.734)
    studyChair(s,x-.194,3.251,pi/2,0x88b449)
  }
  for(const v of [-1.818,-.551,.781,1.796]){
    schoolDesk(s,-3.302,v,.633,1.007,0xe6eae8,.741)
    studyChair(s,-2.849,v,-pi/2,v<-.6?0x5d6d75:0xeb7738)
  }
  for(let i=0;i<2;i++)post(-.216,-2.211,.433,.399,.016+i*.117,.134+i*.119,0xb84823,0xdb6332)
}

export function bSeminar(s){
  schoolDesk(s,-.067,2.515,4.808,1.231,0xe1dace)
  tvUnit(s,3.723,2.48,pi/2,1.681)
  const e=edge(s,[4.219,4.934],[-3.788,4.934])
  for(let j=0;j<6;j++){
    const x=-2.015+j*.775
    for(const v of signs)studyChair(s,x,2.517+.904*v,v===1?0:pi,0x29303a)
    if(j%2===0){
      art(e,2.185+j*.877,1.739,.985,.731,.065)
      pot(room(s,x+.364,2.524,0,.764),0,0,.283)
    }
    s.post(x,2.763,.099,.146,.763,.774,0x73685c)
  }
}

export function bCommon(s){
  for(const i of signs)for(const t of signs){
    const x=-.131+1.439*i,z=2.977+1.163*t
    schoolDesk(s,x,z,1.875,.903,t<0?0xbc322f:soft)
    for(const j of signs)for(const k of signs)studyChair(s,x+j*.462,z+.635*k,k>0?0:pi,t<0?0xbb3632:0xe2dccf)
    pot(room(s,x,z,0,.766),0,0,.224)
  }
  const g=room(s,-3.598,2.386,-pi/2)
  g.post(0,-.241,3.648,.065,.013,2.037,0x2e2926)
  for(let j=-2;j<=2;j++)g.post(j*.891,0,.066,.532,.014,2.044,0x443d35)
  for(let j=0;j<5;j++)g.post(0,0,3.622,.542,.075+j*.48,.113+j*.48,0x373533)
  for(let j=0;j<6;j++){
    const x=-1.524+.51*j,y=.594+(j%3)*.48
    g.post(x,0,.127,.129,y,y+.092,0x543321)
    column(g,x,0,.037,y+.082,y+.156,0xd5ae67,7,.045)
    column(g,x,0,.043,y+.151,y+.322,0xe5be69,9,.116)
    column(g,x,0,.101,y+.32,y+.326,0x987645,9)
  }
}
