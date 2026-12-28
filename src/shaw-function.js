// West-wing auditorium. The third-floor plan puts the large event room on
// pilotis on the forest side of the rear court. VR 100 shows the courtyard
// through the west light, trees through the east lights and a stage to north.
import {edge,metal,frame,milk,parapet} from './envelope.js'
import {signs,pi,rectCorners} from './site.js'
import {beam,column} from './spatial.js'
import {chair} from './hall-furniture.js'
import {partition,room,ceiling,picture,white,black,ink,red} from './community-rooms.js'
import {lights,wall} from './sports-fixtures.js'
import {entranceGlass} from './teaching-halls.js'

const X=164.646,Z=-178.884,Y=8.494
const L=-8.016,R=9.011,B=-11.582,T=17.175,H=3.766
const putty=0xdcdacf,iron=0x39383c,chrome=0xb6babd
const gold=0xefc454,wood=0xb68255,rose=0x992a34,leaf=0x73885c
function shells(s,p){
  const {post}=s
  post((L+R)/2,(B+T)/2,R-L+.366,T-B+.325,-.367,-.019,0xbabcc4,0xb6b5af,0,true)
  post((L+R)/2,(B+T)/2,R-L+.441,T-B+.418,H+.044,H+.381,0x40444a,putty,0,true)
  s.patch((L+R)/2,(B+T)/2,R-L+.21,T-B+.14,'roof',H+.4)
  parapet(s,rectCorners((L+R)/2,(B+T)/2,R-L+.37,T-B+.267),H+.382,metal)
  for(const u of [L+.151,.816,R-.157]){
    for(const z of [B+.285,-2.943,6.842,T-.267]){
      if(u===L+.151&&z===T-.267)continue
      post(u,z,.667,.644,-9.537,-.169,0xceccc5)
      post(u,z,.734,.695,-8.786,-7.704,0x8e8987)
      post(u,z,.766,.782,-.841,-.263,0xbebbb8,0xc5c5bd,0,true)
    }
  }
  for(const u of [L+.151,.816,R-.157])post(u,(B+T)/2,.537,T-B,-.842,-.268,putty,white,0,true)
  const panel=(x,a,b,c=white)=>wall(s,[x,a],[x,b],.217,-.132,H+.092,c)
  wall(s,[L,B],[R,B],.296,-.107,H+.147,white)
  panel(L,B,-2.433)
  panel(L,6.366,T)
  // Full glazing overlooks the court. The column terminates the last
  // mullion, leaving room for the curtain track along the ceiling.
  lights(s,p,[L,-2.433],[L,6.366],12,.044,H-.012,.059,iron,false)
  post(L,1.96,.104,8.844,3.127,3.196,iron)
  for(const v of [-2.894,6.766])post(L+.226,v,.877,.793,-.074,H+.071,white)
  for(const v of [-3.289,6.789])post(L+.67,v,.021,.673,.076,1.132,putty)
  // Back wall. An opaque closed double leaf and paired, high-sill
  // windows onto the hillside, including the small end lights.
  let at=B
  for(const [z,d,door] of [[-5.144,2.093,true],[-1.158,1.683],[1.616,1.642],[7.461,1.517],[11.041,1.644],[14.11,1.643]]){
    const a=z-d/2,b=z+d/2,y=door?.027:1.207,t=door?3.537:3.017
    panel(R,at,a)
    if(!door)post(R,z,.221,d,-.171,y,white)
    post(R,z,.221,d,t,H+.161,white,white,0,true)
    lights(s,p,[R,a],[R,b],2,y,t,.093,frame,false)
    post(R,z,.107,d,t-(door?.841:.394),t-(door?.764:.339),ink)
    if(door){
      for(const m of signs){
        post(R-.063,z+m*.105,.092,.044,.972,1.83,chrome)
        post(R-.026,z+m*.497,.083,.947,1.127,1.298,frame)
      }
    }
    at=b
  }
  panel(R,at,T)
  for(const v of [-3.13,6.102])post(R-.212,v,.561,.679,.008,H+.06,white)
  // The original two sets of glass leaves fold inwards on entering.
  partition(s,p,[L,T],[2.121,T],H,[[5.231,2.198,'F301   多功能房']],false,2.723)
  wall(s,[2.121,T],[R,T],.236,-.123,H+.091,milk)
  for(const t of [2.115,-5.752])post(t,T-.039,.376,.301,.017,H,ink)
  for(const u of [2.082,-5.712]){
    post(u,T-.071,.457,.286,1.195,2.91,0x772e35)
    post(u,T-.094,.337,.291,1.289,2.853,0x9c4145)
  }
  for(const z of [-6.572,3.326,10.513,13.973]){
    const u=z<3.1?L+.258:R-.258
    post(u,z,.382,.523,2.741,3.343,black)
    post(u,z,.039,.304,3.329,H,metal)
  }
  // Dark toe kicks separated by a continuous ashlar dado.
  for(const [x,a,b] of [[R-.136,-4.078,T],[L+.136,B,-3.218],[L+.136,7.189,T]]){
    post(x,(a+b)/2,.091,b-a,.019,1.174,putty)
    post(x,(a+b)/2,.123,b-a,.024,.11,0x777675)
  }
  for(const [x,z] of [[-6.921,13.81],[8.133,16.195]])post(x,z,.422,.517,.025,.706,0x515b5a)
  for(const [a,b] of [[L,-3.897],[-1.671,1.963]])post((a+b)/2,T-.061,b-a,.026,.913,.971,rose)
}

