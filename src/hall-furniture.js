// Seating is drawn into the surrounding building mesh. Shared profiles
// are intentionally simple on the underside. The backs, gaps below seats,
// steel feet and the top surfaces carry most of the silhouette.
import {pi,signs,arc} from './site.js'
import {column} from './spatial.js'
const steel=0x787978,oak=0xd0ad80,cream=0xf9f6e9,iron=0x3b3c3b
export function chair(s,x,z,a,c,wood=false){
  const {k}=s
  k.art.contact(s,x,z,.504,.48,a,.414)
  const p=(u,v,h)=>s.q(...k.point(x,z,u,v,a),h)
  const strip=(x1,y1,z1,x2,y2,z2,w,t,hue)=>{
    const U=p(x1,z1,y1),V=p(x2,z2,y2),X=p(x1+w,z1,y1),Y=p(x2+w,z2,y2)
    k.quad(U,X,Y,V,hue)
    k.quad(X,p(x1+w,z1+t,y1),p(x2+w,z2+t,y2),Y,hue)
    k.quad(V,p(x2,z2+t,y2),p(x1,z1+t,y1),U,hue)
    k.quad(p(x1,z1+t,y1),p(x1+w,z1+t,y1),p(x2+w,z2+t,y2),p(x2,z2+t,y2),hue)
  }
  for(const j of signs){
    const hue=wood?0xa97848:steel
    for(const m of signs)strip(j*.176-.017,0,m*.191,j*.132-.017,.468,m*.123,.035,.037,hue)
    if(!wood)k.quad(p(j*.191,-.189,.01),p(j*.191,.203,.01),p(j*.168,.203,.026),p(j*.168,-.189,.026),steel)
  }
  const seg=[[-.191,.452,.18],[.09,.434,.208],[.186,.474,.193],[.223,.619,.165],[.269,.808,.208],[.275,.854,.185]]
  for(let i=1;i<seg.length;i++){
    const [v,h,u]=seg[i-1],[V,H,U]=seg[i]
    k.quad(p(-u,v,h),p(u,v,h),p(U,V,H),p(-U,V,H),c)
    for(const j of signs)k.quad(p(u*j,v,h),p(U*j,V,H),p(U*j,V-.051,H+.013),p(u*j,v-.051,h+.013),c)
  }
  k.quad(p(-.104,.269,.809),p(.104,.269,.809),p(.091,.266,.778),p(-.091,.266,.778),iron)
}
// Only dining rooms register occupied chairs. The same table geometry
// can also be used unoccupied in offices, club rooms and classrooms.
export function dinerSeat(s,x,z,a,kind='rice',reach=.431,top=.776,seat=.448){
  if(!s.k.seats)return
  const [X,y,Z]=s.q(x,z)
  // A stable choice in world coordinates keeps a seat occupied as the
  // camera changes sides, independently of how other halls are edited.
  const key=Math.floor(Math.abs(Math.sin(X*67.967+Z*18.668+y*4.778)*34356917))
  const look=Math.floor(key/100)%(kind==='rice'?18:10)
  const place={x:X,y,z:Z,angle:a+s.angle,look,kind,reach,top,seat}
  s.k.chairs?.push(place)
  if(key%100<(kind==='tea'?24:kind==='fast'?35:19))s.k.seats.push(place)
}
export function mealTable(s,x,z,c,hue,angle,pairs,kind='rice'){
  return table(s,x,z,c,hue,angle,pairs,kind)
}
export function table(s,x,z,colour,hue=cream,angle=0,pairs=2,kind=null,seatModel=chair,d=.813){
  const w=pairs*.65+.24
  s.k.span?.(s,'dining',x,z,w,1.754,angle)
  s.k.art.contact(s,x,z,w,1.075,angle,.455)
  s.post(x,z,w,d,.717,.776,hue,hue,angle,true)
  const point=(a,b)=>s.k.point(x,z,a,b,angle)
  for(const j of signs){
    const p=point(j*(w*.5-.236),0)
    s.post(...p,.062,.064,.016,.724,iron,iron,angle)
    s.post(...p,.073,d*.85,.006,.045,iron,iron,angle)
    for(let i=0;i<pairs;i++){
      const a=i-(pairs-1)*.5
      const c=Array.isArray(colour)?colour[(i+(j+1)*2)%colour.length]:colour
      const gap=.62+.043*Math.sin(i*4+x+z)
      const p=point(a*.642,gap*j),theta=angle+(j===1?0:pi)+.069*Math.sin(1.37*z+i+j)
      seatModel(s,...p,theta,c)
      if(kind)dinerSeat(s,...p,theta,kind,gap-.206)
    }
  }
  if(Math.abs(Math.floor(x+z))%3===1){
    s.post(x,z,.194,.116,.775,.87,0xceb584,0xffffff,angle)
    s.post(x,z,.098,.018,.87,.909,cream,cream,angle)
  }
}
export function roundDining(s,x,z,c=0xc8382c,a=0,kind=null){
  s.k.span?.(s,'round',x,z,1.755,1.755,a)
  s.k.art.contact(s,x,z,1.584,1.584,a,.477)
  s.base(arc(x,z,.689,.689,0,pi*2,16),.725,.773,oak,cream,true)
  column(s,x,z,.084,0,.736,iron,8)
  s.base(arc(x,z,.344,.344,0,pi*2,8),0,.041,steel)
  for(let i=0;i<4;i++){
    const theta=a+i*pi/2
    const p=[x-.923*Math.sin(theta),z+.923*Math.cos(theta)],angle=theta+.144*Math.sin(x*z+i)
    chair(s,...p,angle,c,true)
    if(kind)dinerSeat(s,...p,angle,kind,.479,.773)
  }
}
export function leafyDivider(s,x,z,w,d,grain='oakDeck'){
  s.post(x,z,w-.141,d-.14,.004,.118,0x38342f)
  s.post(x,z,w,d,.096,.986,0xd3af7f)
  s.patch(x,z,w-.092,d-.091,0x464634,.995)
  for(const i of signs){
    const Z=z+i*(d*.5+.01)
    s.panel([x-w*.5,Z],[x+w*.5,Z],.113,.963,grain,0xeee6cc)
  }
  s.post(x,z,w-.13,d-.12,1.009,1.112,0x426432)
  s.k.indoorBed?.(s,x,z,w,d,1.128)
  s.patch(x,z,w-.063,d-.062,'hedge',1.128)
  for(let i=0;i<w*6;i++){
    const u=x-w*.5+.096+i*.158,v=z+d*.37*Math.sin(x+3.078*i)
    const hue=[0x657f32,0x35572a,0x82a93d,0x266537][i%4]
    s.k.quad(s.q(u,v,1.066),s.q(u+.141,v,1.061),s.q(u+.083,v+.064,1.185),s.q(u-.051,v+.045,1.218+.067*Math.sin(i)),hue)
  }
}
export function suspendedLamp(s,x,z,ceiling=3.212){
  s.post(x,z,.013,.013,ceiling-.325,ceiling,0x656358)
  column(s,x,z,.091,ceiling-.422,ceiling-.319,0xfdfcf0,7,.081)
  column(s,x,z,.034,ceiling-.482,ceiling-.421,0xfff9d3,7,.094)
  column(s,x,z,.085,ceiling-.32,ceiling-.262,0xfff7dc,7,.022)
}
export function stallLine(s,x,z,labels,width=4.173,top=3.256){
  for(const [i,[name,sub,bg]] of labels.entries()){
    const u=x+width*(i-(labels.length-1)/2),l=u-width*.5,r=l+width
    s.post(u,z-.41,width-.011,.865,0,top,0x45413b)
    s.panel([l+.08,z+.028],[r-.078,z+.028],1.045,2.07,'portal',0x987f6d)
    s.post(u,z+.138,width-.063,.512,2.164,top-.1,0xc1ad8a)
    s.sign([l+.089,z+.401],[r-.089,z+.401],2.345,top-.22,name,sub,{bg,fg:'#fff7d8'})
    s.post(u,z+.379,width-.03,.707,0,.934,oak)
    s.post(u,z+.394,width-.028,.819,.932,1.014,cream)
    s.post(u,z+.58,width-.244,.096,2.053,2.11,0xfff4b6)
    for(const j of signs)s.post(u+j*(width*.5-.128),z+.233,.128,.512,.96,2.166,cream)
    for(let j=0;j<5;j++){
      const a=u-.288*width+.517*j
      s.post(a,z+.368,.471,.413,1.015,1.098,steel)
      s.post(a,z+.366,.412,.357,1.098,1.141,[0xa96535,0x6d9248,0xc98128,0xd6b164,0xa33820][(i+j)%5])
    }
    s.post(u+1.483,z+.546,.318,.074,1.023,1.312,iron)
    s.panel([u+1.377,z+.586],[u+1.586,z+.586],1.098,1.261,0x8dd7d4)
  }
}
