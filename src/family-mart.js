// Convenience store under the diagonal bar of Teaching D. Distances are
// in the frame of the arcade. Longitudinal placement follows the paired
// piers in VR 138, including the offset between the entrance and the logo.
import {signs,pi,arc} from './site.js'
import {edge,milk,metal,frame} from './envelope.js'
import {pickupCounter} from './retail-counter.js'
import {stocked,casework} from './stocked.js'
import {bicycle} from './ling-west.js'
import {room} from './community-rooms.js'
import {glassPair} from './passage-doors.js'
import {poster} from './poster-art.js'
import {beam,column} from './spatial.js'
const ink=0x252628,ash=0xdedcd5,bronze=0x715141

function cafe(s,x,z,n){
  const {k,base}=s
  const b=.043
  column(s,x,z,.209,b,.079,ink)
  column(s,x,z,.052,.062,.796,ink,8)
  base(arc(x,z,.415,.415,0,2*pi,20),.767,.815,ink,0x3a3833)
  // Bent backs curve around the upholstered seat. One chair at each
  // small table is pulled out, leaving a clear line along the columns.
  for(const i of [-1,0,1]){
    const theta=i*1.653+.093*Math.sin(i*23+n*3.24)
    const d=.718+(i===0&&n%2===0?.129:.023)
    const t=room(s,x+Math.sin(theta)*d,z+Math.cos(theta)*d,-theta+.145*Math.cos(n*2+i))
    const hue=i===-1&&n%2===0?0x73322c:i===0&&n%3===1?0x304559:bronze
    t.base(arc(0,0,.23,.216,0,2*pi,10),.451,.496,0x49382e,hue)
    const p=(a,y)=>t.q(Math.cos(a)*.263,Math.sin(a)*.259+.021,y)
    for(let j=0;j<12;j++){
      const a=pi*j/12,c=pi*(j+1)/12,y=.721+.188*Math.sin(a),Y=.721+.188*Math.sin(c)
      beam(k,p(a,y),p(c,Y),.026,.024,hue)
      beam(k,p(a,.619),p(c,.619),.018,.021,bronze)
      if(j)beam(k,p(a,.611),p(a,y),.017,.021,ink)
    }
    for(const j of signs)for(const l of signs){
      const y=l>0?.883:.722
      beam(k,t.q(j*.203,l*.198,b),t.q(j*.167,l*.148,.485),.026,.031,bronze)
      beam(k,t.q(j*.167,l*.148,.476),t.q(j*.184,l===1?.205:.003,y),.02,.024,ink)
    }
  }
}

function menu(s,x,z,n){
  const {k,post,q}=s
  const color=n?0xa2252b:0x578655
  for(const m of signs){
    const u=x+m*.249
    beam(k,q(u,z-.414,.047),q(u,z-.237,.957),.027,.041,ink)
    beam(k,q(u,z,.047),q(u,z-.237,.957),.027,.041,ink)
    post(u,z-.226,.035,.035,.907,1.929,ink)
  }
  function card(X,v,b,h,key){
    const f=(t,y)=>q(x+t,z+v+(b-y)*X,y)
    k.quad(f(-.296,b),f(.296,b),f(.296,h),f(-.296,h),color)
    poster(s,f(-.256,b+.081),f(.256,b+.081),f(.256,h-.069),f(-.256,h-.069),key)
  }
  card(.248,.009,.051,.961,n?2:4)
  const board=edge(s,[x-.272,z-.202],[x+.272,z-.202])
  board.bar(0,.544,1.088,1.914,n?ink:milk,.035,-.044)
  if(n){
    const f=(u,y)=>board.l.q(u,.017,y)
    k.art.illustration('Corner store · café blackboard',192,296,(c,w,h)=>{
      c.fillStyle='#372625';c.fillRect(0,0,w,h)
      c.textAlign='center';c.fillStyle='#f7f5e9';c.font='700 30px Arial';c.fillText('Par Café',96,47)
      c.beginPath();c.moveTo(23,106);c.lineTo(28,56);c.lineTo(68,91);c.lineTo(124,91);c.lineTo(164,54)
      c.lineTo(174,140);c.arc(96,140,78,0,Math.PI);c.fill()
      c.fillRect(37,190,119,106);c.fillStyle='#312628'
      for(const x of [67,128]){
        c.beginPath();c.arc(x,135,9,0,Math.PI*2);c.fill()
        c.fillRect(x<96?8:146,162,37,3)
      }
      c.fillRect(87,152,18,8);c.fillStyle='#b15536';c.fillRect(55,212,82,41)
      c.fillStyle='#fcf3e3';c.font='700 19px Arial';c.fillText('COFFEE',96,240)
    })([f(0,1.088),f(.544,1.088),f(.544,1.914),f(0,1.914)])
  }else{
    board.sign(.023,.524,1.761,1.888,'门店服务','',{fg:'#253752'},.017)
    for(let i=0;i<7;i++)board.panel(.041,i%3?.489:.281,1.226+i*.073,1.235+i*.073,0x858887,.016)
    board.panel(.305,.489,1.498,1.711,0x2d5598,.019)
  }
}

