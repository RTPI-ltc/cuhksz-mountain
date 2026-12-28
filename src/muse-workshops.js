// VR 215 and 216. Both rooms have an open shelf and a white dial.
import {room} from './community-rooms.js'
import {partition,windows,vent,sensor,ceiling as H,snow,ink} from './muse-common.js'
import {pi,signs} from './site.js'
import {analogClock,pot} from './sports-fixtures.js'
import {edge,metal} from './envelope.js'
import {easel} from './dili-workshops.js'
import {deskEasel,inkKit} from './harmonia-study.js'
import {beam,column} from './spatial.js'

const tea=0x8a6234,wood=0xc89759,green=0x99bc3c
function shelves(f,u,z,painting){
  const t=room(f,u,z,pi),{post}=t,w=1.016
  post(0,-.224,w,.03,.017,2.211,0xbbbbb7)
  for(const i of signs)post(.495*i,0,.032,.494,.016,2.218,0xd2d3ce)
  for(let i=0;i<=5;i++){
    const y=.063+.423*i
    post(0,0,w,.482,y,y+.039,0xd9dad5)
    if(i===5)continue
    for(let j=0;j<3;j++){
      const x=(j-1)*.306
      if(i===0||i===4&&j===2){
        post(x,.017,.283,.383,y+.042,y+.308,(j+i)%2?0xb5ad99:0xd8c5a5)
        post(x,.211,.213,.012,y+.163,y+.226,snow)
      }else if(i===2||j===1){
        for(let n=0;n<3;n++)post(x,.036,.27,.291,y+.042+n*.038,y+.081+n*.038,
          [0xeddec4,0xa9b49e,0xe7ebec][(n+j)%3])
      }else{
        for(let n=0;n<4;n++){
          const X=x-.099+.063*n,c=painting?[0x667f97,0xa44833,0x878743,0x504b44][n]:ink
          column(t,X,.115,.032,y+.04,y+.188,c,7)
          column(t,X,.115,.022,y+.188,y+.228,0xe3dfd3,6)
        }
      }
    }
  }
}
function worktop(s,x,z,w,d){
  const {q,k,post}=s
  k.span?.(s,'desk',x,z,w,d)
  post(x,z,w,d,.731,.766,snow,snow,0,true)
  for(const i of signs)for(const j of signs){
    const u=x+i*(w/2-.114),v=z+j*(d/2-.122)
    beam(k,q(u,v,.717),q(u+.044*i,v+.042*j,.047),.067,.061,wood,.043,.048)
    column(s,u+.044*i,v+.042*j,.027,.016,.056,0x46403a,6)
    s.post(u,v,.091,.087,.665,.731,0x777672)
  }
}
// Slotted polypropylene backs on a continuous steel tube, visible up
// close in the two end-on panoramas and the low camera in the album.
export function shellChair(s,x,z,a,hue){
  const {k,q}=room(s,x,z,a)
  const rail=(X,Z,Y,U,V,H,d=.019,tint=0x828284)=>beam(k,q(X,Z,Y),q(U,V,H),d,d,tint)
  for(const j of signs){
    const u=j*.198
    rail(u,-.204,.021,u,.204,.021)
    rail(u,-.205,.021,u*.936,-.148,.446)
    rail(u,.205,.021,u*.829,.154,.443)
    rail(u*.936,-.148,.444,u*.829,.154,.443)
    for(const v of [-.179,.17])rail(u,v-.024,.015,u,v+.024,.015,.027,0x464646)
  }
  const cross=[[-.197,.446,.185],[-.14,.431,.209],[.104,.432,.201],[.179,.49,.178],[.226,.571,.154],
    [.259,.729,.191],[.279,.782,.181],[.287,.805,.158]]
  const p=([v,h,w],u,off=0)=>q(u*w,v+off+.029*(1-u*u),h-off*.484)
  const span=(j,l,r)=>{
    const A=cross[j],B=cross[j+1]
    k.quad(p(A,l),p(A,r),p(B,r),p(B,l),hue)
    k.quad(p(A,l,.013),p(B,l,.013),p(B,r,.013),p(A,r,.013),hue)
    if(l===-1||r===1)for(const u of [l,r])k.quad(p(A,u),p(B,u),p(B,u,.013),p(A,u,.013),hue)
  }
  for(let j=0;j<cross.length-1;j++){
    if(j===4)for(let n=0;n<10;n++)span(j,n===0?-1:-.859+n*.173,n===9?1:-.723+n*.173)
    else if(j===5){span(j,-1,-.627);span(j,.627,1)}
    else span(j,-1,1)
  }
  const b=cross.at(-1)
  k.quad(p(b,-1),p(b,1),p(b,1,.013),p(b,-1,.013),hue)
}
function calligraphy(s,L,R,F,B){
  const {post}=s
  partition(s,L,B,L,F).panel(.012,B-F-.012,.096,H,'studyWall',.074,0xf9fff6)
  partition(s,R,F,R,B).panel(.012,B-F-.012,.096,H,'studyWall',.074,0xfafff7)
  windows(s,'A107 near',L,F,.257,F,[.574],[2.498],{seams:[],head:3.4,top:0})
  partition(s,.257,F,1.718,F)
  windows(s,'A107 far',1.718,F,R,F,[],[2.32],{top:0})
  analogClock(edge(s,[R-.089,F],[R-.089,B]),-.537-F,2.421,.133)
  shelves(s,1.701,B-.329,false)
  for(const z of [-2.044,-1.411]){
    worktop(s,1.018,z,2.476,.625)
    s.patch(1.226,z,2.047,.584,0x262429,.773)
  }
  for(const z of [.353,1.003]){
    worktop(s,1.398,z,1.694,.648)
    s.patch(1.876,z,.717,.632,0x29282a,.772)
  }
  s.k.flush('Muse A107 · worktables')
  // Manuscript sheets, ruled practice pages and the two hanging racks.
  for(const [x,z] of [[.429,-2.052],[1.15,-2.041]]){
    post(x,z,.548,.424,.775,.781,0xf3ecdf)
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const X=x-.223+i*.086,Z=z-.151+j*.096
      post(X,Z,.03,.034,.781,.784,0x534937,ink,i*.93+j)
      post(X-.016,Z,.055,.009,.784,.786,0x605549,ink,-j*.683)
    }
  }
  pot(room(s,0,0,0,.781),1.557,.649,.375)
  s.k.flush('Muse A107 · practice sheets').edition='Muse art classes'
  // In the older photo the two racks share the far table. Keep that
  // version confined to its own still, including the longer piece of felt.
  s.patch(1.449,.674,1.495,1.273,0x272427,.775)
  inkKit(s,.252,-1.487,-1)
  inkKit(s,1.767,-1.476,-1)
  const album=s.k.flush('Muse A107 · earlier brush racks')
  album.removeFromParent()
  inkKit(room(s,1.888,-1.463,-pi/2),0,0,-1)
  inkKit(room(s,1.863,.503,-pi/2),0,0,-1)
  s.k.flush('Muse A107 · brush racks').periodGeometry=album.geometry
  for(const x of [.732,1.351,1.978]){
    shellChair(s,x,1.471,0,snow)
    shellChair(s,x,-.151,pi,snow)
  }
  for(const j of signs)for(let i=0;i<3;i++)
    shellChair(s,.172+i*.724,-1.725+j*.878,j===1?0:pi,!i&&j<0?0xd1bf9a:green)
  column(s,-.131,-3.107,.436,.736,.773,0xf0eee8,16)
  for(const j of [-1,0,1]){
    const t=2*pi*j/3
    beam(s.k,s.q(-.131,-3.107,.748),s.q(-.131+.278*Math.sin(t),-3.107+.278*Math.cos(t),.023),.049,.052,0xaa804d)
  }
  post(-.146,-3.047,.272,.17,.775,.912,0xad8b57)
}
function painting(s,L,R,F,B){
  const {post}=s
  partition(s,L,F,L,B)
  windows(s,'A106 front',L,F,R,F,[1.545,2.117],[.194,1.936,.2],{sill:.166,top:0,album:true})
  const q=edge(s,[R-.069,F],[R-.069,B])
  windows(s,'A106 return',R,F,R,1.256,[.813,1.686,2.484,3.347],
    [2.054,1.941,.179,.126,.19],{top:0,album:true,sill:.166})
  partition(s,R,1.256,R,B)
  q.bar(4.961,5.623,.117,2.51,0xe1e0d5,.046)
  for(let j=0;j<4;j++)q.bar(4.993+.136*j,5.023+.136*j,1.172,1.838,0x4c3938,.113,.04)
  analogClock(edge(s,[L+.09,B],[L+.09,F]),B+.232,2.388,.136)
  shelves(s,.452,B-.302,true)
  for(let j=0;j<3;j++){
    const z=-1.786+j*1.718
    worktop(s,-1.196,z,.876,1.695)
    if(j===0)s.patch(-1.189,z,.84,1.667,0x2a2726,.771)
    for(const i of signs)shellChair(s,-.586,z+i*.387,-pi*.5,j===0||j===1&&i<0?0xe0842b:0x27262a)
  }
  s.k.flush('Muse A106 · worktops and chairs')
  const stands=bare=>{
    for(const z of [-2.148,-1.195])deskEasel(s,-1.307,z,-pi/2,bare)
    return s.k.flush('Muse A106 · table easels')
  }
  for(const z of [-.366,.522,1.438,2.297])deskEasel(s,-1.273,z,-pi/2,true)
  const earlier=stands(true)
  earlier.removeFromParent()
  const visit=stands(false)
  visit.periodGeometry=earlier.geometry
  for(const z of [-.488,.433,1.331,2.28])pot(room(s,0,0,0,.771),-1.379,z,.34)
  column(s,-1.136,-.547,.181,.777,.795,0xe9dfc6,14)
  for(let i=0;i<8;i++){
    const a=i*pi/4
    column(s,-1.136+.12*Math.cos(a),-.547+.12*Math.sin(a),.026,.795,.812,
      [0xb44646,0xc8963e,0xa4b058,0x35958a,0x345488,0x66568b,0xc3a487,ink][i],7)
  }
  s.k.flush('Muse A106 · plants and palette').edition='Muse art classes'
  for(let i=0;i<3;i++){
    const z=-2.404+i*1.153
    easel(s,i?1.012:.564,z,i===0?1.14:pi*.5,i===0?1:2,2+i)
  }
  column(s,R-.274,2.03,.114,.014,.19,0x8ba2a2,8,.163)
}
export function workshops(s,{id,L,R,F,B,m}){
  const paint=id==='A106'
  if(paint)painting(s,L,R,F,B)
  else calligraphy(s,L,R,F,B)
  vent(s,paint?-.488:.7,paint?.052:.024)
  sensor(s,paint?.1:.7,paint?-.536:1.788)
  const z=paint?2.569:1.904,u=paint?.282:-.454
  const at=(x,z)=>s.q(x,z,.018)
  s.k.passage('Muse · '+id+' work aisle',at(m,B+1.013),at(m,B),at(m,z+.472),at(u,z+.152),at(u,-.328))
}
