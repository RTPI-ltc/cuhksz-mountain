// Aerial 182, VR 187, 188 and the garden photographs of Diligentia
// College. The depth of the bridges and clearances are inferred.
import {pi,signs} from './site.js'
import {cafeWell} from './dili-square.js'
import {edge,frame,metal,milk} from './envelope.js'
import {beam} from './spatial.js'
import {groundcover,flax} from './border.js'
import {randomStream} from './random.js'

const yellow=0xe5aa39,pale=0xeadfc8,shadow=0xc3821e
const x=-35.72,run=10.28
export function cPassage(s){
  const {k,post,patch,q}=s
  const left=edge(s,[-40.86,.83],[-40.86,-14.5])
  const right=edge(s,[-30.58,-14.5],[-30.58,.83])
  for(const e of [left,right]){
    const m=e===left?8.5:6.83
    for(const [a,b] of [[.004,m-1.264],[m+1.264,15.317]])
      e.bar(a,b,e===left?2.79:-.16,12.621,yellow,.193,-.04)
    e.bar(m-1.264,m+1.264,e===left?2.79:-.16,3.151,yellow,.193,-.04)
    e.bar(m-1.264,m+1.264,5.662,12.621,yellow,.193,-.04)
    for(const t of signs)e.bar(m+t*1.208-.05,m+t*1.208+.05,3.142,5.704,milk,.308,-.081)
    e.bar(m-1.279,m+1.279,5.607,5.72,milk,.308,-.081)
    for(const h of [3.15,6.30,9.45]){
      for(const [a,b] of (h===3.15?[[.025,m-1.247],[m+1.247,15.28]]:[[.025,15.28]])){
        e.bar(a,b,h-.134,h+.115,shadow,.197,.063)
        e.panel(a+.003,b-.01,h-.115,h+.156,0xe5a43a,.275)
      }
      for(const d of [3.46,10.126]){
        e.reveal(d,d+.714,h+1.18,h+2.42,.115,0xb4d6d8,milk,1,.17)
      }
    }
    e.bar(e===left?4.354:.004,15.31,.036,.211,0x817466,.129,.057)
    if(e===right){
      e.door(11.463,2.017,2.53,.119,2,.232)
      e.reveal(7.21,8.118,1.022,2.411,.079,0xb4c4cd,milk,2,.165)
    }
  }
  right.sign(.388,1.713,1.434,2.704,'C','',{fg:'#fffaf1'},.207)
  // The recessed bridges can be seen from the garden. The yellow sides
  // remain visible behind the balustrades from the street.
  for(const h of [3.15,6.3,9.45]){
    const z=-7.67
    post(x,z,run,3.145,h-.363,h,pale,0xb1aba1,0,true)
    for(const side of signs){
      const b=z+side*1.52
      post(x,b,run,.133,h-.334,h+.675,milk)
      post(x,b,run,.14,h+.671,h+.725,metal)
      post(x,b,run,.093,h+1.082,h+1.149,frame)
      for(let j=0;j<14;j++)post(x+(j-6.5)*.725,b,.044,.046,h+.68,h+1.126,frame)
      for(const t of [-1,1])post(x+3.25*t,b-side*.22,.57,.144,h-.423,h-.339,0xfff0ca)
    }
  }
  for(const z of [-14.295,-10.752,-3.953,.595])post(x,z,run,.421,12.101,12.64,pale,pale,0,true)
  for(const u of [-38.61,-35.72,-32.83])post(u,-6.823,.274,15.213,12.164,12.669,pale,pale,0,true)
  post(x,-6.781,run,15.61,-.721,.057,0x867d72)
  patch(x,-6.825,10.24,15.61,'redPavers',.087)
  for(const u of [-39.272,-35.844,-32.411])patch(u,-6.835,.368,15.653,'granite',.128)
  for(const v of [-13.519,-8.721,-4.155])patch(x,v,10.217,.363,'granite',.131)
  k.flush('Diligentia C · yellow passage and three crossing bridges')
  const n=(u,v)=>q(u,v,.137)
  // Field checks in both directions, including the two turns around the
  // fountain and the aisle in front of the planted colonnade.
  k.passage('Diligentia C · street to fountain',n(x,8.11),n(x,-17.311),n(-31.356,-17.311),n(-31.356,-24.8))
  k.passage('Diligentia C · colonnade to street passage',n(x,-17.311),n(-16.482,-17.311),n(-1.748,-17.311))
  k.passage('Diligentia C · walk round to Lai En',n(x,-17.311),n(-35.823,-23.711),n(-35.823,-29.08),n(-42.388,-29.08))
}

