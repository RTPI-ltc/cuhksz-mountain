// College Stop approach, VR 188. B3 and B1 are stacked. The door and
// car offsets are inferred. The first floor lobby draws on the Minerva
// room photographs, not a measured plan of the lift core.
import {upperHealth,b2Level} from './upper-health.js'
import {arc,rectCorners,site} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {passengerLift} from './lift.js'
import {partition,room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {pierced} from './slab.js'
import {column,downlight} from './spatial.js'

export const b3Level=84.071
const x=-13.71,z=37.517
export const northOpening=[x-1.504,x+1.504,z-2.678,z+.217]
const cream=0xeae7dd,gold=0xd89b2d,stone=0x525054

function halo(s,u,v,h){
  downlight(s,u,v,h,.478,4.74,h-.24,.743)
}
function board(s,u,v,rot,label,line){
  const f=room(s,u,v,rot),e=edge(f,[-1.647,0],[1.647,0])
  e.bar(.01,3.282,.789,2.313,frame,.129,-.071)
  e.sign(.063,3.232,1.873,2.263,label,'',{bg:'#3f544e',fg:'#fffedd'},.085)
  e.sign(.063,3.232,1.242,1.843,line,'',{bg:'#f5e8c6',fg:'#343d3c'},.085)
  e.sign(.063,3.232,.834,1.22,'B3  书院站     B2  社康站     B1  下沉广场     1F  书院','',{bg:'#f7f4e8',fg:'#434844'},.085)
  for(const t of [-1.492,1.492]){
    f.post(t,0,.055,.081,0,1.921,metal)
    f.post(t,0,.129,.665,0,.093,frame)
  }
}
function pot(s,u,v){
  column(s,u,v,.225,.008,.731,milk,12,.346)
  s.base(arc(u,v,.315,.315,0,Math.PI*2,10),.719,.732,0x5f5340)
  for(let i=0;i<14;i++){
    const a=i*2.399,r=.247+.036*(i%6),h=1.878-.114*(i%5)
    const p=(d,w,y)=>s.q(u+Math.sin(a)*d+Math.cos(a)*w,v+Math.cos(a)*d-Math.sin(a)*w,y)
    s.k.quad(p(.044,0,.721),p(r*.63,-.087,h-.31),p(r,0,h),p(r*.73,.102,h-.33),[0x537e35,0x749139,0x54723b][i%3])
  }
}
function lobbyTrim(b3,b1){
  // The two exit directions change at the west end of the gallery.
  // These panels explain the route inside the model. They do not
  // reproduce a photographed directory.
  const west=edge(b1,[-23.603,43.412],[-23.603,34.289])
  const east=edge(b1,[-4.542,34.322],[-4.542,43.41])
  const back=edge(b1,[-4.537,43.436],[-23.595,43.436])
  for(const e of [west,back,east]){
    e.panel(.017,e.w-.01,.032,3.795,'porcelain',.021,0xe6e4df)
    e.bar(.016,e.w-.009,0,.144,0x595655,.06,-.016)
    e.panel(.011,e.w-.017,3.391,3.596,'louver',.029,0x57565a)
    e.bar(.002,e.w-.012,3.633,3.796,cream,.151,-.041,cream,true)
    const n=Math.round(e.w/1.124)
    for(let i=1;i<n;i++){
      const v=e.w*i/n
      e.panel(v,v+.011,.142,3.385,0x989894,.03)
    }
  }
  const trim=0x4e4f4d
  west.bar(2.592,6.856,1.167,2.278,trim,.068,.041)
  west.sign(2.625,6.821,1.201,2.246,'东南西北风　→','B1　下沉广场　/　SUNKEN COURT',
    {bg:'#385445',fg:'#fff8e1'},.123)
  for(const f of [west,east]){
    f.panel(6.949,8.565,.309,3.149,'ash',.089,0xad9c8d)
    f.panel(.432,2.416,.309,3.149,'ash',.089,0xad9c8d)
    const bottom=f===west?1.867:1.074
    for(const v of [1.443,7.751])f.sign(v-.676,v+.676,bottom,bottom+1.236,'B1','',{fg:'#fcf5dd',font:'700'},.105)
  }
  for(const [u,v] of [[-21.006,36.21],[-21.006,39.394],[-21.006,42.174],[-7.068,37.079],[-7.068,40.283]]){
    b1.diffuser(u,v,3.811,.321,.379,4.909,3.86,.634)
    b1.post(u,v,.426,.421,3.827,3.891,trim)
  }
  for(const u of [-22.342,-19.684,-9.621,-6.166])b1.patch(u,38.822,.118,9.167,'granite',.011,0x918e8f)
  for(const v of [38.174,40.686])b1.patch(-14.036,v,19.103,.102,'granite',.016,0xa6a5a5)
  for(const v of [35.792,42.781])pot(b1,-22.897,v)
  for(const [u,dir] of [[-17.236,1],[-8.869,-1]]){
    const pos=u+dir*.157
    for(const [y,h] of [[.036,.164],[3.032,3.131]])b3.panel([pos,43.921],[pos,49.742],y,h,0x39383a)
    for(let i=0;i<6;i++){
      const v=44.42+i*.966
      b3.post(u+dir*.179,v,.036,.047,.175,3.037,0x585960)
    }
    b3.patch(u+dir*.582,46.768,.139,5.842,'granite',.012,0x7a777a)
  }
  const returnWall=edge(b3,[-8.955,34.662],[-8.955,43.658])
  returnWall.panel(.18,8.782,.014,.211,trim,.063)
  returnWall.sign(1.894,6.629,1.293,2.142,'书院站　→','B3　COLLEGE BUS STATION',
    {bg:'#43484d',fg:'#fbf5df'},.091)
  for(const u of [-21.018,-17.915,-9.464])b3.patch(u,39.176,.135,9.145,'granite',.017,0x88868a)
  for(const v of [38.384,40.746])b3.patch(-15.183,v,12.467,.119,'granite',.014,0x858385)
}
export function northLift(k,upper,plaza,grid){
  const b3=site(k,grid,b3Level),b1=room(plaza,0,0,0,.09),one=room(upper,0,0,0,.141)
  const panes=[]
  // Check the whole lobby on each terrain bake, including the corners
  // outside the approach centre line and the edge behind the side plant.
  k.region?.(b3,[[-21.55,34.48],[-21.55,43.821],[-17.122,43.821],[-17.122,49.741],
    [-8.979,49.741],[-8.979,34.48]],[],0)
  k.region?.(b1,rectCorners(-14.026,38.938,19.612,9.735),[],0)
  k.region?.(one,rectCorners(-14.94,39.21,11.144,8.033),[],0)
  // The dark portal under the upper promenade shares its right wall
  // with the broad street stair. The lobby widens on the left inside.
  b3.post(-15.207,39.025,12.89,9.75,-1.281,-.028,stone)
  b3.patch(-15.207,39.025,12.883,9.731,'banded',0)
  b3.post(-15.167,34.337,12.906,.24,-.35,7.65,cream)
  for(const [u,dir] of [[-21.598,1],[-8.869,-1]]){
    b3.post(u,39.14,.146,9.43,-.33,3.193,stone)
    b3.panel([u+.089*dir,34.61],[u+.089*dir,43.78],.019,3.153,'basalt')
  }
  b3.post(-19.395,43.782,4.55,.177,-.237,3.29,stone)
  b3.post(-13.011,46.769,8.525,5.905,-1.17,-.029,stone)
  b3.patch(-13.011,46.769,8.525,5.905,'banded',0)
  b3.post(-13.011,46.803,8.502,5.96,3.18,3.709,stone,stone,0,true)
  for(const [u,i] of [[-17.236,1],[-8.869,-1]]){
    b3.post(u,46.796,.237,6.04,-.16,3.61,stone)
    b3.panel([u+.137*i,43.832],[u+.137*i,49.716],.092,3.162,'basalt')
    for(const z of [45.08,48.463]){
      b3.diffuser(u+2.117*i,z,3.166,.919,.127,4.158,3.158,.817)
      b3.post(u+.286*i,z,.216,.225,-.024,.814,frame,milk)
    }
  }
  const arrow=edge(b3,[-17.078,49.627],[-17.078,43.939])
  arrow.sign(.731,4.983,1.19,2.103,'厚含書院　B3','MINERVA COLLEGE',{fg:'#f7f7ee',bg:'#3b424b'},.083)
  const opening=[northOpening]
  pierced(b3,-15.202,39.062,12.89,9.67,3.189,3.543,cream,stone,opening)
  pierced(b1,-14.026,38.938,19.662,9.768,-.472,-.019,0xc5c7c6,0xc8bcae,opening)
  const [a,b,,c]=northOpening
  for(const [l,r,t] of [[-23.846,a,34.067],[b,-4.21,34.067],[a,b,c]])
    b1.patch((l+r)/2,(t+43.781)/2,r-l,43.781-t,'porcelain',0)
  // The east wall and south wall prevent a walk into the level behind
  // the white street elevation. The B1 exit opens on the court side.
  // B1 keeps its own suspended ceiling below the upper deck.
  pierced(b1,-14.026,38.938,19.653,9.756,3.872,4.963,cream,stone,opening)
  b1.post(-14.071,43.593,19.77,.246,-.01,3.897,cream)
  b1.post(-4.41,38.898,.224,9.811,-.01,3.882,cream)
  b1.post(-23.71,39.184,.173,10.053,-.017,3.926,stone)
  const facade=edge(b1,[-4.233,34.149],[-23.749,34.149])
  for(const [lo,hi] of [[0,7.517],[11.371,19.468]]){
    facade.bar(lo,hi,3.165,4.965,stone,.256,-.089)
    facade.panel(lo,hi,3.12,3.675,'porcelain',.172)
  }
  partition(b1,panes,[-15.594,34.159],[-23.744,34.159],3.172,[[5.325,2.062,'']],false)
  partition(b1,panes,[-4.217,34.159],[-11.766,34.159],3.172,[[3.636,2.482,'']],false)
  facade.sign(15.643,17.323,2.562,2.949,'B1　电梯厅','',{fg:'#ffefce',bg:'#364941'},.123)
  for(const [f,H] of [[b3,3.183],[b1,3.839],[one,4.547]]){
    const base=f===b3,top=f===one
    const wall=edge(f,[x-3.39,z+.044],[x+3.39,z+.044])
    for(const [l,r] of [[.005,1.916],[4.867,6.777]]){
      wall.bar(l,r,-.012,H,base?stone:gold,.322,-.322)
      wall.panel(l,r,.028,.156,frame,.014)
    }
    wall.bar(1.9,4.887,2.638,H,base?stone:gold,.289,-.272)
    for(const sign of [-1,1])f.post(x+sign*3.304,35.934,.18,3.087,.006,H,base?stone:cream)
    for(const p of [-19.19,-16.447,-13.635,-10.919]){
      if(top&&p===-19.19)continue
      for(const t of [38.941,41.91]){
        if(top)halo(f,p,t,H)
        else f.diffuser(p,t,H-.045,base?.913:.521,.236,4.87,H-.064,base?.98:.76)
      }
    }
    wall.sign(.077,1.78,1.266,1.906,base?'B3　厚含書院':top?'1F　厚含書院':'B1　下沉广场',
      base?'MINERVA COLLEGE':top?'MINERVA COLLEGE':'SUNKEN COURT',{fg:'#fffcf0',bg:'#353b40'},.058)
    wall.sign(4.962,6.666,1.291,1.871,base?'B1　餐厅 ↑':top?'B1　餐厅 ↓':'←　东南西北风','',
      {fg:'#3b3c37',bg:'#fff1cf'},.046)
  }
  lobbyTrim(b3,b1)
  const corridor=edge(b3,[-21.472,43.732],[-21.472,34.455])
  corridor.sign(1.339,6.492,1.024,2.195,'厚含書院　B3','MINERVA COLLEGE',{fg:'#f5f1e3',bg:'#475055'},.152)
  const route=edge(b1,[-6.041,43.39],[-22.116,43.39])
  route.sign(5.481,10.471,1.306,2.29,'东南西北风　→','B1　下沉广场',{fg:'#faffee',bg:'#455752'},.191)
  board(b3,-19.247,35.85,.04,'厚含書院 · MINERVA','↑　乘梯至 B1　东南西北风')
  board(b1,-8.016,42.809,Math.PI,'B1　书院生活','←　天猫校园　　　东南西北风　→')
  // Upper lobby: yellow wall returns, a glass corner, circular ceiling
  // lights and a free-standing notice board (Minerva, 生活空间).
  one.post(-14.94,39.21,11.206,8.151,4.557,4.659,cream,cream,0,true)
  partition(one,panes,[-9.421,43.136],[-9.421,35.148],4.459,[[2.762,2.404,'']],false,2.625)
  partition(one,panes,[-20.501,35.152],[-20.501,43.158],4.459,[[4.881,2.323,'']],false,2.626)
  partition(one,panes,[-20.511,43.157],[-9.406,43.157],4.493,[],false,2.643)
  one.post(-14.917,43.114,11.218,.183,.006,.614,gold)
  board(one,-19.987,37.234,-Math.PI/2,'厚含書院 · MINERVA','书院活动　/　Student Life')
  for(const f of [b3,b1,one]){
    pot(f,-17.526,37.704)
    pot(f,-10.284,42.282)
  }
  k.flush('Minerva · B3 vestibule, B1 gallery and yellow lift lobby')
  entranceGlass(k,panes,'Minerva · lift lobby glazing')
  const lift=passengerLift(b3,x,z,0,'Minerva',[
    ['B3',0,'书院站'],['B2',b2Level-b3Level,'社康站'],
    ['B1',b1.y(0,0)-b3Level,'下沉广场'],['1F',one.y(0,0)-b3Level,'厚含书院']],'厚含书院')
  // Preserve the B3 ↔ B1 shortcut for dining. The stop table itself
  // stays in elevation order as required by the shaft and cab geometry.
  lift.menu=['B3','B1','1F','B2']
  upperHealth(site(k,grid,b2Level),lift,northOpening)
  const via=(s,P)=>P.map(a=>s.q(...a))
  const entry=[...via(b3,[[-13.088,50.166],[-13.17,46.879],[x,42.911],[x,39.416]]),lift.point(0)]
  // Turn along the covered walk, then out past the west end of the
  // raised, tree-lined planter. The serving windows are across B1.
  const exit=[lift.point(2),...via(b1,[[x,39.41],[-20.913,39.41],[-20.913,32.763],[-32.913,32.763],[-32.913,26.124],[-32.913,20.035]])]
  k.passage('Minerva · B3 hall to lift',b3.q(x,43.287),b3.q(x,39.416),lift.point(0))
  k.passage('Minerva · B3 entrance to lift',...entry)
  k.passage('Minerva · B1 lift to sunken court',...exit)
  k.passage('Minerva · 1F lobby to south gallery',lift.point(3),...via(one,[[x,40.376],[-6.45,40.376],[3.027,40.376],[8.42,40.376],[21.681,40.376],[21.681,43.68]]))
  return {lift,entry,exit}
}
