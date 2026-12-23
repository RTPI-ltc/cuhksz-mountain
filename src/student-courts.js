// The successive terraces share a single stair axis. A deep cut in
// the brick wing lights the lower court. Where there is daylight below
// a gallery we model both the soffit and its balustrade.
import {pi,signs} from './site.js'
import {edge,frame,metal,milk} from './envelope.js'
import {pot,lights,wall} from './sports-fixtures.js'
import {table} from './hall-furniture.js'
import {room,white} from './community-rooms.js'
import {levels,storey,balustrade,gold,slate} from './student-plan.js'
import {perf} from './student-skin.js'

const bronze=0x514c49,grey=0x989388
function parapet(f,x,z,X,Z){
  const e=edge(f,[x,z],[X,Z])
  balustrade(f,[x,z],[X,Z])
  e.bar(0,e.w,-.433,-.009,0xc3beb7,.235,-.132,milk,true)
}
// Each alternating yellow pier and tall black-painted frame sits in a
// deep, lined recess. At an opening only the transom is glazed.
export function yellow(f,p,a,b,H,n,door=-1,title=''){
  const e=edge(f,a,b),{l,w}=e
  const d=w/n,step=Math.min(.161,d*.067)
  function solid(x,X){
    if(X<=x)return
    e.bar(x,X,0,H,gold,.254,-.136)
    e.panel(x,X,.067,H,'yellowTile',.127)
    e.bar(x,X,0,.072,grey,.273,-.145)
  }
  let last=0
  for(let i=0;i<n;i++){
    const u=d*(i+.5),open=i===door,r=open?Math.min(d*.41,1.081):d*(i%3===2?.136:.228)
    const x=u-r,X=u+r,h=Math.min(H-.46,2.989),bays=r>.563?2:1
    solid(last,x)
    if(i&&i%2&&!open){
      l.post(x-.308,.165,.182,.153,2.348,2.457,white)
      l.post(x-.308,.253,.136,.043,2.338,2.452,0xfff8df)
    }
    e.bar(x,X,h,H,grey,.276,-.153)
    for(const t of [x,X])e.bar(t-step*.18,t+step*.18,.005,h,bronze,.304,-.147)
    if(open){
      const m=h-.397
      lights(l,p,[x,-.076],[X,-.076],2,m,h-.05,.066,bronze,false)
      if(title)e.sign(u-r-.066,u+r+.066,h+.054,h+.361,title,'',{bg:'#53483f'},.167)
      f.k.threshold(l.q(u,0),l.angle,r*2-.09)
    }else{
      e.bar(x,X,0,.114,grey,.287,-.116)
      lights(l,p,[x,-.096],[X,-.096],bays,.119,h-.084,.067,bronze,false)
      e.bar(x,X,h-.624,h-.565,bronze,.129,-.159)
    }
    last=X
  }
  solid(last,w)
  return e
}
function approach(s,p){
  const {k}=s
  const a=storey(s,0),f=storey(s,2),H=levels[4]-levels[2]-.307
  // Glimpse of the tall red screens from the two dining entrances.
  perf(f,[314.007,-40.822],[314.007,-52.349],-.357,H)
  perf(f,[331.278,-51.734],[331.278,-59.261],-.277,H)
  perf(f,[331.321,-44.821],[334.211,-44.73],-.246,H)
  yellow(f,p,[334.757,-44.777],[334.757,-59.26],levels[3]-levels[2]-.273,4)
  const g=storey(s,3)
  yellow(g,p,[334.757,-44.777],[334.757,-59.26],levels[4]-levels[3]-.299,4)
  // The covered strip shades the umbrella row while the space over
  // the doorway stays open, looking across at the yellow upper rooms.
  f.post(324.679,-46.318,13.277,3.989,-.277,.012,0xe3d9ca,0xddcfbc,0,true)
  f.post(316.121,-44.956,4.401,8.267,-.248,.009,0xdcd6cb,milk,0,true)
  for(const x of [318.283,329.354])f.post(x,-44.764,.404,.41,-.035,H,milk)
  for(const z of [-44.552,-45.419,-46.379,-47.369,-48.122])
    f.post(324.626,z,13.302,.021,-.289,-.272,0x7f786f)
  parapet(f,318.199,-48.246,331.296,-48.246)
  parapet(f,318.195,-44.431,331.25,-44.431)
  parapet(f,331.267,-48.218,331.267,-51.696)
  parapet(f,314.042,-48.975,318.104,-48.975)
  parapet(f,318.116,-44.41,318.116,-40.895)
  parapet(f,318.116,-40.895,314.024,-40.895)
  // A return wall closes the dining terrace on the right. Above it
  // the narrow, guarded gallery continues to the upper activity rooms.
  const e=edge(f,[331.235,-51.686],[331.235,-44.89])
  e.bar(0,e.w,-.327,.011,0xddd6c9,.327,-.138,milk,true)
  const top=levels[3]-levels[2]
  parapet(g,331.332,-59.214,331.332,-69.52)
  for(const h of [0,top]){
    for(const x of [312.017,332.791])for(const z of [-43.35,-50.155]){
      if(x>330&&z> -44)continue
      f.post(x,z,.732,.191,h+2.859,h+2.919,0xfef7de)
    }
  }
  // Banner panels on the square structural columns. They are visible
  // through the colonnade from the lift doors and the yellow wall.
  for(const x of [334.188,338.861,343.059]){
    const face=edge(a,[x-.311,-44.921],[x+.311,-44.921])
    face.bar(0,.622,.943,4.721,0xeacc75,.019,-.021)
    face.sign(.042,.583,1.112,4.542,'博文約禮','',{fg:'#3b3741',vertical:true,serif:true},.014)
    const side=edge(a,[x-.316,-45.536],[x-.316,-44.911])
    side.bar(0,.625,.943,4.721,0xa4bd73,.016,-.023)
    side.sign(.032,.585,1.069,4.464,'香港中文大学','',{fg:'#273635',vertical:true},.011)
  }
  k.flush('Student Centre · perforated lift screens and banners')
}
function well(s,p){
  const {k}=s
  const a=storey(s,2),b=storey(s,3),c=storey(s,4),d=storey(s,5)
  const H=i=>levels[i+1]-levels[i]-.329
  parapet(a,314.067,-52.485,327.966,-52.485)
  parapet(a,328.001,-52.46,328.001,-59.017)
  parapet(a,330.789,-51.687,330.789,-59.064)
  parapet(b,314.016,-52.31,311.126,-52.31)
  parapet(b,311.097,-52.316,311.097,-69.555)
  parapet(b,311.123,-69.677,327.454,-69.677)
  parapet(b,331.282,-44.894,331.282,-59.196)
  // Yellow return under the central terrace, then alternating red
  // service walls framing the next run, looking up to the hillside.
  yellow(a,p,[311.148,-69.768],[327.468,-69.768],H(2),6,2,'301　多功能厅')
  a.post(327.497,-79.428,.232,19.227,0,H(2),grey)
  a.post(329.391,-82.272,3.742,13.602,0,H(2),grey)
  perf(a,[331.393,-59.159],[331.393,-89.275],0,H(2))
  perf(b,[331.39,-69.483],[331.39,-93.896],-.11,H(3)+H(4)+.378)
  perf(b,[311.087,-69.567],[311.087,-83.824],.002,H(3))
  yellow(b,p,[311.13,-83.882],[331.337,-83.882],H(3),7,5,'研讨室')
  b.post(314.601,-82.895,2.571,1.912,0,H(3)-1.148,0x89817b)
  for(const [x,z] of [[324.853,-75.929],[324.853,-79.48],[320.734,-79.477]])
    table(b,x,z,0x514741,0xca9758,0,2)
  for(const [x,z] of [[312.156,-70.932],[330.52,-82.685],[312.223,-82.825]])pot(b,x,z,1.42)
  // The wide bridge crosses only the uppermost court.
  for(const [i,f] of [[4,c],[5,d]]){
    const h=H(i)
    const lintel=edge(f,[311.108,-59.111],[331.478,-59.111])
    if(i===4){
      parapet(f,311.108,-59.124,331.45,-59.124)
      parapet(f,331.624,-59.171,331.624,-69.588)
      parapet(f,311.018,-59.187,311.018,-83.77)
      parapet(f,311.071,-83.802,313.202,-83.802)
      parapet(f,316.041,-83.802,331.443,-83.802)
      yellow(f,p,[311.154,-93.978],[327.503,-93.978],h,5)
      for(const x of [319.287,323.279])table(f,x,-90.238,0x4a4744,0xd6a265)
    }else{
      yellow(f,p,[331.46,-59.102],[311.114,-59.102],h,7)
      yellow(f,p,[311.093,-69.828],[331.449,-69.828],h,7)
      yellow(f,p,[331.489,-76.985],[311.075,-76.985],h,7)
      yellow(f,p,[311.045,-59.147],[311.045,-69.659],h,4)
      yellow(f,p,[331.581,-69.696],[331.581,-59.126],h,4)
      yellow(f,p,[311.032,-76.999],[311.032,-93.907],h,5)
      yellow(f,p,[311.032,-93.908],[311.032,-106.021],h,4,0)
      yellow(f,p,[331.555,-105.417],[331.555,-77.003],h,9)
      parapet(f,311.133,-93.954,327.494,-93.954)
      parapet(f,311.133,-105.876,331.435,-105.283)
      for(const x of [312.226,330.396])pot(f,x,-104.314,1.47)
      for(const x of [315.889,324.687])f.bench(x,-100.588,pi)
      for(const z of [-69.762,-77.002])f.post(321.307,z,20.477,.366,-.583,-.301,0xddd4c8)
      for(let j=0;j<12;j++)f.post(321.318,-69.855-.624*j,20.376,.012,-.342,-.322,0xb0aba7)
    }
    lintel.bar(0,lintel.w,-.574,-.316,0xd0c5bd,.314,-.162,milk,true)
  }
  for(const [f,i] of [[a,2],[b,3],[c,4]]){
    parapet(f,298.531,-59.104,298.395,-69.529)
    if(i===4)parapet(f,298.371,-77.067,298.257,-83.539)
    for(const z of [-59.103,-69.51])f.post(310.742,z,.58,.578,0,H(i),milk)
    if(i===2)for(const z of [-63.77,-66.85])pot(f,299.94,z,1.553)
    if(i===3)for(const z of [-62.51,-65.856])table(f,303.154,z,0x49403b,0xcf9d69)
  }
  // The outside of the high gallery faces the pond above the walkway.
  parapet(a,331.565,-44.996,343.044,-44.52)
  parapet(a,343.051,-44.545,343.323,-50.875)
  parapet(storey(s,1),331.473,-44.94,343.048,-44.542)
  parapet(storey(s,1),343.054,-44.577,343.319,-50.829)
  k.flush('Student Centre · high courts and bridge')
}
export function studentCourts(s,panes,flights){
  const {k}=s
  k.art.area('Student Centre · open courts')
  approach(s,panes)
  well(s,panes)
  // Continuous routes through the whole stair, not isolated treads.
  for(let i=2;i<=5;i++){
    const f=storey(s,i),P=(...list)=>list.map(([x,z])=>f.q(x,z))
    const walk=[f.q(311.413,-43.179),...P([310.572,-50.349],[310.18,-53.785],[309.279,-56.784])]
    if(i>=3)walk.push(...P([309.281,-61.273],[309.284,-70.934]))
    if(i>=4)walk.push(...P([309.291,-83.745],[309.337,-85.477]))
    if(i===2)walk.push(...P([325.483,-56.784],[326.836,-60.427]))
    if(i===3)walk.push(...P([309.281,-85.61],[313.035,-85.61]))
    if(i===4)walk.push(...P([320.919,-85.463],[330.071,-85.466]))
    if(i===5)walk.push(...P([309.313,-95.422],[329.476,-95.422]))
    k.passage('Student Centre · lift to court '+(i+1),...walk)
  }
}