// A low square basin with white jets and a dark coping. Small drops use
// crossed facets. The contour of each sheet of water falls back to the pool.
function water(s){
  const {post,patch,k,q}=s,cx=-31.35,cz=-29
  const random=randomStream(589)
  post(cx,cz,6.286,6.281,.011,.212,0x566160,0x384240)
  patch(cx,cz,5.918,5.918,'reflection',.239,0x91c2c4)
  for(const m of signs){
    post(cx+3.059*m,cz,.182,6.278,.137,.267,0x566060,0x697471)
    post(cx,cz+3.059*m,5.95,.182,.137,.267,0x566060,0x697471)
  }
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const x=cx+i*.979,v=cz+j*.978,H=.244+random()*.293
    const xyz=(x1,v1,h)=>q(x+x1,v+v1,h+.247)
    const side=2*pi/9
    for(let a=0;a<9;a++){
      const u=Math.cos(side*a),w=Math.sin(side*a),u2=Math.cos(side*(a+1)),w2=Math.sin(side*(a+1))
      const b=.09+.091*random(),g=H*(.64+.56*random())
      const jet=(t,r)=>xyz(u*(b*t+r)+.047*t,w*b*t-u*r,g*4*t*(1-t)+.01)
      let l=jet(0,-.104),r=jet(0,.104)
      for(let p=1;p<=3;p++){
        const h=p===1?.065:p===2?.033:.019
        const L=jet(p*.193,-h),R=jet(p*.193,h)
        k.quad(l,r,R,L,[0xb1dbe0,0xe4f4f6,0xc8e5ed][(i+j+a+p+7)%3])
        l=L;r=R
      }
      const t=.64+random()*.37
      k.triangle(jet(t,-.027),jet(t,.023),jet(t-.035,0),0xe3f7fb)
      const b1=.315+.091*random()
      k.quad(xyz(u*b1,w*b1,.001),xyz(u2*b1,w2*b1,.005),
        xyz(u2*(b1+.022),w2*(b1+.022),.019),xyz(u*(b1+.021),w*(b1+.021),.009),0x95b9c2)
    }
  }
}

function planStand(s){
  const {k,q}=s
  const x=-27.653,z=-30.325
  for(const m of signs){
    const v=z+m*.555
    beam(k,q(x-.296,v,.069),q(x+.264,v,1.023),.046,.059,frame)
    beam(k,q(x+.274,v,.069),q(x-.281,v,.659),.048,.052,frame)
  }
  const p=(u,v,h=0)=>q(x+v*.719,z+u,.893+v*.435+h)
  const card=(l,r,b,t,y,c)=>k.quad(p(l,b,y),p(r,b,y),p(r,t,y),p(l,t,y),c)
  card(-.821,.821,-.469,.469,-.01,frame)
  card(-.80,.80,-.449,.449,.003,0xd9dbd6)
  card(-.772,-.17,-.382,.31,.019,0x859478)
  card(-.772,-.17,-.15,-.09,.035,milk)
  card(-.77,-.381,.075,.154,.036,0x8e5e4e)
  card(-.113,.341,.211,.293,.027,0x69545a)
  for(let j=0;j<6;j++)card(-.109,j===5?.316:.731,.09-j*.074,.116-j*.074,.024,metal)
}

