// North court, VR 182, 190–192. Horizontal positions derived separately
// at the upper and lower paving datums. The broad stair faces the wave
// balconies of Staff Residence 5. Landing and rail dimensions are estimated.
import {Vector2,ShapeUtils} from 'three'
import {washLeft,washRight} from './service-bay.js'
import {westInset} from './duan-axis.js'
import {podium as top,storey,parapetTop,courtInset} from './north-levels.js'
import {signs,pi,smooth,site} from './site.js'
import {edge,volume,metal,concrete,frame,milk} from './envelope.js'
import {piercedPlan} from './slab.js'
import {beam} from './spatial.js'
import {groundcover} from './border.js'

const dark=0x38373f,ink=0x2d2a2d,porcelain=0xe4e4df,granite=0xc6c5c5,warm=0xb96e4d
// Three ten-line runs and a slightly shorter top run on the aerial
// image. The last riser in each group opens directly onto a landing.
export const flights=[10,10,10,9]
const x0=10.112,z0=5.446,wide=7.228,run=.312,landing=1.748
const end=z0-35*run-3*landing
const L=x0-wide/2,R=x0+wide/2,cheek=.694
function mainStair(l){
  const {k,q,post,patch,panel}=l
  const total=flights.reduce((n,i)=>n+i,0),base=.09,rise=(top-base)/total
  let first=0,z=z0
  const cut=-5.742,soffit=z=>z<cut?2.902:-.735
  const rail=(x,a,b,t,h,count)=>{
    // The dark carrier and reddish hardwood cap both stop at the landing.
    const dz=(b-a)*.019,dy=(h-t)*.019
    beam(k,q(x,a-dz,t+.937-dy),q(x,b+dz,h+.937+dy),.054,.071,0x38393b)
    beam(k,q(x,a-dz,t+.997-dy),q(x,b+dz,h+.997+dy),.105,.074,0x814641)
    beam(k,q(x,a-dz,t+1.032-dy),q(x,b+dz,h+1.032+dy),.073,.017,0xa86158)
    for(const j of [0,3,6,count-1]){
      const u=j/(count-1),y=t+(h-t)*u,v=a+(b-a)*u
      post(x,v,.044,.054,y-.079,y+.945,0x626366,0x898988)
      post(x-.023,v,.009,.048,y+.012,y+.926,0xb0acaf)
      post(x,v,.081,.098,y-.011,y+.032,0x636368)
    }
  }
  const steps=[q(x0,7.951,base)]
  post(x0,-8.153,wide+2*cheek+.18,4.772,2.821,2.918,0xe6e5df,milk,0,true)
  for(const x of [7.813,10.211,12.761])l.diffuser(x,-7.861,2.808,.192,.151,4.88,2.711,.75)
  const wall=(a,b,low,high)=>{
    if(a>cut&&b<cut){
      const at=low+(high-low)*(a-cut)/(a-b)
      wall(a,cut,low,at)
      wall(cut,b,at,high)
      return
    }
    const floor=soffit((a+b)/2)
    // Same continuous rake on the coping and its vertical stone below.
    for(const m of signs){
      const x=x0+m*(wide+cheek)*.5
      post(x,(a+b)/2,cheek,a-b+.003,floor,low-.092,dark,ink,0,true)
      const inner=x-m*(cheek/2+.006),outer=x+m*(cheek/2+.004)
      for(const side of [inner,outer]){
        const pts=[q(side,a,floor),q(side,b,floor),q(side,b,high),q(side,a,low)]
        k.art.put('courtStone',pts,[[a/4,-floor/4],[b/4,-floor/4],[b/4,-high/4],[a/4,-low/4]],0xffffff)
      }
      k.art.skin('courtStone',[q(inner,a,low),q(outer,a,low),q(outer,b,high),q(inner,b,high)],
        cheek,Math.hypot(b-a,high-low),0xdfdddb)
      for(const side of [inner,outer])beam(k,q(side,a,low),q(side,b,high),.012,.014,0x787579)
      for(const [v,y,sign] of [[a,low,1],[b,high,-1]]){
        if(sign===1&&a!==z0)continue
        panel([inner,v+sign*.004],[outer,v+sign*.004],floor,y,'courtStone')
      }
    }
  }
  for(const count of flights){
    const start=base+rise*first,h=start+rise*count,v=z-run*(count-1)
    const last=first+count===total
    for(let j=0;j<count;j++){
      const H=start+(j+1)*rise,lip=z-j*run,len=j+1===count?(last?.171:landing):run,u=lip-len/2
      const slab=(a,b)=>{
        const mid=(a+b)/2
        post(x0,mid,wide,a-b+.002,soffit(mid),H-.016,0xe1dedb,granite,0,mid<cut)
      }
      if(lip>cut&&lip-len<cut){slab(lip,cut);slab(cut,lip-len)}
      else slab(lip,lip-len)
      patch(x0,u,wide,len,'courtSteps',H)
      panel([L,lip+.004],[R,lip+.004],H-rise-.002,H,'courtSteps',0xf1f3f6)
      patch(x0,lip-.033,wide-.014,.013,0x9b978f,H+.003)
      patch(x0,lip-.06,wide-.014,.014,0xa9a39e,H+.003)
      panel([L,lip+.01],[R,lip+.01],H-.025,H-.008,0x786e6b)
    }
    steps.push(q(x0,z-.025,start+rise),q(x0,v-.052,h))
    for(const m of signs)rail(x0+m*1.229,z-.141,v-.141,start+rise,h,count)
    first+=count
    z=v-landing
  }
  // The stone cheeks maintain one slope across the landings.
  wall(z0,end,base+1.381,top+1.222)
  steps.push(q(x0,end-2.281,top),q(x0,-14.568,top+.012))
  k.passage('North court · four flights to Staff Residence 5',...steps)
  for(const m of signs){
    const x=x0+m*(wide+cheek*1.67)*.5
    post(x,end-.39,cheek*1.67,.865,top-.357,top+1.211,ink)
    panel([x-cheek*.835,end-.829],[x+cheek*.835,end-.829],top-.056,top+1.21,'courtStone')
    patch(x,end-.39,cheek*1.68,.868,'courtStone',top+1.222)
  }
}