function shopfront(s,panes){
  const {k,post,q,patch}=s
  const left=-25.155,right=-6.532,x=-22.906,z=5.462,w=right-left
  const f=edge(s,[left,z],[right,z])
  const door=room(s,x,z,pi,.031)
  const jamb=.941
  for(const [a,b] of [[left,x-jamb],[x+jamb,right]]){
    const n=Math.max(1,Math.round((b-a)/.986))
    for(let j=0;j<=n;j++)post(a+(b-a)*j/n,z,.049,.103,.035,2.923,ink)
    panes.push([q(a,z,.064),q(b,z,.064),q(b,z,2.923),q(a,z,2.923)])
    for(const h of [.045,2.344,2.861])post((a+b)*.5,z,b-a,.099,h,h+.048,ink)
    for(const [h,c] of [[.926,0x1873ad],[.963,milk],[1.012,0x13944e]])post((a+b)/2,z+.021,b-a,.023,h,h+.038,c)
  }
  post(x,z,1.913,.187,-.02,.051,ink,0x636462)
  post(-22.59,z,3.14,.162,2.384,2.931,ink)
  for(let i=0;i<7;i++)post(-22.59,z+.091,3.109,.035,2.44+.059*i,2.453+.059*i,0x505053)
  for(const u of [-24.125,-23.104,-22.082,-21.061])post(u,z+.099,.033,.063,2.383,2.89,ink)
  f.bar(.003,w-.005,2.914,4.972,0x373637,.179,-.168)
  for(let j=1;j<19;j++)f.panel(j*.978,j*.978+.016,4.138,4.912,ink,.024)
  f.bar(0,w,2.915,4.145,0xd0d6d9,.107,-.089)
  for(const [lo,hi,col] of [[3.756,4.145,0x009342],[3.054,3.751,0xfbfaf7],[2.967,3.045,0x0675c1]]){
    for(let j=-1;j<15;j++)f.panel(Math.max(0,.495+j*1.289),Math.min(w,.486+(j+1)*1.289),lo,hi,col,.033)
  }
  f.sign(7.249,13.296,3.062,3.699,'全 家  FamilyMart','',{fg:'#1767af',font:'900'},.051)
  f.sign(5.313,5.897,1.534,2.192,'Par','Café',{fg:'#f7f6f4',bg:'#62a6c1'},.077)
  for(const [a,b,i] of [[3.29,3.878,2],[3.913,4.57,4],[15.141,16.23,2]]){
    const p=(x,h)=>f.l.q(x,.091,h)
    poster(s,p(a,.152),p(b,.152),p(b,1.034),p(a,1.034),i)
  }
  for(let i=0;i<2;i++)menu(s,-24.852+i*.611,6.546,i)
  patch(-23.477,7.186,3.37,1.21,'ash',.057,0x675f5c)
  patch(-22.954,4.771,1.127,.874,'ash',.054,0x605d57)
  glassPair('FamilyMart',91,{frame:ink,handle:[.466,2.104],radius:4.743})(door,0,1.871,2.34)
  k.threshold(q(x,z,.045),s.angle,1.678)
  return {left,right,x}
}

export function familyMart(s,panes,top){
  const {post,k,q,patch}=s
  const {left,right,x}=shopfront(s,panes)
  const width=right-left,m=(left+right)/2
  patch(m,-1.014,width,12.94,'polished',.036,0xf0f1ea)
  post(m,-1.156,width,12.818,3.123,3.42,milk,milk,0,true)
  post(m,-7.436,width,.19,-.232,3.813,frame)
  stocked(edge(s,[left,-7.303],[right,-7.303]),.073,width-.078,.101,2.666,false)
  for(const u of [left,right]){
    post(u,-.976,.091,12.997,-.041,4.891,ash)
    const p=u===left?edge(s,[u,4.891],[u,-7.252]):edge(s,[u,-7.252],[u,4.891])
    stocked(p,.44,11.611,.123,2.114,false,.083)
  }
  for(let j=0;j<9;j++){
    const z=4.552-j*1.369
    post(m,z,width-.091,.159,3.029,3.155,metal,metal,0,true)
    for(let t=0;t<4;t++){
      const u=left+width*(t+.5)/4
      post(u,z,width*.243,.141,3.003,3.039,0xfffef6,milk,0,true)
      s.diffuser(u,z,3.003,width*.24,.118,width*.25+1.718,3,1.169)
    }
  }
  for(let i=0;i<19;i++)post(left+.348+i*.992,-.979,.024,12.788,3.083,3.129,0xbfc1bb)
  for(let i=0;i<5;i++)casework(s,-22.448+i*3.293,-.864,1.058,5.992,1.732,false)
  casework(s,-19.582,3.712,2.171,.708,1.156,false)
  pickupCounter(s,x,-6.249,false)
  k.passage('FamilyMart',q(x,9.72,.029),q(x,5.152,.033),q(-23.984,3.093,.038),
    q(-23.984,-4.643,.034),q(x,-4.91,.034))
  for(let j=0;j<6;j++)cafe(s,-20.047+j*2.347,6.303,j)
  cornerStair(s,top)
}

