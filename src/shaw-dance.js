// The only solid mirrored walls are the front and left of VR 92.
// Opposite each mirror the glazing has a high transom and a red stripe.
import {pi,signs} from './site.js'
import {frame,metal,edge} from './envelope.js'
import {room,ink,white} from './community-rooms.js'
import {mirror} from './training.js'
import {aircon} from './food-hall.js'
import {glassPair} from './passage-doors.js'
import {glassWall} from './north-rooms.js'
import {beam,column} from './spatial.js'

const L=1.015,R=7.636,F=-25.157,B=-16.272,H=3.81
const bronze=0x8e6033,milk=0xece7d2
function bar(s,x,z,length,a,y=.952){
  const f=room(s,x,z,a),{q,k}=f
  for(const j of signs){
    const u=j*(length*.5-.312)
    column(f,u,0,.033,.019,y,white,7)
    column(f,u,0,.066,.058,.15,white,7,.046)
    column(f,u,0,.109,.02,.068,metal,9)
    f.post(u,0,.215,.061,y-.054,y+.012,0xcfc7b6)
  }
  beam(k,q(-length/2,0,y),q(length/2,0,y),.073,.069,0xd5a05b)
}
function frost(e,x,X,id){
  const {l}=e,{k,q}=l,cols=Math.max(1,Math.round((X-x)/(id==='garden'?.773:.846)))
  for(let i=0;i<cols;i++){
    const a=x+(X-x)*i/cols,b=x+(X-x)*(i+1)/cols
    const tint=id==='garden'?[0xc6cd91,0xd3d895,0xe2e5b3,0xe2e2bc]:[0x99916b,0xa59b78,0xb8b187]
    const top=id==='garden'?2.498:2.612
    for(const [y,Y] of [[.072,top-.008],[top+.069,3.745]]){
      const d=y>.2?.15:.22
      e.panel(a+.017,b-.017,y,Y,y>.2?0xdeddd2:tint[i%tint.length],.006)
      e.bar(a,a+.051,y,Y,frame,.112,-.056)
      e.bar(b-.045,b,y,Y,frame,.112,-.056)
      // Soft light at the top of the translucent panes.
      if(y>.2){
        e.bar(a+.041,b-.041,Y-.071,Y-.008,0xfff3b8,.033,.039)
        l.diffuser((a+b)/2,d,Y-.087,b-a-.084,.087,1.228,2.474,.722)
      }
    }
    for(const y of [.037,top,3.742])e.bar(a,b,y,y+.062,frame,.139,-.071)
    for(const j of signs)e.bar(a+.012,b-.012,1.322,1.401,0x9a2b25,.054,j*.088)
    if(i%2===0)for(let j=0;j<5;j++){
      const u=a+.19+j*.067
      l.post(u,.158,.026,.023,1.355,1.376,0xefd8b4)
    }
    k.quad(q(a,.074,3.808),q(b,.074,3.808),q(b,-.074,3.808),q(a,-.074,3.808),milk)
  }
}
function sideDoor(s,p){
  const m=-23.745,a=m-.739,b=m+.739
  const e=edge(s,[R,F],[R,B])
  frost(e,0,a-F,'hall')
  frost(e,b-F,B-F,'hall')
  const f=glassWall(s,p,[R,a],[R,b],H,[[.739,1.478,'',glassPair('Shaw A102',87,
    {frame:ink,warning:{label:'小心玻璃',bg:'#a03932'},handle:[.774,1.228]})]],{height:2.611,frame:ink})
  for(const x of [.006,1.474])f.bar(x-.043,x+.042,.011,H,ink,.171,-.087)
  f.bar(0,f.w,2.649,H,0xc6c2af,.037,-.048)
  f.bar(.172,1.332,2.846,3.148,ink,.085,-.137)
  s.sign([R+.146,b-.183],[R+.146,a+.183],2.857,3.13,'A102  舞蹈室','',{bg:'#2e3339',fg:'#f1e1b9'})
  f.sign(1.639,1.898,1.642,1.957,'提示','',{bg:'#fafaf0',fg:'#995940'},.101)
  const rear=edge(s,[R,B],[L,B])
  const reveal=.313
  for(const a of [0,rear.w-reveal]){
    rear.bar(a,a+reveal,.026,H,milk,.183,-.09)
    rear.bar(a,a+reveal,.036,.125,frame,.207,-.089)
  }
  frost(rear,reveal,rear.w-reveal,'garden')
  s.k.threshold(s.q(R,m,.023),s.angle+pi/2,1.314)
  const {q,k}=s
  k.passage('Shaw A · dance studio',q(8.703,-21.41,.021),q(8.703,m,.022),q(R,m,.027),
    q(6.554,m,.029),q(5.431,-22.094,.029),q(4.235,-21.25,.029))
}
function lookingGlass(e,front=false){
  e.bar(0,e.w,.009,H,milk,.154,-.131)
  e.bar(0,e.w,.011,.314,0xab6a36,.259,-.021)
  e.panel(0,e.w,.047,.301,'oakDeck',.243,0xefcdab)
  mirror(e,.003,e.w-.005,2.198)
  e.bar(.005,e.w,.058,front?.343:.117,0xbe8a4e,.096,.147)
  e.bar(0,e.w,2.184,3.581,0xf3dfa9,.143,.026)
  e.bar(0,e.w,3.089,3.54,0xffefb3,.123,.042,0xfffae4,true)
  e.bar(0,e.w,2.15,2.224,bronze,.046,.163)
  for(let u=1.68;u<e.w-.36;u+=1.654)e.bar(u,u+.021,.113,2.247,0xb6af97,.049,.171)
  for(let u=.52;u<e.w;u+=1.241)e.l.diffuser(u,.184,3.326,.926,.171,2.722,2.822,1.152)
}
export function dance(s,p){
  const {post}=s
  const x=(R+L)/2,z=(F+B)/2
  s.patch(x,z,R-L,B-F,'shawMaple',.024,0xfff6cf)
  const f=edge(s,[L,F],[R,F]),l=edge(s,[L,B],[L,F])
  lookingGlass(f,true)
  lookingGlass(l)
  // Mirrored corner and a small nib beside the left-hand bar.
  const nib=edge(s,[L+.356,-18.53],[L+.356,-19.215])
  lookingGlass(nib)
  mirror(edge(s,[L+.036,-19.215],[L+.36,-19.215]),0,.315,2.236)
  sideDoor(s,p)
  post(4.27,F+.197,.851,.118,2.171,2.722,ink)
  post(4.27,F+.264,.791,.019,2.198,2.693,0x141418)
  for(const j of signs)post(4.27+1.147*j,F+.193,.084,.12,2.219,2.702,0x24242b)
  for(const v of [-23.166,-19.831]){
    post(L+.181,v,.167,1.107,2.271,3.424,frame)
    for(const j of signs)post(L+.286,v+j*.337,.082,.156,2.303,3.399,0xfff5c7)
  }
  bar(s,4.048,-24.428,4.943,0,1.286)
  bar(s,3.803,B-.421,5.014,0,1.106)
  bar(s,L+.551,-21.071,2.962,pi/2,1.025)
  for(const v of [-23.739,-18.387])bar(s,L+.562,v,2.287,pi/2,.973)
  bar(s,6.99,-21.741,2.365,pi/2,.911)
  bar(s,6.991,-19.119,2.436,pi/2,1.135)
  post(6.973,-24.678,.458,.399,.039,.744,ink)
  column(s,7.393,-24.763,.098,.042,.598,0xbc261f,9)
  post(7.38,-24.661,.123,.051,.592,.711,ink)
  post(x,z,R-L,B-F,H,H+.109,milk,milk,0,true)
  post(x,z,R-L-1.091,B-F-1.126,3.496,H,0xf8e0aa,0xf7dc96,0,true)
  for(const x of [L+.431,R-.442])post(x,z,.208,B-F,3.663,3.777,0xfffbda,white,0,true)
  for(const v of [-23.368,-19.377])aircon(s,4.262,v,3.487)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const u=1.72+1.718*i,v=-24.113+2.169*j
    post(u,v,.134,.13,3.465,3.511,0xffffe8,white,0,true)
    s.diffuser(u,v,3.444,.131,.138,3.117,2.852,.977)
  }
  for(let i=0;i<3;i++)post(5.653,-23.625+i*2.737,.265,.248,3.466,3.504,0x685f4a)
}