// VR 191r and 190l show the two ends of the same long, changing
// profile. Run the plank texture across the upright, seat and sloping
// backrest with a single arc-length parameter. Taper to grass at the ends.
function bench(s,points,h,closed=true,width=.483,shop=false){
  const n=points.length
  const at=i=>points[closed?(i+n)%n:Math.max(0,Math.min(n-1,i))]
  const clockwise=!closed||points.reduce((v,[x,z],i)=>v+x*at(i+1)[1]-z*at(i+1)[0],0)>0
  const stations=points.map(([x,z,t=1],i)=>{
    const [a,b]=at(i-1),[u,v]=at(i+1),dist=Math.hypot(v-b,u-a)
    const dx=(b-v)/dist*(clockwise?1:-1),dz=(u-a)/dist*(clockwise?1:-1)
    const ring=(w,y)=>s.q(x+dx*w,z+dz*w,h+y)
    const rim=width+.133
    if(shop&&z< -5.076&&dx<.175&&dx>-.17&&dz>.94){
      // Straight, full-height teak cap beside the store's drain covers.
      // This edge has no projecting lower seat in VR 274b.
      return {p:[ring(0,-.073),ring(0,.782),ring(.14,.782),ring(.253,.782),ring(.319,.782)],
        bed:[x+dx*.312,z+dz*.312],inside:[dx,dz]}
    }
    return {p:[ring(0,-.073),ring(0,.415*t),ring(width,.415*t),ring(rim,.693*t),ring(rim+.058,.693*t)],
      bed:[x+dx*(rim+.049),z+dz*(rim+.049)],inside:[dx,dz]}
  })
  let length=0
  for(let i=0;i<(closed?n:n-1);i++){
    const j=(i+1)%n,a=stations[i].p,b=stations[j].p
    const d=s.k.dist(points[i],points[j])
    for(let m=0;m<4;m++){
      const pts=[a[m],b[m],b[m+1],a[m+1]]
      s.k.art.skin('benchSlats',pts,d,[.503,width,.319,.062][m],[0xc2c1c5,0xfffdfa,0xf6ded1,0xffeadf][m],length/1.36)
    }
    length+=d
  }
  return stations
}
function plantingLimit(s,bed,h){
  if(!s.k.indoorBed)return
  const span=i=>{
    const v=bed.map(p=>p[i]),a=Math.min(...v),b=Math.max(...v)
    return [(a+b)/2,b-a+.001]
  }
  const [x,w]=span(0),[z,d]=span(1)
  s.k.indoorBed(s,x,z,w,d,h)
}
function stake(s,x,z,y){
  for(let j=0;j<3;j++){
    const a=j*pi*2/3+.251
    beam(s.k,s.q(x+.764*Math.sin(a),z+.764*Math.cos(a),y-.045),s.q(x+Math.sin(a)*.049,z+Math.cos(a)*.049,y+2.182),.047,.047,0x695646)
  }
}
function planter(s,P,trees,b=.116,shop=false){
  const poly=smooth(P,5)
  const q=bench(s,poly,b,true,.426,shop)
  const bed=q.map(e=>e.bed)
  plantingLimit(s,bed,b+.663)
  s.base(bed,b-.072,b+.629,0x804328,0x3a5729)
  s.fill(bed,'hedge',b+.663,0xd1db86)
  for(const [i,{bed:[x,z],inside:[dx,dz]}] of q.entries()){
    groundcover(s,x+dx*.227,z+dz*.227,.489,.492,.387,7,b+.66)
    if(i%2===0)groundcover(s,x+dx*.553,z+dz*.553,.85,.812,.521,10,b+.652)
  }
  if(shop){
    for(let j=0;j<4;j++)groundcover(s,21.206,-4.774+j*.941,10.672,.934,.548,123,b+.642)
    groundcover(s,20.816,-.863,7.289,1.917,.48,186,b+.642)
  }
  for(const [i,[x,z,size,type=2]] of trees.entries()){
    s.tree(x,z,size,.63+i*.068,type,b+.641)
    if(size>2.26)stake(s,x,z,b+.624)
  }
}

