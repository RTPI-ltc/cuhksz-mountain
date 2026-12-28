// The east pier bridges the turn between the stairs and the walk above
// the lower carriageway. In 70040622 f the dark brick ends at a lintel,
// with daylight visible through the opening above the last few treads.
import {edge,frame,metal,milk,concrete} from './envelope.js'
import {beam} from './spatial.js'

const tile=0xecebe7,bronze=0x77665d
const seam=745.146,out=748.304,nose=-120.411

export function portal(s,h){
  const {post,patch,k,q}=s
  post(729.238,-121.638,5.762,2.528,h-.14,-.014,concrete,tile)
  patch(729.23,-121.645,5.74,2.548,'granite',.002)
  // Return of the street facade next to the timber spandrel.
  const cheek=edge(s,[732.089,-120.377],[732.089,-122.519])
  cheek.bar(0,cheek.w,.004,13.623,tile,5.633,-5.629,concrete,true)
  cheek.panel(.011,cheek.w,.011,13.31,'quartz',.018,0xb8bdc8)
  s.panel([726.378,-120.359],[732.078,-120.359],.018,13.616,'quartz',0xf2edef)
  s.panel([732.078,-122.543],[726.372,-122.543],.007,13.378,'quartz',0xc8c6c1)
  s.panel([726.402,-120.341],[732.103,-120.341],h,.015,'greyBrick')
  // The soffit in both 70040622 f and l runs continuously from the
  // tiled street jamb to the return of the crescent. Its underside is
  // visible from the last tread and from the lower street.
  const curve=[[745.162,-130.926],[740.113,-130.926],[737.862,-131.116],
    [735.758,-131.751],[733.927,-132.714],[731.961,-134.18]]
  const under=(z,x=745.162)=>9.153-Math.min(1,Math.max(0,(x-731.975)/8.081))*
    Math.min(1.342,Math.max(0,-.128*(z+120.385)))
  const cheekX=731.957
  const roof=[[cheekX,-120.385],[745.162,-120.385],...curve]
  s.base(roof,9.176,13.367,tile)
  for(let i=1;i<roof.length-1;i++){
    const [x,z]=roof[i],[X,Z]=roof[i+1]
    const a=q(x,z,under(z,x)),b=q(X,Z,under(Z,X))
    k.quad(a,b,q(X,Z,9.234),q(x,z,9.234),tile)
    if(z!==Z){
      const n=7
      for(let j=0;j<n;j++){
        const at=(t,U,V)=>{const A=cheekX+(U-cheekX)*t;return q(A,V,under(V,A))}
        k.quad(at(j/n,x,z),at(j/n,X,Z),at((j+1)/n,X,Z),at((j+1)/n,x,z),0xdbd9d5)
      }
    }
  }
  post(731.988,-127.274,.099,13.777,9.15,13.364,tile,tile,0,true)
  s.panel([729.203,-120.379],[745.182,-120.379],9.151,13.455,'quartz',0xeae8e3)
  const intake=-126.029
  for(let i=0;i<9;i++){
    const v=seam-.651+i*.047
    beam(k,q(v,intake-.837,under(intake-.837)-.02),q(v,intake+.837,under(intake+.837)-.02),.019,.023,frame)
  }
  for(const j of [0,1]){
    const x=724.154+j*4.287
    s.panel([x,-120.288],[x+.897,-120.288],6.018,7.976,'louver',0x44434a)
    s.panel([x,-120.287],[x+.897,-120.287],9.575,11.241,'louver',0x46444a)
  }
  // Upper steps stay separate from the neighbouring low terrace.
  post(743.542,-128.44,3.362,11.101,h-.401,-.039,0x9b9491,concrete)
  patch(743.584,-128.445,3.288,11.079,'granite',-.017)
  post(741.996,-143.753,.276,19.421,h-.229,.977,0x8a807a,tile)
  post(743.428,-133.967,3.19,.242,h-.212,1.027,0x8a807a,tile)
  s.panel([742.169,-134.087],[742.169,-153.451],h,.969,'greyBrick',0xbdb8b3)
  s.panel([745.219,-122.903],[745.219,-133.941],h,.017,'greyBrick',0xb8b1ab)
  // One opening, framed by a tiled lintel and a brown masonry jamb.
  const end=-131.076
  const a=edge(s,[seam,nose],[out,nose]),b=edge(s,[seam,end],[seam,nose])
  const c=edge(s,[out,nose],[out,-121.638])
  const inner=746.614,top=2.438
  a.bar(.004,a.w,h-.171,top,bronze,1.337,-1.336)
  a.panel(-.025,a.w+.006,h,top,'rearBrick',.023,0xd2baaa)
  a.bar(.003,inner-seam,top-.003,13.579,tile,-end+nose,end-nose,tile,true)
  a.panel(-.018,inner-seam,top,13.433,'quartz',.019,0xebebef)
  b.panel(0,b.w,top,13.467,'quartz',.023,0xcbced8)
  b.panel(b.w-1.313,b.w,h,top,'rearBrick',.035,0xc8b9ad)
  c.panel(.001,c.w,h,top,'rearBrick',.035,0xa89183)
  post(seam+.722,-129.077,1.444,4.318,h-.021,top,bronze,tile)
  b.panel(-.141,4.632,h,top,'rearBrick',.032,0xab9584)
  s.panel([inner,nose],[inner,end],top,13.41,'quartz',0xedebe5)
  s.panel([inner,-126.89],[inner,-131.262],h,top,'rearBrick')
  post(744.232,-131.688,4.659,1.737,12.767,13.561,tile,milk,0,true)
  for(const z of [-122.26,-127.814,-130.113]){
    post(seam-.038,z,.019,1.239,11.463,11.895,frame)
    for(let j=0;j<4;j++)post(seam-.056,z,.032,1.216,11.516+j*.091,11.541+j*.091,metal)
  }
  // Thin roof and exposed drain line above the through walk to the lake.
  post(747.572,-115.093,2.096,10.681,2.759,3.288,concrete,tile,0,true)
  post(747.58,-120.029,2.157,.893,2.377,2.798,concrete,tile,0,true)
  post(747.572,-115.023,.095,9.988,2.406,2.772,0xbebcb6)
  beam(k,q(747.316,-119.446,2.12),q(out,-119.446,2.121),.084,.071,tile)
  post(747.338,-119.449,.088,.089,2.077,2.431,milk)
  post(out,-119.449,.085,.089,2.077,2.752,milk)
}
