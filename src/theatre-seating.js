// Rows keep a collision rail and a continuous support in the static mesh.
// Upholstery, armrests and feet share a local template per fabric colour.
import {fittings} from './fittings-batch.js'
import {signs} from './site.js'
import {beam} from './spatial.js'

const steel=0x302b2b,shell=0x392f2f,wood=0xad6b3f

// Local -z points to the stage. Give the backrest a rake, rounded shoulders
// and a dark shell visible in the reverse view down the aisles.
function seat(s,tint,type){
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
    s.post(X,Z,w-.133,.112,h+.212,h+.617,type==='lecture'?shell:wood,steel,a)
    const [A,B]=move(0,-.024)
    s.post(A,B,w-.143,.264,h+.262,h+.336,steel,steel,a)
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
export function coffer(s,x,z,w,d,h,c=0xdbb995){
  const {post,k}=s
  post(x,z,w,d,h+.191,h+.304,0x514b42,0xe5dec9,0,true)
  const n=Math.round(w/.442),m=Math.round(d/.439)
  for(let i=0;i<=n;i++)post(x+(i/n-.5)*w,z,.048,d,h,h+.21,c,c,0,true)
  for(let j=0;j<=m;j++)post(x,z+(j/m-.5)*d,w,.047,h-.006,h+.219,c,c,0,true)
  for(let i=2;i<n;i+=5)for(let j=2;j<m;j+=5){
    const u=x+((i+.5)/n-.5)*w,v=z+((j+.5)/m-.5)*d
    post(u,v,.259,.254,h+.03,h+.193,0x76665b)
    post(u,v,.183,.184,h+.023,h+.037,0xfff2c5,0xffedd5,0,true)
    if((i+j)%10===4)s.diffuser(u,v,h+.015,.197,.197,5.681,9.013,1.358)
  }
  k.flush('Conference II · coffered ceiling and recessed lamps')
}