function upperBench(s){
  const b=.126
  // The two older VR views only show the fronts of the seats. In the
  // college's later sculpture photo the back of the south island rolls
  // down to the parapet. A paved path separates the islands.
  function island(P,back){
    const edge=smooth(P,6,false)
    const strips=bench(s,edge,b,false,.512)
    const bed=strips.map(({bed},i)=>[...bed,b+.643*edge[i][2]]).concat(back)
    plantingLimit(s,bed,.773)
    const xy=bed.map(([x,z])=>[x,z])
    const triangles=ShapeUtils.triangulateShape(xy.map(([x,z])=>new Vector2(x,z)),[])
    const pts=bed.map(p=>s.q(...p))
    s.k.art.put('hedge',pts,xy.map(([x,z])=>[x/3,z/3]),0xd4d382,triangles)
    for(let i=0;i<bed.length;i++){
      const [x,z,h]=bed[i],j=(i+1)%bed.length,[u,v,y]=bed[j]
      s.k.quad(s.q(x,z,.065),s.q(u,v,.065),pts[j],pts[i],0x6c5439)
      if(i<strips.length){
        const [dx,dz]=strips[i].inside
        groundcover(s,x+.166*dx,z+.166*dz,.466,.431,.301,10,h-.044)
        if(i>4&&i+6<strips.length)groundcover(s,x+.42*dx,z+.42*dz,.682,.607,.419,8,h-.089)
      }else{
        const n=Math.max(1,Math.floor(s.k.dist([x,z],[u,v])/.36))
        for(let k=0;k<n;k++){
          const t=k/n
          groundcover(s,x+(u-x)*t,z+(v-z)*t,.548,.53,.411,6,h+(y-h)*t-.081)
        }
      }
    }
  }
  island([[17.817,-15.648,.079],[17.273,-17.115,1],[16.808,-18.912,1],
    [17.091,-20.218,1],[18.383,-21.509,1],[20.306,-22.665,1],[22.367,-23.562,1],
    [25.353,-23.073,1],[28.804,-21.624,1],[30.568,-19.226,1],[30.312,-17.867,.06]],
    [[28.164,-16.072,.237],[24.364,-15.313,.446],[21.04,-15.618,.418]])
  island([[41.187,-9.244,.06],[41.657,-6.564,1],[40.732,-4.188,1],[38.748,-1.402,1],
    [38.239,.126,1],[37.871,2.498,1],[36.619,2.238,1],[35.637,.225,1],
    [34.093,-2.137,1],[33.43,-3.974,1],[32.467,-4.813,.576],[31.782,-5.279,.061]],
    [[34.836,-4.376,.302],[38.204,-3.015,.446],[39.918,-6.671,.33]])
  // Low planting against the two retaining walls. It is separate from
  // the seating and leaves the square clear in front of the artwork.
  const wedge=[[15.144,-16.434],[18.394,-14.242],[23.521,-13.181],[25.777,-10.762],
    [28.821,-8.842],[28.659,-6.077],[15.023,-6.041]]
  plantingLimit(s,wedge,.22)
  s.base(wedge,.036,.204,0x5d5b43)
  s.fill(wedge,'hedge',.22,0xcdcd79)
  for(const [x,z,w,d] of [[20.729,-9.547,9.068,5.895],[25.318,-7.759,5.376,2.866],
      [16.678,-13.956,2.378,3.849]])groundcover(s,x,z,w,d,.541,Math.floor(3.01*w*d),.217)
  for(const [x,z,size,h] of [[20.485,-18.903,2.042,.59],[23.342,-18.456,1.941,.587],
      [36.979,-.272,1.717,.513],[39.481,-3.694,1.894,.542],[15.697,-9.346,2.208,.226]]){
    s.tree(x,z,size,.726,5,h)
    stake(s,x,z,h)
  }
  lamp(s,18.217,-17.797,.716)
  lamp(s,32.992,-4.25,.36)
  lamp(s,40.653,-6.287,.635)
  for(const x of [19.097,23.596,28.11]){
    s.post(x,-7.344,.041,.055,.183,1.714,0x525459)
    for(const dir of signs){
      s.post(x+dir*.116,-7.344,.242,.045,1.604,1.683,metal)
      s.post(x+dir*.229,-7.344,.136,.142,1.65,1.853,0xedeadf)
    }
  }
}

