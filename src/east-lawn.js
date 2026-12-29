// From campus VR 70040618: the grass stops short of the crosswalk
// towards the hall. Keep the paired beds separate to leave the two axes
// and the view of the vertical banners open.
import {site,lowerGrid,signs,pi} from './site.js'
import {floweringTree,flowers} from './horticulture.js'
import {beam,column} from './spatial.js'

const stone=0xc0bdb9,metal=0x868988,lime=0x719043

function grating(s,x,z,w,d){
  const cover=site(s.k,lowerGrid,s.y(x,z))
  cover.post(x,z,w,d,.145,.211,metal,0xb7c3c6)
  cover.patch(x,z,w-.033,d-.034,0x37393f,.214)
  const n=Math.round(w/.054)
  for(let j=1;j<n;j++)cover.post(x+w*(j/n-.5),z,.016,d-.027,.209,.232,metal,0xb9c2c4)
  for(const t of [-1,0,1])cover.post(x,z+t*d*.458,w,.018,.216,.238,metal,0xb3bfc0)
}

function lamp(s,x,z,h=6.112){
  const a=site(s.k,lowerGrid,s.y(x,z)),dark=0x414248
  a.post(x,z,.199,.227,.067,h,dark)
  a.post(x,z,.24,.269,.116,.462,0x676970)
  a.post(x,z,.114,.257,h-.741,h-.115,0xe9e6e2)
  for(const u of signs)a.post(x+.11*u,z,.035,.254,h-.761,h,dark)
  a.post(x,z,.259,.288,h-.102,h+.051,dark)
}

function bins(s,x,z){
  const a=site(s.k,lowerGrid,s.y(x,z))
  for(const j of signs){
    const v=z+j*.291
    a.post(x,v,.496,.544,.067,.923,0x484948)
    a.post(x,v,.503,.552,.847,.884,j<0?0x667f8a:0x919281)
    for(const u of signs){
      a.post(x+u*.251,v,.014,.389,.634,.786,0x27272c)
      a.post(x+u*.254,v,.015,.144,.336,.502,0xb8b8b6)
      for(let i=-2;i<=2;i++)a.post(x+u*.252,v+i*.089,.008,.012,.197,.312,0x313231)
    }
    a.post(x,v,.536,.581,.917,.989,0x4d4d50)
  }
}

function access(s,x,z){
  const a=site(s.k,lowerGrid,s.y(x,z)),w=1.636,d=1.314
  a.post(x,z,w,d,.132,.201,stone)
  a.patch(x,z,w-.074,d-.075,'ash',.204,0xc0bbb5)
  for(const j of signs){
    a.patch(x+j*.589,z,.08,.119,0x555455,.211)
    a.patch(x,z+j*.58,1.483,.026,metal,.208)
    a.patch(x+j*.344,z,.664,1.069,'granite',.214,0xe8e5da)
  }
}

function bed(s,u,v,w,d,type,r,phase=0){
  const {k}=s,t=s.y(u,v)+.136
  const a=site(k,lowerGrid,t)
  s.patch(u,v,w+.135,d+.163,'lawn',.166,0xaecc89)
  for(const j of signs){
    s.kerb([u-w/2-.052,v+j*d/2],[u+w/2+.061,v+j*d/2],.127,.073,.194,stone)
    s.kerb([u+w/2*j,v-d/2],[u+w/2*j,v+d/2],.136,.076,.197,stone)
    // The bed is planted only on the outside, leaving a dark square
    // around the trunk and the triangular braces.
    for(const h of [-1,0,1]){
      const x=u+w*.293*h,z=v+d*.39*j
      s.post(x,z,w*.301,d*.218,.133,.444,lime)
      s.patch(x,z,w*.303,d*.223,'hedge',.452,0xd8efab)
      flowers(s,x,z,w*.306,d*.246,.449,9,[0x54732a,0x799732,0x374f1d])
    }
  }
  if(type===1)floweringTree(a,u,v,r,phase)
  else a.tree(u,v,r,.576+phase*.023,type,.027)
  const belt=type===1?1.566:2.329
  column(a,u,v,.181,belt-.067,belt+.108,0x665440,9,.159)
  for(const i of signs)for(const j of signs){
    const x=u+1.057*i,z=v+1.069*j
    beam(k,s.q(x,z,.183),a.q(u+i*.09,v+j*.083,belt),.055,.066,0x306664)
    s.post(x,z,.091,.11,.168,.374,0x295e56)
  }
}