function textile(c,w,h){
  c.fillStyle='#5f202c';c.fillRect(0,0,w,h)
  const colors=['#754762','#99434c','#643a63','#6a4162','#944c52','#744359']
  // Original geometric panels and a ribbon inspired by the event backdrop.
  for(let i=0;i<6;i++){
    const x=12+i*125,b=114
    c.fillStyle=colors[i];c.fillRect(x,1,b,h-6)
    for(let j=0;j<12;j++)for(let m=0;m<3;m++){
      const u=x+20+37*m,v=12+25*j
      c.save();c.translate(u,v);c.rotate(pi/4)
      c.fillStyle=['#e39162','#e2c388','#7898ac','#af719f'][(i+j*3+m)%4]
      c.fillRect(-6,-6,12,12);c.fillStyle='#7c3653';c.fillRect(-4,-4,8,8)
      c.restore()
    }
    c.strokeStyle='#e0bba0';c.lineWidth=2;c.strokeRect(x+3,2,b-6,h-14)
  }
  c.fillStyle='#87383b';c.fillRect(0,h*.328,w,h*.206)
  c.fillStyle='#f6e7ce';c.font='500 italic 30px serif';c.textAlign='center';c.fillText('Selamat Tahun Baru     •     Happy New Year',w/2,h*.463)
}
function stage(s){
  const {post}=s,S=-7.329,h=.716
  post(-.076,(S+B)/2,11.958,S-B,-.019,h,0x88202a,0xc13832)
  for(let j=0;j<92;j++){
    const x=-6.024+j*.13
    post(x,S+.016,.073,.069,.027,h-.029,j%3?0x9b2629:0xb12629)
  }
  for(const m of signs){
    const x=m*6.45-.085
    for(let j=0;j<4;j++){
      const z=S-.433-.331*j,t=.191+j*.168
      post(x,z,1.035,.338,.019,t,0x7f2122,0xa63832)
      post(x,z+.151,1.026,.034,t,t+.016,0xecb04c)
    }
    post(m*3.911,S-.74,.632,.411,h,h+.329,black)
    post(m*3.917,S-.543,.596,.038,h+.058,h+.286,0x434546)
    post(m*6.985,S-2.91,.459,.597,.027,1.044,iron)
  }
  const face=edge(s,[L,-9.627],[R,-9.627])
  face.bar(3.485,12.031,h,3.842,0x611f31,.341,-.23)
  for(let j=0;j<62;j++)face.bar(3.443+j*.14,3.524+j*.14,h,3.764,rose,.073,.108)
  picture(face,7.763,2.384,6.344,2.386,'Shaw F · new year batik',textile,.218)
  for(const m of signs)for(const [z,X,r] of [[-7.151,4.179,.131],[-9.084,3.175,.096]]){
    for(let j=0;j<15;j++){
      const t=j/14,y=(z>-8?.173:h)+t*(z>-8?2.162:2.223)
      const x=m*(X-.517*t*t)-.087
      for(let k=0;k<3;k++){
        const a=(k+j*.481)*2*pi/3
        balloon(s,x+r*Math.sin(a),z+r*Math.cos(a),y,r*(1+.09*Math.sin(7*j-3*k)),[gold,0xeca82c,rose,0xffd56b][(k+j)%4])
      }
    }
  }
  for(const z of [-8.575,-5.694,-2.934]){
    post(.093,z,14.917,.073,3.545,3.652,black)
    for(let j=0;j<14;j++){
      const x=-6.677+j*1.021
      post(x,z,.111,.044,3.413,3.572,black)
      post(x,z,.248,.357,3.168,3.487,iron)
      post(x,z+.195,.167,.058,3.246,3.391,0x1e2023)
    }
  }
}