// VR 138, left face. The bottom run rises along the shopfront. The
// short return turns away from the vehicle court above two bicycle bays.
function cornerStair(s,top){
  const {k,post,q}=s
  const h=.036,m=2.422,landing=6.192
  const rail=(x,z,X,Z,y,Y,end=true)=>{
    const a=(v,r)=>q(x+(X-x)*v,z+(Z-z)*v,y+(Y-y)*v+r)
    beam(k,a(0,-.014),a(1,-.014),.147,.452,0xe4e2db)
    beam(k,a(0,1.116),a(1,1.116),.055,.058,ink)
    beam(k,a(0,.332),a(1,.332),.032,.039,ink)
    const n=Math.ceil(Math.hypot(X-x,Z-z)/.119)
    for(let i=0;i<n+Number(end);i++){
      const v=i/n
      beam(k,a(v,.183),a(v,1.101),.037,i%8?.019:.044,ink)
    }
  }
  const run=(x,z,y,X,Z,Y,n,w)=>{
    const p=(i,b)=>q(x+(X-x)*i/n,z+(Z-z)*i/n,b)
    const along=X>x,step=Math.hypot(X-x,Z-z)/n,b=(Y-y)/n
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,c=y+(i+1)*b
      post(x+(X-x)*t,z+(Z-z)*t,along?step+.006:w,along?w:step+.006,c-b-.081,c,0xb9b9b1,0xd2d2cb)
      post(x+(X-x)*t-(along?step*.393:0),z+(Z-z)*t+(along?0:step*.393),
        along?.024:w-.058,along?w-.058:.024,c-.004,c+.007,0x6e706c)
    }
    beam(k,p(0,y-.138),p(n,Y-.138),w-.012,.309,0xcdcdc8)
    for(const j of signs){
      const u=along?0:j*w*.5,v=along?j*w*.5:0
      rail(x+u,z+v,X+u,Z+v,y,Y)
    }
    return [p(.04,y+b),p(n-.07,Y)]
  }
  const A=run(-33.54,5.232,h,-28.96,5.232,m,14,1.92)
  post(-27.832,5.232,2.264,1.923,m-.38,m,0xd9d8d2,0xcac8c2,0,true)
  rail(-28.96,landing,-26.704,landing,m,m,false)
  rail(-26.704,landing,-26.704,4.272,m,m,false)
  const B=run(-27.832,4.272,m,-27.832,-1.43,top,17,2.256)
  for(const x of [-29.112,-26.555])s.rail([x,-1.425],[x,6.334],top,1.136,ink,.454)
  s.rail([-29.112,6.334],[-26.555,6.334],top,1.136,ink,.454)
  const path=[q(-34.651,5.232,.026),...A,q(-27.832,5.232,m),...B,q(-27.832,-2.516,top+.027)]
  // The feet of the black rail and the two lowest riser strips also
  // appear in the distance from Three Chairs (135l).
  for(let i=0;i<2;i++){
    const v=-33.54+i*4.58/14
    const riser=edge(s,[v-.017,4.408],[v-.017,6.051])
    const b=h+i*(m-h)/14
    riser.panel(.005,.803,b+.027,b+.154,0xdba63f,.019)
    riser.panel(.806,1.634,b+.027,b+.154,0x681644,.019)
    for(let j=0;j<5;j++)riser.panel(.936+j*.091,.994+j*.091,b+.071,b+.108,milk,.026)
  }
  k.passage('Stair',...A,path[3],...B)
  k.passage('Teaching D · FamilyMart corner stair',...path)
  const bay=room(s,0,0,0,.032)
  bicycle(bay,-29.321,5.06,3)
  bicycle(bay,-27.423,4.362,1)
  // Leave the lane between the column and the shop wall usable
  // from the second passage (156r) as well as the forecourt.
  bicycle(room(s,-28.403,3.704,pi*.46,.035),0,0,5)
  // Park parallel to the short blank return. The lane down the side
  // of the stair stays open from both directions.
  bicycle(room(s,-25.626,-2.657,pi*.523,.034),0,0,6)
  const side=edge(s,[-25.215,-4.932],[-25.215,-.105])
  side.panel(.061,4.712,.151,3.52,'quartz',.028,0xebebdf)
  for(let j=0;j<5;j++)side.panel(.184+j*.977,.212+j*.977,.078,3.582,0x9a948d,.039)
  const board=edge(s,[-25.176,1.112],[-25.176,5.491])
  board.bar(0,board.w,.028,4.928,0xd8d7d2,.092,-.068)
  for(const [a,b,y,Y,i] of [[.082,1.273,1.07,2.077,1],[1.405,2.644,1.085,2.114,4],[2.742,3.584,.187,1.045,3],
    [2.742,3.584,1.08,2.129,5],[3.675,4.329,1.184,2.068,2]]){
    board.bar(a,b,y,Y,0x8e8d82,.047,.039)
    const f=(x,y)=>board.l.q(x,.092,y)
    poster(s,f(a+.022,y+.027),f(b-.022,y+.027),f(b-.022,Y-.024),f(a+.022,Y-.024),i)
  }
  k.flush('Teaching D · quarter-turn stair and bicycle bays')
}
