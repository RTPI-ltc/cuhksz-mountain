// College Stop approach, VR 188. B3 and B1 are stacked. The door and
// car offsets are inferred. The first floor lobby draws on the Minerva
// room photographs, not a measured plan of the lift core.
import {arc,site} from './site.js'
import {edge,frame,milk,metal} from './envelope.js'
import {passengerLift} from './lift.js'
import {partition,room} from './community-rooms.js'
import {entranceGlass} from './teaching-halls.js'
import {pierced} from './slab.js'
import {column} from './spatial.js'

const x=-25.71,z=37.517
export const northOpening=[x-1.504,x+1.504,z-2.678,z+.217]
const cream=0xeae7dd,gold=0xd89b2d,stone=0x525054

function halo(s,u,v,h){
  const {k,q}=s
  column(s,u,v,.478,h-.056,h,0xb6afa4,16)
  const rim=arc(u,v,.445,.445,0,Math.PI*2,16)
  for(let i=0;i<rim.length;i++)k.triangle(q(u,v,h-.063),q(...rim[i],h-.063),q(...rim[(i+1)%rim.length],h-.063),0xfff4d4)
  s.diffuser(u,v,h-.076,.483,.483,4.74,h-.24,.743)
}
function board(s,u,v,rot,label,line){
  const f=room(s,u,v,rot),e=edge(f,[-1.647,0],[1.647,0])
  e.bar(.01,3.282,.789,2.313,frame,.129,-.071)
  e.sign(.063,3.232,1.873,2.263,label,'',{bg:'#3f544e',fg:'#fffedd'},.085)
  e.sign(.063,3.232,1.242,1.843,line,'',{bg:'#f5e8c6',fg:'#343d3c'},.085)
  e.sign(.063,3.232,.834,1.22,'B3   书院站       B1   下沉广场       1F   书院平台','',{bg:'#f7f4e8',fg:'#434844'},.085)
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
export function northLift(k,upper,plaza,grid){
  const b3=site(k,grid,84.643),b1=room(plaza,0,0,0,.09),one=room(upper,0,0,0,.141)
  const panes=[]
  // The portal is a shallow vestibule under a closed intermediate storey.
  b3.post(-27.689,39.022,12.27,9.746,-1.26,-.028,stone)
  b3.patch(-27.689,39.022,12.26,9.738,'banded',0)
  b3.post(-27.678,34.337,12.32,.24,-.35,7.15,cream)
  for(const u of [-33.598,-21.802]){
    b3.post(u,39.14,.146,9.43,-.33,3.193,stone)
    b3.panel([u+.089,34.61],[u+.089,43.78],.019,3.153,'basalt')
  }
  const opening=[northOpening]
  pierced(b3,-27.691,39.062,12.03,9.67,3.189,3.543,cream,stone,opening)
  pierced(b1,-26.026,38.938,19.662,9.768,-.472,-.019,0xc5c7c6,0xc8bcae,opening)
  const [a,b,,c]=northOpening
  for(const [l,r,t] of [[-35.846,a,34.067],[b,-16.21,34.067],[a,b,c]])
    b1.patch((l+r)/2,(t+43.781)/2,r-l,43.781-t,'porcelain',0)
  // The east wall and south wall prevent a walk into the level behind
  // the white street elevation. The B1 exit opens on the court side.
  b1.post(-26.071,43.593,19.77,.246,-.01,3.897,cream)
  b1.post(-16.41,38.898,.224,9.811,-.01,3.882,cream)
  b1.post(-35.71,39.184,.173,10.053,-.017,3.926,stone)
  const facade=edge(b1,[-16.233,34.149],[-35.749,34.149])
  for(const [lo,hi] of [[0,7.517],[11.371,19.468]]){
    facade.bar(lo,hi,3.165,3.876,stone,.256,-.089)
    facade.panel(lo,hi,3.12,3.675,'porcelain',.172)
  }
  partition(b1,panes,[-27.594,34.159],[-35.744,34.159],3.172,[[5.325,2.062,'']],false)
  partition(b1,panes,[-16.217,34.159],[-23.766,34.159],3.172,[[3.636,2.482,'']],false)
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
    for(const p of [-31.19,-28.447,-25.635,-22.919]){
      if(top&&p===-31.19)continue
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
  const corridor=edge(b3,[-33.472,43.732],[-33.472,34.455])
  corridor.sign(1.339,6.492,1.024,2.195,'厚含書院　B3','MINERVA COLLEGE',{fg:'#f5f1e3',bg:'#475055'},.152)
  const route=edge(b1,[-18.041,43.39],[-34.116,43.39])
  route.sign(5.481,10.471,1.306,2.29,'东南西北风　→','B1　下沉广场',{fg:'#faffee',bg:'#455752'},.191)
  board(b3,-31.247,35.85,.04,'厚含書院 · MINERVA','↑　乘梯至 B1　东南西北风')
  board(b1,-20.016,42.809,Math.PI,'B1　书院生活','←　天猫校园　　　东南西北风　→')
  // Upper lobby: yellow wall returns, a glass corner, circular ceiling
  // lights and a free-standing notice board (Minerva, 生活空间).
  one.post(-26.94,39.21,11.206,8.151,4.557,4.659,cream,cream,0,true)
  partition(one,panes,[-21.421,43.136],[-21.421,35.148],4.459,[[2.762,2.404,'']],false,2.625)
  partition(one,panes,[-32.501,35.152],[-32.501,43.158],4.459,[[4.881,2.323,'']],false,2.626)
  partition(one,panes,[-32.511,43.157],[-21.406,43.157],4.493,[],false,2.643)
  one.post(-26.917,43.114,11.218,.183,.006,.614,gold)
  board(one,-31.987,37.234,-Math.PI/2,'厚含書院 · MINERVA','书院活动　/　Student Life')
  for(const f of [b3,b1,one]){
    pot(f,-29.526,37.704)
    pot(f,-22.284,42.282)
  }
  k.flush('Minerva · B3 vestibule, B1 gallery and yellow lift lobby')
  entranceGlass(k,panes,'Minerva · lift lobby glazing')
  const lift=passengerLift(b3,x,z,0,'Minerva',[
    ['B3',0,'书院站'],['B1',b1.y(0,0)-84.643,'下沉广场'],['1F',one.y(0,0)-84.643,'厚含书院']],'厚含书院')
  const via=(s,P)=>P.map(a=>s.q(...a))
  const entry=[b3.q(-28.063,44.338),...via(b3,[[-27.494,41.216],[x,39.416]]),lift.point(0)]
  const exit=[lift.point(1),...via(b1,[[x,39.41],[-32.913,39.41],[-32.913,33.049],[-32.913,26.124],[-32.913,20.744]])]
  k.passage('Minerva · B3 entrance to lift',...entry)
  k.passage('Minerva · B1 lift to sunken court',...exit)
  k.passage('Minerva · 1F lobby to south gallery',lift.point(2),...via(one,[[x,40.376],[-18.45,40.376],[3.027,40.376],[8.42,40.376],[21.681,40.376],[21.681,43.68]]))
  return {lift,entry,exit}
}