function balloon(s,x,z,y,r,c){
  const {q,k}=s
  const ring=(i,t)=>q(x+Math.cos(i*pi/3)*r*.923,z+Math.sin(i*pi/3)*r*.923,y+t*r)
  for(let i=0;i<6;i++){
    k.triangle(q(x,z,y+r),ring(i,.345),ring(i+1,.345),c)
    k.quad(ring(i,.345),ring(i,-.345),ring(i+1,-.345),ring(i+1,.345),c)
    k.triangle(ring(i,-.345),q(x,z,y-r),ring(i+1,-.345),c)
  }
}
function lid(s){
  const {post,k,q}=s,C=(L+R)*.5,mid=(B+T)*.5
  const n=162,step=(T-B)/n
  for(let j=0;j<n;j++){
    const z=B+step*(j+.5)
    post(C,z,R-L,.067,H-.021,H+.091,j%7?0xbbc1c2:0xa8abac,white,0,true)
    if(j%12===1){
      for(let i=0;i<5;i++){
        const x=L+1.663+i*3.371
        post(x,z,1.671,.112,H-.089,H-.013,0xf0f5ee,white,0,true)
        s.diffuser(x,z,H-.095,1.623,.113,4.018,3.322,.552)
      }
    }
  }
  for(const x of [-5.664,-1.721,5.823])for(let j=0;j<5;j++){
    const z=B+4.662+5.191*j
    post(x,z,1.026,.933,H-.152,H-.031,white,milk,0,true)
    post(x,z,.723,.721,H-.176,H-.151,0x606267,frame,0,true)
    for(const a of signs){
      post(x+a*.399,z,.062,.928,H-.185,H-.154,0x9c9d98,milk,0,true)
      post(x,z+a*.4,.881,.067,H-.185,H-.16,0xb1b6b3,milk,0,true)
    }
    for(let i=-4;i<=4;i++)post(x+i*.076,z,.039,.692,H-.192,H-.169,0xb0b0ad,milk,0,true)
  }
  post(2.712,3.311,5.989,4.684,H-.081,H,white,white,0,true)
  post(2.714,3.313,5.815,4.46,H-.094,H-.081,0xe2edf0,white,0,true)
  for(const [x,z,c] of [[-.961,-.92,white],[1.191,-1.421,gold],[-1.291,.452,0xb83081]]){
    post(x,z,.011,.014,3.251,H,chrome)
    if(c===white)for(const j of signs)balloon(s,x+j*.081,z,3.271,.164,white)
    else balloon(s,x,z,3.271,.107,c)
  }
  post(C-3.71,mid+1.822,3.386,3.994,H-.098,H-.03,white,milk,0,true)
  post(C-3.71,mid+1.822,3.124,3.753,H-.116,H-.093,0xe6eff5,white,0,true)
  // Short red rectangular flags hang from the rails. Small lanterns and
  // clouds use a separate line, clear of the stage lighting.
  for(const z of [-2.412,.864,5.283,9.571,13.899]){
    post(C,z,R-L,.035,3.434,3.478,frame)
    for(let i=0;i<53;i++){
      const x=L+.193+i*.32,y=3.453-.114*Math.sin((i%13)*pi/13)
      post(x,z,.212,.019,y-.267,y,0xbe3b2d)
      post(x-.064,z,.021,.035,y-.091,y-.048,0xffda69)
    }
  }
  for(let i=0;i<25;i++){
    const x=L+.731+(i*3.941)%15.274,z=B+5.022+(i*9.341)%21.172,h=3.128+.273*Math.cos(i*12.351)
    post(x,z,.009,.011,h,H,metal)
    if(i%3===1){
      for(let j=-1;j<=1;j++)balloon(s,x+j*.104,z,h-.038*Math.abs(j),.158-.046*Math.abs(j),0xf3f4ed)
    }else{
      const col=[0x31a1a9,rose,0xf3c041,leaf,0xd7779c][i%5]
      balloon(s,x,z,h,.148,col)
      column(s,x,z,.045,h-.217,h-.131,0xe5a829,7)
      post(x,z,.034,.035,h-.312,h-.189,rose)
      for(const m of signs)beam(k,q(x,z+.012,h+.131),q(x+.148*m,z,h),.011,.013,gold)
    }
  }
}
function stack(s,x,z,a,n){
  const f=room(s,x,z,a),{post}=f,seat=0x7f877a
  chair(f,0,0,0,seat)
  for(let j=1;j<n;j++){
    const h=.076*j,u=j*.021
    post(0,u,.421,.423,h+.431,h+.46,seat,0x979b89)
    post(0,.223+u,.422,.062,h+.497,h+.846,seat,0x92988b)
    for(const m of signs)beam(f.k,f.q(.19*m,u-.157,h+.438),f.q(.184*m,u-.226,h+.033),.025,.026,chrome)
  }
}
function eventTable(s,x,z,a,color=0x898d88){
  const f=room(s,x,z,a)
  f.post(0,0,1.775,.641,.693,.763,0x9d988d,color)
  for(const m of signs){
    f.post(.657*m,0,.065,.071,.046,.738,iron)
    f.post(.657*m,0,.081,.514,.032,.077,iron)
    for(const j of signs)f.post(.653*m,.258*j,.069,.08,.017,.078,black)
  }
  f.post(0,.019,1.428,.039,.242,.292,0x848889)
}
function furniture(s){
  const {post}=s
  for(let j=0;j<9;j++)stack(s,L+1.071,-2.017+j*.556,-pi/2,5+j%4)
  for(let j=0;j<5;j++)stack(s,R-1.047,3.417+j*.551,pi/2,3+j%3)
  for(let i=0;i<3;i++){
    eventTable(s,L+.798,3.671+1.832*i,pi/2)
    eventTable(s,L+1.559,3.763+1.832*i,pi/2)
    eventTable(s,L+.709,-4.625-1.814*i,pi/2,wood)
  }
  for(const [x,z] of [[L+1.381,4.352],[L+1.063,4.212]]){
    post(x,z,.176,.318,.763,.842,black)
    balloon(s,x,z,.941,.154,rose)
  }
  for(const n of [-1,1,3,5,7,9])eventTable(s,R-.707,10.927+n*.581,pi/2,n>0?0x93938a:wood)
  eventTable(s,R-1.589,-.812,pi/2,black)
  eventTable(s,R-1.589,1.407,pi/2,black)
  for(const z of [10.621,12.494,14.378])eventTable(s,L+.617,z,pi/2)
  // Small black PA cabinet on casters, between the rear leaf and window.
  post(R-.766,-2.758,.617,.583,.106,1.753,black)
  for(let j=0;j<7;j++){
    post(R-1.084,-2.758,.026,.529,.177+j*.21,.349+j*.21,j===3?iron:frame)
    post(R-1.103,-2.721,.026,.186,.247+j*.21,.271+j*.21,j%2?0x82aebe:metal)
  }
  const rear=edge(s,[R-.087,B],[R-.087,T])
  for(const [i,z] of [-3.63,.164,3.471,8.988].entries()){
    const u=z-B
    rear.bar(u-.336,u+.336,1.828,2.677,ink,.045,.096)
    rear.panel(u-.306,u+.307,1.869,2.637,milk,.149)
    rear.panel(u-.267,u+.269,1.926,2.56,[0x744f66,0x805846,0x456978,0x647597][i],.154)
    for(let j=0;j<3;j++)rear.panel(u-.18,u+.177-(j%2)*.06,2.224+.067*j,2.244+.067*j,gold,.161)
  }
  for(const [x,z] of [[-6.866,-9.684],[7.18,-9.64]])post(x,z,.971,.768,.019,2.341,white)
  for(let j=0;j<8;j++)post(2.977+j*.371,T-.398,.132,.74,.034,.871,0x434441)
  const f=edge(s,[R,T-.116],[2.135,T-.116])
  f.panel(.488,6.397,.962,1.879,0x5b5e63,.086)
  for(let j=0;j<33;j++){
    const x=.535+.175*j
    f.panel(x,x+.132,1.086,1.628,j%3===1?0x99464f:0xdee0db,.104)
    f.panel(x+.015,x+.117,1.604,1.726,0xb67d5c,.105)
  }
}
function auditorium(s,p){
  shells(s,p)
  const {patch}=s
  patch((L+R)/2,(B+T)/2,R-L+.13,T-B+.147,'dormitoryVinyl',.019,0xadbbb6)
  for(let i=-9;i<11;i++)patch(.248+i*.864,(B+T)*.5,.011,T-B,0xb7b6ac,.022)
  for(let j=-12;j<20;j++)patch((L+R)*.5,.167+j*.858,R-L,.011,0xb7b6ac,.023)
  for(let i=-2;i<3;i++)for(let j=-2;j<=4;j++){
    patch(1.464+i*3.081,1.826+j*3.196,.106,.623,0xe2e2dc,.024)
    if(j!==0&&(i+j)%2)patch(1.464+i*3.081,2.131+j*3.196,.622,.109,0xe0dedb,.025)
  }
  stage(s)
  furniture(s)
  lid(s)
  s.k.passage('Shaw F · F301 function hall',s.q(-2.785,T+1.358,.006),s.q(-2.785,T,.019),
    s.q(-2.785,T-2.638,.019),s.q(0,7.616,.019),s.q(0,0,.02),s.q(0,-5.878,.021))
}

