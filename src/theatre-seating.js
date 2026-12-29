// Rows keep a collision rail and a continuous support in the static mesh.
// Upholstery, armrests and feet share a local template per fabric colour.
import {fittings} from './fittings-batch.js'
import {signs} from './site.js'
import {beam} from './spatial.js'

const steel=0x302b2b,shell=0x392f2f,wood=0xad6b3f

// Lecture room 401. Each folded cushion has a red padded rim above
// a dark curved underside, with a steel shoe shared by the armrests.
function folded(s,tint){
  const {k,post,q}=s
  const rim=0x1c1818
  const back=[[.071,.38,.233],[.144,.614,.243],[.184,.792,.231],[.193,.827,.223],[.2,.845,.196],[.21,.851,.149]]
  for(let j=1;j<back.length;j++){
    const [z,y,x]=back[j-1],[Z,Y,X]=back[j]
    k.quad(q(-x,z,y),q(x,z,y),q(X,Z,Y),q(-X,Z,Y),tint)
    k.quad(q(-x,z+.074,y),q(x,z+.074,y),q(X,Z+.074,Y),q(-X,Z+.074,Y),rim)
    for(const m of signs)k.quad(q(m*x,z,y),q(m*x,z+.075,y),q(m*X,Z+.075,Y),q(m*X,Z,Y),rim)
    if(j===back.length-1)k.quad(q(-X,Z,Y),q(X,Z,Y),q(X,Z+.074,Y),q(-X,Z+.074,Y),rim)
  }
  // The upholstered edge describes a shallow arch in front elevation.
  const p=(a,z,h)=>q(.216*a,z+.014*a*a,h-.016*a*a)
  for(let i=0;i<8;i++){
    const a=i*.25-1,b=a+.25
    k.quad(p(a,-.179,.586),p(a,-.107,.648),p(b,-.107,.648),p(b,-.179,.586),tint)
    k.quad(p(a,-.107,.648),p(a,.021,.65),p(b,.021,.65),p(b,-.107,.648),tint)
    const base=x=>q(.201*x,-.144+.022*x*x,.204+.036*x*x)
    k.quad(p(a,-.183,.593),p(a,-.178,.28),p(b,-.178,.28),p(b,-.183,.593),rim)
    k.quad(p(a,-.178,.28),base(a),base(b),p(b,-.178,.28),0x221e1a)
    k.quad(base(a),q(.2*a,-.082,.22),q(.2*b,-.082,.22),base(b),0x141112)
    k.quad(p(a,-.181,.592),p(a,-.188,.566),p(b,-.188,.566),p(b,-.181,.592),0x51423f)
  }
  post(0,-.059,.402,.192,.244,.574,0x181414)
  post(0,-.192,.055,.018,.568,.587,0x827972)
  for(const m of signs){
    const x=m*.253
    post(x,-.049,.052,.382,0,.024,0x1a1616)
    post(x,-.193,.046,.011,.028,.038,0x685f52)
    beam(k,q(x,-.059,.029),q(x,.021,.611),.04,.066,0x241f22)
    beam(k,q(x,.174,.58),q(x,-.226,.536),.064,.059,0x1e1a1e)
    beam(k,q(x,.167,.633),q(x,-.223,.583),.066,.046,0x3e292a)
    post(x,.156,.036,.138,.276,.545,rim)
  }
}

// Local -z points to the stage. Give the backrest a rake, rounded shoulders
// and a dark shell visible in the reverse view down the aisles.
function seat(s,tint,type){
  if(type==='lecture')return folded(s,tint)
  const {k,q,post}=s,concert=type==='concert',house=type==='house'
  const trim=concert?0x815338:house?wood:shell
  const arm=concert?0xb8784c:house?0xbb7b49:0x37272a
  const backs=[[-.188,.459,.211],[-.148,.481,.219],[.079,.469,.219],
    [.112,.511,.217],[.181,.904,.22],[.196,.977,.213],[.21,1.002,.178]]
  if(house)for(let i=3;i<backs.length;i++)backs[i][1]+=(i-3)*.036
  const gap=house?.054:.062
  for(let j=0;j<backs.length-1;j++){
    const [z,y,x]=backs[j],[Z,Y,X]=backs[j+1]
    const dy=j<3?-.084:0,dz=j<3?.04:gap
    k.quad(q(-x,z,y),q(x,z,y),q(X,Z,Y),q(-X,Z,Y),tint)
    for(const m of signs){
      k.quad(q(m*x,z,y),q(m*X,Z,Y),q(m*X,Z+dz,Y+dy),q(m*x,z+dz,y+dy),tint)
    }
    if(j===backs.length-2)k.quad(q(-X,Z,Y),q(X,Z,Y),q(X,Z+dz,Y),q(-X,Z+dz,Y),tint)
    if(!j)k.quad(q(-x,z,y),q(x,z,y),q(x,z+dz,y+dy),q(-x,z+dz,y+dy),tint)
    if(j>=3)k.quad(q(-x,z+dz,y),q(-X,Z+dz,Y),q(X,Z+dz,Y),q(x,z+dz,y),trim)
  }
  post(0,-.022,.431,.414,.357,.412,trim)
  beam(k,q(0,.176,.366),q(0,.247,house?1.024:.925),.423,.053,trim)
  if(house){
    post(0,-.136,.431,.096,.099,.389,0xa7592e)
    post(0,-.197,.422,.052,.369,.435,0xc17c48)
    post(0,-.189,.419,.044,.096,.123,0x844321)
    for(const m of signs){
      post(m*.213,-.114,.038,.227,.093,.445,arm)
      post(m*.226,-.061,.068,.374,0,.059,steel)
    }
    for(let j=0;j<3;j++){
      const z=.113+j*.014,y=.607+j*.09
      beam(k,q(-.13,z,y),q(.129,z,y),.013,.014,tint===0x123989?0x122c6d:0x911c2d)
    }
  }
  if(concert){
    post(0,-.126,.432,.137,.148,.364,0x85411b)
    for(let j=-4;j<=4;j++)post(j*.042,-.198,.01,.014,.169,.354,0x4a2416)
    post(0,-.217,.434,.061,.359,.453,tint)
    for(const m of signs)post(m*.223,-.057,.023,.264,.108,.369,0x372a25)
  }
  if(!concert){
    beam(k,q(0,.202,.522),q(0,.261,.86),.324,.051,house?0x955d3b:0x433839)
    post(0,.262,.082,.023,.874,.903,0xb5a487)
  }
  for(const m of signs){
    post(m*.222,.007,.034,.369,.0,.037,steel)
    beam(k,q(.222*m,.046,.018),q(.229*m,.084,.609),.044,.062,steel)
    post(m*.243,-.014,.047,.401,.584,.638,arm)
    post(m*.239,.123,.034,.064,.38,.59,trim)
    if(concert||house){
      post(m*.239,.078,.038,.292,.118,.522,arm)
      post(m*.24,.037,.037,.361,.449,.576,arm)
      if(concert)post(m*.251,.046,.029,.31,.141,.506,0xdfc8a1)
    }
  }
}