function lamp(s,x,z,y=.112,extra=0){
  s.post(x,z,.207,.199,y-.011,y+2.108,0xacaeb2)
  for(const i of signs)for(const j of signs){
    s.post(x+.079*i,z+.075*j,.049,.053,y+2.081,y+4.142+extra,0xadb1b6)
  }
  s.post(x,z,.064,.073,y+2.089,y+4.113+extra,0x494a4d)
  s.post(x,z,.216,.224,y+3.965+extra,y+4.19+extra,0xbbbdbe)
  s.post(x,z,.23,.236,y-.021,y+.185,0x565352)
}

export function courtFrame(f){
  return site(f.k,[...f.p(-courtInset,0),f.angle],f.y(0,0))
}
export function courtPlanting(s,l,west){
  // Raised planters flare round the foot of each stair cheek.
  planter(l,[[-6.821,-5.781],[4.792,-5.956],[5.26,4.47],[2.171,4.338],[-1.138,2.84],
    [-4.746,2.794],[-9.012,3.127],[-12.718,1.241],[-13.093,-4.331]],[[-3.261,.987,2.49],[-11.24,-.296,1.832]])
  planter(l,[[14.768,-5.559],[16.272,-5.559],[19.116,-5.559],[22.944,-5.559],[25.967,-5.559],
    [26.753,-5.546],[27.098,-4.053],[27.023,-2.133],[26.415,.09],[23.813,1.484],
    [19.983,2.096],[17.826,2.622],[14.706,4.879],[14.559,.27]],
    [[16.966,-1.108,2.611],[22.463,-1.724,2.136,5]],.126,true)
  planter(l,[[25.028,16.497],[25.514,12.835],[25.692,8.788],[25.746,6.927],[27.177,6.351],
    [29.022,6.527],[29.118,13.783],[28.788,16.393],[27.623,17.341]],
    [[27.741,8.131,1.635,5],[26.868,14.965,1.136,5]])
  planter(west,[[-31.568,-5.721],[-31.286,10.713],[-28.986,8.717],[-27.979,-1.125],[-29.166,-4.842]],
    [[-29.706,1.133,2.584],[-29.654,6.61,1.966]])
  planter(l,[[15.181,23.436],[20.468,20.978],[26.496,20.531],[27.998,23.105],[22.914,23.649],
    [18.937,24.351]],[[18.344,23.176,2.264],[23.734,22.035,2.178,5]])
  planter(l,[[6.291,31.984],[6.842,29.929],[8.331,29.164],[10.848,29.202],[11.558,31.778]],
    [[8.97,30.381,.923,5]])
  planter(west,[[-32.052,29.678],[-29.013,25.806],[-25.376,24.119],[-20.617,25.669],[-18.029,30.266],
    [-22.83,31.313],[-30.91,31.367]],[[-26.682,27.682,2.528],[-21.019,28.552,1.615]])
  // Taller corner lamp between the stair and the shop fascia, 192f.
  lamp(l,16.817,2.378,.112,1.064)
  for(const [x,z] of [[-2.444,3.366],[27.386,15.431],[-27.232,3.294],
    [19.168,22.649],[24.048,-.993],[-25.66,24.746]])lamp(x< -20?west:l,x,z)
  upperBench(s)
}