// Folding chairs and long rows of pale desks in the college's F302
// photograph. The exact seat count and connection to the west lift are
// estimates. Keep the aisle from the door to the lectern clear.
function seminar(s,p){
  const {post,k,q}=s,x=11.746,z=5.586
  post(0,0,x*2+.21,z*2+.239,-.32,-.012,0xc8c6bd,wood,0,true)
  s.patch(0,0,x*2+.041,z*2+.029,'oakDeck',.016,0xeddccc)
  post(0,0,x*2+.219,z*2+.241,3.707,4.02,0xc0c2c3,white,0,true)
  s.patch(0,0,x*2+.214,z*2+.231,'roof',4.037)
  parapet(s,rectCorners(0,0,x*2+.168,z*2+.166),4.033,metal)
  ceiling(s,0,0,2*x,2*z,3.719,white,2.577,true)
  for(const u of [-10.796,-.814,10.238])for(const v of u===-.814?[5.012]:[-4.823,5.012])post(u,v,.54,.627,-8.881,-.214,0xcec8c5)
  post(0,-.35,23.615,.466,-.68,-.264,putty,white,0,true)
  entryLeaf(s,p,-x,-.759)
  wall(s,[x,-z],[x,z],.173,-.068,3.76,white)
  const front=edge(s,[-x,-z],[x,-z]),back=edge(s,[x,z],[-x,z])
  for(const f of [front,back]){
    const holes=f===front?[1.826,3.881,18.619,20.326]:[1.646,4.036,6.426,8.816,11.206,13.596,15.986,18.376,20.766]
    let last=0
    for(const a of holes){
      const b=a+(f===front?1.026:1.909)
      f.bar(last,a,-.033,3.764,white,.208,-.104)
      f.bar(a,b,-.052,1.394,white,.208,-.104)
      f.bar(a,b,2.884,3.747,white,.208,-.104,white,true)
      lights(f.l,p,[a,0],[b,0],2,1.388,2.886,.063,frame,false)
      last=b
    }
    f.bar(last,2*x,-.056,3.766,white,.202,-.1)
  }
  front.bar(5.534,17.29,.911,3.151,0xeeece6,.068,.137)
  front.bar(8.986,14.727,.751,3.341,0xe5e5e2,.036,.244)
  front.bar(8.885,14.791,3.328,3.471,metal,.163,.218)
  const side=edge(s,[x,z],[x,-z])
  for(let i=0;i<8;i++){
    side.bar(.577+i*1.251,1.514+i*1.251,1.986,2.802,0x9f988c,.056,.111)
    side.panel(.612+i*1.251,1.479+i*1.251,2.021,2.776,[0x687488,0xc8934d,0x9ca7b1,0x93b18b][i%4],.187)
  }
  for(let i=0;i<3;i++)eventTable(s,(i-1)*1.81,-4.428,0,wood)
  post(.13,-.577,.061,.064,3.28,3.722,metal)
  post(.13,-.577,.489,.427,3.113,3.308,white)
  post(.216,-.811,.122,.071,3.135,3.269,ink)
  for(let j=0;j<6;j++){
    const v=-2.246+j*1.311
    for(const m of signs)for(let i=0;i<5;i++){
      const x=(1.752+i*1.791)*m
      eventTable(s,x,v,0,white)
      for(const t of signs)chair(s,x+t*.435,v+.522,0,0xadaea2)
    }
  }
  k.passage('Shaw F · F302 classroom',q(-10.71733,-.75933,.018),
    q(-10.164,-.759,.016),q(-10.164,-3.241,.016),q(.068,-3.241,.018),q(.068,1.35,.017))
}
function entryLeaf(s,p,x,v){
  for(const [a,b] of [[-5.619,v-1.183],[v+1.183,5.612]])wall(s,[x,a],[x,b],.215,-.074,3.806,white)
  return partition(s,p,[x,v-1.183],[x,v+1.183],3.756,[[1.183,1.834,'F302   活动室']])
}
export function westEvents(s){
  const p=[],g=room(s,X,Z,0,Y)
  auditorium(g,p)
  s.k.flush('Shaw F301 · stage, batik, festival lighting and stored chairs')
  seminar(room(s,144.656,-188.6,0,Y),p)
  s.k.flush('Shaw F302 · folding tables, chairs and projector')
  entranceGlass(s.k,p,'Shaw F · west and north galleries')
}