export function fountainCourt(s){
  const {k,post,patch}=s
  patch(-31.59,-29.044,22.9,29.285,'ashBrick',.052,0xdee2e8)
  for(const [u,w] of [[-35.829,2.212],[-26.84,1.986],[-31.35,3.633]]){
    patch(u,-29.211,w,28.862,'granite',.094)
    if(u!==-31.35)patch(u,-29.251,w-.46,28.767,'ashBrick',.109,0xdbdee3)
  }
  for(const v of [-39.76,-29,-18.786]){
    patch(-31.585,v,22.826,2.644,'sand',.116)
    patch(-31.588,v,22.787,2.087,'ashBrick',.126,0xe1e1e8)
  }
  for(const m of signs)for(const d of signs){
    const u=-31.346+m*6.516,v=-29.067+d*5.074
    patch(u,v,8.622,7.825,'lawn',.088,0xacd18b)
    for(const t of signs){
      post(u+t*4.295,v,.112,7.842,.024,.151,0xbfc0a9)
      post(u,v+t*3.874,8.641,.141,.023,.144,0xacae9f)
    }
    for(const j of [-1,0,1])flax(s,u+m*3.193,v+j*.817,.094,.362,0x557834)
    groundcover(s,u+m*3.442,v,1.097,6.254,.417,22,.114)
  }
  patch(-31.35,-29,6.953,7.187,'granite',.153)
  // Drains run beside the two narrow walks, not across the planting beds.
  for(const m of signs)for(const u of [-35.799,-26.827]){
    patch(u+m*.858,-29.064,.091,28.173,'grill',.143,0x797274)
  }
  for(const [u,v,w,d] of [[-14.231,2.358,11.711,.802],[-25.174,1.894,9.326,1.146],[-48.824,1.869,15.143,1.097]]){
    groundcover(s,u,v,w,d,.457,Math.round(w*7),.648)
    for(const m of signs)flax(s,u+w*m*.443,v,.829,.564,0x567e33)
  }
  water(s)
  planStand(s)
  k.flush('Diligentia C · jets, paving, slot drains and planted borders')
}

// 235D looks straight down between the two diagonals. On 235F and
// 235L the pale strips meet the buff forecourt at different angles.
// These points were back-projected in the shared college reference frame.
export const porticoBays=[-21.615,-25.721,-34.414,-38.579]
export const courtKnot=[14.298,-34.514],fork=[18.976,-26.046]

function paving(s){
  const {patch}=s
  // Change bond at the red pedestrian axis. The two long lines fan
  // slightly as they leave the narrow end under the gate.
  s.fill([[-5.816,-9.713],[5.787,-9.713],[6.847,-17.295],[6.56,-44.07],[-5.138,-44.07]],'diliRed',.092,0xf5dfe1)
  s.fill([[-6.62,-44.123],[-3.604,-44.123],[-3.662,-14.311],[-6.69,-14.311]],'slate',.098,0xcdc3ce)
  patch(1.452,-42.211,10.044,3.487,'slate',.096,0xfffafa)
  const course=(pts,w=.728,y=.125)=>s.path(pts,w,'granite',y,false,0xe8e7f4)
  for(const [x,X,w] of [[-6.147,-3.646,.462],[-2.539,-.634,.798],[1.619,3.315,.811],[5.479,6.631,.478]]){
    course([[x,-8.804],[(x+X)*.5,-14.873],[X,-18.579],[X,-43.466]],w,.118)
  }
  for(const z of [-18.457,-41.113])course([[-3.671,z],[6.717,z]],.377,.123)
  // Two intersecting grey courses and the short triangular cut by A.
  const triangle=[6.612,-34.514],end=[21.325,-21.881]
  course([triangle,courtKnot],.774)
  course([[6.64,-26.054],fork,[21.521,-31.291]],.776)
  course([[6.642,-21.597],end,[24.112,-28.874]],.783)
  course([courtKnot,fork,end,[24.593,-16.638]],.267,.128)
  // Brickwork and the fine border continue exactly to the angled drain.
  const walk=[[10.711,-60.539],[10.711,-40.47],[32.256,-29.254]]
  s.path(walk,6.451,'granite',.112,false,0xe2dbda)
  s.path(walk,6.074,'courtyardBuff',.13,false,0xf3efe7)
  s.path(walk,2.553,'granite',.143,false,0xe2dbd7)
  s.path(walk,1.881,'courtyardBuff',.15,false,0xf8f4ed)
  s.path([[6.712,-60.469],[6.712,-38.233],[10.072,-38.233],[31.351,-27.162]],
    .194,'grill',.158,false,0x7e8688)
  // The three inlays are laid in a dark field at the acute ends of
  // the diagonal strips. Draw a full row only where it fits its polygon.
  function inlay(x,z,w,d,slope){
    const P=[[x,z],[x+w,z],[x+w-slope,z-d],[x,z-d]]
    s.fill(P,'diliSlate',.169,0xbcbbc2)
    for(let j=0;j<d/.21-1;j++)for(let i=0;i<(w-slope*(j+.78)*.21/d)/.216-1;i+=2){
      const u=x+.183+.216*(i+.5*(j%2)),v=z-.221-j*.21
      patch(u,v,.142,.139,'granite',.178,0xe3e3df)
    }
  }
  inlay(6.932,-34.938,6.904,2.899,5.066)
  inlay(20.596,-31.546,.884,.831,.151)
  inlay(20.38,-20.941,.941,.764,.221)
  inlay(7.151,-17.536,.921,.873,.013)
}