// Deep shade under the upper walk. The solid service bays have black
// transoms and a low kick plate. Real openings use separate clear glass.
export function arcadeGlass(e,y,Y){
  const w=e.w,n=Math.max(1,Math.round(w/1.343)),m=w/n
  e.panel(.011,w-.009,y,Y,0x292832,.087)
  for(let j=0;j<n;j++){
    const u=j*m,v=u+m
    const tint=[0x484752,0x545360,0x424552,0x434b59][j%4]
    e.pane(u+.057,v-.041,y+.24,Y-.492,tint,.107)
    e.pane(u+.051,v-.043,Y-.413,Y-.073,0x41424c,.103)
    e.bar(u,u+.069,y-.037,Y,0x343035,.084,.087)
    if(j%3===1){
      e.panel(u+.132,u+.183,1.013,1.712,0x9b938b,.188)
      e.panel(u+.171,u+.204,1.046,1.701,0x938d8a,.199)
    }
  }
  for(const h of [y+.19,Y-.485,Y-.04])e.bar(.01,w-.015,h,h+.057,0x3c383b,.107,.061)
  e.bar(.019,w-.018,y-.11,y+.04,0x555051,.147,.062)
}
function facade(l,a,b,options={}){
  const e=edge(l,a,b),w=e.w
  // The upper dark stone parapet, narrow white fascia and shaded
  // glazing under it are continuous around both sides of the courtyard.
  e.panel(.029,w-.04,.03,top-.006,'basalt',.034)
  if(w>2.1)arcadeGlass(e,.179,3.013)
  e.bar(.019,w-.018,3.081,3.668,porcelain,2.155,-.034,milk,true)
  if(options.recess){
    e.bar(.012,w-.011,3.624,top-.052,ink,2.16,-.023,0xbeb9b7,true)
    e.l.patch(w*.5,1.121,w-.05,2.323,'northPavers',top)
    e.bar(.012,w-.011,top-.053,parapetTop,ink,.324,1.817,dark,true)
    e.panel(.02,w-.02,top+.012,parapetTop-.008,'basalt',1.797)
  }else if(options.above){
    // The return under A supports its study room. Stop the parapet
    // at the room outline instead of punching up through the desks.
    const [a,b]=options.above
    e.bar(.012,w-.011,3.624,storey-.091,ink,2.16,-.023,dark,true)
    e.bar(a,b,storey-.102,parapetTop,ink,2.16,-.023,dark)
    e.panel(a,b,3.657,parapetTop-.003,'basalt',2.163)
    if(a>.019)e.panel(.02,a,3.657,storey-.106,'basalt',2.163)
    if(b<w-.019)e.panel(b,w-.02,3.657,storey-.106,'basalt',2.163)
  }else e.bar(.012,w-.011,3.624,parapetTop,ink,2.16,-.023,dark,true)
  if(!options.above)e.panel(.02,w-.02,3.657,parapetTop-.003,'basalt',2.163)
  e.panel(.032,w-.03,3.087,3.621,'porcelain',2.142)
  if(!options.open){
    const n=Math.ceil(w/7.5)
    for(let i=0;i<=n;i++){
      const x=.29+(w-.58)*i/n
      e.bar(x-.204,x+.205,.017,3.169,0x615d5d,.512,1.554)
      e.l.diffuser(x,1.242,3.064,.168,.171,4.751,3.032,.35)
    }
  }
  return e
}
// A narrow-strip field comes down both sides of the steps. Borders are
// cut into the darker field so that neither paving overlaps the other.
function plazaPaving(s,l){
  const left=-35.827+courtInset,right=31.955,front=34.17,back=-11.782
  const terraces=[
    [[left,6.411],[-12.2,6.411],[-6.93,8.43],[-.76,8.46],[3.671,8.248],[5.244,9.753],
      [6.887,10.512],[9.721,11.217],[12.933,10.036],[14.759,10.412],[17.526,12.083],[20.795,10.362],
      [23.766,7.919],[26.531,6.326],[right,6.326]],
    [[left,21.77],[-15.64,21.77],[-6.412,20.319],[4.16,22.49],[7.984,20.368],
      [10.528,19.293],[12.279,19.059],[14.048,19.608],[16.473,22.596],[21.653,24.433],[right,22.836]]
  ]
  const [a,b]=terraces
  l.fill([[left,back],...a,[right,back]],'courtEdge',.09)
  l.fill([...a,...b.slice().reverse()],'courtPavers',.09)
  l.fill([[left,front],...b,[right,front]],'courtEdge',.09)
  for(const P of terraces)l.path(P,.023,0x98918d,.095)
  // Expansion joint at the west edge of the stair. Bronze tones in the
  // two inset maintenance covers, flush so that the bike can cross.
  for(const x of [3.686,-12.278,27.714]){
    l.patch(x,10.912,.038,40.553,0x79716b,.099)
    l.patch(x+.032,10.912,.017,40.541,0xb1a69f,.097)
  }
  for(const [x,z] of [[-4.437,19.736],[-19.836,12.366],[19.793,15.709]]){
    l.patch(x,z,1.012,1.007,0x94918c,.096)
    l.patch(x,z,.975,.972,'granite',.102,0xe0daca)
    for(const i of signs)l.patch(x+.376*i,z,.042,.104,0x6a6662,.106)
  }
  const east=[[1.316,-26.881],[2.574,-25.036],[4.281,-22.941],[4.437,-19.115],[1.326,-15.211],[1.326,-10.336]]
  const west=[[-24.337,-10.412],[-24.337,-16.598],[-1.841,-16.658],[-1.846,-26.881]]
  s.fill([...smooth(east,5,false),...west],'northEdge',.139)
  s.path(smooth(east,5,false),.046,0x726b67,.143)
  for(const x of [1.271,8.174,15.524,34.512,42.737]){
    const last=x>30
    s.patch(x,last?8.647:-17.791,.023,last?26.335:14.814,0x756e70,.135)
  }
  const curve=smooth([[48.625,18.411],[46.016,16.847],[43.227,15.907],[39.651,17.993],[37.33,20.934],[33.768,22.941]],5,false)
  s.fill([...curve,[48.556,22.926]],'northEdge',.136)
  s.path(curve,.034,0x746c6a,.14)
}
// The valley corridor returns above the laundry passage. In 192b
// the stone frame and light soffit belong to two different floors.
function galleryTurn(s,f,l){
  const e=edge(l,[15.692,26.637],[10.922,26.637])
  const w=e.w
  e.bar(-.023,w+.011,3.548,top+.883,ink,7.596,-7.53,concrete,true)
  e.panel(.001,w+.02,3.561,top+.873,'courtStone',.118)
  e.bar(.178,w-.107,2.945,3.552,porcelain,7.72,-7.649,milk,true)
  e.bar(.022,.938,.009,9.994,ink,.566,-.395)
  e.panel(.01,.947,.028,10.002,'courtStone',.191)
  e.bar(w-.36,w+.015,6.212,10.128,ink,.364,-.227)
  e.bar(.014,w-.014,8.992,10.123,ink,.493,-.361,milk,true)
  e.panel(.009,w-.019,9.017,10.136,'courtStone',.167)
  e.panel(w-.381,w+.029,6.342,10.141,'courtStone',.165)
  e.bar(.751,w-.209,8.901,9.018,0xdbd7d2,1.586,-1.59,milk,true)
  e.bar(.922,w-.074,6.15,6.383,dark,.322,-.211)
  l.post(13.558,30.454,5.451,7.877,9.863,10.11,0x504f55,milk,0,true)
  l.patch(13.571,30.458,5.454,7.882,'sedum',10.128)
  for(const x of [11.11,15.159]){
    l.post(x,33.776,.513,.427,5.727,10.032,0x46434a)
    l.post(x,30.203,.184,7.082,5.707,6.472,0x4b4851)
  }
  f.rail([10.95,26.836],[10.95,34.036],.798,1.092,metal,1.728)
  // Slender struts and the row of short roof bars above the B1 entry.
  for(let j=0;j<8;j++){
    const u=.897+j*.506
    e.bar(u,u+.038,3.592,3.636,metal,1.196,.046)
    if(j%3===1)e.bar(u,u+.043,3.633,3.728,metal,.094,.052)
  }
  for(const i of [1.655,3.713])for(const j of [1.422,4.423]){
    e.l.post(i,-j,.137,.133,2.904,2.957,0xfcf6de,milk,0,true)
    e.l.diffuser(i,-j,2.892,.147,.146,3.029,2.728,.364)
  }
  // Close the side facing the stair. Keep the corner itself open
  // between the sill and the upper beam as it is in VR 192.
  const side=edge(l,[10.96,26.63],[10.96,34.05])
  side.bar(.019,side.w-.008,3.657,6.518,ink,.336,-.307)
  side.panel(.011,side.w-.018,3.562,6.557,'courtStone',.053)
  side.bar(.015,side.w-.018,9.117,10.167,ink,.441,-.32)
  side.panel(.019,side.w-.02,9.121,10.179,'courtStone',.135)
  const turn=edge(s,[25.193,26.627],[11.421,26.627])
  turn.bar(.017,turn.w,.329,1.285,0x31313a,.294,-.265)
  turn.panel(.029,turn.w,.316,1.317,'basalt',.05)
  s.post(18.257,30.48,14.12,7.932,4.238,4.619,0x69686b,0xb0b3b2,0,true)
  s.patch(18.257,30.481,14.119,7.907,'sedum',4.632)
  s.rail([6.923,26.794],[25.272,26.794],4.612,1.039)
  f.rail([11.042,26.794],[11.042,34.491],4.614,1.039)
}