export function lawnGate(s){
  const {k}=s
  k.art.area('East Gate · oak screens and avenue lawn')
  s.stripe([681,13.12],[752,14.03],22,'granite',.093)
  const west=701.608,east=744.917
  const edge=x=>[7.545-.017*(x-711.501),22.381-.004*(x-711.501)]
  const [nw,sw]=edge(west),[ne,se]=edge(east)
  s.fill([[west,nw],[west,sw],[east,se],[east,ne]],'lawn',.178,0x90ab68)
  for(const [x,X] of [[nw,ne],[sw,se]])
    s.stripe([west,x],[east,X],.117,stone,.187)
  for(const x of [west,east])s.stripe([x,edge(x)[0]],[x,edge(x)[1]],.119,stone,.19)
  grating(s,708.336,15.586,.291,.495)
  grating(s,720.577,15.65,.349,.473)
  grating(s,708.612,21.42,.212,.398)
  grating(s,708.683,9.495,.193,.277)
  access(s,703.634,18.113)
  // Pale walk on both sides of the lawn. Darker stones run between
  // the two planted beds, perpendicular to the axis of the library.
  s.patch(718.24,27.52,65.129,10.123,'granite',.119,0xf2f1e9)
  s.patch(716.21,1.912,61.19,9.293,'granite',.113,0xeeeae0)
  s.patch(710.647,.182,3.811,14.266,'bridgeStone',.129,0xc5c0be)
  for(const j of signs){
    s.patch(710.649+j*1.688,.091,.092,14.228,'ash',.145,0x878386)
    s.patch(710.651+j*1.876,.091,.067,14.228,stone,.137)
  }
  // Individual species and pruning are estimates. Pink flowering crowns
  // flank the opening, with smaller braced trees in the central beds.
  for(const p of [
    [691.182,1.592,5.411,5.002,5,3.033],
    [701.417,1.804,6.555,5.889,1,1.191,.524],
    [714.082,.367,3.026,7.371,6,2.091,1.677],
    [721.381,-.723,6.819,7.627,5,3.362,2.3],
    [732.47,1.221,6.609,5.673,1,1.361,2.873],
    [743.416,.728,4.157,3.19,3,2.42],
    [690.818,29.378,5.193,4.667,5,2.573],
    [713.626,29.446,5.514,6.413,6,2.578,2.374],
    [720.091,29.409,6.281,5.941,5,3.601,.313],
    [731.866,29.602,5.684,5.526,6,2.544,.984],
    [742.488,29.469,5.669,5.772,3,2.895,.751]
  ])bed(s,...p)
  lamp(s,701.216,8.116)
  lamp(s,694.482,22.894)
  lamp(s,691.258,7.921)
  bins(s,693.876,23.204)
  bins(s,691.116,7.077)
  for(const x of [719.934,738.982])for(const z of [4.794,26.311])lamp(s,x,z,5.681)
  // Pale stone seats span the gaps in the front row of shrubs.
  for(const [x,z,w] of [[715.258,26.404,3.361],[716.699,3.747,2.76],[704.112,4.905,3.147]]){
    const seat=site(k,lowerGrid,s.y(x,z))
    seat.post(x,z,w,.747,.069,.475,0xb6afa5)
    seat.post(x,z,w+.063,.779,.467,.584,0xd1ccc4)
  }
  for(const u of [697.863,727.144])s.bench(u,5.319,pi,false)
  const origin=s.q(711.501,16.238,.181)
  k.passage('East lawn · inspection cover',origin,s.q(709.46,15.846,.181),
    s.q(707,16.345,.181),s.q(705.174,10.155,.181))
  k.passage('East lawn · to the gold screen',origin,
    s.q(719.064,15.614,.181),s.q(734.665,15.29,.181))
  k.passage('East lawn · crossing',origin,s.q(710.647,6.124,.129),
    s.q(710.649,-3.612,.129),s.q(711.7535,-7.308,.113))
  k.passage('East lawn · notices',origin,s.q(707.858,23.45,.119),s.q(704.329,31.411,.119))
  k.passage('East lawn · to the gallery',origin,s.q(707.858,23.45,.119),
    s.q(698.687,32.895,.135),s.q(698.687,37.05,.143))
  k.flush('East Gate · drained lawn, access cover and braced trees')
}
