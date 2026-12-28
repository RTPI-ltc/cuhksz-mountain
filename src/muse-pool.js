// Panorama 226. Two small round tables face the mechanical terrace.
// The wall returns are timber, even where the pool cues lean on the wall.
import {MeshBasicMaterial,DoubleSide} from 'three'
import {pi,signs} from './site.js'
import {edge,metal} from './envelope.js'
import {beam,column,downlight} from './spatial.js'
import {room} from './community-rooms.js'
import {ball,pot} from './sports-fixtures.js'
import {portal,partition,ivory,ink,snow,floor,sensor,vent} from './muse-common.js'
import {railWindow} from './muse-study-furniture.js'

const toast=0xc99156,saffron=0xf9d967,walnut=0x82422a,brass=0xc69249
function pool(s){
  const {k,q,post}=s
  // Six dark turned legs, stepped walnut rails and a single triangle.
  const profile=[[.023,.118],[.092,.128],[.133,.093],[.222,.141],[.293,.144],
    [.395,.077],[.422,.137],[.462,.126],[.495,.158],[.6,.166]]
  for(const i of [-1,0,1])for(const j of signs){
    const x=1.349*i,z=.611*j
    k.revolved(profile.length-1,10,(u,a)=>{
      const [h,r]=profile[u]
      return [q(x+r*Math.cos(a),z-r*Math.sin(a),h),u===1?brass:0x2d2021]
    })
  }
  post(0,0,3.276,1.714,.555,.779,walnut,walnut,0,true)
  post(0,0,3.173,1.611,.754,.815,0x155623,0x29913d)
  for(const j of signs){
    post(0,.856*j,3.22,.018,.581,.627,brass)
    post(0,.854*j,3.074,.024,.655,.741,0x391e21)
    post(0,.835*j,3.182,.111,.77,.875,walnut,0xb25525)
    post(0,.771*j,3.057,.043,.793,.858,0x0f6523)
    post(j*1.584,0,.149,1.602,.774,.874,walnut,0xb05528)
    post(j*1.493,0,.052,1.463,.775,.86,0x16752a)
    for(let i=-3;i<4;i++)if(i)column(s,i*.389,j*.839,.009,.875,.879,snow,6)
    for(const i of [-1,0,1]){
      const x=1.569*i,z=.771*j
      column(s,x,z,.099,.798,.88,brass,10,.092)
      column(s,x,z,.076,.88,.884,0x362f26,10,.075)
      column(s,x,z,.058,.884,.887,0x181411,10,.057)
    }
  }
  const tones=[0xeeb21d,0x305888,0xb41f19,0x662652,0xc66921,0x234b32,0x6c332a,0x171719]
  for(let i=0;i<5;i++)for(let j=0;j<=i;j++){
    const x=.572+i*.053,z=.061*(j-i*.5)
    const t=tones[i===2&&j===1?7:(i*i+j)%7]
    ball(s,x,z,.846,.03,t)
    column(s,x,z,.009,.875,.877,ivory,6)
  }
  for(const [x,z,X,Z] of [[.484,0,.853,-.213],[.853,-.213,.853,.213],[.853,.213,.484,0]])
    beam(k,q(x,z,.841),q(X,Z,.841),.015,.047,0x332527)
  ball(s,-1.082,-.057,.845,.03,snow)
}
export function petal(s,x,z,yaw,c){
  const t=room(s,x,z,yaw),{k,q}=t
  column(t,0,0,.031,.044,.409,metal,9)
  for(let i=0;i<4;i++){
    const a=pi*.5*i+.31
    beam(k,q(0,0,.101),q(.311*Math.cos(a),.311*Math.sin(a),.031),.056,.037,metal,.032,.021)
  }
  // The wing seat has a narrow waist below a separate crescent back.
  const profile=[[.012,.313],[.17,.332],[.277,.403],[.308,.472],[.29,.501],[.271,.512],[.247,.487],[.174,.429],[.011,.399]]
  k.revolved(profile.length-1,20,(i,a)=>{
    const [r,y]=profile[i],b=Math.cos(a),d=-Math.sin(a)
    return [q(r*b,r*d*.885,y+Math.pow(r/.306,2.4)*(.131*b*b+.043*d)),c]
  })
  const p=(u,v,h)=>q(u,v+.157-.113*Math.pow(u/.276,2),h)
  const cross=[[.077,.435],[.146,.556],[.243,.739],[.274,.853],[.247,.92],[.181,.954],[.012,.967]]
  const pt=(j,i,w)=>{
    const [r,h]=cross[j]
    return p(r*i/8,.065+(h-.435)*.166+w,h)
  }
  for(let j=1;j<cross.length;j++)for(let i=-8;i<8;i++){
    for(const w of [-.035,.035]){
      const a=pt(j-1,i,w),b=pt(j-1,i+1,w),d=pt(j,i,w),e=pt(j,i+1,w)
      if(w<0)k.quad(a,d,e,b,c)
      else k.quad(a,b,e,d,c)
    }
    if(j===cross.length-1)k.quad(pt(j,i,.035),pt(j,i+1,.035),pt(j,i+1,-.035),pt(j,i,-.035),c)
    if(i===-8||i===7){
      const n=i===7?8:-8
      k.quad(pt(j,n,-.035),pt(j,n,.035),pt(j-1,n,.035),pt(j-1,n,-.035),c)
    }
  }
}
export function coffee(s,x,z){
  column(s,x,z,.273,.018,.049,ink,20,.247)
  column(s,x,z,.037,.049,.59,ink,10)
  column(s,x,z,.352,.584,.633,0xc39359,24,.351)
  column(s,x,z,.349,.632,.638,0xeac57c,24)
}
function casing(s,x,z,X,Z,H){
  const e=edge(s,[x,z],[X,Z])
  e.panel(.001,e.w-.001,.056,H-.007,'acousticOak',.084,0xf3ce91)
  const n=Math.ceil(e.w/.946)
  for(let i=1;i<n;i++){
    const a=e.w*i/n
    e.panel(a-.003,a+.003,.06,H-.112,0x885838,.088)
  }
  e.bar(0,e.w,.017,.063,0x453528,.027,.079)
}
// Inner face of a stepped cove. Bake the falloff into the four rings
// around the ceiling, keeping all the light spill in one static mesh.
function cove(s,H){
  const {k,q}=s
  k.flush('Muse B218 · ceiling edge and timber walls')
  const rings=[[.001,0xfffbdb],[.077,0xfff5c4],[.239,0xffdc89],[.441,0xf6d197],
    [.881,0xdcc49d],[1.624,0xc4b69d],[2.063,0xc4b69d]]
  k.revolved(rings.length-1,4,(j,a)=>{
    const [r,c]=rings[j],u=a+pi/4
    return [q(-1.493+Math.sign(Math.cos(u))*(2.504-r),1.192+Math.sign(Math.sin(u))*(2.176-r),H+.147),c]
  })
  s.post(-1.493,1.192,.896,.246,H+.145,H+.149,0xc4b69d,0xc4b69d,0,true)
  for(const i of signs){
    const X=i>0?1.989:-4.901
    // Local gradients between the warm reveal and the oak veneer.
    const rect=(l,z,X,Z,face)=>{
      k.revolved(4,4,(j,a)=>{
        const [y,c]=[[.009,0xfff3bf],[.041,0xffdf90],[.112,0xf2b854],[.252,0xc58e4a],[.366,0xb08044]][j]
        const t=Math.cos(a+pi/4)>0,offset=Math.sin(a+pi/4)>0?.003:0
        return [q((t?l:X)+offset*face,t?z:Z,H-.066-y),c]
      })
    }
    rect(X,-2.867,X,4.395,-i)
  }
  k.flush('Muse B218 · indirect light',false,new MeshBasicMaterial({vertexColors:true,side:DoubleSide}))
}
export function games(s,{id,name,L,R,F,B,H,m,w}){
  const {post,k,q}=s,C=-2.301
  floor(s,L,R,F,B,0xf7eee8,'practiceCarpet',H+.155)
  for(let j=0;j<138;j++){
    const x=L+.046+j*.051
    post(x,.813,j%3===0?.017:.009,7.213,.016,.019,j%3===0?0x988f83:0xc2b5a1)
  }
  const a=-1.386,b=.913
  railWindow(s,id,-4.146,F,b,F,[1.41,2.861,3.523,4.329],H,.103,.978,false,2.671)
  railWindow(s,id+' hall',L,B,C,B,[1.509,2.016],H,.086,1.029,false,2.377)
  for(const [x,z,X,Z] of [[L,F,-4.146,F],[b,F,R,F],[R,F,R,B],[L,B,L,F]]){
    partition(s,x,z,X,Z,toast,H)
    casing(s,x,z,X,Z,H)
  }
  portal(s,id,name,C,R,B,m,-91,w,B-F,false,H,0x8e6c4b)
  casing(s,m-w/2-.044,B,C,B,H)
  casing(s,R,B,m+w/2+.041,B,H)
  const exit=edge(s,[R,B],[L,B])
  exit.bar(R-m-.226,R-m+.226,2.351,2.466,0x26654b,.043,.111)
  exit.sign(R-m-.21,R-m+.21,2.367,2.448,'安全出口','',{fg:'#fffde9'},.16)
  exit.panel(R-.402,R-.195,1.55,1.647,ivory,.11)
  exit.panel(R-.109,R-.047,1.331,1.602,snow,.109)
  // A dropped perimeter surrounds a higher island and concealed light.
  for(const [x,X,z,Z] of [[L,R,F,-.961],[L,R,3.344,B],[L,-3.977,-.961,3.344],[.992,R,-.961,3.344]]){
    post((x+X)/2,(z+Z)/2,X-x,Z-z,H-.061,H+.16,0xd3c8ad,ivory,0,true)
  }
  const centre=-1.491,mid=1.192
  for(const x of [-3.912,.93])s.diffuser(x,mid,H+.024,.137,4.291,2.87,2.762,1.281)
  for(const z of [-.914,3.307])s.diffuser(centre,z,H+.036,4.717,.123,3.28,2.779,1.179)
  for(const x of [L+.176,R-.173]){
    s.diffuser(x,.81,H-.079,.082,7.147,3.399,2.531,.791)
    for(const z of [-.284,2.351])downlight(s,x+(x<0?.212:-.212),z,H-.053,.053)
  }
  s.diffuser(-1.572,-1.369,H-.073,4.94,.162,3.261,2.601,.897)
  for(const x of [-3.472,.581])for(const z of [-.529,2.939])downlight(s,x,z,H+.141,.043)
  vent(s,1.538,.591,H-.062,.679)
  vent(s,1.522,-.439,H-.061,.334)
  sensor(s,a,-1.203,H-.059)
  cove(s,H)
  pool(room(s,-1.582,1.657))
  for(const [x,z,Z] of [[1.794,.481,.953],[1.719,.746,1.084],[1.623,.981,1.224]]){
    const v=q(x,z,.025),V=q(R-.097,Z,1.776)
    beam(k,v,V,.028,.029,0x784531,.012,.012)
    beam(k,v,q(x+.016,z+.029,.162),.035,.035,ink)
  }
  for(const [x,z] of [[-4.582,-.864],[1.634,-2.118]])pot(s,x,z,1.222)
  coffee(s,-.474,-1.694)
  coffee(s,-3.222,-1.926)
  for(const [x,z,angle,c] of [[.162,-1.571,-.957,snow],[-.794,-.902,-.438,saffron],
    [-1.209,-1.749,1.034,snow],[-3.883,-1.994,1.698,saffron],[-2.581,-1.957,-1.371,snow]])
    petal(s,x,z,angle,c)
  k.passage('Muse · B218 baize and cues',q(m,B+.926,.017),q(m,B,.017),q(m,B-.834,.017),
    q(.79,2.755,.017),q(.827,.459,.017),q(.041,.042,.017),q(-2.861,.032,.017))
}