export function plazaDeck(k,s,l,wells=[]){
  const up=courtFrame(s),low=courtFrame(l),u=x=>x-courtInset
  // Independent perimeter coordinates avoid filling the light court
  // with a single slab. Edge of the upper walk is a full floor higher.
  const west=[[-130.84-westInset,15.84],[-70.4-westInset,43.13],[-35.817,43.13],
    [-35.817,33.06],[-67.42,33.06],[-67.42,9.52],[-35.817,9.52],[-35.817,-10.347],[-67.72-westInset,-44.83],[-114.863-westInset,-1.288]]
  const east=[[u(31.901),-10.287],[u(31.901),26.687],[u(15.617),26.687],[u(15.617),34.106],[4.089,34.106],
    [4.089,44.27],[67.19,44.27],[70.373,41.972],[70.38,36.178],[85.888,43.576],[93.769,27.43],[96.006,26.403],[95.83,16.88],[95.93,-14.79],
    [102.25,-22.12],[102.7,-47.38],[36.74,-56],[-5.29,-57.69],[-5.29,-10.287]]
  const back=[[-35.817,-10.347],[-5.29,-10.287],[-5.29,-58.223],[-52.01,-41.46],[-67.72-westInset,-44.83]]
  const notch=11.873
  for(const P of [west,east,back]){
    // Clip a rectangular notch in the rear ledge at the head of the flight.
    if(P===east)P.push(...[[L-.26,-10.287],[L-.26,-notch],[R+.26,-notch],[R+.26,-10.287],
      [16.116,-10.287],[16.116,-20.394],[30.276,-20.394],[30.276,-10.287]].map(([x,z])=>[u(x),z]))
    if(P===east&&wells.length){
      const holes=wells.map(r=>r.map(s.uv))
      // A solid upper block would bridge the return stair in C and
      // obstruct the daylight well outside CB105.
      // Keep the B1 floor above the small garden seen through the
      // waiting-room doors, but do not fill its B2 headroom.
      const garden=P.slice()
      garden.splice(5,0,[4.089,37.718],[12.794,37.718],[12.794,43.832],[4.089,43.832])
      s.base(garden,-22.441,-6.315,ink,ink)
      s.post(8.4415,40.775,8.705,6.114,-6.513,-6.315,0xe6e1d5,ink,0,true)
      // The first edge contains a real opening onto the salon and the
      // short return beyond the market. Stop the backing at its jamb.
      s.panel([u(31.901),6.132],P[1],-6.327,-.582,ink)
      for(let i=1;i<P.length;i++){
        // B1's south corridor is open towards the street window. Do not
        // draw blank backing through the entrance or behind that window.
        if(i===3||i===5)continue
        s.panel(P[i],P[(i+1)%P.length],-6.327,-.582,ink)
      }
      s.panel(P[5],[6.303,44.27],-6.327,-.582,ink)
      // Keep the original corridor window and a separate clear opening
      // in the A wing that looks across at Diligentia and Muse.
      s.panel([16.62,44.27],[washLeft,44.27],-6.327,-.582,ink)
      s.panel([washRight,44.27],P[6],-6.327,-.582,ink)
      piercedPlan({...s,landscaped:true},P,holes,.124,'northPavers',.712,ink)
    }else{
      s.base(P,-14.368,0,ink,0xb4b0ae)
      s.fill(P,'northPavers',.124)
    }
  }
  s.patch(-81.5,11,22.72,25.8,'northPavers',.132)
  l.post(-1.936,11.193,67.787,45.969,-7.16,-.071,0x797a77)
  plazaPaving(up,low)
  low.post(x0,-10.479,wide+1.395,6.313,-5.15,.036,0x6c6c6b)
  // Public room behind the western glazing. The short returns retain
  // their solid backs. The long centre span has a genuine threshold.
  facade(l,[-35.763,34.081],[-35.763,33.041],{open:true,recess:true})
  facade(l,[-35.763,9.542],[-35.763,-10.271],{open:true,recess:true})
  facade(l,[-35.744,-10.267],[u(L)-cheek,-10.267])
  facade(low,[31.872,6.119],[31.872,26.632],{open:true,above:[.014,19.134]})
  facade(low,[31.864,26.642],[15.571,26.642],{above:[4.339,16.247]})
  facade(low,[15.60,26.671],[15.60,31.858],{open:true})
  // Grass roof inside the lower corner of the orange residence. The
  // elevated promenade is protected on both sides of the opening.
  for(const [x,z,w,d] of [[16.876,30.45,16.334,7.14],[-35.759,35.447,41.212,1.784],[-7.463,35.447,8.488,1.784]]){
    s.post(x,z,w,d,.125,.281,0x66574c)
    s.patch(x,z,w-.086,d-.08,'sedum',.308)
  }
  mainStair(low)
  const strip=edge(l,[u(10.842),34.028],[-4.085,34.028])
  strip.bar(0,strip.w,.016,3.652,0x737779,.268,-.243)
  arcadeGlass(strip,.152,3.193)
  strip.panel(.033,strip.w-.03,3.232,top-.017,'basalt',.114)
  strip.bar(.01,strip.w,3.181,3.714,milk,1.306,-.211,milk,true)
  strip.bar(.01,strip.w,3.711,parapetTop-.265,dark,1.321,-.203,ink,true)
  strip.panel(.012,strip.w-.01,3.731,parapetTop-.261,'basalt',1.132)
  for(let j=0;j<3;j++){
    const u=1.123+j*4.34
    strip.bar(u-.312,u+.309,.09,3.21,0x474850,.786,.305)
    strip.panel(u-.314,u+.312,.114,3.215,'basalt',1.106)
  }
  for(let i=0;i<6;i++)strip.l.diffuser(.751+i*1.84,.519,3.158,.172,.166,3.779,3.098,.47)
  const fascia=edge(s,[-4.091,34.133],[-35.618,34.133])
  fascia.bar(.03,fascia.w,-.731,1.163,ink,.597,-.328)
  fascia.panel(.079,fascia.w,-.673,1.172,'basalt',.293)
  const hat=edge(s,[27.546,34.607],[-35.628,34.607])
  hat.bar(.098,hat.w-.109,4.389,5.363,ink,.503,-.361,ink,true)
  hat.panel(.102,hat.w-.11,4.388,5.373,'basalt',.164)
  for(let i=0;i<5;i++){
    const x=4.512-8.754*i
    for(const dx of [-.423,.419])s.post(x+dx,34.89,.36,.445,.866,4.76,0x484651)
  }
  s.rail([-35.617,34.792],[27.612,34.792],5.392,.976,metal,2.124)
  galleryTurn(s,up,low)
  // North wing seen from the head of the stair; low floral strip at the entrance.
  const depth=notch+end-.123
  up.post(x0,-notch+depth/2,wide+.021,depth+.03,-.61,.104,concrete)
  up.patch(x0,-notch+depth/2,wide+.111,depth+.04,'northPavers',.124)
  k.passage('Minerva · north edge of the light court',
    up.q(x0,-14.147,.14),up.q(11.71,-24.57,.141),up.q(14.471,-31.063,.141))
  k.passage('North court · arcade to the foot of the stair',
    l.q(-27.723,16.934,.099),l.q(-8.33,13.71,.095),low.q(x0,14.642,.1),low.q(x0,7.759,.097))
}