export function theatre(s,name,type='lecture'){
  const batches=new Map(),pitch=type==='concert'?.55:type==='house'?.55:.566
  const row=(x,z,h,colors,a=0)=>{
    if(!colors.length)return
    const w=pitch*colors.length
    const move=(u,v)=>s.k.point(x,z,u,v,a)
    const [X,Z]=move(0,.149)
    const folded=type==='lecture'
    s.post(X,Z,w-.133,.112,h+(folded?.326:.212),h+.617,folded?0x151214:wood,steel,a)
    const [A,B]=move(0,-.024)
    s.post(A,B,w-.143,folded?.116:.264,h+(folded?.312:.262),h+.336,folded?0x181415:steel,steel,a)
    for(const [i,c] of colors.entries()){
      if(!batches.has(c))batches.set(c,[])
      const [u,v]=move(pitch*(i+.5)-w/2,0)
      batches.get(c).push([s,u,v,h,a])
    }
  }
  const finish=()=>{
    for(const [c,items] of batches)fittings(s.k,name+' · upholstered seats '+c.toString(16),items,g=>seat(g,c,type))
  }
  return {row,finish,pitch}
}

// Open-cell acoustic ceiling above 101 and 401. The row of spotlights
// is deliberately inset in a gap between slats, not painted across them.
// Grid and lighting pitch are independent. The two visible ceilings
// use different spacing and the projector in 401 hangs below the grid.
function grille(s){
  const {post,k,q}=s
  post(0,0,.276,.28,.018,.049,0x9d856e,0x713b25,0,true)
  const p=(r,i,h)=>q(r*Math.cos(i*Math.PI/8),r*Math.sin(i*Math.PI/8),h)
  for(let i=0;i<16;i++){
    k.triangle(q(0,0,.004),p(.114,i,.004),p(.114,i+1,.004),0x39291e)
    k.quad(p(.105,i,.002),p(.124,i,.009),p(.124,i+1,.009),p(.105,i+1,.002),0xe4c5a4)
    k.quad(p(.044,i,-.003),p(.092,i+.42,0),p(.099,i+1,0),p(.051,i+.39,-.003),0xad9476)
    k.triangle(q(0,0,-.005),p(.045,i,-.004),p(.045,i+1,-.004),0xd8bd99)
  }
}
export function coffer(s,x,z,w,d,h,c=0xa0876b,lecture=false){
  const {post,k}=s,air=[]
  post(x,z,w+.14,d+.14,h+.169,h+.291,0x433731,0xe5dec9,0,true)
  const n=Math.round(w/(lecture?.322:.364)),m=Math.round(d/(lecture?.349:.364))
  for(let i=0;i<=n;i++)post(x+(i/n-.5)*w,z,.057,d,h,h+.163,c,c,0,true)
  for(let j=0;j<=m;j++)post(x,z+(j/m-.5)*d,w,.056,h-.005,h+.174,c,c,0,true)
  const dx=lecture?1.776:2.198,dz=lecture?2.039:2.2
  for(let i=-5;i<6;i++)for(let j=-5;j<6;j++){
    const u=(lecture?716.201:715.423)+dx*i,v=(lecture?-148.753:-145.611)+dz*j
    if(Math.abs(u-x)>w*.5-.174||Math.abs(v-z)>d*.5-.174)continue
    const du=lecture?.694:0,dv=lecture?0:-.373
    if(Math.abs(u+du-x)<w/2-.163&&Math.abs(v+dv-z)<d/2-.163)air.push([s,u+du,v+dv,h-.024])
    post(u,v,.249,.239,h-.017,h+.15,0x564b43)
    post(u,v,.143,.142,h-.032,h-.011,0xfff2c5,0xffedd5,0,true)
    s.diffuser(u,v,h-.044,.158,.158,4.297,h+.221,.883)
    k.art.batten(s.q(u,v,h-.073),.088,s.angle,.874,lecture?2.161:1.404)
  }
  k.flush('Conference II · coffered ceiling and recessed lamps')
  fittings(k,'Conference II · '+(lecture?'401':'101')+' ceiling grilles',air,grille)
}
