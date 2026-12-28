// The Duan and Minerva common kitchens use the same family of fittings.
// Compare VR 284 and Minerva /page/245. Coordinates start at the finished
// floor. A cabinet run is drawn left to right when facing it.
import {signs,pi} from './site.js'
import {room,white,ink} from './community-rooms.js'
import {edge,frame,milk,metal} from './envelope.js'
import {column,beam,downlight} from './spatial.js'
import {chair} from './hall-furniture.js'
import {graphite,liner,roundTable} from './north-rooms.js'

export const mint=0xc6dfaa
const maple=0xcd965e,lemon=0xf2b82f,steel=0x888887,green=0x276055,cream=0xfdfbef
function oven(s,x,z,y,c=white,w=.561){
  const {post}=s
  post(x,z,w,.401,y,y+.327,c)
  post(x-.049,z+.205,w-.148,.029,y+.049,y+.286,ink)
  post(x-.046,z+.223,w-.206,.014,y+.077,y+.256,0x25262d)
  for(const t of signs)post(x+w/2-.071,z+.212,.044,.028,y+.152+t*.071,y+.203+t*.071,metal)
  post(x+w/2-.146,z+.241,.019,.033,y+.057,y+.293,steel)
}
function water(s,x){
  const {post}=s
  post(x,.318,.597,.514,.913,1.649,white)
  post(x,.576,.454,.044,1.055,1.301,frame)
  post(x,.599,.459,.162,.972,1.04,steel)
  for(const t of signs){
    post(x+.113*t,.628,.061,.067,1.194,1.273,metal)
    post(x+.113*t,.637,.083,.031,1.293,1.322,t<0?0x2468a5:0xb94635)
  }
  post(x,.588,.254,.031,1.399,1.513,graphite)
  for(let i=0;i<4;i++)post(x-.092+.058*i,.608,.041,.01,1.432,1.469,i%2?0x71ced7:0xc6da8e)
}
export function appliances(s,x,z,yaw=0,count=3){
  const f=room(s,x,z,yaw),{post}=f
  for(let i=0;i<count;i++){
    const u=i*1.317
    post(u,0,1.312,.639,.788,.846,0xe7b356)
    for(const a of signs)for(const b of signs)post(u+.538*a,.247*b,.032,.032,0,.793,ink)
  }
  oven(f,-.223,0,.85,graphite,.728)
  oven(f,-.223,0,1.178,ink,.702)
  for(let i=0;i<Math.min(count*2-1,4);i++){
    const u=.461+i*.579
    column(f,u,0,.156,.847,.909,ink)
    column(f,u,0,.196,.897,1.136,i%2?steel:cream,10,.176)
    column(f,u,0,.178,1.134,1.158,ink)
    column(f,u,0,.061,1.15,1.216,frame)
    post(u,.178,.163,.049,.944,1.047,graphite)
    post(u,.206,.079,.012,.973,.999,0xc8deb3)
  }
}
export function cookLine(s,a,b,H=2.82,extra=true,hood=.728){
  const e=edge(s,a,b),f=e.l,{w}=e,{post}=f
  post(w/2,.293,w,.578,.019,.857,0x8f5f36)
  e.panel(0,w,.854,2.364,'porcelain',.014,0xfffbea)
  const n=Math.round(w/.466)
  for(let j=0;j<n;j++){
    const x=.005+w*j/n,X=w*(j+1)/n-.005
    e.bar(x,X,.083,.841,maple,.054,.55)
    e.panel(x,X,.083,.841,'acousticOak',.612,0xe0c0a7)
    e.bar(x,X,1.837,H-.024,maple,.411,.018,white,true)
    e.panel(x,X,1.838,H-.026,'acousticOak',.435,0xe1c6ad)
    e.bar(x,X,.805,.825,0xc89c71,.033,.604)
  }
  post(w/2,.351,w+.06,.699,.841,.91,cream)
  const p=w*.637
  post(p,.372,.898,.451,.911,.93,metal)
  for(const t of signs){
    post(p+t*.211,.37,.375,.392,.929,.936,0x68696a)
    post(p+t*.205,.373,.348,.361,.936,.94,0x8a8a8e)
  }
  column(f,p,.118,.022,.91,1.218,metal)
  post(p,.201,.044,.207,1.181,1.219,metal)
  column(f,p,.291,.022,1.117,1.209,metal)
  for(const i of [-1,1]){
    const u=p-.577+i*.049
    column(f,u,.264,.046,.908,1.057,i>0?0xc09d4a:0x4a8276)
    column(f,u,.264,.017,1.053,1.101,metal)
  }
  // Black glass induction plate, two cooking zones and tilted hood.
  const x=w-hood
  post(x,.369,.931,.526,.913,.934,0x212426)
  for(const t of signs){
    column(f,x+t*.211,.373,.176,.934,.94,metal)
    column(f,x+t*.211,.373,.168,.941,.946,graphite)
  }
  post(x,.139,1.096,.249,1.476,1.886,ink)
  beam(s.k,f.q(x,.228,1.474),f.q(x,.523,1.872),1.078,.064,graphite)
  post(x,.526,1.102,.042,1.827,1.879,ink)
  for(let i=0;i<3;i++)post(x-.046+i*.05,.554,.027,.011,1.845,1.857,metal)
  water(f,w*.419)
  oven(f,w*.24,.331,.912,cream)
  if(extra)oven(f,.413,.327,.912,white)
  e.sign(.237,.918,1.347,1.625,'使用后请清洁','',{fg:'#395451',bg:'#faf4df'},.038)
}
export function refrigerator(s,x,z,a=0){
  const f=room(s,x,z,a),{post}=f
  const hull=0x474d4f
  post(0,0,.912,.664,.028,1.887,hull)
  for(const t of signs){
    post(t*.226,.369,.444,.086,.053,1.888,0x515654)
    post(t*.028,.421,.031,.029,.234,1.744,graphite)
    for(const i of signs)post(t*.331,i*.232,.071,.068,0,.079,ink)
  }
  post(-.241,.421,.137,.018,1.257,1.695,0x292c30)
  post(-.242,.431,.092,.015,1.601,1.636,0x92b3c9)
  post(.267,.427,.243,.014,1.457,1.763,milk)
  for(let j=0;j<5;j++)post(.269,.438,.173,.011,1.486+j*.052,1.494+j*.052,j===4?ink:metal)
  post(.136,.431,.152,.018,1.393,1.426,0xd3b854)
}
export function cafeSet(s,x,z,a=0){
  const f=room(s,x,z,a)
  roundTable(f,0,0,.693,.749,cream)
  for(let j=0;j<4;j++){
    const t=j*pi/2+.276
    chair(f,.894*Math.cos(t),.894*Math.sin(t),t-pi/2,j%2?lemon:white)
  }
}
export function breakfastBar(s,x,z,a=0){
  const f=room(s,x,z,a),{post}=f
  post(0,.055,3.012,.864,1.035,1.126,maple)
  f.patch(0,.056,3.015,.853,'blondeOak',1.132)
  post(0,-.138,2.981,.091,.013,1.047,maple)
  for(const t of signs)post(1.452*t,.051,.086,.823,.007,1.044,maple)
  for(let j=0;j<4;j++){
    const u=-1.02+.687*j,v=.641,c=j%2?0xa1a9a9:lemon
    column(f,u,v,.235,.671,.714,c)
    post(u,v+.218,.448,.059,.691,.937,c)
    for(const i of signs)for(const m of signs)
      beam(f.k,f.q(u+i*.139,v+.126*m,.686),f.q(u+i*.212,v+.199*m,.014),.041,.042,0xb78247)
    post(u,v-.166,.381,.039,.282,.314,steel)
  }
}
export function recycling(s,x,z,n=2){
  for(let i=0;i<n;i++){
    const u=x+i*.511
    s.post(u,z,.446,.422,.018,.627,i?green:0x407581)
    s.post(u,z,.482,.461,.62,.675,i?0x829996:0x38606d)
    s.post(u,z,.314,.204,.673,.681,ink)
    s.post(u,z-.216,.21,.014,.289,.421,milk)
  }
}
export function splitAC(s,x,z,H){
  const {post}=s,h=H-.178
  post(x,z,1.315,.232,h-.162,h+.148,white,white,0,true)
  post(x,z+.105,1.231,.054,h-.161,h-.042,0xd7dbd9)
  post(x,z+.127,1.228,.034,h-.138,h-.066,frame)
  post(x,z+.151,1.242,.039,h-.119,h-.095,milk)
  post(x+.528,z+.123,.058,.015,h-.024,h-.007,0x76aa68)
}
export function stripCeiling(s,x,X,z,Z,H,n=3){
  liner(s,x,X,z,Z,H)
  const {post}=s,w=X-x,d=Z-z
  for(let i=1;i<w/.636;i++)post(x+i*.629,(z+Z)/2,.012,d,H-.008,H+.006,0xc4c2b9)
  for(let j=1;j<d/1.296;j++)post((x+X)/2,z+j*1.271,w,.011,H-.007,H+.01,0xc4c2b9)
  for(let j=0;j<n;j++){
    const u=x+w*(j+.5)/n
    post(u,(z+Z)/2,.148,d-.079,H-.033,H,0x54534f,ink,0,true)
    for(let i=0;i<4;i++)downlight(s,u,z+d*(i+.5)/4,H-.032,.06,3.379,H-.107,.678)
  }
}