function inspectionCovers(s){
  for(const [u,v,w,d] of [[12.923,-33.145,1.197,.919],[6.29,-35.237,.794,.816],
    [10.967,-52.993,.735,.757],[4.227,-18.631,.83,.838]]){
    s.patch(u,v,w+.057,d+.054,0x51494f,.184)
    s.patch(u,v,w-.193,d-.156,'diliSlate',.192,0xe3e2ef)
    for(const t of signs){
      s.patch(u+t*(w/2-.16),v,.063,.081,metal,.199)
      for(const j of signs)s.patch(u+t*(w/2-.052),v+j*d*.398,.044,.038,0xabaeb1,.198)
    }
  }
}


// The square is not a rectangular chequerboard. The thin alignment course
// forks on the diagonal by A; two broad red bands carry on under the gate.
export function square(s){
  const {k,post,patch,stripe,q}=s
  // The full slab runs from the arcade to the basement roof under B.
  post(20.358,-25.662,18.72,20.421,-.498,.029,0x9b9791)
  // The strip beside the McCafé stair stops at its coping on three sides.
  const [a,b,,top]=cafeWell
  for(const [x,X,z] of [[-9.798,a,-60.438],[a,b,top],[b,29.636,-60.438]]){
    patch((x+X)/2,(z-10.888)/2,X-x,-10.888-z,'diliSlate',.062,0xf9f7ff)
  }
  patch(12.684,-14.706,12.677,7.144,'ashBrick',.081,0xeff0f0)
  patch(-13.111,-30.211,13.729,31.012,'ashBrick',.069,0xe3e2eb)
  paving(s)
  for(const v of [-16.652,-38.121,-45.254])patch(-12.715,v,12.313,.321,'granite',.122)
  patch(4.914,-45.322,4.102,.357,'granite',.122)
  patch(5.854,-52.214,4.937,20.14,'ashBrick',.097,0xfbf5fa)
  for(const v of [-44.31,-50.2])patch(5.866,v,4.913,.389,'granite',.131)
  stripe([6.91,-16.479],[18.074,-16.479],.144,'grill',.132,0x867e79)
  inspectionCovers(s)
  // Low garden wall, steps and entry to B on the far side of the portico.
  for(let j=0;j<3;j++)post(-12.362,-45.014+j*.334,11.8,.36,.014,.396-j*.104,0xaba495)
  s.rail([-6.734,-45.103],[-6.734,-44.051],.272,.867,frame,.415)
  k.passage('Diligentia · main square to the colonnade',q(10.02,-29.012,.123),q(-16.938,-29.032,.137),q(-25.427,-29.037,.153))
  k.passage('Diligentia · red bands to A',q(-1.933,-32.312,.124),q(12.453,-32.312,.158))
  k.flush('Diligentia · two-colour brick bonds and atrium of B')
}
